/**
 * Temporary model locks seen during one combo dispatch.
 *
 * The cooldown wait reads the locks that are still live when every target has refused. A lock
 * that ran out while a slower target was refusing is gone by then, so the combo sat out the
 * slower target's pause with a usable model at hand. Remembering each target's lock tells
 * "came back" apart from "was never locked".
 */
import { parseModel } from "../model.ts";
import {
  isTransientComboCooldownReason,
  resolveComboCooldownWaitDecision,
  type ResolveComboCooldownDecisionInput,
  type ResolveComboCooldownDecisionResult,
} from "./comboCooldownRetry.ts";
import type { ResolvedComboTarget } from "./types.ts";

export interface ObservedModelLock {
  provider: string;
  connectionId: string;
  rawModel: string;
  reason: string;
  untilMs: number;
  notedAtMs: number;
}

type ObservedLockState = {
  observedModelLocks?: Map<string, ObservedModelLock>;
  freedModelsTried?: Set<string>;
};

type LockLookup = (
  provider: string,
  connectionId: string,
  rawModel: string
) => { reason: string; remainingMs: number; lockedAt: string } | null;

/** Remember the temporary lock a tried target holds, if any. Other reasons are not remembered. */
export function noteModelLock(
  state: ObservedLockState,
  target: ResolvedComboTarget,
  lookupLock: LockLookup,
  now = Date.now()
): void {
  const provider = target.provider || "";
  const rawModel = parseModel(target.modelStr).model || "";
  if (!provider || !rawModel) return;
  const connectionId = target.connectionId || "";
  const lock = lookupLock(provider, connectionId, rawModel);
  // An older note would make a target that just failed without a lock look free.
  if (!lock || !isTransientComboCooldownReason(lock.reason)) {
    state.observedModelLocks?.delete(target.executionKey);
    return;
  }
  state.observedModelLocks ??= new Map();
  state.observedModelLocks.set(target.executionKey, {
    provider,
    connectionId,
    rawModel,
    reason: lock.reason,
    untilMs: now + lock.remainingMs,
    notedAtMs: now,
  });
}

/** Targets whose remembered lock ran out and was not replaced: execution key and lock reason. */
export function findFreedModels(
  state: ObservedLockState,
  lookupLock: LockLookup,
  now = Date.now()
): Map<string, string> {
  const freed = new Map<string, string>();
  for (const [executionKey, seen] of state.observedModelLocks ?? []) {
    if (seen.untilMs > now) continue;
    const live = lookupLock(seen.provider, seen.connectionId, seen.rawModel);
    // Without a pinned account the lookup covers every account of the model. A lock that is
    // older than the note belongs to another account, so the one that ran out is free.
    const free = !live || (!seen.connectionId && Date.parse(live.lockedAt) <= seen.notedAtMs);
    if (free) freed.set(executionKey, seen.reason);
  }
  return freed;
}

/**
 * Whether one more round fits before the combo deadline, taking the round that just failed as
 * the measure. Without this, an answer that was ready becomes a COMBO_TIMEOUT.
 */
export function hasTimeForExtraRound(
  comboTimeoutMs: number,
  comboStartedAtMs: number,
  roundStartedAtMs: number,
  now = Date.now()
): boolean {
  if (comboTimeoutMs <= 0) return true;
  return comboStartedAtMs + comboTimeoutMs - now > now - roundStartedAtMs;
}

/**
 * Decide the next wait of a combo whose targets all refused.
 *
 * Models that came back are tried at once, in one extra round that does not count as a wait
 * (`extraRound`). If that round fails too, the next wait is for the models that were still
 * locked when it started, as it would have been without the extra round. A counted wait has to
 * happen before another extra round, so there are never more extra rounds than allowed waits.
 */
export function resolveWaitWithFreedModels(
  state: ObservedLockState,
  lookupLock: LockLookup,
  input: Omit<ResolveComboCooldownDecisionInput, "targets" | "freedReason"> & {
    targets: ResolvedComboTarget[];
    extraRoundAllowed: boolean;
  }
): ResolveComboCooldownDecisionResult & { extraRound?: boolean } {
  const { extraRoundAllowed, ...decisionInput } = input;
  const freed = findFreedModels(state, lookupLock);
  const tried = state.freedModelsTried;
  state.freedModelsTried = undefined;

  if (!tried) {
    const [freedReason] = freed.values();
    if (!freedReason || !extraRoundAllowed) return resolveComboCooldownWaitDecision(decisionInput);
    const decision = resolveComboCooldownWaitDecision({ ...decisionInput, freedReason });
    if (decision.wait) state.freedModelsTried = new Set(freed.keys());
    return { ...decision, extraRound: decision.wait };
  }

  const others = input.targets.filter((target) => !tried.has(target.executionKey));
  const freedReason = others.map((target) => freed.get(target.executionKey)).find(Boolean);
  const decision = resolveComboCooldownWaitDecision({
    ...decisionInput,
    targets: others,
    // Whatever the extra round answered, only the locks of the others matter here.
    earliestRetryAfter: null,
    freedReason,
  });
  return decision.wait ? decision : resolveComboCooldownWaitDecision(decisionInput);
}
