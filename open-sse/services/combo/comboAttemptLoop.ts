import { hasAccountQueue } from "../accountQueuePolicy.ts";
import { waitForAccountQueueTurn } from "./accountQueue.ts";
import { dispatchWithAccountQueueTurn, type AccountQueueTurn } from "./accountQueueTurn.ts";
import {
  resolveOrderedComboQueueDepth,
  resolveOrderedComboQueueTimeoutMs,
} from "../comboConfig.ts";
import { combineAbortSignals, resolveAndAcquireConcurrencyTurn } from "./concurrencySpillover.ts";
/**
 * Set-try + speculative dispatch loop for handleComboChatInner.
 * Extracted from combo.ts dispatchWithCooldownRetry (#11804 finally lives here).
 *
 * @internal — not part of the public combo.ts barrel.
 */
import {
  formatRetryAfter,
  getEarliestRateLimitedUntil,
  getModelLockoutInfo,
  scanTransientModelLock,
} from "../accountFallback.ts";
import {
  getCachedProviderConnectionById,
  getCachedProviderConnections,
} from "../../../src/lib/db/readCache.ts";
import { getProviderAlias, resolveProviderId } from "../../../src/shared/constants/providers.ts";
import {
  errorResponse,
  errorResponseWithComboDiagnostics,
  unavailableResponse,
} from "../../utils/error.ts";
import { estimateSizeFast } from "../../utils/estimateSize.ts";
import { jsonLength } from "../../utils/jsonSize.ts";
import { COMBO_FAILURE_THRESHOLD, recordComboFailure } from "./failureTracker.ts";
import { COMBO_HEDGE_CANCELLED_REASON } from "./comboAbortReasons.ts";
import {
  buildAllTargetsCoolingDownResponse,
  buildNoUpstreamResponseDiagnostics,
  formatPreDispatchExclusions,
  resolveAllFailedTerminalReason,
} from "./pinRecovery.ts";
import { collectQuotaWindowExclusions, formatQuotaSkipMessage } from "./quotaSkipDiagnostics.ts";
import { recordComboRequest } from "../comboMetrics.ts";
import { notifyWebhookEvent } from "../../../src/lib/webhookDispatcher.ts";
import { parseModel } from "../model.ts";
import {
  formatComboOutcomes,
  buildRedactedSummary,
  resolveComboTerminalStatus,
  resolveComboTerminalCode,
  withComboTerminalLocalPolicy,
} from "./comboErrorAggregation.ts";
import {
  resolveComboCooldownWaitDecision,
  resolveCircuitOpenWaitDecision,
  isTransientComboCooldownReason,
} from "./comboCooldownRetry.ts";
import {
  computeClosestRetryAfter,
  waitForCooldownAwareRetry,
} from "../../../src/sse/services/cooldownAwareRetry.ts";
import { toRetryAfterDisplayValue } from "./validateQuality.ts";
import { finalizeComboTrace, recordComboDecision } from "./decisionTrace.ts";
import { isRetryAfterEligibleStatus } from "./unavailableRetryGate.ts";
import { withQuotaExhaustionClassification } from "./quotaExhaustion.ts";
import {
  COMBO_LOOP_SAFETY_TIMEOUT_MS,
  COMBO_SAFETY_DRAIN_MS,
  IDENTICAL_MODEL_ERROR_STREAK,
  getRepeatAwareExhaustedSkipReason,
  hasIdenticalModelErrorStreak,
  resolveDelayMs,
  requestScopedReplayKey,
} from "./comboPredicates.ts";
import { collectCircuitOpenExclusions, evaluateExecuteTargetGates } from "./executeTargetGates.ts";
import { executeTargetAttempt } from "./executeTargetAttempt.ts";
import { wrapComboAttemptForResume } from "./streamCheckpointAttempt.ts";
import type { ResolvedComboTarget } from "./types.ts";
import { buildComboDiag, stopProtectedPriorityTarget } from "./executeTargetClassify.ts";
import { attemptCompatRejectedFallback } from "./comboCompatFallback.ts";
import { isProviderInCooldown } from "../providerCooldownTracker.ts";
import type { AttemptLoopDeps, AttemptLoopState, ExecuteTargetResult } from "./attemptLoopTypes.ts";
import {
  hasTimeForExtraRound,
  noteModelLock,
  resolveWaitWithFreedModels,
} from "./observedModelLocks.ts";
import { getStrategyTraits } from "./strategyRegistry.ts";
import { resolveSkippedConnectionCooldownTerminal } from "./skippedConnectionCooldown.ts";

/** A second in-flight copy of a body larger than this sits in the TLS send buffer. */
const HEDGE_MAX_BODY_BYTES = 256 * 1024;

/**
 * Hedging sends the body twice. The fast estimate rejects oversized values
 * without allocating a JSON string. `jsonLength` then confirms the exact
 * serialized size; a cycle or BigInt makes it throw, and that unknown size
 * must not hedge — recording 0 bytes would send the body twice anyway.
 */
function isBodySmallEnoughToHedge(body: unknown): boolean {
  try {
    const estimated = estimateSizeFast(body, HEDGE_MAX_BODY_BYTES);
    if (!Number.isFinite(estimated) || estimated > HEDGE_MAX_BODY_BYTES) return false;
    return jsonLength(body) <= HEDGE_MAX_BODY_BYTES;
  } catch {
    return false;
  }
}

/**
 * Resolve the earliest known connection cooldown across every target's eligible
 * pool. A target may pin one connection, allowlist several, or leave selection to
 * the provider pool; all three shapes must participate or provider-level combos
 * lose the reset time when every account is exhausted. Best-effort by design:
 * terminal error construction must never become a new database failure.
 */
async function computeEarliestSkippedRateLimitedUntil(
  orderedTargets: AttemptLoopState["orderedTargets"]
): Promise<string | null> {
  try {
    const connectionIds = new Set<string>();
    const unrestrictedProviders = new Set<string>();

    for (const target of orderedTargets) {
      if (target.connectionId) {
        connectionIds.add(target.connectionId);
        continue;
      }
      if (Array.isArray(target.allowedConnectionIds) && target.allowedConnectionIds.length > 0) {
        for (const id of target.allowedConnectionIds) {
          if (typeof id === "string" && id.trim()) connectionIds.add(id.trim());
        }
        continue;
      }
      if (target.provider && target.provider !== "unknown") {
        unrestrictedProviders.add(target.provider);
      }
    }

    const connections = await Promise.all(
      [...connectionIds].map((id) => getCachedProviderConnectionById(id))
    );
    const providerConnections = await Promise.all(
      [...unrestrictedProviders].map(async (provider) => {
        const canonical = resolveProviderId(provider);
        const alias = getProviderAlias(canonical);
        const ids = new Set([provider, canonical, alias].filter(Boolean));
        const rows = await Promise.all(
          [...ids].map((id) => getCachedProviderConnections({ provider: id, isActive: true }))
        );
        return rows.flat();
      })
    );

    const accounts = [...connections, ...providerConnections.flat()]
      .filter((connection): connection is Record<string, unknown> => Boolean(connection))
      .map((connection) => ({
        rateLimitedUntil:
          typeof connection.rateLimitedUntil === "string" ? connection.rateLimitedUntil : null,
      }));
    return getEarliestRateLimitedUntil(accounts);
  } catch {
    return null;
  }
}

/** Targets a later round may still try: the lock of any other target is not worth a wait. */
function targetsStillInPlay({ orderedTargets, failoverOnlyTargets }: AttemptLoopState) {
  return orderedTargets.filter((target) => !failoverOnlyTargets?.has(target.executionKey));
}

/** Pinned lookups stay exact. An empty connection id scans every account. */
function lookupComboModelLockout(provider: string, connectionId: string, rawModel: string) {
  if (!connectionId) return scanTransientModelLock(provider, rawModel);
  return getModelLockoutInfo(provider, connectionId, rawModel);
}

/**
 * Resolve the earliest TRANSIENT model-lockout expiry across the skipped
 * targets (#16319). `computeEarliestSkippedRateLimitedUntil` only reads
 * connection-level `rateLimitedUntil`, so a model-scoped cooldown never
 * surfaced a recovery hint: a single-target combo whose only model sat in a
 * short lock answered a hint-less 503 the client reads as an outage. Only
 * reasons the cooldown-wait helper classifies as transient qualify — a
 * `quota_exhausted` lock runs to midnight and auth/not-found locks never
 * clear on their own, so neither may advertise a retry-after. Best-effort by
 * design, like its connection-level sibling: terminal error construction must
 * never become a new failure.
 */
async function computeEarliestSkippedModelLockUntil(
  orderedTargets: AttemptLoopState["orderedTargets"]
): Promise<string | null> {
  try {
    let earliestMs: number | null = null;
    for (const target of orderedTargets) {
      const provider = typeof target?.provider === "string" ? target.provider : "";
      if (!provider) continue;
      const connectionId = typeof target?.connectionId === "string" ? target.connectionId : "";
      const rawModel = parseModel(target?.modelStr ?? "").model || "";
      if (!rawModel) continue;
      const info = lookupComboModelLockout(provider, connectionId, rawModel);
      if (!info || !isTransientComboCooldownReason(info.reason)) continue;
      if (typeof info.remainingMs !== "number" || !(info.remainingMs > 0)) continue;
      const untilMs = Date.now() + info.remainingMs;
      if (earliestMs === null || untilMs < earliestMs) earliestMs = untilMs;
    }
    return earliestMs === null ? null : new Date(earliestMs).toISOString();
  } catch {
    return null;
  }
}

/** Earliest of two optional ISO instants (null-safe). */
function earliestIsoInstant(a: string | null, b: string | null): string | null {
  if (a && b) return Date.parse(a) <= Date.parse(b) ? a : b;
  return a || b;
}

export type DispatchWithCooldownRetryExtra = {
  maxSetRetries: number;
  setRetryDelayMs: number;
  comboTimeoutMs: number;
  comboStartTime: number;
  comboCooldownWaitEnabled: boolean;
  comboCooldownAttempt: { current: number };
  comboCooldownBudgetLeftMs: { current: number };
  evaluateGates: typeof evaluateExecuteTargetGates;
  executeAttempt: typeof executeTargetAttempt;
  /**
   * #6238 last-resort tier: the targets the compat pre-filter rejected. Probed
   * only when no compat-kept target was ever dispatched — the same guard the
   * round-robin path applies before its terminal error.
   */
  compatRejectedTargets: ResolvedComboTarget[];
};

/**
 * The cooldown budget a wait may use now. A wait that cannot end before the combo
 * deadline only re-enters the target loop to find it expired, which turns a pool
 * that dispatched nothing into a silent 504 (#18998). A timeout of 0 sets no deadline.
 */
function resolveCooldownWaitBudgetMs(extra: DispatchWithCooldownRetryExtra): number {
  const budgetLeftMs = extra.comboCooldownBudgetLeftMs.current;
  if (extra.comboTimeoutMs <= 0) return budgetLeftMs;
  const timeLeftMs = extra.comboStartTime + extra.comboTimeoutMs - Date.now();
  return Math.min(budgetLeftMs, Math.max(0, timeLeftMs));
}

type SpilloverTurnAcquisition =
  | { kind: "proceed"; turn: AccountQueueTurn | undefined }
  | { kind: "busy" }
  | { kind: "skip"; result: ExecuteTargetResult };

/** A busy target gives way to the next one. It is not a failure, so nothing is observed. */
function recordBusyTarget(
  target: ResolvedComboTarget,
  state: AttemptLoopState,
  deps: AttemptLoopDeps
): void {
  recordComboDecision(deps.traceInvocationId, {
    step: target.executionKey,
    target: target.modelStr,
    decision: "skipped_before_dispatch",
    reason: "concurrency_cap",
  });
  state.fallbackCount++;
}

function handleSpilloverSaturated(
  code: "SEMAPHORE_QUEUE_FULL" | "SEMAPHORE_TIMEOUT",
  blocked: boolean,
  target: ResolvedComboTarget,
  protectedPriorityTarget: boolean,
  state: AttemptLoopState,
  deps: AttemptLoopDeps
): SpilloverTurnAcquisition {
  deps.log.warn(
    "COMBO",
    `Concurrency ${code === "SEMAPHORE_TIMEOUT" ? "timeout" : "queue full"} for ${target.modelStr}, trying next target`
  );
  recordBusyTarget(target, state, deps);
  if (!blocked) state.concurrencySpilloverSkips = (state.concurrencySpilloverSkips ?? 0) + 1;
  if (!protectedPriorityTarget) return { kind: "skip", result: null };
  return {
    kind: "skip",
    result: stopProtectedPriorityTarget({
      protectedPriorityTarget: true,
      state,
      deps,
      target,
      message: `Connection capacity reached for ${target.modelStr}`,
    }),
  };
}

function shouldBypassSpilloverTurn(
  target: ResolvedComboTarget,
  state: AttemptLoopState,
  deps: AttemptLoopDeps
): boolean {
  if (state.accountQueueTurn?.target === target.executionKey) return true;
  if (getStrategyTraits(deps.strategy).quotaShareConcurrencySlot) return true;
  return (
    Boolean(target.provider && target.provider !== "unknown" && hasAccountQueue(target.provider)) &&
    state.saturatedPinnedModel !== target.modelStr
  );
}

/** #22421: atomically acquire the target's concurrency slot before dispatch or spill over. */
async function acquireSpilloverTurnForTarget(
  index: number,
  target: ResolvedComboTarget,
  protectedPriorityTarget: boolean,
  ignoreCachedQuotaExhaustion: boolean,
  state: AttemptLoopState,
  deps: AttemptLoopDeps,
  extra: DispatchWithCooldownRetryExtra
): Promise<SpilloverTurnAcquisition> {
  if (shouldBypassSpilloverTurn(target, state, deps)) return { kind: "proceed", turn: undefined };

  const pinAlreadyWaited = state.saturatedPinnedModel === target.modelStr;
  const queueDepth = pinAlreadyWaited ? 0 : resolveOrderedComboQueueDepth(deps.config);
  const acquired = await resolveAndAcquireConcurrencyTurn({
    provider: target.provider,
    connectionId: target.connectionId,
    allowedConnectionIds: target.allowedConnectionIds,
    preferredConnectionId: target.stickyPreferredConnectionId,
    apiKeyAllowedConnections: deps.apiKeyAllowedConnections,
    model: parseModel(target.modelStr).model || target.modelStr,
    allowRateLimitedConnection:
      Boolean(target.provider && target.provider !== "unknown") &&
      state.transientRateLimitedProviders.has(target.provider),
    ignoreCachedQuotaExhaustion,
    targetExecutionKey: target.executionKey,
    queueDepth,
    queueTimeoutMs: resolveOrderedComboQueueTimeoutMs(deps.config),
    deadline:
      extra.comboStartTime +
      (extra.comboTimeoutMs > 0 ? extra.comboTimeoutMs : COMBO_LOOP_SAFETY_TIMEOUT_MS),
    signal: combineAbortSignals(deps.signal, state.abortControllers.get(index)?.signal),
  });
  if (acquired.kind === "ungated") return { kind: "proceed", turn: undefined };
  if (acquired.kind === "aborted") {
    return {
      kind: "skip",
      result: deps.signal?.aborted
        ? { ok: false, response: errorResponse(499, "Client disconnected") }
        : null,
    };
  }
  if (acquired.kind === "saturated") {
    if (queueDepth === 0 && !pinAlreadyWaited) return { kind: "busy" };
    return handleSpilloverSaturated(
      acquired.code,
      acquired.blocked,
      target,
      protectedPriorityTarget,
      state,
      deps
    );
  }
  return { kind: "proceed", turn: acquired.turn };
}

/**
 * Dispatches ordered targets with bounded set and cooldown retries, returning the first
 * success or terminal response, or an aggregate failure when eligible targets are exhausted.
 */
export async function dispatchWithCooldownRetry(opts: {
  state: AttemptLoopState;
  deps: AttemptLoopDeps;
  extra: DispatchWithCooldownRetryExtra;
}): Promise<Response> {
  const { state, deps, extra } = opts;
  // The cooldown-aware re-dispatch restarts this loop instead of recursing. It stays
  // bounded by maxSetRetries, comboCooldownWait.maxAttempts and the cooldown budget.
  let setTry = 0;
  // #7360: persist lastStatus/earliestRetryAfter across set retries; reset
  // only on a fresh dispatch (including cooldown-aware re-dispatch).
  const resetForFreshDispatch = () => {
    setTry = 0;
    state.lastError = null;
    state.earliestRetryAfter = null;
    state.observedModelLocks = undefined;
    state.lastStatus = null;
    state.skippedForCircuitOpen = false;
    state.earliestCircuitOpenRetryMs = 0;
    state.quotaShareRefusals = new Set();
  };
  resetForFreshDispatch();
  // #11804: the loop-safety timer is armed per setTry iteration but must be
  // cleared on EVERY exit path, not just the happy one. Hoisted to function
  // scope so the `finally` at the end of this function always reaches it.
  let activeLoopSafetyTimer: ReturnType<typeof setTimeout> | null = null;

  try {
    while (setTry <= extra.maxSetRetries) {
      // Durable exhaustion (quota, credits, auth) survives the set boundary: a
      // provider or connection whose quota is gone stays skipped on the next
      // set. Transient failures (rate limit, connection error) are replayed.
      // The request sets receive a COPY of the durable sets — never the same
      // Set instance — so a transient mark written during this set can never
      // be reported as durable on the next one.
      const durableProviders =
        setTry === 0 ? new Set<string>() : (state.durableExhaustedProviders ?? new Set<string>());
      const durableConnections =
        setTry === 0 ? new Set<string>() : (state.durableExhaustedConnections ?? new Set<string>());
      const durableOpencodeGoPlanLimited =
        setTry === 0
          ? new Set<string>()
          : (state.durableOpencodeGoPlanLimitedConnections ?? new Set<string>());
      state.durableExhaustedProviders = durableProviders;
      state.durableExhaustedConnections = durableConnections;
      state.durableOpencodeGoPlanLimitedConnections = durableOpencodeGoPlanLimited;
      state.exhaustedProviders = new Set<string>(durableProviders);
      state.exhaustedConnections = new Set<string>(durableConnections);
      state.opencodeGoPlanLimitedConnections = new Set<string>(durableOpencodeGoPlanLimited);
      state.transientRateLimitedProviders = new Set<string>();
      state.skippedForCircuitOpen = false;
      state.earliestCircuitOpenRetryMs = 0;
      state.skippedConnectionCooldownUntil = undefined;
      state.accountQueueSkips?.clear();
      state.accountQueueCapacityStop = undefined;
      state.concurrencySpilloverSkips = 0;
      if (setTry > 0) {
        deps.log.info(
          "COMBO",
          `All targets failed — retrying set (${setTry}/${extra.maxSetRetries})`
        );
        // Keep zero-delay retries on a timer turn so queued cancellation can run.
        await waitForCooldownAwareRetry(Math.max(1, extra.setRetryDelayMs), deps.signal);
        if (deps.signal?.aborted) {
          deps.log.info("COMBO", "Client disconnected during set retry delay — aborting");
          return errorResponse(499, "Client disconnected");
        }
        // The delay can run past the combo deadline; do not start a set nobody waits for.
        if (extra.comboTimeoutMs > 0 && Date.now() - extra.comboStartTime >= extra.comboTimeoutMs) {
          state.comboExpired = true;
        }
      }

      deps.startTime = Date.now();
      // Fallbacks within this set try: one per ordered target abandoned before
      // the one that serves the request. Abandoning the FIRST target counts
      // too — it equals the index of the target that ends up serving, i.e. the
      // value exposed as `X-OmniRoute-Fallback-Attempts`.
      state.fallbackCount = 0;
      state.deadlineFailures = 0;
      state.recordedAttempts = 0;
      state.comboErrors = [];
      state.reasoningCheckpoint = null;

      // QA P0: the sanitized diagnostic trace (pool size + this set-try's exhausted
      // providers/connections + attempt order + terminal reason + recovery hint) is
      // assembled by the shared `buildComboDiag` helper — see executeTargetClassify.ts.

      let globalResolve: ((res: Response) => void) | null = null;
      const globalPromise = new Promise<Response>((res) => {
        globalResolve = res;
      });

      // G1 (silent-stop fix): the speculative loop's `Promise.race` waits on
      // `globalPromise`, which is ONLY resolved from inside a task (success or
      // fatal error). If a target hangs — e.g. the operator disabled the per-model
      // timeout (`targetTimeoutMs: 0`) and the upstream never settles — the race
      // never resolves and the request hangs forever with no response. This safety
      // promise force-resolves after the combo budget (extra.comboTimeoutMs when set,
      // otherwise a hard ceiling) so the request ALWAYS terminates with an
      // actionable 504 instead of dying silently. `state.comboExpired` is flipped so the
      // target loop stops launching new work; the existing state.comboExpired branch
      // returns the aggregated 504.
      // comboTimeoutMs is a wall-clock budget from comboStartTime, like every other deadline
      // check here, so a set retry or cooldown re-dispatch only gets what is left of it.
      const loopSafetyMs =
        extra.comboTimeoutMs > 0 ? extra.comboTimeoutMs : COMBO_LOOP_SAFETY_TIMEOUT_MS;
      const loopSafetyDelayMs =
        extra.comboTimeoutMs > 0
          ? Math.max(1, extra.comboStartTime + extra.comboTimeoutMs - Date.now())
          : COMBO_LOOP_SAFETY_TIMEOUT_MS;
      let loopSafetyFired = false;
      let loopSafetyTimer: ReturnType<typeof setTimeout> | null = null;
      const loopSafetyPromise = new Promise<Response>((resolve) => {
        loopSafetyTimer = setTimeout(() => {
          loopSafetyFired = true;
          deps.log.warn(
            "COMBO",
            `Combo loop safety timeout (${loopSafetyMs}ms) reached without a terminal response — force-terminating`
          );
          resolve(
            errorResponseWithComboDiagnostics(
              504,
              `Combo global timeout (${loopSafetyMs}ms) without a terminal response`,
              buildComboDiag(state, deps.traceInvocationId, "combo_timeout"),
              { code: "COMBO_TIMEOUT", type: "server_error" }
            )
          );
        }, loopSafetyDelayMs);
        loopSafetyTimer.unref?.();
        activeLoopSafetyTimer = loopSafetyTimer;
      });
      const runningTasks = new Set<Promise<void>>();
      let anySuccess = false;
      // Flipped once the last IDENTICAL_MODEL_ERROR_STREAK targets have all
      // failed with the exact same request-shape error — see comboPredicates.ts.
      // Stops this set-try's target loop early AND skips the whole-set retry
      // below, since a malformed request fails identically no matter how many
      // more times it's replayed against the remaining fallbacks.
      let comboRequestMalformed = false;
      // #10681: steps already recorded as dispatched (so per-target retries do not
      // duplicate the decision).
      state.dispatchedTargets = new Set<string>();
      // G1: flip state.comboExpired as soon as the safety timer fires so the next loop
      // iteration breaks instead of launching more targets after the budget, and
      // abort every in-flight target so a hung upstream actually gets cancelled
      // (not just "response stops").
      const markLoopExpiredIfSafetyFired = () => {
        if (loopSafetyFired) {
          state.comboExpired = true;
          for (const [, ac] of state.abortControllers.entries()) ac.abort();
        }
      };
      state.abortControllers = new Map<number, AbortController>();
      const rejectedModelKeys = (state.requestScopedRejectedModelKeys ??= new Set<string>());
      const zeroLatencyOptimizationsEnabled = deps.config.zeroLatencyOptimizationsEnabled === true;
      // A hedged target sends the same body a second time. Bodies past this
      // size sit in the native TLS send buffer until the network drains them,
      // and a slow upstream holds both copies for the whole headers wait.
      const bodySmallEnoughToHedge = isBodySmallEnoughToHedge(deps.body);
      const hasProtectedPriorityTarget =
        getStrategyTraits(deps.strategy).honorsFallbackOnlyTargets &&
        state.orderedTargets.some((target) => target.fallbackOnlyOnQuotaExhaustion === true);

      const hedgingEnabled =
        zeroLatencyOptimizationsEnabled &&
        deps.config.hedging &&
        bodySmallEnoughToHedge &&
        !hasProtectedPriorityTarget;
      state.stopsOnEqualRefusals = !hedgingEnabled;
      // Keep original target indices: gates and abort controllers key by index.
      const dispatchIndices = state.orderedTargets.map((_, index) => index);
      if (hedgingEnabled) {
        const groups = new Map<string, number[]>();
        for (const index of dispatchIndices) {
          const key = state.orderedTargets[index].modelStr;
          const group = groups.get(key) ?? [];
          group.push(index);
          groups.set(key, group);
        }
        dispatchIndices.length = 0;
        for (let account = 0; account < state.orderedTargets.length; account++) {
          for (const group of groups.values()) {
            if (account < group.length) dispatchIndices.push(group[account]);
          }
        }
      }

      if (state.accountQueueTurn) {
        const selected = dispatchIndices.findIndex(
          (index) => state.orderedTargets[index].executionKey === state.accountQueueTurn!.target
        );
        if (selected > 0) dispatchIndices.unshift(...dispatchIndices.splice(selected, 1));
      } else if (state.saturatedPinnedModel && dispatchIndices.length > 1) {
        // #22421: a context-cache pin already waited out its bounded queue on
        // this model and spilled over — try the remaining ordered targets first
        // instead of blocking on the saturated pinned model a second time.
        const nonPinned = dispatchIndices.filter(
          (index) => state.orderedTargets[index].modelStr !== state.saturatedPinnedModel
        );
        const pinned = dispatchIndices.filter(
          (index) => state.orderedTargets[index].modelStr === state.saturatedPinnedModel
        );
        if (nonPinned.length > 0 && pinned.length > 0) {
          dispatchIndices.length = 0;
          dispatchIndices.push(...nonPinned, ...pinned);
        }
      }
      // Cached-quota recovery: when the ordered pass made zero upstream attempts and
      // nothing is in flight, the targets skipped only by a cached quota-exhaustion
      // snapshot are re-run through the same gates in the same order. The first one
      // admitted gets exactly one attempt: no retries, set retry, cooldown redispatch,
      // hedging or quality-family hop.
      state.cachedQuotaFallbackCandidates = new Set<number>();
      let orderedPassLength = dispatchIndices.length;
      // Busy targets without a combo queue go to the end of the pass once. If nothing before
      // them serves the request, they are dispatched and wait for a slot in the executor.
      const busyTargets = new Set<number>();
      const executeTarget = async (i: number, recovery: boolean): Promise<ExecuteTargetResult> => {
        if (!recovery && busyTargets.has(i)) state.fallbackCount--;
        const gate = await extra.evaluateGates({
          index: i,
          state,
          deps,
          ...(recovery ? { ignoreCachedQuotaExhaustion: true } : {}),
        });
        if (gate.kind === "skip") return gate.result;
        if (recovery) state.cachedQuotaFallbackUsed = true;

        const target = state.orderedTargets[i];
        const spillover = await acquireSpilloverTurnForTarget(
          i,
          target,
          gate.protectedPriorityTarget,
          recovery,
          state,
          deps,
          extra
        );
        if (spillover.kind === "skip") return spillover.result;
        const giveWay = !recovery && !gate.protectedPriorityTarget && !busyTargets.has(i);
        if (spillover.kind === "busy" && giveWay) {
          deps.log.info(
            "COMBO",
            `${target.modelStr} is at its concurrency cap, trying others first`
          );
          busyTargets.add(i);
          recordBusyTarget(target, state, deps);
          dispatchIndices.push(i);
          orderedPassLength++;
          return null;
        }
        const heldTurn = spillover.kind === "proceed" ? spillover.turn : undefined;

        const attempted = await dispatchWithAccountQueueTurn(
          heldTurn ?? state.accountQueueTurn,
          target.executionKey,
          () =>
            extra.executeAttempt({
              index: i,
              state,
              deps: {
                ...deps,
                ...(recovery ? { maxRetries: 0 } : {}),
                retryCooldownWait: {
                  attempt: extra.comboCooldownAttempt,
                  budgetLeftMs: extra.comboCooldownBudgetLeftMs,
                  deadline:
                    extra.comboStartTime +
                    (extra.comboTimeoutMs > 0
                      ? extra.comboTimeoutMs
                      : COMBO_LOOP_SAFETY_TIMEOUT_MS),
                },
              },
              targetForAttempt: gate.targetForAttempt,
              profile: gate.profile,
              protectedPriorityTarget: gate.protectedPriorityTarget,
            }),
          Boolean(heldTurn)
        );
        return wrapComboAttemptForResume(attempted, {
          index: i,
          state,
          deps,
          targetForAttempt: gate.targetForAttempt,
          protectedPriorityTarget: gate.protectedPriorityTarget,
          evaluateGates: extra.evaluateGates,
        });
      };

      for (
        let dispatchPosition = 0;
        dispatchPosition < dispatchIndices.length;
        dispatchPosition++
      ) {
        const i = dispatchIndices[dispatchPosition];
        const recovery = dispatchPosition >= orderedPassLength;
        if (recovery && (state.cachedQuotaFallbackUsed || state.globalAttempts > 0)) break;
        if (anySuccess || state.comboExpired || comboRequestMalformed) break;
        // Another connection of the SAME model rejects the request identically:
        // a request-scoped refusal is not fixable by another account. Keep a
        // later protected priority target eligible so an earlier unprotected
        // step cannot bypass its quota-only stop barrier.
        const targetIsProtectedPriority =
          hasProtectedPriorityTarget &&
          state.orderedTargets[i].fallbackOnlyOnQuotaExhaustion === true;
        if (
          !targetIsProtectedPriority &&
          rejectedModelKeys.has(requestScopedReplayKey(state.orderedTargets[i].modelStr))
        ) {
          deps.log.info(
            "COMBO",
            `Skipping ${state.orderedTargets[i].modelStr} — same request already refused as request-scoped`
          );
          continue;
        }
        if (state.failoverOnlyTargets?.has(state.orderedTargets[i].executionKey)) {
          deps.log.info(
            "COMBO",
            `Skipping ${state.orderedTargets[i].modelStr} — failed without a usable answer earlier in this request`
          );
          continue;
        }

        const abortController = new AbortController();
        state.abortControllers.set(i, abortController);
        const onClientAbort = () => abortController.abort();
        deps.signal?.addEventListener("abort", onClientAbort);

        const task = (async () => {
          try {
            const res = await executeTarget(i, recovery);
            if (anySuccess) {
              if (res?.ok && res.response) {
                // A sibling may win while this target is in response-quality validation,
                // after its timeout runner returned the streaming response. Abort already
                // reached the upstream; cancel its original body too so the losing stream
                // cannot continue generating or hold an unread tee branch.
                void res.response.body
                  ?.cancel(new Error(COMBO_HEDGE_CANCELLED_REASON))
                  .catch(() => {});
              }
              return;
            }
            noteModelLock(state, state.orderedTargets[i], lookupComboModelLockout);
            if (res && !anySuccess) {
              if (res.ok) {
                anySuccess = true;
                globalResolve!(res.response!);
                for (const [idx, ac] of state.abortControllers.entries()) {
                  // Reasoned abort: a superseded sibling must be distinguishable
                  // from a client disconnect downstream (fetch rejection, stream
                  // teardown, attempt logging) — a bare abort reads as "client
                  // closed the request" and pollutes 499 metrics with hedge
                  // cancellations the client never made.
                  if (idx !== i) ac.abort(new Error(COMBO_HEDGE_CANCELLED_REASON));
                }
              } else if (res.response) {
                // Fatal error, abort combo
                anySuccess = true;
                globalResolve!(res.response);
                for (const [idx, ac] of state.abortControllers.entries()) {
                  if (idx !== i) ac.abort(new Error(COMBO_HEDGE_CANCELLED_REASON));
                }
              }
            }
          } finally {
            deps.signal?.removeEventListener("abort", onClientAbort);
          }
        })().catch((err) => {
          const logError = deps.log.error ?? deps.log.warn;
          logError("COMBO", `Speculative task error for target ${i}`, err);
          // G2 (silent-stop fix): never leave the speculative loop waiting on an
          // unresolved globalPromise. If a task throws unexpectedly (outside
          // executeTarget's error handling) and no other task succeeds, the post-loop
          // `Promise.race([globalPromise, ...])` would hang forever. Resolve with a
          // 502 so the request terminates with an actionable error.
          // A thrown branch is still a branch failure, not proof that every
          // other provider failed. Post-loop aggregation settles all-failure.
          state.lastStatus = 502;
          state.lastError = "Combo target failed with an unexpected error";
          state.comboErrors.push({
            model: state.orderedTargets[i].modelStr,
            status: 502,
            error: state.lastError,
            kind: "provider",
          });
          state.recordedAttempts++;
        });

        runningTasks.add(task);
        task.finally(() => runningTasks.delete(task));

        if (
          !recovery &&
          zeroLatencyOptimizationsEnabled &&
          deps.config.hedging &&
          bodySmallEnoughToHedge &&
          !hasProtectedPriorityTarget &&
          dispatchPosition + 1 < orderedPassLength
        ) {
          const hedgeDelay = resolveDelayMs(deps.config.hedgeDelayMs, 500);
          let hedgeTimer: ReturnType<typeof setTimeout> | undefined;
          const timeoutPromise = new Promise<void>((r) => {
            hedgeTimer = setTimeout(r, hedgeDelay);
          });
          try {
            await Promise.race([task, globalPromise, timeoutPromise, loopSafetyPromise]);
          } finally {
            clearTimeout(hedgeTimer);
          }
        } else {
          await Promise.race([task, globalPromise, loopSafetyPromise]);
        }
        markLoopExpiredIfSafetyFired();

        if (
          dispatchPosition === orderedPassLength - 1 &&
          state.cachedQuotaFallbackCandidates.size > 0 &&
          runningTasks.size === 0 &&
          !anySuccess &&
          state.globalAttempts === 0 &&
          !state.cachedQuotaFallbackUsed &&
          !state.comboExpired &&
          !comboRequestMalformed &&
          !deps.signal?.aborted
        ) {
          const candidates = state.cachedQuotaFallbackCandidates;
          // A busy target is in the list twice.
          dispatchIndices.push(
            ...new Set(dispatchIndices.filter((index) => candidates.has(index)))
          );
        }

        // Global combo timeout check: after each target completes, stop trying
        // further targets if the total elapsed time exceeds extra.comboTimeoutMs.
        if (
          !anySuccess &&
          extra.comboTimeoutMs > 0 &&
          Date.now() - extra.comboStartTime >= extra.comboTimeoutMs
        ) {
          state.comboExpired = true;
          // Zero attempts means the budget went to waits, not upstream calls.
          deps.log[state.recordedAttempts === 0 ? "warn" : "info"](
            "COMBO",
            `Combo global timeout (${extra.comboTimeoutMs}ms) reached after ` +
              `${i + 1}/${state.orderedTargets.length} targets (${state.recordedAttempts} attempted) — stopping`
          );
        }

        if (
          !hedgingEnabled &&
          !anySuccess &&
          !state.comboExpired &&
          hasIdenticalModelErrorStreak(state.comboErrors)
        ) {
          comboRequestMalformed = true;
          const last = state.comboErrors[state.comboErrors.length - 1];
          deps.log.warn(
            "COMBO",
            `The last ${IDENTICAL_MODEL_ERROR_STREAK} targets all failed with the identical ` +
              `request-shape error (status ${last.status}) after ${i + 1}/${state.orderedTargets.length} ` +
              `targets (${state.recordedAttempts} attempted) — stopping instead of retrying the same ` +
              `malformed request against remaining fallbacks or set-retries`
          );
        }
      }

      if (!anySuccess && runningTasks.size > 0) {
        // G1: include loopSafetyPromise so a hung last task (per-model timeout
        // disabled) cannot freeze this post-loop race forever.
        await Promise.race([globalPromise, Promise.all([...runningTasks]), loopSafetyPromise]);
        markLoopExpiredIfSafetyFired();
      }

      // This set has finished dispatching. Release its timer before any terminal
      // response, set-retry delay, or cooldown-aware re-dispatch.
      if (loopSafetyTimer) {
        clearTimeout(loopSafetyTimer);
        loopSafetyTimer = null;
        activeLoopSafetyTimer = null;
      }

      // G1: if the safety timer won the race (request would otherwise hang), give
      // in-flight tasks a short drain window to land their per-model errors into
      // state.comboErrors so the 504 carries the same "tried: a (500)" summary the
      // regular state.comboExpired branch produces — then return the safety 504.
      if (loopSafetyFired && !anySuccess) {
        if (runningTasks.size > 0) {
          await Promise.race([
            Promise.allSettled([...runningTasks]),
            new Promise((resolve) => setTimeout(resolve, COMBO_SAFETY_DRAIN_MS)),
          ]);
        }
        const summary = state.comboErrors
          .slice(0, 5)
          .map((e) => `${e.model} (${e.status})`)
          .join(", ");
        const msg =
          `Combo global timeout (${loopSafetyMs}ms) after ${state.recordedAttempts}/${state.orderedTargets.length} targets` +
          (state.comboErrors.length > 0
            ? ` | tried: ${summary}${state.comboErrors.length > 5 ? `... (+${state.comboErrors.length - 5})` : ""}`
            : "") +
          " without a terminal response";
        return errorResponseWithComboDiagnostics(
          504,
          msg,
          buildComboDiag(state, deps.traceInvocationId, "combo_timeout"),
          {
            code: "COMBO_TIMEOUT",
            type: "server_error",
          }
        );
      }

      const settledResponse = anySuccess ? await globalPromise : null;
      if (state.accountQueueSkips?.size && !state.accountQueueTarget && !state.globalAttempts) {
        const queue = deps.resilienceSettings.requestQueue;
        const deadline =
          extra.comboStartTime +
          Math.min(
            queue.maxWaitMs || Infinity,
            extra.comboTimeoutMs || COMBO_LOOP_SAFETY_TIMEOUT_MS
          );
        const granted = await waitForAccountQueueTurn(
          state,
          settledResponse,
          queue.maxQueueDepth,
          deadline,
          deps.signal
        );
        if (deps.signal?.aborted) {
          granted?.dispose();
          return errorResponse(499, "Client disconnected");
        }
        if (granted) {
          state.accountQueueTurn = granted;
          state.accountQueueTarget = granted.target;
          // Repeat eligibility checks for the same undelivered request. No upstream attempt is replayed.
          // The while loop only advances setTry on a set retry, so this pass keeps the same set.
          continue;
        }
        if (
          (settledResponse && settledResponse === state.accountQueueCapacityStop) ||
          (!settledResponse && state.accountQueueSkips.size > 0)
        ) {
          finalizeComboTrace(deps.traceInvocationId, state.orderedTargets);
          return errorResponse(429, "Account capacity is temporarily unavailable.", {
            code: "concurrency_limited",
            type: "rate_limit_error",
            retryAfter: 1,
          });
        }
      }
      // A resolved fatal response also sets anySuccess to stop dispatching.
      finalizeComboTrace(deps.traceInvocationId, state.orderedTargets);
      if (settledResponse) return settledResponse;

      // Global combo timeout: return aggregated error immediately, skipping set retries.
      if (state.comboExpired) {
        const summary = buildRedactedSummary(state.comboErrors);
        const msg =
          `Combo global timeout (${extra.comboTimeoutMs}ms) after ${state.recordedAttempts}/${state.orderedTargets.length} targets` +
          (state.comboErrors.length > 0 ? ` | tried: ${summary}` : "");
        const latencyMs = Date.now() - deps.startTime;
        if (state.recordedAttempts === 0) {
          recordComboRequest(deps.combo.name, null, {
            success: false,
            latencyMs,
            fallbackCount: state.fallbackCount,
            strategy: deps.strategy,
          });
        }
        notifyWebhookEvent("request.failed", {
          combo: deps.combo.name,
          reason: "COMBO_TIMEOUT",
          latencyMs,
          fallbackCount: state.fallbackCount,
        });
        return errorResponseWithComboDiagnostics(
          504,
          msg,
          buildComboDiag(state, deps.traceInvocationId, "combo_timeout"),
          {
            code: "COMBO_TIMEOUT",
            type: "server_error",
          }
        );
      }

      // All models failed in this set try
      const latencyMs = Date.now() - deps.startTime;
      if (state.recordedAttempts === 0) {
        recordComboRequest(deps.combo.name, null, {
          success: false,
          latencyMs,
          fallbackCount: state.fallbackCount,
          strategy: deps.strategy,
        });
      }

      // Retry the entire set if more attempts remain -- unless the identical-
      // error streak already proved the request itself is malformed, or every
      // target is already replay-suppressed (which would clear diagnostics on a
      // no-op pass).
      const hasRetryableSetTarget =
        rejectedModelKeys.size === 0 ||
        state.orderedTargets.some(
          (target, idx) =>
            !rejectedModelKeys.has(requestScopedReplayKey(target.modelStr)) &&
            !getRepeatAwareExhaustedSkipReason(
              target,
              idx,
              state.orderedTargets,
              state.durableExhaustedProviders ?? new Set<string>(),
              state.durableExhaustedConnections ?? new Set<string>(),
              state.durableOpencodeGoPlanLimitedConnections
            )
        );
      if (
        setTry < extra.maxSetRetries &&
        !comboRequestMalformed &&
        !state.requestScopedFailureSeen &&
        hasRetryableSetTarget &&
        // Sticky per request: one failover-only failure disables every later set retry.
        !state.failoverOnlyFailureSeen &&
        !state.cachedQuotaFallbackUsed
      ) {
        setTry++;
        continue;
      }

      if (
        !state.cachedQuotaFallbackUsed &&
        !state.lastStatus &&
        state.recordedAttempts === 0 &&
        extra.comboCooldownWaitEnabled
      ) {
        const circuitOpenWait = resolveCircuitOpenWaitDecision({
          skippedForCircuitOpen: state.skippedForCircuitOpen,
          retryAfterMs: state.earliestCircuitOpenRetryMs,
          attempt: extra.comboCooldownAttempt.current,
          budgetLeftMs: resolveCooldownWaitBudgetMs(extra),
          settings: deps.resilienceSettings.comboCooldownWait,
        });
        if (circuitOpenWait.wait) {
          deps.log.info(
            "COMBO",
            `${deps.strategy} circuit-open wait: waiting ${Math.ceil(circuitOpenWait.waitMs / 1000)}s (reason=${circuitOpenWait.reason ?? "circuit_open"}) then retrying (attempt ${extra.comboCooldownAttempt.current + 1}/${deps.resilienceSettings.comboCooldownWait.maxAttempts})`
          );
          const completed = await waitForCooldownAwareRetry(circuitOpenWait.waitMs, deps.signal);
          if (!completed) {
            return errorResponse(499, "Request aborted");
          }
          extra.comboCooldownAttempt.current += 1;
          extra.comboCooldownBudgetLeftMs.current = Math.max(
            0,
            extra.comboCooldownBudgetLeftMs.current - circuitOpenWait.waitMs
          );
          state.freedModelsTried = undefined;
          resetForFreshDispatch();
          continue;
        }
        // #16319: a model-scoped cooldown is not a circuit-open skip. With zero
        // dispatched attempts nothing populates state.earliestRetryAfter, so the
        // general cooldown wait below never runs and a single-target combo
        // crystallized a hint-less 503 while the lock had seconds left. Ask the
        // same helper the post-dispatch path uses — it derives the wait from each
        // target's own lock and rejects quota/auth/not-found reasons — and
        // re-dispatch when a SHORT transient lock is about to clear.
        const modelLockWait = resolveComboCooldownWaitDecision({
          targets: targetsStillInPlay(state),
          earliestRetryAfter: null,
          attempt: extra.comboCooldownAttempt.current,
          budgetLeftMs: resolveCooldownWaitBudgetMs(extra),
          settings: deps.resilienceSettings.comboCooldownWait,
          lookupLock: (provider, connectionId, target) => {
            const rawModel = parseModel(target?.modelStr ?? "").model || "";
            if (!rawModel) return null;
            return lookupComboModelLockout(provider, connectionId, rawModel);
          },
          computeWaitMs: () => null,
        });
        if (modelLockWait.wait) {
          deps.log.info(
            "COMBO",
            `${deps.strategy} model-lock wait: waiting ${Math.ceil(modelLockWait.waitMs / 1000)}s (reason=${modelLockWait.reason ?? "model_lockout"}) then retrying (attempt ${extra.comboCooldownAttempt.current + 1}/${deps.resilienceSettings.comboCooldownWait.maxAttempts})`
          );
          const completed = await waitForCooldownAwareRetry(modelLockWait.waitMs, deps.signal);
          if (!completed) {
            return errorResponse(499, "Request aborted");
          }
          extra.comboCooldownAttempt.current += 1;
          extra.comboCooldownBudgetLeftMs.current = Math.max(
            0,
            extra.comboCooldownBudgetLeftMs.current - modelLockWait.waitMs
          );
          state.freedModelsTried = undefined;
          resetForFreshDispatch();
          continue;
        }
      }

      // All set retries exhausted — return the final error
      // #10681: finalize the decision trace (all targets failed or skipped).
      finalizeComboTrace(deps.traceInvocationId, state.orderedTargets);
      if (!state.lastStatus) {
        if (state.recordedAttempts === 0) {
          // #6238: every compat-kept target was skipped as unavailable and NONE
          // was ever attempted (recordedAttempts === 0). Before crystallizing
          // 503, probe the targets the compat pre-filter rejected — a
          // compat-rejected-but-healthy provider is a valid last-resort
          // fallback tier, not a permanently dropped target. Mirrors the
          // round-robin guard; a null result keeps the existing error path.
          if (extra.compatRejectedTargets.length > 0) {
            const compatFallbackResult = await attemptCompatRejectedFallback(
              extra.compatRejectedTargets,
              deps.body,
              {
                handleSingleModel: deps.handleSingleModelWithTimeout,
                isModelAvailable: deps.isModelAvailable,
                isProviderInCooldown: (target) =>
                  deps.resilienceSettings.providerCooldown.enabled &&
                  Boolean(target.provider && target.provider !== "unknown") &&
                  isProviderInCooldown(
                    target.provider as string,
                    target.connectionId as string | undefined,
                    deps.resilienceSettings
                  ),
                log: deps.log,
                strategy: deps.strategy,
              }
            );
            if (compatFallbackResult) {
              if (!compatFallbackResult.ok) return compatFallbackResult;
              recordComboRequest(deps.combo.name, null, {
                success: true,
                latencyMs: Date.now() - deps.startTime,
                fallbackCount: state.fallbackCount,
                strategy: deps.strategy,
              });
              return compatFallbackResult;
            }
          }
          notifyWebhookEvent("request.failed", {
            combo: deps.combo.name,
            reason: "ALL_TARGETS_SKIPPED",
            latencyMs,
            fallbackCount: state.fallbackCount,
          });
          // Every target sat behind an OPEN breaker: say so, with the providers and
          // the time until the next probe, instead of the generic skip whose recovery
          // hint points at quota and top-ups the breaker has nothing to do with.
          const circuitOpen = state.skippedForCircuitOpen
            ? collectCircuitOpenExclusions(state.orderedTargets)
            : null;
          const circuitOpenResponse = circuitOpen
            ? buildAllTargetsCoolingDownResponse(circuitOpen)
            : null;
          if (circuitOpenResponse) {
            deps.log.warn(
              "COMBO",
              `All targets skipped: circuit breaker open — ${formatPreDispatchExclusions(circuitOpen!)}`
            );
            return circuitOpenResponse;
          }
          if ((state.concurrencySpilloverSkips ?? 0) > 0) {
            return errorResponse(429, "Account capacity is temporarily unavailable.", {
              code: "concurrency_limited",
              type: "rate_limit_error",
              retryAfter: 1,
            });
          }
          const quotaSkip = formatQuotaSkipMessage(
            collectQuotaWindowExclusions(state.orderedTargets)
          );
          // #16319: the connection-level scan misses model-scoped cooldowns —
          // fold the earliest transient model-lock expiry into the same hint.
          const skippedRateLimitedUntil = earliestIsoInstant(
            await computeEarliestSkippedRateLimitedUntil(state.orderedTargets),
            await computeEarliestSkippedModelLockUntil(state.orderedTargets)
          );
          const retryHuman = skippedRateLimitedUntil
            ? formatRetryAfter(toRetryAfterDisplayValue(skippedRateLimitedUntil))
            : "";
          return withQuotaExhaustionClassification(
            errorResponseWithComboDiagnostics(
              skippedRateLimitedUntil ? 429 : 503,
              [
                quotaSkip
                  ? `Service temporarily unavailable: all targets were skipped by pre-dispatch filters (${quotaSkip})`
                  : "Service temporarily unavailable: all targets were skipped by pre-dispatch filters",
                retryHuman,
              ]
                .filter(Boolean)
                .join(" "),
              buildComboDiag(state, deps.traceInvocationId, "all_targets_skipped"),
              {
                code: "ALL_TARGETS_SKIPPED",
                type: skippedRateLimitedUntil ? "rate_limit_error" : "service_unavailable",
                retryAfter: skippedRateLimitedUntil,
              }
            ),
            state.observedFailure ? state.allObservedFailuresQuota : null
          );
        }
        notifyWebhookEvent("request.failed", {
          combo: deps.combo.name,
          reason: "ALL_ACCOUNTS_INACTIVE",
          latencyMs,
          fallbackCount: state.fallbackCount,
        });
        recordComboFailure(deps.effectiveSessionId, deps.combo.name);
        const inactiveRateLimitedUntil = await computeEarliestSkippedRateLimitedUntil(
          state.orderedTargets
        );
        const retryHuman = inactiveRateLimitedUntil
          ? formatRetryAfter(toRetryAfterDisplayValue(inactiveRateLimitedUntil))
          : "";
        return errorResponseWithComboDiagnostics(
          inactiveRateLimitedUntil ? 429 : 503,
          ["Service temporarily unavailable: all upstream accounts are inactive", retryHuman]
            .filter(Boolean)
            .join(" "),
          buildComboDiag(state, deps.traceInvocationId, "all_accounts_inactive"),
          {
            code: "ALL_ACCOUNTS_INACTIVE",
            type: inactiveRateLimitedUntil ? "rate_limit_error" : "service_unavailable",
            retryAfter: inactiveRateLimitedUntil,
          }
        );
      }

      // #10501: derive the terminal HTTP status from the structured per-target
      // outcomes instead of `state.lastStatus` (whichever target happened to fail
      // LAST). A 4xx is preserved only when the request itself is genuinely
      // invalid across every eligible target; a heterogeneous mix of failure
      // classes (e.g. a quality failure + a sibling's 401) normalizes to a
      // 5xx-class status reflecting an infra/provider problem, not a client
      // error. See comboErrorAggregation.ts::resolveComboTerminalStatus.
      const terminal = resolveSkippedConnectionCooldownTerminal(
        resolveComboTerminalStatus(state.comboErrors, state.lastStatus),
        state
      );
      const status = terminal.status;
      state.earliestRetryAfter = terminal.retryAfter ?? state.earliestRetryAfter;
      // #10314: build the terminal message from the structured per-target
      // outcomes (each distinct class+reason listed separately) instead of
      // mashing a single state.lastError with raw `[model (status)]` markers. Connection
      // identifiers are redacted. Falls back to state.lastError when no target recorded
      // a structured outcome.
      const msg =
        formatComboOutcomes(state.comboErrors) || state.lastError || "All combo models unavailable";

      // Cooldown-aware retry: instead of crystallizing a transient failure, wait
      // out a SHORT cooldown and re-run the whole set loop. Guarded by the helper
      // (quota_exhausted/auth/not-found excluded, ceiling, attempts, budget).
      // MAX_GLOBAL_ATTEMPTS still bounds total dispatches. Available to ALL combo
      // strategies when enabled — entry is driven by earliestRetryAfter + the
      // real model-lockout reason, NOT by whichever target last overwrote
      // `status` (a later 403 must not skip the allow-list check for an earlier
      // 429's retry-after hint). SECURITY (see comboCooldownRetry.ts header): the
      // allow-list is the PRIMARY barrier and `maxWaitMs` only the SECOND one.
      // Hardcoding reason:"rate_limit" would drop the primary barrier and leave
      // only the ceiling — which does NOT cover a quota_exhausted lock carrying a
      // SHORT upstream retry-after. Model lockouts are recorded for all strategies,
      // so the real reason is always available.
      // A failover-only failure ends the request (#23766), except in the extra round: the other
      // models were still locked there, and the next round skips the target that failed.
      if (
        !state.cachedQuotaFallbackUsed &&
        (!state.failoverOnlyFailureSeen || state.freedModelsTried) &&
        extra.comboCooldownWaitEnabled &&
        // A failed extra round may bring no retry time: the other models still have their locks.
        (state.earliestRetryAfter || state.freedModelsTried)
      ) {
        const decision = resolveWaitWithFreedModels(state, lookupComboModelLockout, {
          targets: targetsStillInPlay(state),
          earliestRetryAfter: state.earliestRetryAfter,
          attempt: extra.comboCooldownAttempt.current,
          budgetLeftMs: resolveCooldownWaitBudgetMs(extra),
          settings: deps.resilienceSettings.comboCooldownWait,
          // Key each lookup on the TARGET's own model: quota-share combos are
          // single-model/multi-account (so this is identical to the previous
          // state.orderedTargets[0] behavior), but heterogeneous combos carry a
          // different model per target.
          lookupLock: (provider, connectionId, target) => {
            const rawModel = parseModel(target?.modelStr ?? "").model || "";
            if (!rawModel) return null;
            return lookupComboModelLockout(provider, connectionId, rawModel);
          },
          computeWaitMs: (retryAfter) => computeClosestRetryAfter(retryAfter).waitMs,
          extraRoundAllowed: hasTimeForExtraRound(
            extra.comboTimeoutMs,
            extra.comboStartTime,
            deps.startTime
          ),
        });

        if (decision.wait) {
          deps.log.info(
            "COMBO",
            `${deps.strategy} ${decision.extraRound ? "extra round, not counted" : "cooldown wait"}: ${msg} — waiting ${Math.ceil(
              decision.waitMs / 1000
            )}s (reason=${decision.reason ?? "?"}) then retrying (attempt ${
              extra.comboCooldownAttempt.current + 1
            }/${deps.resilienceSettings.comboCooldownWait.maxAttempts})`
          );
          const completed = await waitForCooldownAwareRetry(decision.waitMs, deps.signal);
          if (!completed) {
            deps.log.info("COMBO", `${deps.strategy} cooldown wait aborted by client disconnect`);
            return errorResponse(499, "Request aborted");
          }
          if (!decision.extraRound) extra.comboCooldownAttempt.current += 1;
          extra.comboCooldownBudgetLeftMs.current = Math.max(
            0,
            extra.comboCooldownBudgetLeftMs.current - decision.waitMs
          );
          resetForFreshDispatch();
          continue;
        }
      }

      // #10681: finalize the decision trace after cooldown retries are exhausted.
      finalizeComboTrace(deps.traceInvocationId, state.orderedTargets);
      // Retry-after decoration is separate from the wait decision above: only
      // rate-limit-class final statuses may carry a `(reset after ...)` suffix
      // (see unavailableRetryGate.ts — do not stitch a peer target's window onto
      // a config-class status like 403/422).
      if (state.earliestRetryAfter && isRetryAfterEligibleStatus(status)) {
        const retryHuman = formatRetryAfter(toRetryAfterDisplayValue(state.earliestRetryAfter));
        deps.log.warn("COMBO", `All models failed | ${msg} (${retryHuman})`);
        return withQuotaExhaustionClassification(
          withComboTerminalLocalPolicy(
            unavailableResponse(status, msg, state.earliestRetryAfter, retryHuman),
            state.comboErrors
          ),
          terminal.quotaExhausted
        );
      }

      // Silent-stop fix: bump the failure counter (pin clears on 3rd consecutive) and emit
      // `try-auto` recovery action via buildRecoveryHint so the OC plugin can show "→ Try
      // model: auto" instead of an opaque 5xx. We pass the upstream retry-after seconds to
      // the hint so the client can render a precise "wait Ns and retry" message.
      deps.log.warn("COMBO", `All models failed | ${msg}`);
      const { pinClearedNow } = recordComboFailure(deps.effectiveSessionId, deps.combo.name);
      if (pinClearedNow) {
        deps.log.info(
          "COMBO",
          `Auto-cleared session_model_history pin for combo "${deps.combo.name}" after ${COMBO_FAILURE_THRESHOLD} consecutive failures to break the silent-stop loop`
        );
      }
      const retryAfterSeconds = undefined;
      // #10966: when every observed failure was independently classified as quota/
      // balance exhaustion (isQuotaExhaustionResponse, tracked via state.observeFailure's
      // state.allObservedFailuresQuota accumulator), stamp a stable `quota_exhausted`
      // terminalReason instead of forwarding the raw upstream error string. The raw
      // string falls through buildRecoveryHint's default branch ("retry" / "failed
      // transiently"), which is actively misleading for a durable wallet/quota
      // exhaustion. Retrying the same combo will never refill it. #18360 adds the
      // same treatment for an all-authentication failure.
      const terminalReason = resolveAllFailedTerminalReason(state);
      return withQuotaExhaustionClassification(
        withComboTerminalLocalPolicy(
          errorResponseWithComboDiagnostics(
            status,
            msg,
            buildComboDiag(state, deps.traceInvocationId, terminalReason, retryAfterSeconds),
            { code: resolveComboTerminalCode(state.comboErrors, status) }
          ),
          state.comboErrors
        ),
        state.observedFailure ? state.allObservedFailuresQuota : null
      );
    }

    // Final fallback — when the dispatch returned without crystallizing a status (rare).
    // Surface the recovery hint with a generic retry recommendation so the client at least
    // gets a non-opaque message instead of "Combo routing completed without an upstream response".
    recordComboFailure(deps.effectiveSessionId, deps.combo.name);
    return errorResponseWithComboDiagnostics(
      503,
      "Combo routing completed without an upstream response",
      buildNoUpstreamResponseDiagnostics(state.orderedTargets.length)
    );
  } finally {
    state.accountQueueTurn?.dispose();
    // #11804: always release the loop-safety timer. Covering every exit path by
    // construction here means a future `return` added to this function cannot
    // silently reintroduce the leak.
    if (activeLoopSafetyTimer) {
      clearTimeout(activeLoopSafetyTimer);
      activeLoopSafetyTimer = null;
    }
  }
}
