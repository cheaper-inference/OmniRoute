/**
 * Retry loop for a combo target that already passed pre-dispatch gates.
 * Lift-as-is from combo.ts:1533–2616. Classify helpers live in
 * executeTargetClassify.ts. Pin/LKGP side effects go through deps.
 *
 * @internal — not part of the public combo.ts barrel.
 */
import { cloneForQuality } from "./preContentTransportFailure.ts";
import { noteResilienceAction } from "../../utils/resilienceActionsContext.ts";
import { isNoSameConnectionReplayResponse } from "../../utils/noReplayResponse.ts";
import {
  checkFallbackError,
  classifyLockoutReason,
  classifyLockoutScope,
  decayModelFailureCount,
  hasPerModelQuota,
  isModelLocked,
  lockModelIfPerModelQuota,
  recordModelLockoutFailure,
  recordProviderFailure,
  recordProviderSuccess,
  selectLockoutCooldownMs,
} from "../accountFallback.ts";
import { isCodexChatgptUnsupportedModelRejection } from "../codexChatgptModelRejections.ts";
import { isModelRefused400 } from "../modelRefused400.ts";
import { errorResponse, isContentPolicyRefusalComboStopEnabled } from "../../utils/error.ts";
import { recordComboFailure, clearComboFailureTracking } from "./failureTracker.ts";
import { isContentPolicyRefusal } from "../../utils/contentPolicyError.ts";
import { isMusePolicyRefusal } from "../musePolicyRefusal.ts";
import { shouldAbortFallbackOnCodeBuddyRestriction } from "../../config/providerErrorRules.ts";
import { stopCodeBuddyTargetsAfterRestriction } from "./codeBuddyRestrictionStop.ts";
import { recordComboRequest, getComboMetrics } from "../comboMetrics.ts";
import {
  expandComboSystemPromptIfPresent,
  resolveTargetFingerprint,
} from "../comboAgentMiddleware.ts";
import {
  maybeGenerateHandoff,
  maybeGenerateUniversalHandoff,
  injectUniversalHandoffBody,
  SKIP_UNIVERSAL_HANDOFF_FLAG,
  DEFAULT_UNIVERSAL_HANDOFF_CONFIG,
  type MessageLike,
} from "../contextHandoff.ts";
import {
  recordSessionModelUsage,
  getLastSessionModel,
  getHandoff,
} from "../../../src/lib/db/contextHandoffs.ts";
import { scopeHandoffSessionId } from "./handoffSessionScope.ts";
import { resolveModelLockoutSettings } from "../../../src/lib/resilience/modelLockoutSettings";
import { fetchCodexQuota } from "../codexQuotaFetcher.ts";
import { emit } from "../../../src/lib/events/eventBus";
import { notifyWebhookEvent } from "../../../src/lib/webhookDispatcher";
import { getSessionConnection } from "../sessionManager.ts";
import { recordSuccessfulComboStickyBinding, stepKeyOf } from "./sessionStickiness.ts";
import { resolveTrackStreamReadinessForProvider } from "../comboConfig.ts";
import { recordStickyWeightedSuccess } from "./rrState.ts";
import { applyReasoningBufferToBody } from "../reasoningTokenBuffer.ts";
import { parseModel } from "../model.ts";
import { getNextComboFamilyFallback } from "../modelFamilyFallbackPolicy.ts";
import type { ProviderProfile } from "../accountFallback.ts";
import {
  MAX_FALLBACK_WAIT_MS,
  classifyQualityFailure,
  clampGlobalAttempts,
  shouldSkipForPredictedTtft,
  shouldRecordProviderBreakerFailure,
  isProviderCircuitOpenResult,
  isComboRequestScopedFailure as isScopedFailure,
  shouldRecordModelLockoutForComboFailure,
  isLocalKeyPolicyBreachErrorBody,
  isHedgeCancelledSentinel,
  isAccountSemaphoreCapacityFailure,
  isLocalQueueCapacityErrorBody,
  isSelfInflictedComboFailure,
  isLocalProcessPressureResponse,
  toRecordedTarget,
  resolveDelayMs,
  isContextOverflowFailure,
  requestScopedReplayKey,
  clampDeadlineFailureBudget,
  isReadinessDeadlineFailure,
} from "./comboPredicates.ts";
import { isInstanceDraining as isDraining } from "../../utils/drainStatus.ts";
import {
  applyComboTargetExhaustion,
  markChatGPTSubscriptionSharingQuotaExhaustion,
} from "./targetExhaustion.ts";
import { isChatGPTSubscriptionSharingQuota } from "../accountFallback/chatgptSubscriptionQuota.ts";
import { recordTargetModelLockout } from "./timeoutModelLockout.ts";
import { buildBudgetExhaustedResponse } from "./budgetExhaustion.ts";
import { noteQuotaShareRefusal } from "./quotaShareRefusal.ts";
import { advanceNativeCodexTurnGeneration, pinNativeCodexTurn } from "./nativeCodexTurnPin.ts";
import { recordComboDecision } from "./decisionTrace.ts";
import { recordCrashFailure } from "../crashStormBreaker.ts";
import { recordProviderCooldown } from "../providerCooldownTracker.ts";
import {
  validateResponseQuality,
  releaseQualityClone,
  releaseRejectedQualityResponse,
} from "./validateQuality.ts";
import { isTrustedEmptyTurn } from "./emptyTurnTrust.ts";
import { getEmptyTurnDiagnostics } from "../../utils/emptyTurnPolicy.ts";
import {
  isTruncatedComboAttempt,
  recordTruncatedStreamAttempt,
} from "./truncatedStreamFailover.ts";
import { isAgenticStallComboAttempt, recordAgenticStallAttempt } from "./agenticStallFailover.ts";
import { selectedConnectionIdOf } from "./rrDashboardEvents.ts";
import {
  isQuotaExhaustionFailure,
  recordQuotaExhaustionClassification,
} from "./quotaExhaustion.ts";
import { markAccountExhaustedFromCredits } from "../../../src/domain/quotaCache.ts";
import { classifyComboOutcome, redactConnectionLabel } from "./comboErrorAggregation.ts";
import { resolveRetryCooldownWait, waitForAuthorizedRetry } from "./authorizedRetryWait.ts";
import { recordLkgpPin } from "./recordLkgpPin.ts";
import {
  extractEstimatedInputTokensFromOverflowText,
  handlePreContentStreamRetryUnlessQuota,
  hasRemainingTargetWithLargerContext,
  isProviderSafetyStreamFailure,
  qualityValidationFailure,
  remainderIsHomogeneous,
  shouldAbortOnInputBoundFailure,
  shouldSurfaceBodySpecific400,
  stopProtectedPriorityTarget,
} from "./executeTargetClassify.ts";
import type { CompressionMode } from "../compression/types.ts";
import type { ExecuteTargetResult, ExecuteTargetAttemptOptions } from "./attemptLoopTypes.ts";
import { readAttemptFailure, resolveAttemptRetryAfter } from "./attemptFailure.ts";
import type { ResponseValidationConfig } from "./responseValidation.ts";
import { resolveComboDailyReset } from "./comboDailyResetClock.ts";
import {
  isCrashStormBreakerEnabled,
  type ProtectedPriorityStopCause,
} from "./protectedPriorityStopStatus.ts";
import { isProviderProbeResponse } from "../../../src/shared/utils/providerProbeResult.ts";
import { recordLocalCircuitRefusal } from "./localCircuitRefusal.ts";
import { dispatchHeldReasoning } from "./reasoningHoldbackAttempt.ts";
import { markCheckpointResumeBody } from "./streamCheckpointAttempt.ts";
import { getStrategyTraits } from "./strategyRegistry.ts";
import {
  handleEmptyContentRetry,
  isEmptyContentResponse,
  isEarlyEofResponse,
  isReadinessFailure,
} from "./emptyContentRetry.ts";
import { isEmptyStreamSiblingRecoveryEnabled } from "../streamRecovery.ts";
import { waitForCooldownAwareRetry } from "../../../src/sse/services/cooldownAwareRetry.ts";
import { recordToolRejection, recordToolServed } from "./toolRejectionTracker.ts";
import { isVertexSharedCapacityResponse } from "../vertexSharedCapacity.ts";
import { currentAttemptConfirmedOverload } from "../../utils/confirmedOverloadFallback.ts";

/**
 * Executes an admitted target with configured retries and response validation. Returns a
 * success or terminal response, or a nonterminal result when the loop may try another target.
 */
export async function executeTargetAttempt(
  opts: ExecuteTargetAttemptOptions
): Promise<ExecuteTargetResult> {
  const { index: i, state, deps, targetForAttempt, protectedPriorityTarget } = opts;
  const profile = opts.profile as ProviderProfile | undefined;
  const target = state.orderedTargets[i];
  let modelStr = target.modelStr;
  let rawModel = parseModel(modelStr).model || modelStr;
  const provider = target.provider;
  const allowRateLimitedConnection =
    Boolean(provider && provider !== "unknown") &&
    state.transientRateLimitedProviders.has(provider);
  const maxGlobalAttempts = clampGlobalAttempts(deps.config.maxGlobalAttempts);
  const retryDelayMs = resolveDelayMs(deps.config.retryDelayMs, 2000);
  const fallbackDelayMs = resolveDelayMs(deps.config.fallbackDelayMs, 0);
  // Handoff and model-history rows are keyed per caller (see scopeHandoffSessionId).
  const handoffSessionId = scopeHandoffSessionId(
    deps.relayOptions?.sessionId,
    deps.relayOptions?.apiKeyId
  );
  const universalHandoffConfig = deps.universalHandoffConfig ?? DEFAULT_UNIVERSAL_HANDOFF_CONFIG;
  const stopTarget = (message: string, cause?: ProtectedPriorityStopCause) =>
    stopProtectedPriorityTarget({
      protectedPriorityTarget,
      state,
      deps,
      target,
      message,
      cause,
    });

  const targetSignal = state.abortControllers.get(i)?.signal;
  const cooldownWait = resolveRetryCooldownWait(deps);
  const familyTried = new Set<string>();
  // #16438 opt-in (EMPTY_STREAM_SIBLING_RECOVERY_ENABLED): an empty_content turn spends
  // this loop's existing retry on a sibling connection with no lockout. Off = release path.
  const emptyStreamSiblingRecovery = isEmptyStreamSiblingRecoveryEnabled();
  let emptyTurnConnectionId: string | null = null;
  const preContentTransportRecovery =
    deps.clientRequestedStream && deps.resilienceSettings.streamRecovery.enabled === true;
  // Crash-storm breaker (opt-in): one sample per target, so same-target retries never
  // count twice. Set on the target's first qualifying failure, whichever retry it was.
  let crashSampleRecorded = false;
  // Retry loop for transient errors
  for (let retry = 0; retry <= deps.maxRetries; retry++) {
    // Fix #1681: Bail out immediately if the client has disconnected
    if (deps.signal?.aborted) {
      deps.log.info("COMBO", `Client disconnected — aborting combo loop before model ${modelStr}`);
      return { ok: false, response: errorResponse(499, "Client disconnected") };
    }
    if (state.comboExpired || targetSignal?.aborted) return null;
    state.globalAttempts++;
    if (state.globalAttempts > maxGlobalAttempts) {
      deps.log.warn(
        "COMBO",
        `Maximum combo attempts (${maxGlobalAttempts}) exceeded across all targets and fallbacks. Terminating loop to prevent runaway background requests.`
      );
      // Actionable failure instead of an opaque 503 (reasoning budget exhausted /
      // context overflow — see budgetExhaustion.ts). Silent-stop fix: bump the
      // consecutive-failure counter so the pin gets cleared on the 3rd attempt.
      recordComboFailure(deps.effectiveSessionId, deps.combo.name);
      return {
        ok: false,
        response: buildBudgetExhaustedResponse(state, deps.traceInvocationId),
      };
    }
    // Predictive TTFT Circuit Breaker (skip slow models)
    if (
      deps.config.zeroLatencyOptimizationsEnabled === true &&
      deps.config.predictiveTtftMs &&
      deps.config.predictiveTtftMs > 0 &&
      retry === 0
    ) {
      const cMetrics = getComboMetrics(deps.combo.name);
      if (cMetrics) {
        const targetKey = state.orderedTargets[i].executionKey || modelStr;
        const m = cMetrics.byTarget[targetKey] || cMetrics.byModel[modelStr];
        if (shouldSkipForPredictedTtft(m, deps.config.predictiveTtftMs)) {
          deps.log.warn(
            "COMBO",
            `Predictive TTFT Circuit Breaker: skipping ${modelStr} (avg ${m.avgLatencyMs}ms > max ${deps.config.predictiveTtftMs}ms)`
          );
          recordComboDecision(deps.traceInvocationId, {
            step: target.executionKey,
            target: modelStr,
            decision: "skipped_before_dispatch",
            reason: "predictive_ttft",
          });
          return stopTarget(`Predictive latency check rejected ${modelStr}`, "predictive_ttft");
        }
      }
    }

    if (retry > 0) {
      deps.log.info(
        "COMBO",
        `Retrying ${modelStr} in ${retryDelayMs}ms (attempt ${retry + 1}/${deps.maxRetries + 1})`
      );
      const outcome = await waitForAuthorizedRetry({
        state,
        deps,
        target,
        targetSignal,
        retryDelayMs,
        cooldownWait,
        allowRateLimitedConnection,
      });
      if (outcome === "client_disconnected") {
        return { ok: false, response: errorResponse(499, "Client disconnected") };
      }
      if (outcome === "stop") return null;
    }

    deps.log.info(
      "COMBO",
      `Trying model ${i + 1}/${state.orderedTargets.length}: ${modelStr}${retry > 0 ? ` (retry ${retry})` : ""}`
    );
    emit("combo.target.attempt", {
      comboName: deps.combo.name,
      targetIndex: i,
      provider,
      model: modelStr,
      timestamp: Date.now(),
      strategy: deps.strategy,
      ...(target.connectionId ? { connectionId: target.connectionId } : {}),
    });
    // QA P0 diagnostics: capture the attempt order (provider/model ids only).
    state.comboAttemptOrder.push({ provider: provider ?? "unknown", model: modelStr });

    // Copy-on-write, not a deep clone (#7847 — 9.53 MiB at 3 targets). Writes here are
    // top-level scalars. Invariant: tests/unit/combo-attempt-body-isolation-7847.test.ts.
    let attemptBody = { ...(deps.body as Record<string, unknown>) } as typeof deps.body;

    // Proactive Context Compression for fallbacks (Zero-Latency optimization)
    if (
      deps.config.zeroLatencyOptimizationsEnabled === true &&
      i > 0 &&
      deps.config.fallbackCompressionMode &&
      deps.config.fallbackCompressionMode !== "off"
    ) {
      const { estimateTokens } = await import("../contextManager.ts");
      // #7847: object, not JSON.stringify — the string branch mis-counts inline images.
      const estimatedTokens = estimateTokens(attemptBody);
      if (estimatedTokens > (deps.config.fallbackCompressionThreshold ?? 1000)) {
        const { applyCompression } = await import("../compression/strategySelector.ts");
        const compressionResult = applyCompression(
          attemptBody,
          deps.config.fallbackCompressionMode as CompressionMode,
          // Opt into the TV1 bail-out so a throwing fallback engine is SKIPPED rather than
          // propagating out of executeTarget and being swallowed as a "Speculative task
          // error" (which silently drops this combo target). minGainPercent:0 keeps the
          // advance behavior identical to the default path — this only adds skip-on-throw.
          { model: modelStr, bailout: { enabled: true, minGainPercent: 0 } }
        );
        if (compressionResult.compressed) {
          deps.log.info(
            "COMBO",
            `Proactive fallback compression applied (${deps.config.fallbackCompressionMode}): ${estimatedTokens} -> ${compressionResult.stats?.compressedTokens} tokens`
          );
          attemptBody = compressionResult.body;
        }
      }
    }

    // Universal handoff: inject on model change only when i === 0. A fallback
    // target (i > 0) serves the SAME client request the failed primary target
    // would have served, with the original messages already intact -- there is
    // nothing to hand off, since the client never saw the earlier target fail.
    // Injecting a handoff note there replaces real context with a context-free
    // note, which weaker fallback models have been observed treating as license
    // to fabricate content instead of answering the request (#12227 follow-up).
    if (
      i === 0 &&
      universalHandoffConfig.enabled &&
      handoffSessionId &&
      !(deps.body as Record<string, unknown>)?.[SKIP_UNIVERSAL_HANDOFF_FLAG]
    ) {
      const lastModel = getLastSessionModel(handoffSessionId, deps.combo.name);
      if (lastModel && lastModel !== modelStr) {
        const existingHandoff = getHandoff(handoffSessionId, deps.combo.name);
        attemptBody = injectUniversalHandoffBody(
          attemptBody, // Use the cloned body to maintain isolation
          lastModel,
          modelStr,
          `Model routing: ${lastModel} → ${modelStr}`,
          existingHandoff,
          universalHandoffConfig.relayMode,
          deps.sourceFormat
        );
      }
    }

    // Issue #3587: Reasoning models can spend the whole output budget on
    // reasoning. Only add headroom when the complete buffer fits inside the
    // model's known output cap; otherwise preserve the client's explicit limit.
    {
      const bodyRecord = attemptBody as Record<string, unknown>;
      const buffered = applyReasoningBufferToBody(bodyRecord, modelStr, {
        enabled: deps.reasoningTokenBufferEnabled !== false,
      });
      if (buffered && buffered.buffered !== buffered.current) {
        deps.log.info(
          "COMBO",
          `Reasoning model ${modelStr}: adjusted ${buffered.field} ${buffered.current} -> ${buffered.buffered}`
        );
      }
    }
    // #5501: server-side template expansion for the combo system_message —
    // resolved per-target, scoped to combo-injected content only (never
    // client-owned system messages). Gate: a non-empty combo system_message.
    attemptBody = expandComboSystemPromptIfPresent(attemptBody, deps.combo, {
      modelId: modelStr,
      providerId: provider !== "unknown" ? provider : "",
      account:
        typeof target.label === "string" && target.label.trim().length > 0
          ? target.label.trim()
          : "",
      fingerprint: resolveTargetFingerprint(target) ?? "",
    });
    if (preContentTransportRecovery && deps.signal?.aborted) {
      return { ok: false, response: errorResponse(499, "Client disconnected") };
    }
    // #10681: record dispatch once per target (retries keep the first decision).
    if (!state.dispatchedTargets.has(target.executionKey)) {
      state.dispatchedTargets.add(target.executionKey);
      recordComboDecision(deps.traceInvocationId, {
        step: target.executionKey,
        target: modelStr,
        decision: "dispatched",
      });
    }
    if (retry > 0) {
      if (Date.now() >= cooldownWait.deadline) state.comboExpired = true;
      if (deps.signal?.aborted) {
        return { ok: false, response: errorResponse(499, "Client disconnected") };
      }
      if (state.comboExpired || targetSignal?.aborted) return null;
    }
    const dispatchTarget = {
      ...targetForAttempt,
      // The first transient failure already locked this model inside the dispatch
      // (markAccountUnavailable → lockModel). On the last target that lock must not
      // refuse the same-model retry at credential selection.
      ...(retry > 0 && !state.orderedTargets[i + 1] ? { allowModelLockedConnection: true } : {}),
      emptyTurnConnectionId,
      effectiveComboStrategy: deps.strategy,
      // The bounded cached-quota recovery attempt never retries upstream in-request.
      failoverBeforeRetry:
        targetForAttempt.ignoreCachedQuotaExhaustion === true || deps.config.failoverBeforeRetry,
    };
    const result = await dispatchHeldReasoning(
      opts,
      markCheckpointResumeBody(opts, attemptBody, dispatchTarget),
      modelStr,
      dispatchTarget
    );
    // No provider was called when Quota Share refused this key first: not an attempt (#24540).
    if (noteQuotaShareRefusal(result, target, (state.quotaShareRefusals ??= new Set()))) {
      state.globalAttempts--;
    }

    if (preContentTransportRecovery && deps.signal?.aborted) {
      releaseRejectedQualityResponse(result, result);
      return { ok: false, response: errorResponse(499, "Client disconnected") };
    }

    // Success — validate response quality before returning
    if (result.ok) {
      // #18460 follow-up — a cut buffered stream is a retryable attempt failure.
      if (isTruncatedComboAttempt(result, deps, protectedPriorityTarget)) {
        recordTruncatedStreamAttempt({
          result,
          modelStr,
          provider,
          targetIndex: i,
          target,
          state,
          deps,
        });
        return null;
      }
      const selectedConnectionId =
        result.headers?.get("X-OmniRoute-Selected-Connection-Id") ||
        result.headers?.get("x-omniroute-selected-connection-id") ||
        undefined;
      const effectiveConnectionId = selectedConnectionId || target.connectionId || "";

      // Clone BEFORE quality check — validateResponseQuality reads the body
      // via getReader() which locks the stream. The clone's body is consumed
      // by the quality check; the original stays unlocked for piping.
      const qualityClone = cloneForQuality(result);
      const quality = await validateResponseQuality(
        qualityClone,
        deps.clientRequestedStream,
        deps.log,
        deps.config.responseValidation as ResponseValidationConfig | null | undefined,
        targetSignal
          ? preContentTransportRecovery
            ? AbortSignal.any(
                [deps.signal, targetSignal].filter((signal): signal is AbortSignal => !!signal)
              )
            : targetSignal
          : preContentTransportRecovery
            ? deps.signal
            : null,
        await isTrustedEmptyTurn(provider, result, target.connectionId),
        preContentTransportRecovery
      );
      releaseQualityClone(qualityClone, result, quality);
      if (preContentTransportRecovery && deps.signal?.aborted) {
        void quality.clonedResponse?.body?.cancel().catch(() => {});
        releaseRejectedQualityResponse(qualityClone, result);
        return { ok: false, response: errorResponse(499, "Client disconnected") };
      }
      // The per-target timers are gone once the first-output gate passed, so an abort here comes
      // from the parent (a hedge sibling won, a fatal sibling, or the loop safety). The quality
      // peek reports such an abort as valid; it is not a success of this target.
      if (targetSignal?.aborted) {
        void quality.clonedResponse?.body?.cancel().catch(() => {});
        releaseRejectedQualityResponse(qualityClone, result);
        return null;
      }
      if (!quality.valid) {
        releaseRejectedQualityResponse(qualityClone, result);
        deps.log.warn(
          "COMBO",
          `Model ${modelStr} returned 200 but failed quality check: ${quality.reason}; ` +
            `detector=combo-quality native=${JSON.stringify(getEmptyTurnDiagnostics(result))}`
        );
        // #6692: a quality-rejected 200 never marks the connection row
        // unhealthy, so the sticky pin's lazy headroom recheck would never
        // catch it either — release it here, on the failing response.
        deps.releaseStickyPinOnFailure(
          deps.sticky.messageHash,
          effectiveConnectionId,
          modelStr,
          stepKeyOf(target.executionKey, target.connectionId)
        );
        // #919: a quality-rejected 200 leaves the same stale LKGP pin as a
        // classic failure — clear it so the next request re-resolves.
        deps.clearStaleLKGP(
          deps.combo.name,
          target.executionKey,
          deps.combo.id,
          deps.log,
          "COMBO",
          undefined,
          target
        );
        recordComboRequest(deps.combo.name, modelStr, {
          success: false,
          latencyMs: Date.now() - deps.startTime,
          fallbackCount: state.fallbackCount,
          strategy: deps.strategy,
          target: toRecordedTarget(target),
        });
        state.recordedAttempts++;
        // Fix #1707: Set terminal state so the fallback doesn't emit
        // misleading ALL_ACCOUNTS_INACTIVE when the real issue is quality.
        const qualityFailure = classifyQualityFailure(quality);
        // #23854: a ChatGPT Subscription Sharing quota error frame in a 200
        // stream is a connection-scoped account refusal, not a model-quality
        // failure: skip remaining same-connection legs and do not model-lock it.
        const chatGptQuotaFailure = markChatGPTSubscriptionSharingQuotaExhaustion(
          { provider, connectionId: effectiveConnectionId || target.connectionId },
          {
            status: quality.upstreamFailure?.status ?? qualityFailure.status,
            errorText: quality.upstreamFailure?.message ?? quality.reason ?? "",
            structuredError: quality.upstreamFailure,
            sets: state,
            log: deps.log,
            tag: "COMBO",
          }
        );
        // Build the terminal envelope once so quota accounting observes the same
        // structured failure the client would receive. Quality validation used
        // to flatten a masked-billing 402 into an unstructured generic body.
        const qualityTerminal = qualityValidationFailure(quality);
        const qualityTerminalFailure = await readAttemptFailure(qualityTerminal.response, {
          log: deps.log,
          modelStr,
        });
        const qualityQuotaExhausted =
          chatGptQuotaFailure ||
          isQuotaExhaustionFailure(qualityTerminalFailure, provider, rawModel, profile);
        recordQuotaExhaustionClassification(qualityTerminal.response, qualityQuotaExhausted);
        if (
          qualityQuotaExhausted &&
          (qualityTerminal.response.status === 402 || qualityTerminal.response.status === 403) &&
          effectiveConnectionId &&
          provider
        ) {
          markAccountExhaustedFromCredits(effectiveConnectionId, provider);
        }
        state.lastError = `Upstream response failed quality validation: ${quality.reason}`;
        state.lastStatus = qualityFailure.status;
        // #10314: record quality failures as a FIRST-CLASS per-target outcome
        // so a quality reason is never silently dropped from the aggregated
        // terminal message when a later sibling overwrites lastError.
        state.comboErrors.push({
          model: modelStr,
          status: qualityFailure.status,
          error: quality.reason || "upstream response failed quality validation",
          kind: qualityFailure.kind,
        });
        state.fallbackCount++;
        state.requestScopedFailureSeen ||= quality.upstreamFailure?.requestScoped === true;
        if (qualityFailure.requestScoped)
          state.requestScopedRejectedModelKeys?.add(requestScopedReplayKey(modelStr));
        if (
          provider &&
          rawModel &&
          !qualityFailure.requestScoped &&
          !qualityQuotaExhausted &&
          !(emptyStreamSiblingRecovery && quality.upstreamFailure?.emptyContent)
        ) {
          const mlSettings = resolveModelLockoutSettings(deps.settings);
          if (mlSettings.enabled && mlSettings.errorCodes.includes(qualityFailure.status)) {
            recordModelLockoutFailure(
              provider,
              target.connectionId || "",
              rawModel,
              "quality_failure",
              qualityFailure.status,
              mlSettings.baseCooldownMs,
              profile,
              {
                exactCooldownMs: mlSettings.useExponentialBackoff ? 0 : mlSettings.baseCooldownMs,
                maxCooldownMs: mlSettings.maxCooldownMs,
              }
            );
          }
        }
        emit("combo.target.failed", {
          comboName: deps.combo.name,
          targetIndex: i,
          provider,
          model: modelStr,
          error: `Quality: ${quality.reason}`,
          latencyMs: Date.now() - deps.startTime,
          ...(effectiveConnectionId ? { connectionId: effectiveConnectionId } : {}),
        });
        state.observeFailure(qualityQuotaExhausted, target.executionKey);
        // #17049: an in-stream provider safety stop is terminal — no same-target retry,
        // family sibling, or next target may replace it.
        if (isProviderSafetyStreamFailure(quality)) return qualityTerminal;
        if (
          handlePreContentStreamRetryUnlessQuota(
            quality,
            retry,
            deps,
            modelStr,
            chatGptQuotaFailure
          )
        ) {
          if (emptyStreamSiblingRecovery && quality.upstreamFailure?.emptyContent) {
            emptyTurnConnectionId = effectiveConnectionId || null;
          }
          continue;
        }
        // #15917 (opt-in): return a content-policy refusal instead of routing around it.
        if (
          isContentPolicyRefusal(quality.upstreamFailure) &&
          isContentPolicyRefusalComboStopEnabled()
        )
          return qualityTerminal;
        familyTried.add(modelStr);
        // No quality-family hop for the bounded cached-quota recovery attempt.
        const familyNext =
          chatGptQuotaFailure || targetForAttempt.ignoreCachedQuotaExhaustion
            ? null
            : await getNextComboFamilyFallback({
                model: modelStr,
                tried: familyTried,
                provider,
                connectionId: effectiveConnectionId,
                headers: deps.requestHeaders,
                requestScoped: quality.upstreamFailure?.requestScoped,
              });
        if (familyNext && familyNext !== modelStr) {
          deps.log.info("COMBO", `Quality fail ${modelStr} -> family sibling ${familyNext}`);
          modelStr = familyNext;
          rawModel = parseModel(modelStr).model || modelStr;
          retry--;
          continue;
        }
        // A step that yields only on quota moves on when quota is all it met.
        const metOnlyQuota = state.targetFailureTrust.get(
          target.executionKey
        )?.allObservedFailuresQuota;
        return protectedPriorityTarget && !metOnlyQuota ? qualityTerminal : null;
      }

      // #13954 (opt-in): a quality-valid 200 that narrates instead of calling the next tool.
      if (
        await isAgenticStallComboAttempt({
          body: deps.body,
          result,
          modelStr,
          hasNextTarget: i + 1 < state.orderedTargets.length,
          protectedPriorityTarget,
          log: deps.log,
        })
      ) {
        recordAgenticStallAttempt({
          result,
          modelStr,
          provider,
          targetIndex: i,
          target,
          state,
          deps,
        });
        return null;
      }

      if (Boolean(deps.clientManagedResponsesContext) && effectiveConnectionId) {
        if (deps.nativeCodexAutoResume) {
          const nextGen = advanceNativeCodexTurnGeneration(deps.body, deps.combo.name);
          deps.log.info(
            "COMBO",
            `Native Codex auto-resume routed: new provider/model=${target.modelStr} on connection ${effectiveConnectionId.slice(0, 8)} (logical turn generation ${nextGen})`
          );
          pinNativeCodexTurn({
            body: deps.body,
            comboName: deps.combo.name,
            target,
            connectionId: effectiveConnectionId,
            generation: nextGen ?? undefined,
          });
        } else {
          pinNativeCodexTurn({
            body: deps.body,
            comboName: deps.combo.name,
            target,
            connectionId: effectiveConnectionId,
          });
        }
      }

      // Success decay: a healthy response walks the model's lockout failure
      // count back down (and eventually clears an expired lockout entirely).
      if (provider && rawModel) {
        const dcResult = decayModelFailureCount(provider, effectiveConnectionId, rawModel);
        if (dcResult.cleared) {
          deps.log.info("COMBO", `Model ${modelStr} fully recovered — lockout cleared`);
        } else if (dcResult.newFailureCount > 0) {
          deps.log.debug(
            "COMBO",
            `Model ${modelStr} decayed to failureCount=${dcResult.newFailureCount}`
          );
        }
      }

      const latencyMs = Date.now() - deps.startTime;
      emit("combo.target.succeeded", {
        comboName: deps.combo.name,
        targetIndex: i,
        provider,
        model: modelStr,
        latencyMs,
        ...(effectiveConnectionId ? { connectionId: effectiveConnectionId } : {}),
      });
      deps.log.info(
        "COMBO",
        `Model ${modelStr} succeeded (${latencyMs}ms, ${state.fallbackCount} fallbacks)`
      );
      recordComboRequest(deps.combo.name, modelStr, {
        success: true,
        latencyMs,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;

      // Reset cooldown on success
      if (provider && provider !== "unknown") {
        recordProviderSuccess(
          provider,
          effectiveConnectionId || undefined,
          {
            providerProbeSettled: isProviderProbeResponse(result),
          },
          deps.log
        );
      }
      if (
        getStrategyTraits(deps.strategy).stickyPin === "weighted" &&
        (deps.stickyWeightedLimit ?? 0) > 1
      ) {
        const stickySuccessKey = deps.getWeightedStepKeyForTarget?.(target);
        if (stickySuccessKey) {
          recordStickyWeightedSuccess(
            deps.combo.name,
            stickySuccessKey,
            deps.stickyWeightedLimit ?? 0
          );
        }
      }
      // Webhook fan-out: best-effort, never blocks the response stream.
      notifyWebhookEvent("request.completed", {
        combo: deps.combo.name,
        provider,
        model: modelStr,
        account:
          typeof target.label === "string" && target.label.trim().length > 0
            ? target.label.trim()
            : "",
        accountId: effectiveConnectionId ?? "",
        latencyMs,
        fallbackCount: state.fallbackCount,
      });

      // Silent-stop fix: reset the consecutive-failure counter for this session-combo pair
      // on every successful dispatch so a transient recovery doesn't get "credited" against
      // the threshold the user already paid through to clear the stale pin.
      if (deps.effectiveSessionId) {
        clearComboFailureTracking(deps.effectiveSessionId, deps.combo.name);
      }
      // Context cache pinning: record model usage for session-based pinning
      // (independent of universal handoff — always fires when context_cache_protection is on)
      // #3825: write under the SAME effectiveSessionId used by the read site so a
      // sessionless conversation re-pins to this model on its next turn.
      let recordedHistoryKey: string | null = null;
      if (
        deps.combo.context_cache_protection &&
        deps.effectiveSessionId &&
        !(deps.body as Record<string, unknown>)?.[SKIP_UNIVERSAL_HANDOFF_FLAG]
      ) {
        recordedHistoryKey = deps.effectiveSessionId;
        recordSessionModelUsage(
          deps.effectiveSessionId,
          deps.combo.name,
          modelStr,
          provider,
          target.connectionId ?? undefined
        );
      }

      // Universal handoff: record model usage for session
      if (
        universalHandoffConfig.enabled &&
        handoffSessionId &&
        !(deps.body as Record<string, unknown>)?.[SKIP_UNIVERSAL_HANDOFF_FLAG]
      ) {
        const prevModel = getLastSessionModel(handoffSessionId, deps.combo.name);
        // One row per successful target. The context-cache block above already wrote this exact
        // row when both features share the session key.
        if (handoffSessionId !== recordedHistoryKey) {
          recordSessionModelUsage(
            handoffSessionId,
            deps.combo.name,
            modelStr,
            provider,
            target.connectionId ?? undefined
          );
        }
        // i === 0 only: a same-request fallback target (i > 0) never
        // needs a summary generated for it -- see the injection-site
        // comment above. The row recorded above stays
        // unconditional regardless of i: it must reflect whichever
        // model actually served THIS response, since the next
        // request's i === 0 comparison depends on that being
        // accurate even when this response came from a fallback.
        if (i === 0 && prevModel && prevModel !== modelStr) {
          const handoffSourceMessages =
            Array.isArray(deps.body?.messages) && deps.body.messages.length > 0
              ? deps.body.messages
              : Array.isArray(deps.body?.input)
                ? deps.body.input
                : [];

          maybeGenerateUniversalHandoff({
            sessionId: handoffSessionId,
            comboName: deps.combo.name,
            messages: handoffSourceMessages as MessageLike[],
            prevModel,
            currModel: modelStr,
            universalConfig: universalHandoffConfig,
            handleSingleModel: deps.handleSingleModelWithTimeout,
          });
        }
      }
      // Context-relay intentionally splits responsibilities:
      // combo.ts decides whether a successful turn should generate a handoff,
      // while chat.ts injects the handoff after the real connectionId is resolved.
      if (
        getStrategyTraits(deps.strategy).contextRelay &&
        deps.relayOptions?.sessionId &&
        handoffSessionId &&
        deps.relayConfig &&
        (deps.relayConfig.handoffProviders ?? []).includes(provider) &&
        provider === "codex"
      ) {
        const connectionId = getSessionConnection(deps.relayOptions.sessionId);
        if (connectionId) {
          const quotaInfo = await fetchCodexQuota(connectionId).catch(() => null);
          if (quotaInfo) {
            const resetCandidates = [
              quotaInfo.windows?.session?.resetAt,
              quotaInfo.windows?.weekly?.resetAt,
              quotaInfo.resetAt,
            ]
              .filter((value): value is string => typeof value === "string" && value.length > 0)
              .sort((a, b) => a.localeCompare(b));
            const handoffSourceMessages =
              Array.isArray(deps.body?.messages) && deps.body.messages.length > 0
                ? deps.body.messages
                : Array.isArray(deps.body?.input)
                  ? deps.body.input
                  : [];

            maybeGenerateHandoff({
              sessionId: handoffSessionId,
              comboName: deps.combo.name,
              connectionId,
              percentUsed: quotaInfo.percentUsed,
              messages: handoffSourceMessages,
              model: modelStr,
              expiresAt: resetCandidates[0] || null,
              config: deps.relayConfig,
              handleSingleModel: deps.handleSingleModelWithTimeout,
            });
          }
        }
      }
      recordSuccessfulComboStickyBinding(
        deps,
        target.connectionId,
        effectiveConnectionId,
        // The target's declared model, not the family sibling that answered a retry: the next
        // turn looks this pin up by the same declared model, so recording the rewrite would
        // never match and the binding would be dropped.
        target.modelStr || modelStr,
        stepKeyOf(target.executionKey, target.connectionId)
      );
      // LKGP (#919):
      if (provider) {
        const connId = effectiveConnectionId || undefined;
        recordLkgpPin({
          comboName: deps.combo.name,
          executionKey: target.executionKey,
          comboId: deps.combo.id,
          provider,
          connectionId: connId,
          log: deps.log,
          tag: "COMBO",
        });
      }

      recordToolServed(target, deps.body as Record<string, unknown>);
      return { ok: true, response: result };
    }

    const failure = await readAttemptFailure(result, { log: deps.log, modelStr });
    if (result.status === 400) recordToolRejection(target, deps.body as Record<string, unknown>);
    const { errorText, errorBody, structuredError } = failure;

    // #18374 follow-up: a non-OK response is a failed attempt on this target whether
    // the loop retries it in place, fails over, or returns it terminally — publish it
    // per occurrence, mirroring the quality-failure emitter above (a retried target
    // emits a fresh combo.target.attempt on the next iteration). Without this event
    // the live dashboard leaves the target spinning forever and, for a pooled target,
    // never learns which account failed.
    const ordinaryFailureConnectionId = selectedConnectionIdOf(result) || target.connectionId;
    // A hedge loser superseded by a sibling (599 `hedge_cancelled`) is not a failure —
    // the sibling that won already resolved this execution — but it still needs a
    // settlement event so the live graph does not leave the target attempting forever.
    const hedgeCancelled = isHedgeCancelledSentinel(result.status, structuredError);
    emit(hedgeCancelled ? "combo.target.cancelled" : "combo.target.failed", {
      comboName: deps.combo.name,
      targetIndex: i,
      provider,
      model: modelStr,
      error: errorText || String(result.status),
      latencyMs: Date.now() - deps.startTime,
      ...(ordinaryFailureConnectionId ? { connectionId: ordinaryFailureConnectionId } : {}),
    });

    // Let the opt-in caller decide whether to try its second target, without
    // applying shared connection cooldowns or rewriting the 503 verdict.
    if (result.status === 503 && currentAttemptConfirmedOverload()) {
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      return { ok: false, response: result };
    }

    // Return the original verdict before retry hints, health or affinity mutations.
    // The attempt loop treats this as fatal and cancels already-running hedges.
    if (isLocalProcessPressureResponse(result, errorBody)) {
      return { ok: false, response: result };
    }
    const retryAfter = resolveAttemptRetryAfter(failure);

    // Crash-storm breaker feed (opt-in): recurring same-signature self-inflicted
    // failures on one provider trip the pre-dispatch crash_storm gate. Provenance is
    // the Response brand, never the text (see isSelfInflictedComboFailure).
    if (
      !crashSampleRecorded &&
      isCrashStormBreakerEnabled() &&
      isSelfInflictedComboFailure(result)
    ) {
      crashSampleRecorded = true;
      recordCrashFailure(provider, errorText, result.status);
    }

    // Track earliest retryAfter
    if (
      retryAfter &&
      (!state.earliestRetryAfter || new Date(retryAfter) < new Date(state.earliestRetryAfter))
    ) {
      state.earliestRetryAfter = retryAfter;
    }

    if (isProviderCircuitOpenResult(result, errorText)) {
      const refusal = recordLocalCircuitRefusal({
        comboName: deps.combo.name,
        modelStr,
        result,
        errorText,
        startTime: deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target,
      });
      state.recordedAttempts++;
      state.lastError = refusal.error;
      state.lastStatus = refusal.status;
      state.comboErrors.push(refusal.outcome);
      state.fallbackCount++;
      return null;
    }

    if (emptyStreamSiblingRecovery && isEmptyContentResponse(result, errorBody)) {
      const emptyContentRetry = handleEmptyContentRetry({
        response: result,
        errorText,
        modelStr,
        retry,
        protectedPriorityTarget,
        target,
        state,
        deps,
      });
      emptyTurnConnectionId = emptyContentRetry.connectionId;
      if (emptyContentRetry.shouldRetry === true) continue;
      return emptyContentRetry.result;
    }

    const isStreamReadinessFailure = isReadinessFailure(result, errorBody);
    const isStreamEarlyEof = isEarlyEofResponse(result, errorBody);

    // FIX 5: a local per-API-key policy 429 (token limit, budget) must not cool shared accounts.
    const isTokenLimitBreach = result.status === 429 && isLocalKeyPolicyBreachErrorBody(errorBody);
    const isLocalQueueCapacity = isLocalQueueCapacityErrorBody(errorBody);

    // Fix #1681: Status 499 means client disconnected — stop combo loop immediately.
    // There is no point trying fallback models when nobody is listening.
    if (result.status === 499) {
      deps.log.info("COMBO", `Client disconnected (499) during ${modelStr} — stopping combo loop`);
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      // executeTarget must return the {ok,response} contract — a raw Response
      // here makes the speculative loop's res.ok/res.response checks both miss,
      // so the combo would wrongly fall through to the next model after a 499.
      return { ok: false, response: result };
    }
    // A hedge loser superseded by a sibling (status-599 `hedge_cancelled`
    // sentinel) is not a failure: skip all failure bookkeeping (comboErrors,
    // fallbackCount, LKGP clear, provider cooldown, failure logs) — the
    // sibling that won already resolved this execution.
    if (isHedgeCancelledSentinel(result.status, structuredError)) {
      deps.log.info("COMBO", `Hedge sibling superseded ${modelStr} — ignoring its attempt result`);
      return { ok: false, response: result };
    }
    if (isLocalQueueCapacity) {
      deps.log.info(
        "COMBO",
        `Local rate-limit queue capacity reached for ${modelStr} — returning without upstream fallback`
      );
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      // Terminal stop — the combo does not advance to another target, so no
      // fallback was attempted here whatever the index of the failing target is.
      return { ok: false, response: result };
    }

    // Combo fallback is target-level orchestration: a non-ok target response is
    // treated as local to that target and the combo continues to the next target.
    // Error classification is retained only for retry/cooldown pacing; it must
    // not decide whether fallback happens, including for generic 400 responses.
    const scopedFailure =
      (provider === "muse-code" && isMusePolicyRefusal(result.status, errorText)) ||
      isScopedFailure(result, errorText, structuredError);

    // #8375: input-bound request-scoped failures (context_length_exceeded) are
    // deterministic for the same input — retrying on other accounts of the same
    // model will fail identically. Short-circuit the combo immediately with the
    // original error instead of burning MAX_GLOBAL_ATTEMPTS.
    // Scoped to homogeneous remainders only: a heterogeneous combo (#6637) may
    // have a later target with a different, larger context window that would
    // NOT reject the same input — isContextOverflow400 below exists precisely to
    // let that case fall through, so only short-circuit when every remaining
    // target is the same model (the "retrying will fail identically" premise
    // only holds within a homogeneous same-model pool).
    // #15917: with CONTENT_POLICY_REFUSAL_COMBO_STOP_ENABLED on, a content-policy refusal
    // stops the combo even with different models remaining.
    const hedgeActive = Boolean(deps.config.zeroLatencyOptimizationsEnabled && deps.config.hedging);
    const remainderHomogeneous =
      remainderIsHomogeneous(state.orderedTargets, i, modelStr) &&
      // Earlier heterogeneous attempts can still be pending in a hedge.
      // Preserve suffix short-circuiting for serial dispatch.
      (!hedgeActive || state.orderedTargets.every((candidate) => candidate.modelStr === modelStr));
    const isOverflowFailure =
      result.status === 400 && isContextOverflowFailure(errorText, structuredError);
    // In heterogeneous combos, also short-circuit on context overflow when every
    // remaining target has a known context limit <= the failed target's limit
    // (or < estimatedInputTokens when available). Any remaining target with a
    // strictly larger known limit or an unknown limit preserves fallback.
    // Skip when hedging is active so an already-dispatched earlier sibling is not
    // prematurely abandoned.
    const hasRemainingLargerContextTarget =
      isOverflowFailure && !remainderHomogeneous && !hedgeActive
        ? hasRemainingTargetWithLargerContext({
            orderedTargets: state.orderedTargets,
            index: i,
            failedTarget: target,
            estimatedInputTokens: extractEstimatedInputTokensFromOverflowText(errorText),
          })
        : true;
    if (
      shouldAbortFallbackOnCodeBuddyRestriction(
        provider,
        result.status,
        errorText,
        structuredError?.code
      )
    ) {
      return stopCodeBuddyTargetsAfterRestriction({
        state,
        deps,
        index: i,
        modelStr,
        result,
        errorText,
        code: structuredError?.code,
      });
    }
    const isInputBoundFailure = shouldAbortOnInputBoundFailure({
      structuredError,
      remainderIsHomogeneous: remainderHomogeneous,
      errorText,
      status: result.status,
      hasRemainingLargerContextTarget,
    });
    if (isInputBoundFailure) {
      deps.log.warn(
        "COMBO",
        `Input-bound request failure from ${modelStr} — stopping combo and returning the refusal`
      );
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      // Terminal stop: the same input would fail identically on every account, so
      // the combo aborts instead of moving on — no fallback happened.
      return { ok: false, response: result };
    }
    const fallbackResult = checkFallbackError(
      result.status,
      errorText,
      0,
      protectedPriorityTarget ? rawModel : null,
      provider,
      result.headers,
      profile,
      structuredError,
      null,
      await resolveComboDailyReset(provider)
    );
    const { cooldownMs } = fallbackResult;
    // iid 271: surface the provider rate-limit subcode class on the call log, and raise a
    // greppable alert for a spend-cap refusal (the account stays parked for a day).
    if (fallbackResult.rateLimitClass) {
      noteResilienceAction({ rateLimitClass: fallbackResult.rateLimitClass });
      if (fallbackResult.haltRetry) {
        deps.log.warn(
          "RATE_LIMIT_SUBCODE",
          `spend cap reached on ${modelStr} — retries halted, connection parked`,
          {
            provider,
            connectionId: target.connectionId ?? null,
            code: structuredError?.code ?? null,
            cooldownMs,
          }
        );
      }
    }
    const targetFailure = applyComboTargetExhaustion(target, {
      result,
      fallbackResult,
      errorText,
      rawModel,
      isTokenLimitBreach,
      allAccountsRateLimited: false,
      requestScopedFailure: scopedFailure,
      sets: {
        exhaustedProviders: state.exhaustedProviders,
        exhaustedConnections: state.exhaustedConnections,
        transientRateLimitedProviders: state.transientRateLimitedProviders,
        opencodeGoPlanLimitedConnections: state.opencodeGoPlanLimitedConnections,
      },
      log: deps.log,
      tag: "COMBO",
      exhaustedLogLevel: "info",
      structuredError,
      upstreamErrorBody: errorBody,
    });
    const {
      target: targetWithConnection,
      providerExhausted,
      durableExhaustion,
      isModelScopedClaudeQuota,
      isConnectionScopedClaudeQuota,
      modelScopedClaudeCooldownMs,
      lockoutHintMs,
      lockoutHintVerified,
    } = targetFailure;
    // #6692: this connection was just classified as provider/connection-level
    // exhausted — if it's the currently sticky-bound one, release the pin now
    // rather than waiting for the next turn's lazy headroom/status recheck.
    // Record the durable exhaustion so the next set retry skips the same
    // provider or connection instead of replaying a dead call.
    if (durableExhaustion) {
      if (durableExhaustion.scope === "opencode_go_plan_limit") {
        (state.durableOpencodeGoPlanLimitedConnections ??= new Set()).add(
          `${durableExhaustion.provider}:${durableExhaustion.connectionId}`
        );
      } else if (durableExhaustion.scope === "connection") {
        (state.durableExhaustedConnections ??= new Set()).add(
          `${durableExhaustion.provider}:${durableExhaustion.connectionId}`
        );
      } else {
        (state.durableExhaustedProviders ??= new Set()).add(durableExhaustion.provider);
      }
    }
    deps.releaseStickyPinOnFailure(
      deps.sticky.messageHash,
      targetWithConnection.connectionId,
      targetWithConnection.modelStr,
      stepKeyOf(targetWithConnection.executionKey, targetWithConnection.connectionId)
    );
    if (
      providerExhausted ||
      state.exhaustedConnections.has(`${provider}:${targetWithConnection.connectionId}`) ||
      (provider && state.exhaustedProviders.has(provider))
    ) {
      deps.clearStaleLKGP(
        deps.combo.name,
        target.executionKey,
        deps.combo.id,
        deps.log,
        "COMBO",
        undefined,
        target
      );
    }

    // #2101: Prevent infinite fallback loops with 400 Bad Request errors that are genuinely
    // body-specific (malformed JSON, bad format, missing required fields).
    // These should NOT stop the combo:
    // - Context overflow: different models have different context windows
    // - Max_tokens / param errors: different models have different output limits
    // - Model access denied / "not supported": different providers serve different
    //   model sets — keep the model in the combo and try the next target (#5249).
    // Wrapper words like "invalid" / "bad request" still stop only when the text is
    // NOT model-scoped (e.g. "invalid message format").
    if (
      shouldSurfaceBodySpecific400({
        status: result.status,
        errorText,
        shouldFallback: fallbackResult.shouldFallback,
      })
    ) {
      deps.log.warn(
        "COMBO",
        `400 Bad Request with body-specific error detected on ${modelStr} — skipping fallback to other targets to prevent infinite loop`
      );
      // Record the failure and break to avoid trying other targets with the same bad request
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      state.lastError = errorText || String(result.status);
      state.comboErrors.push({
        model: modelStr,
        status: result.status,
        error: errorText || String(result.status),
        kind: classifyComboOutcome(result.status, errorText),
        code: structuredError?.code,
      });
      state.lastStatus = result.status;
      // Terminal stop ("stopping combo"): no later target is tried, so this is not
      // a fallback even when the failing target is not the first one.
      deps.log.warn("COMBO", `Model ${modelStr} failed with body-specific error, stopping combo`);
      deps.clearStaleLKGP(
        deps.combo.name,
        target.executionKey,
        deps.combo.id,
        deps.log,
        "COMBO",
        undefined,
        target
      );
      // #4279: surface the 400 via the {ok,response} contract so the OUTER
      // target loop resolves the combo and stops. A bare `break` here only
      // exits the inner retry loop; executeTarget then returns null, which
      // the outer loop treats as "this target produced nothing" and advances
      // to the next model — so the guard failed to stop fallback and a combo
      // of N body-rejecting targets tried all N. Mirrors the 499 path above.
      return { ok: false, response: result };
    }

    // Codex + ChatGPT account: "The '<model>' model is not supported when using Codex with a
    // ChatGPT account." would reach the generic branch below as a model-scoped 400, which locks
    // through lockModelIfPerModelQuota() → getModelLockKey() → getCodexModelScope(), i.e. the
    // whole `codex` quota family (every gpt-5* / spark model of the account) for an hour, for a
    // refusal that is only about ONE model on ONE plan. Intercept it first.
    if (
      provider === "codex" &&
      isCodexChatgptUnsupportedModelRejection({
        provider,
        status: result.status,
        model: rawModel,
        errorText,
      })
    ) {
      // Nothing is locked at this layer. The account loop (handleSingleModelChat) owns the
      // refusal: markAccountUnavailable() learns the exact-model lock, in memory and on the
      // connection row, when another codex account can take the request over. A raw refusal
      // that reaches the combo means no other account did, and Codex can return it between
      // successful calls on the same account, so a lock here would answer later requests locally.
    } else if (
      // A 400 that refuses the model ("The requested model is not supported" / "not
      // available for integrator") is permanent for THIS connection — the
      // account/integration will not gain support for the model mid-session.
      // Combo still advances to the next target immediately (unchanged,
      // preserves #5249's cross-provider fallback), but without a lockout
      // here the SAME dead model gets retried on every future, separate
      // request forever (observed: every auto-combo request wasted several
      // upstream 400s on the same GitHub models, all day). isModelLocked()
      // is checked before dispatch (see the pre-check above this loop), so
      // this lockout is honored on the next request.
      // A combo with a single target has no sibling to fall back to, so the lock would
      // only turn every later request into a local refusal for the whole hour, even after
      // the upstream serves the model again. Lock only when another target can take over.
      result.status === 400 &&
      isModelRefused400(errorText, rawModel) &&
      provider &&
      rawModel &&
      state.orderedTargets.length > 1 &&
      // #20266: once every codex account learned the exact-model rejection, the account loop
      // answers with credentialCooldownResponse()'s synthesized
      // `400 {"error":{...,"code":"model_not_supported"}}` ("The requested model is not
      // supported."). That text matches isModelRefused400(), so without this guard we would
      // re-read our own summary as upstream evidence and take the whole `codex` quota family
      // down for an hour — the exact trap the codex branch above removes. The structured code
      // is only ever produced by credentialCooldownResponse() (codexChatgptRejectionFlag /
      // copilotRejectionFlag), never by a raw upstream body.
      !(provider === "codex" && structuredError?.code === "model_not_supported")
    ) {
      lockModelIfPerModelQuota(
        provider,
        targetWithConnection.connectionId || "",
        rawModel,
        "model_capacity",
        60 * 60 * 1000 // 1h
      );
    }

    // Trigger shared provider circuit breaker for 5xx errors and connection failures. If the
    // next target is on the same provider, don't mark it failed (a different model may still
    // succeed) — #8376: EXCEPT a proxy-unreachable failure, which poisons every model alike.
    // G-02: when fallbackResult.skipProviderBreaker is set (embedded service supervisor outage
    // signalled via X-Omni-Fallback-Hint: connection_cooldown) apply cooldown only — never trip.
    const nextTarget = state.orderedTargets[i + 1];
    const sameProviderNext =
      typeof nextTarget?.provider === "string" && nextTarget.provider === provider;
    if (
      shouldRecordProviderBreakerFailure({
        isStreamReadinessFailure,
        isStreamEarlyEof,
        trackStreamReadinessInCircuitBreaker: resolveTrackStreamReadinessForProvider(
          deps.combo,
          deps.settings,
          provider,
          deps.config?.trackStreamReadinessInCircuitBreaker
        ),
        status: result.status,
        sameProviderNext,
        skipProviderBreaker: fallbackResult.skipProviderBreaker,
        requestScopedFailure: scopedFailure,
        error: errorText,
        isProxyUnreachable: structuredError?.code === "proxy_unreachable",
        providerCircuitOpen: isProviderCircuitOpenResult(result, errorText),
      }) &&
      // A graceful shutdown tears provider clients down under in-flight requests:
      // the resulting 5xx is evidence about OUR shutdown, not about provider
      // health. Opening the whole-provider circuit on it makes every later
      // request skip a healthy provider. A genuine upstream 5xx outside a
      // shutdown still trips the breaker exactly as before.
      !isDraining()
    ) {
      const isQueueTimeout =
        errorText.includes("RATE_LIMIT_QUEUE_TIMEOUT") ||
        errorText.includes("RATE_LIMIT_QUEUE_WEDGED");
      recordProviderFailure(provider, deps.log, targetWithConnection.connectionId, profile, {
        isQueueTimeout,
        isNetworkError: structuredError?.code === "proxy_unreachable",
        providerProbeSettled: isProviderProbeResponse(result),
      });
    }

    // Shared Vertex capacity is not this model's fault: no model lockout (auth.ts does the same).
    // handleChat hands the combo a client-safe body (no `status`, no `details`), so a retry
    // hint in the Retry-After header stands in for `details`.
    const vertexSharedCapacity = isVertexSharedCapacityResponse(
      provider,
      result.status,
      failure.bodyText,
      Boolean(result.headers?.get("retry-after"))
    );
    const quotaExhausted = isQuotaExhaustionFailure(failure, provider, rawModel, profile);
    recordQuotaExhaustionClassification(result, quotaExhausted);
    // Balance exhaustion is upstream truth about credits, and it outranks the
    // stored snapshot — which can be hours stale and still claim headroom. Mark
    // it so the next quota-weighted / fill-first draw stops preferring this
    // connection. Include HTTP 403: some upstreams signal durable wallet
    // exhaustion as 403 AUTHZ_INSUFFICIENT_BALANCE / "Insufficient account
    // balance" instead of 402 (#10966 classifier; same-request hop still
    // advances via the failure path below).
    if (
      quotaExhausted &&
      (result.status === 402 || result.status === 403) &&
      targetWithConnection.connectionId &&
      provider
    ) {
      markAccountExhaustedFromCredits(targetWithConnection.connectionId, provider);
    }
    state.observeFailure(quotaExhausted, target.executionKey);

    // Check if this is a transient error worth retrying on same model.
    // A token-limit 429 is terminal for the client — never retry it.
    if (isNoSameConnectionReplayResponse(result)) {
      state.failoverOnlyFailureSeen = true;
      (state.failoverOnlyTargets ??= new Set()).add(target.executionKey);
    }
    const isTransient =
      !isStreamReadinessFailure &&
      !isTokenLimitBreach &&
      // A custom node that gave no usable answer already had its connection excluded by the
      // account loop (#23766): retrying the same target would dial that connection again, so
      // move straight to the next key/target instead.
      !isNoSameConnectionReplayResponse(result) &&
      (!scopedFailure || isAccountSemaphoreCapacityFailure(structuredError)) &&
      [408, 429, 500, 502, 503, 504].includes(result.status);
    // failoverBeforeRetry means what it says: prefer the next sibling
    // target over hammering this one again. Without this check, a
    // transient error always re-hit the SAME model up to maxRetries
    // times regardless of the setting — config.failoverBeforeRetry was
    // threaded through to skipUpstreamRetry (a different, lower-level
    // retry mechanism) but never consulted here, so a rate-limited
    // model got maxRetries+1 back-to-back attempts on itself before
    // this loop's own fallback-to-next-target ever ran (#2417). Only
    // skip the same-model retry when `nextTarget` (computed above)
    // actually gives us somewhere to fail over to — with no sibling
    // left, skipping just burns the last attempt for nothing.
    //
    // #10217 round-4 fix: this guard reads `failoverBeforeRetryExplicit`
    // (opt-in only), NOT `config.failoverBeforeRetry` — that field
    // defaults to true for the separate skipUpstreamRetry mechanism
    // (see DEFAULT_COMBO_CONFIG comment in comboConfig.ts) and reading
    // it here would silently skip the same-model retry for every combo,
    // not just ones that explicitly opted in.
    if (
      retry < deps.maxRetries &&
      isTransient &&
      !providerExhausted &&
      (!deps.config.failoverBeforeRetryExplicit || !nextTarget)
    ) {
      // A model lockout only skips the same-model retry when a sibling target can
      // take over. On the last target there is nowhere to fail over to, so skipping
      // turns one transient blip into a combo failure (same reasoning as #2417).
      if (
        nextTarget &&
        !protectedPriorityTarget &&
        provider &&
        rawModel &&
        isModelLocked(provider, targetWithConnection.connectionId || "", rawModel)
      ) {
        deps.log.info("COMBO", `Skipping retry for ${modelStr} — model lockout active`);
        // Live incident (log id 1784457764961-73): earliestRetryAfter is already
        // captured above from THIS dispatch's own response, but lastStatus was
        // never recorded on this bail-out path — so once every target in the set
        // hit an existing lockout, lastStatus stayed null and the final `if
        // (!lastStatus)` check crystallized an immediate ALL_ACCOUNTS_INACTIVE 503
        // instead of ever reaching the `if (earliestRetryAfter)` cooldown-wait
        // decision below, even though a real 429 with a short (~1min) retry-after
        // was just observed. Recording it here mirrors the "done retrying" path.
        state.lastError = errorText || String(result.status);
        state.lastStatus = result.status;
        state.fallbackCount++;
        return null;
      }
      // Record model lockout immediately on the first transient failure —
      // once the model is cooling down, retrying it would waste an upstream
      // call and extend the cooldown via exponential backoff.
      // On the last target the lock is deferred to the "done retrying" path below:
      // recording it now would make the same-model retry fail locally at credential
      // selection instead of reaching the upstream.
      let lockoutRecorded = false;
      if (
        nextTarget &&
        !protectedPriorityTarget &&
        provider &&
        rawModel &&
        retry === 0 &&
        shouldRecordModelLockoutForComboFailure(scopedFailure, structuredError) &&
        !isConnectionScopedClaudeQuota &&
        !vertexSharedCapacity
      ) {
        const mlSettings = resolveModelLockoutSettings(deps.settings);
        if (mlSettings.enabled && mlSettings.errorCodes.includes(result.status)) {
          const lockout = recordTargetModelLockout(
            result,
            provider,
            targetWithConnection.connectionId || "",
            rawModel,
            classifyLockoutReason(result.status, errorText),
            result.status,
            mlSettings.baseCooldownMs,
            profile,
            {
              // #1308/#6863: honor a long upstream reset (e.g. "Resets in 160h") over
              // the short base cooldown / exponential backoff when present. #7940's
              // maxCooldownMs cap only applies to synthetic values — a verified
              // upstream reset (including a cached Claude reset) bypasses it.
              exactCooldownMs:
                modelScopedClaudeCooldownMs ?? selectLockoutCooldownMs(lockoutHintMs, mlSettings),
              maxCooldownMs: mlSettings.maxCooldownMs,
              // A 403 with no quota proof locks the exact model, not the quota
              // family — a restricted key/forbidden route must not park sibling
              // models of the same connection for the cooldown.
              scope: classifyLockoutScope(result.status, errorText),
              // Preserve authoritative structured/header resets; clamp body prose.
              exactCooldownIsUpstreamReset: lockoutHintVerified,
            }
          );
          // A connection that opted out of cooling records no lockout (cooldown 0).
          lockoutRecorded = lockout.cooldownMs > 0;
        }
      }
      if (lockoutRecorded) {
        deps.log.info("COMBO", `Skipping retry for ${modelStr} — model lockout active`);
        // Same fix as the already-locked branch above — this is the
        // first-failure lockout path, so lastStatus needs recording here too.
        state.lastError = errorText || String(result.status);
        state.lastStatus = result.status;
        state.fallbackCount++;
        return null;
      }
      continue; // Retry same model (transient error, no lockout recorded)
    }

    // Done retrying this model
    const protectedTargetTrust = state.targetFailureTrust.get(target.executionKey);
    if (
      protectedPriorityTarget &&
      result.status !== 413 &&
      !isContextOverflowFailure(errorText, structuredError) &&
      (!protectedTargetTrust?.observedFailure || !protectedTargetTrust.allObservedFailuresQuota)
    ) {
      recordComboRequest(deps.combo.name, modelStr, {
        success: false,
        latencyMs: Date.now() - deps.startTime,
        fallbackCount: state.fallbackCount,
        strategy: deps.strategy,
        target: toRecordedTarget(target),
      });
      state.recordedAttempts++;
      return { ok: false, response: result };
    }
    recordComboRequest(deps.combo.name, modelStr, {
      success: false,
      latencyMs: Date.now() - deps.startTime,
      fallbackCount: state.fallbackCount,
      strategy: deps.strategy,
      target: toRecordedTarget(target),
    });
    // LKGP (#919) mirror of the success-path set below: a just-failed target
    // must not keep re-pinning itself as the "last known good" choice for the
    // *next* separate request. Circuit breaker / model lockout deliberately
    // don't react to request-scoped failure classes (see scopedFailure below),
    // so nothing else clears this stale pin.
    deps.clearStaleLKGP(
      deps.combo.name,
      target.executionKey,
      deps.combo.id,
      deps.log,
      "COMBO",
      undefined,
      target
    );
    state.recordedAttempts++;
    state.lastError = errorText || String(result.status);
    state.comboErrors.push({
      model: modelStr,
      status: result.status,
      error: errorText || String(result.status),
      kind: classifyComboOutcome(result.status, errorText),
      code: structuredError?.code,
    });
    state.lastStatus = result.status;
    // Opt-in sub-budget for readiness-deadline failures
    // (OMNIROUTE_COMBO_MAX_DEADLINE_FAILURES). A stalled upstream fails the
    // readiness window (tens of seconds to minutes) on EVERY target, and each
    // rotation re-dispatches the full body — a few of them multiply user
    // latency and gateway memory while the global-attempts cap (calibrated
    // for fast failures) still has plenty of headroom. With the budget set,
    // exhausting it terminates the combo with a clean 504 instead of
    // rotating further targets. Unset (default) = disabled, zero change.
    // The exit itself happens below, AFTER the model-lockout and provider-
    // cooldown recording, so the target that exhausts the budget is charged
    // exactly like every earlier one.
    let deadlineFailureBudgetExhausted = 0;
    if (isReadinessDeadlineFailure(result.status, structuredError?.code)) {
      state.deadlineFailures++;
      const deadlineFailureBudget = clampDeadlineFailureBudget(
        process.env.OMNIROUTE_COMBO_MAX_DEADLINE_FAILURES
      );
      if (deadlineFailureBudget > 0 && state.deadlineFailures >= deadlineFailureBudget) {
        deadlineFailureBudgetExhausted = deadlineFailureBudget;
      }
    }
    state.fallbackCount++;
    // Wire combo failures into the resilience dashboard (model-level lockout)
    // alongside the provider-level cooldown below — they govern different scopes.
    if (
      provider &&
      rawModel &&
      shouldRecordModelLockoutForComboFailure(scopedFailure, structuredError) &&
      !isConnectionScopedClaudeQuota &&
      // #23854: the spent account is paused. A model lock would outlive "Clear cooldown".
      !isChatGPTSubscriptionSharingQuota(provider, result.status, errorText, errorBody) &&
      !vertexSharedCapacity
    ) {
      const mlSettings = resolveModelLockoutSettings(deps.settings);
      if (mlSettings.enabled && mlSettings.errorCodes.includes(result.status)) {
        recordTargetModelLockout(
          result,
          provider,
          targetWithConnection.connectionId || "",
          rawModel,
          classifyLockoutReason(result.status, errorText),
          result.status,
          mlSettings.baseCooldownMs,
          profile,
          {
            // #1308/#6863: honor a long upstream reset over base/exponential cooldown.
            // #7940's maxCooldownMs cap only applies to synthetic values — a verified
            // upstream reset (including a cached Claude reset) bypasses it.
            exactCooldownMs:
              modelScopedClaudeCooldownMs ?? selectLockoutCooldownMs(lockoutHintMs, mlSettings),
            maxCooldownMs: mlSettings.maxCooldownMs,
            // A 403 with no quota proof locks the exact model, not the quota
            // family — a restricted key/forbidden route must not park sibling
            // models of the same connection for the cooldown.
            scope: classifyLockoutScope(result.status, errorText),
            // Preserve authoritative structured/header resets; clamp body prose.
            exactCooldownIsUpstreamReset: lockoutHintVerified,
          }
        );
      }
    }
    deps.log.warn("COMBO", `Model ${modelStr} failed, trying next`, {
      status: result.status,
      errorBody: redactConnectionLabel(errorText),
    });

    // #5976: per-model-quota providers (Gemini, GitHub, etc.) multiplex models
    // behind one connection. A model-level 500 or 429 (RPM) must NOT cool down
    // the entire provider — sibling models may still succeed. Skip cooldown
    // recording for these providers on 500/429 errors so the next target can try.
    if (
      deps.resilienceSettings.providerCooldown.enabled &&
      provider &&
      provider !== "unknown" &&
      !scopedFailure &&
      !isModelScopedClaudeQuota &&
      !((result.status === 500 || result.status === 429) && hasPerModelQuota(provider, rawModel)) &&
      // Same rationale as the provider breaker above: a failure raised by our
      // own shutdown must not cool the provider down for every later request.
      !isDraining()
    ) {
      recordProviderCooldown(
        provider,
        targetWithConnection.connectionId ?? undefined,
        deps.resilienceSettings
      );
    }

    if (deadlineFailureBudgetExhausted > 0) {
      deps.log.warn(
        "COMBO",
        `Readiness-deadline failure budget (${deadlineFailureBudgetExhausted}) exhausted — terminating combo instead of rotating further targets`
      );
      return {
        ok: false,
        response: errorResponse(
          504,
          `Stream readiness deadline failed on ${state.deadlineFailures} targets — terminating to avoid amplifying a stalled upstream; retry shortly`
        ),
      };
    }

    const fallbackWaitMs =
      fallbackDelayMs > 0 && cooldownMs > 0 && cooldownMs <= MAX_FALLBACK_WAIT_MS
        ? Math.min(cooldownMs, fallbackDelayMs)
        : 0;
    if ([502, 503, 504].includes(result.status) && fallbackWaitMs > 0) {
      deps.log.debug?.("COMBO", `Waiting ${fallbackWaitMs}ms before fallback to next model`);
      await waitForCooldownAwareRetry(fallbackWaitMs, deps.signal);
      if (deps.signal?.aborted) {
        deps.log.info("COMBO", `Client disconnected during fallback wait — aborting`);
        return { ok: false, response: errorResponse(499, "Client disconnected") };
      }
    }

    return null;
  }
  return null;
}
