import { acceptModelAvailabilityResponse } from "../../services/modelAvailabilityEvidence.ts";
import { textualToolGateForRequest } from "../../translator/helpers/textualToolGate.ts";
import type {
  HttpAttemptSelection,
  HttpAttemptRejectionSlot,
} from "../../utils/providerHttpAttempts.ts";
/**
 * Non-streaming provider leg - one round of provider execution.
 * Extracted from chatCore.ts (lines ~3804-5096) by symbol boundaries.
 *
 * Owns: expectedConnectionId, allowAccountRotation, allowModelFallback.
 * Does NOT write terminal side effects (usage_history, cost, memory extraction).
 * Returns usage in both ok and error results.
 */

import type {
  ProviderLegUsage,
  ProviderLegReceipt,
  ChatCoreErrorResult,
  NonStreamingProviderLegResult,
} from "@/lib/skills/toolLoopTypes.ts";
import type {
  ProviderExecutionOutcome,
  ProviderExecutionPolicy,
} from "./providerExecutionPipeline.ts";
import { bufferedResponsesFailure, readBufferedQuotaError } from "./bufferedResponsesFailure.ts";
import { translateNonStreamingClientResponse } from "./nonStreamingClientTranslate.ts";
import { parseNonStreamingResponseBody, isJsonRecord } from "./nonStreamingResponseParse.ts";
import { NonStreamingResponseTooLargeError } from "./nonStreamingResponseBody.ts";
import { mergeResponseToolNameMap, restoreNonStreamingToolNames } from "./passthroughToolNames.ts";
import { inheritApiKeyFailureFence } from "./apiKeyFailureFence.ts";
import { inheritCodexResponseFence } from "../../services/codexAccount/fences.ts";
import { markLocalExecutionFailureResponse } from "../../utils/localExecutionFailureResponse.ts";
import { isLocalExecutionFailureError } from "../../services/combo/comboPredicates.ts";
import { extractUsageFromResponse } from "../usageExtractor.ts";
import { readDigitalOceanError } from "../../utils/digitaloceanError.ts";
import { readDigitalOceanResetAt } from "../../services/rateLimitManager/headers.ts";
import { cacheCreationFields } from "../../utils/cacheWriteUsage.ts";
import { sanitizeUsagePayloadForRequest } from "../../utils/usageTracking.ts";
import {
  readResponsesReportedUsd,
  withReportedResponsesAccounting,
  withResponsesUsageAmount,
} from "../../utils/responsesReportedUsageAmount.ts";
import { readBuyerCostMicro } from "../../utils/buyerCostMicro.ts";
import {
  createErrorResult,
  formatProviderError,
  parseProseRetryDelayMs,
  readErrorBodyText,
} from "../../utils/error.ts";
import { readCappedUpstreamRetryAfterMs } from "../../services/upstreamRetryAfter.ts";
import { isLocalStreamLifecycleError } from "@/shared/utils/circuitBreaker";
import { getRetryAfterMs, getSafeErrorMetadata } from "./streamErrorResult.ts";
import { markTrustedLocalRateLimitResponse } from "../../services/rateLimitManager/errors.ts";
import { isRefreshNotStartedError } from "../../services/tokenRefresh/refreshNotStarted.ts";
import { applyTransportReplayPolicy } from "../../utils/noReplayResponse.ts";
import {
  MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
  MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
  MALFORMED_TOOL_CALL_ARGUMENTS_TYPE,
  MalformedToolCallArgumentsError,
} from "./malformedToolCallArguments.ts";
import {
  ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE,
  REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE,
} from "../../config/constants.ts";
import { unwrapClinepassEnvelope } from "../../utils/clinepassEnvelope.ts";
import { unwrapClineNonStreamingEnvelope } from "./clineResponseEnvelope.ts";
import {
  isModelUnavailableError,
  isContextOverflowError,
} from "../../services/modelFamilyFallback.ts";
import { isEmptyContentResponse } from "../../services/errorClassifier.ts";
import { createRequestFamilyFallback } from "../../services/modelFamilyFallbackPolicy.ts";
import { hasTrustedEmptyTurn } from "../../utils/emptyTurnPolicy.ts";
import { inheritNoSameConnectionReplayResponse } from "../../utils/noReplayResponse.ts";
import {
  hasGeminiTransientFinish,
  wantsGeminiTransientFinishRetry,
} from "../../utils/geminiTransientFinish.ts";
import { FORMATS } from "../../translator/formats.ts";
import { scopeGeminiThoughtSignatureNamespace } from "../../services/geminiThoughtSignatureStore.ts";
import { hasActiveClaudeThinking } from "../../utils/thinkingBudget.ts";

/* -- exported types -------------------------------------------------------- */

export interface ChatCoreExecutorResult {
  response: Response;
  upstreamHttpSelection?: HttpAttemptSelection | null;
  url: string;
  headers: Record<string, string>;
  transformedBody: unknown;
  transport?: string;
  upstreamDiagnostic?: Record<string, unknown>;
  _executionCredentials?: Record<string, unknown>;
  _accountSemaphoreRelease?: () => void;
}

export interface ProviderLegRotationPolicy {
  allowAccountRotation?: boolean;
}

export interface ProviderLegInput {
  phase: "initial" | "follow-up";
  sourceBody: Record<string, unknown>;
  expectedConnectionId?: string;
  allowAccountRotation: boolean;
  allowModelFallback: boolean;
  hasApiKeyMetadata?: boolean;
  executeProviderRequest: (
    model: string,
    allowDedup: boolean,
    policy?: ProviderLegRotationPolicy,
    rejection?: HttpAttemptRejectionSlot
  ) => Promise<ChatCoreExecutorResult>;
  /**
   * Optional 6b seam. When set, the first send goes through the shared
   * pipeline (one wire send + account/model recovery). ClinePass empty
   * retry and empty-content fallback still use executeProviderRequest.
   */
  runProviderExecution?: (input: {
    upstreamHttpRejection?: HttpAttemptRejectionSlot;
    policy: Readonly<ProviderExecutionPolicy>;
    model: string;
    translatedBody: Record<string, unknown>;
  }) => Promise<ProviderExecutionOutcome>;
  setRequestWireState: (state: {
    translatedBody: Record<string, unknown>;
    effectiveModel: string;
  }) => void;
  sourceFormat?: string;
  targetFormat?: string;
  clientResponseFormat?: string;
  provider?: string;
  /** B12: per-provider ceiling (ms) for a wait taken from the upstream Retry-After header. */
  retryAfterHeaderMaxMs?: number;
  model?: string;
  connectionId?: string;
  getCurrentConnectionId?: () => string;
  effectiveModel?: string;
  translatedBody?: Record<string, unknown>;
  toolNameMap?: Map<string, string> | null;
  customToolNames?: ReadonlySet<string>;
  toolSearchToolNames?: ReadonlySet<string>;
  requestToolIdentityMap?: Map<string, { namespace?: string; name: string }> | null;
  reasoningCacheScope?: string | null;
  /** Canonical requested model used by the read-side translation; defaults to `model`. */
  reasoningCacheModel?: string;
  videoTranscriptSensitive?: boolean;
  /** Normalized OpenAI transcript reported by translateRequest for Responses-API
   *  targets (their body has `input`, not `messages`) — the replay-cache write
   *  side must digest the same transcript the read side keyed plain turns on. */
  reasoningReplayHistory?: unknown[] | null;
  clientHeaders?: Headers | Record<string, unknown> | null;
  isClaudeCodeCompatible?: boolean;
  sleep?: (ms: number) => Promise<void>;
  log?: {
    info?: (tag: string, msg: string) => void;
    warn?: (tag: string, msg: string) => void;
    error?: (tag: string, msg: string) => void;
  };
}

/* -- helpers --------------------------------------------------------------- */

function buildReceipt(
  input: ProviderLegInput,
  params: {
    buyerCostMicro?: number | null;
    httpStatus: number;
    errorType: string | null;
    usage: ProviderLegUsage | null;
    termination: string;
    latencyMs: number;
    startedAt: string;
    endedAt: string;
    connectionId: string;
    model: string;
  }
): ProviderLegReceipt {
  return {
    index: input.phase === "initial" ? 0 : 1,
    buyerCostMicro: params.buyerCostMicro ?? null,
    connectionId: params.connectionId,
    provider: input.provider ?? "unknown",
    model: params.model,
    startedAt: params.startedAt,
    endedAt: params.endedAt,
    latencyMs: params.latencyMs,
    httpStatus: params.httpStatus,
    errorType: params.errorType,
    usage: params.usage,
    serviceTier: null,
    computedCostUsd: null,
    toolCalls: [],
    termination: params.termination,
    clientVisible: true,
  };
}

function extractUsage(
  responseBody: Record<string, unknown>,
  provider: string
): ProviderLegUsage | null {
  return summarizeUsage(extractUsageFromResponse(responseBody, provider));
}

function summarizeUsage(raw: unknown): ProviderLegUsage | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const pt = typeof r.prompt_tokens === "number" ? r.prompt_tokens : 0;
  const ct = typeof r.completion_tokens === "number" ? r.completion_tokens : 0;
  return {
    ...cacheCreationFields(raw),
    prompt_tokens: pt,
    completion_tokens: ct,
    total_tokens: typeof r.total_tokens === "number" ? r.total_tokens : pt + ct,
    cached_tokens: typeof r.cached_tokens === "number" ? r.cached_tokens : undefined,
    cache_read_input_tokens:
      typeof r.cache_read_input_tokens === "number" ? r.cache_read_input_tokens : undefined,
    cache_creation_input_tokens:
      typeof r.cache_creation_input_tokens === "number" ? r.cache_creation_input_tokens : undefined,
    reasoning_tokens: typeof r.reasoning_tokens === "number" ? r.reasoning_tokens : undefined,
  };
}

// Errors chatCore maps itself (the four lease fence codes of managedLeaseFence.ts, semaphore 429, queued account unavailable 409). Every send must surface them as is.
function rethrowIfOwnedByCaller(error: unknown): void {
  const code = (error as { code?: unknown } | null)?.code;
  if (
    code === "SEMAPHORE_TIMEOUT" ||
    code === "SEMAPHORE_QUEUE_FULL" ||
    code === "QUEUED_ACCOUNT_UNAVAILABLE" ||
    code === "MUSE_OWNERSHIP_REJECTED" ||
    code === "LEASE_REQUIRED" ||
    code === "LEASE_FENCE_STALE" ||
    code === "LEASE_AUTHORIZATION_MISMATCH" ||
    code === "LEASE_CONNECTION_MISMATCH"
  ) {
    throw error;
  }
}

// A re-send also surfaces a client abort: the first send turns it into a 499 result, but a
// swallowed abort in a re-send would otherwise come back as a provider 502.
function rethrowIfResendMustStop(error: unknown): void {
  rethrowIfOwnedByCaller(error);
  if (isLocalStreamLifecycleError(error)) throw error;
}

function legError(
  status: number,
  message: string,
  originalError?: unknown,
  retryAfterMs?: number | null,
  errorCode?: string,
  errorType?: string,
  opts?: { passthrough?: boolean }
): ChatCoreErrorResult {
  // createErrorResult(..., errorCode, errorType, upstreamDetails, opts)
  // - opts is the 7th arg, not the 6th.
  const result = createErrorResult(
    status,
    message,
    retryAfterMs ?? null,
    errorCode,
    errorType,
    undefined,
    opts
  );
  (result as ChatCoreErrorResult).originalError = originalError;
  return result as ChatCoreErrorResult;
}

function checkConnectionIdentity(
  input: ProviderLegInput,
  startMs: number,
  startedAt: string,
  currentModel: string,
  context: string
): NonStreamingProviderLegResult | null {
  if (!input.expectedConnectionId || !input.getCurrentConnectionId) return null;
  const currentConnId = input.getCurrentConnectionId();
  if (currentConnId !== input.expectedConnectionId) {
    const receipt = buildReceipt(input, {
      httpStatus: 409,
      errorType: "lease_error",
      usage: null,
      termination: "connection_mismatch",
      latencyMs: Date.now() - startMs,
      startedAt,
      endedAt: new Date().toISOString(),
      connectionId: currentConnId,
      model: currentModel,
    });
    const errorResult = legError(
      409,
      `Follow-up connection does not match initial connection (${context})`,
      new Error("connection_mismatch"),
      null,
      "LEASE_CONNECTION_MISMATCH",
      "lease_error"
    );
    return {
      kind: "error",
      result: errorResult as ChatCoreErrorResult,
      receipt,
      usage: null,
    };
  }
  return null;
}

function parseRetryAfterHeaderMs(response: Response): number | null {
  const retryAfterHeader = response.headers?.get?.("retry-after");
  const retryAfterSec = Number.parseInt(retryAfterHeader ?? "", 10);
  if (Number.isFinite(retryAfterSec) && retryAfterSec > 0) {
    return retryAfterSec * 1000;
  }
  const retryAfterDate = retryAfterHeader ? new Date(retryAfterHeader).getTime() : NaN;
  if (Number.isFinite(retryAfterDate) && retryAfterDate > Date.now()) {
    return retryAfterDate - Date.now();
  }
  return null;
}

/**
 * The upstream wait in ms. With `retryAfterHeaderMaxMs` set (B12), the header is read through the
 * per-provider ceiling for internal waits; the DigitalOcean reset fallback is never capped.
 */
function parseRetryAfterMs(
  response: Response,
  provider: string | null,
  retryAfterHeaderMaxMs?: number
): number | null {
  const headerMs =
    retryAfterHeaderMaxMs === undefined
      ? parseRetryAfterHeaderMs(response)
      : readCappedUpstreamRetryAfterMs(response.headers, retryAfterHeaderMaxMs, Date.now());
  if (headerMs !== null) return headerMs;
  const resetAt =
    provider === "digitalocean" && response.status === 429
      ? readDigitalOceanResetAt(response.headers)
      : null;
  return resetAt ? Math.min(resetAt - Date.now(), 86_400_000) : null;
}

function finishOk(
  input: ProviderLegInput,
  params: {
    responseBody: Record<string, unknown>;
    responsePayloadFormat: string;
    looksLikeSSE: boolean;
    requestBody: Record<string, unknown>;
    transformedBody: unknown;
    model: string;
    connectionId: string;
    headers: Headers;
    startMs: number;
    startedAt: string;
    sourceFormat: string;
    targetFormat: string;
    clientResponseFormat: string;
    provider: string;
    upstreamResponse?: Response;
    upstreamHttpSelection?: HttpAttemptSelection | null;
    requestHeaders?: Record<string, string>;
    requestUrl?: string;
  }
): NonStreamingProviderLegResult {
  const buyerCostMicro = readBuyerCostMicro(params.responseBody);
  const failed = bufferedResponsesFailure(input, params, { legError, extractUsage, buildReceipt });
  if (failed) {
    failed.buyerCostMicro = buyerCostMicro;
    failed.receipt.buyerCostMicro = buyerCostMicro ?? null;
    return failed;
  }
  const wantsResponses = params.clientResponseFormat === FORMATS.OPENAI_RESPONSES;
  const reportedAmountUsd = wantsResponses
    ? readResponsesReportedUsd(params.responseBody?.usage, {
        provider: params.provider,
        providerUrl: params.upstreamResponse?.url || params.requestUrl,
      })
    : undefined;
  // F-02: restore + sanitize + translate is the only success tail.
  // Fallback/retry must not skip this with responseToolNameMap: null.
  const restoreClaudeNames = params.sourceFormat === "claude" && params.targetFormat === "claude";
  let body = params.responseBody;
  let responseToolNameMap: Map<string, string> | null;
  [body, responseToolNameMap] = restoreNonStreamingToolNames(
    body,
    input.toolNameMap ?? null,
    params.transformedBody,
    restoreClaudeNames
  );
  sanitizeUsagePayloadForRequest(
    body,
    params.transformedBody || params.requestBody,
    params.responsePayloadFormat
  );
  // Full provider usage, read BEFORE translateNonStreamingClientResponse rewrites the
  // body for the client (applyClientUsageBuffer folds in the #8331 context buffer and
  // can swap in an estimate). Billing needs this object, not the token-only summary:
  // it also carries provider-reported cost/credit fields and the estimate marker.
  const billingUsage = withReportedResponsesAccounting(
    extractUsageFromResponse(body, params.provider),
    params.responsePayloadFormat === FORMATS.OPENAI_RESPONSES ? reportedAmountUsd : undefined
  );
  const usage = summarizeUsage(billingUsage);
  const inputModel = input.model;
  const paramsModel = params.model;
  const clientTranslate = translateNonStreamingClientResponse({
    responseBody: body,
    responsePayloadFormat: params.responsePayloadFormat,
    clientResponseFormat: params.clientResponseFormat,
    sourceFormat: params.sourceFormat,
    provider: params.provider,
    model: params.model,
    requestBody: params.requestBody,
    clientRequestBody: input.sourceBody ?? null,
    signatureNamespace: scopeGeminiThoughtSignatureNamespace(params.connectionId, params.model),
    historyMessages:
      (input.translatedBody as { messages?: unknown[] } | null | undefined)?.messages ??
      input.reasoningReplayHistory ??
      null,
    responseToolNameMap,
    customToolNames: input.customToolNames,
    toolSearchToolNames: input.toolSearchToolNames,
    requestToolIdentityMap: input.requestToolIdentityMap ?? null,
    reasoningCacheScope: input.reasoningCacheScope ?? null,
    reasoningCacheModel: input.reasoningCacheModel ?? inputModel ?? paramsModel,
    videoTranscriptSensitive: input.videoTranscriptSensitive,
    clientHeaders: input.clientHeaders ?? null,
    isClaudeCodeCompatible: input.isClaudeCodeCompatible ?? false,
    // Same intent the streaming path computes in chatCore before building the
    // SSE transform. Threading it here is what makes `stream:false` and
    // `stream:true` agree on whether upstream reasoning may surface as a
    // thinking block; the non-streaming converter used to never receive it.
    requestedThinking: hasActiveClaudeThinking(input.sourceBody ?? {}),
    phase: input.phase === "initial" ? "final" : "intermediate",
    connectionId: params.connectionId,
  });
  const receipt = buildReceipt(input, {
    buyerCostMicro,
    httpStatus: 200,
    errorType: null,
    usage,
    termination: "completed",
    latencyMs: Date.now() - params.startMs,
    startedAt: params.startedAt,
    endedAt: new Date().toISOString(),
    connectionId: params.connectionId,
    model: params.model,
  });
  acceptModelAvailabilityResponse(params.upstreamResponse);
  return {
    kind: "ok",
    response: wantsResponses
      ? withResponsesUsageAmount(clientTranslate.response, reportedAmountUsd)
      : clientTranslate.response,
    responseForMemoryExtraction: clientTranslate.responseForMemoryExtraction,
    providerBody: body,
    providerRequest: input.translatedBody ?? {},
    usage,
    billingUsage,
    buyerCostMicro,
    responsePayloadFormat: params.responsePayloadFormat,
    looksLikeSSE: params.looksLikeSSE,
    connectionId: params.connectionId,
    headers: params.headers,
    upstreamResponse: params.upstreamResponse,
    upstreamHttpSelection: params.upstreamHttpSelection ?? null,
    requestHeaders: params.requestHeaders,
    requestUrl: params.requestUrl,
    receipt,
  };
}

const DEFAULT_CLINEPASS_sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/* -- main leg function ----------------------------------------------------- */

export async function runNonStreamingProviderLeg(
  input: ProviderLegInput
): Promise<NonStreamingProviderLegResult> {
  const startedAt = new Date().toISOString();
  const startMs = Date.now();
  const effectiveModel = input.effectiveModel ?? input.model ?? "unknown";
  const currentModel = effectiveModel;
  const provider = input.provider ?? "unknown";
  const sourceFormat = input.sourceFormat ?? "openai";
  const targetFormat = input.targetFormat ?? "openai";
  const clientResponseFormat = input.clientResponseFormat ?? "openai";
  const connectionId = input.connectionId ?? "unknown";
  const familyFallback = createRequestFamilyFallback(provider, {
    headers: input.clientHeaders,
    hasApiKeyMetadata: input.hasApiKeyMetadata,
    connectionId: () => input.getCurrentConnectionId?.() ?? connectionId,
  });
  const log = input.log;

  // -- Phase policy: follow-up blocks rotation and fallback -------------------
  const allowAccountRotation = input.phase === "follow-up" ? false : input.allowAccountRotation;
  const allowModelFallback = input.phase === "follow-up" ? false : input.allowModelFallback;

  // -- Rotation policy for executor ------------------------------------------
  const rotationPolicy: ProviderLegRotationPolicy = {
    allowAccountRotation,
  };

  // F-01: lease identity is checked BEFORE any wire send. A follow-up whose
  // lease already rotated must not spend an upstream round then 409.
  const mismatchAtEntry = checkConnectionIdentity(
    input,
    startMs,
    startedAt,
    currentModel,
    "before_executor"
  );
  if (mismatchAtEntry) return mismatchAtEntry;

  // -- Execute request --------------------------------------------------------
  // Update wire state before every executor call
  input.setRequestWireState({
    translatedBody: (input.translatedBody ?? input.sourceBody) as Record<string, unknown>,
    effectiveModel: currentModel,
  });

  const policy: Readonly<ProviderExecutionPolicy> = {
    allowAccountRotation,
    allowModelFallback,
    expectedConnectionId: input.expectedConnectionId,
  };

  let upstreamHttpSelection: HttpAttemptSelection | null = null;
  let executorResult: ChatCoreExecutorResult;
  const rejection: HttpAttemptRejectionSlot = { selection: null };
  try {
    if (input.runProviderExecution) {
      const outcome = await input.runProviderExecution({
        upstreamHttpRejection: rejection,
        policy,
        model: currentModel,
        translatedBody: (input.translatedBody ?? input.sourceBody) as Record<string, unknown>,
      });
      upstreamHttpSelection = outcome.upstreamHttpSelection ?? null;
      if (outcome.kind === "error") {
        if (
          outcome.result.status === 409 &&
          outcome.result.errorCode === "LEASE_CONNECTION_MISMATCH"
        ) {
          const receipt = buildReceipt(input, {
            httpStatus: 409,
            errorType: "lease_error",
            usage: null,
            termination: "connection_mismatch",
            latencyMs: Date.now() - startMs,
            startedAt,
            endedAt: new Date().toISOString(),
            connectionId: outcome.connectionId || connectionId,
            model: outcome.model || currentModel,
          });
          return {
            kind: "error",
            upstreamHttpSelection,
            result: outcome.result,
            receipt,
            usage: null,
          };
        }
        const raw = outcome.result.error || "Provider request failed";
        const alreadyPrefixed = /^\[[^\]]+\]:/.test(raw);
        const formatted = alreadyPrefixed
          ? raw
          : formatProviderError(
              new Error(raw),
              provider,
              outcome.model || currentModel,
              outcome.result.status
            );
        const receipt = buildReceipt(input, {
          httpStatus: outcome.result.status,
          errorType: outcome.result.errorType ?? null,
          usage: outcome.providerUsage,
          termination: "provider_error",
          latencyMs: Date.now() - startMs,
          startedAt,
          endedAt: new Date().toISOString(),
          connectionId: outcome.connectionId || connectionId,
          model: outcome.model || currentModel,
        });
        const sanitized = legError(
          outcome.result.status,
          formatted,
          undefined,
          // Keep the upstream retry hint on the sanitized response: the pipeline's parsed hint
          // (header or body, restated 429), with provider-specific header fallback.
          outcome.result.retryAfterMs ??
            (outcome.result.response ? parseRetryAfterMs(outcome.result.response, provider) : null),
          outcome.result.errorCode,
          outcome.result.errorType,
          { passthrough: input.sourceFormat === "claude" }
        );
        // The sanitized response still answers for the attempt's Codex owner: failure writes
        // keyed on it must use that attempt's fence, not the invocation's original one.
        if (outcome.result.response && sanitized.response) {
          inheritCodexResponseFence(outcome.result.response, sanitized.response);
          inheritApiKeyFailureFence(outcome.result.response, sanitized.response);
          inheritNoSameConnectionReplayResponse(outcome.result.response, sanitized.response);
        }
        return {
          kind: "error",
          upstreamHttpSelection,
          result: {
            ...sanitized,
            // Never relay the raw upstream Response (body, Set-Cookie, other headers) to the
            // client: legError() above built the sanitized one. Upstream headers stay on
            // `upstreamHeaders` for server-side classification only.
            internalRetryAfterMs:
              outcome.result.internalRetryAfterMs !== undefined
                ? outcome.result.internalRetryAfterMs
                : outcome.result.response && input.retryAfterHeaderMaxMs !== undefined
                  ? parseRetryAfterMs(
                      outcome.result.response,
                      provider,
                      input.retryAfterHeaderMaxMs
                    )
                  : undefined,
            rawMessage: outcome.result.rawMessage || outcome.result.error,
            upstreamErrorBody: outcome.result.upstreamErrorBody,
            upstreamHeaders: outcome.result.upstreamHeaders ?? outcome.result.response?.headers,
          },
          upstreamDiagnostic: outcome.upstreamDiagnostic,
          receipt,
          usage: outcome.providerUsage,
        };
      }
      executorResult = {
        response: outcome.response,
        url: outcome.url,
        headers: outcome.headers,
        transformedBody: outcome.transformedBody,
        upstreamDiagnostic: outcome.upstreamDiagnostic,
        upstreamHttpSelection: outcome.upstreamHttpSelection ?? null,
      };
    } else {
      executorResult = await input.executeProviderRequest(
        currentModel,
        input.phase === "initial",
        rotationPolicy,
        rejection
      );
    }
  } catch (error) {
    rethrowIfOwnedByCaller(error);
    // The Command Code CLI fallback reads the whole reply inside execute() and throws the typed
    // error for a tool call it cannot turn into an object. End it as the translator path does
    // (nonStreamingResponse.ts): a content-free 502 the router treats as request-scoped, so the
    // connection is not retried, cooled down or counted on the breaker.
    if (error instanceof MalformedToolCallArgumentsError) {
      upstreamHttpSelection = rejection.selection;
      return {
        kind: "error",
        upstreamHttpSelection,
        result: legError(
          502,
          MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
          error,
          null,
          MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
          MALFORMED_TOOL_CALL_ARGUMENTS_TYPE
        ),
        receipt: buildReceipt(input, {
          httpStatus: 502,
          errorType: MALFORMED_TOOL_CALL_ARGUMENTS_TYPE,
          usage: null,
          termination: "provider_error",
          latencyMs: Date.now() - startMs,
          startedAt,
          endedAt: new Date().toISOString(),
          connectionId,
          model: currentModel,
        }),
        usage: null,
      };
    }
    // `abort(reason)` can reject with a raw string that has no `name`/`status`, so
    // `error.name === "AbortError"` is too narrow — that shape fell through to the 502
    // provider-failure default (#7907). chatCore classified this through
    // isLocalStreamLifecycleError before this leg took over the first send; mirror it.
    const isRequestAborted = isLocalStreamLifecycleError(error);
    upstreamHttpSelection = isRequestAborted ? null : rejection.selection;
    // Same order as the streaming leg: an executor error keeps its own HTTP error status
    // (a revoked login stays 401, not a retryable 502).
    const { status: errorStatus, code } = getSafeErrorMetadata(error);
    const failureStatus = isRequestAborted
      ? 499
      : error instanceof Error && error.name === "TimeoutError"
        ? 504
        : errorStatus && errorStatus >= 400 && errorStatus <= 599
          ? errorStatus
          : 502;
    // A client abort is not a provider failure: formatProviderError would stamp the raw
    // upstream text as `[499]: <reason>`, leaking it to the client. chatCore has always
    // normalized this to the fixed "Request aborted".
    const failureMessage = isRequestAborted
      ? "Request aborted"
      : error instanceof Error
        ? formatProviderError(error, provider, currentModel, failureStatus)
        : "Provider request failed";
    // The old non-streaming path reduced every TimeoutError to a bare 504.
    // Preserve only the explicit Antigravity pre-response marker, not arbitrary
    // upstream 504s: the outer account router needs the original failure type.
    const requestScopedTimeout =
      failureStatus === 504 && code === REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE;
    const preResponseTimeout =
      (provider === "antigravity" || provider === "agy") &&
      failureStatus === 504 &&
      code === ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE;
    const timeoutType = requestScopedTimeout
      ? "request_timeout"
      : preResponseTimeout
        ? "upstream_timeout"
        : undefined;
    const receipt = buildReceipt(input, {
      httpStatus: failureStatus,
      errorType: timeoutType ?? null,
      usage: null,
      termination: "provider_error",
      latencyMs: Date.now() - startMs,
      startedAt,
      endedAt: new Date().toISOString(),
      connectionId,
      model: currentModel,
    });
    const circuitOpen = failureStatus === 503 && code === "TLS_CIRCUIT_OPEN";
    const refreshNotStarted = isRefreshNotStartedError(error);
    const errorResult = legError(
      failureStatus,
      failureMessage,
      error,
      circuitOpen ? getRetryAfterMs(error) : null,
      requestScopedTimeout || preResponseTimeout || circuitOpen || refreshNotStarted
        ? code
        : undefined,
      timeoutType
    );
    if (refreshNotStarted) markTrustedLocalRateLimitResponse(errorResult.response, error);
    // A thrown local execution error is ours, not the upstream's: brand the envelope so the
    // combo's crash-storm breaker can tell it apart from an upstream 5xx of the same text.
    if (isLocalExecutionFailureError(error))
      markLocalExecutionFailureResponse(errorResult.response);
    applyTransportReplayPolicy(error, errorResult.response);
    return {
      kind: "error",
      upstreamHttpSelection,
      result: errorResult as ChatCoreErrorResult,
      receipt,
      usage: null,
    };
  }

  upstreamHttpSelection = executorResult.upstreamHttpSelection ?? null;
  const providerResponse = executorResult.response;
  const finalBody = executorResult.transformedBody as Record<string, unknown> | null;

  // -- Connection mismatch check ----------------------------------------------
  if (input.expectedConnectionId && input.getCurrentConnectionId) {
    const currentConnId = input.getCurrentConnectionId();
    if (currentConnId !== input.expectedConnectionId) {
      const receipt = buildReceipt(input, {
        httpStatus: 409,
        errorType: "lease_error",
        usage: null,
        termination: "connection_mismatch",
        latencyMs: Date.now() - startMs,
        startedAt,
        endedAt: new Date().toISOString(),
        connectionId: currentConnId,
        model: currentModel,
      });
      const errorResult = legError(
        409,
        "Follow-up connection does not match initial connection",
        new Error("connection_mismatch"),
        null,
        "LEASE_CONNECTION_MISMATCH",
        "lease_error"
      );
      return {
        kind: "error",
        upstreamHttpSelection: null,
        result: errorResult as ChatCoreErrorResult,
        receipt,
        usage: null,
      };
    }
  }

  // -- Provider HTTP error classification -------------------------------------
  if (!providerResponse.ok) {
    let statusCode = providerResponse.status;
    let message = "";
    let retryAfterMs: number | null = null;
    let upstreamErrorCode: string | undefined;
    let upstreamErrorType: string | undefined;
    let parsedErrorBody: Record<string, unknown> = {};

    try {
      const errorBodyText = await readErrorBodyText(providerResponse);
      try {
        parsedErrorBody = JSON.parse(errorBodyText) as Record<string, unknown>;
      } catch {
        // non-JSON error body
      }
      const errObj = (parsedErrorBody.error ?? parsedErrorBody) as
        Record<string, unknown> | undefined;
      message =
        (typeof errObj?.message === "string" ? errObj.message : null) ??
        errorBodyText.slice(0, 200) ??
        "Provider request failed";
      upstreamErrorCode =
        typeof errObj?.code === "string"
          ? errObj.code
          : provider === "digitalocean"
            ? readDigitalOceanError(parsedErrorBody).code
            : undefined;
      upstreamErrorType = typeof errObj?.type === "string" ? errObj.type : undefined;
    } catch (readErr) {
      message =
        readErr instanceof NonStreamingResponseTooLargeError
          ? "Provider error body exceeded response size limit"
          : "Provider request failed";
    }

    // Parse Retry-After from upstream response headers
    // B12: the client-facing wait is read as before; only `internalRetryAfterMs` is capped.
    retryAfterMs = parseRetryAfterMs(providerResponse, provider);
    const internalRetryAfterMs = parseRetryAfterMs(
      providerResponse,
      provider,
      input.retryAfterHeaderMaxMs
    );

    // -- Model-unavailable -> family fallback (initial only) --------------------
    if (allowModelFallback && isModelUnavailableError(statusCode, message, provider)) {
      const triedModels = new Set<string>([currentModel]);
      const nextModel = await familyFallback.getNext(currentModel, triedModels);
      if (nextModel) {
        triedModels.add(nextModel);
        input.setRequestWireState({
          translatedBody: { ...input.translatedBody, model: nextModel } as Record<string, unknown>,
          effectiveModel: nextModel,
        });
        log?.info?.("MODEL_FALLBACK", `${currentModel} unavailable -> trying ${nextModel}`);
        try {
          // Connection check before fallback executor
          const mismatchBefore = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "before_fallback"
          );
          if (mismatchBefore) return mismatchBefore;

          const fallbackResult = await input.executeProviderRequest(nextModel, false);

          // Connection check after fallback executor
          const mismatchAfter = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "after_fallback"
          );
          if (mismatchAfter) return mismatchAfter;

          if (fallbackResult.response.ok) {
            const fallbackParsed = await parseNonStreamingResponseBody({
              textualToolGate: textualToolGateForRequest(
                input.sourceBody,
                mergeResponseToolNameMap(input.toolNameMap ?? null, fallbackResult.transformedBody)
              ),
              providerResponse: fallbackResult.response,
              upstreamStream: false,
              providerHeaders: new Headers(fallbackResult.headers),
              finalBody: fallbackResult.transformedBody as Record<string, unknown> | null,
              targetFormat,
              model: nextModel,
              log,
            });
            if (fallbackParsed.kind !== "invalid_sse" && fallbackParsed.kind !== "invalid_json") {
              return finishOk(input, {
                responseBody: fallbackParsed.responseBody,
                responsePayloadFormat: fallbackParsed.responsePayloadFormat,
                looksLikeSSE: fallbackParsed.looksLikeSSE,
                requestBody: (fallbackResult.transformedBody ||
                  input.translatedBody ||
                  input.sourceBody) as Record<string, unknown>,
                transformedBody: fallbackResult.transformedBody,
                model: nextModel,
                connectionId: input.getCurrentConnectionId?.() ?? connectionId,
                headers: new Headers(fallbackResult.headers),
                startMs,
                startedAt,
                sourceFormat,
                targetFormat,
                clientResponseFormat,
                provider,
                upstreamResponse: fallbackResult.response,
                upstreamHttpSelection: fallbackResult.upstreamHttpSelection ?? null,
                requestHeaders: fallbackResult.headers,
                requestUrl: fallbackResult.url,
              });
            }
          }
        } catch (resendError) {
          rethrowIfResendMustStop(resendError);
          // fallback also failed - fall through to standard error
        }
      }
    }

    // -- Context overflow -> family fallback (initial only) ---------------------
    if (allowModelFallback && isContextOverflowError(statusCode, message)) {
      const triedModels = new Set<string>([currentModel]);
      const nextModel = await familyFallback.getForContextOverflow(currentModel, triedModels);
      if (nextModel) {
        triedModels.add(nextModel);
        input.setRequestWireState({
          translatedBody: { ...input.translatedBody, model: nextModel } as Record<string, unknown>,
          effectiveModel: nextModel,
        });
        log?.info?.("CONTEXT_OVERFLOW_FALLBACK", `${currentModel} overflow -> trying ${nextModel}`);
        try {
          // Connection check before fallback executor
          const mismatchBefore = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "before_fallback"
          );
          if (mismatchBefore) return mismatchBefore;

          const fallbackResult = await input.executeProviderRequest(nextModel, false);

          // Connection check after fallback executor
          const mismatchAfter = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "after_fallback"
          );
          if (mismatchAfter) return mismatchAfter;

          if (fallbackResult.response.ok) {
            const fallbackParsed = await parseNonStreamingResponseBody({
              textualToolGate: textualToolGateForRequest(
                input.sourceBody,
                mergeResponseToolNameMap(input.toolNameMap ?? null, fallbackResult.transformedBody)
              ),
              providerResponse: fallbackResult.response,
              upstreamStream: false,
              providerHeaders: new Headers(fallbackResult.headers),
              finalBody: fallbackResult.transformedBody as Record<string, unknown> | null,
              targetFormat,
              model: nextModel,
              log,
            });
            if (fallbackParsed.kind !== "invalid_sse" && fallbackParsed.kind !== "invalid_json") {
              return finishOk(input, {
                responseBody: fallbackParsed.responseBody,
                responsePayloadFormat: fallbackParsed.responsePayloadFormat,
                looksLikeSSE: fallbackParsed.looksLikeSSE,
                requestBody: (fallbackResult.transformedBody ||
                  input.translatedBody ||
                  input.sourceBody) as Record<string, unknown>,
                transformedBody: fallbackResult.transformedBody,
                model: nextModel,
                connectionId: input.getCurrentConnectionId?.() ?? connectionId,
                headers: new Headers(fallbackResult.headers),
                startMs,
                startedAt,
                sourceFormat,
                targetFormat,
                clientResponseFormat,
                provider,
                upstreamResponse: fallbackResult.response,
                upstreamHttpSelection: fallbackResult.upstreamHttpSelection ?? null,
                requestHeaders: fallbackResult.headers,
                requestUrl: fallbackResult.url,
              });
            }
          }
        } catch (resendError) {
          rethrowIfResendMustStop(resendError);
          // fallback also failed - fall through to standard error
        }
      }
    }

    // -- Standard error return -------------------------------------------------
    const errMsg = formatProviderError(new Error(message), provider, currentModel, statusCode);
    // Extract usage from error body if present (some providers include usage in error responses)
    let usage: ProviderLegUsage | null = null;
    try {
      const rawUsage = extractUsageFromResponse(parsedErrorBody, provider);
      if (rawUsage && typeof rawUsage === "object") {
        const r = rawUsage as Record<string, unknown>;
        const pt = typeof r.prompt_tokens === "number" ? r.prompt_tokens : 0;
        const ct = typeof r.completion_tokens === "number" ? r.completion_tokens : 0;
        usage = {
          prompt_tokens: pt,
          completion_tokens: ct,
          total_tokens: typeof r.total_tokens === "number" ? r.total_tokens : pt + ct,
        };
      }
    } catch {
      // usage extraction from error body is best-effort
    }
    const buyerCostMicro = readBuyerCostMicro(parsedErrorBody);
    const receipt = buildReceipt(input, {
      buyerCostMicro,
      httpStatus: statusCode,
      errorType: upstreamErrorCode ?? null,
      usage,
      termination: "provider_error",
      latencyMs: Date.now() - startMs,
      startedAt,
      endedAt: new Date().toISOString(),
      connectionId,
      model: currentModel,
    });
    const errorResult = legError(
      statusCode,
      errMsg,
      new Error(message),
      retryAfterMs,
      upstreamErrorCode,
      upstreamErrorType,
      { passthrough: sourceFormat === FORMATS.CLAUDE }
    );
    errorResult.rawMessage = message;
    errorResult.internalRetryAfterMs = internalRetryAfterMs;
    errorResult.upstreamHeaders = providerResponse.headers;
    errorResult.upstreamErrorBody = parsedErrorBody;
    return {
      kind: "error",
      upstreamHttpSelection,
      result: errorResult as ChatCoreErrorResult,
      upstreamDiagnostic: executorResult.upstreamDiagnostic,
      buyerCostMicro,
      receipt,
      usage,
    };
  }

  // -- Non-streaming response parsing (body read exactly once) ----------------
  const parsed = await parseNonStreamingResponseBody({
    textualToolGate: textualToolGateForRequest(
      input.sourceBody,
      mergeResponseToolNameMap(input.toolNameMap ?? null, finalBody)
    ),
    providerResponse,
    upstreamStream: false,
    providerHeaders: new Headers(executorResult.headers),
    finalBody,
    targetFormat,
    model: currentModel,
    log,
  });

  if (parsed.kind === "invalid_sse") {
    const sseStatus = parsed.status ?? 502;
    const receipt = buildReceipt(input, {
      httpStatus: sseStatus,
      errorType: "invalid_sse_payload",
      usage: null,
      termination: "provider_error",
      latencyMs: Date.now() - startMs,
      startedAt,
      endedAt: new Date().toISOString(),
      connectionId,
      model: currentModel,
    });
    const errorResult = legError(
      sseStatus,
      parsed.message,
      new Error(parsed.message),
      // #20533: a 429 error frame's "Try again in N seconds" is the wait the upstream asked for.
      sseStatus === 429 ? parseProseRetryDelayMs(parsed.message) : null,
      "invalid_sse_payload",
      "invalid_sse_payload"
    );
    return {
      kind: "error",
      upstreamHttpSelection,
      result: errorResult as ChatCoreErrorResult,
      receipt,
      usage: null,
    };
  }

  if (parsed.kind === "invalid_json") {
    const receipt = buildReceipt(input, {
      httpStatus: 502,
      errorType: "invalid_json_payload",
      usage: null,
      termination: "provider_error",
      latencyMs: Date.now() - startMs,
      startedAt,
      endedAt: new Date().toISOString(),
      connectionId,
      model: currentModel,
    });
    const errorResult = legError(
      502,
      parsed.message,
      new Error(parsed.message),
      null,
      "invalid_json_payload",
      "invalid_json_payload"
    );
    return {
      kind: "error",
      upstreamHttpSelection,
      result: errorResult as ChatCoreErrorResult,
      receipt,
      usage: null,
    };
  }

  let responseBody = parsed.responseBody;
  const responsePayloadFormat = parsed.responsePayloadFormat;
  const looksLikeSSE = parsed.looksLikeSSE;

  // -- Gemini transient finish: one retry before the client sees the synthetic failure ------
  // MALFORMED_FUNCTION_CALL / UNEXPECTED_TOOL_CALL / MALFORMED_RESPONSE mean Gemini's parser
  // rejected the turn; Gemini clients retry it once. A second transient finish keeps the
  // synthetic failed tool call, and a failed retry keeps the first answer.
  if (
    wantsGeminiTransientFinishRetry(targetFormat, clientResponseFormat) &&
    hasGeminiTransientFinish(responseBody)
  ) {
    log?.warn?.("RETRY", "gemini turn ended with a transient finish, retrying once");
    try {
      const mismatchBefore = checkConnectionIdentity(
        input,
        startMs,
        startedAt,
        currentModel,
        "before_gemini_transient_retry"
      );
      if (mismatchBefore) return mismatchBefore;
      const retryResult = await input.executeProviderRequest(currentModel, false);
      const mismatchAfter = checkConnectionIdentity(
        input,
        startMs,
        startedAt,
        currentModel,
        "after_gemini_transient_retry"
      );
      if (mismatchAfter) return mismatchAfter;
      if (retryResult?.response?.ok) {
        const retryParsed = await parseNonStreamingResponseBody({
          textualToolGate: textualToolGateForRequest(
            input.sourceBody,
            mergeResponseToolNameMap(input.toolNameMap ?? null, retryResult.transformedBody)
          ),
          providerResponse: retryResult.response,
          upstreamStream: undefined,
          providerHeaders: new Headers(retryResult.headers),
          finalBody: retryResult.transformedBody as Record<string, unknown> | null,
          targetFormat,
          model: currentModel,
          log,
        });
        if (retryParsed.kind !== "invalid_sse" && retryParsed.kind !== "invalid_json") {
          return finishOk(input, {
            responseBody: retryParsed.responseBody,
            responsePayloadFormat: retryParsed.responsePayloadFormat,
            looksLikeSSE: retryParsed.looksLikeSSE,
            requestBody: (retryResult.transformedBody ||
              input.translatedBody ||
              input.sourceBody) as Record<string, unknown>,
            transformedBody: retryResult.transformedBody,
            model: currentModel,
            connectionId: input.getCurrentConnectionId?.() ?? connectionId,
            headers: new Headers(retryResult.headers),
            startMs,
            startedAt,
            sourceFormat,
            targetFormat,
            clientResponseFormat,
            provider,
            upstreamResponse: retryResult.response,
            upstreamHttpSelection: retryResult.upstreamHttpSelection ?? null,
            requestHeaders: retryResult.headers,
            requestUrl: retryResult.url,
          });
        }
      }
    } catch (resendError) {
      rethrowIfResendMustStop(resendError);
      // the retry failed: keep the first answer
    }
  }

  // -- ClinePass envelope unwrap + retry --------------------------------------
  if (provider === "clinepass") {
    let { body: unwrapped, error: envError } = unwrapClinepassEnvelope(responseBody, provider);
    if (
      envError &&
      (envError.status == null || envError.status >= 500) &&
      /^empty (content|response)\b/i.test(envError.message || "")
    ) {
      log?.warn?.("RETRY", "clinepass returned empty content, retrying once after 2s");
      const sleepFn = input.sleep ?? DEFAULT_CLINEPASS_sleep;
      await sleepFn(2000);
      try {
        // Connection check before retry executor
        const mismatchBefore = checkConnectionIdentity(
          input,
          startMs,
          startedAt,
          currentModel,
          "before_clinepass_retry"
        );
        if (mismatchBefore) return mismatchBefore;

        const retryResult = await input.executeProviderRequest(currentModel, false);

        // Connection check after retry executor
        const mismatchAfter = checkConnectionIdentity(
          input,
          startMs,
          startedAt,
          currentModel,
          "after_clinepass_retry"
        );
        if (mismatchAfter) return mismatchAfter;

        if (retryResult?.response?.ok) {
          const retryParsed = await parseNonStreamingResponseBody({
            textualToolGate: textualToolGateForRequest(
              input.sourceBody,
              mergeResponseToolNameMap(input.toolNameMap ?? null, retryResult.transformedBody)
            ),
            providerResponse: retryResult.response,
            upstreamStream: undefined,
            providerHeaders: new Headers(retryResult.headers),
            finalBody: retryResult.transformedBody as Record<string, unknown> | null,
            targetFormat,
            model: currentModel,
            log,
          });
          if (retryParsed.kind !== "invalid_sse" && retryParsed.kind !== "invalid_json") {
            ({ body: unwrapped, error: envError } = unwrapClinepassEnvelope(
              retryParsed.responseBody,
              provider
            ));
            upstreamHttpSelection = retryResult.upstreamHttpSelection ?? null;
            if (!envError && isJsonRecord(unwrapped)) {
              responseBody = unwrapped as Record<string, unknown>;
            }
            // If retry succeeded and no envelope error, continue with retry parsed body
            if (!envError) {
              return finishOk(input, {
                responseBody,
                responsePayloadFormat: retryParsed.responsePayloadFormat,
                looksLikeSSE: retryParsed.looksLikeSSE,
                requestBody: (retryResult.transformedBody ||
                  input.translatedBody ||
                  input.sourceBody) as Record<string, unknown>,
                transformedBody: retryResult.transformedBody,
                model: currentModel,
                connectionId: input.getCurrentConnectionId?.() ?? connectionId,
                headers: new Headers(retryResult.headers),
                startMs,
                startedAt,
                sourceFormat,
                targetFormat,
                clientResponseFormat,
                provider,
                upstreamResponse: retryResult.response,
                upstreamHttpSelection: retryResult.upstreamHttpSelection ?? null,
                requestHeaders: retryResult.headers,
                requestUrl: retryResult.url,
              });
            }
          }
        }
      } catch (resendError) {
        rethrowIfResendMustStop(resendError);
        // retry failed, fall through
      }
    }
    if (envError) {
      const envStatus = envError.status ?? 502;
      const receipt = buildReceipt(input, {
        httpStatus: envStatus,
        errorType: "clinepass_envelope_error",
        usage: null,
        termination: "provider_error",
        latencyMs: Date.now() - startMs,
        startedAt,
        endedAt: new Date().toISOString(),
        connectionId,
        model: currentModel,
      });
      const errorResult = legError(
        envStatus,
        envError.message,
        envError,
        null,
        "clinepass_envelope_error",
        "clinepass_envelope_error"
      );
      return {
        kind: "error",
        upstreamHttpSelection,
        result: errorResult as ChatCoreErrorResult,
        receipt,
        usage: null,
      };
    }
    if (isJsonRecord(unwrapped)) {
      responseBody = unwrapped as Record<string, unknown>;
    }
  }
  responseBody = unwrapClineNonStreamingEnvelope(provider, responseBody) as typeof responseBody;

  // -- Empty content -> family fallback (initial only) -------------------------
  // #14160: pass the provider so first-party APIs (antigravity) keep empty
  // completions with a normal stop reason as valid 200s instead of synthetic
  // 502s feeding model lockout.
  if (
    isEmptyContentResponse(responseBody, {
      provider,
      trustedEmptyTurn: hasTrustedEmptyTurn(executorResult.response),
    }) &&
    !readBufferedQuotaError(responseBody)
  ) {
    const buyerCostMicro = readBuyerCostMicro(responseBody);
    const errMsg = "Provider returned empty content";
    if (allowModelFallback) {
      const triedModels = new Set<string>([currentModel]);
      const nextModel = await familyFallback.getNext(currentModel, triedModels);
      if (nextModel) {
        triedModels.add(nextModel);
        input.setRequestWireState({
          translatedBody: { ...input.translatedBody, model: nextModel } as Record<string, unknown>,
          effectiveModel: nextModel,
        });
        log?.info?.("EMPTY_CONTENT_FALLBACK", `${currentModel} empty -> trying ${nextModel}`);
        try {
          // Connection check before fallback executor
          const mismatchBefore = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "before_fallback"
          );
          if (mismatchBefore) return mismatchBefore;

          const fallbackResult = await input.executeProviderRequest(nextModel, false);

          // Connection check after fallback executor
          const mismatchAfter = checkConnectionIdentity(
            input,
            startMs,
            startedAt,
            nextModel,
            "after_fallback"
          );
          if (mismatchAfter) return mismatchAfter;

          if (fallbackResult.response.ok) {
            const fallbackParsed = await parseNonStreamingResponseBody({
              textualToolGate: textualToolGateForRequest(
                input.sourceBody,
                mergeResponseToolNameMap(input.toolNameMap ?? null, fallbackResult.transformedBody)
              ),
              providerResponse: fallbackResult.response,
              upstreamStream: false,
              providerHeaders: new Headers(fallbackResult.headers),
              finalBody: fallbackResult.transformedBody as Record<string, unknown> | null,
              targetFormat,
              model: nextModel,
              log,
            });
            if (fallbackParsed.kind !== "invalid_sse" && fallbackParsed.kind !== "invalid_json") {
              responseBody = fallbackParsed.responseBody;
              return finishOk(input, {
                responseBody,
                responsePayloadFormat: fallbackParsed.responsePayloadFormat,
                looksLikeSSE: fallbackParsed.looksLikeSSE,
                requestBody: (fallbackResult.transformedBody ||
                  input.translatedBody ||
                  input.sourceBody) as Record<string, unknown>,
                transformedBody: fallbackResult.transformedBody,
                model: nextModel,
                connectionId: input.getCurrentConnectionId?.() ?? connectionId,
                headers: new Headers(fallbackResult.headers),
                startMs,
                startedAt,
                sourceFormat,
                targetFormat,
                clientResponseFormat,
                provider,
                upstreamResponse: fallbackResult.response,
                upstreamHttpSelection: fallbackResult.upstreamHttpSelection ?? null,
                requestHeaders: fallbackResult.headers,
                requestUrl: fallbackResult.url,
              });
            }
            const parseCode =
              fallbackParsed.kind === "invalid_sse"
                ? "invalid_sse_payload"
                : "invalid_json_payload";
            const parseMessage = fallbackParsed.message;
            const parseStatus =
              (fallbackParsed.kind === "invalid_sse" && fallbackParsed.status) || 502;
            const receipt = buildReceipt(input, {
              httpStatus: parseStatus,
              errorType: parseCode,
              usage: null,
              termination: "provider_error",
              latencyMs: Date.now() - startMs,
              startedAt,
              endedAt: new Date().toISOString(),
              connectionId: input.getCurrentConnectionId?.() ?? connectionId,
              model: nextModel,
            });
            const errorResult = legError(
              parseStatus,
              parseMessage,
              new Error(parseMessage),
              null,
              parseCode,
              parseCode
            );
            return {
              kind: "error",
              upstreamHttpSelection: fallbackResult.upstreamHttpSelection ?? null,
              result: errorResult as ChatCoreErrorResult,
              receipt,
              usage: null,
            };
          } else {
            let buyerCostMicro: number | null | undefined;
            try {
              const fallbackBody = JSON.parse(await readErrorBodyText(fallbackResult.response));
              buyerCostMicro = readBuyerCostMicro(fallbackBody);
            } catch {
              // An unreadable fallback body has no known charge; never reuse the original's.
            }
            const receipt = buildReceipt(input, {
              buyerCostMicro,
              httpStatus: 502,
              errorType: "empty_content",
              usage: null,
              termination: "provider_error",
              latencyMs: Date.now() - startMs,
              startedAt,
              endedAt: new Date().toISOString(),
              connectionId: input.getCurrentConnectionId?.() ?? connectionId,
              model: nextModel,
            });
            const errorResult = legError(502, errMsg, new Error(errMsg), null, "empty_content");
            return {
              kind: "error",
              upstreamHttpSelection: fallbackResult.upstreamHttpSelection ?? null,
              result: errorResult as ChatCoreErrorResult,
              buyerCostMicro,
              receipt,
              usage: null,
            };
          }
        } catch (resendError) {
          rethrowIfResendMustStop(resendError);
          const receipt = buildReceipt(input, {
            buyerCostMicro,
            httpStatus: 502,
            errorType: "empty_content",
            usage: null,
            termination: "provider_error",
            latencyMs: Date.now() - startMs,
            startedAt,
            endedAt: new Date().toISOString(),
            connectionId,
            model: currentModel,
          });
          const errorResult = legError(502, errMsg, new Error(errMsg), null, "empty_content");
          return {
            kind: "error",
            upstreamHttpSelection,
            result: errorResult as ChatCoreErrorResult,
            buyerCostMicro,
            receipt,
            usage: null,
          };
        }
      } else {
        const receipt = buildReceipt(input, {
          buyerCostMicro,
          httpStatus: 502,
          errorType: "empty_content",
          usage: null,
          termination: "provider_error",
          latencyMs: Date.now() - startMs,
          startedAt,
          endedAt: new Date().toISOString(),
          connectionId,
          model: currentModel,
        });
        const errorResult = legError(502, errMsg, new Error(errMsg), null, "empty_content");
        return {
          kind: "error",
          upstreamHttpSelection,
          result: errorResult as ChatCoreErrorResult,
          buyerCostMicro,
          receipt,
          usage: null,
        };
      }
    } else {
      const receipt = buildReceipt(input, {
        buyerCostMicro,
        httpStatus: 502,
        errorType: "empty_content",
        usage: null,
        termination: "provider_error",
        latencyMs: Date.now() - startMs,
        startedAt,
        endedAt: new Date().toISOString(),
        connectionId,
        model: currentModel,
      });
      const errorResult = legError(502, errMsg, new Error(errMsg), null, "empty_content");
      return {
        kind: "error",
        upstreamHttpSelection,
        result: errorResult as ChatCoreErrorResult,
        buyerCostMicro,
        receipt,
        usage: null,
      };
    }
  }

  return finishOk(input, {
    responseBody,
    responsePayloadFormat,
    looksLikeSSE,
    requestBody: (finalBody || input.translatedBody || input.sourceBody) as Record<string, unknown>,
    transformedBody: finalBody,
    model: currentModel,
    connectionId,
    headers: new Headers(executorResult.headers),
    startMs,
    startedAt,
    sourceFormat,
    targetFormat,
    clientResponseFormat,
    provider,
    upstreamResponse: executorResult.response,
    upstreamHttpSelection: executorResult.upstreamHttpSelection ?? null,
    requestHeaders: executorResult.headers,
    requestUrl: executorResult.url,
  });
}
