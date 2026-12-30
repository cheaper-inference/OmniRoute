/** Round-robin combo dispatcher. Lift-as-is from combo.ts. @internal */
import { isChatGPTSubscriptionSharingQuota } from "../accountFallback/chatgptSubscriptionQuota.ts";
import { createRoundRobinTrace } from "./roundRobinTrace.ts";
import { cloneForQuality } from "./preContentTransportFailure.ts";
import { isNoSameConnectionReplayResponse } from "../../utils/noReplayResponse.ts";
import {
  checkFallbackError,
  decayModelFailureCount,
  formatRetryAfter,
  getRuntimeProviderProfile,
  hasPerModelQuota,
  isModelLocked,
  recordProviderSuccess,
} from "../accountFallback.ts";
import {
  errorResponse,
  unavailableResponse,
  errorResponseWithComboDiagnostics,
  logRetryHintUnreadable,
  parseRetryAfterHeader,
  readProseRetryAfter,
} from "../../utils/error.ts";
import {
  buildRecoveryHint,
  buildAllTargetsCoolingDownResponse,
  type PreDispatchExclusion,
} from "./pinRecovery.ts";
import { buildContextBudgetResponse } from "./budgetExhaustion.ts";
import { isRefusedByQuotaShare, noteQuotaShareRefusal } from "./quotaShareRefusal.ts";
import { formatExhaustedConnectionKey } from "./comboDiagFormat.ts";
import { recordRoundRobinRequest, roundRobinExhaustedResponse } from "./roundRobinExhaustion.ts";
import { recordComboRequest, recordPersistedSkipBypass } from "../comboMetrics.ts";
import {
  expandComboSystemPromptIfPresent,
  resolveTargetFingerprint,
} from "../comboAgentMiddleware.ts";
import {
  resolveComboSetupConfig,
  resolveComboQueueDepth,
  isComboCooldownWaitEligible,
  resolveTrackStreamReadinessForProvider,
} from "../comboConfig.ts";
import { getHiddenModelsByProvider } from "@/models";
import * as semaphore from "../rateLimitSemaphore.ts";
import { getCircuitBreaker } from "../../../src/shared/utils/circuitBreaker";
import { parseModel } from "../model.ts";
import {
  applySessionStickiness,
  normalizeStickinessMessages,
  recordStickyBinding,
  clearStickyBindingsForCombo,
  resolveDisableSessionStickiness,
  stepKeyOf,
} from "./sessionStickiness.ts";
import { makeConnectionConcurrencyResolver } from "./concurrencyCaps.ts";
import { orderTargetsByEvalScores } from "../evalRouting.ts";
import {
  applyPromptCacheAffinity,
  expandPromptCacheAffinityTargets,
  findSameStepIndex,
  resolveOccupancySessionKey,
  resolvePromptCacheAffinityKey,
} from "./promptCacheAffinity.ts";
import {
  classifyComboOutcome,
  formatComboOutcomes,
  redactConnectionLabel,
  resolveComboTerminalStatus,
  resolveComboTerminalCode,
  type ComboErrorEntry,
} from "./comboErrorAggregation.ts";
import { resolveAndRecordPersistedCooldown } from "./persistedConnectionCooldown.ts";
import {
  recordSkippedConnectionCooldown,
  recordStatedWait,
  settleCreditsRefusal,
} from "./skippedConnectionCooldown.ts";
import { isProviderInCooldown, recordProviderCooldown } from "../providerCooldownTracker.ts";
import {
  resolveResilienceSettings,
  type ResilienceSettings,
} from "../../../src/lib/resilience/settings";
import { applyReasoningBufferToBody } from "../reasoningTokenBuffer.ts";
import type {
  ComboLike,
  ComboRetryAfter,
  ComboErrorBody,
  HandleRoundRobinOptions,
  ResolvedComboTarget,
} from "./types.ts";
import {
  MAX_RR_COUNTERS,
  advanceRrCounter,
  advanceRrCounterToServed,
  rrCounters,
  rrStickyTargets,
  getStickyRoundRobinStartIndex,
  recordStickyRoundRobinSuccess,
  resolveComboStickyRoundRobinLimit,
  rotateWithinVisionTiers,
} from "./rrState.ts";
import { expandTargetsForAllStrategies } from "./connectionAwareExpansion.ts";
import {
  validateResponseQuality,
  releaseQualityClone,
  releaseRejectedQualityResponse,
  toRetryAfterDisplayValue,
} from "./validateQuality.ts";
import { isTrustedEmptyTurn } from "./emptyTurnTrust.ts";
import { getEmptyTurnDiagnostics } from "../../utils/emptyTurnPolicy.ts";
import {
  AGENTIC_STALL_COMBO_REASON,
  agenticStallOutcome,
  isAgenticStallComboAttempt,
} from "./agenticStallFailover.ts";
import { holdAttemptResponse } from "./truncatedStreamFailover.ts";
import {
  MAX_FALLBACK_WAIT_MS,
  classifyQualityFailure,
  COMBO_LOOP_SAFETY_TIMEOUT_MS,
  isAllAccountsRateLimitedResponse,
  clampComboDepth,
  clampGlobalAttempts,
  isComboRequestScopedFailure as isScopedFailure,
  resolveDelayMs,
  comboModelNotFoundResponse,
  isStreamReadinessFailureErrorBody,
  isLocalKeyPolicyBreachErrorBody,
  isAccountSemaphoreCapacityFailure,
  isLocalQueueCapacityErrorBody,
  isLocalProcessPressureResponse,
  isProviderCircuitOpenResult,
  toRecordedTarget,
  getExhaustedTargetSkipReason,
  requestScopedReplayKey,
} from "./comboPredicates.ts";
import { waitOutPinnedRetryCooldown } from "./authorizedRetryWait.ts";
import { isInstanceDraining as isDraining } from "../../utils/drainStatus.ts";
import {
  handlePreContentStreamRetryUnlessQuota,
  isProviderSafetyStreamFailure,
  qualityValidationFailure,
} from "./executeTargetClassify.ts";
import {
  handleEmptyContentRetry,
  isEmptyContentResponse,
  isEarlyEofResponse,
} from "./emptyContentRetry.ts";
import { isEmptyStreamSiblingRecoveryEnabled } from "../streamRecovery.ts";
import { waitForCooldownAwareRetry } from "../../../src/sse/services/cooldownAwareRetry.ts";
import { getCachedProviderConnectionById } from "../../../src/lib/db/readCache.ts";
import {
  applyComboTargetExhaustion,
  markChatGPTSubscriptionSharingQuotaExhaustion,
} from "./targetExhaustion.ts";
import { isRetryAfterEligibleStatus } from "./unavailableRetryGate.ts";
import { isRecord } from "./comboData.ts";
import { createRRDashboardEvents, selectedConnectionIdOf } from "./rrDashboardEvents.ts";
import { attemptCompatRejectedFallback } from "./comboCompatFallback.ts";
import { applyRequestTagRouting } from "./autoStrategy.ts";
import { recordLkgpPin } from "./recordLkgpPin.ts";
import {
  expandProviderWildcardsInCombo,
  expandProviderWildcardsInCollection,
} from "./providerWildcard.ts";
import { resolveShadowTargets, scheduleShadowRouting } from "./shadowRouting.ts";
import {
  computeCompatRejectedTargets,
  deriveRequestCompatibilityRequirements,
  describeCapabilityFilterExhaustion,
  resolveTargetRequestCompatibility,
  partitionConfirmedVisionTargets,
  resolveComboTargets,
} from "./comboStructure.ts";
import { resolveOutputLimitPolicy } from "./outputLimitPolicy.ts";
import { releaseStickyPinOnFailure } from "./sessionStickiness.ts";
import { clearStaleLKGP } from "./staleLkgpClear.ts";
import { resolveComboDailyReset } from "./comboDailyResetClock.ts";
import { resolveTargetTokenLimit } from "./targetTokenLimit.ts";
import { isProviderProbeResponse } from "../../utils/providerProbeResult.ts";
import { recordLocalCircuitRefusal } from "./localCircuitRefusal.ts";
import { recordRoundRobinFailureTracking } from "./roundRobinBreaker.ts";

/**
 * Handle round-robin combo: each request goes to the next model in circular order.
 * Uses semaphore-based concurrency control with queue + rate-limit awareness.
 *
 * Flow:
 * 1. Pick target model via atomic counter (counter % models.length)
 * 2. Acquire semaphore slot (may queue if at max concurrency)
 * 3. Send request to target model
 * 4. On 429 → mark model rate-limited, try next model in rotation
 * 5. On semaphore timeout → fallback to next available model
 */
export async function handleRoundRobinCombo({
  body,
  invocationId,
  combo,
  handleSingleModel,
  isModelAvailable,
  log,
  settings,
  allCombos,
  signal,
  apiKeyAllowedConnections = null,
  nesting: _nesting = null,
  hiddenModelsByProvider = getHiddenModelsByProvider(),
  clientManagedResponsesContext: _clientManagedResponsesContext,
  deferContextOverflowWhenCompressible: _deferContextOverflowWhenCompressible = false,
  compressionExclusions: _compressionExclusions,
  sourceFormat = null,
  endpointPath: _endpointPath = null,
  requestHeaders: _requestHeaders = null,
  relayOptions,
  perTargetAdmission = null,
  heldAttempt = {},
  scheduleTime = Date.now(),
}: HandleRoundRobinOptions & { scheduleTime?: number }): Promise<Response> {
  const config = resolveComboSetupConfig(combo, settings);
  // #9158: clamp combo-level concurrency to a sane bound — a config carrying a
  // huge or negative value would otherwise open an unbounded semaphore and
  // flood targets (or deadlock at 0).
  const concurrency = Math.min(Math.max(config.concurrencyPerModel ?? 3, 1), 32);
  // Honor each target connection's own maxConcurrent ceiling (cached per dispatch)
  // so a low-concurrency subscription account is not flooded; falls back to the
  // combo-level concurrency when the connection has no positive cap.
  const resolveTargetConcurrency = makeConnectionConcurrencyResolver(concurrency);
  const queueTimeout = config.queueTimeoutMs ?? 30000;
  // #3872: pre-cascade queue depth — lower values fail over to the next combo member
  // sooner under concurrency saturation (0 = never queue). Default 20 (backward-compat).
  const queueDepth = resolveComboQueueDepth(config);
  const maxRetries = config.maxRetries ?? 1;
  const retryDelayMs = resolveDelayMs(config.retryDelayMs, 2000);
  const fallbackDelayMs = resolveDelayMs(config.fallbackDelayMs, 0);
  const reasoningTokenBufferEnabled = config.reasoningTokenBufferEnabled !== false;

  const resilienceSettings: ResilienceSettings = settings
    ? resolveResilienceSettings(settings)
    : resolveResilienceSettings(null);

  // #2562: Expand provider-wildcard steps before resolving targets.
  const rrExpandedCombo = await expandProviderWildcardsInCombo(combo);
  const rrExpandedAllCombos = allCombos
    ? Array.isArray(allCombos)
      ? await expandProviderWildcardsInCollection(allCombos as ComboLike[])
      : {
          ...allCombos,
          combos: await expandProviderWildcardsInCollection(
            ((allCombos as { combos?: ComboLike[] }).combos || []) as ComboLike[]
          ),
        }
    : allCombos;

  let orderedTargets = resolveComboTargets(
    rrExpandedCombo,
    rrExpandedAllCombos,
    clampComboDepth(config.maxComboDepth),
    hiddenModelsByProvider
  );
  // Connection-aware expansion is opt-in. RR runs outside
  // resolveComboTargetPipeline, so it wires the same stage here. Rotation
  // granularity becomes model x connection: rrStartIndex takes mod over the
  // expanded list, so each account occupies its own rotation slot.
  const expansionExclusions: PreDispatchExclusion[] = [];
  orderedTargets = await expandTargetsForAllStrategies({
    strategy: "round-robin",
    targets: orderedTargets,
    comboName: combo.name,
    config: combo.config,
    settings: settings as Record<string, unknown> | null | undefined,
    log,
    apiKeyAllowedConnectionIds: apiKeyAllowedConnections,
    exclusions: expansionExclusions,
  });
  // Classify at the expansion boundary: later filters may empty a surviving
  // pool for unrelated reasons and must retain their own error contracts.
  if (orderedTargets.length === 0) {
    const coolingDown = buildAllTargetsCoolingDownResponse(expansionExclusions);
    if (coolingDown) return coolingDown;
  }
  const tagFilteredTargets = await applyRequestTagRouting(orderedTargets, body, log);
  const evalRankedTargets = orderTargetsByEvalScores(tagFilteredTargets, config.evalRouting, log);
  // Align with the main/auto paths: combo config OR top-level settings (#8488 / #8494).
  const rrCompatFailOpen =
    (config as { compatFilterFailOpen?: unknown }).compatFilterFailOpen === true ||
    (settings as { compatFilterFailOpen?: unknown } | null | undefined)?.compatFilterFailOpen ===
      true;
  const compatibility = resolveTargetRequestCompatibility(
    evalRankedTargets,
    body,
    log,
    "Context-aware round-robin fallback",
    {
      failOpen: rrCompatFailOpen,
      ...resolveOutputLimitPolicy(config, settings, sourceFormat),
    }
  );
  // #6238: keep the targets the compat pre-filter rejected so they can serve as a
  // last-resort fallback tier. The pre-filter drops request-incompatible targets
  // BEFORE availability is known; if every compat-kept target then turns out to be
  // runtime-unavailable, we must reconsider these before returning 503, instead of
  // permanently dropping a compat-rejected-but-healthy provider.
  // Automatic cap fallback is intentionally restricted to its safe subset.
  let filteredTargets = compatibility.targets;
  const compatRejectedTargets = compatibility.usedAutomaticOutputCapFallback
    ? []
    : computeCompatRejectedTargets(evalRankedTargets, filteredTargets, body);
  let modelCount = filteredTargets.length;
  if (modelCount === 0) {
    const exhaustion = describeCapabilityFilterExhaustion(
      evalRankedTargets,
      body,
      rrExpandedCombo?.name || combo?.name
    );
    if (exhaustion) {
      return errorResponseWithComboDiagnostics(
        400,
        exhaustion.message,
        {
          poolSize: evalRankedTargets.length,
          attempted: 0,
          excluded: exhaustion.excluded,
          attemptOrder: [],
          terminalReason: exhaustion.terminalReason,
        },
        { code: "capability_mismatch", type: "invalid_request_error" }
      );
    }
    return comboModelNotFoundResponse("This model has no executable targets (round-robin)");
  }

  scheduleShadowRouting(
    combo,
    config,
    body,
    resolveShadowTargets(combo, config, allCombos, hiddenModelsByProvider, scheduleTime),
    handleSingleModel,
    isModelAvailable,
    "round-robin",
    log
  );

  // Sticky batch size at the combo level. A per-combo `stickyRoundRobinLimit` (in
  // combo.config, resolved through the cascade) overrides the global setting so one
  // combo can batch differently from the default. When the per-combo value is unset,
  // fall back to the global `stickyRoundRobinLimit` so the existing knob still controls
  // sticky batching for both account fallback and combo targets. Values <= 1 preserve
  // the historical one-request-per-target rotation.
  const perComboStickyLimit = (config as Record<string, unknown>).stickyRoundRobinLimit;
  const stickyLimit = resolveComboStickyRoundRobinLimit(
    perComboStickyLimit,
    settings as Record<string, unknown> | null
  );
  const stickyRoundRobinEnabled = stickyLimit > 1;
  // Exhaustion-aware sticky: if the currently sticky target is no longer
  // available (circuit breaker OPEN, provider cooldown, model lockout, or
  // isModelAvailable returns false), clear the sticky record so the rotation
  // starts at the counter position instead of probing a dead target.
  if (stickyRoundRobinEnabled) {
    const sticky = rrStickyTargets.get(combo.name);
    if (sticky) {
      const stickyTarget = filteredTargets.find(
        (target) => target.executionKey === sticky.executionKey
      );
      if (stickyTarget) {
        const rawModel = parseModel(stickyTarget.modelStr).model || stickyTarget.modelStr;
        const stickyAvailable =
          (!stickyTarget.provider ||
            getCircuitBreaker(stickyTarget.provider).getStatus().state !== "OPEN") &&
          !(
            resilienceSettings.providerCooldown.enabled &&
            Boolean(stickyTarget.provider && stickyTarget.provider !== "unknown") &&
            isProviderInCooldown(
              stickyTarget.provider,
              stickyTarget.connectionId ?? undefined,
              resilienceSettings
            )
          ) &&
          !(
            stickyTarget.provider &&
            rawModel &&
            isModelLocked(stickyTarget.provider, stickyTarget.connectionId || "", rawModel)
          ) &&
          (isModelAvailable
            ? (await isModelAvailable(stickyTarget.modelStr, stickyTarget)) === true
            : true);
        if (!stickyAvailable) {
          log.info(
            "COMBO-RR",
            `Clearing stale sticky target ${stickyTarget.modelStr} — unavailable`
          );
          rrStickyTargets.delete(combo.name);
        }
      }
    }
  }
  if (
    !rrCounters.has(combo.name) &&
    !rrStickyTargets.has(combo.name) &&
    rrCounters.size >= MAX_RR_COUNTERS
  ) {
    const oldest = rrCounters.keys().next().value;
    if (oldest !== undefined) {
      rrCounters.delete(oldest);
      rrStickyTargets.delete(oldest);
    }
  }
  // Ensure rrCounters has an entry for this combo so the eviction logic above
  // applies to both maps even when sticky round-robin is enabled (in which
  // case rrCounters isn't incremented per request).
  if (!rrCounters.has(combo.name)) {
    rrCounters.set(combo.name, 0);
  }
  const initialTargets = [...filteredTargets];
  const { startIndex, counter } = getStickyRoundRobinStartIndex(
    combo.name,
    initialTargets,
    stickyLimit
  );
  if (!stickyRoundRobinEnabled) {
    advanceRrCounter(combo.name, counter + 1);
  }

  // #3825: per-conversation session stickiness for round-robin. weighted/priority honor a
  // sticky connection via applySessionStickiness, but this RR handler returns before that
  // call — so sessionless RR combos rotated every turn, busting the upstream prompt-cache.
  // Reuse the SAME mechanism: start the rotation at the conversation's sticky connection
  // (the loop still falls through to the other targets on failure → failover preserved).
  // #6168: honor the session-stickiness opt-out here too, otherwise round-robin would
  // still pin the conversation even when the flag is set. Per-combo `config` overrides
  // the global `settings.disableSessionStickiness` fallback (default false).
  const disableSessionStickiness = resolveDisableSessionStickiness(
    config as Record<string, unknown> | null | undefined,
    settings as Record<string, unknown> | null | undefined
  );
  const rrAffinityEnabled = settings?.promptCacheAffinityEnabled !== false;
  if (rrAffinityEnabled && resolvePromptCacheAffinityKey(body)) {
    filteredTargets = await expandPromptCacheAffinityTargets(
      filteredTargets,
      apiKeyAllowedConnections
    );
    modelCount = filteredTargets.length;
  }
  if (disableSessionStickiness) {
    clearStickyBindingsForCombo(combo.name);
  }
  const _rrSessionSticky = disableSessionStickiness
    ? ({ targets: filteredTargets, messageHash: null, stuck: false } as const)
    : await applySessionStickiness(
        filteredTargets,
        // #7270: normalize both wire shapes (.messages / Responses-API .input) so RR
        // stickiness engages on the /v1/responses surface, not just Chat Completions.
        normalizeStickinessMessages(body as { messages?: unknown; input?: unknown }),
        combo.name,
        // One conversation, one pin: an explicit session id keeps independent
        // sessions with the same opening apart.
        {
          sessionKey: relayOptions?.occupancySessionKey ?? null,
          callerScope: relayOptions?.apiKeyId ?? null,
        }
      );
  const rrAffinity = applyPromptCacheAffinity(
    filteredTargets,
    body,
    rrAffinityEnabled,
    "model",
    resolveOccupancySessionKey(relayOptions)
  );
  if (rrAffinity.applied) {
    const stickyFirst = _rrSessionSticky.stuck ? _rrSessionSticky.targets[0] : null;
    if (stickyFirst) {
      // The sticky head can be a copy of a target the affinity list still holds: compare the
      // expanded identity, not the object, or the same step is dispatched twice.
      const isSameTarget = (target: ResolvedComboTarget): boolean =>
        target === stickyFirst ||
        (target.executionKey === stickyFirst.executionKey &&
          target.connectionId === stickyFirst.connectionId);
      filteredTargets = [stickyFirst, ...rrAffinity.targets.filter((t) => !isSameTarget(t))];
    } else {
      filteredTargets = rrAffinity.targets;
    }
    modelCount = filteredTargets.length;
    log.debug?.("COMBO-RR", "Prompt-cache affinity applied", {
      source: rrAffinity.source,
      fingerprint: rrAffinity.fingerprint,
      targetCount: filteredTargets.length,
    });
  }
  const scheduledTarget = initialTargets[startIndex % initialTargets.length];
  let rrStartIndex = scheduledTarget
    ? findSameStepIndex(filteredTargets, scheduledTarget)
    : startIndex % filteredTargets.length;
  if (rrStartIndex < 0) {
    rrStartIndex = startIndex % filteredTargets.length;
  }
  if (_rrSessionSticky.stuck) {
    // Several models can share an account. Start at the exact eligible target.
    // The sticky result may carry a copy of the target (a provider-level pin that only
    // adds `stickyPreferredConnectionId`), which identity lookup cannot find: fall back to
    // the step identity and install that copy so the preference reaches dispatch.
    const stickyHead = _rrSessionSticky.targets[0];
    let stickyIdx = filteredTargets.indexOf(stickyHead);
    if (stickyIdx < 0) {
      // The head can be a copy (provider-level pin) or an expanded sibling. Match the expanded
      // key exactly: step ids may contain "@", so a prefix test could take another step's slot.
      const pinned = stickyHead.stickyPreferredConnectionId;
      stickyIdx = pinned
        ? filteredTargets.findIndex(
            (target) => target.executionKey === `${stickyHead.executionKey}@${pinned}`
          )
        : -1;
      if (stickyIdx < 0) {
        stickyIdx = filteredTargets.findIndex(
          (target) => target.executionKey === stickyHead.executionKey
        );
      }
      if (stickyIdx >= 0) {
        filteredTargets = filteredTargets.map((target, index) =>
          index === stickyIdx ? stickyHead : target
        );
      }
    }
    if (stickyIdx >= 0) rrStartIndex = stickyIdx;
  }

  // #17289: unknown-vision targets are a last resort for image requests. Rotating
  // the whole filtered list would hand them a share of the traffic, so rotate
  // WITHIN the confirmed tier and only fall through to the unknown tier after it.
  // The partition is stable (a no-op unless prompt-cache affinity reordered the
  // list), and the start index follows the target it pointed at.
  const rrVisionTiers = partitionConfirmedVisionTargets(
    filteredTargets,
    deriveRequestCompatibilityRequirements(body)
  );
  const rrConfirmedCount = rrVisionTiers.confirmedCount;
  if (rrConfirmedCount > 0) {
    const pivot = filteredTargets[rrStartIndex % modelCount];
    filteredTargets = rrVisionTiers.targets;
    rrStartIndex = Math.max(0, filteredTargets.indexOf(pivot));
  }
  const rrTargetIndexAt = (offset: number): number =>
    rotateWithinVisionTiers(offset, rrStartIndex, modelCount, rrConfirmedCount);

  const clientRequestedStream = body?.stream === true;
  const startTime = Date.now();
  let lastError: string | null = null;
  let lastStatus: number | null = null;
  let earliestRetryAfter: ComboRetryAfter | null = null;
  let globalAttempts = 0;
  // Number of ordered targets abandoned before the one that serves this
  // request — equals the winning model's offset and the
  // `X-OmniRoute-Fallback-Attempts` header. The first model counts too:
  // abandoning it *is* the first fallback.
  let fallbackCount = 0;
  let recordedAttempts = 0;
  // #10314: per-target outcome accumulator for the round-robin twin so the
  // terminal message lists each distinct reason separately (see the quality path
  // and the "Done with this model" path below), mirroring handleComboChat.
  const rrOutcomes: Array<ComboErrorEntry> = [];
  // When the other accounts are back. It only settles an account's size refusal at the end.
  const rrWaits: {
    skippedConnectionCooldownUntil?: number;
    earliestRetryAfter: ComboRetryAfter | null;
  } = { earliestRetryAfter: null };

  const trace = createRoundRobinTrace(invocationId);
  // The loop's finally is not the end of the function: a compat-rejected target can still
  // serve the request afterwards. Finalize where every exit has already run, so that
  // dispatch — and the targets skipped on the way to it — are in the record.
  // The compat-rejected set can still serve the request, so its targets belong to the same
  // candidate list: otherwise the trace would show a request that dispatched nothing.
  const traceTargets = () =>
    [...filteredTargets, ...compatRejectedTargets].map((t) => ({
      executionKey: t.executionKey,
      modelStr: t.modelStr,
    }));
  let loopExhausted = false;
  const finalizeTrace = () => trace.finalize(traceTargets());
  // #11134: operator-configurable shared attempt budget (clamped to the hard
  // cap). Defaults to MAX_GLOBAL_ATTEMPTS when unset.
  const maxGlobalAttempts = clampGlobalAttempts(config.maxGlobalAttempts);
  // #16438 opt-in (EMPTY_STREAM_SIBLING_RECOVERY_ENABLED): empty_content sibling retry,
  // abort-aware retry delay and the early-EOF provider-cooldown skip. Off = release path.
  const emptyStreamSiblingRecovery = isEmptyStreamSiblingRecoveryEnabled();
  const preContentTransportRecovery =
    clientRequestedStream && resilienceSettings.streamRecovery.enabled === true;
  let encounteredTransportReadFailure = false;
  const clientGone = () =>
    (emptyStreamSiblingRecovery || preContentTransportRecovery) && signal?.aborted === true;

  const retryEmptyContent = ({
    response,
    errorText,
    modelStr,
    retry,
    target,
  }: {
    response: Response;
    errorText: string;
    modelStr: string;
    retry: number;
    target: (typeof filteredTargets)[number];
  }) => {
    const state = {
      comboErrors: rrOutcomes,
      fallbackCount,
      lastError,
      lastStatus,
      observeFailure: (_quotaExhausted: boolean, _executionKey?: string) => {},
      recordedAttempts,
    };
    const outcome = handleEmptyContentRetry({
      response,
      errorText,
      modelStr,
      retry,
      protectedPriorityTarget: false,
      target,
      state,
      deps: {
        maxRetries,
        signal,
        combo,
        strategy: "round-robin",
        startTime,
        sticky: _rrSessionSticky,
        releaseStickyPinOnFailure,
      },
    });
    fallbackCount = state.fallbackCount;
    lastError = state.lastError;
    lastStatus = state.lastStatus;
    recordedAttempts = state.recordedAttempts;
    return outcome;
  };

  // G4 (silent-stop fix): round-robin has NO global timeout — a hung model
  // (per-model timeout disabled via targetTimeoutMs: 0) would freeze the request
  // forever with no response. Safety promise + timer bound the whole loop; when
  // it fires, rrExpired flips and every subsequent model attempt short-circuits
  // to the 504. Cleaned up in the loop's finally.
  const rrConfiguredTimeoutMs = (config as { comboTimeoutMs?: number }).comboTimeoutMs ?? 0;
  const rrLoopSafetyMs =
    rrConfiguredTimeoutMs > 0 ? rrConfiguredTimeoutMs : COMBO_LOOP_SAFETY_TIMEOUT_MS;
  let rrExpired = false;
  // Aborts an in-flight same-target cooldown wait when the safety deadline fires.
  const rrDeadline = new AbortController();
  // Same-target retries share one comboCooldownWait budget per request, as in the
  // priority loop (resolveRetryCooldownWait).
  const rrRetryCooldownWait = {
    attempt: { current: 0 },
    budgetLeftMs: { current: resilienceSettings.comboCooldownWait?.budgetMs ?? 0 },
    deadline: startTime + rrLoopSafetyMs,
  };
  // The failure being retried has usually just persisted a short cooldown on the pinned
  // connection; wait it out so the retry reaches the upstream instead of being refused
  // locally at credential selection. A cooldown too long to wait moves on to the next target.
  const rrRetryCanDispatch = async (
    retryTarget: { modelStr: string; connectionId?: string | null },
    allowRateLimitedConnection: boolean
  ) => {
    const pinned = await waitOutPinnedRetryCooldown({
      target: retryTarget,
      // The per-combo comboCooldownWaitEnabled:false opt-out applies here too.
      settings: isComboCooldownWaitEligible(
        "round-robin",
        resilienceSettings.comboCooldownWait,
        config
      )
        ? resilienceSettings.comboCooldownWait
        : undefined,
      cooldownWait: rrRetryCooldownWait,
      allowRateLimitedConnection,
      signal: signal ? AbortSignal.any([signal, rrDeadline.signal]) : rrDeadline.signal,
      isExpired: () => rrExpired,
      // The retry still sleeps retryDelayMs before dispatch.
      graceMs: retryDelayMs,
    });
    if (pinned.outcome === "dispatch") return true;
    // The safety deadline is terminal: never authorize another attempt after it.
    if (rrExpired) return false;
    // A client abort keeps flowing through this loop's own checks (release behavior);
    // a cooldown too long to wait out ends the same-target retries.
    if (pinned.outcome === "aborted") return true;
    log.info("COMBO-RR", pinned.reason);
    return false;
  };
  let rrLoopSafetyTimer: ReturnType<typeof setTimeout> | null = null;
  let rrResolveSafety: ((res: Response) => void) | null = null;
  const rrSafetyPromise = new Promise<Response>((resolve) => {
    rrResolveSafety = resolve;
  });
  rrLoopSafetyTimer = setTimeout(() => {
    rrExpired = true;
    rrDeadline.abort();
    log.warn(
      "COMBO-RR",
      `Round-robin loop exceeded ${rrLoopSafetyMs}ms without a terminal response — force-terminating`
    );
    rrResolveSafety?.(
      errorResponse(
        504,
        `Round-robin combo exceeded ${rrLoopSafetyMs}ms without a terminal response`
      )
    );
  }, rrLoopSafetyMs);
  rrLoopSafetyTimer.unref?.();

  // #1731: Per-request in-memory set of providers whose quota is fully exhausted.
  // When a target returns a quota-exhausted 429, remaining targets from the same
  // provider are skipped to avoid the cascade through N same-provider targets.
  const exhaustedProviders = new Set<string>();
  const exhaustedConnections = new Set<string>();
  const transientRateLimitedProviders = new Set<string>();
  const quotaShareRefusals = new Set<string>();
  const rejectedModelKeys = new Set<string>(); // same-model targets after a request-scoped refusal

  // Try each model starting from the round-robin target
  try {
    for (let offset = 0; offset < modelCount; offset++) {
      if (clientGone()) return errorResponse(499, "Client disconnected");
      // G4: stop launching new work once the safety timer fired.
      if (rrExpired) break;
      const modelIndex = rrTargetIndexAt(offset);
      const target = filteredTargets[modelIndex];
      const modelStr = target.modelStr;
      const provider = target.provider;
      if (rejectedModelKeys.has(requestScopedReplayKey(modelStr))) {
        trace.skip(target, modelStr, "request_exhaustion");
        log.info("COMBO-RR", `Skipping ${modelStr} — same request already refused request-scoped`);
        fallbackCount++;
        continue;
      }
      const rrEvents = createRRDashboardEvents(
        combo.name,
        modelIndex,
        provider,
        modelStr,
        target.connectionId
      );
      const profile = await getRuntimeProviderProfile(provider);
      const semaphoreKey = `combo:${combo.name}:${target.executionKey}`;
      let allowRateLimitedConnection =
        Boolean(provider && provider !== "unknown") && transientRateLimitedProviders.has(provider);
      if (allowRateLimitedConnection && target.connectionId) {
        const persistedSkip = await resolveAndRecordPersistedCooldown(
          rrWaits,
          target,
          (id) => getCachedProviderConnectionById(id),
          allowRateLimitedConnection
        );
        if (persistedSkip) {
          trace.skip(target, modelStr, "provider_cooldown");
          log.info("COMBO-RR", persistedSkip);
          clearStaleLKGP(
            combo.name,
            target.executionKey,
            combo.id,
            log,
            "COMBO-RR",
            undefined,
            target
          );
          fallbackCount++;
          continue;
        }
        recordPersistedSkipBypass(combo.name);
      }
      const targetForAttempt = allowRateLimitedConnection
        ? { ...target, allowRateLimitedConnection: true, fallbackAttempts: offset }
        : { ...target, fallbackAttempts: offset };

      // Pre-check availability
      if (isModelAvailable) {
        const available = await isModelAvailable(modelStr, targetForAttempt);
        if (available !== true) {
          recordSkippedConnectionCooldown(rrWaits, available);
          trace.skip(target, modelStr, "availability");
          log.debug?.(
            "COMBO-RR",
            `Skipping ${modelStr} — no credentials available or model excluded`
          );
          clearStaleLKGP(
            combo.name,
            target.executionKey,
            combo.id,
            log,
            "COMBO-RR",
            undefined,
            target
          );
          fallbackCount++;
          continue;
        }
      }

      if (
        resilienceSettings.providerCooldown.enabled &&
        Boolean(provider && provider !== "unknown") &&
        isProviderInCooldown(
          provider,
          target.connectionId as string | undefined,
          resilienceSettings
        )
      ) {
        trace.skip(target, modelStr, "provider_cooldown");
        log.info("COMBO-RR", `Skipping ${modelStr} — provider ${provider} in global cooldown`);
        clearStaleLKGP(
          combo.name,
          target.executionKey,
          combo.id,
          log,
          "COMBO-RR",
          undefined,
          target
        );
        fallbackCount++;
        continue;
      }

      // #1731 / #1731v2: skip targets already known-exhausted this request (shared predicate).
      const exhaustedSkip = getExhaustedTargetSkipReason(
        target,
        exhaustedProviders,
        exhaustedConnections
      );
      if (exhaustedSkip) {
        trace.skip(target, modelStr, "request_exhaustion");
        log.info("COMBO-RR", exhaustedSkip);
        clearStaleLKGP(
          combo.name,
          target.executionKey,
          combo.id,
          log,
          "COMBO-RR",
          undefined,
          target
        );
        fallbackCount++;
        continue;
      }

      if (isRefusedByQuotaShare(target, quotaShareRefusals)) {
        trace.skip(target, modelStr, "request_exhaustion");
        log.info("COMBO-RR", `Skipping ${modelStr}: Quota Share refused its connection`);
        fallbackCount++;
        continue;
      }

      // #9654 Wave 2: per-target lane-aware admission probe (see executeTarget
      // for the full contract — strictly non-blocking, lanes-off no-op).
      if (
        perTargetAdmission &&
        !(await perTargetAdmission({ modelStr, executionKey: target.executionKey, body }))
      ) {
        trace.skip(target, modelStr, "admission_lane");
        log.info("COMBO-RR", `Skipping ${modelStr} — admission lane full (#9654)`);
        fallbackCount++;
        continue;
      }

      // Acquire semaphore slot (may wait in queue). Honor the connection's own
      // maxConcurrent cap when set; else fall back to the combo-level concurrency.
      const targetConcurrency = await resolveTargetConcurrency(target.connectionId);
      let release: () => void;
      try {
        release = await semaphore.acquire(semaphoreKey, {
          maxConcurrency: targetConcurrency,
          timeoutMs: queueTimeout,
          maxQueueSize: queueDepth,
        });
      } catch (err) {
        const errCode = isRecord(err) && typeof err.code === "string" ? err.code : null;
        if (errCode === "SEMAPHORE_TIMEOUT" || errCode === "SEMAPHORE_QUEUE_FULL") {
          // Blocked by the concurrency gate, not by upstream: without this the
          // target would fall through to not_reached and read as never visited.
          trace.skip(target, modelStr, "concurrency_cap");
          log.warn(
            "COMBO-RR",
            `Semaphore ${errCode === "SEMAPHORE_QUEUE_FULL" ? "queue full" : "timeout"} for ${modelStr}, trying next model`
          );
          fallbackCount++;
          continue;
        }
        throw err;
      }

      // Retry loop within this model
      let emptyTurnConnectionId: string | null = null;
      try {
        for (let retry = 0; retry <= maxRetries; retry++) {
          if (clientGone()) return errorResponse(499, "Client disconnected");
          globalAttempts++;
          if (globalAttempts > maxGlobalAttempts) {
            log.warn(
              "COMBO-RR",
              `Maximum combo attempts (${maxGlobalAttempts}) exceeded. Terminating loop to prevent runaway requests.`
            );
            return buildContextBudgetResponse(lastError, rrOutcomes, {
              poolSize: modelCount,
              attempted: globalAttempts,
              excluded: [
                ...[...exhaustedProviders].map((p) => ({ provider: p, reason: "exhausted" })),
                ...[...exhaustedConnections].map((c) => formatExhaustedConnectionKey(String(c))),
              ],
              attemptOrder: rrOutcomes.map((o) => ({
                provider: o.model.split("/")[0] || "unknown",
                model: o.model,
              })),
              terminalReason: "max_attempts_exceeded",
              recovery: buildRecoveryHint("max_attempts_exceeded"),
            });
          }
          if (retry === 0) trace.dispatched(target, modelStr);
          if (retry > 0) {
            log.info(
              "COMBO-RR",
              `Retrying ${modelStr} in ${retryDelayMs}ms (attempt ${retry + 1}/${maxRetries + 1})`
            );
            // Every retry delay ends at the safety deadline. Only the transport-read and
            // empty-stream recovery paths also end it on a client abort (release behavior).
            await waitForCooldownAwareRetry(
              retryDelayMs,
              (encounteredTransportReadFailure || emptyStreamSiblingRecovery) && signal
                ? AbortSignal.any([signal, rrDeadline.signal])
                : rrDeadline.signal
            );
            if (clientGone()) return errorResponse(499, "Client disconnected");
            // The safety deadline may fire during the delay: dispatch nothing after it.
            if (rrExpired) break;
          }

          log.info(
            "COMBO-RR",
            `[RR #${counter}] → ${modelStr}${offset > 0 ? ` (fallback +${offset})` : ""}${retry > 0 ? ` (retry ${retry})` : ""}`
          );

          // Issue #3587: Reasoning models can spend the whole output budget on
          // reasoning. Apply any safe buffer to a per-attempt copy so round-robin
          // retries never compound across models.
          // #7847: UNCONDITIONAL — copying only when the buffer changed max_tokens left every
          // other attempt sharing the caller's object, leaking chatCore's `body.model` forward.
          let attemptBody = { ...(body as Record<string, unknown>) } as typeof body;
          {
            const bodyRecord = attemptBody as Record<string, unknown>;
            const buffered = applyReasoningBufferToBody(bodyRecord, modelStr, {
              enabled: reasoningTokenBufferEnabled,
            });
            if (buffered && buffered.buffered !== buffered.current) {
              // Safe to have written in place: bodyRecord is the per-attempt copy above.
              log.info(
                "COMBO-RR",
                `Reasoning model ${modelStr}: adjusted ${buffered.field} ${buffered.current} -> ${buffered.buffered}`
              );
            }
          }

          // #5501: combo system_message template expansion per target (same gate
          // as the main iteration loop — round-robin branches here, not executeTarget).
          attemptBody = expandComboSystemPromptIfPresent(attemptBody, combo, {
            modelId: modelStr,
            providerId: provider !== "unknown" ? provider : "",
            account:
              typeof target.label === "string" && target.label.trim().length > 0
                ? target.label.trim()
                : "",
            fingerprint: resolveTargetFingerprint(target) ?? "",
          });

          if (preContentTransportRecovery && signal?.aborted)
            return errorResponse(499, "Client disconnected");
          rrEvents.attempt();
          const result = await Promise.race([
            handleSingleModel(attemptBody, modelStr, {
              ...targetForAttempt,
              ...(targetForAttempt.stickyConnection === true
                ? { comboStickyConnection: true }
                : {}),
              emptyTurnConnectionId,
              effectiveComboStrategy: "round-robin",
              failoverBeforeRetry: config.failoverBeforeRetry,
            }),
            rrSafetyPromise,
          ]);
          // No provider was called when Quota Share refused this key first: not an attempt (#24540).
          if (noteQuotaShareRefusal(result, target, quotaShareRefusals)) globalAttempts--;
          if (preContentTransportRecovery && signal?.aborted) {
            releaseRejectedQualityResponse(result, result);
            return errorResponse(499, "Client disconnected");
          }
          if (rrExpired) return result; // G4: safety timer won — stop everything

          // Quota-aware scheduling: reserve the estimated budget for this
          // dispatch (opt-in, same env gate as the pre-request check). Best-effort
          // and non-blocking — recording must never break the request path.
          if (
            process.env.OMNIROUTE_QUOTA_AWARE_ROUTING === "1" &&
            target.connectionId &&
            attemptBody &&
            typeof attemptBody === "object"
          ) {
            try {
              const { reserveQuota } = await import("../../../src/lib/quota/quotaScheduler.ts");
              reserveQuota(target.connectionId, modelStr, attemptBody as Record<string, unknown>, {
                tokenLimit: await resolveTargetTokenLimit(target),
              });
            } catch {
              // best-effort only
            }
          }

          // Success — validate response quality before returning
          if (result.ok) {
            const rrClone = cloneForQuality(result);
            const quality = await validateResponseQuality(
              rrClone,
              clientRequestedStream,
              log,
              config.responseValidation,
              preContentTransportRecovery ? signal : null,
              await isTrustedEmptyTurn(provider, result, targetForAttempt.connectionId),
              preContentTransportRecovery
            );
            releaseQualityClone(rrClone, result, quality);
            if (preContentTransportRecovery && signal?.aborted) {
              void quality.clonedResponse?.body?.cancel().catch(() => {});
              releaseRejectedQualityResponse(rrClone, result);
              return errorResponse(499, "Client disconnected");
            }
            encounteredTransportReadFailure ||=
              quality.upstreamFailure?.transportReadFailure === true;
            if (!quality.valid) {
              releaseRejectedQualityResponse(rrClone, result);
              log.warn(
                "COMBO-RR",
                `${modelStr} returned 200 but failed quality check: ${quality.reason}; ` +
                  `detector=combo-quality native=${JSON.stringify(getEmptyTurnDiagnostics(result))}`
              );
              // #6692: same rationale as handleComboChat's quality-fail branch —
              // a quality-rejected 200 never marks the connection row unhealthy,
              // so release the sticky pin here rather than on the next turn.
              {
                const rrSelectedConnectionId =
                  result.headers?.get("X-OmniRoute-Selected-Connection-Id") ||
                  result.headers?.get("x-omniroute-selected-connection-id") ||
                  undefined;
                releaseStickyPinOnFailure(
                  _rrSessionSticky.messageHash,
                  rrSelectedConnectionId || target.connectionId,
                  modelStr,
                  stepKeyOf(target.executionKey, target.connectionId)
                );
              }
              rrEvents.failed(
                `Quality: ${quality.reason}`,
                Date.now() - startTime,
                selectedConnectionIdOf(result)
              );
              // #17049: an in-stream provider safety stop is terminal for the whole combo.
              if (isProviderSafetyStreamFailure(quality)) {
                recordComboRequest(combo.name, modelStr, {
                  success: false,
                  latencyMs: Date.now() - startTime,
                  fallbackCount,
                  strategy: "round-robin",
                  target: toRecordedTarget(target),
                });
                return qualityValidationFailure(quality).response;
              }
              if (emptyStreamSiblingRecovery && quality.upstreamFailure?.emptyContent) {
                const emptyContentRetry = retryEmptyContent({
                  response: new Response(null, {
                    status: quality.upstreamFailure.status,
                    headers: result.headers,
                  }),
                  errorText:
                    quality.upstreamFailure.message ||
                    quality.reason ||
                    "Provider returned empty content",
                  modelStr,
                  retry,
                  target,
                });
                emptyTurnConnectionId = emptyContentRetry.connectionId;
                if (emptyContentRetry.shouldRetry) continue;
                break;
              }
              recordComboRequest(combo.name, modelStr, {
                success: false,
                latencyMs: Date.now() - startTime,
                fallbackCount,
                strategy: "round-robin",
                target: toRecordedTarget(target),
              });
              recordedAttempts++;
              // Fix #1707: Set terminal state so the fallback doesn't emit
              // misleading ALL_ACCOUNTS_INACTIVE when the real issue is quality.
              const qualityFailure = classifyQualityFailure(quality);
              // #23854: a ChatGPT Subscription Sharing quota error frame in a
              // 200 stream exhausts the connection for the remaining legs.
              const chatGptQuotaFailure = markChatGPTSubscriptionSharingQuotaExhaustion(
                {
                  provider,
                  connectionId: selectedConnectionIdOf(result) || target.connectionId,
                },
                {
                  status: quality.upstreamFailure?.status ?? qualityFailure.status,
                  errorText: quality.upstreamFailure?.message ?? quality.reason ?? "",
                  structuredError: quality.upstreamFailure,
                  sets: {
                    exhaustedProviders,
                    exhaustedConnections,
                    transientRateLimitedProviders,
                  },
                  log,
                  tag: "COMBO-RR",
                }
              );
              if (qualityFailure.requestScoped)
                rejectedModelKeys.add(requestScopedReplayKey(modelStr));
              lastError = `Upstream response failed quality validation: ${quality.reason}`;
              lastStatus = qualityFailure.status;
              rrOutcomes.push({
                model: modelStr,
                status: qualityFailure.status,
                error: quality.reason || "upstream response failed quality validation",
                kind: qualityFailure.kind,
              });
              if (
                handlePreContentStreamRetryUnlessQuota(
                  quality,
                  retry,
                  { maxRetries, signal, log },
                  modelStr,
                  chatGptQuotaFailure
                )
              )
                continue;
              fallbackCount++;
              break; // move to next model
            }
            // #13954 (opt-in): same contract as the priority loop (agenticStallFailover.ts).
            if (
              await isAgenticStallComboAttempt({
                body,
                result,
                modelStr,
                hasNextTarget: offset + 1 < modelCount,
                log,
              })
            ) {
              log.warn("COMBO-RR", `${modelStr} ${AGENTIC_STALL_COMBO_REASON}`);
              rrEvents.failed(AGENTIC_STALL_COMBO_REASON, Date.now() - startTime);
              recordComboRequest(combo.name, modelStr, {
                success: false,
                latencyMs: Date.now() - startTime,
                fallbackCount,
                strategy: "round-robin",
                target: toRecordedTarget(target),
              });
              recordedAttempts++;
              lastError = AGENTIC_STALL_COMBO_REASON;
              lastStatus = 502;
              rrOutcomes.push(agenticStallOutcome(modelStr));
              holdAttemptResponse(heldAttempt, result);
              fallbackCount++;
              break; // move to next model
            }
            const latencyMs = Date.now() - startTime;
            log.info(
              "COMBO-RR",
              `${modelStr} succeeded (${latencyMs}ms, ${fallbackCount} fallbacks)`
            );
            rrEvents.succeeded(latencyMs, selectedConnectionIdOf(result));
            recordComboRequest(combo.name, modelStr, {
              success: true,
              latencyMs,
              fallbackCount,
              strategy: "round-robin",
              target: toRecordedTarget(target),
            });
            recordedAttempts++;

            const selectedConnectionId =
              result.headers?.get("X-OmniRoute-Selected-Connection-Id") ||
              result.headers?.get("x-omniroute-selected-connection-id") ||
              undefined;
            const effectiveConnectionId = selectedConnectionId || target.connectionId || "";

            const rawModel = parseModel(modelStr).model || modelStr;
            if (provider && rawModel) {
              const dcResult = decayModelFailureCount(provider, effectiveConnectionId, rawModel);
              if (dcResult.cleared) {
                log.info("COMBO-RR", `Model ${modelStr} fully recovered — lockout cleared`);
              } else if (dcResult.newFailureCount > 0) {
                log.debug?.(
                  "COMBO-RR",
                  `Model ${modelStr} decayed to failureCount=${dcResult.newFailureCount}`
                );
              }
            }

            if (provider && provider !== "unknown") {
              recordProviderSuccess(
                provider,
                effectiveConnectionId || undefined,
                { providerProbeSettled: isProviderProbeResponse(result) },
                log
              );
            }

            // #948, #20191: advance past the target that ACTUALLY served, in initialTargets space
            // (exact entry first; only an affinity-expanded step@account maps back to its step).
            // Read side applies `% initialTargets.length`, so servedIndex + 1 is correct.
            const servedIndex = findSameStepIndex(initialTargets, target);
            if (stickyRoundRobinEnabled) {
              const servedStep = initialTargets[servedIndex] ?? target;
              recordStickyRoundRobinSuccess(
                combo.name,
                servedStep,
                stickyLimit,
                initialTargets,
                counter
              );
            } else if (offset > 0) {
              // Only a fallback needs the correction, and only forwards: a first-try success was
              // already counted at request start, and a concurrent sibling may have advanced the
              // pointer further than this request's snapshot.
              advanceRrCounterToServed(combo.name, servedIndex, initialTargets.length, counter);
            }

            // #3825: (re)record the sticky binding so the next turn re-pins (prompt-cache).
            const { messageHash } = _rrSessionSticky;
            if (messageHash && effectiveConnectionId) {
              recordStickyBinding(
                messageHash,
                effectiveConnectionId,
                combo.name,
                modelStr,
                stepKeyOf(target.executionKey, target.connectionId ?? effectiveConnectionId)
              );
            }

            if (provider) {
              const connId = effectiveConnectionId || undefined;
              recordLkgpPin({
                comboName: combo.name,
                executionKey: target.executionKey,
                comboId: combo.id,
                provider,
                connectionId: connId,
                log,
                tag: "COMBO-RR",
              });
            }
            // Clone is consumed by quality check; original stays unlocked.
            return result;
          }

          // Extract error info
          let errorText = result.statusText || "";
          let retryAfter: ComboRetryAfter | null = null;
          let errorBody: ComboErrorBody = null;
          let bodyText = "";
          try {
            const cloned = result.clone();
            try {
              const text = await cloned.text();
              bodyText = text;
              if (text) {
                errorText = text.substring(0, 500);
                errorBody = JSON.parse(text);
                const parsedError = errorBody?.error;
                errorText =
                  (typeof parsedError === "object" && parsedError?.message) ||
                  (typeof parsedError === "string" ? parsedError : null) ||
                  errorBody?.message ||
                  errorText;
                retryAfter = errorBody?.retryAfter || null;
              }
            } catch {
              logRetryHintUnreadable(log, "COMBO-RR", modelStr, result.status, "unparseable body");
            }
          } catch {
            logRetryHintUnreadable(log, "COMBO-RR", modelStr, result.status, "clone failed");
          }
          // Process-wide shedding is terminal, not a target failure. Preserve the
          // original body/headers and leave health, semaphore cooldown and pins alone.
          if (isLocalProcessPressureResponse(result, errorBody)) {
            rrEvents.failed(
              errorText || `HTTP ${result.status}`,
              Date.now() - startTime,
              selectedConnectionIdOf(result)
            );
            return result;
          }
          retryAfter ||= readProseRetryAfter(bodyText); // #13672 opt-in prose hints

          if (result.status === 499) {
            log.info(
              "COMBO-RR",
              `Client disconnected (499) during ${modelStr} — stopping combo loop`
            );
            rrEvents.failed("Client disconnected", Date.now() - startTime);
            recordComboRequest(combo.name, modelStr, {
              success: false,
              latencyMs: Date.now() - startTime,
              fallbackCount,
              strategy: "round-robin",
              target: toRecordedTarget(target),
            });
            recordedAttempts++;
            return result;
          }

          if (
            retryAfter &&
            (!earliestRetryAfter || new Date(retryAfter) < new Date(earliestRetryAfter))
          ) {
            earliestRetryAfter = retryAfter;
          }
          recordStatedWait(rrWaits, retryAfter || parseRetryAfterHeader(result.headers));

          if (typeof errorText !== "string") {
            try {
              errorText = JSON.stringify(errorText);
            } catch {
              errorText = String(errorText);
            }
          }
          if (isProviderCircuitOpenResult(result, errorText)) {
            rrEvents.failed(
              errorText || `HTTP ${result.status}`,
              Date.now() - startTime,
              selectedConnectionIdOf(result)
            );
            const refusal = recordLocalCircuitRefusal({
              comboName: combo.name,
              modelStr,
              result,
              errorText,
              startTime,
              fallbackCount,
              strategy: "round-robin",
              target,
            });
            recordedAttempts++;
            lastError = refusal.error;
            lastStatus = refusal.status;
            rrOutcomes.push(refusal.outcome);
            fallbackCount++;
            break;
          }

          if (emptyStreamSiblingRecovery && isEmptyContentResponse(result, errorBody)) {
            const emptyContentRetry = retryEmptyContent({
              response: result,
              errorText,
              modelStr,
              retry,
              target,
            });
            emptyTurnConnectionId = emptyContentRetry.connectionId;
            if (emptyContentRetry.shouldRetry) continue;
            break;
          }
          const isStreamReadinessFailure =
            (result.status === 502 || result.status === 504) &&
            isStreamReadinessFailureErrorBody(errorBody);
          const isStreamEarlyEof = isEarlyEofResponse(result, errorBody);

          const isTokenLimitBreach =
            result.status === 429 && isLocalKeyPolicyBreachErrorBody(errorBody);
          const isLocalQueueCapacity = isLocalQueueCapacityErrorBody(errorBody);

          if (isLocalQueueCapacity) {
            log.info(
              "COMBO-RR",
              `Local rate-limit queue capacity reached for ${modelStr} — returning without upstream fallback`
            );
            rrEvents.failed(errorText || "Local queue full", Date.now() - startTime);
            recordComboRequest(combo.name, modelStr, {
              success: false,
              latencyMs: Date.now() - startTime,
              fallbackCount,
              strategy: "round-robin",
              target: toRecordedTarget(target),
            });
            recordedAttempts++;
            return result;
          }

          const rawError = errorBody?.error;
          const structuredError =
            rawError && typeof rawError === "object"
              ? {
                  // Coerce numeric upstream code/type before string classification.
                  code:
                    (rawError as Record<string, unknown>).code !== undefined &&
                    (rawError as Record<string, unknown>).code !== null
                      ? String((rawError as Record<string, unknown>).code)
                      : undefined,
                  type:
                    (rawError as Record<string, unknown>).type !== undefined &&
                    (rawError as Record<string, unknown>).type !== null
                      ? String((rawError as Record<string, unknown>).type)
                      : undefined,
                }
              : undefined;
          const scopedFailure = isScopedFailure(result, errorText, structuredError);
          const fallbackResult = checkFallbackError(
            result.status,
            errorText,
            0,
            null,
            provider,
            result.headers,
            profile,
            structuredError,
            null,
            await resolveComboDailyReset(provider)
          );
          const { cooldownMs } = fallbackResult;
          const rawModel = parseModel(modelStr).model || modelStr;
          const isAllAccountsRateLimited = isAllAccountsRateLimitedResponse(
            result.status,
            result.headers?.get("content-type") ?? null,
            errorText
          );

          const targetFailure = applyComboTargetExhaustion(target, {
            result,
            fallbackResult,
            errorText,
            rawModel,
            isTokenLimitBreach,
            allAccountsRateLimited: isAllAccountsRateLimited,
            requestScopedFailure: scopedFailure,
            sets: { exhaustedProviders, exhaustedConnections, transientRateLimitedProviders },
            log,
            tag: "COMBO-RR",
            exhaustedLogLevel: "debug",
            structuredError,
          });
          const {
            target: targetWithConnection,
            providerExhausted,
            isModelScopedClaudeQuota,
            effectiveTargetCooldownMs: targetCooldownMs,
          } = targetFailure;
          // #6692: mirrors handleComboChat's exhaustion-point release above.
          releaseStickyPinOnFailure(
            _rrSessionSticky.messageHash,
            targetWithConnection.connectionId,
            targetWithConnection.modelStr,
            stepKeyOf(targetWithConnection.executionKey, targetWithConnection.connectionId)
          );
          if (
            providerExhausted ||
            exhaustedConnections.has(`${provider}:${targetWithConnection.connectionId}`) ||
            (provider && exhaustedProviders.has(provider))
          ) {
            clearStaleLKGP(
              combo.name,
              target.executionKey,
              combo.id,
              log,
              "COMBO-RR",
              undefined,
              target
            );
          }

          const nextRrTarget =
            offset + 1 < modelCount ? filteredTargets[rrTargetIndexAt(offset + 1)] : undefined;
          recordRoundRobinFailureTracking({
            provider,
            nextProvider: nextRrTarget?.provider,
            isStreamReadinessFailure,
            isStreamEarlyEof,
            trackStreamReadiness: resolveTrackStreamReadinessForProvider(
              combo,
              settings,
              provider,
              config.trackStreamReadinessInCircuitBreaker
            ),
            result,
            skipProviderBreaker: fallbackResult.skipProviderBreaker,
            requestScopedFailure: scopedFailure,
            isTokenLimitBreach,
            errorText,
            structuredErrorCode: structuredError?.code,
            connectionId: targetWithConnection.connectionId,
            profile,
            sharingQuota: isChatGPTSubscriptionSharingQuota(
              provider,
              result.status,
              errorText,
              structuredError
            ),
            targetCooldownMs,
            semaphoreKey,
            modelStr,
            log,
          });

          if (isAllAccountsRateLimited) {
            log.info(
              "COMBO-RR",
              `All accounts rate-limited for ${modelStr}, falling back to next model`
            );
          }

          const isTransient =
            !isStreamReadinessFailure &&
            !isTokenLimitBreach &&
            // A failover-only custom node already had its connection excluded (#23766); a
            // same-target retry would dial that connection again.
            !isNoSameConnectionReplayResponse(result) &&
            (!scopedFailure || isAccountSemaphoreCapacityFailure(structuredError)) &&
            [408, 429, 500, 502, 503, 504].includes(result.status);
          // Explicit failover preference applies only while a sibling target remains.
          const hasNextRrTarget = offset + 1 < modelCount;
          if (
            retry < maxRetries &&
            isTransient &&
            !providerExhausted &&
            !isModelScopedClaudeQuota &&
            (!config.failoverBeforeRetryExplicit || !hasNextRrTarget) &&
            (await rrRetryCanDispatch(target, allowRateLimitedConnection))
          ) {
            continue;
          }

          // Done with this model
          rrEvents.failed(
            errorText || `HTTP ${result.status}`,
            Date.now() - startTime,
            selectedConnectionIdOf(result)
          );
          recordComboRequest(combo.name, modelStr, {
            success: false,
            latencyMs: Date.now() - startTime,
            fallbackCount,
            strategy: "round-robin",
            target: toRecordedTarget(target),
          });
          // LKGP (#919) mirror of handleComboChat's failure-path clear above — see
          // that comment for why this must happen (nothing else clears a pin left
          // by a request-scoped failure class like a stream-readiness timeout).
          clearStaleLKGP(
            combo.name,
            target.executionKey,
            combo.id,
            log,
            "COMBO-RR",
            undefined,
            target
          );
          recordedAttempts++;
          lastError = errorText || String(result.status);
          lastStatus = result.status;
          rrOutcomes.push({
            model: modelStr,
            status: result.status,
            error: errorText || String(result.status),
            kind: classifyComboOutcome(result.status, errorText),
            code: structuredError?.code,
          });
          fallbackCount++;
          log.warn("COMBO-RR", `${modelStr} failed, trying next model`, {
            status: result.status,
            errorBody: redactConnectionLabel(errorText),
          });

          if (
            resilienceSettings.providerCooldown.enabled &&
            provider &&
            provider !== "unknown" &&
            !scopedFailure &&
            !isModelScopedClaudeQuota &&
            !(emptyStreamSiblingRecovery && isStreamEarlyEof) &&
            !(
              (result.status === 500 || result.status === 429) &&
              hasPerModelQuota(provider, rawModel)
            ) &&
            // Same rationale as the provider breaker in executeTargetAttempt.ts:
            // a failure raised by our own shutdown must not cool the provider
            // down for every later request. The drain flag is read live on
            // every call — it never latches.
            !isDraining()
          ) {
            recordProviderCooldown(
              provider,
              targetWithConnection.connectionId ?? undefined,
              resilienceSettings
            );
          }

          const fallbackWaitMs =
            fallbackDelayMs > 0 && cooldownMs > 0 && cooldownMs <= MAX_FALLBACK_WAIT_MS
              ? Math.min(cooldownMs, fallbackDelayMs)
              : 0;
          if ([502, 503, 504].includes(result.status) && fallbackWaitMs > 0) {
            log.debug?.("COMBO-RR", `Waiting ${fallbackWaitMs}ms before fallback to next model`);
            await waitForCooldownAwareRetry(fallbackWaitMs, signal);
            if (signal?.aborted) {
              log.info("COMBO-RR", `Client disconnected during fallback wait — aborting`);
              return errorResponse(499, "Client disconnected");
            }
          }

          break;
        }
      } finally {
        // ALWAYS release semaphore slot
        release();
      }
    }
    loopExhausted = true;
  } catch (err) {
    // G4: unexpected exception in the round-robin loop must never crash the
    // request silently — surface a 500 instead of hanging the client.
    log.error?.("COMBO-RR", "Unexpected error in round-robin loop", err);
    return errorResponse(500, "Unexpected error in round-robin combo");
  } finally {
    if (rrLoopSafetyTimer) {
      clearTimeout(rrLoopSafetyTimer);
      rrLoopSafetyTimer = null;
    }
    // A request that returned from inside the loop passes here: targets after it were
    // never reached and the trace has to say so. Exhaustion is finalized below, once the
    // compat-rejected fallback has had its turn.
    if (!loopExhausted) finalizeTrace();
  }

  // G4: if the safety timer fired between iterations (no race captured it),
  // terminate with the actionable 504 instead of the generic exhaustion path.
  if (rrExpired) {
    finalizeTrace();
    return errorResponse(
      504,
      `Round-robin combo exceeded ${rrLoopSafetyMs}ms without a terminal response`
    );
  }

  // All models exhausted
  const latencyMs = Date.now() - startTime;

  // #6238: every compat-kept target was skipped as unavailable and NONE was ever
  // attempted (recordedAttempts === 0). Before crystallizing 503, probe the targets
  // the compat pre-filter rejected — a compat-rejected-but-healthy provider is a
  // valid last-resort fallback tier, not a permanently dropped target.
  if (recordedAttempts === 0 && compatRejectedTargets.length > 0) {
    let compatFallbackResult: Response | null = null;
    try {
      compatFallbackResult = await attemptCompatRejectedFallback(compatRejectedTargets, body, {
        handleSingleModel,
        isModelAvailable,
        isProviderInCooldown: (target) =>
          resilienceSettings.providerCooldown.enabled &&
          Boolean(target.provider && target.provider !== "unknown") &&
          isProviderInCooldown(
            target.provider as string,
            target.connectionId as string | undefined,
            resilienceSettings
          ),
        log,
        strategy: "round-robin",
        onDispatch: (target, modelStr) => trace.dispatched(target, modelStr),
        onSkip: (target, modelStr, reason) => trace.skip(target, modelStr, reason),
      });
    } finally {
      // A throw inside the fallback leaves the function without reaching the finalize calls
      // below, and the trace would stay open.
      finalizeTrace();
    }
    if (compatFallbackResult) {
      if (!compatFallbackResult.ok) {
        finalizeTrace();
        return compatFallbackResult;
      }
      recordRoundRobinRequest(combo.name, true, Date.now() - startTime, fallbackCount);
      finalizeTrace();
      return compatFallbackResult;
    }
  }

  if (recordedAttempts === 0) {
    recordRoundRobinRequest(combo.name, false, latencyMs, fallbackCount);
  }

  if (!lastStatus) {
    finalizeTrace();
    // Every branch of the builder applies once nothing was dispatched and no status arrived.
    return roundRobinExhaustedResponse(filteredTargets, recordedAttempts, lastStatus) as Response;
  }

  // #10501: same terminal-status policy as handleComboChat — see
  // comboErrorAggregation.ts::resolveComboTerminalStatus.
  const settled = { ...rrWaits, comboErrors: rrOutcomes, lastError };
  settleCreditsRefusal(settled);
  const outcomes = settled.comboErrors;
  if (outcomes !== rrOutcomes) earliestRetryAfter = settled.earliestRetryAfter;
  const status = resolveComboTerminalStatus(outcomes, lastStatus);
  // #10314: same structured per-target aggregation as handleComboChat — list each
  // distinct reason separately (redacted), fall back to lastError when no outcome.
  const msg =
    formatComboOutcomes(outcomes) || lastError || "All round-robin combo models unavailable";

  if (earliestRetryAfter && isRetryAfterEligibleStatus(status)) {
    const retryHuman = formatRetryAfter(toRetryAfterDisplayValue(earliestRetryAfter));
    log.warn("COMBO-RR", `All models failed | ${msg} (${retryHuman})`);
    finalizeTrace();
    return unavailableResponse(status, msg, earliestRetryAfter, retryHuman);
  }

  log.warn("COMBO-RR", `All models failed | ${msg}`);
  finalizeTrace();
  return errorResponse(status, msg, {
    code: resolveComboTerminalCode(outcomes, status),
  });
}
