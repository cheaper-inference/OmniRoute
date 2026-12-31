/**
 * Per-target concurrency spillover for ordered combo strategies and bounded
 * contention waiting for context-cache-pinned sessions (#22421).
 *
 * @internal — not part of the public combo.ts barrel.
 */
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
import { isQuotaExhaustedForRequest } from "./quotaStrategies.ts";

const TERMINAL_POOL_STATUSES = new Set(["banned", "credits_exhausted", "deactivated", "expired"]);
export const PINNED_CONCURRENCY_TURN_TARGET = "__pinned_context_cache__";

export interface ConcurrencyCandidate {
  connectionId: string;
  provider: string;
  key: string;
  cap: number;
  /** This account already serves the conversation, so a slot on it stays on it. */
  serving?: boolean;
}
export type TargetConcurrencyPool =
  { gated: false } | { gated: true; candidates: ConcurrencyCandidate[] };
export type AcquireSpilloverResult =
  | { kind: "acquired"; turn: AccountQueueTurn; connectionId: string }
  | { kind: "saturated"; code: "SEMAPHORE_QUEUE_FULL" | "SEMAPHORE_TIMEOUT"; blocked: boolean }
  | { kind: "aborted" };

interface EligibilityCtx {
  provider: string;
  model: string | null;
  allowRateLimited?: boolean;
  ignoreCachedQuota?: boolean;
}

const toIdSet = (ids?: readonly string[] | null): Set<string> | null => {
  if (!Array.isArray(ids) || ids.length === 0) return null;
  const trimmed = ids.flatMap((id) => (typeof id === "string" && id.trim() ? [id.trim()] : []));
  return trimmed.length ? new Set(trimmed) : null;
};

const candidateProvider = (conn: Record<string, unknown> | null | undefined, fallback: string) =>
  (typeof conn?.provider === "string" && conn.provider.trim()) || fallback;

const toCandidate = (id: string, provider: string, cap: number): ConcurrencyCandidate => ({
  connectionId: id,
  provider,
  key: buildAccountSemaphoreKey({ provider, accountKey: id }),
  cap,
});

function isModelOrQuotaBlocked(
  id: string,
  keyProvider: string,
  ctx: EligibilityCtx,
  providerSpecificData?: unknown
): boolean {
  const locked =
    Boolean(ctx.model) &&
    (isModelLocked(keyProvider, id, ctx.model!) ||
      (keyProvider !== ctx.provider && isModelLocked(ctx.provider, id, ctx.model!)));
  if (locked) return true;
  return (
    !ctx.ignoreCachedQuota &&
    isQuotaExhaustedForRequest(id, keyProvider || ctx.provider, ctx.model, providerSpecificData)
  );
}

function isConnEligible(
  conn: Record<string, unknown>,
  id: string,
  keyProvider: string,
  ctx: EligibilityCtx
): boolean {
  if (conn.isActive === false || conn.isActive === 0) return false;
  const status = normalizeConnectionStatus(conn.testStatus);
  if (TERMINAL_POOL_STATUSES.has(status)) return false;
  if (
    !ctx.allowRateLimited &&
    (status === "rate_limited" || hasFutureRateLimitUntil(conn.rateLimitedUntil))
  )
    return false;
  return !isModelOrQuotaBlocked(id, keyProvider, ctx, conn.providerSpecificData);
}

async function resolveExplicitCandidate(
  id: string,
  keyAllow: Set<string> | null,
  ctx: EligibilityCtx
): Promise<TargetConcurrencyPool> {
  if (keyAllow && !keyAllow.has(id)) return { gated: false };
  const cap = await lookupPositiveCap(id);
  if (!cap) return { gated: false };
  const conn = (await getCachedProviderConnectionById(id).catch(() => null)) as Record<
    string,
    unknown
  > | null;
  const keyProvider = candidateProvider(conn, ctx.provider);
  if (!keyProvider || keyProvider === "unknown") return { gated: false };
  const ok = conn
    ? isConnEligible(conn, id, keyProvider, ctx)
    : !isModelOrQuotaBlocked(id, keyProvider, ctx);
  return ok ? { gated: true, candidates: [toCandidate(id, keyProvider, cap)] } : { gated: false };
}

async function resolveDynamicCandidates(
  targetAllow: Set<string> | null,
  keyAllow: Set<string> | null,
  ctx: EligibilityCtx,
  preferredConnectionId?: string | null
): Promise<TargetConcurrencyPool> {
  if (!ctx.provider || ctx.provider === "unknown") return { gated: false };
  const rows = await getCachedProviderPoolConnections({
    provider: ctx.provider,
    isActive: true,
  }).catch(() => null);
  const pool = Array.isArray(rows) ? (rows as Array<Record<string, unknown>>) : [];
  const eligible = pool.filter((conn) => {
    const id = typeof conn?.id === "string" ? conn.id.trim() : "";
    if (!id || (targetAllow && !targetAllow.has(id)) || (keyAllow && !keyAllow.has(id)))
      return false;
    return isConnEligible(conn, id, candidateProvider(conn, ctx.provider), ctx);
  });
  if (eligible.length === 0) return { gated: false };
  // The account serving the conversation is tried first; its siblings only when it is full.
  const preferred = eligible.findIndex((conn) => conn.id === preferredConnectionId);
  if (preferred > 0) eligible.unshift(...eligible.splice(preferred, 1));

  const caps = await Promise.all(eligible.map((c) => lookupPositiveCap(String(c.id).trim())));
  if (caps.some((cap) => !cap)) return { gated: false };
  return {
    gated: true,
    candidates: eligible.map((c, i) => ({
      ...toCandidate(String(c.id).trim(), candidateProvider(c, ctx.provider), caps[i]!),
      serving: c.id === preferredConnectionId,
    })),
  };
}

/** Resolve the request-eligible concurrency-capped pool for a combo target or pin (fail-open). */
export async function resolveTargetConcurrencyCandidates(args: {
  provider: string | null | undefined;
  connectionId?: string | null;
  allowedConnectionIds?: readonly string[] | null;
  /** Account that served the conversation, on a target that names no account of its own. */
  preferredConnectionId?: string | null;
  apiKeyAllowedConnections?: readonly string[] | null;
  model?: string | null;
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
}): Promise<TargetConcurrencyPool> {
  const ctx: EligibilityCtx = {
    provider: typeof args.provider === "string" ? args.provider.trim() : "",
    model: typeof args.model === "string" && args.model.trim() ? args.model.trim() : null,
    allowRateLimited: args.allowRateLimitedConnection,
    ignoreCachedQuota: args.ignoreCachedQuotaExhaustion,
  };
  const keyAllow = toIdSet(args.apiKeyAllowedConnections);
  const explicitId =
    typeof args.connectionId === "string" && args.connectionId.trim()
      ? args.connectionId.trim()
      : null;
  return explicitId
    ? resolveExplicitCandidate(explicitId, keyAllow, ctx)
    : resolveDynamicCandidates(
        toIdSet(args.allowedConnectionIds),
        keyAllow,
        ctx,
        args.preferredConnectionId
      );
}

/** Returns `"blocked"`, `"occupied"`, or `null` when at least one candidate has room. */
export function getTargetPoolFullReason(
  candidates: readonly ConcurrencyCandidate[]
): "blocked" | "occupied" | null {
  if (candidates.length === 0) return null;
  let sawOccupied = false;
  for (const c of candidates) {
    const reason = getAccountSemaphoreFullReason(c.provider, c.connectionId, c.cap);
    if (reason === null) return null;
    if (reason === "occupied") sawOccupied = true;
  }
  return sawOccupied ? "occupied" : "blocked";
}

const errCode = (e: unknown) =>
  e && typeof e === "object" && typeof (e as { code?: unknown }).code === "string"
    ? (e as { code: string }).code
    : null;
const isAbort = (e: unknown) =>
  (e && typeof e === "object" && (e as { name?: unknown }).name === "AbortError") ||
  errCode(e) === "ABORT_ERR";

export function combineAbortSignals(
  a?: AbortSignal | null,
  b?: AbortSignal | null
): AbortSignal | null {
  return a && b ? AbortSignal.any([a, b]) : (a ?? b ?? null);
}

/**
 * Accounts credential selection may move the reservation to. The pool is in priority order, so
 * without this the first free account would win and the provider's account strategy never ran.
 */
const movableSiblings = (
  reserved: ConcurrencyCandidate,
  pool: readonly ConcurrencyCandidate[]
): readonly ConcurrencyCandidate[] => (reserved.serving || pool.length < 2 ? [] : pool);

async function tryFastAcquire(
  targetExecutionKey: string,
  candidates: readonly ConcurrencyCandidate[],
  turnDeadline: number,
  signal?: AbortSignal | null
): Promise<AcquireSpilloverResult | null> {
  for (const c of candidates) {
    if (signal?.aborted) return { kind: "aborted" };
    try {
      const release = await waitForAccountSlot(c.key, c.cap, { failFast: true, signal });
      if (signal?.aborted) {
        release();
        return { kind: "aborted" };
      }
      return {
        kind: "acquired",
        turn: createAccountQueueTurn(
          targetExecutionKey,
          c.key,
          turnDeadline,
          release,
          movableSiblings(c, candidates)
        ),
        connectionId: c.connectionId,
      };
    } catch (error) {
      if (signal?.aborted || isAbort(error)) return { kind: "aborted" };
      const code = errCode(error);
      if (code === "SEMAPHORE_QUEUE_FULL" || code === "SEMAPHORE_TIMEOUT") continue;
      throw error;
    }
  }
  return null;
}

async function waitBoundedTurn(
  targetExecutionKey: string,
  queueable: readonly ConcurrencyCandidate[],
  queueDepth: number,
  remainingMs: number,
  deadline: number,
  signal?: AbortSignal | null
): Promise<AcquireSpilloverResult> {
  const cancelSiblings = new AbortController();
  const waitSignal = combineAbortSignals(signal, cancelSiblings.signal)!;
  const turnDeadline = Math.max(deadline, Date.now() + remainingMs);
  const waits = queueable.map((c) =>
    waitForAccountSlot(c.key, c.cap, {
      maxQueueSize: queueDepth,
      timeoutMs: remainingMs,
      signal: waitSignal,
    }).then((release) => {
      if (waitSignal.aborted) {
        release();
        waitSignal.throwIfAborted();
      }
      cancelSiblings.abort();
      return {
        kind: "acquired" as const,
        turn: createAccountQueueTurn(
          targetExecutionKey,
          c.key,
          turnDeadline,
          release,
          movableSiblings(c, queueable)
        ),
        connectionId: c.connectionId,
      };
    })
  );
  try {
    return await Promise.any(waits);
  } catch (error) {
    if (signal?.aborted || isAbort(error)) return { kind: "aborted" };
    if (error instanceof AggregateError) {
      const timedOut = error.errors.some((e) => errCode(e) === "SEMAPHORE_TIMEOUT");
      return {
        kind: "saturated",
        code: timedOut ? "SEMAPHORE_TIMEOUT" : "SEMAPHORE_QUEUE_FULL",
        blocked: false,
      };
    }
    throw error;
  } finally {
    cancelSiblings.abort();
  }
}

/** Acquire an adoptable `accountSemaphore` permit: fail-fast scan first, then bounded queue wait. */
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
  if (candidates.length === 0)
    return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: false };

  const fast = await tryFastAcquire(
    targetExecutionKey,
    candidates,
    Math.max(deadline, Date.now() + Math.max(1, queueTimeoutMs)),
    signal
  );
  if (fast) return fast;

  const queueable = candidates.filter(
    (c) => getAccountSemaphoreFullReason(c.provider, c.connectionId, c.cap) !== "blocked"
  );
  if (queueable.length === 0)
    return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: true };
  if (queueDepth <= 0) return { kind: "saturated", code: "SEMAPHORE_QUEUE_FULL", blocked: false };
  const remainingMs = Math.min(queueTimeoutMs, Math.max(0, deadline - Date.now()));
  if (remainingMs <= 0) return { kind: "saturated", code: "SEMAPHORE_TIMEOUT", blocked: false };
  return waitBoundedTurn(targetExecutionKey, queueable, queueDepth, remainingMs, deadline, signal);
}

/** Resolve the target pool and, if gated, acquire a concurrency turn in one step. */
export async function resolveAndAcquireConcurrencyTurn(
  args: Parameters<typeof resolveTargetConcurrencyCandidates>[0] &
    Omit<Parameters<typeof acquireTargetConcurrencyTurn>[0], "candidates">
): Promise<{ kind: "ungated" } | AcquireSpilloverResult> {
  const pool = await resolveTargetConcurrencyCandidates(args);
  return pool.gated
    ? acquireTargetConcurrencyTurn({ ...args, candidates: pool.candidates })
    : { kind: "ungated" };
}
