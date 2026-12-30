import { runWithApiKeyFailureFence } from "./apiKeyFailureFence.ts";
import type { HttpAttemptSelection } from "../../utils/providerHttpAttempts.ts";
/**
 * Non-streaming response path, lifted out of handleChatCore.
 * The body matches the barrel. Closed-over request state arrives through
 * deps, and the values the barrel reads afterwards leave through carry.
 */

import {
  formatDroppedRequestFields,
  getDroppedRequestFields,
} from "../../utils/droppedRequestFields.ts";
import { MOVED_SCHEMA_FIELD } from "../../utils/jsonSchemaPrompt.ts";
import { isUnpricedMeteredCost, meteredBudgetCost } from "@/lib/usage/meteredBudgetPolicy";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { readCpaAuthIndex, toFailureUsageAggregate } from "./failureUsage.ts";
import { recordNonStreamingKeyUsage } from "./nonStreamingUsageStats.ts";
import {
  emitFamilyFallbackFailureEvent,
  resolveFamilyFallbackBillingModel,
} from "./familyFallbackBilling.ts";

import { createRoutingEvent, emitRoutingEvent } from "../../services/routing/index.ts";

import { buildClaudePromptCacheLogMeta } from "../chatCore/executorHelpers.ts";

import {
  shouldUseNativeCodexPassthrough,
  shouldUseNativeXaiResponsesPassthrough,
  redactPassthroughThinkingSignatures,
  isClaudeCodeSemanticPassthroughRequest,
} from "../chatCore/passthroughHelpers.ts";

import {
  applyServerOwnedToolLoopIfNeeded,
  derivePostInjectionRequestIdentity,
  finalizeServerOwnedFollowUpRequest,
  followUpLegInput,
} from "../chatCore/serverOwnedToolLoopWire.ts";

import {
  buildStreamingResponseHeaders,
  stripStaleForwardingHeaders,
} from "../chatCore/responseHeaders.ts";

import { maybeSyncClaudeExtraUsageState } from "../chatCore/telemetryHelpers.ts";
import { recordFinalInputCalibration } from "./contextEstimation.ts";
import { isEmptyUsage, isEstimatedUsage, routingUsageDetails } from "../../utils/usageTracking.ts";

export {
  shouldUseNativeCodexPassthrough,
  shouldUseNativeXaiResponsesPassthrough,
  redactPassthroughThinkingSignatures,
  isClaudeCodeSemanticPassthroughRequest,
  buildStreamingResponseHeaders,
  stripStaleForwardingHeaders,
};

import { HTTP_STATUS } from "../../config/constants.ts";
import { buildMalformedResponseDiagnostic } from "../../utils/responseShapeDiagnostic.ts";
import { requiredToolGuardReason } from "../../utils/requiredToolGuard.ts";
import { isToolCallGuardEnabled, scanToolCalls } from "../../utils/toolCallGuard.ts";

import { lockModel } from "../../services/accountFallback.ts";
import { getSourcedTokenLimit } from "../../services/contextManager.ts";

import { buildPostCallGuardrailContext } from "../chatCore/postCallGuardrailContext.ts";
import {
  buildNonStreamingResponseHeaders,
  contextWindowForServedModel,
} from "../chatCore/nonStreamingResponseHeaders.ts";
import { maybeWrapForcedNonStreamingResponsesJson } from "../chatCore/responsesJsonToSse.ts";
import { extractToolSchemaMap } from "../../translator/response/openai-responses/toolSchemas.ts";
import { runProviderExecutionPipeline } from "../chatCore/providerExecutionPipeline.ts";
import { PIPELINE_ACCOUNT_BLOCK_MS } from "../../services/accountSemaphore.ts";
import { admitQuotaShareRotation } from "../chatCore/quotaSharePreHook.ts";
import {
  createRequestFamilyFallback,
  modelAfterFamilyFallback,
} from "../../services/modelFamilyFallbackPolicy.ts";
import { runNonStreamingProviderLeg } from "../chatCore/nonStreamingProviderLeg.ts";
import { captureQuotaFailureForCallLog } from "./quotaFailureLogging.ts";
import {
  MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
  MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
  MalformedToolCallArgumentsError,
} from "../chatCore/malformedToolCallArguments.ts";
import { UPSTREAM_RESPONDED_ERROR_TYPE } from "../../utils/diagnostics.ts";
import type { NonStreamingProviderLegResult } from "@/lib/skills/toolLoopTypes.ts";
import { finalizeToolLoopError } from "../chatCore/nonStreamingFinalization.ts";
import { markCodexScopeRateLimited } from "../chatCore/codexFailover.ts";
import { deleteSessionAccountAffinityBestEffort } from "@/lib/db/sessionAccountAffinity";
import { writeTerminalStatus } from "@/shared/utils/terminalStatus";
import {
  runWithCodexResponseFence,
  inheritCodexResponseFence,
} from "../../services/codexAccount/fences.ts";
import { MEMORY_BUILTIN_TOOL_NAMES } from "@/lib/skills/memoryBuiltins";

import { storeSemanticCacheResponse } from "../chatCore/semanticCacheStore.ts";
import {
  isAntigravityProvider,
  toAntigravityDiagnosticPayload,
} from "../../executors/antigravityUpstreamError.ts";
import { routingFinishReason } from "../chatCore/routingFinishReason.ts";
import { resolveSessionTurn } from "./agentContext.ts";
import { hasTrustedEmptyTurn, inheritEmptyTurnPolicy } from "../../utils/emptyTurnPolicy.ts";
import {
  getProviderCredentials,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth";
import { extractFacts } from "@/lib/memory/extraction";
// The leaf body is unchanged from the barrel, so its closed-over values keep
// the barrel's types. This alias only exists so the deps bag type-checks.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any;
export type NonStreamingDeps = Record<string, Loose> & { [k: string]: Loose };

export async function runNonStreamingResponse(deps: NonStreamingDeps) {
  const {
    apiKeyInfo,
    appendRequestLog,
    applyProviderFailureClassification,
    assertManagedLeaseFence,
    attachCompressionUsageReceiptAfterAnalytics,
    body,
    bodyForCacheWrite,
    buildCacheUsageLogMeta,
    buildCostCtx,
    buildErrorBody,
    calculateCostDetailed,
    calibrationEstimatedInputTokens,
    claudePromptCacheLogMeta: _claudePromptCacheLogMeta,
    clientRawRequest,
    comboStrategy,
    connectionId,
    copilotCompatibleReasoning,
    createErrorResult,
    credentials,
    currentModel: _currentModel,
    describeMalformedNonStream,
    detectMalformedNonStream,
    echoModel,
    echoModelInObject,
    effectiveModel,
    effectiveServiceTier: _effectiveServiceTier,
    emitRequestGamificationEvent,
    agentContext,
    contentNoLog,
    endpointPath,
    executeProviderRequest,
    executeRefreshCredentials,
    extractSessionAffinityKey,
    extractUsageFromResponse,
    finalBody: _finalBody,
    geminiPromptCacheMode,
    finalizePendingScope,
    forcedConnectionId,
    getCurrentConnectionId,
    getManagedLeaseFenceErrorCode,
    getModelNormalizeToolCallId,
    getModelPreserveOpenAIDeveloperRole,
    getSafeErrorMetadata,
    getSkillsModelIdForFormat,
    guardrailRegistry,
    handleCredentialsRefreshed,
    handleToolCallExecution,
    idempotencyKey,
    incrementTokenUsage,
    injectionResult,
    isCombo,
    isJsonRecord,
    isScopedGeminiCacheTarget,
    isLocalStreamLifecycleError,
    isSemaphoreCapacityError,
    isServerOwnedToolLoopEnabled,
    log,
    logAuditEvent,
    managedLease,
    managedLeaseFenceErrorResult,
    markAccountSemaphoreBlocked,
    memoryOwnerId,
    memorySettings,
    model,
    normalizeHeaders,
    normalizeUsage,
    onRequestSuccess,
    pendingConnId,
    pendingRequestId,
    pendingScope,
    persistAttemptLogs,
    persistFailureUsage,
    pipelineSessionId,
    provider,
    providerHeaders: _providerHeaders,
    providerRequestCapture,
    reportSignatureFailure,
    providerResponse: _providerResponse,
    reasoningReplayHistory: _reasoningReplayHistory,
    recordChatCallCost,
    recordContextEditingTelemetryHook,
    recordCoreOwnedAntigravityQuotaState,
    recordNonStreamingUsageStats,
    reportMalformed200,
    reqLogger,
    routingLabels,
    resolveReportedServiceTier,
    runMemoryExtractionGate,
    runPluginOnResponseHook,
    sanitizeErrorMessage,
    sanitizeUpstreamDetails,
    saveIdempotency,
    scheduleQuotaShareConsumption,
    semanticCacheEnabled,
    sessionAffinityKey,
    shouldIsolateProbeFailures,
    skillRequestId,
    sourceFormat,
    startTime,
    targetFormat,
    traceId,
    syncExecuteTranslatedBody,
    trackPendingRequest,
    translateRequest,
    translatedBody: _translatedBody,
    triedModels,
    updateFromHeaders,
    updateFromResponseBody,
    updatePendingScope,
    updateProviderConnection,
    webFetchFallbackPlan,
    webSearchFallbackPlan,
    clientRequestedResponsesStream,
    clientResponseFormat,
    compressionResponseMeta,
    effectiveEffortMeta,
    contextEditingEnabled,
    contextLimit,
    customToolNames,
    toolSearchToolNames,
    fallbackAttempts,
    isClaudeCodeCompatible,
    isResponsesEndpoint,
    preserveCacheControl,
    reasoningCacheScope,
    antigravitySessionKey,
    requestToolIdentityMap,
    retryAfterHeaderMaxMs,
    stream,
    toolNameMap,
    tokensCompressed,
    traceEnabled,
    videoBridgeObserved,
    piiTokensMinted,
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
  let upstreamHttpSelection: HttpAttemptSelection | null = null;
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
    reasoningReplayHistory,
    translatedBody;
  claudePromptCacheLogMeta = _claudePromptCacheLogMeta;
  currentModel = _currentModel;
  effectiveServiceTier = _effectiveServiceTier;
  finalBody = _finalBody;
  providerHeaders = _providerHeaders;
  providerResponse = _providerResponse;
  reasoningReplayHistory = _reasoningReplayHistory;
  translatedBody = _translatedBody;
  pipelineRecovered = false;

  try {
    const runNonStreamingPipeline = async ({
      policy,
      model: pipelineModel,
      translatedBody: wireBody,
      upstreamHttpRejection,
    }) => {
      translatedBody = wireBody as typeof translatedBody;
      syncExecuteTranslatedBody(translatedBody);
      currentModel = pipelineModel;
      triedModels.add(pipelineModel);
      return runProviderExecutionPipeline({
        upstreamHttpRejection,
        getNextFamilyFallback: familyFallback.getNext,
        getContextOverflowFallback: familyFallback.getForContextOverflow,
        policy,
        target: {
          provider,
          retryAfterHeaderMaxMs,
          requestedModel: pipelineModel,
          sourceFormat,
          targetFormat,
          stream: false,
        },
        connection: {
          initialConnectionId: String(getCurrentConnectionId() || connectionId || ""),
          getCurrentConnectionId: () => getCurrentConnectionId() || undefined,
          getCredentials: () => (credentials || {}) as Record<string, unknown>,
          replaceCredentials: (next) => {
            Object.assign(credentials, next);
          },
          onCredentialsRefreshed: handleCredentialsRefreshed,
          refreshCredentials: executeRefreshCredentials,
          assertManagedLeaseFence: (id) => {
            assertManagedLeaseFence(id);
          },
          getProviderCredentials,
          getProviderCredentialsWithQuotaPreflight,
          allowedConnections: deps.allowedConnections ?? null,
          admitRotation: (nextConnectionId) =>
            admitQuotaShareRotation({
              apiKeyInfo,
              connectionId: nextConnectionId,
              provider,
              model,
              signal: clientRawRequest?.signal,
            }),
        },
        wire: {
          body: translatedBody as Record<string, unknown>,
          currentModel,
          triedModels,
          setBodyAndModel: (nextBody, nextModel) => {
            translatedBody = nextBody as typeof translatedBody;
            syncExecuteTranslatedBody(translatedBody);
            currentModel = nextModel;
            triedModels.add(nextModel);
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
        sendProviderAttempt: (modelToCall, allowDedup, rejection) =>
          executeProviderRequest(modelToCall, allowDedup, undefined, rejection),
        getLastOutboundBody: () => providerRequestCapture.latest()?.body,
        onSignatureFailure: reportSignatureFailure,
      });
    };

    let toolLoopRan = false;
    let toolLoopUsage = null;
    let legResult = await runNonStreamingProviderLeg({
      phase: "initial",
      sourceBody: (body || {}) as Record<string, unknown>,
      expectedConnectionId: managedLease
        ? String(getCurrentConnectionId() || connectionId || "") || undefined
        : undefined,
      // The connection pin is strict (API_REFERENCE: "used exclusively", cooldown on
      // failure, no sibling rotation). The outer retry loop honours it; the in-pipeline
      // account rotation must too, or a pinned 429 is silently answered by another account.
      allowAccountRotation:
        !managedLease && comboStrategy !== "context-relay" && !forcedConnectionId,
      allowModelFallback: true,
      hasApiKeyMetadata: Boolean(apiKeyInfo),
      executeProviderRequest: (modelToCall, allowDedup, policy, rejection) =>
        executeProviderRequest(modelToCall, allowDedup, policy, rejection),
      runProviderExecution: runNonStreamingPipeline,
      setRequestWireState: ({ translatedBody: nextBody, effectiveModel: nextModel }) => {
        translatedBody = nextBody as typeof translatedBody;
        syncExecuteTranslatedBody(translatedBody);
        currentModel = nextModel;
        triedModels.add(nextModel);
      },
      sourceFormat,
      targetFormat,
      clientResponseFormat,
      provider,
      retryAfterHeaderMaxMs,
      model: effectiveModel,
      connectionId: String(getCurrentConnectionId() || connectionId || ""),
      getCurrentConnectionId: () => getCurrentConnectionId() || undefined,
      effectiveModel: currentModel,
      translatedBody: translatedBody as Record<string, unknown>,
      toolNameMap,
      customToolNames,
      toolSearchToolNames,
      requestToolIdentityMap,
      reasoningCacheScope,
      reasoningCacheModel: model,
      reasoningReplayHistory,
      videoTranscriptSensitive: videoBridgeObserved,
      clientHeaders: clientRawRequest?.headers ?? null,
      isClaudeCodeCompatible,
      log,
    });

    upstreamHttpSelection = legResult.upstreamHttpSelection ?? null;
    if (legResult.kind === "error") {
      const err = legResult.result;
      const errMessage =
        err?.rawMessage ||
        (err?.originalError instanceof Error ? err.originalError.message : err?.error) ||
        "";
      const errHeaders = err?.upstreamHeaders || err?.response?.headers;
      const errUpstreamBody = err?.upstreamErrorBody;
      if (err) {
        await runWithCodexResponseFence(err.response, () =>
          runWithApiKeyFailureFence(err.response, () =>
            applyProviderFailureClassification({
              statusCode: err.status,
              message: errMessage,
              headers: errHeaders,
              upstreamErrorBody: errUpstreamBody,
              // B12: an internal wait that is null (header discarded under a ceiling) stays null.
              retryAfterMs:
                err.internalRetryAfterMs !== undefined
                  ? err.internalRetryAfterMs
                  : (err.retryAfterMs ?? null),
              targetModel: currentModel,
            })
          )
        );
      }

      const captured = providerRequestCapture.latest?.() ?? null;
      finalBody = captured?.body ?? finalBody ?? translatedBody;
      const billingModel = resolveFamilyFallbackBillingModel(
        model,
        modelAfterFamilyFallback(model, currentModel, effectiveModel, finalBody)
      );
      if (captured) {
        reqLogger.logTargetRequest(captured.url, captured.headers, captured.body);
      }
      reqLogger.logError(new Error(err.error || "Provider request failed"), finalBody);
      const isNetworkThrow = Boolean(err.originalError) && errUpstreamBody == null;
      // #3229: Antigravity terminal failures are diagnosed from the bounded projection, never
      // from the upstream payload — see isAntigravityProvider in antigravityUpstreamError.ts.
      const isAgyProvider = isAntigravityProvider(provider);
      const agyDiagnostic = toAntigravityDiagnosticPayload(legResult.upstreamDiagnostic);
      const persistedProviderErrorBody = isAgyProvider
        ? agyDiagnostic
        : isNetworkThrow
          ? undefined
          : errUpstreamBody;
      if (isAgyProvider) {
        reqLogger.logProviderDiagnostic(agyDiagnostic);
      } else if (err.response && !isNetworkThrow) {
        reqLogger.logProviderResponse(
          err.status,
          err.response.statusText || "Error",
          err.response.headers,
          persistedProviderErrorBody
        );
      }
      appendRequestLog({
        model: billingModel,
        provider,
        connectionId,
        status: `FAILED ${err.status}`,
      }).catch(() => {});
      await captureQuotaFailureForCallLog(provider, err.status, errUpstreamBody);
      const providerLogBody = finalBody || translatedBody;
      persistAttemptLogs({
        servedModel: billingModel,
        upstreamHttpSelection,
        status: err.status,
        buyerCostMicro: legResult.buyerCostMicro,
        error: err.error || "Provider request failed",
        providerRequest: providerLogBody,
        providerRequestCaptured: providerLogBody != null && providerLogBody === captured?.body,
        providerResponse: persistedProviderErrorBody,
        // On a client abort the client already disconnected before we got here, so this
        // body is what we WOULD have sent, not what was delivered. The dashboard reads
        // `clientResponse` as "what the client received", so logging it misleads —
        // `error` above already records the reason. The pre-#12867 path omitted it here;
        // the leg-based path must keep doing so.
        clientResponse: isLocalStreamLifecycleError(err.originalError)
          ? undefined
          : buildErrorBody(err.status, err.error || "Provider request failed"),
        cacheSource: "upstream",
      });
      // The execution pipeline can return an HTTP error before the leg extracts usage.
      const failureUsage = isRegisteredFeatureFlagEnabled(
        "NONSTREAM_UPSTREAM_FAILURE_BILLED_USAGE_ENABLED"
      )
        ? (legResult.usage ?? extractUsageFromResponse(errUpstreamBody, provider))
        : null;
      persistFailureUsage(
        err.status,
        err.errorCode || `upstream_${err.status}`,
        failureUsage ? toFailureUsageAggregate(failureUsage) : undefined,
        billingModel
      );
      const billedUsage =
        billingModel !== model && failureUsage ? normalizeUsage(failureUsage) : null;
      const failureCost = billedUsage
        ? await calculateCostDetailed(provider, billingModel, billedUsage, {
            serviceTier: effectiveServiceTier,
          })
        : null;
      if (billedUsage) {
        recordNonStreamingKeyUsage(billedUsage, {
          apiKeyInfo,
          provider,
          model: billingModel,
          startTime,
        });
        const estimatedCost = failureCost?.costUsd ?? 0;
        recordChatCallCost(
          apiKeyInfo,
          meteredBudgetCost(provider, estimatedCost),
          buildCostCtx(provider, billingModel, billedUsage, effectiveServiceTier, traceId),
          false,
          isUnpricedMeteredCost(provider, failureCost)
        );
        void scheduleQuotaShareConsumption({
          apiKeyId: apiKeyInfo?.id,
          connectionId: getCurrentConnectionId(),
          provider,
          model: billingModel,
          usage: billedUsage,
          estimatedCost,
          log,
        });
      }
      emitFamilyFallbackFailureEvent(model, {
        requestId: traceId || pendingRequestId || "unknown",
        provider,
        model: billingModel,
        strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
        ...routingLabels,
        latencyMs: Date.now() - startTime,
        inputTokens: billedUsage?.prompt_tokens,
        outputTokens: billedUsage?.completion_tokens,
        ...routingUsageDetails(billedUsage),
        cost: failureCost?.costUsd,
        status: err.status,
        connectionId: getCurrentConnectionId(),
        apiKeyId: apiKeyInfo?.id,
        client: agentContext?.client,
      });
      releasePendingRow();
      return {
        response: err,
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }

    pipelineRecovered = true;
    const expectedConn = managedLease
      ? String(getCurrentConnectionId() || connectionId || "") || undefined
      : undefined;
    // The identity is the tool loop's execution fence key, and deriveToolRequestIdentity
    // canonicalizes the body — which by design rejects Dates, Maps and class instances.
    // It was computed eagerly, so a body carrying any of those threw on EVERY
    // non-streaming request even with SERVER_OWNED_TOOL_LOOP_ENABLED off (the default).
    // Derive it only when the loop can run, and fail closed rather than crash: no
    // identity means no fence, and without a fence the loop must not run.
    let toolLoopEnabled = isServerOwnedToolLoopEnabled();
    let postInjectionRequestIdentity = "";
    if (toolLoopEnabled) {
      try {
        postInjectionRequestIdentity = derivePostInjectionRequestIdentity({
          apiKeyId: memoryOwnerId || "local",
          headers: clientRawRequest?.headers ?? null,
          skillRequestId,
          postInjectionBody: (body || {}) as Record<string, unknown>,
        });
      } catch (identityError) {
        log?.warn?.(
          "SERVER_OWNED_TOOL_LOOP",
          `request body is not canonicalizable, skipping the loop: ${
            identityError instanceof Error ? identityError.message : "unknown"
          }`
        );
        toolLoopEnabled = false;
      }
    }
    const loopApply = await applyServerOwnedToolLoopIfNeeded({
      enabled: toolLoopEnabled,
      stream,
      isResponsesEndpoint,
      sourceFormat,
      initialLeg: legResult,
      sourceBody: (body || {}) as Record<string, unknown>,
      skillsModelId: getSkillsModelIdForFormat(sourceFormat),
      executionContext: {
        apiKeyId: memoryOwnerId || "local",
        requestApiKeyId: apiKeyInfo?.id ?? null,
        sessionId: pipelineSessionId,
        requestId: skillRequestId,
        requestIdentity: postInjectionRequestIdentity,
        builtinToolNames: injectionResult.builtinToolNames,
        injectedCustomSkillNames: injectionResult.injectedCustomSkillNames,
        customSkillExecutionEnabled:
          Boolean(memoryOwnerId) && memorySettings?.skillsEnabled === true,
        executionFenceEnabled: true,
        provider,
        model: effectiveModel,
      },
      abortSignal: clientRawRequest?.signal,
      expectedConnectionId: expectedConn,
      followUpLeg: async (nextSourceBody) => {
        translatedBody = translateRequest(
          sourceFormat,
          targetFormat,
          model,
          { ...nextSourceBody },
          false,
          credentials,
          provider,
          reqLogger,
          {
            normalizeToolCallId: getModelNormalizeToolCallId(
              provider || "",
              model || "",
              sourceFormat
            ),
            preserveDeveloperRole: getModelPreserveOpenAIDeveloperRole(
              provider || "",
              model || "",
              sourceFormat
            ),
            preserveCacheControl,
            signatureNamespace: connectionId,
            copilotClient: copilotCompatibleReasoning,
            reasoningCacheScope,
            antigravitySessionKey,
            onReasoningReplayHistory: (messages) => {
              reasoningReplayHistory = messages;
            },
          }
        );
        const followUpFinalized = finalizeServerOwnedFollowUpRequest({
          translatedBody: translatedBody as Record<string, unknown>,
          provider,
          targetFormat,
        });
        translatedBody = followUpFinalized.translatedBody;
        syncExecuteTranslatedBody(translatedBody);
        return runNonStreamingProviderLeg(
          followUpLegInput(
            {
              executeProviderRequest: (modelToCall, allowDedup, policy, rejection) =>
                executeProviderRequest(modelToCall, allowDedup, policy, rejection),
              runProviderExecution: runNonStreamingPipeline,
              setRequestWireState: ({ translatedBody: nextBody, effectiveModel: nextModel }) => {
                translatedBody = nextBody as typeof translatedBody;
                syncExecuteTranslatedBody(translatedBody);
                currentModel = nextModel;
                triedModels.add(nextModel);
              },
              sourceFormat,
              targetFormat,
              clientResponseFormat,
              provider,
              retryAfterHeaderMaxMs,
              model: effectiveModel,
              connectionId: String(getCurrentConnectionId() || connectionId || ""),
              getCurrentConnectionId: () => getCurrentConnectionId() || undefined,
              effectiveModel: currentModel,
              translatedBody: translatedBody as Record<string, unknown>,
              toolNameMap: followUpFinalized.toolNameMap,
              customToolNames,
              toolSearchToolNames,
              requestToolIdentityMap: followUpFinalized.requestToolIdentityMap,
              reasoningCacheScope,
              reasoningCacheModel: model,
              reasoningReplayHistory,
              videoTranscriptSensitive: videoBridgeObserved,
              clientHeaders: clientRawRequest?.headers ?? null,
              isClaudeCodeCompatible,
              log,
            },
            nextSourceBody,
            expectedConn
          )
        );
      },
      logReceipt: (receipt) => reqLogger.logToolLoopReceipt(receipt),
    });
    if (loopApply.kind === "error") {
      return {
        response: await finalizeToolLoopError({
          loop: loopApply.loop,
          upstreamHttpSelection: loopApply.loop.upstreamHttpSelection ?? null,
          model,
          provider,
          connectionId: pendingConnId,
          providerRequest: loopApply.loop.finalProviderRequest || finalBody || translatedBody,
          servedModel: resolveFamilyFallbackBillingModel(
            model,
            modelAfterFamilyFallback(model, currentModel, effectiveModel, finalBody)
          ),
          persistFailureUsage,
          persistAttemptLogs,
          trackPendingRequest: releasePendingRow,
          pendingRequestId: pendingScope.owner ?? pendingRequestId,
        }),
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }
    // `legResult` is declared as the full NonStreamingProviderLegResult union. The
    // `kind === "error"` guard above narrows it to the ok variant, but the conditional
    // reassignment below widens it back to the declared type, so every field read past
    // this point lost the narrowing — 13 TS2339 diagnostics under
    // tsconfig.typecheck-api.json, which pulls chatCore.ts in through the route while
    // tsconfig.typecheck-core.json does not. Pin the ok variant in its own binding:
    // `loopApply.leg` is already `NonStreamingProviderLegResult & { kind: "ok" }`,
    // so no cast is involved.
    let okLeg: NonStreamingProviderLegResult & { kind: "ok" } = legResult;
    if (loopApply.kind === "ok") {
      toolLoopRan = true;
      toolLoopUsage = loopApply.usage;
      okLeg = loopApply.leg;
    }

    upstreamHttpSelection = okLeg.upstreamHttpSelection ?? null;
    if (okLeg.upstreamResponse) {
      providerResponse = okLeg.upstreamResponse;
      providerHeaders = normalizeHeaders(okLeg.upstreamResponse.headers);
    } else {
      providerResponse = new Response(null, {
        status: 200,
        headers: okLeg.headers,
      });
      providerHeaders = normalizeHeaders(okLeg.headers);
    }
    finalBody = providerRequestCapture.body(okLeg.providerRequest || translatedBody);
    // Built inside executeProviderRequest on the pre-#12867 path. The leg now owns the
    // first non-streaming send, so that assignment never runs here and the meta stayed
    // null — `_omniroute.claudePromptCache` silently vanished from every call log on
    // this path. Same inputs, same helper, at the point where they are available.
    claudePromptCacheLogMeta = buildClaudePromptCacheLogMeta(
      targetFormat,
      finalBody,
      providerHeaders,
      clientRawRequest?.headers
    );
    const capturedOk = providerRequestCapture.latest?.();
    reqLogger.logTargetRequest(
      okLeg.requestUrl || capturedOk?.url || "",
      okLeg.requestHeaders || capturedOk?.headers || {},
      capturedOk?.body ?? finalBody
    );
    const responseBody = okLeg.providerBody;
    const responsePayloadFormat = okLeg.responsePayloadFormat;
    const looksLikeSSE = okLeg.looksLikeSSE;
    let translatedResponse = okLeg.response;
    const memoryExtractionResponse = okLeg.responseForMemoryExtraction;
    reqLogger.logProviderResponse(
      200,
      "OK",
      providerResponse.headers,
      looksLikeSSE ? { _streamed: true, _format: "sse-json", summary: responseBody } : responseBody
    );
    effectiveServiceTier = resolveReportedServiceTier(responseBody) ?? effectiveServiceTier;
    const accountRefusedReplyAsFailure = isRegisteredFeatureFlagEnabled(
      "NONSTREAM_REFUSED_REPLY_FAILURE_ACCOUNTING_ENABLED"
    );
    if (!accountRefusedReplyAsFailure && onRequestSuccess) {
      await runWithCodexResponseFence(providerResponse, () => onRequestSuccess(), true);
    }
    const successConnectionId = getCurrentConnectionId();
    const responseModel = modelAfterFamilyFallback(model, currentModel, effectiveModel, finalBody);
    const billingModel = resolveFamilyFallbackBillingModel(model, responseModel);
    const extraUsageSync = maybeSyncClaudeExtraUsageState({
      provider,
      connectionId: successConnectionId,
      providerSpecificData: credentials?.providerSpecificData,
      log,
    });
    if (
      provider === "claude" &&
      isRegisteredFeatureFlagEnabled("CLAUDE_NONSTREAM_EXTRA_USAGE_BACKGROUND_SYNC_ENABLED")
    ) {
      void extraUsageSync;
    } else {
      await extraUsageSync;
    }
    // Bill the provider leg's own usage: it was extracted from the body BEFORE
    // translateNonStreamingClientResponse mutated it (applyClientUsageBuffer adds
    // the #8331 client context buffer and can replace usage with an estimate).
    // Re-extracting here would bill the buffer/estimate as real provider usage.
    // `billingUsage` (not the token-only `usage` summary) keeps the provider-reported
    // cost/credit fields. After a server-owned tool loop the initial leg's value is
    // stale, so only the loop's cumulative usage or a re-extraction applies there.
    const legBillingUsage = toolLoopRan ? null : okLeg.billingUsage;
    let usage =
      toolLoopUsage ?? legBillingUsage ?? extractUsageFromResponse(responseBody, provider);
    recordFinalInputCalibration(
      body,
      provider,
      effectiveModel,
      calibrationEstimatedInputTokens,
      usage,
      toolLoopUsage != null
    );
    const cacheUsageLogMeta = buildCacheUsageLogMeta(
      usage,
      isScopedGeminiCacheTarget
        ? {
            mode: geminiPromptCacheMode,
            compressionTokens: tokensCompressed || undefined,
          }
        : undefined
    );
    if (usage && typeof usage === "object") {
      attachCompressionUsageReceiptAfterAnalytics(usage as Record<string, unknown>, "provider");
      if (provider === "gemini") {
        const promptTokens =
          typeof (usage as Record<string, unknown>).prompt_tokens === "number"
            ? ((usage as Record<string, unknown>).prompt_tokens as number)
            : 0;
        if (promptTokens > 0) incrementTokenUsage(billingModel, promptTokens);
      }
    }
    // A 2xx with no usable usage gets an estimate on the client body
    // (applyClientUsageBuffer). Bill and log that same estimate, as the stream path does,
    // so usage_history, per-key limits and the call log agree with what the client saw.
    if (isEmptyUsage(usage) && isEstimatedUsage(translatedResponse?.usage)) {
      usage = translatedResponse.usage;
    }
    recordContextEditingTelemetryHook({
      contextEditingEnabled,
      provider,
      responseBody,
      skillRequestId,
      log,
    });
    const recordSuccessUsage = () => {
      appendRequestLog({
        model: billingModel,
        provider,
        connectionId: successConnectionId,
        tokens: usage,
        status: "200 OK",
      }).catch(() => {});
      recordNonStreamingUsageStats(usage, {
        traceEnabled,
        provider,
        connectionId: successConnectionId,
        model: billingModel,
        startTime,
        apiKeyInfo,
        effectiveServiceTier,
        isCombo,
        comboStrategy,
        endpoint: endpointPath,
        cpaAuthIndex: readCpaAuthIndex(providerResponse),
        agentContext,
        sessionTurn: resolveSessionTurn({
          clientRawRequest,
          body,
          responses: [okLeg.response],
          agentContext,
          apiKeyInfo,
          noLog: contentNoLog,
        }),
      });
    };
    if (!accountRefusedReplyAsFailure) recordSuccessUsage();

    const customSkillExecutionEnabled =
      Boolean(memoryOwnerId) && memorySettings?.skillsEnabled === true;
    const builtinToolNames = [
      webSearchFallbackPlan.toolName,
      webFetchFallbackPlan.toolName,
      ...(memoryOwnerId && memorySettings?.enabled ? MEMORY_BUILTIN_TOOL_NAMES : []),
    ].filter((name): name is string => Boolean(name));
    // Whether OmniRoute actually ran a server-side tool on this reply (not merely could have):
    // handleToolCallExecution returns the reply object untouched when no call was its own.
    let serverToolsExecuted = false;
    if (!toolLoopRan && (customSkillExecutionEnabled || builtinToolNames.length > 0)) {
      const skillSessionId = pipelineSessionId;
      const replyBeforeServerTools = translatedResponse;

      translatedResponse = await handleToolCallExecution(
        translatedResponse,
        getSkillsModelIdForFormat(sourceFormat),
        {
          apiKeyId: memoryOwnerId || "local",
          requestApiKeyId: apiKeyInfo?.id ?? null,
          sessionId: skillSessionId,
          requestId: skillRequestId,
          builtinToolNames,
          customSkillExecutionEnabled,
          provider,
          model: effectiveModel,
        }
      );
      serverToolsExecuted = translatedResponse !== replyBeforeServerTools;
    }

    // Opt-in observe-mode tool-call guard (OMNIROUTE_TOOL_CALL_GUARD_OBSERVE): audit row only,
    // the reply is never changed. Rule ids and offsets, never argument text.
    if (isToolCallGuardEnabled()) {
      try {
        const findings = scanToolCalls(translatedResponse);
        if (findings.length > 0) {
          logAuditEvent({
            action: "tool_call_guard.observed",
            actor: apiKeyInfo?.name || "system",
            target: connectionId || provider || "chat",
            requestId: traceId,
            details: { mode: "observe", provider, model, findings },
          });
        }
      } catch {
        // observation only: a scan or audit failure never reaches the client
      }
    }

    const guardrailContext = buildPostCallGuardrailContext({
      apiKeyInfo,
      body,
      clientRawRequest,
      log,
      model,
      provider,
      responsePayloadFormat,
      clientResponseFormat,
    });
    const postCallGuardrails = await guardrailRegistry.runPostCallHooks(
      translatedResponse,
      guardrailContext
    );
    translatedResponse = postCallGuardrails.response;

    const responseUsage = isJsonRecord(usage)
      ? usage
      : isJsonRecord(translatedResponse.usage)
        ? translatedResponse.usage
        : null;
    const costUsage = normalizeUsage(responseUsage);
    const costResult = costUsage
      ? await calculateCostDetailed(provider, billingModel, costUsage, {
          serviceTier: effectiveServiceTier,
        })
      : null;
    const estimatedCost = costResult?.costUsd ?? 0;
    // A metered model with no price must not pass the dollar budget as $0.
    const unpricedBudgetCost = isUnpricedMeteredCost(provider, costResult);
    const chatCostCtx = buildCostCtx(provider, billingModel, usage, effectiveServiceTier, traceId);
    const recordRefusedReplyUsage = (status: number, errorCode: string) => {
      persistFailureUsage(status, errorCode, toFailureUsageAggregate(usage), billingModel);
      recordNonStreamingKeyUsage(usage, { apiKeyInfo, provider, model: billingModel, startTime });
    };
    const quotaShareConsumption = {
      apiKeyId: apiKeyInfo?.id,
      connectionId: credentials?.connectionId,
      provider,
      model: billingModel,
      usage,
      estimatedCost,
      log,
    };

    if (postCallGuardrails.blocked) {
      const guardrailMessage = postCallGuardrails.message || "Response blocked by guardrail";
      persistAttemptLogs({
        servedModel: billingModel,
        upstreamHttpSelection,
        status: HTTP_STATUS.BAD_REQUEST,
        tokens: usage,
        buyerCostMicro: okLeg.buyerCostMicro,
        responseBody,
        providerRequest: finalBody || translatedBody,
        providerResponse: looksLikeSSE
          ? {
              _streamed: true,
              _format: "sse-json",
              summary: responseBody,
            }
          : responseBody,
        clientResponse: buildErrorBody(HTTP_STATUS.BAD_REQUEST, guardrailMessage),
        claudeCacheMeta: claudePromptCacheLogMeta,
        claudeCacheUsageMeta: cacheUsageLogMeta,
        geminiPromptCache: cacheUsageLogMeta?.geminiPromptCache,
        cacheSource: "upstream",
      });
      if (accountRefusedReplyAsFailure) {
        recordRefusedReplyUsage(HTTP_STATUS.BAD_REQUEST, "guardrail_blocked");
      }
      recordChatCallCost(
        apiKeyInfo,
        meteredBudgetCost(provider, estimatedCost),
        chatCostCtx,
        false,
        unpricedBudgetCost
      );
      if (billingModel !== model) {
        void scheduleQuotaShareConsumption(quotaShareConsumption);
        emitFamilyFallbackFailureEvent(model, {
          requestId: traceId || pendingRequestId || "unknown",
          provider,
          model: billingModel,
          strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
          ...routingLabels,
          latencyMs: Date.now() - startTime,
          inputTokens: costUsage?.prompt_tokens,
          outputTokens: costUsage?.completion_tokens,
          ...routingUsageDetails(costUsage),
          cost: costResult?.costUsd,
          outcome: "guardrail_blocked",
          status: HTTP_STATUS.BAD_REQUEST,
          connectionId: successConnectionId,
          apiKeyId: apiKeyInfo?.id,
          client: agentContext?.client,
        });
      }
      log?.warn?.(
        "GUARDRAIL",
        `Response blocked by ${postCallGuardrails.guardrail || "guardrail"}: ${guardrailMessage}`
      );
      finalizePendingScope(pendingScope, {
        providerResponse: responseBody,
        clientResponse: translatedResponse,
      });
      return {
        response: createErrorResult(HTTP_STATUS.BAD_REQUEST, guardrailMessage),
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }

    // Validate the *translated* response actually carries client-usable output.
    // isEmptyContentResponse (above) runs on the raw responseBody before translation;
    // this check runs after translation + sanitization + tool-call execution to catch
    // cases where a provider returns a structurally valid raw body that translates into
    // choices:[] or output:[] with no usable content (Responses API shape included).
    const malformedTranslatedReason =
      detectMalformedNonStream(
        translatedResponse,
        provider,
        hasTrustedEmptyTurn(providerResponse)
      ) ??
      // Opt-in (OMNIROUTE_REQUIRED_TOOL_GUARD): a forced tool call that never happened.
      requiredToolGuardReason(body, translatedResponse, toolLoopRan || serverToolsExecuted);
    if (malformedTranslatedReason) {
      const malformedDiagnostic = buildMalformedResponseDiagnostic(
        malformedTranslatedReason,
        responseBody,
        translatedResponse
      );
      const totalLatency = Date.now() - startTime;
      const rawBytes = (() => {
        try {
          return JSON.stringify(responseBody || {}).length;
        } catch {
          return -1;
        }
      })();
      reportMalformed200({
        mode: "nonstream",
        provider,
        model,
        connectionId,
        reason: malformedTranslatedReason,
        recvBytes: rawBytes,
        recvLines: -1,
        emitted: -1,
        events: {},
        ttftMs: totalLatency,
        elapsedMs: totalLatency,
      });
      appendRequestLog({
        model: billingModel,
        provider,
        connectionId,
        status: `FAILED ${HTTP_STATUS.BAD_GATEWAY}`,
      }).catch(() => {});
      const malformed = describeMalformedNonStream(translatedResponse, malformedTranslatedReason);
      const malformedMessage = `[${provider}/${model}] ${malformed.message}`;
      const malformedClientBody = buildErrorBody(
        HTTP_STATUS.BAD_GATEWAY,
        malformedMessage,
        undefined,
        { code: malformed.code, type: malformed.type }
      );
      const sanitizedMalformedResponse = sanitizeUpstreamDetails(responseBody);
      const sanitizedMalformedProviderResponse = looksLikeSSE
        ? { _streamed: true, _format: "sse-json", summary: sanitizedMalformedResponse }
        : sanitizedMalformedResponse;
      persistAttemptLogs({
        status: HTTP_STATUS.BAD_GATEWAY,
        error: malformedDiagnostic,
        servedModel: billingModel,
        upstreamHttpSelection,
        tokens: usage,
        buyerCostMicro: okLeg.buyerCostMicro,
        responseBody: sanitizedMalformedResponse,
        providerRequest: finalBody || translatedBody,
        providerResponse: sanitizedMalformedProviderResponse,
        clientResponse: malformedClientBody,
        claudeCacheMeta: claudePromptCacheLogMeta,
        claudeCacheUsageMeta: cacheUsageLogMeta,
        geminiPromptCache: cacheUsageLogMeta?.geminiPromptCache,
        cacheSource: "upstream",
      });
      if (accountRefusedReplyAsFailure) {
        recordRefusedReplyUsage(HTTP_STATUS.BAD_GATEWAY, "malformed_translated_response");
      } else {
        persistFailureUsage(
          HTTP_STATUS.BAD_GATEWAY,
          "malformed_translated_response",
          undefined,
          billingModel
        );
      }
      if (billingModel !== model) {
        recordChatCallCost(
          apiKeyInfo,
          meteredBudgetCost(provider, estimatedCost),
          chatCostCtx,
          false,
          unpricedBudgetCost
        );
        void scheduleQuotaShareConsumption(quotaShareConsumption);
      }
      releasePendingRow();
      // Routing event (feedback foundation) — record the malformed outcome so
      // the quality tracker de-prioritizes this model over time.
      void emitRoutingEvent(
        createRoutingEvent({
          requestId: traceId || pendingRequestId || "unknown",
          provider: provider || "unknown",
          model: billingModel || "unknown",
          strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
          ...routingLabels,
          latencyMs: Date.now() - startTime,
          ttftMs: null,
          inputTokens: billingModel !== model ? costUsage?.prompt_tokens : null,
          outputTokens: billingModel !== model ? costUsage?.completion_tokens : null,
          ...routingUsageDetails(billingModel !== model ? costUsage : null),
          cost: billingModel !== model ? costResult?.costUsd : null,
          retries: 0,
          fallbackUsed: false, // combo-level fallback tracked by decisionTrace
          outcome: "malformed",
          status: HTTP_STATUS.BAD_GATEWAY,
          finishReason: routingFinishReason(translatedResponse),
          connectionId: credentials?.connectionId ?? null,
          apiKeyId: apiKeyInfo?.id ?? null,
          client: agentContext?.client,
        })
      );
      return {
        response: createErrorResult(
          HTTP_STATUS.BAD_GATEWAY,
          malformedMessage,
          null,
          malformed.code,
          malformed.type
        ),
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }

    if (accountRefusedReplyAsFailure) {
      if (onRequestSuccess) {
        await runWithCodexResponseFence(providerResponse, () => onRequestSuccess(), true);
      }
      recordSuccessUsage();
    }

    // Durable Memory only learns from a reply the client receives: a guardrail-blocked (400) or
    // malformed (502) reply returned above never reaches this point.
    // #12150 P1b surface 3 (fix round 1): a video-bridge-observed request's
    // request- AND response-derived text both carry the full transcript (the
    // flattened description on the request side, the model's own reply on
    // the response side) — neither may populate durable Memory. See
    // runMemoryExtractionGate for the shared gate + extraction wiring, unit
    // tested directly in tests/unit/video-bridge-memory-suppression.test.ts.
    runMemoryExtractionGate({
      memoryOwnerId,
      memorySettings,
      videoBridgeObserved,
      piiTokensMinted,
      pipelineSessionId,
      requestBody: body as Record<string, unknown>,
      responseBody: memoryExtractionResponse as Record<string, unknown> | null,
      extractFacts,
      log,
    });

    // ── Phase 9.1: Cache store (non-streaming, temp=0) ──
    storeSemanticCacheResponse({
      // A schema moved into the prompt: the cache keeps no header to say so.
      enabled:
        semanticCacheEnabled &&
        !getDroppedRequestFields(providerResponse).includes(MOVED_SCHEMA_FIELD),
      body: bodyForCacheWrite,
      headers: clientRawRequest?.headers,
      translatedResponse,
      model,
      // The dual-layer manager scopes entries per provider (cacheByProvider);
      // lookup passes the resolved provider, so the write must too (#14159).
      provider,
      apiKeyId: apiKeyInfo?.id ?? undefined,
      usage,
      originalCostUsd: estimatedCost,
      log,
      videoTranscriptSensitive: videoBridgeObserved,
      piiTokensMinted,
    });

    // ── Phase 9.2: Save for idempotency ──
    // Reuse the key resolved by checkIdempotencyCache() above (single derivation per
    // request). (#3821-review LEDGER-6) A replay of a reversible-vault response would hand
    // back tokens that no later request can resolve, so none is stored.
    if (!piiTokensMinted) await saveIdempotency(idempotencyKey, translatedResponse, 200);
    reqLogger.logConvertedResponse(translatedResponse);
    persistAttemptLogs({
      servedModel: billingModel,
      upstreamHttpSelection,
      status: 200,
      tokens: usage,
      buyerCostMicro: okLeg.buyerCostMicro,
      responseBody,
      providerRequest: finalBody || translatedBody,
      providerResponse: looksLikeSSE
        ? {
            _streamed: true,
            _format: "sse-json",
            summary: responseBody,
          }
        : responseBody,
      clientResponse: translatedResponse,
      claudeCacheMeta: claudePromptCacheLogMeta,
      claudeCacheUsageMeta: cacheUsageLogMeta,
      geminiPromptCache: cacheUsageLogMeta?.geminiPromptCache,
      cacheSource: "upstream",
    });
    recordChatCallCost(
      apiKeyInfo,
      meteredBudgetCost(provider, estimatedCost),
      chatCostCtx,
      true,
      unpricedBudgetCost
    );

    // === Quota Share POST-hook (B/F7) — fire-and-forget, fail-open ===
    await scheduleQuotaShareConsumption(quotaShareConsumption);
    // === /Quota Share POST-hook ===

    // ── Gamification event (fire-and-forget) ──
    await emitRequestGamificationEvent({ apiKeyId: apiKeyInfo?.id, model, provider });

    finalizePendingScope(pendingScope, {
      providerResponse: responseBody,
      clientResponse: translatedResponse,
    });
    const responseHeaders = buildNonStreamingResponseHeaders({
      provider,
      model: responseModel,
      contextWindow: getSourcedTokenLimit(provider, currentModel),
      startTime,
      responseUsage,
      estimatedCost,
      requestId: skillRequestId,
      compressionResponseMeta,
      effectiveEffortMeta,
      droppedFields: formatDroppedRequestFields(getDroppedRequestFields(providerResponse)),
      comboStrategy,
      fallbackAttempts,
      sourceFormat,
      providerHeaders,
      apiKeyInfo,
      resolvedContextWindow: contextWindowForServedModel(
        contextLimit,
        currentModel,
        effectiveModel
      ),
    });
    // #6426: align response body `model` with the `X-OmniRoute-Model` header
    // (both must be the resolved backend model). Some upstreams (notably legacy
    // /v1/completions text-completion path) return a body `model` field that
    // differs from the resolved backend id we advertised in the header, leaving
    // strict clients unable to reconcile the two. Rewrite body.model to `model`
    // FIRST, then let #1311 echo override it when the opt-in setting is on.
    if (responseModel) echoModelInObject(translatedResponse, responseModel);
    // #1311: echo the requested alias/combo name in the non-streaming response model.
    if (echoModel) echoModelInObject(translatedResponse, echoModel);

    // ── Plugin onResponse hook (fire-and-forget) ──
    // #8395: the streaming branch below already calls this; the non-streaming
    // (stream:false) branch returned without it, so onResponse never fired for
    // non-streaming requests at all.
    await runPluginOnResponseHook({
      requestId: traceId,
      body,
      model,
      provider,
      apiKeyInfo,
      headers: clientRawRequest?.headers,
      response: { status: 200, data: translatedResponse },
    });

    // Routing event (feedback foundation) — fire-and-forget, cheap.
    void emitRoutingEvent(
      createRoutingEvent({
        requestId: traceId || pendingRequestId || "unknown",
        provider: provider || "unknown",
        model: billingModel || "unknown",
        strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
        ...routingLabels,
        latencyMs: Date.now() - startTime,
        ttftMs: null,
        inputTokens:
          usage && typeof usage === "object"
            ? (() => {
                const promptTokens = (usage as Record<string, unknown>).prompt_tokens;
                return typeof promptTokens === "number" && Number.isFinite(promptTokens)
                  ? promptTokens
                  : null;
              })()
            : null,
        outputTokens:
          usage && typeof usage === "object"
            ? (() => {
                const completionTokens = (usage as Record<string, unknown>).completion_tokens;
                return typeof completionTokens === "number" && Number.isFinite(completionTokens)
                  ? completionTokens
                  : null;
              })()
            : null,
        ...routingUsageDetails(usage),
        cost: Number.isFinite(estimatedCost) ? estimatedCost : null,
        retries: 0,
        fallbackUsed: false, // combo-level fallback tracked by decisionTrace
        outcome: "success",
        status: 200,
        finishReason: routingFinishReason(translatedResponse),
        connectionId: credentials?.connectionId ?? null,
        apiKeyId: apiKeyInfo?.id ?? null,
        client: agentContext?.client,
      })
    );

    return {
      response: {
        success: true,
        response: inheritCodexResponseFence(
          providerResponse,
          inheritEmptyTurnPolicy(
            providerResponse,
            maybeWrapForcedNonStreamingResponsesJson({
              clientRequestedResponsesStream,
              body: translatedResponse,
              headers: responseHeaders,
              toolSchemas: extractToolSchemaMap(body),
            })
          )
        ),
      },
      carry: {
        translatedBody,
        currentModel,
        finalBody,
        providerResponse,
        providerHeaders,
        effectiveServiceTier,
        claudePromptCacheLogMeta,
        reasoningReplayHistory,
        pipelineRecovered,
      },
    };
  } catch (error) {
    releasePendingRow();
    const errorMetadata = getSafeErrorMetadata(error);
    const managedLeaseFenceCode = getManagedLeaseFenceErrorCode(errorMetadata.code);
    if (managedLeaseFenceCode)
      return {
        response: managedLeaseFenceErrorResult(managedLeaseFenceCode),
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    // The provider answered, but its tool-call arguments cannot be translated
    // into an object. Surface a safe terminal error without treating the
    // connection or provider as unavailable.
    if (error instanceof MalformedToolCallArgumentsError) {
      log?.warn?.(
        "TOOL_ARGS",
        `${provider}/${model} returned malformed tool-call arguments (${MALFORMED_TOOL_CALL_ARGUMENTS_CODE})`
      );
      appendRequestLog({
        model,
        provider,
        connectionId,
        status: `FAILED ${MALFORMED_TOOL_CALL_ARGUMENTS_CODE}`,
      }).catch(() => {});
      const result = createErrorResult(
        HTTP_STATUS.BAD_GATEWAY,
        MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
        null,
        MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
        UPSTREAM_RESPONDED_ERROR_TYPE
      );
      persistAttemptLogs({
        status: HTTP_STATUS.BAD_GATEWAY,
        error: result.error,
        providerRequest: finalBody || translatedBody,
        clientResponse: buildErrorBody(
          HTTP_STATUS.BAD_GATEWAY,
          MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
          undefined,
          { code: MALFORMED_TOOL_CALL_ARGUMENTS_CODE, type: UPSTREAM_RESPONDED_ERROR_TYPE }
        ),
        claudeCacheMeta: claudePromptCacheLogMeta,
        cacheSource: "upstream",
      });
      persistFailureUsage(HTTP_STATUS.BAD_GATEWAY, MALFORMED_TOOL_CALL_ARGUMENTS_CODE);
      void emitRoutingEvent(
        createRoutingEvent({
          requestId: traceId || pendingRequestId || "unknown",
          provider: provider || "unknown",
          model: model || "unknown",
          strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
          ...routingLabels,
          latencyMs: Date.now() - startTime,
          ttftMs: null,
          inputTokens: null,
          outputTokens: null,
          cost: null,
          retries: 0,
          fallbackUsed: false,
          outcome: "malformed",
          status: HTTP_STATUS.BAD_GATEWAY,
          finishReason: null,
          connectionId: credentials?.connectionId ?? null,
          apiKeyId: apiKeyInfo?.id ?? null,
          client: agentContext?.client,
        })
      );
      return {
        response: result,
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }
    // isSemaphoreCapacityError already reads the code through getSafeErrorMetadata,
    // so a hostile rejection cannot escape this classification.
    if (isSemaphoreCapacityError(error)) {
      const semaphoreCode = errorMetadata.code as string;
      appendRequestLog({
        model,
        provider,
        connectionId,
        status: `FAILED ${semaphoreCode}`,
      }).catch(() => {});
      const failureMessage = sanitizeErrorMessage(errorMetadata.message) || "Semaphore timeout";
      persistAttemptLogs({
        upstreamHttpSelection: null,
        status: HTTP_STATUS.RATE_LIMITED,
        error: failureMessage,
        providerRequest: finalBody || translatedBody,
        clientResponse: buildErrorBody(HTTP_STATUS.RATE_LIMITED, failureMessage),
        claudeCacheMeta: claudePromptCacheLogMeta,
        cacheSource: "upstream",
      });
      persistFailureUsage(HTTP_STATUS.RATE_LIMITED, semaphoreCode);
      const result = createErrorResult(HTTP_STATUS.RATE_LIMITED, failureMessage);
      return {
        response: {
          ...result,
          errorType: "account_semaphore_capacity",
          errorCode: semaphoreCode,
        },
        carry: {
          translatedBody,
          currentModel,
          finalBody,
          providerResponse,
          providerHeaders,
          effectiveServiceTier,
          claudePromptCacheLogMeta,
          reasoningReplayHistory,
          pipelineRecovered,
        },
      };
    }
    throw error;
  }
}
