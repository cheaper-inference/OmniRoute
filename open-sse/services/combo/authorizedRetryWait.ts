import { waitForCooldownAwareRetry } from "../../../src/sse/services/cooldownAwareRetry.ts";
import type { AttemptLoopDeps, AttemptLoopState } from "./attemptLoopTypes.ts";
import { COMBO_COOLDOWN_WAIT_MARGIN_MS, shouldWaitForComboCooldown } from "./comboCooldownRetry.ts";
import { COMBO_LOOP_SAFETY_TIMEOUT_MS, resolveDelayMs } from "./comboPredicates.ts";
import { readConnectionForCooldownGate } from "./executeTargetGates.ts";
import {
  resolvePersistedRetryCooldown,
  type PersistedRetryCooldown,
} from "./persistedConnectionCooldown.ts";

type RetryCooldownWait = NonNullable<AttemptLoopDeps["retryCooldownWait"]>;

/** dispatch = send the retry; client_disconnected = 499; stop = leave this target (null). */
type AuthorizedRetryOutcome = "dispatch" | "client_disconnected" | "stop";

type AuthorizedRetryOptions = {
  state: AttemptLoopState;
  deps: AttemptLoopDeps;
  target: { modelStr: string; connectionId?: string | null };
  targetSignal?: AbortSignal;
  retryDelayMs: number;
  cooldownWait: RetryCooldownWait;
  allowRateLimitedConnection: boolean;
};

/** The request-wide wait limits, or a per-target fallback when the loop did not pass them. */
export function resolveRetryCooldownWait(deps: AttemptLoopDeps): RetryCooldownWait {
  if (deps.retryCooldownWait) return deps.retryCooldownWait;
  const comboTimeoutMs = resolveDelayMs(deps.config.comboTimeoutMs, 0);
  return {
    attempt: { current: 0 },
    budgetLeftMs: { current: deps.resilienceSettings.comboCooldownWait?.budgetMs ?? 0 },
    deadline: deps.startTime + (comboTimeoutMs || COMBO_LOOP_SAFETY_TIMEOUT_MS),
  };
}

function outcomeAfterAbort(deps: AttemptLoopDeps): AuthorizedRetryOutcome {
  return deps.signal?.aborted ? "client_disconnected" : "stop";
}

type ComboCooldownWaitSettings = AttemptLoopDeps["resilienceSettings"]["comboCooldownWait"];

function decidePersistedCooldownWait(
  settings: ComboCooldownWaitSettings | undefined,
  persisted: PersistedRetryCooldown,
  cooldownWait: RetryCooldownWait
) {
  if (!settings) return null;
  const { cooldown } = persisted;
  return shouldWaitForComboCooldown({
    reason: cooldown?.reason,
    waitMs: cooldown ? cooldown.untilMs - Date.now() + COMBO_COOLDOWN_WAIT_MARGIN_MS : 0,
    attempt: cooldownWait.attempt.current,
    budgetLeftMs: cooldownWait.budgetLeftMs.current,
    settings,
  });
}

/** A cooldown that ends before the still-pending retry delay elapses needs no wait. */
function endsWithinGrace(persisted: PersistedRetryCooldown, graceMs: number): boolean {
  return Boolean(persisted.cooldown) && persisted.cooldown!.untilMs - Date.now() <= graceMs;
}

/** Only the part of the cooldown beyond the still-pending retry delay is waited out. */
function shiftCooldownByGrace(
  persisted: PersistedRetryCooldown,
  graceMs: number
): PersistedRetryCooldown {
  if (graceMs <= 0 || !persisted.cooldown) return persisted;
  return {
    ...persisted,
    cooldown: { ...persisted.cooldown, untilMs: persisted.cooldown.untilMs - graceMs },
  };
}

type PinnedRetryCooldownOutcome =
  { outcome: "dispatch" } | { outcome: "skip"; reason: string } | { outcome: "aborted" };

/**
 * Before a same-target retry, wait out (within the request's comboCooldownWait budget)
 * a transient cooldown the target's pinned connection persisted, typically from the very
 * failure being retried. Without it the retry is refused at credential selection and
 * never reaches the upstream. A concurrent request can extend or reclassify the row
 * while this waits, so the row is re-read after every wait. Shared by the priority loop
 * (waitForAuthorizedRetry) and the round-robin loop.
 */
export async function waitOutPinnedRetryCooldown(opts: {
  target: { modelStr: string; connectionId?: string | null };
  settings: ComboCooldownWaitSettings | undefined;
  cooldownWait: RetryCooldownWait;
  allowRateLimitedConnection: boolean;
  signal?: AbortSignal;
  isExpired: () => boolean;
  /**
   * Delay that still elapses before the retry is dispatched (round-robin sleeps
   * retryDelayMs afterwards). A cooldown ending within it needs no wait, and only
   * the remainder beyond it is waited out.
   */
  graceMs?: number;
}): Promise<PinnedRetryCooldownOutcome> {
  const graceMs = Math.max(0, opts.graceMs ?? 0);
  const { cooldownWait } = opts;
  let persistedCooldownWaited = false;
  for (;;) {
    const persisted = await resolvePersistedRetryCooldown(
      opts.target,
      (id) => readConnectionForCooldownGate(id, true),
      persistedCooldownWaited,
      opts.allowRateLimitedConnection
    );
    if (opts.isExpired() || opts.signal?.aborted) return { outcome: "aborted" };
    if (!persisted.skipReason) return { outcome: "dispatch" };
    if (endsWithinGrace(persisted, graceMs)) return { outcome: "dispatch" };
    const decision = decidePersistedCooldownWait(
      opts.settings,
      shiftCooldownByGrace(persisted, graceMs),
      cooldownWait
    );
    if (!decision?.wait) return { outcome: "skip", reason: persisted.skipReason };
    persistedCooldownWaited = true;
    cooldownWait.attempt.current++;
    cooldownWait.budgetLeftMs.current -= decision.waitMs;
    if (!(await waitForCooldownAwareRetry(decision.waitMs, opts.signal))) {
      return { outcome: "aborted" };
    }
  }
}

async function waitOutPersistedCooldown(
  opts: AuthorizedRetryOptions,
  retrySignal: AbortSignal,
  expire: () => void
): Promise<AuthorizedRetryOutcome> {
  const { state, deps, target, cooldownWait } = opts;
  const pinned = await waitOutPinnedRetryCooldown({
    target,
    settings: deps.resilienceSettings.comboCooldownWait,
    cooldownWait,
    allowRateLimitedConnection: opts.allowRateLimitedConnection,
    signal: retrySignal,
    isExpired: () => {
      if (Date.now() >= cooldownWait.deadline) expire();
      return state.comboExpired;
    },
  });
  if (pinned.outcome === "dispatch") return "dispatch";
  if (pinned.outcome === "aborted") return outcomeAfterAbort(deps);
  deps.log.info("COMBO", pinned.reason);
  state.fallbackCount++;
  return "stop";
}

/**
 * Sleep out an already-authorized retry delay, then wait out (within the shared cooldown
 * budget, combo deadline and abort signals) a transient cooldown persisted meanwhile.
 */
export async function waitForAuthorizedRetry(
  opts: AuthorizedRetryOptions
): Promise<AuthorizedRetryOutcome> {
  const { state, deps, targetSignal, cooldownWait } = opts;
  const deadlineController = new AbortController();
  const retrySignal = AbortSignal.any(
    [deps.signal, targetSignal, deadlineController.signal].filter((signal): signal is AbortSignal =>
      Boolean(signal)
    )
  );
  const expire = () => {
    state.comboExpired = true;
    deadlineController.abort();
  };
  const timeLeftMs = cooldownWait.deadline - Date.now();
  const deadlineTimer = setTimeout(expire, Math.max(0, timeLeftMs));
  if (timeLeftMs <= 0) expire();
  try {
    if (!(await waitForCooldownAwareRetry(opts.retryDelayMs, retrySignal))) {
      return outcomeAfterAbort(deps);
    }
    return await waitOutPersistedCooldown(opts, retrySignal, expire);
  } finally {
    clearTimeout(deadlineTimer);
  }
}
