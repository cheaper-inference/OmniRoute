import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { pickApiKeyForInternalUse } from "@/lib/db/apiKeys";
import { buildComboTestRequestBody } from "@/lib/combos/testHealth";
import {
  createModelTestTimeoutError,
  extractModelTestResponseText,
  extractProviderErrorMessage,
  resolveModelTestTimeoutMs,
} from "@/lib/api/modelTestRunner";
import { getRuntimePorts } from "@/lib/runtime/ports";
import {
  CHAT_PROBE_NOT_ISOLATED_MESSAGE,
  chatProbeLeavesNoConversation,
  isChatProbeRefusal,
} from "@/lib/providers/chatProbePolicy";
import { resolveNestedComboTargets } from "@omniroute/open-sse/services/combo.ts";
import { resolveComboProviderId } from "@omniroute/open-sse/services/combo/comboStructure.ts";
import {
  COMBO_SCHEDULE_INACTIVE_CODE,
  COMBO_SCHEDULE_INACTIVE_MESSAGE,
} from "@omniroute/open-sse/services/combo/endpointCapabilities.ts";
import { capabilityRouteEndpoints } from "@/lib/combos/capabilityRoutes";
import {
  CAPABILITY_PROBE_ENDPOINTS,
  buildCapabilityProbeRequest,
  capabilityProbeResponseProvider,
  capabilityProbeResponseText,
  resolveCapabilityRouteProbe,
  type CapabilityProbeEndpoint,
  type CapabilityRouteTarget,
} from "@/lib/combos/capabilityRouteProbe";
import type { ComboLike, ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types.ts";
import {
  buildJevComboTestSummary,
  type JevComboTestSummary,
} from "@omniroute/open-sse/services/combo/jevTestSummary.ts";
import { TYPESAFE_PROVIDER_ID } from "@omniroute/open-sse/services/typesafe/systemOne.ts";
import { getProviderCredentials } from "@/sse/services/auth";
import { getCachedSettings } from "@/lib/db/readCache";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { testComboSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { ownListenerSelfHopToken, SELF_HOP_HEADER } from "@omniroute/open-sse/utils/selfHop";
import { isAutoComboId, materializeAutoCombo } from "@/lib/combos/autoVirtual";
import type { ComboRecord } from "@/domain/persistence/comboRepositories";

export const COMBO_TEST_TIMEOUT_MS = 60_000;
/** Route endpoints the test route can probe. */
const PROBEABLE_ENDPOINTS = new Set<string>(CAPABILITY_PROBE_ENDPOINTS);
/**
 * Virtual auto combos can hold every connected model in the pool — probing all
 * of them would create excessive upstream health probes. Cap the smoke test at the
 * highest-weighted candidates; `totalCandidates` in the response reports the
 * unbounded pool size so the UI can explain the truncation.
 */
export const AUTO_COMBO_TEST_MAX_PROBES = 8;

type AutoTestComboResolution = { combo: ComboRecord; totalAutoCandidates: number };

// Built-in auto/* combos have no persisted row — materialize the virtual
// combo the same way request-time routing does, then probe a bounded slice
// of its candidate pool instead of the (potentially huge) full set.
async function resolveAutoTestCombo(
  comboName: string
): Promise<AutoTestComboResolution | NextResponse> {
  if (!isAutoComboId(comboName)) {
    return NextResponse.json({ error: "Combo not found" }, { status: 404 });
  }
  let virtual: Record<string, unknown>;
  try {
    // Spread into a fresh object so the result fits ComboRecord
    // (Record<string, unknown>) — interfaces like VirtualAutoCombo do not
    // get an implicit index signature.
    virtual = { ...(await materializeAutoCombo(comboName)) };
  } catch {
    return NextResponse.json({ error: "Combo not found" }, { status: 404 });
  }
  const pool = Array.isArray(virtual.models) ? virtual.models : [];
  if (pool.length === 0) {
    return NextResponse.json(
      { error: `Auto combo has no connected candidates matching "${comboName}"` },
      { status: 400 }
    );
  }
  return {
    combo: {
      ...virtual,
      models: [...pool]
        .sort((a, b) => (b?.weight ?? 0) - (a?.weight ?? 0))
        .slice(0, AUTO_COMBO_TEST_MAX_PROBES),
    },
    totalAutoCandidates: pool.length,
  };
}

async function getInternalApiKey(model?: string): Promise<string | null> {
  // Combo health-check probes hit /v1/chat/completions, which enforces
  // per-key model allowlists (see shared/utils/apiKeyPolicy.ts). Picking
  // an arbitrary active key is unsafe — see pickApiKeyForInternalUse.
  return pickApiKeyForInternalUse("combo-health-check", model);
}

type ComboTestResult = {
  model: string;
  provider: string;
  stepId: string;
  executionKey: string;
  connectionId: string | null;
  label: string | null;
  status?: string;
  error?: string;
  statusCode?: number;
  latencyMs?: number;
  responseText?: string;
  isTimeout?: boolean;
  /** Set on capability-route probes; chat probes leave it unset. */
  endpoint?: CapabilityProbeEndpoint;
};

function buildComboTestResult(
  target: ResolvedComboTarget,
  partial: Partial<ComboTestResult> = {}
): ComboTestResult {
  return {
    model: target.modelStr,
    provider: target.provider,
    stepId: target.stepId,
    executionKey: target.executionKey,
    connectionId: target.connectionId,
    label: target.label,
    ...partial,
  };
}

/**
 * A target the conversation-isolation policy kept off a signed-in account. It carries no
 * status code: it was never sent, so it must not count as a removable failure.
 */
function skippedTarget(target: ResolvedComboTarget): ComboTestResult {
  return buildComboTestResult(target, {
    status: "error",
    error: CHAT_PROBE_NOT_ISOLATED_MESSAGE,
    latencyMs: 0,
  });
}

async function testComboTarget(
  target: ResolvedComboTarget,
  baseInternalUrl: string,
  internalApiKey: string | null,
  parentSignal: AbortSignal | null = null
) {
  const startTime = Date.now();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let timedOut = false;
  let timeoutMs = COMBO_TEST_TIMEOUT_MS;
  try {
    // Issue #2359: combo entries with a malformed/missing modelStr surfaced
    // as `e.startsWith is not a function` / similar TypeError 500s. Coerce
    // defensively at the boundary so the test path returns a clean error
    // instead of crashing the request handler.
    const modelStr = typeof target?.modelStr === "string" ? target.modelStr : "";
    if (!modelStr) {
      return buildComboTestResult(target, {
        status: "error",
        error: "Combo step is missing a model id (modelStr). Re-save the combo to refresh it.",
        latencyMs: 0,
      });
    }
    // The policy the chat pipeline enforces (#14780), asked before anything is sent.
    if (!(await chatProbeLeavesNoConversation(String(target.provider ?? "")))) {
      return skippedTarget(target);
    }
    const modelLower = modelStr.toLowerCase();
    const isEmbedding =
      modelLower.includes("embedding") ||
      modelLower.includes("bge-") ||
      modelLower.includes("text-embed");
    const internalUrl = `${baseInternalUrl}/v1/${isEmbedding ? "embeddings" : "chat/completions"}`;
    const testBody = buildComboTestRequestBody(modelStr, isEmbedding, { stream: !isEmbedding });
    const provider = target.provider || modelStr.split("/")[0];
    timeoutMs = resolveModelTestTimeoutMs(
      provider,
      modelStr,
      provider === "nvidia" ? 180_000 : COMBO_TEST_TIMEOUT_MS
    );

    const controller = new AbortController();
    const combinedSignal = parentSignal
      ? AbortSignal.any([parentSignal, controller.signal])
      : controller.signal;

    timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const res = await fetch(internalUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(internalApiKey ? { Authorization: `Bearer ${internalApiKey}` } : {}),
        "X-Internal-Test": "combo-health-check",
        // Sent here, not left to the fetch stamp: that only fires for listenPort(), and this
        // targets apiPort, which differs when the API has its own port.
        [SELF_HOP_HEADER]: ownListenerSelfHopToken(),
        // Force a fresh execution path so combo tests cannot be satisfied by
        // OmniRoute's semantic cache or other request reuse layers.
        "X-OmniRoute-No-Cache": "true",
        "X-OmniRoute-Compression": "off",
        ...(target.connectionId ? { "X-OmniRoute-Connection": target.connectionId } : {}),
        "X-Request-Id": `combo-test-${randomUUID()}`,
      },
      body: JSON.stringify(testBody),
      signal: combinedSignal,
    });

    if (res.ok) {
      const parsed = await extractModelTestResponseText(res, !isEmbedding);
      if (timedOut) {
        throw new Error("Model test deadline exceeded");
      }
      const latencyMs = Date.now() - startTime;
      if (parsed.error) {
        return buildComboTestResult(target, {
          status: "error",
          statusCode: parsed.error.statusCode,
          error: sanitizeErrorMessage(parsed.error.message),
          latencyMs,
        });
      }
      const responseText = parsed.text;
      if (!responseText) {
        return buildComboTestResult(target, {
          status: "error",
          statusCode: res.status,
          error: "Provider returned HTTP 200 but no text content.",
          latencyMs,
        });
      }

      return buildComboTestResult(target, { status: "ok", latencyMs, responseText });
    }

    let errorMsg = "";
    try {
      const errBody = await res.json();
      // A target that reached a non-isolated provider indirectly (a nested combo or alias).
      if (isChatProbeRefusal(errBody)) return skippedTarget(target);
      errorMsg = extractProviderErrorMessage(errBody, res.statusText);
    } catch {
      // A body that stalled past the deadline aborts here, not in the outer catch.
      if (timedOut) throw createModelTestTimeoutError(timeoutMs);
      errorMsg = res.statusText;
    }

    return buildComboTestResult(target, {
      status: "error",
      statusCode: res.status,
      error: sanitizeErrorMessage(errorMsg),
      latencyMs: Date.now() - startTime,
    });
  } catch (error) {
    const latencyMs = Date.now() - startTime;
    const err = error as Error;
    let errorMessage: string;
    if (parentSignal?.aborted) {
      errorMessage = "Client disconnected";
    } else if (timedOut) {
      errorMessage = `No model output within ${Math.round(timeoutMs / 1000)}s`;
    } else if (err.name === "AbortError") {
      // Parent abort wins over timer expiry: retrying is pointless once the client is gone.
      errorMessage = "Model test aborted";
    } else {
      errorMessage = sanitizeErrorMessage(err.message);
    }
    return buildComboTestResult(target, {
      status: "error",
      error: errorMessage,
      ...(timedOut && !parentSignal?.aborted ? { statusCode: 504, isTimeout: true } : {}),
      latencyMs,
    });
  } finally {
    // Keep the deadline alive through SSE/JSON body consumption, not just headers.
    if (timeout) clearTimeout(timeout);
  }
}

function capabilityProbeHeaders(
  internalApiKey: string | null,
  connectionId: string | null
): Record<string, string> {
  return {
    "Content-Type": "application/json",
    ...(internalApiKey ? { Authorization: `Bearer ${internalApiKey}` } : {}),
    "X-Internal-Test": "combo-health-check",
    [SELF_HOP_HEADER]: ownListenerSelfHopToken(),
    "X-OmniRoute-No-Cache": "true",
    "X-OmniRoute-Compression": "off",
    // Same connection pin the chat probe sends for a step pinned to one account.
    ...(connectionId ? { "X-OmniRoute-Connection": connectionId } : {}),
    "X-Request-Id": `combo-test-${randomUUID()}`,
  };
}

function buildCapabilityOkResult(
  target: ResolvedComboTarget,
  endpoint: CapabilityProbeEndpoint,
  status: number,
  body: unknown,
  startTime: number
): ComboTestResult {
  const latencyMs = Date.now() - startTime;
  // An explicit provider never falls back, but a provider that answers under another
  // name would attribute a green result to the wrong target. Compare canonical ids: a
  // stored step may keep an alias (`keenable`) that the endpoint answers as its catalog
  // id (`keenable-search`).
  const answeredBy = capabilityProbeResponseProvider(body);
  if (
    answeredBy &&
    resolveComboProviderId(answeredBy) !== resolveComboProviderId(target.provider)
  ) {
    return buildComboTestResult(target, {
      status: "error",
      statusCode: status,
      error: `Probe answered by ${answeredBy}, not ${target.provider}.`,
      latencyMs,
    });
  }
  const responseText = capabilityProbeResponseText(endpoint, body);
  if (!responseText) {
    return buildComboTestResult(target, {
      status: "error",
      statusCode: status,
      error: `Provider returned HTTP 200 but no ${endpoint} answer.`,
      latencyMs,
    });
  }
  return buildComboTestResult(target, { status: "ok", latencyMs, responseText });
}

async function readCapabilityErrorResult(
  target: ResolvedComboTarget,
  res: Response,
  isTimedOut: () => boolean,
  timeoutMs: number,
  startTime: number
): Promise<ComboTestResult> {
  let errorMsg = "";
  try {
    errorMsg = extractProviderErrorMessage(await res.json(), res.statusText);
  } catch {
    // A body that stalled past the deadline aborts here, not in the outer catch.
    if (isTimedOut()) throw createModelTestTimeoutError(timeoutMs);
    errorMsg = res.statusText;
  }
  return buildComboTestResult(target, {
    status: "error",
    statusCode: res.status,
    error: sanitizeErrorMessage(errorMsg),
    latencyMs: Date.now() - startTime,
  });
}

function buildCapabilityCatchResult(
  target: ResolvedComboTarget,
  endpoint: CapabilityProbeEndpoint,
  error: unknown,
  timedOut: boolean,
  parentAborted: boolean,
  startTime: number,
  timeoutMs: number
): ComboTestResult {
  const err = error as Error;
  let errorMessage: string;
  if (parentAborted) {
    errorMessage = "Client disconnected";
  } else if (timedOut) {
    errorMessage = `No ${endpoint} answer within ${Math.round(timeoutMs / 1000)}s`;
  } else if (err.name === "AbortError") {
    errorMessage = "Model test aborted";
  } else {
    errorMessage = sanitizeErrorMessage(err.message);
  }
  return buildComboTestResult(target, {
    status: "error",
    error: errorMessage,
    ...(timedOut && !parentAborted ? { statusCode: 504, isTimeout: true } : {}),
    latencyMs: Date.now() - startTime,
  });
}

/**
 * Probe one capability-route target through its native endpoint (/v1/search or /v1/web/fetch).
 * The combo's route order is the fallback order the route uses; each target is probed on its own.
 */
async function testCapabilityComboTarget(
  target: ResolvedComboTarget,
  endpoint: CapabilityProbeEndpoint,
  baseInternalUrl: string,
  internalApiKey: string | null,
  parentSignal: AbortSignal | null = null
): Promise<ComboTestResult> {
  const startTime = Date.now();
  const timeoutMs = COMBO_TEST_TIMEOUT_MS;
  const controller = new AbortController();
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const combinedSignal = parentSignal
    ? AbortSignal.any([parentSignal, controller.signal])
    : controller.signal;
  try {
    const probe = buildCapabilityProbeRequest(endpoint, target.provider);
    const res = await fetch(`${baseInternalUrl}${probe.path}`, {
      method: "POST",
      headers: capabilityProbeHeaders(internalApiKey, target.connectionId),
      body: JSON.stringify(probe.body),
      signal: combinedSignal,
    });
    if (res.ok) {
      // Parse before the deadline check so a body read that outlived the deadline is a
      // timeout, not a success; latency then covers the whole response.
      const body = await res.json();
      if (timedOut) throw createModelTestTimeoutError(timeoutMs);
      return buildCapabilityOkResult(target, endpoint, res.status, body, startTime);
    }
    return await readCapabilityErrorResult(target, res, () => timedOut, timeoutMs, startTime);
  } catch (error) {
    return buildCapabilityCatchResult(
      target,
      endpoint,
      error,
      timedOut,
      Boolean(parentSignal?.aborted),
      startTime,
      timeoutMs
    );
  } finally {
    clearTimeout(timeout);
  }
}

async function hasTypesafeApiKey(): Promise<boolean> {
  try {
    const credentials = await getProviderCredentials(TYPESAFE_PROVIDER_ID);
    const apiKey = (credentials as { apiKey?: unknown } | null)?.apiKey;
    return typeof apiKey === "string" && apiKey.trim().length > 0;
  } catch {
    return false;
  }
}

/** Jev-only test summary (admitted/held/blocked); null for every other strategy. */
async function buildJevSummaryForComboTest(
  combo: ComboRecord,
  targets: ResolvedComboTarget[],
  results: ComboTestResult[]
): Promise<JevComboTestSummary | null> {
  const strategy = String(combo.strategy || "priority")
    .trim()
    .toLowerCase();
  if (strategy !== "jev") return null;
  const resilienceSettings = resolveResilienceSettings(await getCachedSettings());
  const probeByExecutionKey = new Map(results.map((result) => [result.executionKey, result]));
  return buildJevComboTestSummary({
    targets,
    comboName: String(combo.name),
    config: (combo.config as Record<string, unknown> | null | undefined) ?? null,
    resilienceSettings,
    hasTypesafeKey: await hasTypesafeApiKey(),
    isModelAvailable: async (_model, target) => {
      const probe = target ? probeByExecutionKey.get(target.executionKey) : undefined;
      return probe?.status === "ok";
    },
  });
}

/**
 * POST /api/combos/test - Quick test a combo
 * Sends a real chat completion request through each model in the combo
 * and only reports success when the model returns usable text content.
 */
export async function POST(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      },
      { status: 400 }
    );
  }

  try {
    const validation = validateBody(testComboSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { comboName } = validation.data;

    let combo = await getComboByName(comboName);
    let totalAutoCandidates: number | null = null;
    if (!combo) {
      const resolution = await resolveAutoTestCombo(comboName);
      if (resolution instanceof NextResponse) return resolution;
      combo = resolution.combo;
      totalAutoCandidates = resolution.totalAutoCandidates;
    }

    return await runComboTestPlan(comboName, combo, totalAutoCandidates, request.signal ?? null);
  } catch (error) {
    console.log("Error testing combo:", error);
    return NextResponse.json({ error: "Failed to test combo" }, { status: 500 });
  }
}

async function runComboTestPlan(
  comboName: string,
  combo: ComboRecord,
  totalAutoCandidates: number | null,
  signal: AbortSignal | null
): Promise<NextResponse> {
  const allCombos = (await getCombos()) as ComboLike[];
  const targets = resolveNestedComboTargets(combo as unknown as ComboLike, allCombos);
  const capabilityResolution =
    targets.length === 0
      ? resolveCapabilityRouteProbe(combo as unknown as ComboLike, allCombos)
      : null;
  const capabilityTargets = capabilityResolution?.targets ?? [];

  if (targets.length === 0 && capabilityTargets.length === 0) {
    if (capabilityResolution?.hasScheduleExclusions) {
      return NextResponse.json(
        { error: COMBO_SCHEDULE_INACTIVE_MESSAGE, code: COMBO_SCHEDULE_INACTIVE_CODE },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: noTestableTargetsMessage(combo.routes) }, { status: 400 });
  }

  const baseInternalUrl = getInternalBaseUrl();
  const results =
    targets.length > 0
      ? await probeComboTargets(targets, baseInternalUrl, signal)
      : await probeCapabilityComboTargets(
          capabilityTargets,
          baseInternalUrl,
          await getInternalApiKey(),
          signal
        );
  const jev =
    targets.length > 0 ? await buildJevSummaryForComboTest(combo, targets, results) : null;
  return NextResponse.json(
    buildComboTestResponse(comboName, combo, results, totalAutoCandidates, jev)
  );
}

async function probeComboTargets(
  targets: ResolvedComboTarget[],
  baseInternalUrl: string,
  signal: AbortSignal | null
): Promise<ComboTestResult[]> {
  const results: ComboTestResult[] = [];
  for (const target of targets) {
    // Client disconnects surface through signal (from request.signal at the
    // call site). Stop instead of starting another doomed probe.
    if (signal?.aborted) {
      break;
    }
    const internalApiKey = await getInternalApiKey(target?.modelStr);
    results.push(await testComboTarget(target, baseInternalUrl, internalApiKey, signal));
  }
  return results;
}

async function probeCapabilityComboTargets(
  targets: CapabilityRouteTarget[],
  baseInternalUrl: string,
  internalApiKey: string | null,
  signal: AbortSignal | null
): Promise<ComboTestResult[]> {
  const results: ComboTestResult[] = [];
  for (const { endpoint, target } of targets) {
    if (signal?.aborted) break;
    const result = await testCapabilityComboTarget(
      target,
      endpoint,
      baseInternalUrl,
      internalApiKey,
      signal
    );
    results.push({ ...result, endpoint });
  }
  return results;
}

/** Why a combo with no chat targets and no probeable route targets cannot be tested. */
function noTestableTargetsMessage(routes: unknown): string {
  const endpoints = capabilityRouteEndpoints(routes);
  if (endpoints.length === 0) return "Combo has no models";
  if (endpoints.some((endpoint) => PROBEABLE_ENDPOINTS.has(endpoint))) {
    return "Combo has no testable targets: its search and web-fetch routes resolve to no targets";
  }
  return "Combo has no testable targets: its routes have no probe endpoint yet";
}

function buildComboTestResponse(
  comboName: string,
  combo: ComboRecord,
  results: ComboTestResult[],
  totalAutoCandidates: number | null,
  jev: JevComboTestSummary | null
) {
  const resolvedResult = results.find((result) => result.status === "ok") || null;
  return {
    comboName,
    strategy: combo.strategy || "priority",
    testMode: "target-health-check",
    resolvedBy: resolvedResult?.model || null,
    resolvedByExecutionKey: resolvedResult?.executionKey || null,
    resolvedByTarget: resolvedResult
      ? {
          model: resolvedResult.model,
          provider: resolvedResult.provider,
          stepId: resolvedResult.stepId,
          executionKey: resolvedResult.executionKey,
          connectionId: resolvedResult.connectionId,
          label: resolvedResult.label,
        }
      : null,
    ...(totalAutoCandidates !== null
      ? { comboType: "auto", totalCandidates: totalAutoCandidates }
      : {}),
    results,
    ...(jev ? { jev } : {}),
    testedAt: new Date().toISOString(),
  };
}

function getInternalBaseUrl(): string {
  const { apiPort } = getRuntimePorts();
  return `http://127.0.0.1:${apiPort}`;
}
