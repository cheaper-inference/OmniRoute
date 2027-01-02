import { inheritApiKeyFailureFence, runWithApiKeyFailureFence } from "./apiKeyFailureFence.ts";
import { isKimiCoding, isKimiCapacityObservation } from "../../services/kimiConcurrency.ts";
import type {
  HttpAttemptSelection,
  HttpAttemptRejectionSlot,
} from "../../utils/providerHttpAttempts.ts";
import { projectFailureUsageErrorCode } from "./failureUsage.ts";
import { applyTransportReplayPolicy } from "../../utils/noReplayResponse.ts";
import {
  isComboPerModelTimeoutAbort,
  isHedgeCancelledReasonError,
  isHedgeCancelledSignal,
} from "../../services/combo/comboAbortReasons.ts";
import { isPassiveCodex, recordRejectedToken } from "../../services/tokenRefresh/passiveCodex.ts";

export { extractSystemRoleMessages, relocateDirectiveOnlyMessages } from "./claudeSystemRole.ts";

export { clearCombosCache, clearUpstreamProxyConfigCache } from "./comboContextCache.ts";
import { buildClaudePromptCacheLogMeta } from "./executorHelpers.ts";
import {
  shouldUseNativeCodexPassthrough,
  shouldUseNativeXaiResponsesPassthrough,
  redactPassthroughThinkingSignatures,
  isClaudeCodeSemanticPassthroughRequest,
} from "./passthroughHelpers.ts";
import { recoverAnthropicThinkingSignature } from "../chatCore/thinkingSignatureRecovery.ts";
import { runProviderExecutionPipeline } from "../chatCore/providerExecutionPipeline.ts";
import { admitQuotaShareRotation } from "../chatCore/quotaSharePreHook.ts";
import { isClientAbortError, isDeadlineAbortReason } from "../../utils/clientAbort.ts";
import { markCodexScopeRateLimited } from "../chatCore/codexFailover.ts";
import { deleteSessionAccountAffinityBestEffort } from "@/lib/db/sessionAccountAffinity";
import { buildStreamingResponseHeaders, stripStaleForwardingHeaders } from "./responseHeaders.ts";

// Re-export the previously inline-defined helpers so existing importers of these
// symbols from chatCore.ts (tests, sibling modules) keep resolving after the split.
export {
  shouldUseNativeCodexPassthrough,
  shouldUseNativeXaiResponsesPassthrough,
  redactPassthroughThinkingSignatures,
  isClaudeCodeSemanticPassthroughRequest,
  buildStreamingResponseHeaders,
  stripStaleForwardingHeaders,
};

import { FORMATS } from "../../translator/formats.ts";

import { COLORS } from "../../utils/stream.ts";

import { isUnrecoverableRefreshError } from "../../services/tokenRefresh.ts";
import { isRefreshNotStartedError } from "../../services/tokenRefresh/refreshNotStarted.ts";
import { runReactiveRefresh } from "./reactiveRefresh.ts";

import { runWithCapture } from "../../utils/providerRequestLogging.ts";

import { shouldSkipCredentialRefresh } from "../chatCore/skipCredentialRefresh.ts";

import {
  REASONING_BUFFER_MIN_TRIGGER,
  buildReasoningProbeTruncatedResponse,
  isEmptyContentUpstreamFailure,
  isTinyBudgetReasoningProbe,
  toPositiveInteger,
} from "../../services/reasoningTokenBuffer.ts";
import {
  buildErrorBody,
  createErrorResult,
  parseUpstreamError,
  formatProviderError,
  projectPublicErrorIdentifier,
  sanitizeErrorMessage,
  sanitizeUpstreamDetails,
} from "../../utils/error.ts";

import {
  HTTP_STATUS,
  ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE,
  REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE,
} from "../../config/constants.ts";
import { applyStatusRestatement } from "../../config/upstreamStatusRestatement.ts";
import { isCodeBuddyProviderFamily } from "../../config/providerErrorRules.ts";
import { appendGoogleDailyQuotaViolation } from "../../services/googleDailyQuota.ts";
import { captureQuotaFailureForCallLog } from "./quotaFailureLogging.ts";

import { updateProviderConnection, getProviderConnectionById } from "@/lib/db/providers";
import {
  rotationGroupFor,
  wasRefreshTokenRotated,
} from "@omniroute/open-sse/services/refreshSerializer.ts";

import {
  createSafeAbortError,
  createStreamingErrorResult,
  getRetryAfterMs,
  isSemaphoreCapacityError,
  getSafeErrorMetadata,
  getUpstreamErrorIdentifier,
} from "./streamErrorResult.ts";

import { getExecutionConnectionId } from "../chatCore/executionCredentials.ts";

import { prepareUpstreamBody } from "../chatCore/upstreamBody.ts";

import { logAuditEvent } from "@/lib/compliance";

import { trackPendingRequest, appendRequestLog } from "@/lib/usageDb";
import { updatePendingScope } from "@/lib/usage/pendingRequestScope";

import { normalizeExecutorResult } from "./upstreamTimeouts.ts";
import {
  logTerminalProviderResponse,
  relogFallbackDiagnostic,
} from "../../executors/antigravityUpstreamError.ts";

import {
  getProviderCredentials,
  getProviderCredentialsWithQuotaPreflight,
  extractSessionAffinityKey,
} from "@/sse/services/auth";

import { updateFromHeaders, updateFromResponseBody } from "../../services/rateLimitManager.ts";
import * as localLimiterErrors from "../../services/rateLimitManager/errors.ts";
import { markLocalExecutionFailureResponse } from "../../utils/localExecutionFailureResponse.ts";
import { isLocalExecutionFailureError } from "../../services/combo/comboPredicates.ts";
import { inheritNoSameConnectionReplayResponse } from "../../utils/noReplayResponse.ts";
import {
  markBlocked as markAccountSemaphoreBlocked,
  PIPELINE_ACCOUNT_BLOCK_MS,
} from "../../services/accountSemaphore.ts";
import { lockModel, recordCoreOwnedAntigravityQuotaState } from "../../services/accountFallback.ts";

import {
  isModelUnavailableError,
  isContextOverflowError,
} from "../../services/modelFamilyFallback.ts";

import { isLocalStreamLifecycleError } from "@/shared/utils/circuitBreaker";
import {
  createRequestFamilyFallback,
  modelAfterFamilyFallback,
} from "../../services/modelFamilyFallbackPolicy.ts";
import {
  emitFamilyFallbackFailureEvent,
  resolveFamilyFallbackBillingModel,
} from "./familyFallbackBilling.ts";
import type { PersistAttemptLogsArgs } from "./attemptLogging.ts";
import { routingTraceContext } from "./routingTraceContext.ts";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import { writeTerminalStatus } from "@/shared/utils/terminalStatus";
import {
  inheritCodexResponseFence,
  isCodexResponseCurrent,
  runWithCodexResponseFence,
} from "../../services/codexAccount/fences.ts";

/**
 * Core chat handler - shared between SSE and Worker
 * Returns { success, response, status, error } for caller to handle fallback
 * @param {object} options
 * @param {object} options.body - Request body
 * @param {object} options.modelInfo - { provider, model }
 * @param {object} options.credentials - Provider credentials
 * @param {object} options.log - Logger instance (optional)
 * @param {function} options.onCredentialsRefreshed - Callback when credentials are refreshed
 * @param {function} options.onRequestSuccess - Callback when request succeeds (to clear error status)
 * @param {function} options.onDisconnect - Callback when client disconnects
 * @param {string} options.connectionId - Connection ID for usage tracking
 * @param {object} options.apiKeyInfo - API key metadata for usage attribution
 * @param {string} options.comboName - Combo name if this is a combo request
 * @param {string} options.comboStrategy - Combo routing strategy (e.g., 'priority', 'cost-optimized')
 * @param {boolean} options.isCombo - Whether this request is from a combo
 * @param {string} options.connectionId - Connection ID for settings lookup
 */
// extractSystemRoleMessages extracted to chatCore/claudeSystemRole.ts (#3501); re-exported above so
// existing importers (e.g. tests/unit/system-role-extraction.test.ts) keep resolving it from here.

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- deps bag mirrors the barrel closure
type Loose = any;

export type StreamingDeps = Record<string, Loose> & { cachePrincipalId?: string | null };

export async function runStreamingResponse(deps: StreamingDeps) {
  const result = await runStreamingResponseInner(deps);
  if (result?.carry?.providerResponse && result.response?.response) {
    inheritCodexResponseFence(result.carry.providerResponse, result.response.response);
    inheritApiKeyFailureFence(result.carry.providerResponse, result.response.response);
    inheritNoSameConnectionReplayResponse(result.carry.providerResponse, result.response.response);
  }
  return result;
}

async function runStreamingResponseInner(deps: StreamingDeps) {
  const {
    agentContext,
    apiKeyInfo,
    persistAttemptLogs: persistAttemptLogsFor,
    buildUpstreamHeadersForExecute,
    resolveEffectiveServiceTier,
    clientResponseFormat,
    correlationId,
    extendedContext,
    executeProviderRequest,
    applyProviderFailureClassification,
    assertManagedLeaseFence,
    body,
    clientRawRequest,
    comboStrategy,
    connectionId,
    contextEditingEnabled,
    credentials,
    forcedConnectionId,
    effectiveModel,
    executeRefreshCredentials,
    executor,
    getCurrentConnectionId,
    getExecutionCredentials,
    getExecutorClientHeaders,
    getManagedLeaseFenceErrorCode,
    handleCredentialsRefreshed,
    isCombo,
    skipSameUrl429Retry,
    isOpencodeClient,
    log,
    managedLease,
    managedLeaseFenceErrorResult,
    model,
    onCredentialsRefreshed,
    pendingConnId,
    pendingRequestId,
    pendingScope,
    persistFailureUsage: persistFailureUsageFor,
    provider,
    providerRequestCapture,
    reqLogger,
    routingLabels,
    resilienceSettings,
    retryAfterHeaderMaxMs,
    sessionAffinityKey,
    skillRequestId,
    sourceFormat,
    startTime,
    traceId,
    stream,
    streamController,
    syncExecuteTranslatedBody,
    targetFormat,
    triedModels,
    cachePrincipalId,
    trustedEffortContext,
    toolDisclosure,
    upstreamStream,
    reportSignatureFailure,
  } = deps;
  // chatCore passes the once-only release it also uses in its catch; a caller without it releases directly.
  const releasePendingRow: () => void =
    deps.finalizePendingRow ??
    (() =>
      trackPendingRequest(
        model,
        provider,
        pendingConnId,
        false,
        undefined,
        pendingScope.owner ?? pendingRequestId
      ));
  const routingTrace = routingTraceContext(clientRawRequest?.headers, correlationId);
  const familyFallback = createRequestFamilyFallback(provider, {
    headers: clientRawRequest?.headers,
    hasApiKeyMetadata: Boolean(apiKeyInfo),
    connectionId: () => String(getCurrentConnectionId() || connectionId || ""),
  });

  let claudePromptCacheLogMeta,
    currentModel,
    effectiveServiceTier,
    finalBody,
    pipelineRecovered,
    providerHeaders,
    providerResponse,
    providerUrl,
    translatedBody;

  claudePromptCacheLogMeta = deps.claudePromptCacheLogMeta;
  currentModel = deps.currentModel;
  effectiveServiceTier = deps.effectiveServiceTier;
  finalBody = deps.finalBody;
  pipelineRecovered = deps.pipelineRecovered;
  let pipelineAuthRefreshAttempted = false;
  void effectiveServiceTier;
  providerHeaders = deps.providerHeaders;
  providerResponse = deps.providerResponse;
  providerUrl = deps.providerUrl;
  translatedBody = deps.translatedBody;
  const failureBillingModel = () =>
    resolveFamilyFallbackBillingModel(
      model,
      modelAfterFamilyFallback(
        model,
        currentModel,
        effectiveModel,
        providerRequestCapture.latest()?.body ?? finalBody
      )
    );
  const persistAttemptLogs = (args: PersistAttemptLogsArgs) =>
    persistAttemptLogsFor({ ...args, servedModel: failureBillingModel() });
  const persistFailureUsage = (status: number, errorCode: string) => {
    const billingModel = failureBillingModel();
    persistFailureUsageFor(status, errorCode, undefined, billingModel);
    emitFamilyFallbackFailureEvent(model, {
      requestId: traceId || pendingRequestId || "unknown",
      ...routingTrace,
      provider,
      model: billingModel,
      strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
      ...routingLabels,
      latencyMs: Date.now() - startTime,
      status,
      connectionId: getCurrentConnectionId(),
      apiKeyId: apiKeyInfo?.id,
      client: agentContext?.client,
    });
  };
  // #3229: diagnostic of the response `providerResponse` holds; replacing it must replace this.
  let upstreamHttpSelection: HttpAttemptSelection | null = null;
  let upstreamDiagnostic: Record<string, unknown> | undefined;
  // The pipeline already refreshed a rotating (single-use) refresh token and re-sent once. A second
  // refresh + resend below would burn another rotation for the same 401 (3 upstream sends for one
  // request). Providers with a non-rotating refresh keep the direct retry below.
  let pipelineRefreshedAuth = false;
  const rejection: HttpAttemptRejectionSlot = { selection: null };
  try {
    const pipelineOutcome = await runProviderExecutionPipeline({
      upstreamHttpRejection: rejection,
      getNextFamilyFallback: familyFallback.getNext,
      policy: {
        // The connection pin is strict (API_REFERENCE: "used exclusively", cooldown on
        // failure, no sibling rotation). The outer retry loop honours it; the in-pipeline
        // account rotation must too, or a pinned 429 is silently answered by another account.
        allowAccountRotation:
          !managedLease && comboStrategy !== "context-relay" && !forcedConnectionId,
        allowModelFallback: true,
        expectedConnectionId: managedLease
          ? String(getCurrentConnectionId() || connectionId || "") || undefined
          : undefined,
      },
      target: {
        provider,
        retryAfterHeaderMaxMs,
        requestedModel: effectiveModel,
        sourceFormat,
        targetFormat,
        stream,
      },
      connection: {
        initialConnectionId: String(getCurrentConnectionId() || connectionId || ""),
        getCurrentConnectionId: () => getCurrentConnectionId() || undefined,
        getCredentials: () => (credentials || {}) as Record<string, unknown>,
        replaceCredentials: (next) => {
          Object.assign(credentials, next);
        },
        onCredentialsRefreshed: async (refreshed) => {
          if (rotationGroupFor(provider) !== null) pipelineRefreshedAuth = true;
          return handleCredentialsRefreshed(refreshed);
        },
        refreshCredentials: executeRefreshCredentials,
        assertManagedLeaseFence: (id) => assertManagedLeaseFence(id),
        getProviderCredentials,
        getProviderCredentialsWithQuotaPreflight,
        allowedConnections: deps.allowedConnections ?? null,
        admitRotation: (nextConnectionId) =>
          admitQuotaShareRotation({
            apiKeyInfo,
            connectionId: nextConnectionId,
            provider,
            model,
            signal: streamController.signal,
          }),
      },
      wire: {
        body: translatedBody as Record<string, unknown>,
        currentModel,
        triedModels,
        setBodyAndModel: (body, model) => {
          translatedBody = body as typeof translatedBody;
          syncExecuteTranslatedBody(translatedBody);
          currentModel = model;
          triedModels.add(model);
        },
      },
      state: {
        updatePendingStage: (stage, data) => {
          updatePendingScope(pendingScope, { stage, ...(data || {}) });
        },
        recordRateLimitHeaders: updateFromHeaders,
        recordRateLimitBody: updateFromResponseBody,
        writeTerminalStatus,
        persistConnectionPatch: updateProviderConnection,
        setConnectionRateLimitedUntil: async (id, untilMs) => {
          const { setConnectionRateLimitUntil } = await import("@/lib/db/providers");
          setConnectionRateLimitUntil(id, untilMs);
        },
        lockModel,
        recordAntigravityQuotaState: recordCoreOwnedAntigravityQuotaState,
        markAccountSemaphoreBlocked: (key) => {
          markAccountSemaphoreBlocked(key, PIPELINE_ACCOUNT_BLOCK_MS);
        },
        isolateProbeFailures: () => shouldIsolateProbeFailures(),
        onCodexScopeRateLimited: async (params) => {
          await markCodexScopeRateLimited({
            failedConnectionId: params.failedConnectionId,
            model: params.model,
            rateLimitedUntil: params.rateLimitedUntil,
            credentials: (params.credentials || credentials) as {
              connectionId?: string | null;
              providerSpecificData?: unknown;
            },
          });
        },
        onClearSessionAffinity: () => {
          const key =
            sessionAffinityKey ||
            extractSessionAffinityKey(body, clientRawRequest?.headers) ||
            null;
          if (!key) return;
          deleteSessionAccountAffinityBestEffort(key, "codex");
        },
        onAuditAccountRotation: (params) => {
          logAuditEvent({
            action: params.action,
            actor: apiKeyInfo?.name || "system",
            target: params.newConnectionId,
            details: {
              failed_connection_id: params.failedConnectionId,
              new_connection_id: params.newConnectionId,
              attempt: params.attempt,
              retry_after_ms: params.retryAfterMs,
            },
          });
        },
      },
      sendProviderAttempt: (modelToCall, allowDedup, rejected) =>
        executeProviderRequest(modelToCall, allowDedup, undefined, rejected),
      getLastOutboundBody: () => providerRequestCapture.latest()?.body,
      onSignatureFailure: reportSignatureFailure,
    });

    pipelineRecovered = true;
    pipelineAuthRefreshAttempted = pipelineOutcome.authRefreshAttempted === true;
    currentModel = pipelineOutcome.model;
    upstreamDiagnostic = pipelineOutcome.upstreamDiagnostic;
    upstreamHttpSelection = pipelineOutcome.upstreamHttpSelection ?? null;
    if (pipelineOutcome.kind === "error") {
      providerResponse = pipelineOutcome.result.response;
      const lastRequest = providerRequestCapture.latest();
      providerUrl = lastRequest?.url;
      providerHeaders = lastRequest?.headers;
      finalBody = lastRequest?.body;
    } else {
      const result = {
        response: pipelineOutcome.response,
        url: pipelineOutcome.url,
        headers: pipelineOutcome.headers,
        transformedBody: pipelineOutcome.transformedBody,
      };
      providerResponse = result.response;
      providerUrl = result.url;
      providerHeaders = result.headers;
      finalBody = providerRequestCapture.body(result.transformedBody);
    }
    const responseConnectionId = getCurrentConnectionId();
    effectiveServiceTier = resolveEffectiveServiceTier(finalBody);
    claudePromptCacheLogMeta = buildClaudePromptCacheLogMeta(
      targetFormat,
      finalBody,
      providerHeaders,
      clientRawRequest?.headers
    );

    // Keep the captured request on failure; outcome metadata may describe the response.
    if (pipelineOutcome.kind === "response") {
      reqLogger.logTargetRequest(providerUrl, providerHeaders, finalBody);
      updatePendingScope(pendingScope, {
        providerRequest: finalBody,
        providerUrl,
        stage: "provider_response_started",
      });
    } else {
      updatePendingScope(pendingScope, { stage: "provider_response_started" });
    }
    // A translated Kimi busy error is not a physical quota response. Feeding its synthetic
    // 429 into the rate limiter can disconnect a limiter with pending requests.
    const observeRateLimits =
      !isKimiCapacityObservation(providerResponse.headers) &&
      isCodexResponseCurrent(providerResponse, providerResponse.ok);
    if (observeRateLimits)
      updateFromHeaders(
        provider,
        responseConnectionId,
        providerResponse.headers,
        providerResponse.status,
        model
      );

    // Store rate-limit headers for quota saturation signals
    try {
      const { storeRateLimitHeaders } = await import("@/lib/quota/saturationSignals");
      if (observeRateLimits)
        storeRateLimitHeaders(responseConnectionId, provider, providerResponse.headers);
    } catch {
      // fail-open: saturation signal is best-effort
    }
  } catch (error) {
    releasePendingRow();
    const errorMetadata = getSafeErrorMetadata(error);
    const managedLeaseFenceCode = getManagedLeaseFenceErrorCode(errorMetadata.code);
    if (managedLeaseFenceCode)
      return {
        response: managedLeaseFenceErrorResult(managedLeaseFenceCode),
        carry: {
          upstreamHttpSelection,
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    // isSemaphoreCapacityError already reads the code through getSafeErrorMetadata,
    // so a hostile rejection cannot escape this classification.
    if (isSemaphoreCapacityError(error)) {
      const semaphoreCode = errorMetadata.code as string;
      appendRequestLog({
        model: failureBillingModel(),
        provider,
        connectionId,
        status: `FAILED ${semaphoreCode}`,
      }).catch(() => {});
      const failureMessage = sanitizeErrorMessage(errorMetadata.message) || "Semaphore timeout";
      persistAttemptLogs({
        upstreamHttpSelection,
        status: HTTP_STATUS.RATE_LIMITED,
        error: failureMessage,
        providerRequest: providerRequestCapture.latest()?.body,
        clientResponse: buildErrorBody(HTTP_STATUS.RATE_LIMITED, failureMessage),
        claudeCacheMeta: claudePromptCacheLogMeta,
        cacheSource: "upstream",
      });
      persistFailureUsage(HTTP_STATUS.RATE_LIMITED, semaphoreCode);
      const result = stream
        ? createStreamingErrorResult(HTTP_STATUS.RATE_LIMITED, failureMessage, semaphoreCode)
        : createErrorResult(HTTP_STATUS.RATE_LIMITED, failureMessage);
      return {
        response: {
          ...result,
          errorType: "account_semaphore_capacity",
          errorCode: semaphoreCode,
        },
        carry: {
          upstreamHttpSelection,
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    }
    // A hedge-cancelled attempt was superseded by a sibling target (see
    // COMBO_HEDGE_CANCELLED_REASON): the request it belonged to is served by
    // the winner, so this attempt is neither a client abort nor an upstream
    // failure. Falling through would persist it as 499 "Request aborted",
    // making every status-keyed dashboard count internal hedge cancellations
    // as client disconnects. Mirror the per-model timeout loser semantics
    // (targetTimeoutRunner's status-599 sentinel): tear down quietly, persist
    // nothing — the combo loop ignores this result, a sibling has already
    // resolved the execution.
    if (isHedgeCancelledReasonError(error)) {
      streamController.handleError(createSafeAbortError());
      return {
        response: createErrorResult(599, "Superseded by hedge sibling", null, "hedge_cancelled"),
        carry: {
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    }
    // abort(reason) can reject with a raw string lacking `name`/`status`; classify
    // it through isLocalStreamLifecycleError so it maps to 499 rather than the
    // 502 provider-failure default.
    let isRequestAborted = errorMetadata.name === "AbortError";
    if (!isRequestAborted) {
      try {
        isRequestAborted = isLocalStreamLifecycleError(error);
      } catch {
        // A hostile Proxy must not escape the provider-error boundary during classification.
      }
    }
    upstreamHttpSelection = isRequestAborted ? null : rejection.selection;
    // #8376: proxyFetch tags unreachable transport failures so they remain
    // distinguishable from ordinary provider 5xx responses.
    const isProxyUnreachableFailure =
      !isRequestAborted && errorMetadata.errorCode === "proxy_unreachable";
    const errorCode = errorMetadata.code;
    const localRateLimitFailure = localLimiterErrors.getClientSafeLocalRateLimitError(error);
    const failureStatus = isRequestAborted
      ? 499
      : isProxyUnreachableFailure
        ? HTTP_STATUS.BAD_GATEWAY
        : localRateLimitFailure
          ? localRateLimitFailure.status
          : errorMetadata.name === "TimeoutError" || errorMetadata.name === "BodyTimeoutError"
            ? HTTP_STATUS.GATEWAY_TIMEOUT
            : errorMetadata.status
              ? errorMetadata.status
              : HTTP_STATUS.BAD_GATEWAY;
    const failureMessage = isRequestAborted
      ? "Request aborted"
      : (() => {
          try {
            return formatProviderError(
              localRateLimitFailure ?? error,
              provider,
              model,
              failureStatus
            );
          } catch {
            // Formatting is diagnostic only; hostile rejection metadata falls back safely.
            return errorMetadata.message || "Upstream provider error";
          }
        })();
    const safeFailureMessage = sanitizeErrorMessage(failureMessage) || "Upstream provider error";
    const upstreamErrorCode =
      localRateLimitFailure?.code ?? (isProxyUnreachableFailure ? "proxy_unreachable" : errorCode);
    // Tag our own deadline timeouts (fetch-start TimeoutError / body BodyTimeoutError,
    // both surfaced as a 504) as "upstream_timeout" so the cooldown layer can tell a
    // slow-but-not-failed request apart from a real provider 5xx. (Antigravity already
    // tags its pre-response timeout via the code below.)
    const isOwnDeadlineTimeout =
      failureStatus === HTTP_STATUS.GATEWAY_TIMEOUT &&
      (errorMetadata.name === "TimeoutError" || errorMetadata.name === "BodyTimeoutError");
    const upstreamErrorType =
      upstreamErrorCode === REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE
        ? "request_timeout"
        : upstreamErrorCode === ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE || isOwnDeadlineTimeout
          ? "upstream_timeout"
          : failureStatus === 401
            ? "authentication_error"
            : undefined;
    appendRequestLog({
      model: failureBillingModel(),
      provider,
      connectionId,
      status: `FAILED ${failureStatus}`,
    }).catch(() => {});
    persistAttemptLogs({
      upstreamHttpSelection,
      status: failureStatus,
      error: safeFailureMessage,
      providerRequest: providerRequestCapture.latest()?.body,
      // On a client-abort (AbortError), the client already disconnected before
      // we ever got here — this body is what we WOULD have sent, not what was
      // actually delivered. Logging it as `clientResponse` is misleading (the
      // dashboard reads that field as "what the client received"), so omit it
      // for this case; `error` above already records the failure reason.
      clientResponse:
        errorMetadata.name === "AbortError"
          ? undefined
          : buildErrorBody(failureStatus, failureMessage),
      claudeCacheMeta: claudePromptCacheLogMeta,
      cacheSource: "upstream",
    });
    if (isRequestAborted) {
      streamController.handleError(createSafeAbortError());
      return {
        response: createErrorResult(499, "Request aborted"),
        carry: {
          upstreamHttpSelection,
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    }
    const persistentErrorCode = projectFailureUsageErrorCode({
      statusCode: failureStatus,
      message: failureMessage,
      errorCode: projectPublicErrorIdentifier(
        upstreamErrorCode || errorMetadata.name,
        "upstream_error"
      ),
      errorType: upstreamErrorType,
    });
    persistFailureUsage(failureStatus, persistentErrorCode);
    console.log(`${COLORS.red}[ERROR] ${safeFailureMessage}${COLORS.reset}`);
    if (stream && upstreamErrorCode) {
      const result = createStreamingErrorResult(
        failureStatus,
        failureMessage,
        upstreamErrorCode,
        upstreamErrorType,
        getRetryAfterMs(error)
      );
      localLimiterErrors.markTrustedLocalRateLimitResponse(result.response, error);
      if (isLocalExecutionFailureError(error)) markLocalExecutionFailureResponse(result.response);
      applyTransportReplayPolicy(error, result.response);
      return {
        response: {
          ...result,
          errorType: upstreamErrorType,
          errorCode: upstreamErrorCode,
          // The response had already arrived: a later failure is mid-response, not a
          // pre-response drop (#23766).
          ...(providerResponse ? { afterUpstreamResponse: true } : {}),
        },
        carry: {
          upstreamHttpSelection,
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    }
    const result = createErrorResult(
      failureStatus,
      failureMessage,
      null,
      upstreamErrorCode,
      upstreamErrorType
    );
    localLimiterErrors.markTrustedLocalRateLimitResponse(result.response, error);
    if (isLocalExecutionFailureError(error)) markLocalExecutionFailureResponse(result.response);
    applyTransportReplayPolicy(error, result.response);
    return {
      // A response that already arrived makes a later failure mid-response, not a
      // pre-response drop (#23766).
      response: providerResponse ? { ...result, afterUpstreamResponse: true } : result,
      carry: {
        upstreamHttpSelection,
        translatedBody,
        currentModel,
        effectiveServiceTier,
        finalBody,
        pipelineRecovered,
        providerHeaders,
        providerResponse,
        providerUrl,
      },
    };
  }
  let upstreamErrorParsed = false;
  let parsedStatusCode = providerResponse.status;
  let parsedMessage = "";
  let parsedRetryAfterMs: number | null = null;
  let upstreamErrorBody: unknown = null;

  // Track whether stream_options was present and stripped — if so, 401/403 after
  // that may be from the modification rather than a genuine auth failure, so we
  // skip the credential refresh attempt in that case.
  const hadStreamOptions =
    provider !== "codex" &&
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    "stream_options" in translatedBody;
  if (hadStreamOptions) {
    delete translatedBody.stream_options;
  }

  // Handle 401/403 - try token refresh using executor
  // T-PROBE: probe-origin failures never attempt the refresh — a probe must
  // not consume a rotating refresh token nor persist an "expired"
  // deactivation on refresh failure (#9817). The 401/403 then flows into
  // the normal providerFailure classification (record-only in probe mode).
  if (
    (providerResponse.status === HTTP_STATUS.UNAUTHORIZED ||
      providerResponse.status === HTTP_STATUS.FORBIDDEN) &&
    !hadStreamOptions && // Skip refresh if failure may be from stream_options removal, not auth
    // The primary pipeline already refreshed through the applicable ownership and admission checks.
    !(pipelineRecovered && (provider === "codex" || isKimiCoding(provider))) &&
    !pipelineRefreshedAuth &&
    // #22504: a CodeBuddy refresh the pipeline already attempted never runs a second time here.
    !(pipelineAuthRefreshAttempted && isCodeBuddyProviderFamily(provider)) &&
    !(await shouldIsolateProbeFailures()) &&
    !(await shouldSkipCredentialRefresh(provider, providerResponse))
  ) {
    if (isPassiveCodex(provider)) recordRejectedToken(credentials);
    // Fix A: wrap refreshCredentials in runWithOnPersist so the persist callback
    // executes INSIDE the per-connection mutex held by getAccessToken. This makes
    // [network refresh + DB write + outer-state mutation] one atomic step and
    // prevents concurrent requests from reading a stale refreshToken before the
    // DB has been updated (refresh_token_reused on Codex/OpenAI).
    //
    // Not every executor routes refresh through getAccessToken (e.g. github.ts
    // calls refreshCopilotToken directly). When the persistFn doesn't fire from
    // inside getAccessToken, we still need to do the credentials mutation + user
    // callback after refreshCredentials returns. The `persistFnRan` flag tracks
    // which path executed so we don't double-fire (race-prone) or skip (regression).
    // Front 3: remember the refresh_token we are about to present so that, if the
    // refresh fails as unrecoverable, we can tell a genuine death apart from a
    // stale-token reuse that a concurrent/sibling refresh already rotated past.
    const attemptedRefreshToken =
      typeof credentials?.refreshToken === "string" ? credentials.refreshToken : null;
    let persistFnRan = false;
    const persistFn = onCredentialsRefreshed
      ? async (refreshResult: Record<string, unknown>) => {
          persistFnRan = true;
          // Mutate the shared credentials object so subsequent executor calls
          // in this request see the new tokens. Runs INSIDE the mutex.
          Object.assign(credentials, refreshResult);
          await onCredentialsRefreshed(refreshResult);
        }
      : undefined;

    const refreshSignal = clientRawRequest?.signal?.aborted
      ? clientRawRequest.signal
      : streamController.signal;
    const refreshCarry = () => ({
      upstreamHttpSelection,
      translatedBody,
      currentModel,
      effectiveServiceTier,
      finalBody,
      pipelineRecovered,
      providerHeaders,
      providerResponse,
      providerUrl,
    });
    const abortStreamingRefresh = () => {
      const carry = refreshCarry();
      if (isHedgeCancelledSignal(refreshSignal)) {
        streamController.handleError(createSafeAbortError());
        return {
          response: createErrorResult(599, "Superseded by hedge sibling", null, "hedge_cancelled"),
          carry,
        };
      }
      releasePendingRow();
      if (
        isDeadlineAbortReason(refreshSignal.reason) ||
        isComboPerModelTimeoutAbort(refreshSignal)
      ) {
        const deadlineErr =
          refreshSignal.reason instanceof Error
            ? refreshSignal.reason
            : new Error("Request timed out");
        streamController.handleError(deadlineErr);
        return {
          response: createErrorResult(
            HTTP_STATUS.GATEWAY_TIMEOUT,
            "Request timed out",
            null,
            "upstream_timeout",
            "upstream_timeout"
          ),
          carry,
        };
      }
      streamController.handleError(createSafeAbortError());
      return {
        response: createErrorResult(499, "Request aborted"),
        carry,
      };
    };
    // The VACUUM began after the pipeline's own refresh: refuse as that refresh would have.
    const refuseHeldRefresh = (error: unknown) => {
      releasePendingRow();
      const held = localLimiterErrors.getClientSafeLocalRateLimitError(error)!;
      const { status, code } = held;
      const message = formatProviderError(held, provider, model, status);
      appendRequestLog({
        model: failureBillingModel(),
        provider,
        connectionId,
        status: `FAILED ${status}`,
      }).catch(() => {});
      persistAttemptLogs({
        upstreamHttpSelection,
        status,
        error: message,
        providerRequest: providerRequestCapture.latest()?.body,
        clientResponse: buildErrorBody(status, message),
        claudeCacheMeta: claudePromptCacheLogMeta,
        cacheSource: "upstream",
      });
      persistFailureUsage(status, projectPublicErrorIdentifier(code, "upstream_error"));
      const result = createStreamingErrorResult(status, message, code);
      localLimiterErrors.markTrustedLocalRateLimitResponse(result.response, error);
      return { response: { ...result, errorCode: code }, carry: refreshCarry() };
    };
    if (refreshSignal.aborted) return abortStreamingRefresh();

    let newCredentials: null | {
      accessToken?: string;
      copilotToken?: string;
    };
    try {
      newCredentials = await runReactiveRefresh({
        executor,
        credentials,
        persist: persistFn,
        connectionId:
          typeof credentials?.connectionId === "string" ? credentials.connectionId.trim() : "",
        attemptedRefreshToken,
        readLatestRefreshToken: async (id) => {
          const latest = await getProviderConnectionById(id);
          return typeof latest?.refreshToken === "string" ? latest.refreshToken : null;
        },
        log,
        provider,
        breaker: resilienceSettings.tokenRefreshBreaker,
        signal: refreshSignal,
      });
    } catch (refreshErr) {
      if (refreshSignal.aborted || isClientAbortError(refreshErr)) {
        return abortStreamingRefresh();
      }
      if (isRefreshNotStartedError(refreshErr)) return refuseHeldRefresh(refreshErr);
      throw refreshErr;
    }
    if (refreshSignal.aborted) return abortStreamingRefresh();

    if (newCredentials?.accessToken || newCredentials?.copilotToken) {
      log?.info?.("TOKEN", `${provider?.toUpperCase()} | refreshed`);

      // Fall back to post-mutex mutation only for executors that don't route
      // through getAccessToken (and therefore never fire onPersist). For
      // executors that DO route through it (Codex, Claude, Gemini, etc.) the
      // mutation already happened atomically inside the mutex.
      if (!persistFnRan) {
        Object.assign(credentials, newCredentials);
        if (onCredentialsRefreshed && !isPassiveCodex(provider)) {
          await onCredentialsRefreshed(newCredentials);
        }
      }

      // Retry with new credentials — model + extra headers follow translatedBody.model so they
      // stay aligned if this block ever runs after a path that mutates body.model (e.g. fallback).
      try {
        const retryModelId = String(translatedBody.model || effectiveModel);
        const retryBody = await prepareUpstreamBody({
          translatedBody,
          modelToCall: retryModelId,
          ...trustedEffortContext,
          cachePrincipalId,
          provider,
          targetFormat,
          credentials: getExecutionCredentials(),
          log,
          bypassDefaultToolLimit: isOpencodeClient,
          isOpencodeClient,
          rawBody: body,
          clientRawRequest,
          toolDisclosure,
        });
        assertManagedLeaseFence(getExecutionConnectionId(getExecutionCredentials()));
        const retryResult = normalizeExecutorResult(
          await runWithCapture(providerRequestCapture, () =>
            executor.execute({
              model: retryModelId,
              body: retryBody,
              stream: upstreamStream,
              credentials: getExecutionCredentials(),
              signal: streamController.signal,
              log,
              extendedContext,
              upstreamExtraHeaders: buildUpstreamHeadersForExecute(retryModelId),
              clientHeaders: getExecutorClientHeaders(),
              clientResponseFormat,
              onCredentialsRefreshed: isPassiveCodex(provider)
                ? handleCredentialsRefreshed
                : onCredentialsRefreshed,
              skipUpstreamRetry: isCombo,
              skipSameUrl429Retry,
              contextEditing: { enabled: contextEditingEnabled },
              correlationId,
              apiKeyId: cachePrincipalId,
            })
          )
        );

        providerResponse = retryResult.response;
        upstreamDiagnostic = retryResult.upstreamDiagnostic;
        upstreamHttpSelection = retryResult.upstreamHttpSelection ?? null;
        providerUrl = retryResult.url;
        providerHeaders = new Headers(retryResult.headers);
        finalBody = providerRequestCapture.body(retryResult.transformedBody);
        upstreamErrorParsed = false;
        if (providerResponse.ok) {
          reqLogger.logTargetRequest(providerUrl, providerHeaders, finalBody);
          updatePendingScope(pendingScope, {
            providerRequest: finalBody,
            providerUrl,
            stage: "provider_response_started",
          });
        }
      } catch (retryErr) {
        const retryLeaseFenceCode = getManagedLeaseFenceErrorCode(
          getUpstreamErrorIdentifier(retryErr)
        );
        if (retryLeaseFenceCode)
          return {
            response: managedLeaseFenceErrorResult(retryLeaseFenceCode),
            carry: {
              upstreamHttpSelection,
              translatedBody,
              currentModel,
              effectiveServiceTier,
              finalBody,
              pipelineRecovered,
              providerHeaders,
              providerResponse,
              providerUrl,
            },
          };
        // Refresh succeeded but the retry leg failed (network blip, AbortError,
        // executor throw). Don't swallow — the operator-visible signal "the user
        // saw 401 even though auth was actually fixed" is much more confusing
        // than the original 401 alone. Surface at error level with sanitization.
        log?.error?.(
          "TOKEN",
          `${provider?.toUpperCase()} | retry after refresh failed: ${sanitizeErrorMessage(retryErr)}`
        );
      }
    } else {
      log?.warn?.("TOKEN", `${provider?.toUpperCase()} | refresh failed`);
      if (isUnrecoverableRefreshError(newCredentials) && onCredentialsRefreshed) {
        // Front 3 (reuse-race tolerance): before deactivating, re-read the DB.
        // If a sibling/concurrent refresh already rotated this connection's
        // refresh_token (common for Codex/OpenAI under one shared Auth0 client),
        // the failure we saw was a stale-token reuse — the account is healthy
        // with the newer token, so keep it active instead of killing it.
        let alreadyRotated = false;
        if (typeof connectionId === "string" && connectionId && attemptedRefreshToken) {
          try {
            const latest = await getProviderConnectionById(connectionId);
            if (wasRefreshTokenRotated(attemptedRefreshToken, latest?.refreshToken)) {
              alreadyRotated = true;
              log?.warn?.(
                "TOKEN",
                `${provider.toUpperCase()} | refresh_token already rotated by a concurrent refresh — keeping connection active`
              );
            }
          } catch {
            // DB read failed — fall through to the safe default (deactivate).
          }
        }
        if (!alreadyRotated) {
          await onCredentialsRefreshed({ testStatus: "expired", isActive: false });
        }
      }
    }
  }

  // Check provider response - return error info for fallback handling
  providerFailure: if (!providerResponse.ok) {
    releasePendingRow();

    let statusCode = providerResponse.status;
    let message = "";
    let retryAfterMs: number | null = null;
    // B12: `retryAfterMs` feeds the client-facing Retry-After; only this one is capped by the
    // provider ceiling and drives internal waits (cooldown, lockout, key health).
    let internalRetryAfterMs: number | null = null;
    let upstreamErrorCode: string | undefined;
    let upstreamErrorType: string | undefined;

    if (upstreamErrorParsed) {
      statusCode = parsedStatusCode;
      message = parsedMessage;
      retryAfterMs = parsedRetryAfterMs;
      internalRetryAfterMs = parsedRetryAfterMs;
    } else {
      const details = await parseUpstreamError(providerResponse, provider, retryAfterHeaderMaxMs);
      statusCode = details.statusCode;
      message = appendGoogleDailyQuotaViolation(details.message, details.responseBody);
      retryAfterMs = details.retryAfterMs;
      internalRetryAfterMs = details.internalRetryAfterMs;
      upstreamErrorBody = details.responseBody;
      upstreamErrorCode = typeof details.errorCode === "string" ? details.errorCode : undefined;
      upstreamErrorType = typeof details.errorType === "string" ? details.errorType : undefined;
    }

    // Gateways like agentrouter misstate temporary quota exhaustion as 403/400,
    // which downstream classification treats as AUTH_ERROR and clients like
    // Claude Code treat as permanent. Restate to 429 (+ synthetic Retry-After)
    // BEFORE any classification so both the fallback engine and the surfaced
    // client status see a retryable error. Registry-scoped per provider.
    const restatement = applyStatusRestatement({
      provider,
      status: statusCode,
      message,
      body: upstreamErrorBody,
      retryAfterMs,
    });
    if (restatement.ruleId) {
      statusCode = restatement.status;
      retryAfterMs = restatement.retryAfterMs;
      // B12: a restatement that merely preserves an upstream hint must not undo the ceiling.
      // Restating from the internal hint keeps a positive (capped) one and only falls back to
      // the rule's synthetic delay when no internal hint survived.
      internalRetryAfterMs = applyStatusRestatement({
        provider,
        status: restatement.fromStatus,
        message,
        body: upstreamErrorBody,
        retryAfterMs: internalRetryAfterMs,
      }).retryAfterMs;
      log?.info?.(
        "STATUS_RESTATE",
        `${provider} ${restatement.fromStatus}→${statusCode} (${restatement.ruleId})`
      );
    }

    // Capture the first failure before the recovery callback mutates translatedBody.
    // providerRequestCapture holds the exact wire body of the failed attempt.
    const capturedSignatureFailureBody = providerRequestCapture.latest()?.body;
    const signatureFailureBody = capturedSignatureFailureBody ?? finalBody ?? translatedBody;
    const signatureFailureStatus = statusCode;
    const signatureFailureMessage = message;
    let recoveryDispatchStarted = false;
    let signatureRecovery;
    try {
      signatureRecovery = pipelineRecovered
        ? { attempted: false, succeeded: false, execution: null, error: null, recoveryBody: null }
        : await recoverAnthropicThinkingSignature({
            provider,
            model: currentModel,
            statusCode,
            message,
            body: translatedBody,
            execute: async (recoveryBody) => {
              recoveryDispatchStarted = true;
              translatedBody = recoveryBody as typeof translatedBody;
              syncExecuteTranslatedBody(translatedBody);
              return executeProviderRequest(currentModel, false);
            },
            parseError: (response) => parseUpstreamError(response, provider, retryAfterHeaderMaxMs),
          });
    } catch (error) {
      if (!pipelineRecovered) {
        reportSignatureFailure?.({
          status: signatureFailureStatus,
          message: signatureFailureMessage,
          outboundBody: signatureFailureBody,
          outboundBodyCaptured: capturedSignatureFailureBody !== undefined,
          model: currentModel,
          recoveryAttempted: recoveryDispatchStarted,
          recoverySucceeded: false,
        });
      }
      throw error;
    }
    if (!pipelineRecovered && signatureRecovery.attempted && signatureRecovery.execution) {
      providerResponse = signatureRecovery.execution.response;
      upstreamHttpSelection = signatureRecovery.execution.upstreamHttpSelection ?? null;
      upstreamDiagnostic = signatureRecovery.execution.upstreamDiagnostic;
      if (signatureRecovery.succeeded) {
        providerUrl = signatureRecovery.execution.url;
        providerHeaders = signatureRecovery.execution.headers;
        finalBody = providerRequestCapture.body(signatureRecovery.execution.transformedBody);
        reqLogger.logTargetRequest(providerUrl, providerHeaders, finalBody);
        updatePendingScope(pendingScope, {
          providerRequest: finalBody,
          providerUrl,
          stage: "provider_response_started",
        });
        log?.info?.(
          "THINKING_SIGNATURE",
          `Recovered ${provider}/${currentModel} after one historical-thinking retry`
        );
      } else if (signatureRecovery.error) {
        statusCode = signatureRecovery.error.statusCode;
        message = signatureRecovery.error.message;
        retryAfterMs = signatureRecovery.error.retryAfterMs;
        internalRetryAfterMs =
          signatureRecovery.error.internalRetryAfterMs ?? signatureRecovery.error.retryAfterMs;
        upstreamErrorBody = signatureRecovery.error.responseBody;
        upstreamErrorCode =
          typeof signatureRecovery.error.errorCode === "string"
            ? signatureRecovery.error.errorCode
            : undefined;
        upstreamErrorType =
          typeof signatureRecovery.error.errorType === "string"
            ? signatureRecovery.error.errorType
            : undefined;
      }
    }

    // The pipeline reports at its own recovery boundary; avoid a duplicate.
    if (!pipelineRecovered) {
      reportSignatureFailure?.({
        status: signatureFailureStatus,
        message: signatureFailureMessage,
        outboundBody: signatureFailureBody,
        outboundBodyCaptured: capturedSignatureFailureBody !== undefined,
        model: currentModel,
        recoveryAttempted: signatureRecovery.attempted,
        recoverySucceeded: signatureRecovery.succeeded,
      });
    }

    if (signatureRecovery.succeeded) break providerFailure;

    // #10281 — tiny-budget reasoning probes (e.g. Claude Code's `/model` check
    // sends `max_tokens: 1`): the model burns the whole budget on thinking, and
    // some upstreams (e.g. api.cline.bot for deepseek-v4-flash) answer the empty
    // outcome with a 5xx ("empty response content") instead of a truncated 200.
    // Answer such probes with a valid truncated response rather than relaying the
    // upstream failure — which would also mark the connection unavailable and
    // poison fallback/cooldown bookkeeping for a request that is only a probe.
    if (
      !stream &&
      isTinyBudgetReasoningProbe({ model: currentModel, body: finalBody || translatedBody }) &&
      isEmptyContentUpstreamFailure(statusCode, message)
    ) {
      providerResponse = buildReasoningProbeTruncatedResponse({
        model: currentModel,
        maxTokens: toPositiveInteger(
          (finalBody || translatedBody)?.max_tokens ??
            (finalBody || translatedBody)?.max_completion_tokens
        ),
        requestId: skillRequestId,
      });
      upstreamDiagnostic = undefined;
      log?.warn?.(
        "PROBE",
        `Reasoning probe (max_tokens < ${REASONING_BUFFER_MIN_TRIGGER}) answered with truncated 200 — upstream reported "${message}"`
      );
      break providerFailure;
    }

    const errorConnectionId = getCurrentConnectionId() || connectionId;
    await runWithCodexResponseFence(providerResponse, () =>
      runWithApiKeyFailureFence(providerResponse, () =>
        applyProviderFailureClassification({
          statusCode,
          message,
          headers: providerResponse.headers,
          upstreamErrorBody,
          retryAfterMs: internalRetryAfterMs,
          targetModel: currentModel,
        })
      )
    );

    appendRequestLog({
      model: failureBillingModel(),
      provider,
      connectionId: errorConnectionId,
      status: `FAILED ${statusCode}`,
    }).catch(() => {});

    const errMsg = formatProviderError(new Error(message), provider, model, statusCode);
    const safeErrMsg = sanitizeErrorMessage(errMsg) || "Upstream provider error";
    const safeUpstreamErrorBody = sanitizeUpstreamDetails(upstreamErrorBody);
    console.log(`${COLORS.red}[ERROR] ${safeErrMsg}${COLORS.reset}`);

    // Log Antigravity retry time if available
    if (retryAfterMs && provider === "antigravity") {
      const retrySeconds = Math.ceil(retryAfterMs / 1000);
      log?.debug?.("RETRY", `Antigravity quota reset in ${retrySeconds}s (${retryAfterMs}ms)`);
    }

    // Log only a captured outgoing request body with provider errors.
    reqLogger.logError(new Error(message), providerRequestCapture.latest()?.body);
    const persistedProviderErrorBody = logTerminalProviderResponse(
      reqLogger,
      provider,
      providerResponse,
      upstreamDiagnostic,
      safeUpstreamErrorBody
    );
    const adoptFallbackDiagnostic = (diagnostic?: Record<string, unknown>) =>
      (upstreamDiagnostic = relogFallbackDiagnostic(reqLogger, provider, diagnostic));
    // Rate limiter updated in applyProviderFailureClassification

    const finishHttpFailure = async (errorCode: string) => {
      await captureQuotaFailureForCallLog(provider, statusCode, upstreamErrorBody);
      const captured = providerRequestCapture.latest();
      persistAttemptLogs({
        upstreamHttpSelection,
        status: statusCode,
        error: safeErrMsg,
        providerRequest: captured?.body,
        providerRequestCaptured: captured != null,
        providerResponse: persistedProviderErrorBody,
        clientResponse: buildErrorBody(statusCode, errMsg),
        cacheSource: "upstream",
      });
      persistFailureUsage(statusCode, errorCode);
      return {
        response: {
          ...createErrorResult(
            statusCode,
            errMsg,
            retryAfterMs,
            upstreamErrorCode,
            upstreamErrorType,
            upstreamErrorBody,
            { passthrough: sourceFormat === FORMATS.CLAUDE }
          ),
          // Raw headers for the Claude quota-scope decision (claudeScopeHeaders.ts) and the
          // custom-node replay policy's positive "5xx answered by the node" signal (#23766).
          // Not `upstreamHeaders`: that field is the definite upstream error answer.
          rawUpstreamHeaders: providerResponse.headers,
        },
        carry: {
          upstreamHttpSelection,
          translatedBody,
          currentModel,
          effectiveServiceTier,
          finalBody,
          pipelineRecovered,
          providerHeaders,
          providerResponse,
          providerUrl,
        },
      };
    };

    // ── T5: Intra-family model fallback ──────────────────────────────────────
    // Before returning a model-unavailable error upstream, try sibling models
    // from the same family. This keeps the request alive on the same account
    // instead of failing the entire combo.
    if (!pipelineRecovered && isModelUnavailableError(statusCode, message, provider)) {
      const nextModel = await familyFallback.getNext(currentModel, triedModels);
      if (nextModel) {
        triedModels.add(nextModel);
        currentModel = nextModel;
        translatedBody.model = nextModel;
        log?.info?.("MODEL_FALLBACK", `${model} unavailable (${statusCode}) → trying ${nextModel}`);
        // Re-execute with the fallback model
        try {
          const fallbackResult = await executeProviderRequest(nextModel, false);
          if (fallbackResult.response.ok) {
            providerResponse = fallbackResult.response;
            upstreamHttpSelection = fallbackResult.upstreamHttpSelection ?? null;
            adoptFallbackDiagnostic(fallbackResult.upstreamDiagnostic);
            providerUrl = fallbackResult.url;
            providerHeaders = fallbackResult.headers;
            finalBody = providerRequestCapture.body(fallbackResult.transformedBody);
            reqLogger.logTargetRequest(providerUrl, providerHeaders, finalBody);
            updatePendingScope(pendingScope, {
              providerRequest: finalBody,
              providerUrl,
              stage: "provider_response_started",
            });
            // Continue processing with the fallback response — skip error return
            log?.info?.("MODEL_FALLBACK", `Serving ${nextModel} as fallback for ${model}`);
            // Jump to streaming/non-streaming handling below
            // We fall through by NOT returning here
          } else {
            // Fallback also failed — return original error
            return finishHttpFailure("model_unavailable");
          }
        } catch {
          return finishHttpFailure("model_unavailable");
        }
      } else {
        return finishHttpFailure("model_unavailable");
      }
    } else if (isContextOverflowError(statusCode, message)) {
      const nextModel = await familyFallback.getForContextOverflow(currentModel, triedModels);
      if (nextModel) {
        triedModels.add(nextModel);
        currentModel = nextModel;
        translatedBody.model = nextModel;
        log?.info?.("CONTEXT_OVERFLOW_FALLBACK", `${model} context overflow → trying ${nextModel}`);
        try {
          const fallbackResult = await executeProviderRequest(nextModel, false);
          if (fallbackResult.response.ok) {
            providerResponse = fallbackResult.response;
            upstreamHttpSelection = fallbackResult.upstreamHttpSelection ?? null;
            adoptFallbackDiagnostic(fallbackResult.upstreamDiagnostic);
            providerUrl = fallbackResult.url;
            providerHeaders = fallbackResult.headers;
            finalBody = providerRequestCapture.body(fallbackResult.transformedBody);
            reqLogger.logTargetRequest(providerUrl, providerHeaders, finalBody);
            updatePendingScope(pendingScope, {
              providerRequest: finalBody,
              providerUrl,
              stage: "provider_response_started",
            });
            log?.info?.(
              "CONTEXT_OVERFLOW_FALLBACK",
              `Serving ${nextModel} as fallback for ${model}`
            );
          } else {
            return finishHttpFailure("context_overflow");
          }
        } catch {
          return finishHttpFailure("context_overflow");
        }
      } else {
        return finishHttpFailure("context_overflow");
      }
    } else {
      // Emergency budget fallback is handled by the routing layer, which selects
      // credentials for the target provider before dispatching to it.
      return finishHttpFailure(`upstream_${statusCode}`);
    }
    // ── End T5 ───────────────────────────────────────────────────────────────
  }
  return {
    carry: {
      upstreamHttpSelection,
      translatedBody,
      currentModel,
      effectiveServiceTier,
      finalBody,
      pipelineRecovered,
      providerHeaders,
      providerResponse,
      providerUrl,
    },
  };
}
