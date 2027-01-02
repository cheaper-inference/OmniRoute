/**
 * Pure combo predicates + tuning constants extracted from combo.ts.
 *
 * Side-effect-free helpers and the combo-loop tuning constants moved out of the
 * combo.ts god-file (Quality Gate v2 / Fase 9). Logic unchanged; the public
 * predicates are re-exported from combo.ts for backward compatibility.
 */

import { isMarkedLocalProcessPressureResponse } from "../../utils/localPressureResponse.ts";
import { isMarkedLocalExecutionFailureResponse } from "../../utils/localExecutionFailureResponse.ts";
import {
  EXECUTOR_CONTRACT_VIOLATION_CODE,
  LOCAL_CONFIGURATION_ERROR_CODES,
} from "../../config/constants.ts";
import {
  isOpencodeGoFreeModel,
  isOpencodeGoPlanLimitExemptForModel,
} from "../../config/opencodeGoFreeModels.ts";
import { finitePercentUsed, remainingPercentFromQuotaWindows } from "../antigravityQuotaFamily.ts";
import { getActiveAntigravityVerificationCooldown } from "../antigravityVerification.ts";
import { errorResponse } from "../../utils/error.ts";
import { isContentPolicyRefusal } from "../../utils/contentPolicyError.ts";
import { parseModel } from "../model.ts";
import { isSelfInflictedUpstreamTimeout } from "../../handlers/chatCore/cooldownClassification.ts";
import {
  isLocalStreamLifecycleError,
  isLocalExecutionError,
  isModelCapacityOverloadError,
} from "@/shared/utils/circuitBreaker";
import {
  isContextOverflowText,
  isTokenRateLimitWording,
  PARAM_VALIDATION_PATTERNS,
  RATE_LIMIT_TEXT_PATTERNS,
  AUTH_CREDENTIAL_ERROR_PATTERNS,
  isModelPermanentlyUnavailable,
  isProviderModelUnsupported400,
  capErrorText,
  cooldownUntilMs,
} from "../accountFallback.ts";
import { isModelNotFound404 } from "../accountFallback/perModelFailureScope.ts";
import { isRequestScoped400 } from "../accountFallback/requestScoped400.ts";
import { isAssistantPrefillUnsupported400 } from "../assistantPrefillError.ts";
import { isCodexChatgptUnsupportedModelText } from "../codexChatgptModelRejections.ts";
import { isResourceNotFoundResponse } from "../errorClassifier.ts";
import { isOpencodeFreeTierRefusal } from "../../executors/opencodeGeoBlock.ts";
import { isChatGptWebBridgeFailure } from "../../utils/chatgptWebBridgeFailure.ts";
import { getTrustedLocalRateLimitResponse } from "../rateLimitManager/errors.ts";
import { TRANSLATION_FAILURE_CODE } from "../../handlers/chatCore/translationFailure.ts";
import { isLocalModelPolicyResponse } from "../resolvedModelAccess.ts";
import { isInstanceDraining as isDraining } from "../../utils/drainStatus.ts";
import type { ResolvedComboTarget } from "./types.ts";
import {
  classifyComboOutcome,
  type ComboErrorEntry,
  type ComboOutcomeKind,
} from "./comboErrorAggregation.ts";
import type { ResponseQualityResult } from "./validateQuality.ts";
import { isModelScoped400 } from "../modelAccessDenied.ts";
import {
  isChatGPTSubscriptionSharingQuota,
  isChatGPTSubscriptionSharingQuotaCode,
  isChatGPTSubscriptionSharingQuotaFailure,
} from "../accountFallback/chatgptSubscriptionQuota.ts";

export { isModelScoped400 };

// Status codes that should mark round-robin target semaphores as cooling down.
export const TRANSIENT_FOR_SEMAPHORE = [429, 502, 503, 504];
// G1 (silent-stop fix): hard ceiling for the combo target loop when the operator
// left comboTimeoutMs at 0 ("unlimited"). Without this, a hung upstream (per-model
// timeout disabled) would freeze the request forever with no response. 10 minutes
// is a generous bound for legitimate long-running fallback cascades.
export const COMBO_LOOP_SAFETY_TIMEOUT_MS = 10 * 60 * 1000;
// G1: after the safety timer fires, wait this long for in-flight targets to land
// their per-model errors into comboErrors (so the 504 carries the same "tried:"
// summary as the regular timeout path) before returning the safety response.
export const COMBO_SAFETY_DRAIN_MS = 2000;
// Patterns that signal all accounts for a provider are rate-limited / exhausted.
// Used to detect 503 responses from handleNoCredentials so combo can fallback.
export const ALL_ACCOUNTS_RATE_LIMITED_PATTERNS = [
  /unavailable/i,
  /service temporarily unavailable/i,
];

export function isAllAccountsRateLimitedResponse(
  status: number,
  contentType: string | null,
  errorText: string,
  response?: Response
): boolean {
  if (status !== 503 || isLocalModelPolicyResponse(response)) return false;
  if (!contentType?.includes("application/json")) return false;
  return ALL_ACCOUNTS_RATE_LIMITED_PATTERNS.some((p) => p.test(errorText));
}

// #1731v2 guard: a provider circuit-breaker-open response (503 + `X-OmniRoute-Provider-Breaker`
// header / `provider_circuit_open` error code, see providerCircuitOpenResponse) is an OmniRoute
// resilience signal, NOT a per-connection upstream failure. It must keep being treated as an
// ordinary target failure (try the next target, including same-provider ones) — so it must NOT
// poison exhaustedConnections/exhaustedProviders, otherwise remaining same-provider targets get
// wrongly skipped while the breaker is open.
export function isProviderCircuitOpenResult(
  result: { headers?: Headers | null; status?: number },
  errorText: string
): boolean {
  const breakerHeader = result.headers?.get?.("x-omniroute-provider-breaker");
  if (typeof breakerHeader === "string" && breakerHeader.toLowerCase() === "open") return true;
  return /provider_circuit_open/i.test(errorText);
}

/**
 * A later step that names the same model again is an intentional retry (best-of-N
 * or A → B → A). It must still run after an earlier copy failed recoverably.
 */
export function isLaterDuplicateModelStep(
  target: Pick<ResolvedComboTarget, "modelStr" | "executionKey">,
  index: number,
  orderedTargets: ReadonlyArray<Pick<ResolvedComboTarget, "modelStr" | "executionKey">>
): boolean {
  for (let earlier = 0; earlier < index; earlier += 1) {
    const previous = orderedTargets[earlier];
    if (previous.modelStr === target.modelStr && previous.executionKey !== target.executionKey) {
      return true;
    }
  }
  return false;
}

function connectionAlreadyExhausted(
  target: Pick<ResolvedComboTarget, "provider" | "connectionId" | "modelStr">,
  exhaustedConnections: ReadonlySet<string>,
  opencodeGoPlanLimitedConnections?: ReadonlySet<string>
): boolean {
  if (!target.provider || !target.connectionId) return false;
  const key = `${target.provider}:${target.connectionId}`;
  if (exhaustedConnections.has(key)) return true;
  return (
    opencodeGoPlanLimitedConnections?.has(key) === true &&
    !isOpencodeGoFreeModel(target.provider, target.modelStr)
  );
}

/**
 * A repeated model still runs after an earlier copy exhausted the provider.
 * The connection that already failed this request stays skipped.
 */
export function getRepeatAwareExhaustedSkipReason(
  target: ResolvedComboTarget,
  index: number,
  orderedTargets: ReadonlyArray<Pick<ResolvedComboTarget, "modelStr" | "executionKey">>,
  exhaustedProviders: ReadonlySet<string>,
  exhaustedConnections: ReadonlySet<string>,
  opencodeGoPlanLimitedConnections?: ReadonlySet<string>
): string | null {
  const reason = getExhaustedTargetSkipReason(
    target,
    exhaustedProviders,
    exhaustedConnections,
    opencodeGoPlanLimitedConnections
  );
  if (
    !reason ||
    connectionAlreadyExhausted(target, exhaustedConnections, opencodeGoPlanLimitedConnections)
  ) {
    return reason;
  }
  if (isLaterDuplicateModelStep(target, index, orderedTargets)) return null;
  return reason;
}

/**
 * Skip reason for a combo target already known-exhausted THIS request, or null if it is not.
 *
 * De-duplicates the byte-identical #1731 / #1731v2 pre-dispatch skip checks that BOTH combo
 * dispatchers run per target (handleComboChat's speculative loop and handleRoundRobinCombo's
 * rotation): a target whose `provider:connectionId` pair already had a connection-level error
 * (`exhaustedConnections`), or whose provider already signaled full quota exhaustion
 * (`exhaustedProviders`), is skipped for the rest of the request. Returns the log message the
 * caller emits with its OWN tag ("COMBO" / "COMBO-RR"); each caller keeps its own control flow
 * (return null vs continue) and its own fallbackCount bookkeeping.
 */
export function getExhaustedTargetSkipReason(
  target: ResolvedComboTarget,
  exhaustedProviders: ReadonlySet<string>,
  exhaustedConnections: ReadonlySet<string>,
  opencodeGoPlanLimitedConnections?: ReadonlySet<string>
): string | null {
  const { provider, modelStr, connectionId } = target;
  // #1731v2: skip targets whose provider:connection pair had a connection-level error.
  if (provider && connectionId) {
    const key = `${provider}:${connectionId}`;
    if (exhaustedConnections.has(key)) {
      return `Skipping ${modelStr} — connection ${connectionId} for provider ${provider} had connection error (#1731v2)`;
    }
    if (opencodeGoPlanLimitedConnections?.has(key) && !isOpencodeGoFreeModel(provider, modelStr)) {
      return `Skipping ${modelStr} — connection ${connectionId} for provider ${provider} hit OpenCode Go plan limit`;
    }
  }
  // #1731: skip targets from a provider that already signaled full quota exhaustion this request.
  if (provider && exhaustedProviders.has(provider)) {
    return `Skipping ${modelStr} — provider ${provider} marked exhausted this request (#1731)`;
  }
  return null;
}

export const MAX_COMBO_DEPTH = 3;
// Absolute safety ceiling for operator-configured nesting depth. config.maxComboDepth
// can raise the default (3) up to this cap, or lower it, but never above — runaway
// nested-combo expansion is a real DoS/perf risk.
export const MAX_COMBO_DEPTH_HARD_CAP = 10;
export const MAX_FALLBACK_WAIT_MS = 5000;
export const MAX_GLOBAL_ATTEMPTS = 30;
// Absolute safety ceiling for the operator-configured shared attempt budget
// (#11134). config.maxGlobalAttempts can raise the default (30) or lower it,
// but never above this cap — an unbounded attempt budget is the same runaway
// background-request DoS risk that motivated MAX_COMBO_DEPTH_HARD_CAP.
export const MAX_GLOBAL_ATTEMPTS_HARD_CAP = 200;

// A malformed/unsupported request shape (e.g. an incompatible tool-call
// history for a provider's translation layer) fails the SAME way against
// every fallback target, since it's a property of the request, not of any
// one provider. Once this many *consecutive* targets have failed with the
// identical model-shape error (same kind, status, and message), retrying the
// remaining fallbacks — or the whole set again — cannot succeed either; it
// only burns MAX_GLOBAL_ATTEMPTS and wall-clock time. See combo.ts's
// `comboRequestMalformed` handling.
export const IDENTICAL_MODEL_ERROR_STREAK = 3;

// How many messages a request may hold is a cap of that upstream: another target may accept them.
const MESSAGE_COUNT_CAP_RE =
  /\b(messages|input)\W{1,8}(?:msg\W{1,8})?(list should have at most \d{1,9} items?(?: after validation, not \d{1,9})?)/i;

/** The message-count cap the upstream reported, as one sentence; null for any other error. */
export function messageCountCapReason(errorText: string | null | undefined): string | null {
  const match = MESSAGE_COUNT_CAP_RE.exec(String(errorText || ""));
  return match ? `${match[1]}: ${match[2]}` : null;
}

export function hasIdenticalModelErrorStreak(
  comboErrors: ReadonlyArray<ComboErrorEntry>,
  streak: number = IDENTICAL_MODEL_ERROR_STREAK
): boolean {
  if (comboErrors.length < streak) return false;
  const tail = comboErrors.slice(-streak);
  const [first, ...rest] = tail;
  if (first.kind !== "model" || first.status !== 400) return false;
  // Media support varies by selected transport, even when several targets decline it.
  if (tail.some((error) => error.code === "unsupported_media_input")) return false;
  // #23767: identical text from one gateway or model family can still be about the target, and
  // the rest of the combo may serve the request.
  if (isModelAvailability400(first.error) || isContextLimit400(first.error)) return false;
  if (messageCountCapReason(first.error)) return false;
  return rest.every(
    (e) => e.kind === first.kind && e.status === first.status && e.error === first.error
  );
}

/**
 * Clamp an operator-configured combo nesting depth (config.maxComboDepth) to a
 * safe integer in [1, MAX_COMBO_DEPTH_HARD_CAP]. Anything non-numeric, < 1, or
 * NaN falls back to the default MAX_COMBO_DEPTH so a bad config never disables
 * nesting or blows past the safety ceiling.
 */
export function clampComboDepth(value: unknown): number {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 1) return MAX_COMBO_DEPTH;
  return Math.min(n, MAX_COMBO_DEPTH_HARD_CAP);
}

/**
 * Clamp an operator-configured shared per-request attempt budget
 * (config.maxGlobalAttempts) to a safe integer in
 * [1, MAX_GLOBAL_ATTEMPTS_HARD_CAP] (#11134). Mirrors clampComboDepth: anything
 * non-numeric, < 1, NaN or Infinity falls back to the default
 * MAX_GLOBAL_ATTEMPTS so a bad config can never disable the budget (runaway
 * retries against a dead pool) nor blow past the safety ceiling.
 */
export function clampGlobalAttempts(value: unknown): number {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 1) return MAX_GLOBAL_ATTEMPTS;
  return Math.min(n, MAX_GLOBAL_ATTEMPTS_HARD_CAP);
}

/**
 * Opt-in sub-budget for READINESS-DEADLINE failures across one combo run,
 * controlled by OMNIROUTE_COMBO_MAX_DEADLINE_FAILURES. The global-attempts
 * cap is calibrated for fast failures (429/5xx swap-outs that cost seconds);
 * a stream-readiness deadline failure instead burns a full readiness window
 * (tens of seconds to minutes) plus a heavyweight body re-dispatch each
 * time, so a handful of them already multiplies user latency and gateway
 * memory footprint while the combo rotates through every remaining target.
 * Unset / 0 / invalid → 0 = disabled (the default: current rotation
 * behavior, no behavior change). A positive integer caps how many
 * readiness-deadline failures a single combo run tolerates before
 * terminating with a clean 504 instead of rotating further.
 */
export function clampDeadlineFailureBudget(value: unknown): number {
  if (value === undefined || value === null || value === "") return 0;
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 1) return 0;
  return Math.min(n, MAX_GLOBAL_ATTEMPTS_HARD_CAP);
}

/**
 * Classify a failed combo attempt as a stream-readiness deadline failure.
 * Reads the STRUCTURED `error.code` of the failure body (`structuredError.code`
 * from readAttemptFailure), never the human message: the readiness watchdog
 * (open-sse/utils/streamReadiness.ts) puts the STREAM_READINESS_TIMEOUT marker
 * only in `error.code`, while `errorText` carries `error.message`
 * ("Stream produced no non-ping SSE event within …"). The same code also
 * covers a source stream that failed before its first non-ping event (an
 * executor watchdog giving up on a stalled upstream) — both are stalls.
 * Distinct from fast upstream rejections (429/5xx), from other 504 shapes and
 * from STREAM_EARLY_EOF (a fast close, which keeps its own retry path).
 */
export function isReadinessDeadlineFailure(
  status: number,
  code: string | null | undefined
): boolean {
  return status === 504 && code === "STREAM_READINESS_TIMEOUT";
}

/** Minimum recorded requests before the predictive-TTFT breaker trusts the average. */
export const PREDICTIVE_TTFT_MIN_SAMPLES = 5;

/**
 * Predictive-TTFT circuit-breaker decision: skip a target whose recent average
 * latency — measured over a statistically meaningful sample — exceeds the
 * configured ceiling, so the combo fails over before paying a slow first byte.
 * Returns false when disabled (ceiling <= 0), when there is no metric, or when
 * the sample is too small to trust.
 */
export function shouldSkipForPredictedTtft(
  metric: { requests?: number; avgLatencyMs?: number } | null | undefined,
  predictiveTtftMs: number
): boolean {
  if (!metric || !(predictiveTtftMs > 0)) return false;
  return (
    (metric.requests ?? 0) >= PREDICTIVE_TTFT_MIN_SAMPLES &&
    (metric.avgLatencyMs ?? 0) > predictiveTtftMs
  );
}

/**
 * Whole-provider circuit-breaker failure statuses for the combo path. Kept byte-identical
 * to the single-model path's `PROVIDER_BREAKER_FAILURE_STATUSES`
 * (src/sse/handlers/chatPredicates.ts) — the source of truth. 429 is deliberately
 * EXCLUDED: a plain rate-limit must not open the whole-provider breaker (it's
 * connection-cooldown / model-lockout scope). Defined locally rather than imported to
 * avoid a cross-layer (open-sse → src/sse) import cycle.
 */
const PROVIDER_BREAKER_FAILURE_STATUSES = new Set([408, 500, 502, 503, 504]);

/**
 * Decide whether a failed combo target should record a whole-provider circuit-breaker
 * failure (#1731 / #2743 gap-d). This is the consumer side of `skipProviderBreaker`:
 *
 * - Stream-readiness failures (pre-flight zombie/ping probes) never count as provider
 *   failures — they are a connection-readiness signal, not an upstream outage. EXCEPT a
 *   STREAM_EARLY_EOF (`isStreamEarlyEof`): there the upstream returned HTTP 200, opened the
 *   SSE stream and then hung up without a single non-ping event, which is a genuine upstream
 *   failure. Excluding it made a provider-wide outage invisible to the breaker — see the
 *   STREAM_EARLY_EOF section of RESILIENCE_GUIDE.md.
 * - Only whole-provider failure statuses (408/500/502/503/504) count. A plain rate-limit
 *   429 is deliberately EXCLUDED — it belongs to connection cooldown / model lockout scope
 *   (a genuine quota/token-limit 429 is handled there), NOT the whole-provider breaker. This
 *   mirrors the single-model path's `PROVIDER_BREAKER_FAILURE_STATUSES`
 *   (src/sse/handlers/chatPredicates.ts) — the source of truth — and the documented
 *   RESILIENCE_GUIDE policy.
 * - When the next combo target is on the SAME provider, don't trip the provider breaker:
 *   a different model on that provider may still succeed. #8376: EXCEPT when the failure
 *   itself is a transport-level "proxy unreachable" event (`isProxyUnreachable`) — a dead
 *   upstream proxy poisons every account on that provider identically, so a different
 *   model on the same provider will fail the exact same way. Without this override a
 *   homogeneous same-provider combo pool never trips the breaker and instead burns every
 *   attempt against the same dead proxy until it hits the 503 max-retry limit.
 * - G-02 / #2743: when the fallback result carries `skipProviderBreaker` (an embedded
 *   service supervisor outage signalled via `X-Omni-Fallback-Hint: connection_cooldown`)
 *   apply connection cooldown ONLY — never trip the whole-provider breaker.
 *
 * #7907/#7908: also skip the breaker trip when the failure is a local stream lifecycle
 * event (client-side abort — `request_signal_aborted`, "Client disconnected: ...", or an
 * AbortError with no upstream status, which defaults to 502). Otherwise a client abort mid
 * combo-target-loop still trips the whole-provider breaker exactly like a genuine upstream
 * failure would, undermining the same #4602 policy `shouldSkipConnDisable()` already applies
 * to connection-level cooldown.
 *
 * Pure predicate so the breaker decision is unit-testable without the full combo harness.
 */
export function shouldRecordProviderBreakerFailure(args: {
  isStreamReadinessFailure: boolean;
  /** True when the failure is specifically a STREAM_EARLY_EOF (upstream hung up after
   * HTTP 200). Overrides the `isStreamReadinessFailure` exemption only; every other
   * AND-term below still gates the trip. */
  isStreamEarlyEof?: boolean;
  /** Opt-in flag allowing stream readiness timeouts to count toward the provider breaker. */
  trackStreamReadinessInCircuitBreaker?: boolean;
  status: number;
  sameProviderNext: boolean;
  skipProviderBreaker?: boolean;
  requestScopedFailure?: boolean;
  error?: unknown;
  /** #8376: transport-level "proxy unreachable" signal — overrides the `sameProviderNext`
   * exemption only; every other AND-term still gates the trip. */
  isProxyUnreachable?: boolean;
  providerCircuitOpen?: boolean;
}): boolean {
  return (
    !args.providerCircuitOpen &&
    (!args.isStreamReadinessFailure ||
      args.isStreamEarlyEof === true ||
      args.trackStreamReadinessInCircuitBreaker === true) &&
    // Overloaded 502 (STREAM_EARLY_EOF wrapping "Overloaded") must not trip
    // the whole-provider breaker. The status=529 check is defense in depth:
    // 529 is not in PROVIDER_BREAKER_FAILURE_STATUSES today, but a later
    // addition of 529 to that set must still stay off the breaker.
    !isModelCapacityOverloadError(args.error) &&
    !isModelCapacityOverloadError(args.status) &&
    PROVIDER_BREAKER_FAILURE_STATUSES.has(args.status) &&
    (!args.sameProviderNext || args.isProxyUnreachable === true) &&
    !args.skipProviderBreaker &&
    !args.requestScopedFailure &&
    !isLocalStreamLifecycleError(args.error) &&
    !isLocalExecutionError(args.error)
  );
}

const CREDENTIAL_AUTH_ERROR_CODES = new Set([
  "token_expired",
  "expired_token",
  "token_invalidated",
  "token_revoked",
  "invalid_token",
  "invalid_api_key",
  "authentication_error",
  "unauthorized",
]);

const REQUEST_SCOPED_UPSTREAM_ERROR_CODES: Record<string, true> = {
  context_length_exceeded: true,
  context_window_exceeded: true,
  // The provider completed the request, but its returned tool-call arguments
  // were unusable. This must not poison connection, model, or provider health.
  malformed_tool_call_arguments: true,
  upstream_empty_response: true,
  upstream_response_failed: true,
  // The upstream cancelled THIS attempt (the request itself was fine, the
  // provider is healthy — other requests to the same provider succeed in
  // parallel). The ZCode app-server reports it as `model_request_cancelled`
  // / "Model request was cancelled."; the executor re-tags it as
  // `upstream_request_cancelled` so every resilience consumer below sees one
  // request-scoped marker: no model lockout, no provider circuit-breaker
  // failure, no provider cooldown, and no same-connection target skip.
  upstream_request_cancelled: true,
  // Local combo per-target timer (targetTimeoutRunner) — not a connection health signal.
  combo_target_timeout: true,
  // OmniRoute's own SSE idle-timeout guard (open-sse/utils/stream.ts, STREAM_IDLE_TIMEOUT_MS)
  // closes the response and surfaces HTTP 504 with this code when the UPSTREAM has gone
  // quiet longer than the configured idle window. That is a duration cut we impose on
  // ourselves, not a signal that the provider connection is unhealthy — a long-but-alive
  // reasoning stream (e.g. Codex effort=max) that simply exceeds the window must not
  // degrade the whole-provider circuit breaker. See RESILIENCE_GUIDE.md's provider
  // circuit breaker trip codes (408/500/502/503/504) — 504 is in that set, so without this
  // exclusion every idle-timeout cut on a 504-tripping provider counts as a real failure.
  stream_idle_timeout: true,
  // A hedge loser superseded by a sibling target (streamingResponse sentinel) —
  // no failure of the provider or the connection.
  hedge_cancelled: true,
  // Local limiter queue-capacity codes — not a provider/connection health signal.
  rate_limit_queue_timeout: true,
  rate_limit_queue_full: true,
  rate_limit_queue_wedged: true,
  // Local account-semaphore capacity — same verdict, different gate.
  semaphore_timeout: true,
  semaphore_queue_full: true,
  token_limit_exceeded: true,
  // #10360: our own executor-result contract violation. An internal defect, not
  // a provider/account fault — it must never cool a connection or trip a breaker.
  [EXECUTOR_CONTRACT_VIOLATION_CODE]: true,
  // Local memory-pressure guard sheds (resourcePressure.ts / heapPressure.ts).
  // The 503 is decided before any upstream call based on this process's own
  // V8/cgroup state — the connection was never dialed, so the shed is not a
  // connection health signal and must never feed lockout/cooldown/disable.
  resource_pressure: true,
  heap_pressure: true,
  // #17132: Quota Share absolute-cap block — OUR OWN per-API-key policy decision,
  // emitted by the chatCore quota-share pre-hook. The shared connection is healthy
  // and keeps serving the other pool keys, so this code must never feed
  // markAccountUnavailable, the provider breaker, or the #1731/#1731v2 combo
  // skip-marking — in a combo it only skips this one target.
  quota_share_blocked: true,
  // OUR OWN refusal (src/sse/handlers/chat/revokedCredentialFailover.ts): the opt-in
  // revokedCredentialFailover setting blocked this account after a sibling was revoked
  // earlier in the same request. The blocked account was never dialed, so it is not a
  // connection, model or provider health signal; in a combo it only skips this target.
  revoked_credential_failover_blocked: true,
  // `blocked_by_key_policy` (#24162) is left out on purpose: a provider can send that public
  // code too. Our own refusal carries the local marker (isLocalModelPolicyResponse) instead.
  // #18019: missing/unsafe local executor config (see LOCAL_CONFIGURATION_ERROR_CODES).
  ...Object.fromEntries([...LOCAL_CONFIGURATION_ERROR_CODES].map((code) => [code, true])),
};

/**
 * Whether a THROWN value is a local host execution error (missing binary, broken pipe,
 * child process exit) or our own executor-result contract violation — read off the thrown
 * object, never off response text. The request path brands the 5xx it builds from such a
 * throw with markLocalExecutionFailureResponse; that brand, not this predicate, is what
 * the combo trusts (an upstream body can mimic the text, never the WeakSet identity).
 */
export function isLocalExecutionFailureError(error: unknown): boolean {
  if (!error) return false;
  if (
    typeof error === "object" &&
    (error as { code?: unknown }).code === EXECUTOR_CONTRACT_VIOLATION_CODE
  ) {
    return true;
  }
  return isLocalExecutionError(error);
}

/**
 * Failures only OUR side can have caused: a 5xx this process built from a thrown local
 * host execution error or from our own executor-result contract violation. The Response
 * brand is the provenance (utils/localExecutionFailureResponse.ts); the text is never
 * consulted, so a genuine upstream 5xx that merely reads like a local error stays with
 * the provider breaker. Feeds the crash-storm breaker.
 */
export function isSelfInflictedComboFailure(response: Response): boolean {
  return isMarkedLocalExecutionFailureResponse(response);
}

/** Request/model-specific failures must not poison provider-wide resilience state. */
export function classifyQualityFailure(quality: ResponseQualityResult): {
  status: number;
  kind: ComboOutcomeKind;
  requestScoped: boolean;
} {
  const upstream = quality.upstreamFailure;
  if (!upstream)
    return { status: 502, kind: "quality", requestScoped: Boolean(quality.requestScoped) };
  const kind: ComboOutcomeKind = classifyComboOutcome(
    upstream.status,
    upstream.type || upstream.message || ""
  );
  return { status: upstream.status, kind, requestScoped: upstream.requestScoped };
}

function isAccountScopedAuthErrorCode(code: string): boolean {
  return CREDENTIAL_AUTH_ERROR_CODES.has(code) || isChatGPTSubscriptionSharingQuotaCode(code);
}

export function isRequestScopedUpstreamFailure(error?: {
  code?: string | null;
  type?: string | null;
  status?: number | null;
}): boolean {
  const code = typeof error?.code === "string" ? error.code.toLowerCase() : "";
  const type = typeof error?.type === "string" ? error.type.toLowerCase() : "";

  // Explicit request-scoped codes/types keep their meaning even when a provider
  // wraps them in an HTTP 401. The 401 fallback below is for credential failures
  // only; a 401 carrying a context-length/queue-capacity code is still a
  // request-shape problem, not a dead account (#20814 review).
  const explicitRequestScoped =
    REQUEST_SCOPED_UPSTREAM_ERROR_CODES[code] === true ||
    isContentPolicyRefusal(error) ||
    type === "context_length_exceeded" ||
    type === "local_queue_capacity" ||
    type === "account_semaphore_capacity" ||
    // #14313: OpenCode free-tier refusal (FreeTierError) — same verdict on every
    // account for the same request; never a connection/model health signal.
    type === "freetiererror" ||
    code === "freetiererror";
  if (explicitRequestScoped) return true;

  // A 401 is a credential failure even when OpenAI/Codex wraps it in the generic
  // `invalid_request_error` type. Treating it as request-scoped stops account
  // rotation and leaves the revoked connection in the pool (#20814).
  if (error?.status === 401) return false;

  // OpenAI/Codex wraps some credential failures in the generic
  // `invalid_request_error` type (notably `code=token_expired`). Those are
  // connection-scoped auth failures: the current account must be excluded so
  // sibling-account fallback can continue. Letting the generic type win here
  // stops rotation after the first such account and leaks its 401 to the client.
  // #23854: a ChatGPT quota-cap code is likewise account scoped even when OpenAI
  // wraps it in the generic `invalid_request_error` type.
  if (isAccountScopedAuthErrorCode(code)) return false;

  return type === "invalid_request_error";
}

/**
 * The status-599 `hedge_cancelled` sentinel a hedge loser returns once a
 * sibling target has resolved the combo. It is not a failure: the combo loop
 * must neither record it nor advance fallback state because of it.
 */
export function isHedgeCancelledSentinel(
  status: number,
  error?: { code?: string | null } | null
): boolean {
  return (
    status === 599 &&
    typeof error?.code === "string" &&
    error.code.toLowerCase() === "hedge_cancelled"
  );
}

/**
 * A full per-account concurrency gate. It stays request-scoped (no lockout, no
 * cooldown, no connection blame), but unlike the other request-scoped failures
 * it is momentary, so the combo keeps its same-target retry for it: a slot can
 * free up while the retry waits.
 */
export function isAccountSemaphoreCapacityFailure(error?: {
  code?: string | null;
  type?: string | null;
}): boolean {
  const code = typeof error?.code === "string" ? error.code.toLowerCase() : "";
  const type = typeof error?.type === "string" ? error.type.toLowerCase() : "";
  return (
    code === "semaphore_timeout" ||
    code === "semaphore_queue_full" ||
    type === "account_semaphore_capacity"
  );
}

/** Process-wide shedding cannot recover by retrying another combo target. Only a shed this
 * process created is terminal: an upstream can return the same 503 body and keeps fallback. */
export function isLocalProcessPressureResponse(response: Response, body: unknown): boolean {
  if (response.status !== 503 || !isMarkedLocalProcessPressureResponse(response)) return false;
  if (!body || typeof body !== "object") return false;
  const error = (body as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  const code = (error as Record<string, unknown>).code;
  return code === "resource_pressure" || code === "heap_pressure";
}

export function isComboTargetTimeoutFailure(error?: {
  code?: string | null;
  type?: string | null;
}): boolean {
  const code = typeof error?.code === "string" ? error.code.toLowerCase() : "";
  const type = typeof error?.type === "string" ? error.type.toLowerCase() : "";
  return code === "combo_target_timeout" || type === "combo_target_timeout";
}

/**
 * Model lockout is per model, not per provider. A local target timeout must
 * lock that model so the next request does not spend another gate wait on it.
 * Other request-scoped failures (context length, local queue) stay unlocked.
 * The provider breaker still uses the request-scoped flag and does not see this.
 * While the instance is draining (graceful shutdown), no failure is recorded as
 * a model lockout at all — a self-inflicted teardown is not a model-health signal.
 */
export function shouldRecordModelLockoutForComboFailure(
  requestScopedFailure: boolean,
  error?: { code?: string | null; type?: string | null }
): boolean {
  // A graceful shutdown tears down provider clients while requests are still in
  // flight. The resulting failure is evidence about OUR shutdown, not about the
  // model's health, so it must never lock the model out of every later combo.
  // The drain flag is read live on every call — it never latches.
  if (isDraining()) return false;
  if (!requestScopedFailure) return true;
  return isComboTargetTimeoutFailure(error);
}

/** Request-scoped classification that also has access to the HTTP body. */
export function isComboRequestScopedFailure(
  response: Response,
  errorText: string,
  error?: { code?: string | null; type?: string | null }
): boolean {
  if (isChatGPTSubscriptionSharingQuotaFailure(response.status, errorText, error)) {
    return false;
  }
  return (
    response.status === 413 ||
    isLocalModelPolicyResponse(response) ||
    getTrustedLocalRateLimitResponse(response) !== null ||
    isRequestScopedUpstreamFailure({ ...error, status: response.status }) ||
    (response.status === 404 && isResourceNotFoundResponse(errorText)) ||
    // #14313: body-only free-tier refusals (relayed sentence, no error.type kept).
    isOpencodeFreeTierRefusal(response.status, errorText) ||
    // Prefill ban: the body's shape, not the model/connection — even without error.type.
    isAssistantPrefillUnsupported400(response.status, errorText)
  );
}

const INPUT_BOUND_ERROR_CODES = new Set(["context_length_exceeded", "context_window_exceeded"]);

/**
 * Normalized provider+model key for a target. A request-scoped refusal is a
 * property of the request and the model — another ACL/account/connection of the
 * same model rejects it identically, so those targets are skipped instead of
 * being replayed. Distinct models (even aliases) keep their own key.
 */
export function requestScopedReplayKey(modelStr: string): string {
  const parsed = parseModel(modelStr);
  const model = (parsed.model || modelStr).toLowerCase();
  const provider = (parsed.provider || parsed.providerAlias || "").toLowerCase();
  return provider && provider !== "unknown" ? `${provider}/${model}` : model;
}

/**
 * #8375: Whether an upstream error is input-bound — i.e. determined solely by the
 * request content, not by the provider/account state. A context_length_exceeded
 * for a 159K-token input will fail on every account of that same model, so the
 * combo loop should propagate the error immediately instead of retrying.
 */
export function isInputBoundRequestFailure(error?: {
  code?: string | null;
  type?: string | null;
}): boolean {
  const code = typeof error?.code === "string" ? error.code.toLowerCase() : "";
  const type = typeof error?.type === "string" ? error.type.toLowerCase() : "";
  return INPUT_BOUND_ERROR_CODES.has(code) || INPUT_BOUND_ERROR_CODES.has(type);
}

/**
 * #10460's provider-wide unsupported 400, without the codex ChatGPT-account refusal. #10460
 * excludes the ambiguous access/permission phrasing, but its strict subset still matches
 * "…model is not supported when using Codex with a ChatGPT account.", which is an ACCOUNT-scoped
 * refusal: a sibling codex account may serve the model. Read as request-scoped, it would skip the
 * connection disable and stop rotation dead.
 */
function isProviderWideUnsupported400(
  status: number,
  errorText: string,
  provider: string,
  errorCode: string | null | undefined
): boolean {
  if (isCodexChatgptUnsupportedModelText(errorText, provider)) return false;
  return isProviderModelUnsupported400(status, errorText, provider, errorCode);
}

/**
 * A provider circuit-breaker-open refusal (providerCircuitOpenResponse: 503 + the
 * X-OmniRoute-Provider-Breaker header) is the breaker
 * speaking about itself — no upstream was dialled, so it is not account or provider
 * evidence. The breaker feed already exempts it (shouldTripProviderBreakerForResult,
 * shouldRecordProviderBreakerFailure and the executeTargetAttempt / roundRobinCombo
 * intercepts); the account-cooldown / model-lock gate must stay symmetric, so the
 * refusal cannot reach markAccountUnavailable and lock the exact model for up to
 * maxCooldownMs while the breaker itself self-heals in 30-60s. Only the header counts:
 * the error text can come from a provider, and its failures must keep cooling the account.
 */
function isBreakerOpenRefusalResult(result: { response?: Response }): boolean {
  return result.response ? isProviderCircuitOpenResult(result.response, "") : false;
}

/**
 * #7177: whether handleSingleModelChat should skip the connection-level cooldown
 * (markAccountUnavailable) for a failed attempt — client disconnects, a 401 when the
 * connection has extra keys to rotate through, a known request-scoped upstream failure
 * (e.g. context overflow — not a connection health signal), a plugin refusing the
 * request (our own policy, not a provider fault — see below), or our own
 * self-inflicted timeout all mean the connection itself is healthy and should not be
 * cooled down.
 *
 * A plugin block (`plugin_block`) is our own policy decision, not the provider
 * rejecting us. Banning the account here would let a working security plugin destroy
 * the connection it protects — one block would ban the provider for every later
 * request, valid ones included — and would trigger a pointless retry loop across other
 * accounts the plugin would refuse identically.
 */
export function shouldSkipConnDisable(
  result: {
    status: number;
    response?: Response;
    errorCode?: string | null;
    errorType?: string | null;
    error?: unknown;
    rawMessage?: string | null;
  },
  is401: boolean,
  hasExtraKeys: boolean,
  provider: string
): boolean {
  let errorText = "";
  if (typeof result.rawMessage === "string") {
    errorText = result.rawMessage;
  } else if (typeof result.error === "string") {
    errorText = result.error;
  } else if (result.error instanceof Error) {
    errorText = result.error.message;
  } else if (result.error && typeof result.error === "object") {
    const errObj = result.error as Record<string, unknown>;
    if (typeof errObj.message === "string") {
      errorText = errObj.message;
    } else if (typeof errObj.error === "string") {
      errorText = errObj.error;
    }
  }
  errorText = capErrorText(errorText);
  const isReqScoped400 =
    isRequestScoped400(result.status, errorText) ||
    isProviderWideUnsupported400(result.status, errorText, provider, result.errorCode) ||
    isParamValidation400(errorText) ||
    (result.status === 400 &&
      !RATE_LIMIT_TEXT_PATTERNS.some((p) => p.test(errorText)) &&
      !AUTH_CREDENTIAL_ERROR_PATTERNS.some((p) => p.test(errorText)) &&
      (isInputBoundRequestFailure({ code: result.errorCode, type: result.errorType }) ||
        result.errorCode === "context_length_exceeded" ||
        result.errorType === "context_length_exceeded"));

  return (
    // Local turn deduplication is not an account or provider failure.
    (result.status === 409 &&
      (result.errorCode === "turn_in_progress" || result.errorType === "turn_in_progress")) ||
    // A breaker-open refusal is the breaker's own voice — never account evidence.
    isBreakerOpenRefusalResult(result) ||
    result.status === 499 ||
    result.errorCode === "client_disconnected" ||
    result.errorType === "client_disconnected" ||
    // Client abort surfaced as a bare error (no statusCode → defaults to 502):
    // a local lifecycle event, not a provider failure (#4602 policy).
    isLocalStreamLifecycleError(result.error) ||
    isLocalExecutionError(result.error) ||
    (result.response ? getTrustedLocalRateLimitResponse(result.response) !== null : false) ||
    result.errorCode === "plugin_block" ||
    result.errorType === "plugin_block" ||
    // #14815: translation fails locally on the client's body — no account is at fault.
    result.errorCode === TRANSLATION_FAILURE_CODE ||
    (is401 && hasExtraKeys) ||
    // Cursor's typed model-unavailable 404 and retired-model 410 / permanent-404
    // responses (#21882) are model-scoped lockouts, not malformed requests: let them
    // reach markAccountUnavailable so only the dead model is locked while ordinary
    // invalid_request_error (including 400) remains request-scoped.
    (isRequestScopedUpstreamFailure({
      code: result.errorCode,
      type: result.errorType,
      status: result.status,
    }) &&
      !(provider === "cursor" && isModelNotFound404(result.status, errorText)) &&
      !(
        result.status === 410 ||
        (result.status === 404 && isModelPermanentlyUnavailable(errorText))
      ) &&
      // The codex ChatGPT-account refusal often arrives typed `invalid_request_error`; it is
      // still ACCOUNT-scoped, so it must not skip the rotation the text check above allows.
      !isCodexChatgptUnsupportedModelText(errorText, provider) &&
      // #23854: ChatGPT's Subscription Sharing usage limit is a connection quota window.
      !isChatGPTSubscriptionSharingQuota(provider, result.status, errorText, {
        code: result.errorCode,
        type: result.errorType,
      })) ||
    isSelfInflictedUpstreamTimeout(result.status, result.errorType, provider) ||
    // #14948: a ChatGPT Web browser-bridge failure is local, not an account failure.
    isChatGptWebBridgeFailure(provider, result.error) ||
    isReqScoped400
  );
}

export function resolveDelayMs(value: unknown, fallback: number): number {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue) || numericValue < 0) return fallback;
  return numericValue;
}

/**
 * Resolve the effective semaphore `maxConcurrency` for a round-robin combo
 * target from its connection's per-account concurrency cap.
 *
 * `cap` is the connection's `maxConcurrent` (provider_connections.max_concurrent).
 * A positive cap is honored (floored to a whole slot count); null / undefined /
 * <= 0 / non-finite all mean "no per-connection limit" and fall back to the
 * combo-level concurrency. This keeps subscription accounts with a tiny
 * concurrency ceiling (e.g. GLM/MiniMax ≈ 1) from being flooded.
 */
export function effectiveMaxConcurrency(cap: number | null | undefined, fallback: number): number {
  if (typeof cap === "number" && Number.isFinite(cap) && cap > 0) {
    return Math.floor(cap);
  }
  return fallback;
}

export function comboModelNotFoundResponse(message: string) {
  return errorResponse(404, message);
}

export function getTargetProvider(modelStr: string, providerId?: string | null): string {
  const parsed = parseModel(modelStr);
  return providerId || parsed.provider || parsed.providerAlias || "unknown";
}

export function isStreamReadinessFailureErrorBody(errorBody: unknown): boolean {
  if (!errorBody || typeof errorBody !== "object") return false;
  const error = (errorBody as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  const code = (error as Record<string, unknown>).code;
  return code === "STREAM_READINESS_TIMEOUT" || code === "STREAM_EARLY_EOF";
}

/**
 * A STREAM_EARLY_EOF specifically: the upstream accepted the request (HTTP 200), opened the
 * SSE stream, then closed it before emitting a single non-ping event.
 *
 * This is deliberately NOT the same signal as STREAM_READINESS_TIMEOUT. The readiness probe
 * is a pre-flight liveness check on a connection we have not committed to yet, so failing it
 * says "this connection looks stale", not "this provider is failing". An early EOF is the
 * opposite: the provider took the request and then failed to serve it, which is an upstream
 * failure by any reasonable definition.
 *
 * `isStreamReadinessFailureErrorBody` still covers both codes because the transient-retry and
 * semaphore-cooldown paths in combo.ts want identical treatment for both. Only the
 * whole-provider circuit breaker needs to tell them apart — see
 * `shouldRecordProviderBreakerFailure`.
 */
export function isStreamEarlyEofErrorBody(errorBody: unknown): boolean {
  if (!errorBody || typeof errorBody !== "object") return false;
  const error = (errorBody as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  return (error as Record<string, unknown>).code === "STREAM_EARLY_EOF";
}

/**
 * A local per-API-key token-limit breach surfaces as a 429 tagged with
 * errorCode "TOKEN_LIMIT_EXCEEDED" (see chatCore.ts Tier 2 early return). This
 * is NOT an upstream rate limit, so the combo loop must not cool the shared
 * account/provider, must not add it to transientRateLimitedProviders, and must
 * not retry it transiently — it propagates to the client as a terminal 429.
 */
export function isTokenLimitBreachErrorBody(errorBody: unknown): boolean {
  if (!errorBody || typeof errorBody !== "object") return false;
  const error = (errorBody as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  return (error as Record<string, unknown>).code === "TOKEN_LIMIT_EXCEEDED";
}

/**
 * A local per-API-key POLICY breach: this OmniRoute instance refused the
 * candidate before dispatch because of the key's own limits, not because an
 * upstream said no. Today that is the token-limit 429 above and the metered
 * dollar-budget 429 ("BUDGET_EXCEEDED", see handleSingleModelChat in
 * src/sse/handlers/chat.ts).
 *
 * Both share one consequence: the shared account/provider is healthy and must
 * not be cooled, deprioritised or retried as if an upstream had rate-limited
 * it. They differ in what comes next, and the combo loop gets that right
 * without another flag — a token limit is key-scoped, so every remaining
 * candidate breaches it too and the loop runs out of targets; a budget breach
 * is scoped to candidates that draw on the allowance, so the loop advances and
 * a flat-rate candidate still serves the request.
 */
export function isLocalKeyPolicyBreachErrorBody(errorBody: unknown): boolean {
  return isTokenLimitBreachErrorBody(errorBody) || isBudgetBreachErrorBody(errorBody);
}

/**
 * The metered dollar budget refused this candidate before dispatch — see the
 * eligibility gate in handleSingleModelChat. Only candidates that DRAW on the
 * allowance can raise it, so it is never a verdict on the combo as a whole.
 */
export function isBudgetBreachErrorBody(errorBody: unknown): boolean {
  if (!errorBody || typeof errorBody !== "object") return false;
  const error = (errorBody as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  return (error as Record<string, unknown>).code === "BUDGET_EXCEEDED";
}

/** Local limiter capacity is not an upstream/provider failure and must not cascade. */
export function isLocalQueueCapacityErrorBody(errorBody: unknown): boolean {
  if (!errorBody || typeof errorBody !== "object") return false;
  const error = (errorBody as Record<string, unknown>).error;
  if (!error || typeof error !== "object") return false;
  const code = String((error as Record<string, unknown>).code || "").toUpperCase();
  const type = String((error as Record<string, unknown>).type || "").toLowerCase();
  return (
    code === "RATE_LIMIT_QUEUE_TIMEOUT" ||
    code === "RATE_LIMIT_QUEUE_FULL" ||
    code === "RATE_LIMIT_QUEUE_WEDGED" ||
    type === "local_queue_capacity"
  );
}

export function toRecordedTarget(target: ResolvedComboTarget) {
  return {
    executionKey: target.executionKey,
    stepId: target.stepId,
    provider: target.provider,
    providerId: target.providerId,
    connectionId: target.connectionId,
    label: target.label,
  };
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 100;
  return Math.max(0, Math.min(100, value));
}

/**
 * Remaining quota (0..100) from a fetched quota snapshot, or `null` when the snapshot is
 * UNREADABLE: missing, not an object, or an object with no parseable window and no finite
 * `percentUsed` (#15347). A telemetry failure is evidence about the telemetry, not the
 * provider, so it must never be reported as full quota; callers decide how it ranks.
 *
 * `null` from a quota fetcher means "could not read it" (network error, missing credentials,
 * message-only usage). A provider with no cap is NOT that: it reports `unlimited: true`
 * (see `convertUsageToQuotaInfo`), which is a real reading of full headroom.
 */
export function quotaRemainingPercentFromQuota(
  quota: unknown,
  scope?: { provider?: string | null; requestedModel?: string | null }
): number | null {
  if (!quota || typeof quota !== "object") return null;
  const record = quota as Record<string, unknown>;
  if (record.unlimited === true) return 100;

  const windows = record.windows;
  if (windows && typeof windows === "object" && !Array.isArray(windows)) {
    const fromWindows = remainingPercentFromQuotaWindows(windows as Record<string, unknown>, scope);
    if (fromWindows !== null) return fromWindows;
  }

  if (record.limitReached === true) return 0;

  const percentUsed = finitePercentUsed(record.percentUsed);
  if (percentUsed !== null) return clampPercent((1 - percentUsed) * 100);
  return null;
}

export const QUOTA_BLOCKING_CONNECTION_STATUSES = new Set([
  "banned",
  "credits_exhausted",
  "deactivated",
  "expired",
  "rate_limited",
]);

export function normalizeConnectionStatus(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function hasFutureRateLimitUntil(value: unknown): boolean {
  if (value == null || value === "") return false;
  if (typeof value !== "string" && typeof value !== "number" && !(value instanceof Date))
    return false;
  const time = cooldownUntilMs(value);
  return Number.isFinite(time) && time > Date.now();
}

/**
 * #12168: mirrors ERROR_LABEL_GRACE_MS in src/lib/quota/connectionRecovery.ts — a
 * bare status label with no cooldown timestamp is only trusted while the failure
 * that wrote it is recent. Kept in sync with that constant deliberately: both
 * answer the same question ("is this label still meaningful?") and they must not
 * disagree, or a connection the recovery job considers healthy would still be
 * pre-skipped by combo dispatch.
 */
const UNAVAILABLE_LABEL_GRACE_MS = 60 * 1000;

/**
 * True when a bare `unavailable` label should still be honoured: the recorded
 * failure is inside the grace window. A missing/unparseable lastErrorAt is
 * treated as stale (not blocking) — an unbounded skip is exactly the failure
 * mode #12168 reported, and one extra upstream attempt is far cheaper than a
 * permanently dark connection pool.
 */
export function isWithinUnavailableGrace(lastErrorAt: unknown): boolean {
  if (lastErrorAt == null || lastErrorAt === "") return false;
  const time = new Date(String(lastErrorAt)).getTime();
  if (!Number.isFinite(time)) return false;
  return Date.now() - time < UNAVAILABLE_LABEL_GRACE_MS;
}

export function getConnectionStatusQuotaCutoffReason(
  connection: Record<string, unknown> | undefined
): string | undefined {
  if (!connection) return undefined;
  const status = normalizeConnectionStatus(connection.testStatus);
  if (QUOTA_BLOCKING_CONNECTION_STATUSES.has(status)) return status;
  if (status === "unavailable" && hasFutureRateLimitUntil(connection.rateLimitedUntil)) {
    return "rate_limited";
  }
  return undefined;
}

/**
 * Pre-dispatch skip for a combo target whose connection is already on a
 * persisted cooldown. Combo previously only learned that from AUTH after a
 * real upstream call, so a burst could burn max_concurrent slots against a
 * connection that SQLite already marked unavailable until a future reset.
 *
 * Honours a future rateLimitedUntil regardless of testStatus, the terminal
 * statuses that must never be dispatched, and a bare `unavailable` status even
 * when no timestamp was written alongside it.
 */
function isPersistedConnectionOpencodeGoFreeExempt(
  target: { modelStr: string; provider?: string | null },
  connection: Record<string, unknown>
): boolean {
  const connProvider = typeof connection.provider === "string" ? connection.provider : null;
  return isOpencodeGoPlanLimitExemptForModel(
    {
      provider: connProvider,
      lastErrorType: typeof connection.lastErrorType === "string" ? connection.lastErrorType : null,
      lastError: typeof connection.lastError === "string" ? connection.lastError : null,
    },
    target.provider ?? connProvider,
    target.modelStr
  );
}

export function getPersistedConnectionCooldownSkipReason(
  target: { modelStr: string; connectionId?: string | null; provider?: string | null },
  connection: Record<string, unknown> | null | undefined,
  allowRateLimitedConnection = false
): string | null {
  if (!target.connectionId || !connection) return null;
  const verificationUntil = getActiveAntigravityVerificationCooldown(connection);
  if (verificationUntil) {
    return `Skipping ${target.modelStr} — connection ${target.connectionId} requires account verification until ${verificationUntil}`;
  }
  const exemptOpencodeGoFree = isPersistedConnectionOpencodeGoFreeExempt(target, connection);
  if (!exemptOpencodeGoFree && hasFutureRateLimitUntil(connection.rateLimitedUntil)) {
    return `Skipping ${target.modelStr} — connection ${target.connectionId} has persisted cooldown until ${String(connection.rateLimitedUntil)}`;
  }
  if (allowRateLimitedConnection) return null;
  const status = normalizeConnectionStatus(connection.testStatus);
  if (QUOTA_BLOCKING_CONNECTION_STATUSES.has(status)) {
    return `Skipping ${target.modelStr} — connection ${target.connectionId} status=${status}`;
  }
  // `unavailable` with no rateLimitedUntil still means AUTH took this connection out
  // of rotation — markAccountUnavailable() writes the status before, and sometimes
  // without, a timestamp ("Using zai account …" then a real upstream 429). Without
  // this branch a burst still dispatched against a connection AUTH had already retired.
  //
  // #12168: but the skip must be BOUNDED. The original version returned here for any
  // `unavailable` row, which is the raw-label anti-pattern AGENTS.md warns about — the
  // resilience layers are supposed to recover lazily. Its stated justification
  // ("clearAccountError() resets the status on first success") does not hold on this
  // path: this gate runs BEFORE dispatch, so it prevents the very successful request
  // that would call clearAccountError(). A connection left with a stale `unavailable`
  // label and no timestamp could therefore never dispatch again, and the out-of-band
  // recovery job cannot rescue it either — hasElapsedCooldown() there requires a
  // rateLimitedUntil to be present. Result: a whole combo pool could report
  // ALL_TARGETS_SKIPPED with zero upstream attempts, forever.
  //
  // Bound it the same way src/lib/quota/connectionRecovery.ts bounds a bare error
  // label: honour the skip only while the failure is recent (lastErrorAt within the
  // grace window). Past that, treat the label as stale and let the request through —
  // one real attempt then either succeeds (clearing the status) or re-arms the
  // cooldown with a fresh timestamp.
  if (
    !exemptOpencodeGoFree &&
    status === "unavailable" &&
    isWithinUnavailableGrace(connection.lastErrorAt)
  ) {
    return `Skipping ${target.modelStr} — connection ${target.connectionId} status=unavailable`;
  }
  return null;
}

/**
 * Async wrapper around `getPersistedConnectionCooldownSkipReason` for the combo
 * dispatchers, which must re-check the persisted cooldown before EVERY upstream
 * attempt — not just once before the retry loop.
 *
 * The retry path is exactly where the stale-read risk lives: a sibling request in
 * the same burst can write `rate_limited_until` while this attempt is sleeping out
 * its retry delay, so the caller passes a cache-bypassing fetcher for retry > 0
 * (the readCache TTL is 5s, long enough to serve a "no cooldown" snapshot written
 * before the 429 landed).
 *
 * Kept dependency-free — the fetcher is injected, so this module stays pure and
 * unit-testable without a DB.
 */
export async function resolvePersistedConnectionCooldownSkipReason(
  target: { modelStr: string; connectionId?: string | null },
  fetchConnection: (id: string) => Promise<Record<string, unknown> | null | undefined>,
  allowRateLimitedConnection = false
): Promise<string | null> {
  if (!target.connectionId) return null;
  let connection: Record<string, unknown> | null | undefined;
  try {
    connection = await fetchConnection(target.connectionId);
  } catch {
    // A DB read failure must never block dispatch — fall through to the upstream call.
    return null;
  }
  return getPersistedConnectionCooldownSkipReason(target, connection, allowRateLimitedConnection);
}

/** @param {string} errorText */
export function isContextOverflow400(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  if (isTokenRateLimitWording(text)) return false;
  return (
    /\bcontext.*(?:length_exceeded|too long|overflow|exceeded|window|limit)\b/i.test(text) ||
    /exceeds.*context/i.test(text) ||
    /input exceeds maximum input tokens(?:\s*[,.]|$)/i.test(text) ||
    /your input exceeds/i.test(text) ||
    isContextOverflowText(text)
  );
}

export function isContextOverflowFailure(
  errorText: string | null | undefined,
  error?: { code?: string | null; type?: string | null }
): boolean {
  return isInputBoundRequestFailure(error) || isContextOverflow400(errorText);
}

/** @param {string} errorText */
export function isParamValidation400(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  return (
    /\bmax_tokens\b.*(?:illegal|must|range|invalid)/i.test(text) ||
    /\bparameter is illegal\b/i.test(text) ||
    /\bis illegal.*range\b/i.test(text) ||
    PARAM_VALIDATION_PATTERNS.some((p) => p.test(text))
  );
}

/** The target does not serve this model. A rejected parameter that names the model is not that. */
function isModelAvailability400(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  return (
    isModelScoped400(text) &&
    !/\b(?:parameters?|arguments?|fields?|propert(?:y|ies)|extra inputs?|invalid value)\b/i.test(
      text
    )
  );
}

/**
 * The request does not fit this target's context window. isContextOverflow400() also matches text
 * that only names a token or context field ("Unknown field: max_tokens"), so that needs explicit
 * context wording too.
 */
function isContextLimit400(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  return (
    isContextOverflow400(text) &&
    (/\bcontext (?:length|window|limit)\b|\bcontext_(?:length|window)_exceeded\b|\bexceed\w*\b.{0,80}\bcontext/i.test(
      text
    ) ||
      !/\bmax[_\s-]?(?:(?:completion|output)[_\s-]?)?tokens|\bcontext_/i.test(text))
  );
}
