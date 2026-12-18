/**
 * concurrencySpillover.ts — Per-target concurrency spillover for ordered combo strategies
 * and bounded contention waiting for context-cache-pinned sessions (#22421).
 *
 * Bridges combo target dispatch and `accountSemaphore` via the adoptable `AccountQueueTurn`
 * permit so:
 *  - Unpinned requests acquire a real `accountSemaphore` slot before dispatch honoring
 *    each connection's `max_concurrent` and the combo's `queueDepth` / `queueTimeoutMs`.
 *    When saturated (`SEMAPHORE_QUEUE_FULL` / `SEMAPHORE_TIMEOUT`), they cascade immediately
 *    to the next candidate in `orderedTargets` instead of stalling in a local queue.
 *  - Already-pinned `context_cache_protection` sessions wait in a bounded queue up to
 *    `queueTimeoutMs` to preserve their warm KV/prompt cache, and only release the pin
 *    and spill over if the wait expires or the bounded queue fills.
 *  - Adopted permits transfer into `executeProviderRequest` (holding through the full
 *    streaming/non-streaming lifecycle with zero double-counting); unadopted permits are
 *    released cleanly via `turn.dispose()`.
 *
 * @internal — not part of the public combo.ts barrel.
 */
import { isQuotaExhaustedForRequest } from "../../../src/domain/quotaCache.ts";
import { isModelLocked } from "../accountFallback.ts";
import {
  buildAccountSemaphoreKey,
  getAccountSemaphoreFullReason,
  waitForAccountSlot,
} from "../accountSemaphore.ts";
import {
  getCachedProviderConnectionById,
  getCachedProviderPoolConnections,
} from "../providerConnectionPool.ts";
import { hasFutureRateLimitUntil, normalizeConnectionStatus } from "./comboPredicates.ts";
import { lookupPositiveCap } from "./concurrencyCaps.ts";
import { createAccountQueueTurn, type AccountQueueTurn } from "./accountQueueTurn.ts";

const TERMINAL_POOL_STATUSES = new Set(["banned", "credits_exhausted", "deactivated", "expired"]);

export const PINNED_CONCURRENCY_TURN_TARGET = "__pinned_context_cache__";

export interface ConcurrencyCandidate {
  connectionId: string;
  provider: string;
  key: string;
  cap: number;
}

export type TargetConcurrencyPool =
  { gated: false } | { gated: true; candidates: ConcurrencyCandidate[] };

export type AcquireSpilloverResult =
  | { kind: "acquired"; turn: AccountQueueTurn; connectionId: string }
  | {
      kind: "saturated";
      code: "SEMAPHORE_QUEUE_FULL" | "SEMAPHORE_TIMEOUT";
      blocked: boolean;
    }
  | { kind: "aborted" };

function normalizeAllowedSet(ids?: readonly string[] | null): Set<string> | null {
  if (!Array.isArray(ids) || ids.length === 0) return null;
  const set = new Set<string>();
  for (const id of ids) {
    if (typeof id === "string" && id.trim().length > 0) set.add(id.trim());
  }
  return set.size > 0 ? set : null;
}

function resolveCandidateProvider(
  conn: Record<string, unknown> | null | undefined,
  fallback: string
): string {
  const raw = typeof conn?.provider === "string" ? conn.provider.trim() : "";
  return raw || fallback;
}

function isModelLockedForAnyProvider(
  provider: string,
  keyProvider: string,
  id: string,
  model?: string | null
): boolean {
  if (!model) return false;
  if (isModelLocked(keyProvider, id, model)) return true;
  return keyProvider !== provider && isModelLocked(provider, id, model);
}

function isCachedQuotaExhaustedForCandidate(args: {
  id: string;
  provider: string;
  keyProvider: string;
  model?: string | null;
  providerSpecificData?: unknown;
  ignoreCachedQuotaExhaustion?: boolean;
}): boolean {
  if (args.ignoreCachedQuotaExhaustion) return false;
  return isQuotaExhaustedForRequest(
    args.id,
    args.keyProvider || args.provider,
    args.model ?? null,
    args.providerSpecificData
  );
}

function isConnectionSelectableForConcurrency(args: {
  conn: Record<string, unknown>;
  id: string;
  provider: string;
  keyProvider: string;
  model?: string | null;
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
}): boolean {
  const {
    conn,
    id,
    provider,
    keyProvider,
    model,
    allowRateLimitedConnection,
    ignoreCachedQuotaExhaustion,
  } = args;
  if (conn.isActive === false || conn.isActive === 0) return false;
  const status = normalizeConnectionStatus(conn.testStatus);
  if (TERMINAL_POOL_STATUSES.has(status)) return false;
  if (!allowRateLimitedConnection) {
    if (status === "rate_limited" || hasFutureRateLimitUntil(conn.rateLimitedUntil)) {
      return false;
    }
  }
  if (isModelLockedForAnyProvider(provider, keyProvider, id, model)) return false;
  return !isCachedQuotaExhaustedForCandidate({
    id,
    provider,
    keyProvider,
    model,
    providerSpecificData: conn.providerSpecificData,
    ignoreCachedQuotaExhaustion,
  });
}

async function resolveExplicitConnectionCandidate(args: {
  explicitConnectionId: string;
  provider: string;
  keyAllow: Set<string> | null;
  bareModel: string | null;
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
}): Promise<TargetConcurrencyPool> {
  const {
    explicitConnectionId,
    provider,
    keyAllow,
    bareModel,
    allowRateLimitedConnection,
    ignoreCachedQuotaExhaustion,
  } = args;
  if (keyAllow && !keyAllow.has(explicitConnectionId)) return { gated: false };
  const cap = await lookupPositiveCap(explicitConnectionId);
  if (!cap) return { gated: false };

  let conn: Record<string, unknown> | null = null;
  try {
    conn = (await getCachedProviderConnectionById(explicitConnectionId)) as Record<
      string,
      unknown
    > | null;
  } catch {
    // Keep target provider on cache read error.
  }
  const keyProvider = resolveCandidateProvider(conn, provider);
  if (!keyProvider || keyProvider === "unknown") return { gated: false };

  const selectable = conn
    ? isConnectionSelectableForConcurrency({
        conn,
        id: explicitConnectionId,
        provider,
        keyProvider,
        model: bareModel,
        allowRateLimitedConnection,
        ignoreCachedQuotaExhaustion,
      })
    : !isModelLockedForAnyProvider(provider, keyProvider, explicitConnectionId, bareModel) &&
      !isCachedQuotaExhaustedForCandidate({
        id: explicitConnectionId,
        provider,
        keyProvider,
        model: bareModel,
        ignoreCachedQuotaExhaustion,
      });
  if (!selectable) return { gated: false };

  return {
    gated: true,
    candidates: [
      {
        connectionId: explicitConnectionId,
        provider: keyProvider,
        key: buildAccountSemaphoreKey({
          provider: keyProvider,
          accountKey: explicitConnectionId,
        }),
        cap,
      },
    ],
  };
}

async function resolveDynamicPoolCandidates(args: {
  provider: string;
  targetAllow: Set<string> | null;
  keyAllow: Set<string> | null;
  bareModel: string | null;
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
}): Promise<TargetConcurrencyPool> {
  const {
    provider,
    targetAllow,
    keyAllow,
    bareModel,
    allowRateLimitedConnection,
    ignoreCachedQuotaExhaustion,
  } = args;
  if (!provider || provider === "unknown") return { gated: false };

  let pool: Array<Record<string, unknown>>;
  try {
    const rows = await getCachedProviderPoolConnections({ provider, isActive: true });
    pool = Array.isArray(rows) ? (rows as Array<Record<string, unknown>>) : [];
  } catch {
    return { gated: false };
  }
  if (pool.length === 0) return { gated: false };

  const eligible = pool.filter((conn) => {
    const id = typeof conn?.id === "string" ? conn.id.trim() : "";
    if (!id) return false;
    if (targetAllow && !targetAllow.has(id)) return false;
    if (keyAllow && !keyAllow.has(id)) return false;
    return isConnectionSelectableForConcurrency({
      conn,
      id,
      provider,
      keyProvider: resolveCandidateProvider(conn, provider),
      model: bareModel,
      allowRateLimitedConnection,
      ignoreCachedQuotaExhaustion,
    });
  });
  if (eligible.length === 0) return { gated: false };

  const caps = await Promise.all(eligible.map((conn) => lookupPositiveCap(String(conn.id).trim())));
  const candidates: ConcurrencyCandidate[] = [];
  for (let i = 0; i < eligible.length; i++) {
    const cap = caps[i];
    // Any uncapped eligible connection means the target pool still has unbounded capacity.
    if (!cap) return { gated: false };
    const connectionId = String(eligible[i].id).trim();
    const keyProvider = resolveCandidateProvider(eligible[i], provider);
    candidates.push({
      connectionId,
      provider: keyProvider,
      key: buildAccountSemaphoreKey({ provider: keyProvider, accountKey: connectionId }),
      cap,
    });
  }

  return candidates.length > 0 ? { gated: true, candidates } : { gated: false };
}

/**
 * Resolve the concurrency-capped connection pool for a combo target (or context-cache pin).
 *
 * - Explicit `connectionId`: gated iff that connection is request-eligible (active, allowed
 *   by `apiKeyAllowedConnections`, not terminal, not rate-limited unless
 *   `allowRateLimitedConnection` is true, not model-locked, and not cached-quota-exhausted
 *   unless `ignoreCachedQuotaExhaustion` is true) and has a positive effective `maxConcurrent`.
 * - Dynamic target (`connectionId` null/empty): inspects request-eligible active pool
 *   connections for `provider` (respecting `allowedConnectionIds`, `apiKeyAllowedConnections`,
 *   terminal statuses, rate-limit cooldowns unless `allowRateLimitedConnection` is true,
 *   per-model locks, and cached quota exhaustion unless `ignoreCachedQuotaExhaustion` is true).
 *   If no eligible connection exists or ANY eligible connection is uncapped (`null`), returns
 *   `{ gated: false }`. Only when every request-eligible active connection has a positive cap
 *   does the target participate in spillover.
 *
 * Fail-open on lookup errors so transient DB cache misses never block dispatch.
 */
export async function resolveTargetConcurrencyCandidates(args: {
  provider: string | null | undefined;
  connectionId?: string | null;
  allowedConnectionIds?: readonly string[] | null;
  apiKeyAllowedConnections?: readonly string[] | null;
  model?: string | null;
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
}): Promise<TargetConcurrencyPool> {
  const provider = typeof args.provider === "string" ? args.provider.trim() : "";
  const explicitConnectionId =
    typeof args.connectionId === "string" && args.connectionId.trim().length > 0
      ? args.connectionId.trim()
      : null;
  const keyAllow = normalizeAllowedSet(args.apiKeyAllowedConnections);
  const bareModel =
    typeof args.model === "string" && args.model.trim().length > 0 ? args.model.trim() : null;

  if (explicitConnectionId) {
    return resolveExplicitConnectionCandidate({
      explicitConnectionId,
      provider,
      keyAllow,
      bareModel,
      allowRateLimitedConnection: args.allowRateLimitedConnection,
      ignoreCachedQuotaExhaustion: args.ignoreCachedQuotaExhaustion,
    });
  }

  return resolveDynamicPoolCandidates({
    provider,
    targetAllow: normalizeAllowedSet(args.allowedConnectionIds),
    keyAllow,
    bareModel,
    allowRateLimitedConnection: args.allowRateLimitedConnection,
    ignoreCachedQuotaExhaustion: args.ignoreCachedQuotaExhaustion,
  });
}

/**
 * Point-in-time check: is every candidate in a gated target pool currently full?
 * Returns `"blocked"` when all are blocked, `"occupied"` when full with at least one
 * occupied (non-blocked) candidate, or `null` when at least one candidate has room.
 */
export function getTargetPoolFullReason(
  candidates: readonly ConcurrencyCandidate[]
): "blocked" | "occupied" | null {
  if (candidates.length === 0) return null;
  let sawOccupied = false;
  for (const candidate of candidates) {
    const reason = getAccountSemaphoreFullReason(
      candidate.provider,
      candidate.connectionId,
      candidate.cap
    );
    if (reason === null) return null;
    if (reason === "occupied") sawOccupied = true;
  }
  return sawOccupied ? "occupied" : "blocked";
}

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { name?: unknown; code?: unknown };
  return err.name === "AbortError" || err.code === "ABORT_ERR";
}

function getSemaphoreErrorCode(error: unknown): string | null {
  if (!error || typeof error !== "object") return null;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : null;
}

async function tryFastAcquireFromPool(args: {
  targetExecutionKey: string;
  candidates: readonly ConcurrencyCandidate[];
  queueTimeoutMs: number;
  deadline: number;
  signal?: AbortSignal | null;
}): Promise<AcquireSpilloverResult | null> {
  const { targetExecutionKey, candidates, queueTimeoutMs, deadline, signal } = args;
  // Fast path: atomically claim any immediately available slot without raising
  // a stricter active gate limit (clamps to current gate.maxConcurrency via waitForAccountSlot).
  for (const candidate of candidates) {
    if (signal?.aborted) return { kind: "aborted" };
    try {
      const release = await waitForAccountSlot(candidate.key, candidate.cap, {
        failFast: true,
        signal,
      });
      if (signal?.aborted) {
        release();
        return { kind: "aborted" };
      }
      const turnDeadline = Math.max(deadline, Date.now() + Math.max(1, queueTimeoutMs));
      return {
        kind: "acquired",
        turn: createAccountQueueTurn(targetExecutionKey, candidate.key, turnDeadline, release),
        connectionId: candidate.connectionId,
      };
    } catch (error) {
      if (signal?.aborted || isAbortError(error)) return { kind: "aborted" };
      const code = getSemaphoreErrorCode(error);
      if (code === "SEMAPHORE_QUEUE_FULL" || code === "SEMAPHORE_TIMEOUT") continue;
      throw error;
    }
  }
  return null;
}

async function waitForBoundedCandidateTurn(args: {
  targetExecutionKey: string;
  queueable: readonly ConcurrencyCandidate[];
  queueDepth: number;
  remainingMs: number;
  deadline: number;
  signal?: AbortSignal | null;
}): Promise<AcquireSpilloverResult> {
  const { targetExecutionKey, queueable, queueDepth, remainingMs, deadline, signal } = args;
  const cancelOtherSlots = new AbortController();
  const waitSignal = signal
    ? AbortSignal.any([signal, cancelOtherSlots.signal])
    : cancelOtherSlots.signal;
  const waitDeadline = Date.now() + remainingMs;

  const waits = queueable.map((candidate) =>
    waitForAccountSlot(candidate.key, candidate.cap, {
      maxQueueSize: queueDepth,
      timeoutMs: remainingMs,
      signal: waitSignal,
    }).then((release) => {
      if (waitSignal.aborted) {
        release();
        waitSignal.throwIfAborted();
      }
      cancelOtherSlots.abort();
      const turnDeadline = Math.max(deadline, waitDeadline);
      return {
        kind: "acquired" as const,
        turn: createAccountQueueTurn(targetExecutionKey, candidate.key, turnDeadline, release),
        connectionId: candidate.connectionId,
      };
    })
  );

  try {
    return await Promise.any(waits);
  } catch (error) {
    if (signal?.aborted || isAbortError(error)) return { kind: "aborted" };
    if (error instanceof AggregateError) {
      const sawTimeout = error.errors.some(
        (inner) => getSemaphoreErrorCode(inner) === "SEMAPHORE_TIMEOUT"
      );
      return {
        kind: "saturated",
        code: sawTimeout ? "SEMAPHORE_TIMEOUT" : "SEMAPHORE_QUEUE_FULL",
        blocked: false,
      };
    }
    throw error;
  } finally {
    cancelOtherSlots.abort();
  }
}

/**
 * Acquire an adoptable `accountSemaphore` permit for one of `candidates`.
 *
 * 1. Fast path: tries `failFast: true` across each candidate in order so an open slot is
 *    taken atomically without ever queuing.
 * 2. Slow path (only when all candidates are currently full):
 *    - If all candidates are quota-blocked (`"blocked"`), fails immediately without queuing.
 *    - If `queueDepth <= 0`, fails immediately with `SEMAPHORE_QUEUE_FULL`.
 *    - Otherwise waits across all occupied (non-blocked) candidates via `Promise.any` up to
 *      `min(queueTimeoutMs, deadline - Date.now())` and `maxQueueSize: queueDepth`. The first
 *      granted slot cancels every sibling waiter so no duplicate permit is ever held.
 */
export async function acquireTargetConcurrencyTurn(args: {
  targetExecutionKey: string;
  candidates: readonly ConcurrencyCandidate[];
  queueDepth: number;
  queueTimeoutMs: number;
  deadline: number;
  signal?: AbortSignal | null;
}): Promise<AcquireSpilloverResult> {
  const { targetExecutionKey, candidates, queueDepth, queueTimeoutMs, deadline, signal } = args;
  if (signal?.aborted) return { kind: "aborted" };
  if (candidates.length === 0) {
    return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: false };
  }

  const fastResult = await tryFastAcquireFromPool({
    targetExecutionKey,
    candidates,
    queueTimeoutMs,
    deadline,
    signal,
  });
  if (fastResult) return fastResult;

  // All candidates were full on the fast path. Do not wait on quota-blocked gates.
  const queueable = candidates.filter(
    (c) => getAccountSemaphoreFullReason(c.provider, c.connectionId, c.cap) !== "blocked"
  );
  if (queueable.length === 0) {
    return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: true };
  }
  if (queueDepth <= 0) {
    return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: false };
  }

  const remainingMs = Math.min(queueTimeoutMs, Math.max(0, deadline - Date.now()));
  if (remainingMs <= 0) {
    return { kind: "saturated", code: "SEMAPHORE_TIMEOUT", blocked: false };
  }

  return waitForBoundedCandidateTurn({
    targetExecutionKey,
    queueable,
    queueDepth,
    remainingMs,
    deadline,
    signal,
  });
}
