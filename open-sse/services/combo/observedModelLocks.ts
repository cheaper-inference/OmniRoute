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
  if (!lock) return;
  state.observedModelLocks ??= new Map();
  if (!isTransientComboCooldownReason(lock.reason)) {
    state.observedModelLocks.delete(target.executionKey);
    return;
  }
  state.observedModelLocks.set(target.executionKey, {
    provider,
    connectionId,
    rawModel,
    reason: lock.reason,
    untilMs: now + lock.remainingMs,
    notedAtMs: now,
  });
}

/**
 * A target whose remembered lock ran out and was not replaced, or null when there is none.
 * One that was already tried again this way and refused is left out (`freedModelsTried`).
 */
export function findFreedModel(
  state: ObservedLockState,
  lookupLock: LockLookup,
  now = Date.now()
): { executionKey: string; reason: string } | null {
  for (const [executionKey, seen] of state.observedModelLocks ?? []) {
    if (seen.untilMs > now || state.freedModelsTried?.has(executionKey)) continue;
    const live = lookupLock(seen.provider, seen.connectionId, seen.rawModel);
    // Without a pinned account the lookup covers every account of the model. A lock that is
    // older than the note belongs to another account, so the one that ran out is free.
    const free = !live || (!seen.connectionId && Date.parse(live.lockedAt) <= seen.notedAtMs);
    if (free) return { executionKey, reason: seen.reason };
  }
  return null;
}

/**
 * Decide the next wait of a combo whose targets all refused. A model that came back is tried
 * at once. If it refuses again, its short pause proved nothing: the combo waits for the other
 * models, as it would have without the extra try, and only then trusts that model again.
 */
export function resolveWaitWithFreedModels(
  state: ObservedLockState,
  lookupLock: LockLookup,
  input: Omit<ResolveComboCooldownDecisionInput, "targets" | "freedReason"> & {
    targets: ResolvedComboTarget[];
  }
): ResolveComboCooldownDecisionResult {
  const freed = findFreedModel(state, lookupLock);
  if (freed) {
    const decision = resolveComboCooldownWaitDecision({ ...input, freedReason: freed.reason });
    if (decision.wait) (state.freedModelsTried ??= new Set()).add(freed.executionKey);
    return decision;
  }
  const tried = state.freedModelsTried;
  state.freedModelsTried = undefined;
  if (tried?.size) {
    const others = input.targets.filter((target) => !tried.has(target.executionKey));
    const decision = resolveComboCooldownWaitDecision({ ...input, targets: others });
    if (decision.wait) return decision;
  }
  return resolveComboCooldownWaitDecision(input);
}
