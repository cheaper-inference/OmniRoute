import { z } from "zod";
import { deleteProxyById, extractRelayAuth, listProxies, updateProxy } from "@/lib/db/proxies";
import { createErrorResponseFromUnknown } from "@/lib/api/errorResponse";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  createProxyDispatcher,
  isRelayType,
  proxyConfigToUrl,
} from "@omniroute/open-sse/utils/proxyDispatcher";
import { fetch as undiciFetch } from "undici";
import {
  probeDestination,
  probeTestLocation,
  type ProxyTestLocation,
} from "@/lib/proxyTestLocation";
import { RELAY_TEST_TIMEOUT_MS } from "../../proxy/test/relayTestResult";
import { classifyProbeStatus } from "@/lib/proxyHealth/decision";
import { resolveHealthCheckStatusWrite } from "@/lib/proxyHealth/statusPolicy";
import {
  resolveProbeConcurrency,
  resolveProbeStaggerMs,
  resolveProbeTarget,
  waitForProbeSlot,
} from "@/lib/proxyHealth/probeTarget";
import { resolveProviderProbeTarget } from "@/lib/proxyHealth/providerProbeTarget";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { createErrorResponse } from "@/lib/api/errorResponse";

const TEST_TIMEOUT_MS = 5000;
// Shared with the background sweep — see src/lib/proxyHealth/probeTarget.ts.
const TEST_URL = resolveProbeTarget();
const CONCURRENCY = resolveProbeConcurrency();
const STAGGER_MS = resolveProbeStaggerMs();

const autoTestSchema = z.object({
  ids: z.array(z.string()).optional(),
  autoRemove: z.boolean().optional().default(false),
});

interface TestResult extends Partial<ProxyTestLocation> {
  proxyId: string;
  host: string;
  port: number;
  alive: boolean;
  /**
   * The proxy relayed, but the target refused this egress IP (401/403/429).
   * Reported alongside `alive` rather than inside it: a refused IP is still a
   * reachable proxy, so folding it into `alive` would change what the opt-in
   * status write (`PROXY_HEALTH_AUTO_DEACTIVATE`) deactivates.
   */
  blockedByTarget?: boolean;
  inconclusive?: boolean;
  latencyMs: number | null;
  error?: string;
}

interface ProbeProxy {
  id: string;
  type: string;
  host: string;
  port: number;
  username?: string;
  password?: string;
  family?: string;
  notes?: string | null;
}

function unresolved(proxy: ProbeProxy, latencyMs: number, error: string): TestResult {
  return {
    proxyId: proxy.id,
    host: proxy.host,
    port: proxy.port,
    latencyMs,
    error,
    publicIp: null,
    alive: false,
    inconclusive: true,
  };
}

async function recordStatus(proxyId: string, alive: boolean) {
  // Manual probes only change status when the operator opts in.
  const status = resolveHealthCheckStatusWrite(alive);
  if (status) await updateProxy(proxyId, { status }).catch(() => {});
}

async function checkTarget(
  proxy: ProbeProxy,
  transport: Parameters<typeof probeDestination>[0],
  target: string,
  method: string,
  signal: AbortSignal,
  start: number
): Promise<TestResult> {
  const destination = probeDestination(transport, target);
  const resp = await undiciFetch(destination.url, {
    method,
    signal,
    dispatcher: destination.dispatcher,
    redirect: "relayUrl" in transport ? "manual" : "follow",
    headers: { "User-Agent": "OmniRoute/1.0", ...destination.headers },
  });
  const latencyMs = Date.now() - start;
  await resp.body?.cancel().catch(() => {});
  const outcome = classifyProbeStatus(resp.status);
  const alive = outcome === "ok" || outcome === "blocked";
  const observation = alive
    ? await probeTestLocation(transport, TEST_TIMEOUT_MS).catch(() => null)
    : null;

  // The relay host can deny or redirect a request before it reaches the target.
  // In either case, require an observed IP through the same relay before writing status.
  const needsForwardingConfirmation =
    outcome === "blocked" || (resp.status >= 300 && resp.status < 400);
  if ("relayUrl" in transport && needsForwardingConfirmation && !observation?.location.publicIp)
    return unresolved(
      proxy,
      latencyMs,
      `HTTP ${resp.status}. Relay forwarding could not be confirmed.`
    );

  await recordStatus(proxy.id, alive);
  return {
    proxyId: proxy.id,
    host: proxy.host,
    port: proxy.port,
    alive,
    ...observation?.location,
    ...(outcome === "blocked" ? { blockedByTarget: true } : {}),
    latencyMs,
  };
}

async function testSingleProxy(proxy: ProbeProxy): Promise<TestResult> {
  let proxyUrl: string | null;
  try {
    proxyUrl = proxyConfigToUrl(proxy);
  } catch {
    proxyUrl = null;
  }
  if (!proxyUrl) {
    return {
      proxyId: proxy.id,
      host: proxy.host,
      port: proxy.port,
      alive: false,
      latencyMs: null,
      error: "Invalid proxy config (check type, host, port)",
    };
  }
  const start = Date.now();
  // Same rationale as the background sweep: a real provider's models endpoint is GET-only,
  // unlike httpbin.org/ip. The generic target keeps its existing HEAD.
  const providerTarget = await resolveProviderProbeTarget(proxy.id);
  const target = providerTarget ?? TEST_URL;
  const method = providerTarget ? "GET" : "HEAD";
  const controller = new AbortController();
  const relay = isRelayType(proxy.type);
  const timeout = setTimeout(
    () => controller.abort(),
    relay ? RELAY_TEST_TIMEOUT_MS : TEST_TIMEOUT_MS
  );

  try {
    const relayAuth = relay ? extractRelayAuth(proxy.notes) : undefined;
    if (relay && !relayAuth)
      return unresolved(proxy, 0, "Missing relay credential. Check the selected relay.");
    const transport = relayAuth
      ? { relayUrl: proxyUrl, relayAuth }
      : { dispatcher: createProxyDispatcher(proxyUrl) };
    return await checkTarget(proxy, transport, target, method, controller.signal, start);
  } catch (err) {
    const latencyMs = Date.now() - start;
    await recordStatus(proxy.id, false);
    return {
      proxyId: proxy.id,
      host: proxy.host,
      port: proxy.port,
      alive: false,
      latencyMs,
      error: err instanceof Error ? err.message : "Connection failed",
    };
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * POST /api/settings/proxies/auto-test
 * Tests proxy reachability. If autoRemove is true, removes dead proxies.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    rawBody = {};
  }

  const validation = validateBody(autoTestSchema, rawBody);
  if (isValidationFailure(validation)) {
    return createErrorResponse({
      status: 400,
      message: validation.error.message,
      type: "invalid_request",
    });
  }

  const { ids: specificIds, autoRemove } = validation.data;

  try {
    const result = await listProxies({ includeSecrets: true });
    const allProxies = result.items;
    const proxiesToTest = specificIds
      ? allProxies.filter((p) => specificIds.includes(p.id))
      : allProxies;

    if (proxiesToTest.length === 0) {
      return Response.json({ results: [], removed: [] });
    }

    const results: TestResult[] = [];
    for (let i = 0; i < proxiesToTest.length; i += CONCURRENCY) {
      const batch = proxiesToTest.slice(i, i + CONCURRENCY);
      const batchResults = await Promise.allSettled(
        batch.map(async (proxy, indexInBatch) => {
          // Same intra-batch spacing as the background sweep: "Test All" fires the whole
          // batch at once too, so it is just as capable of tripping a rate-limited target.
          await waitForProbeSlot(indexInBatch, STAGGER_MS);
          return testSingleProxy(proxy);
        })
      );
      for (const result of batchResults) {
        if (result.status === "fulfilled") results.push(result.value);
      }
    }

    const dead = results.filter((r) => !r.alive && !r.inconclusive);
    const removed: string[] = [];
    if (autoRemove) {
      for (const r of dead) {
        try {
          if (await deleteProxyById(r.proxyId, { force: true })) removed.push(r.proxyId);
        } catch {
          // Keep reporting the test result if a concurrent change prevents removal.
        }
      }
    }

    return Response.json({
      tested: results.length,
      alive: results.filter((r) => r.alive).length,
      dead: dead.length,
      inconclusive: results.filter((r) => r.inconclusive).length,
      removed: removed.length,
      results,
    });
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to auto-test proxies");
  }
}
