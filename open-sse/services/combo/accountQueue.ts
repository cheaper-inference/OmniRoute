import {
  buildAccountSemaphoreKey,
  getAccountSemaphoreFullReason,
  waitForAccountSlot,
} from "../accountSemaphore.ts";
import { getAccountQueuePolicy, hasAccountQueue } from "../accountQueuePolicy.ts";
import { readConnectionForCooldownGate } from "../providerConnectionPool.ts";
import type { AttemptLoopState } from "./attemptLoopTypes.ts";
import { hasFutureRateLimitUntil } from "./comboPredicates.ts";
import { createAccountQueueTurn, type AccountQueueTurn } from "./accountQueueTurn.ts";
import { resolvePersistedRetryCooldown } from "./persistedConnectionCooldown.ts";

/** A queued send has to recheck the actual selected row, under every provider id that shares it. */
export async function canDispatchQueuedAccount(
  id: string,
  model: string,
  trustedLiveCheck: boolean
): Promise<boolean> {
  const row = await readConnectionForCooldownGate(id, true).catch(() => null);
  if (!row || row.isActive !== true || !hasAccountQueue(row.provider)) return false;
  const eligibility = await resolvePersistedRetryCooldown(
    { connectionId: id, modelStr: model },
    async () => row,
    true
  );
  if (!eligibility.skipReason) return true;
  if (!trustedLiveCheck) return false;
  // The dashboard can check a known transient cooldown or a legacy status-only cooldown.
  if (eligibility.cooldown) return true;
  return (
    row.testStatus === "rate_limited" &&
    !row.lastErrorType &&
    !row.lastError &&
    (row.errorCode == null || Number(row.errorCode) === 429) &&
    hasFutureRateLimitUntil(row.rateLimitedUntil)
  );
}

export function isUnqueueableAccount(provider: string, id: string, cap: number): boolean {
  const reason = getAccountSemaphoreFullReason(provider, id, cap);
  return reason === "blocked" || (reason === "occupied" && !hasAccountQueue(provider));
}

interface QueuedAccountCandidate {
  executionKey: string;
  key: string;
  cap: number;
  depth: number;
}

function collectQueuedAccountCandidates(
  state: AttemptLoopState,
  terminal: Response | null
): QueuedAccountCandidate[] {
  const skips = state.accountQueueSkips;
  if (!skips?.size) return [];
  const candidates: QueuedAccountCandidate[] = [];
  const seen = new Set<string>();
  for (const target of state.orderedTargets) {
    const cap = skips.get(target.executionKey);
    if (!cap || !target.connectionId || (terminal && !target.fallbackOnlyOnQuotaExhaustion))
      continue;
    const key = buildAccountSemaphoreKey({
      provider: target.provider,
      accountKey: target.connectionId,
    });
    if (seen.has(key)) continue;
    seen.add(key);
    const depth = getAccountQueuePolicy(target.provider)?.maxDepth ?? 0;
    candidates.push({ executionKey: target.executionKey, key, cap, depth });
  }
  return candidates;
}

/** A waiting turn may use only a connection which passed the normal routing gates. */
export async function waitForAccountQueueTurn(
  state: AttemptLoopState,
  terminal: Response | null,
  queueDepth: number,
  deadline: number,
  signal?: AbortSignal | null
): Promise<AccountQueueTurn | null> {
  if (
    state.accountQueueTarget ||
    state.globalAttempts ||
    state.comboExpired ||
    signal?.aborted ||
    Date.now() >= deadline ||
    (terminal && terminal !== state.accountQueueCapacityStop)
  )
    return null;

  const candidates = collectQueuedAccountCandidates(state, terminal);
  if (candidates.length === 0) return null;

  const poolQueueDepth = candidates.reduce(
    (total, candidate) => total + (queueDepth > 0 ? queueDepth : candidate.depth),
    0
  );
  const cancelOtherSlots = new AbortController();
  const waitSignal = signal
    ? AbortSignal.any([signal, cancelOtherSlots.signal])
    : cancelOtherSlots.signal;
  const waits = candidates.map(({ executionKey, key, cap }) =>
    waitForAccountSlot(key, cap, {
      maxQueueSize: poolQueueDepth,
      timeoutMs: Math.max(1, deadline - Date.now()),
      signal: waitSignal,
    }).then((release) => {
      if (waitSignal.aborted) {
        release();
        waitSignal.throwIfAborted();
      }
      cancelOtherSlots.abort();
      return createAccountQueueTurn(executionKey, key, deadline, release);
    })
  );
  try {
    return await Promise.any(waits);
  } catch (err) {
    if (!(err instanceof AggregateError)) throw err;
    return null;
  } finally {
    cancelOtherSlots.abort();
  }
}
