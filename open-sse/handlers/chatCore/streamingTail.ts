import { resolveStreamIdleTimeoutMs } from "../../utils/streamIdleTimeout.ts";
import {
  acceptModelAvailabilityResponse,
  inheritModelAvailabilityEvidence,
} from "../../services/modelAvailabilityEvidence.ts";
import { bindEndUserAttribution } from "../../utils/endUserAttributionContext.ts";
import {
  formatDroppedRequestFields,
  getDroppedRequestFields,
} from "../../utils/droppedRequestFields.ts";
import { MOVED_SCHEMA_FIELD } from "../../utils/jsonSchemaPrompt.ts";
import { readStreamBuyerCost } from "../../utils/buyerCostMicro.ts";
import { inheritEmptyTurnPolicy } from "../../utils/emptyTurnPolicy.ts";
import { getCodexClientSessionId } from "../../config/codexIdentity.ts";
import { getSourcedTokenLimit } from "../../services/contextManager.ts";
import { modelAfterFamilyFallback } from "../../services/modelFamilyFallbackPolicy.ts";
import {
  noteCodexTurnStateProvenance,
  readCodexTurnStateHeader,
} from "../../config/codexTurnState.ts";
import {
  STREAM_ACTIVE_TIMEOUT_OVERRIDE_MS,
  STREAM_DISCONNECT_GRACE_PERIOD_MS,
  STREAM_READINESS_MAX_TIMEOUT_MS,
  STREAM_READINESS_TIMEOUT_MS,
  STREAM_RECOVERY,
} from "../../config/constants.ts";
import { CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE } from "../../services/accountFallback/chatgptSubscriptionQuota.ts";
import { incrementTokenUsage } from "../../services/geminiRateLimitTracker.ts";
import { forgetClaudeThinkingForClientResponse } from "../../services/claudeThinkingStore.ts";
import { sessionScopeOf } from "../../services/reasoningCache.ts";
import { requestTtftMs, streamEmittedOutput } from "../../utils/streamTiming.ts";
import { notePhaseSelectedAttempt, phaseAttemptRefFromSelection } from "../../utils/phaseTiming.ts";
import { readStreamPartialUsage } from "../../utils/streamPartialUsage.ts";
import { clearPostOutputFailureStreak } from "../../services/accountFallback/postOutputFailureStreak.ts";
import { FORMATS } from "../../translator/formats.ts";
import { needsTranslation } from "../../translator/index.ts";
import { runEmptyTurnRetryLoop } from "./emptyTurnRetryLoop.ts";
import { requestFollowsToolCalls } from "../../utils/emptyTurnRetry.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import { buildErrorBody } from "../../utils/error.ts";
import { createSSEStream, createSSETransformStreamWithLogger } from "../../utils/stream.ts";
import * as streamFailure from "../../utils/streamFailureFinalization.ts";
import { isCustomJsonProviderData } from "../../utils/customJson.ts";
import { isNoSameConnectionReplayResponse } from "../../utils/noReplayResponse.ts";
import { ensureStreamReadiness } from "../../utils/streamReadiness.ts";
import { resolveStreamReadinessTimeout } from "../../utils/streamReadinessPolicy.ts";
import { maybeFallbackAfterReadiness } from "./streamReadinessFallback.ts";
import { captureStreamReasoningForReplay } from "./streamReasoningCapture.ts";
import { resolveStreamStateBody } from "./streamStateBody.ts";
import { isUnpricedMeteredCost, meteredBudgetCost } from "@/lib/usage/meteredBudgetPolicy";
import { resolveSuppressThinkClose } from "../../utils/thinkCloseMarker.ts";
import { hasActiveClaudeThinking } from "../../utils/thinkingBudget.ts";
import { buildCacheUsageLogMeta } from "./cacheUsageMeta.ts";
import { recordContextEditingTelemetryHook } from "./contextEditingTelemetry.ts";
import { readCpaAuthIndex } from "./failureUsage.ts";
import {
  emitFamilyFallbackFailureEvent,
  resolveFamilyFallbackBillingModel,
} from "./familyFallbackBilling.ts";
import { emitRequestGamificationEvent } from "./gamificationEvent.ts";
import { convertJsonBodyWithinCap } from "./jsonBodyToSse.ts";
import { runMemoryExtractionGate } from "./memoryExtraction.ts";
import { mergeResponseToolNameMap } from "./passthroughToolNames.ts";
import { runPluginOnResponseHook, runPluginOnStreamCompleteHook } from "./pluginOnResponse.ts";
import { wrapReadableStreamWithFinalize } from "./streamFinalize.ts";
import { bufferGeminiMessagesReplay } from "./geminiMessagesReplay.ts";
import { buildStreamLedgerDetails, recordStreamingCost } from "./streamingCost.ts";
import {
  assembleStreamingPipeline,
  isStreamMaskingActive,
  resolvePiiGate,
} from "./streamingPipeline.ts";
import { scheduleStreamingQuotaShareConsumption } from "./streamingQuotaShare.ts";
import { assembleStreamingResponseHeaders } from "./streamingResponseHeaders.ts";
import { storeStreamingSemanticCacheResponse } from "./streamingSemanticCacheStore.ts";
import { recordFinalInputCalibration } from "./contextEstimation.ts";
import { emitStreamingRoutingEvent } from "./streamingRoutingEvent.ts";
import { routingTraceContext } from "./routingTraceContext.ts";
import { recordStreamingUsageStats } from "./streamingUsageStats.ts";
import { resolveSessionTurn } from "./agentContext.ts";
import { maybeSyncClaudeExtraUsageState } from "./telemetryHelpers.ts";
import {
  getExecutorTimeoutMs,
  resolveConnectionStreamReadinessTimeoutMs,
  resolveConnectionTimeoutMs,
  resolveTargetStreamActiveTimeoutMs,
} from "./upstreamTimeouts.ts";
import { recordCost, recordUnpricedBudgetUsage } from "@/domain/costRules";
import { extractFacts } from "@/lib/memory/extraction";
import { calculateCost, calculateCostDetailed } from "@/lib/usage/costCalculator";
import { appendRequestLog, trackPendingRequest } from "@/lib/usageDb";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import {
  isClaudeEmptyStreamPreflightEnabled,
  shouldArmEmptyStreamContentProbe,
} from "../../services/streamRecovery.ts";
import { getProviderCredentials } from "@/sse/services/auth";
import {
  isCredentialTransformEnabled,
  resolveCredentialGate,
} from "@/lib/streamingCredentialTransform";
import {
  runWithCodexResponseFence,
  inheritCodexResponseFence,
} from "../../services/codexAccount/fences.ts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- deps bag mirrors the barrel closure
type Loose = any;

export type StreamingTailDeps = Record<string, Loose>;

/**
 * The request logger syncs captured stream chunks onto the pending entry only past a
 * byte threshold or on flush (#17282). Flush before the entry moves to completed
 * details, otherwise a short stream's capture never reaches them.
 */
function flushPendingStreamCapture(reqLogger: unknown): void {
  try {
    (reqLogger as { getPipelinePayloads?: () => unknown } | null)?.getPipelinePayloads?.();
  } catch {
    // Capture is best-effort; finalization must still release the pending attempt.
  }
}

export async function runStreamingTail(deps: StreamingTailDeps) {
  const {
    agentGoalPolicy,
    apiKeyInfo,
    attachCompressionUsageReceiptAfterAnalytics,
    body,
    bodyForCacheWrite,
    calibrationEstimatedInputTokens,
    claudePromptCacheLogMeta,
    clientRawRequest,
    clientResponseFormat,
    comboStrategy,
    compressionResponseMeta,
    effectiveEffortMeta,
    connectionId,
    contextEditingEnabled,
    copilotCompatibleReasoning,
    correlationId,
    createPiiTransform,
    credentials,
    currentModel,
    customToolNames,
    toolSearchToolNames,
    echoModel,
    effectiveModel,
    agentContext,
    contentNoLog,
    endpointPath,
    executeProviderRequest,
    executor,
    fallbackAttempts,
    geminiPromptCacheMode,
    getCurrentConnectionId,
    idempotencyKey,
    getReplayWindowMs,
    forcedConnectionId,
    isCombo,
    isDroidCLI,
    isScopedGeminiCacheTarget,
    isResponsesEndpoint,
    log,
    managedLease,
    memoryOwnerId,
    memorySettings,
    model,
    modelInfo,
    onRequestSuccess,
    onStreamFailure: unfencedStreamFailure,
    pendingConnId,
    pendingRequestId,
    pendingRequestOwner,
    persistAttemptLogs,
    persistFailureUsage,
    pipelineSessionId,
    provider,
    providerHeaders,
    providerRequestCapture,
    providerUrl,
    reasoningCacheScope,
    reasoningReplayHistory,
    releaseTurnExecution,
    reqLogger,
    routingLabels,
    requestToolIdentityMap,
    resolveReportedServiceTier,
    semanticCacheEnabled,
    skillRequestId,
    startTime,
    stream,
    streamController,
    streamUserAgent,
    targetFormat,
    thinkingMarkerHeader,
    tokensCompressed,
    toolNameMap,
    traceId,
    translatedBody,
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
        pendingRequestOwner ?? pendingRequestId
      ));
  const routingTrace = routingTraceContext(clientRawRequest?.headers, correlationId);
  let providerResponse, finalBody, effectiveServiceTier;
  providerResponse = deps.providerResponse;
  finalBody = deps.finalBody;
  effectiveServiceTier = deps.effectiveServiceTier;
  let onPipelineStreamError = null;
  // Set once the per-request masking gates resolve, before any stream bytes flow. Starts true so a
  // completion that somehow lands earlier is never cached unmasked.
  let streamMaskingActive = true;
  // Same rule for Memory: redaction on until the gate says otherwise.
  let streamCredentialsMasked = true;
  let onClientDisconnectFinalize = null;
  let turnExecutionHandedOffToStream = false;

  // Streaming response
  // #3089 — some "reasoning" openai-compatible upstreams ignore a stream:true
  // request and return a complete application/json chat-completion body instead
  // of an SSE stream. The readiness check below only recognizes SSE `data:`
  // frames, so that body produced a spurious STREAM_EARLY_EOF / HTTP 502 even
  // though it carried valid content/reasoning_content. Detect a JSON (non-SSE)
  // upstream body and synthesize an equivalent OpenAI SSE stream so the
  // streaming pipeline (and the client) get a valid stream.
  const jsonConversion = await convertJsonBodyWithinCap(providerResponse, { log, provider, model });
  providerResponse = inheritModelAvailabilityEvidence(
    providerResponse,
    inheritCodexResponseFence(providerResponse, jsonConversion.response)
  );
  // Retries and token refreshes change `credentials` in place, so every use
  // resolves the window again for the connection that is serving at that point.
  const readinessBody = finalBody || translatedBody;
  const resolveReadinessPolicy = () =>
    resolveStreamReadinessTimeout({
      baseTimeoutMs: STREAM_READINESS_TIMEOUT_MS,
      provider,
      model,
      body: readinessBody as Record<string, unknown> | null | undefined,
      sourceBody: body as Record<string, unknown> | null | undefined,
      maxTimeoutMs: agentGoalPolicy.detected
        ? Math.max(STREAM_READINESS_MAX_TIMEOUT_MS, agentGoalPolicy.readinessMaxTimeoutMs)
        : STREAM_READINESS_MAX_TIMEOUT_MS,
      cascadeTimeoutMs: getExecutorTimeoutMs(
        executor,
        provider,
        model,
        resolveConnectionTimeoutMs(credentials?.providerSpecificData)
      ),
      declaredTimeoutMs: resolveConnectionTimeoutMs(credentials?.providerSpecificData),
      overrideTimeoutMs: resolveConnectionStreamReadinessTimeoutMs(
        credentials?.providerSpecificData,
        provider,
        model
      ),
    });
  const streamReadinessPolicy = resolveReadinessPolicy();
  if (streamReadinessPolicy.timeoutMs !== streamReadinessPolicy.baseTimeoutMs) {
    log?.debug?.(
      "STREAM",
      `adaptive readiness timeout=${streamReadinessPolicy.timeoutMs}ms base=${streamReadinessPolicy.baseTimeoutMs}ms reason=${streamReadinessPolicy.reasons.join(",")}`
    );
  }

  let upstreamHttpSelection = deps.upstreamHttpSelection ?? null;
  let streamReadiness =
    jsonConversion.overCap ??
    (await ensureStreamReadiness(providerResponse, {
      timeoutMs: streamReadinessPolicy.timeoutMs,
      maxTimeoutMs: streamReadinessPolicy.maxTimeoutMs,
      provider,
      model,
      log,
      signal: streamController.signal,
      phaseAttempt: () => phaseAttemptRefFromSelection(upstreamHttpSelection),
      // The #16438 opt-in probes Claude/Codex/OpenRouter for usable output after the first
      // lifecycle event so an empty turn can be retried on a sibling connection.
      // Exclude TokenRouter until its endpoint is trusted for clean empty stops (#16072, #20092).
      // CLAUDE_EMPTY_STREAM_PREFLIGHT_ENABLED (opt-in) arms the same probe for Claude alone,
      // so an empty turn is a 502 before the first byte, not a 200 stream that fails afterwards.
      contentProbeMs:
        (provider === "claude" && isClaudeEmptyStreamPreflightEnabled()) ||
        shouldArmEmptyStreamContentProbe(provider)
          ? 1000
          : undefined,
      // #23854: a refusal behind response.created is still a 429 that another account can take.
      // The wait ends at the first event with output. The empty-turn retry below does not arm
      // it: it reads the refusal itself and moves on to the next account.
      planRefusalProbeMs: 1000,
    }));
  // A stall is an upstream issue, not an account fault — the executor loop
  // already ended at headers, so this bounded retry is the only recovery left.
  const fallback = await maybeFallbackAfterReadiness({
    upstreamHttpSelection,
    streamReadiness,
    clientAborted: streamController.signal.aborted,
    failedConnectionId: getCurrentConnectionId(),
    failedBody: providerResponse,
    currentModel,
    streamReadinessPolicy,
    resolveReadinessPolicy,
    provider,
    model,
    log,
    reqLogger,
    providerUrl,
    providerHeaders,
    finalBody,
    translatedBody,
    executeProviderRequest,
    providerRequestCapture,
  });
  streamReadiness = fallback.readiness;
  providerResponse = fallback.providerResponse;
  finalBody = fallback.finalBody;
  upstreamHttpSelection = fallback.upstreamHttpSelection ?? null;
  if (streamReadiness.ok === false) {
    const { response: failureResponse, reason } = streamReadiness;
    const { classificationReason, upstreamDiagnostic } = streamReadiness;
    const billingModel = resolveFamilyFallbackBillingModel(
      model,
      modelAfterFamilyFallback(model, currentModel, effectiveModel, finalBody)
    );
    if (pendingConnId) {
      releasePendingRow();
    } else {
      streamController.clearPendingRequest();
    }
    appendRequestLog({
      model: billingModel,
      provider,
      connectionId,
      status: `FAILED ${failureResponse.status}`,
    }).catch(() => {});
    persistAttemptLogs({
      servedModel: billingModel,
      upstreamHttpSelection,
      status: failureResponse.status,
      error: reason,
      providerRequest: finalBody || translatedBody,
      clientResponse: buildErrorBody(
        failureResponse.status,
        classificationReason,
        upstreamDiagnostic ? { error: { message: upstreamDiagnostic } } : undefined
      ),
      claudeCacheMeta: claudePromptCacheLogMeta,
      cacheSource: "upstream",
    });
    persistFailureUsage(failureResponse.status, streamReadiness.code, undefined, billingModel);
    emitFamilyFallbackFailureEvent(model, {
      requestId: traceId || pendingRequestId || "unknown",
      ...routingTrace,
      provider,
      model: billingModel,
      strategy: isCombo ? (comboStrategy ?? "combo") : "direct",
      ...routingLabels,
      latencyMs: Date.now() - startTime,
      status: failureResponse.status,
      connectionId: getCurrentConnectionId(),
      apiKeyId: apiKeyInfo?.id,
      client: agentContext?.client,
    });
    // Do NOT call onStreamFailure — a stream stall is an upstream issue,
    // not an account/quota failure. Marking the account unavailable here
    // would lock out legitimate accounts when the upstream hangs.
    return {
      result: {
        success: false,
        status: failureResponse.status,
        error: reason,
        classificationError: classificationReason,
        errorType: streamReadiness.type,
        errorCode: streamReadiness.code,
        response: failureResponse,
      },
      carry: { onPipelineStreamError, onClientDisconnectFinalize, turnExecutionHandedOffToStream },
    };
  }
  providerResponse = inheritModelAvailabilityEvidence(
    providerResponse,
    inheritCodexResponseFence(providerResponse, streamReadiness.response)
  );

  // Flush-empty retry (opt-in `FLUSH_EMPTY_RETRY_ENABLED`, default off): when the
  // upstream turn carries no usable content (reasoning-only 200, or a
  // zero-valuable-chunk turn that the empty-stream guard would turn into a 502),
  // issue bounded retries through the normal credential path BEFORE anything is
  // exposed to the client — in particular before `onRequestSuccess` below.
  // Empty turns are stochastic upstream misses, not account faults, so no
  // cooldown and no forced exclusion: the round-robin picker may rotate
  // fingerprint slots opportunistically, a single slot simply replays the same
  // account. Budget: `STREAM_RECOVERY.EMPTY_TURN_RETRY_MAX` retries, then fall
  // back to the current behavior. Flag off = byte-for-byte unchanged. Bounded
  // reader (abandon past the cap, never a full `text()` read); the original
  // reconstructed response is piped, only the bounded copy is classified.
  // #17461: armed for EVERY path, not only translated ones. The condition this
  // loop recovers from is detected by the empty-stream guard on every path
  // (`rejectEmptyChoicesStream` lives in the shared SSE transform), so a direct
  // openai→openai turn — the shape most degenerate turns arrive in — was
  // exactly the case the loop never saw. The judge stays conservative: a turn
  // it cannot summarize passes through unchanged.
  // Known TTFT cost when armed: a small valid turn under the cap is fully
  // buffered before the first client byte (flag off by default, so the
  // streaming path is untouched unless opted in).
  if (stream && providerResponse.ok && providerResponse.body) {
    let flushEmptyRetryArmed = false;
    let otherAccountsOnly = false;
    try {
      // #20092: post-tool continuations arm the retry by default — an empty
      // continuation silently breaks an agentic loop, and the probe cost only
      // lands on turns that already carry submitted tool results.
      // A custom JSON business call may already have taken effect: an empty reply is final.
      // So is the reply of a provider that marked the call as not to be repeated.
      const operatorArmed = isRegisteredFeatureFlagEnabled("FLUSH_EMPTY_RETRY_ENABLED");
      flushEmptyRetryArmed =
        (operatorArmed || requestFollowsToolCalls(body)) &&
        !isCustomJsonProviderData(credentials?.providerSpecificData) &&
        !isNoSameConnectionReplayResponse(deps.providerResponse);
      // A provider that bills per request is asked again on the same account only when the
      // operator set the flag. Another account may still serve the turn.
      otherAccountsOnly = !operatorArmed && getRegistryEntry(provider)?.billsPerRequest === true;
    } catch {
      flushEmptyRetryArmed = false;
    }
    if (flushEmptyRetryArmed) {
      const retried = await runEmptyTurnRetryLoop({
        automaticOpenAIResponses: deps.automaticOpenAIResponses,
        upstreamHttpSelection,
        providerResponse,
        credentials,
        provider,
        currentModel,
        model,
        targetFormat,
        clientResponseFormat,
        isAborted: () => clientRawRequest?.signal?.aborted === true,
        timeoutMs: streamReadinessPolicy.timeoutMs,
        maxTimeoutMs: streamReadinessPolicy.maxTimeoutMs,
        resolveTimeouts: resolveReadinessPolicy,
        maxRetries: STREAM_RECOVERY.EMPTY_TURN_RETRY_MAX,
        translatedBody,
        finalBody,
        providerUrl,
        providerHeaders,
        correlationId,
        traceId,
        log,
        getProviderCredentials,
        routing: { leased: Boolean(managedLease), forcedConnectionId, apiKey: apiKeyInfo },
        usedConnectionIds: deps.usedConnectionIds ?? null,
        otherAccountsOnly,
        executeProviderRequest,
        onAccountSpent: (refused) =>
          runWithCodexResponseFence(refused, () =>
            unfencedStreamFailure?.(CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE)
          ),
        logTargetRequest: (url, headers, body) => reqLogger.logTargetRequest(url, headers, body),
        captureBody: (body) => providerRequestCapture.body(body),
      });
      providerResponse = retried.providerResponse;
      if (retried.adopted) {
        finalBody = retried.finalBody;
        upstreamHttpSelection = retried.upstreamHttpSelection ?? null;
      }
    }
  }

  notePhaseSelectedAttempt(phaseAttemptRefFromSelection(upstreamHttpSelection));

  acceptModelAvailabilityResponse(providerResponse);
  // Notify success - caller can clear error status if needed
  // Freeze the final upstream response's owner before constructing asynchronous callbacks.
  const failureResponseOwner = providerResponse;
  const onStreamFailure = unfencedStreamFailure
    ? (...args: unknown[]) =>
        runWithCodexResponseFence(failureResponseOwner, () => unfencedStreamFailure(...args))
    : undefined;
  if (onRequestSuccess) {
    await runWithCodexResponseFence(failureResponseOwner, () => onRequestSuccess(), true);
  }

  const responseModel = modelAfterFamilyFallback(model, currentModel, effectiveModel, finalBody);
  const billingModel = resolveFamilyFallbackBillingModel(model, responseModel);
  const billServedModel = billingModel !== model;
  const responseHeaders = assembleStreamingResponseHeaders({
    providerHeaders: providerResponse.headers,
    provider,
    model: responseModel,
    contextWindow: getSourcedTokenLimit(provider, currentModel),
    pendingRequestId,
    compressionResponseMeta,
    effectiveEffortMeta,
    droppedFields: formatDroppedRequestFields(getDroppedRequestFields(providerResponse)),
    comboStrategy,
    fallbackAttempts,
    isCombo, // #14116: foreign-account quota-header strip (only meaningful when true)
    requestedConnectionId: forcedConnectionId || null,
    selectedConnectionId: credentials?.connectionId ?? null,
    apiKeyInfo, // per-key upstream anthropic-ratelimit-* header policy (#14862)
  });

  // The streaming headers (turn-state included, when present) are committed to
  // the client from here on — record which connection minted the blob so a
  // later cross-account echo can be stripped (Codex failover guard). The
  // in-place failover update means `credentials` is the winning account.
  if (provider === "codex" && readCodexTurnStateHeader(providerResponse.headers)) {
    noteCodexTurnStateProvenance(
      getCodexClientSessionId(clientRawRequest?.headers),
      credentials?.connectionId
    );
  }

  // Create transform stream with logger for streaming response
  let transformStream;
  const responseToolNameMap = mergeResponseToolNameMap(
    toolNameMap,
    (finalBody as Record<string, unknown> | null | undefined) ?? null
  );

  let streamCompletionRecorded = false;
  let streamFailureCompletionRecorded = false;

  // Callback to save call log when stream completes (include responseBody when provided by stream)
  let streamTimingOriginOffsetMs: number | null = null; // startTime → StreamTiming start
  const completeStream = ({
    status: streamStatus,
    upstreamTerminalObserved,
    usage: streamUsage,
    buyerCostMicro,
    responseBody: streamResponseBody,
    callLogResponseBody,
    providerPayload,
    clientPayload,
    reasoningMeta: streamReasoningMeta,
    error: streamError,
    errorCode: streamErrorCode,
    firstOutputMs,
    itlMs: streamItlMs,
    generationMs,
    maxOutputGapMs,
    interrupted: _streamInterrupted,
    cacheEvidence: streamCacheEvidence,
    partialUsage: streamPartialUsage,
  }) => {
    const ttft = requestTtftMs(streamTimingOriginOffsetMs, firstOutputMs);
    const normalizedStreamStatus = streamStatus || 200;
    const billableStreamUsage = streamUsage ?? (billServedModel ? streamPartialUsage : null);
    if (streamCompletionRecorded) return;
    streamCompletionRecorded = true;
    if (normalizedStreamStatus !== 200) {
      if (streamFailureCompletionRecorded) return;
      streamFailureCompletionRecorded = true;
    }
    let cacheUsageLogMeta: ReturnType<typeof buildCacheUsageLogMeta>;
    let streamConnectionId = pendingConnId ?? connectionId;
    try {
      cacheUsageLogMeta = buildCacheUsageLogMeta(
        streamUsage,
        isScopedGeminiCacheTarget
          ? {
              mode: geminiPromptCacheMode,
              evidence: streamCacheEvidence,
              compressionTokens: tokensCompressed || undefined,
              timing: { ttftMs: ttft, itlMs: streamItlMs },
            }
          : undefined
      );
      streamConnectionId = getCurrentConnectionId();

      if (normalizedStreamStatus === 200) {
        clearPostOutputFailureStreak(provider, streamConnectionId, modelInfo.model);
        void maybeSyncClaudeExtraUsageState({
          provider,
          connectionId: streamConnectionId,
          providerSpecificData: credentials?.providerSpecificData,
          log,
        });
      }

      // The stream translator stores Claude signed thinking per tool call as it goes;
      // a turn that may echo video transcript cues must not be retained at all.
      if (videoBridgeObserved && streamResponseBody) {
        forgetClaudeThinkingForClientResponse(streamResponseBody);
      }

      if (normalizedStreamStatus === 200 && streamResponseBody) {
        captureStreamReasoningForReplay({
          streamResponseBody,
          clientResponseFormat,
          responseToolNameMap,
          providerRequestBody: finalBody || translatedBody || body,
          translatedBody,
          reasoningReplayHistory,
          provider,
          model,
          reasoningCacheScope,
          videoTranscriptSensitive: videoBridgeObserved,
        });
      }
      effectiveServiceTier = resolveReportedServiceTier(streamResponseBody) ?? effectiveServiceTier;

      // Context Editing telemetry (streaming): the reconstructed stream body now carries
      // context_management.applied_edits from the final message_delta snapshot. Mirror the
      // non-streaming hook so streaming context-clear savings also surface under engine
      // "context-editing" in compression analytics. Best-effort, Claude-only.
      if (normalizedStreamStatus === 200) {
        recordContextEditingTelemetryHook({
          contextEditingEnabled,
          provider,
          responseBody: streamResponseBody,
          skillRequestId,
          log,
        });
      }
    } finally {
      // Keep the completion guard when bookkeeping fails, but release this exact
      // pending attempt before the stream's callback boundary catches the error.
      // Model-only admissions share the controller's disconnect/error cleanup guard.
      if (!pendingConnId) streamController.clearPendingRequest();
      flushPendingStreamCapture(reqLogger);
      streamFailure.finalizeStreamRequestLog({
        pendingRequestId: pendingRequestOwner ?? pendingRequestId,
        model,
        provider,
        connectionId: streamConnectionId,
        providerResponse: providerPayload ?? streamResponseBody ?? undefined,
        clientResponse: clientPayload ?? streamResponseBody ?? undefined,
        status: normalizedStreamStatus,
        error: streamError,
        errorCode: streamErrorCode,
      });
    }

    // Track cache token metrics for streaming responses
    if (streamUsage && typeof streamUsage === "object") {
      attachCompressionUsageReceiptAfterAnalytics(streamUsage as Record<string, unknown>, "stream");
      // Track Gemini token consumption for TPM rate-limit pre-check
      if (provider === "gemini") {
        const promptTokens =
          typeof (streamUsage as Record<string, unknown>).prompt_tokens === "number"
            ? ((streamUsage as Record<string, unknown>).prompt_tokens as number)
            : 0;
        if (promptTokens > 0) incrementTokenUsage(billingModel, promptTokens);
      }
    }
    recordFinalInputCalibration(
      body,
      provider,
      effectiveModel,
      calibrationEstimatedInputTokens,
      streamUsage
    );
    recordStreamingUsageStats(streamUsage, {
      provider,
      model: billingModel,
      billFailedModelUsage: billServedModel,
      streamStatus: normalizedStreamStatus,
      startTime,
      ttft,
      streamErrorCode,
      connectionId: streamConnectionId,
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
        responses: [clientPayload?.summary, streamResponseBody],
        streamStatus: normalizedStreamStatus,
        agentContext,
        apiKeyInfo,
        noLog: contentNoLog,
      }),
      partialUsage: streamPartialUsage,
      emittedOutput: streamEmittedOutput(transformStream),
    });

    // Routing event (feedback foundation) — fire-and-forget, cheap, never blocks
    // the stream. Feeds the quality tracker + optional OTel exporter.
    // Cost is resolved asynchronously (pricing DB lookup) and the event is emitted only
    // after it lands, so OTel spans carry gen_ai.usage.cost.
    emitStreamingRoutingEvent({
      requestId: traceId || pendingRequestId || "unknown",
      ...routingTrace,
      provider,
      model: billingModel,
      isCombo,
      comboStrategy,
      ...routingLabels,
      startTime,
      ttft,
      streamItlMs,
      streamUsage: billableStreamUsage,
      normalizedStreamStatus,
      streamErrorCode,
      streamResponseBody,
      connectionId: streamConnectionId ?? credentials?.connectionId ?? null,
      apiKeyId: apiKeyInfo?.id ?? null,
      client: agentContext?.client,
      serviceTier: effectiveServiceTier,
      calculateCost,
    });

    persistAttemptLogs({
      servedModel: billingModel,
      upstreamHttpSelection,
      status: normalizedStreamStatus,
      upstreamTerminalObserved: upstreamTerminalObserved === true,
      error: streamError || undefined,
      // A stream that ended early (499 / mid-stream failure) has no `usage`, but its call log
      // still shows the tokens already generated (estimates are flagged via `estimated`).
      tokens: streamUsage || streamPartialUsage || {},
      buyerCostMicro,
      responseBody: callLogResponseBody ?? streamResponseBody,
      providerRequest: finalBody || translatedBody,
      providerResponse: providerPayload,
      clientResponse: clientPayload ?? streamResponseBody ?? undefined,
      claudeCacheMeta: claudePromptCacheLogMeta,
      claudeCacheUsageMeta: cacheUsageLogMeta,
      geminiPromptCache: cacheUsageLogMeta?.geminiPromptCache,
      cacheSource: "upstream",
      ttft,
      generationMs,
      maxOutputGapMs,
      reasoningMeta: streamReasoningMeta ?? null,
    });

    recordStreamingCost({
      apiKeyId: apiKeyInfo?.id,
      provider,
      model: billingModel,
      streamUsage: billableStreamUsage,
      serviceTier: effectiveServiceTier,
      calculateCost: calculateCostDetailed,
      // Only the budget-consumable share may draw down the allowance.
      recordCost: (apiKeyId, cost, details) => {
        const budgetCost = meteredBudgetCost(provider, cost);
        if (budgetCost > 0) recordCost(apiKeyId, budgetCost, details);
      },
      // A metered model with no price must not pass the dollar budget as $0.
      recordUnpricedCost: (apiKeyId, cost) => {
        if (isUnpricedMeteredCost(provider, cost)) {
          recordUnpricedBudgetUsage(apiKeyId, { provider, model: billingModel });
        }
      },
      ledger: buildStreamLedgerDetails(effectiveServiceTier, normalizedStreamStatus < 400, traceId),
    });

    // === Quota Share POST-hook streaming (B/F7) — fire-and-forget, fail-open ===
    // Resolve the real per-request cost (calculateCost) so USD-unit pools accrue
    // on streaming traffic too; this previously recorded usd:0 hardcoded, which
    // meant DeepSeek-style `usd/monthly` shared pools never blocked on streams.
    scheduleStreamingQuotaShareConsumption({
      apiKeyId: apiKeyInfo?.id,
      connectionId: credentials?.connectionId,
      provider,
      model: billingModel,
      streamUsage: billableStreamUsage,
      streamStatus: normalizedStreamStatus,
      billFailedUsage: billServedModel && Boolean(billableStreamUsage),
      serviceTier: effectiveServiceTier,
      calculateCost,
      log,
    });
    // === /Quota Share POST-hook streaming ===

    if (streamStatus === 200) {
      // #12150 P1b surface 3 (fix round 1): see the matching non-streaming
      // gate above — an observed request populates NO durable memory from
      // either the request-derived text or this streamed response.
      runMemoryExtractionGate({
        memoryOwnerId,
        memorySettings,
        videoBridgeObserved,
        piiTokensMinted,
        maskReplyCredentials: streamCredentialsMasked,
        pipelineSessionId,
        requestBody: body as Record<string, unknown>,
        responseBody: (streamResponseBody ?? null) as Record<string, unknown> | null,
        extractFacts,
        log,
      });
    }

    // Semantic cache: store assembled streaming response for future cache hits
    storeStreamingSemanticCacheResponse({
      // A schema moved into the prompt: the cache keeps no header to say so.
      enabled:
        semanticCacheEnabled &&
        !getDroppedRequestFields(providerResponse).includes(MOVED_SCHEMA_FIELD),
      streamStatus,
      streamResponseBody,
      body: bodyForCacheWrite,
      headers: clientRawRequest?.headers,
      model,
      provider,
      apiKeyId: apiKeyInfo?.id ?? undefined,
      streamUsage,
      log,
      videoTranscriptSensitive: videoBridgeObserved,
      piiTokensMinted,
      maskingActive: streamMaskingActive,
    });

    // Plugin onStreamComplete hook — fire-and-forget, fail-open (#9571)
    // Pass traceId as requestId so plugins can correlate the stream-completion event
    // with the originating request (the same id used for onRequest/onResponse). (#11825)
    runPluginOnStreamCompleteHook({
      status: normalizedStreamStatus,
      usage: streamUsage as Record<string, unknown> | undefined,
      ttft,
      model,
      provider,
      errorCode: streamErrorCode,
      startTime,
      requestId: traceId,
    });
  };

  const onStreamComplete = bindEndUserAttribution(completeStream, () => contentNoLog);
  const streamFailureFinalizers = streamFailure.createStreamFailureFinalizers({
    isFailureCompletionRecorded: () => streamFailureCompletionRecorded,
    isStreamCompletionRecorded: () => streamCompletionRecorded,
    onStreamComplete,
    persistFailureUsage: (status, errorCode, usage) =>
      persistFailureUsage(status, errorCode, usage, billingModel),
    onStreamFailure,
    hasEmittedOutput: () => streamEmittedOutput(transformStream),
    readPartialUsage: () => readStreamPartialUsage(transformStream),
    readBuyerCostMicro: () => readStreamBuyerCost(transformStream),
  });
  const handleStreamFailure = streamFailureFinalizers.handleStreamFailure;
  onPipelineStreamError = streamFailureFinalizers.onPipelineStreamError;
  // #9653: gives a genuine, race-delayed completion a chance to land (see
  // createClientDisconnectGraceHandler's doc comment) before persisting a false
  // 499/0-tokens for a request that actually delivered its full response.
  onClientDisconnectFinalize = streamFailure.createClientDisconnectGraceHandler({
    isStreamCompletionRecorded: () => streamCompletionRecorded,
    gracePeriodMs: STREAM_DISCONNECT_GRACE_PERIOD_MS,
    finalize: (event) =>
      handleStreamFailure({
        status: 499,
        message: `Client disconnected: ${event.reason}`,
        code: "client_disconnected",
        type: "client_disconnected",
      }),
  });

  // The pipeline can fail before the awaited response hooks return to chatCore.
  deps.registerStreamFinalizers?.(onPipelineStreamError, onClientDisconnectFinalize);

  // For providers using Responses API format, translate stream back to openai (Chat Completions) format
  // UNLESS client is Droid CLI which expects openai-responses format back
  const needsResponsesTranslation =
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    clientResponseFormat === FORMATS.OPENAI &&
    !isResponsesEndpoint &&
    !isDroidCLI;
  // Response arguments belong to the client's schema, before provider cloaking.
  const streamStateBody = resolveStreamStateBody(clientResponseFormat, body, finalBody);

  // Client's explicit thinking intent (Anthropic Messages shape). Claude Code
  // sends `{type:"enabled"}` or `{type:"adaptive"}` to opt into relaying
  // upstream reasoning_content as Claude thinking blocks; `{type:"disabled"}`
  // or an omitted `thinking` field opts out. Kept false for every other
  // client schema (OpenAI / Responses), which never express intent through
  // `body.thinking`. Mirrors hasActiveClaudeThinking() so the request and
  // response sides agree on what counts as "thinking requested" — a prior
  // inline `=== "enabled"` check silently suppressed `adaptive` (the intent
  // Claude Code actually sends), leaking the mismatch as a broken tool-call
  // turn (call log 1787566395384-bab9ab: reasoning dropped → model emitted
  // DSML tool-call markers as plain text → incomplete `stop` finish).
  const requestedThinking = hasActiveClaudeThinking((body ?? {}) as Record<string, unknown>);

  // The executor requests usage for accounting. The flag suppresses unrequested usage-only chunks
  // for Chat clients whose parsers expect choices[0].
  const dropUnrequestedUsageChunk =
    clientResponseFormat === FORMATS.OPENAI &&
    isRegisteredFeatureFlagEnabled("OPENAI_CHAT_STREAM_DROP_UNREQUESTED_USAGE_CHUNK_ENABLED") &&
    (body as { stream_options?: { include_usage?: unknown } } | null | undefined)?.stream_options
      ?.include_usage !== true;

  streamTimingOriginOffsetMs = Date.now() - startTime;
  const responseProviderUrl =
    providerResponse.url || providerRequestCapture?.latest?.()?.url || providerUrl;
  if (needsResponsesTranslation) {
    // Provider returns openai-responses, translate to openai (Chat Completions) that clients expect
    log?.debug?.("STREAM", `Responses translation mode: openai-responses → openai`);
    transformStream = createSSETransformStreamWithLogger(
      "openai-responses",
      "openai",
      provider,
      reqLogger,
      responseToolNameMap,
      model,
      connectionId,
      streamStateBody,
      onStreamComplete,
      apiKeyInfo,
      handleStreamFailure,
      copilotCompatibleReasoning,
      false,
      requestedThinking,
      customToolNames,
      // openai-responses → openai translation still wants the namespace identity
      // map for #7936-style round-trip closure when the client also speaks
      // Responses (Codex CLI).
      requestToolIdentityMap,
      null,
      undefined,
      // Responses → Chat clients receive standard tool definitions, so leave
      // `toolSearchToolNames` to `createSSEStream` callers below instead of growing
      // `createSSETransformStreamWithLogger` arity.
      pendingRequestOwner ?? pendingRequestId
    );
  } else if (needsTranslation(targetFormat, clientResponseFormat)) {
    // Standard translation for other providers
    log?.debug?.("STREAM", `Translation mode: ${targetFormat} → ${clientResponseFormat}`);
    // Named options (createSSEStream's default mode is translate) so the client's
    // tool_choice can ride along without growing the positional helper.
    transformStream = createSSEStream({
      targetFormat,
      sourceFormat: clientResponseFormat,
      provider,
      providerUrl: responseProviderUrl,
      reqLogger,
      toolNameMap: responseToolNameMap,
      model,
      connectionId,
      body: streamStateBody,
      onComplete: onStreamComplete,
      apiKeyInfo,
      onFailure: handleStreamFailure,
      copilotCompatibleReasoning,
      // Suppress the `</think>` close marker for clients that render it verbatim
      // (e.g. OpenCode by UA; any client via `x-omniroute-thinking-marker: off`);
      // preserved for Claude Code / Cursor and unknown clients by default (#5245 /
      // #5312). Responses API clients always suppress it (structured reasoning
      // items make the marker meaningless); otherwise the header wins over the
      // UA allowlist.
      suppressThinkClose: resolveSuppressThinkClose({
        userAgent: streamUserAgent,
        thinkingMarkerHeader,
        clientResponseFormat,
      }),
      requestedThinking,
      customToolNames,
      toolSearchToolNames,
      requestToolIdentityMap,
      // The CLIENT's declared tools[]: an Anthropic-format client gets its own
      // tool-name casing back from any provider (OpenCode `read`, Claude Code `Read`).
      clientTools: (body as Record<string, unknown> | null | undefined)?.tools ?? null,
      // The CLIENT's tool_choice: streamStateBody is the provider-shaped request for a
      // Responses client, where the choice may be translated or dropped (#23658).
      clientToolChoice: body ? ((body as Record<string, unknown>).tool_choice ?? null) : undefined,
      pendingRequestId: pendingRequestOwner ?? pendingRequestId,
      sessionKey: sessionScopeOf(reasoningCacheScope),
    });
  } else {
    log?.debug?.("STREAM", `Standard passthrough mode`);
    transformStream = createSSEStream({
      mode: "passthrough",
      provider,
      providerUrl: responseProviderUrl,
      reqLogger,
      toolNameMap: responseToolNameMap,
      model,
      connectionId,
      body: streamStateBody,
      onComplete: onStreamComplete,
      apiKeyInfo,
      onFailure: handleStreamFailure,
      clientResponseFormat,
      requestToolIdentityMap,
      clientTools: (body as Record<string, unknown> | null | undefined)?.tools ?? null,
      pendingRequestId: pendingRequestOwner ?? pendingRequestId,
      dropUnrequestedUsageChunk,
    });
  }

  // Per-request credential gate: same flag and opt-out name as the
  // non-streaming post-call guardrail. Only data keys chatCore.ts already
  // passes (apiKeyInfo, body, clientRawRequest) are read here; the readers
  // default to the production modules inside resolveCredentialGate, and unit
  // tests inject fakes by calling that helper directly.
  const credentialGate = await resolveCredentialGate({
    apiKeyInfo: deps.apiKeyInfo,
    body: deps.body,
    headers: deps.clientRawRequest?.headers,
  });
  // Per-request PII opt-out: same names as the non-streaming guardrail.
  // Only data keys chatCore.ts already passes (apiKeyInfo, body,
  // clientRawRequest) are read here; the reader defaults to the production
  // module inside resolvePiiGate, and unit tests inject fakes by calling
  // that helper directly.
  const piiGate = await resolvePiiGate({
    apiKeyInfo: deps.apiKeyInfo,
    body: deps.body,
    headers: deps.clientRawRequest?.headers,
  });
  streamCredentialsMasked = isCredentialTransformEnabled(credentialGate);
  streamMaskingActive = isStreamMaskingActive({
    createPiiTransform,
    credentialRedactionEnabled: credentialGate.credentialRedactionEnabled,
    credentialDisabledGuardrails: credentialGate.credentialDisabledGuardrails,
    piiDisabledGuardrails: piiGate.piiDisabledGuardrails,
  });
  const finalStream = assembleStreamingPipeline({
    providerResponse,
    transformStream,
    streamController,
    createPiiTransform,
    clientRawRequestHeaders: clientRawRequest?.headers,
    clientResponseFormat,
    echoModel: echoModel || (currentModel !== effectiveModel ? responseModel : null),
    responseHeaders,
    credentialRedactionEnabled: credentialGate.credentialRedactionEnabled,
    credentialDisabledGuardrails: credentialGate.credentialDisabledGuardrails,
    piiDisabledGuardrails: piiGate.piiDisabledGuardrails,
    // Same adaptive budget the pre-handoff readiness gate above just used —
    // reasoning models that legitimately take a while to say anything keep
    // that same patience for their first REAL content, not just their first
    // lifecycle frame. See pipeWithDisconnect's own doc comment.
    contentStallTimeoutMs: resolveReadinessPolicy().timeoutMs,
    // The raw-upstream silence budget: the global idle limit, longer for DeepSeek targets.
    // With the default FETCH_BODY_TIMEOUT_MS (10 minutes) the HTTP body timeout fires first.
    stallTimeoutMs: resolveStreamIdleTimeoutMs(provider),
    // The same target the readiness gate priced above. With STREAM_ACTIVE_TIMEOUT_MS
    // unset, a budget it declared (connection, then model, then provider) can raise
    // the default cap; an operator's positive value is a hard cap; 0 disables it.
    activeTimeoutMs: resolveTargetStreamActiveTimeoutMs(
      STREAM_ACTIVE_TIMEOUT_OVERRIDE_MS,
      provider,
      model,
      credentials
    ),
  });
  const replayableStream = bufferGeminiMessagesReplay(
    finalStream,
    streamMaskingActive ? null : idempotencyKey,
    streamController.signal,
    getReplayWindowMs
  );
  const clientFacingStream = wrapReadableStreamWithFinalize(replayableStream, releaseTurnExecution);

  // ── Gamification event (fire-and-forget) ──
  await emitRequestGamificationEvent({ apiKeyId: apiKeyInfo?.id, model, provider });

  // ── Plugin onResponse hook (fire-and-forget) ──
  await runPluginOnResponseHook({
    requestId: traceId,
    body,
    model,
    provider,
    apiKeyInfo,
    headers: clientRawRequest?.headers,
    response: { status: 200, streamed: true },
  });

  const response = inheritCodexResponseFence(
    providerResponse,
    inheritEmptyTurnPolicy(
      providerResponse,
      new Response(clientFacingStream, {
        headers: responseHeaders,
      })
    )
  );
  turnExecutionHandedOffToStream = true;
  return {
    result: {
      success: true,
      response,
    },
    carry: { onPipelineStreamError, onClientDisconnectFinalize, turnExecutionHandedOffToStream },
  };
}
