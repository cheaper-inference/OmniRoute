import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { pickApiKeyForInternalUse } from "@/lib/db/apiKeys";
import { buildComboTestRequestBody } from "@/lib/combos/testHealth";
import {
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
import type { ComboLike, ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types.ts";
import { summarizeCapabilityRoutes } from "@/lib/combos/capabilityRoutes";
import {
  CAPABILITY_PROBE_ENDPOINTS,
  buildCapabilityProbeRequest,
  capabilityProbeResponseProvider,
  capabilityProbeResponseText,
  resolveCapabilityRouteProbe,
  type CapabilityProbeEndpoint,
  type CapabilityRouteProbeResolution,
  type CapabilityRouteTarget,
} from "@/lib/combos/capabilityRouteProbe";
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

async function getInternalApiKey(): Promise<string | null> {
  // Combo health-check probes hit /v1/chat/completions, which enforces
  // per-key model allowlists (see shared/utils/apiKeyPolicy.ts). Picking
  // an arbitrary active key is unsafe — see pickApiKeyForInternalUse.
  return pickApiKeyForInternalUse("combo-health-check");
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

/** Headers every combo-test probe shares, chat and capability routes alike. */
function comboProbeHeaders(
  internalApiKey: string | null,
  connectionId: string | null
): Record<string, string> {
  return {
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
    ...(connectionId ? { "X-OmniRoute-Connection": connectionId } : {}),
    "X-Request-Id": `combo-test-${randomUUID()}`,
  };
}

function isEmbeddingModel(modelStr: string): boolean {
  const modelLower = modelStr.toLowerCase();
  return (
    modelLower.includes("embedding") ||
    modelLower.includes("bge-") ||
    modelLower.includes("text-embed")
  );
}

/** Pick a failed probe's message: client loss, deadline, abort, then provider text. */
function probeErrorMessage(
  error: Error,
  parentSignal: AbortSignal | null,
  timedOut: boolean,
  deadlineMessage: string
): string {
  if (parentSignal?.aborted) return "Client disconnected";
  if (timedOut) return deadlineMessage;
  if (error.name === "AbortError") return "Model test aborted";
  return sanitizeErrorMessage(error.message);
}

/** A timed-out probe reports 504 unless the client had already gone away. */
function probeTimeoutFields(parentSignal: AbortSignal | null, timedOut: boolean) {
  return timedOut && !parentSignal?.aborted ? { statusCode: 504, isTimeout: true } : {};
}

/** Send the model probe the combo test route issues against its own API port. */
function sendModelProbe(
  target: ResolvedComboTarget,
  modelStr: string,
  isEmbedding: boolean,
  baseInternalUrl: string,
  internalApiKey: string | null,
  signal: AbortSignal
) {
  const internalUrl = `${baseInternalUrl}/v1/${isEmbedding ? "embeddings" : "chat/completions"}`;
  const testBody = buildComboTestRequestBody(modelStr, isEmbedding, { stream: !isEmbedding });
  return fetch(internalUrl, {
    method: "POST",
    headers: comboProbeHeaders(internalApiKey, target.connectionId),
    body: JSON.stringify(testBody),
    signal,
  });
}

/** Turn an error response body into the probe's error result (refusals become skips). */
async function modelProbeHttpError(
  res: Awaited<ReturnType<typeof sendModelProbe>>,
  target: ResolvedComboTarget,
  startTime: number
): Promise<ComboTestResult> {
  let errorMsg = "";
  try {
    const errBody = await res.json();
    // A target that reached a non-isolated provider indirectly (a nested combo or alias).
    if (isChatProbeRefusal(errBody)) return skippedTarget(target);
    errorMsg = extractProviderErrorMessage(errBody, res.statusText);
  } catch {
    errorMsg = res.statusText;
  }

  return buildComboTestResult(target, {
    status: "error",
    statusCode: res.status,
    error: sanitizeErrorMessage(errorMsg),
    latencyMs: Date.now() - startTime,
  });
}

/** Settle a model probe response: ok text, provider error, or empty body. */
async function settleModelProbeResponse(
  res: Awaited<ReturnType<typeof sendModelProbe>>,
  target: ResolvedComboTarget,
  isEmbedding: boolean,
  startTime: number,
  timedOut: boolean
): Promise<ComboTestResult> {
  if (!res.ok) return modelProbeHttpError(res, target, startTime);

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
    const isEmbedding = isEmbeddingModel(modelStr);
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

    const res = await sendModelProbe(
      target,
      modelStr,
      isEmbedding,
      baseInternalUrl,
      internalApiKey,
      combinedSignal
    );
    return await settleModelProbeResponse(res, target, isEmbedding, startTime, timedOut);
  } catch (error) {
    const latencyMs = Date.now() - startTime;
    return buildComboTestResult(target, {
      status: "error",
      // Parent abort wins over timer expiry: retrying is pointless once the client is gone.
      error: probeErrorMessage(
        error as Error,
        parentSignal,
        timedOut,
        `No model output within ${Math.round(timeoutMs / 1000)}s`
      ),
      ...probeTimeoutFields(parentSignal, timedOut),
      latencyMs,
    });
  } finally {
    // Keep the deadline alive through SSE/JSON body consumption, not just headers.
    if (timeout) clearTimeout(timeout);
  }
}

/** Turn an error response body into the capability probe's error result. */
async function capabilityProbeHttpError(
  res: { json(): Promise<unknown>; status: number; statusText: string },
  target: ResolvedComboTarget,
  startTime: number
): Promise<ComboTestResult> {
  let errorMsg = "";
  try {
    errorMsg = extractProviderErrorMessage(await res.json(), res.statusText);
  } catch {
    errorMsg = res.statusText;
  }
  return buildComboTestResult(target, {
    status: "error",
    statusCode: res.status,
    error: sanitizeErrorMessage(errorMsg),
    latencyMs: Date.now() - startTime,
  });
}

/** Settle a capability probe response: ok answer, wrong-provider attribution, or empty body. */
async function settleCapabilityProbeResponse(
  res: { ok: boolean; status: number; statusText: string; json(): Promise<unknown> },
  endpoint: CapabilityProbeEndpoint,
  target: ResolvedComboTarget,
  startTime: number,
  timedOut: boolean
): Promise<ComboTestResult> {
  if (!res.ok) return capabilityProbeHttpError(res, target, startTime);

  // Parse before the deadline check so a body read that outlived the deadline is a
  // timeout, not a success; latency then covers the whole response.
  const body = await res.json();
  if (timedOut) throw new Error("Model test deadline exceeded");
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
      statusCode: res.status,
      error: `Probe answered by ${answeredBy}, not ${target.provider}.`,
      latencyMs,
    });
  }
  const responseText = capabilityProbeResponseText(endpoint, body);
  if (!responseText) {
    return buildComboTestResult(target, {
      status: "error",
      statusCode: res.status,
      error: `Provider returned HTTP 200 but no ${endpoint} answer.`,
      latencyMs,
    });
  }
  return buildComboTestResult(target, { status: "ok", latencyMs, responseText });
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
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let timedOut = false;
  const timeoutMs = COMBO_TEST_TIMEOUT_MS;
  try {
    const probe = buildCapabilityProbeRequest(endpoint, target.provider);
    const controller = new AbortController();
    const combinedSignal = parentSignal
      ? AbortSignal.any([parentSignal, controller.signal])
      : controller.signal;
    timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const res = await fetch(`${baseInternalUrl}${probe.path}`, {
      method: "POST",
      headers: comboProbeHeaders(internalApiKey, target.connectionId),
      body: JSON.stringify(probe.body),
      signal: combinedSignal,
    });
    return await settleCapabilityProbeResponse(res, endpoint, target, startTime, timedOut);
  } catch (error) {
    const latencyMs = Date.now() - startTime;
    return buildComboTestResult(target, {
      status: "error",
      error: probeErrorMessage(
        error as Error,
        parentSignal,
        timedOut,
        `No ${endpoint} answer within ${Math.round(timeoutMs / 1000)}s`
      ),
      ...probeTimeoutFields(parentSignal, timedOut),
      latencyMs,
    });
  } finally {
    if (timeout) clearTimeout(timeout);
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
 * Resolve the combo a test request names: a persisted row when one exists, otherwise the
 * materialized virtual auto combo (bounded to its highest-weighted candidates).
 */
async function resolveTestCombo(
  comboName: string
): Promise<{ combo: ComboRecord; totalAutoCandidates: number | null } | NextResponse> {
  const combo = await getComboByName(comboName);
  if (combo) return { combo, totalAutoCandidates: null };

  const resolution = await resolveAutoTestCombo(comboName);
  if (resolution instanceof NextResponse) return resolution;
  return { combo: resolution.combo, totalAutoCandidates: resolution.totalAutoCandidates };
}

/**
 * The 400/503 body for a combo whose probes found nothing to run: an inactive schedule says
 * so; a route that has no probe endpoint yet (embeddings, images, …) says so; a probeable
 * route with nothing left to probe says that instead of claiming there are no models.
 */
function noTargetsResponse(
  combo: ComboLike,
  capabilityResolution: CapabilityRouteProbeResolution | null
): NextResponse {
  if (capabilityResolution?.hasScheduleExclusions) {
    return NextResponse.json(
      { error: COMBO_SCHEDULE_INACTIVE_MESSAGE, code: COMBO_SCHEDULE_INACTIVE_CODE },
      { status: 503 }
    );
  }
  const summaries = summarizeCapabilityRoutes(combo.routes);
  const unprobeable = summaries.some((route) => !PROBEABLE_ENDPOINTS.has(route.endpoint));
  const probeableEmpty = summaries.some((route) => PROBEABLE_ENDPOINTS.has(route.endpoint));
  return NextResponse.json(
    {
      error: unprobeable
        ? "Combo has no testable targets: its routes have no probe endpoint yet"
        : probeableEmpty
          ? "Combo has no testable targets at this time"
          : "Combo has no models",
    },
    { status: 400 }
  );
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

    const resolution = await resolveTestCombo(comboName);
    if (resolution instanceof NextResponse) return resolution;
    const combo = resolution.combo;
    const totalAutoCandidates = resolution.totalAutoCandidates;

    const allCombos = await getCombos();
    const targets = resolveNestedComboTargets(combo as unknown as ComboLike, allCombos);
    const capabilityResolution =
      targets.length === 0
        ? resolveCapabilityRouteProbe(combo as unknown as ComboLike, allCombos as ComboLike[])
        : null;
    const capabilityTargets = capabilityResolution?.targets ?? [];

    if (targets.length === 0 && capabilityTargets.length === 0) {
      return noTargetsResponse(combo as unknown as ComboLike, capabilityResolution);
    }

    const baseInternalUrl = getInternalBaseUrl();
    const internalApiKey = await getInternalApiKey();
    const results =
      targets.length > 0
        ? await probeComboTargets(targets, baseInternalUrl, internalApiKey, request.signal ?? null)
        : await probeCapabilityComboTargets(
            capabilityTargets,
            baseInternalUrl,
            internalApiKey,
            request.signal ?? null
          );
    const jev =
      targets.length > 0 ? await buildJevSummaryForComboTest(combo, targets, results) : null;

    return NextResponse.json(
      buildComboTestResponse(comboName, combo, results, totalAutoCandidates, jev)
    );
  } catch (error) {
    console.log("Error testing combo:", error);
    return NextResponse.json({ error: "Failed to test combo" }, { status: 500 });
  }
}

async function probeComboTargets(
  targets: ResolvedComboTarget[],
  baseInternalUrl: string,
  internalApiKey: string | null,
  signal: AbortSignal | null
): Promise<ComboTestResult[]> {
  const results: ComboTestResult[] = [];
  for (const target of targets) {
    // Client disconnects surface through signal (from request.signal at the
    // call site). Stop instead of starting another doomed probe.
    if (signal?.aborted) {
      break;
    }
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
    results.push(
      await testCapabilityComboTarget(target, endpoint, baseInternalUrl, internalApiKey, signal)
    );
  }
  return results;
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
