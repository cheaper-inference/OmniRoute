import { getDbInstance } from "../db/core";
import {
  upsertSemanticMemoryPoint,
  syncSemanticMemoryPoint,
  deleteSemanticMemoryPoint,
  getQdrantSyncTimeouts,
  raceWithAbort,
  type QdrantWriteMode,
  type SemanticMemoryPointInput,
} from "./qdrant";
import { QdrantTimeoutError } from "./qdrantTransport";
import { logger } from "../../../open-sse/utils/logger.ts";
import { sanitizeErrorMessage } from "../../../open-sse/utils/error.ts";

const log = logger("MEMORY_STORE");

type QdrantSyncKind = "upsert" | "delete" | "reconcile";
export type QdrantAbortReason = "timeout" | "deleted" | "superseded";

interface QueuedQdrantJob {
  controller: AbortController;
  kind: QdrantSyncKind;
  started: boolean;
  mutating: boolean;
  reembed: boolean;
  abortReason?: QdrantAbortReason;
  timeoutLogged: boolean;
  /** Callers waiting for this job (or the newer job that coalesced it) to finish. */
  waiters: Array<() => void>;
}

interface QdrantSyncChainState {
  tail: Promise<void>;
  jobs: Set<QueuedQdrantJob>;
  pendingReembed: boolean;
}

interface QdrantJobContext {
  signal: AbortSignal;
  effectiveReembed: boolean;
  markMutating: () => void;
  getAbortReason: () => QdrantAbortReason | undefined;
  tryMarkTimeoutLogged: () => boolean;
  timeoutMs: number;
}

type QdrantSyncTask = (ctx: QdrantJobContext) => Promise<boolean>;

interface QdrantResultSummary {
  ok: boolean;
  latencyMs: number;
  mode?: string;
  error?: string;
  timedOut?: boolean;
  timeoutMs?: number;
}

interface MemoryPointRow {
  id: string;
  api_key_id: string;
  session_id: string | null;
  key: string | null;
  content: string;
  metadata: string | null;
  created_at: string;
  expires_at: string | null;
}

type LatestPointLookup =
  | { status: "found"; input: SemanticMemoryPointInput }
  | { status: "missing" }
  | { status: "error" };

const MAX_QDRANT_RECONCILE_DEPTH = 2;
const _qdrantSyncChains = new Map<string, QdrantSyncChainState>();
const _deletingMemoryIds = new Set<string>();
const _pendingReconcileTimers = new Map<
  number,
  { timer: ReturnType<typeof setTimeout>; memoryId: string; mode: QdrantWriteMode }
>();
const _lateCleanupTimers = new Map<string, ReturnType<typeof setTimeout>>();

function parseMetadataJson(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "string" || value.trim() === "") return {};
  try {
    const parsed = JSON.parse(value);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function abortJob(job: QueuedQdrantJob, reason: QdrantAbortReason, error: Error): void {
  if (job.controller.signal.aborted) return;
  job.abortReason = reason;
  job.controller.abort(error);
}

function tryMarkJobTimeoutLogged(job: QueuedQdrantJob): boolean {
  if (job.timeoutLogged) return false;
  job.timeoutLogged = true;
  return true;
}

function notifyJobWaiters(job: QueuedQdrantJob): void {
  if (job.waiters.length === 0) return;
  const resolvers = job.waiters;
  job.waiters = [];
  for (const resolve of resolvers) {
    resolve();
  }
}

function getOrCreateChainState(id: string): QdrantSyncChainState {
  let state = _qdrantSyncChains.get(id);
  if (!state) {
    state = { tail: Promise.resolve(), jobs: new Set(), pendingReembed: false };
    _qdrantSyncChains.set(id, state);
  }
  return state;
}

function supersedePriorJobs(
  state: QdrantSyncChainState,
  kind: QdrantSyncKind,
  initialReembed: boolean
): { inheritedReembed: boolean; inheritedWaiters: Array<() => void> } {
  let inheritedReembed = initialReembed;
  const inheritedWaiters: Array<() => void> = [];
  for (const prior of state.jobs) {
    if (kind === "delete") {
      // Abort queued or preparatory-stage upsert/reconcile jobs immediately; keep outbound
      // mutating HTTP writes and active deletes serialized behind their bounded timeout.
      if (prior.kind !== "delete" && !prior.mutating) {
        abortJob(prior, "deleted", new Error("Superseded by memory deletion"));
      }
    } else if (kind === "upsert" && prior.kind === "upsert" && !prior.started) {
      if (prior.reembed) inheritedReembed = true;
      // Transfer waiters from the coalesced upsert so callers awaiting ownership sync
      // wait for the replacement job instead of resolving early when the skipped job returns.
      if (prior.waiters.length > 0) {
        inheritedWaiters.push(...prior.waiters);
        prior.waiters = [];
      }
      abortJob(prior, "superseded", new Error("Superseded by newer memory update"));
    }
  }
  return { inheritedReembed, inheritedWaiters };
}

function clearPendingReembedIfDone(state: QdrantSyncChainState, job: QueuedQdrantJob): void {
  const hasNewerPendingReembed = Array.from(state.jobs).some(
    (other) =>
      other !== job &&
      other.kind === "upsert" &&
      !other.started &&
      other.reembed &&
      !other.controller.signal.aborted
  );
  if (!hasNewerPendingReembed) {
    state.pendingReembed = false;
  }
}

async function runQueuedJob(
  id: string,
  state: QdrantSyncChainState,
  job: QueuedQdrantJob,
  task: QdrantSyncTask,
  timeoutMs: number
): Promise<void> {
  if (job.controller.signal.aborted) return;
  job.started = true;
  const effectiveReembed = job.kind === "upsert" ? job.reembed || state.pendingReembed : false;
  const timer = setTimeout(() => {
    abortJob(
      job,
      "timeout",
      new QdrantTimeoutError(timeoutMs, `Qdrant sync timed out after ${timeoutMs}ms`)
    );
  }, timeoutMs);
  timer.unref?.();
  try {
    const succeeded = await raceWithAbort(
      task({
        signal: job.controller.signal,
        effectiveReembed,
        markMutating: () => {
          job.mutating = true;
        },
        getAbortReason: () => job.abortReason,
        tryMarkTimeoutLogged: () => tryMarkJobTimeoutLogged(job),
        timeoutMs,
      }),
      job.controller.signal
    );
    if (job.kind === "upsert" && effectiveReembed && succeeded && !job.controller.signal.aborted) {
      clearPendingReembedIfDone(state, job);
    }
  } catch (err: unknown) {
    logQueuedJobCatch(id, job, timeoutMs, err);
  } finally {
    clearTimeout(timer);
  }
}

function logQueuedJobCatch(
  id: string,
  job: QueuedQdrantJob,
  timeoutMs: number,
  err: unknown
): void {
  const error = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
  if (job.abortReason === "timeout" || err instanceof QdrantTimeoutError) {
    if (tryMarkJobTimeoutLogged(job)) {
      const effectiveTimeoutMs = err instanceof QdrantTimeoutError ? err.timeoutMs : timeoutMs;
      log.warn?.("qdrant.sync.timeout", {
        id,
        kind: job.kind,
        timeoutMs: effectiveTimeoutMs,
        error,
      });
    }
    return;
  }
  if (job.abortReason === "deleted" || job.abortReason === "superseded") {
    return;
  }
  log.warn?.("qdrant.sync.chain_error", { id, kind: job.kind, error });
}

function enqueueQdrantSync(
  id: string,
  task: QdrantSyncTask,
  options: { kind: QdrantSyncKind; reembed?: boolean; timeoutMs?: number }
): Promise<void> {
  const state = getOrCreateChainState(id);
  const initialReembed = options.reembed === true;
  if (options.kind === "upsert" && initialReembed) {
    state.pendingReembed = true;
  } else if (options.kind === "delete") {
    state.pendingReembed = false;
  }

  let resolveCompletion!: () => void;
  const completion = new Promise<void>((resolve) => {
    resolveCompletion = resolve;
  });

  const { inheritedReembed, inheritedWaiters } = supersedePriorJobs(
    state,
    options.kind,
    initialReembed
  );
  const job: QueuedQdrantJob = {
    controller: new AbortController(),
    kind: options.kind,
    started: false,
    mutating: false,
    reembed: inheritedReembed,
    timeoutLogged: false,
    waiters: [...inheritedWaiters, resolveCompletion],
  };
  state.jobs.add(job);

  const timeouts = getQdrantSyncTimeouts();
  const timeoutMs =
    options.timeoutMs ?? (options.kind === "delete" ? timeouts.deleteMs : timeouts.syncMs);
  const next = state.tail
    .catch(() => {
      // intentional swallow — prior chain error must not block subsequent syncs for this id
    })
    .then(() => runQueuedJob(id, state, job, task, timeoutMs));

  const tracked = next.finally(() => {
    state.jobs.delete(job);
    notifyJobWaiters(job);
    if (state.tail === tracked && state.jobs.size === 0) {
      _qdrantSyncChains.delete(id);
    }
  });
  state.tail = tracked;
  return completion;
}

/**
 * Qdrant is optional and SQLite is the source of truth, so caller requests wait at most `waitMs`
 * (default 5s). The sync keeps its place in the chain under its own bounded timeout.
 */
export async function waitForQdrantSync(sync: Promise<void>): Promise<void> {
  const waitMs = getQdrantSyncTimeouts().waitMs;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, waitMs);
  });
  try {
    await Promise.race([sync, limit]);
  } finally {
    clearTimeout(timer);
  }
}

function lookupLatestPointInput(id: string): LatestPointLookup {
  try {
    const db = getDbInstance();
    const row = db.prepare("SELECT * FROM memories WHERE id = ?").get(id) as
      MemoryPointRow | undefined;
    if (!row) return { status: "missing" };
    return {
      status: "found",
      input: {
        id: String(row.id),
        apiKeyId: String(row.api_key_id || ""),
        sessionId: typeof row.session_id === "string" ? row.session_id : "",
        key: typeof row.key === "string" ? row.key : "",
        content: String(row.content),
        metadata: parseMetadataJson(row.metadata),
        createdAt: String(row.created_at),
        expiresAt: row.expires_at ?? null,
      },
    };
  } catch (err: unknown) {
    // Distinguish DB read errors from confirmed missing rows so reconciliation never deletes live points.
    log.debug("memory.qdrant.read_latest.skip", {
      id,
      error: sanitizeErrorMessage(err instanceof Error ? err.message : String(err)),
    });
    return { status: "error" };
  }
}

function readLatestPointInput(id: string): SemanticMemoryPointInput | null {
  const lookup = lookupLatestPointInput(id);
  return lookup.status === "found" ? lookup.input : null;
}

function logQdrantTimeoutWarn(
  prefix: string,
  id: string,
  timeoutMs: number,
  rawError: string | undefined,
  ctx: QdrantJobContext
): void {
  if (!ctx.tryMarkTimeoutLogged()) return;
  const error = rawError ? sanitizeErrorMessage(rawError) : `Timed out after ${timeoutMs}ms`;
  log.warn?.(`${prefix}.timeout`, { id, timeoutMs, error });
}

function logQdrantSyncResult(
  prefix: string,
  id: string,
  res: QdrantResultSummary,
  ctx: QdrantJobContext
): boolean {
  if (res.ok || res.error === "not_configured") {
    if (res.ok) {
      log.debug?.(`${prefix}.ok`, {
        id,
        ...(res.mode ? { mode: res.mode } : {}),
        latencyMs: res.latencyMs,
      });
    }
    return true;
  }
  const abortReason = ctx.getAbortReason();
  if (abortReason === "deleted" || abortReason === "superseded") {
    log.debug?.(`${prefix}.aborted`, { id, reason: abortReason });
    return false;
  }
  if (abortReason === "timeout" || res.timedOut) {
    logQdrantTimeoutWarn(prefix, id, res.timeoutMs ?? ctx.timeoutMs, res.error, ctx);
    return false;
  }
  if (res.error) {
    log.warn?.(`${prefix}.fail`, { id, error: sanitizeErrorMessage(res.error) });
  }
  return false;
}

function logQdrantSyncException(
  prefix: string,
  id: string,
  err: unknown,
  ctx: QdrantJobContext
): void {
  const abortReason = ctx.getAbortReason();
  if (abortReason === "deleted" || abortReason === "superseded") {
    log.debug?.(`${prefix}.aborted`, { id, reason: abortReason });
    return;
  }
  const error = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
  if (abortReason === "timeout" || err instanceof QdrantTimeoutError) {
    if (ctx.tryMarkTimeoutLogged()) {
      const effectiveTimeoutMs = err instanceof QdrantTimeoutError ? err.timeoutMs : ctx.timeoutMs;
      log.warn?.(`${prefix}.timeout`, { id, timeoutMs: effectiveTimeoutMs, error });
    }
    return;
  }
  log.warn?.(`${prefix}.error`, { id, error });
}

function logQdrantDeleteFailure(
  eventName: string,
  id: string,
  res: QdrantResultSummary | null,
  ctx: QdrantJobContext
): void {
  if (!res || res.ok || !res.error || res.error === "not_configured") return;
  if (ctx.getAbortReason() === "timeout" || res.timedOut) {
    if (ctx.tryMarkTimeoutLogged()) {
      log.warn(eventName, {
        id,
        timeoutMs: res.timeoutMs ?? ctx.timeoutMs,
        error: sanitizeErrorMessage(res.error),
      });
    }
    return;
  }
  log.warn(eventName, { id, error: sanitizeErrorMessage(res.error) });
}

async function runReconcileDelete(
  id: string,
  depth: number,
  ctx: QdrantJobContext
): Promise<boolean> {
  const r = await deleteSemanticMemoryPoint(id, {
    signal: ctx.signal,
    onWriteStarted: ctx.markMutating,
    onLateWriteSettled:
      depth < MAX_QDRANT_RECONCILE_DEPTH
        ? (lateMode, outcome, writeId) =>
            reconcileLateQdrantWrite(id, lateMode, outcome, writeId, depth + 1)
        : undefined,
  }).catch((e: unknown) => {
    if (!(e instanceof QdrantTimeoutError) || ctx.tryMarkTimeoutLogged()) {
      log.warn("memory.qdrant.reconcile_delete.fail", {
        id,
        error: sanitizeErrorMessage(e instanceof Error ? e.message : String(e)),
      });
    }
    return null;
  });
  logQdrantDeleteFailure("memory.qdrant.reconcile_delete.fail", id, r, ctx);
  return Boolean(r?.ok || r?.error === "not_configured");
}

async function runReconcileSync(
  id: string,
  input: SemanticMemoryPointInput,
  mode: QdrantWriteMode,
  depth: number,
  ctx: QdrantJobContext
): Promise<boolean> {
  try {
    // Late full upsert or delete may have overwritten/removed the remote vector, so reconcile
    // with reembed=true unless only a payload-only write landed.
    const r = await syncSemanticMemoryPoint(input, {
      reembed: mode !== "payload",
      signal: ctx.signal,
      onWriteStarted: ctx.markMutating,
      onLateWriteSettled:
        depth < MAX_QDRANT_RECONCILE_DEPTH
          ? (lateMode, outcome, writeId) =>
              reconcileLateQdrantWrite(id, lateMode, outcome, writeId, depth + 1)
          : undefined,
    });
    return logQdrantSyncResult("qdrant.reconcile_sync", id, r, ctx);
  } catch (err) {
    logQdrantSyncException("qdrant.reconcile_sync", id, err, ctx);
    return false;
  }
}

function enqueueQdrantReconcile(
  id: string,
  mode: QdrantWriteMode,
  depth = 0,
  settledConfirmed = false
): void {
  void enqueueQdrantSync(
    id,
    async (ctx) => {
      if (ctx.signal.aborted) return false;
      const lookup = _deletingMemoryIds.has(id)
        ? ({ status: "missing" } as const)
        : lookupLatestPointInput(id);
      if (lookup.status === "error") return false;
      if (lookup.status === "missing") {
        // A late delete that confirmed HTTP 2xx already removed the remote point.
        if (mode === "delete" && settledConfirmed) return true;
        return await runReconcileDelete(id, depth, ctx);
      }
      return await runReconcileSync(id, lookup.input, mode, depth, ctx);
    },
    { kind: "reconcile" }
  );
}

/**
 * Qdrant can apply an upsert after the first reconciliation pass already ran. If the memory was
 * deleted in the meantime, that write would bring its text back, so check once more later. The row is
 * looked up when the job runs: a memory that exists by then is left alone.
 */
function scheduleLateDeletedMemoryCleanup(id: string): void {
  clearTimeout(_lateCleanupTimers.get(id));
  const timer = setTimeout(() => {
    _lateCleanupTimers.delete(id);
    void enqueueQdrantSync(
      id,
      async (ctx) => {
        if (ctx.signal.aborted) return false;
        const isDeleted =
          _deletingMemoryIds.has(id) || lookupLatestPointInput(id).status === "missing";
        return isDeleted ? await runReconcileDelete(id, 0, ctx) : true;
      },
      { kind: "reconcile" }
    );
  }, getQdrantSyncTimeouts().lateCleanupMs);
  timer.unref?.();
  _lateCleanupTimers.set(id, timer);
}

/**
 * Schedules a bounded in-process reconciliation pass (up to `MAX_QDRANT_RECONCILE_DEPTH`) for a
 * late-settling or indeterminate mutating write/delete. This narrows transient drift without
 * promising unbounded cross-process eventual consistency.
 */
function reconcileLateQdrantWrite(
  id: string,
  mode: QdrantWriteMode,
  outcome: "settled" | "unknown",
  writeId: number,
  depth = 0
): void {
  if (outcome === "settled") {
    // Cancel only the pending timer belonging to THIS writeId; never cancel timers for other writes.
    const ownPending = _pendingReconcileTimers.get(writeId);
    if (ownPending) {
      clearTimeout(ownPending.timer);
      _pendingReconcileTimers.delete(writeId);
    }
    enqueueQdrantReconcile(id, mode, depth, true);
    return;
  }
  if (mode === "upsert") scheduleLateDeletedMemoryCleanup(id);
  if (_pendingReconcileTimers.has(writeId)) return;
  const delayMs = getQdrantSyncTimeouts().reconcileDelayMs;
  const timer = setTimeout(() => {
    _pendingReconcileTimers.delete(writeId);
    enqueueQdrantReconcile(id, mode, depth, false);
  }, delayMs);
  timer.unref?.();
  _pendingReconcileTimers.set(writeId, { timer, memoryId: id, mode });
}

export function scheduleQdrantCreateSync(id: string): Promise<void> {
  return enqueueQdrantSync(
    id,
    async (ctx) => {
      const latest = _deletingMemoryIds.has(id) ? null : readLatestPointInput(id);
      if (!latest || ctx.signal.aborted) return false;
      try {
        const r = await upsertSemanticMemoryPoint(latest, {
          signal: ctx.signal,
          onWriteStarted: ctx.markMutating,
          onLateWriteSettled: (mode, outcome, writeId) =>
            reconcileLateQdrantWrite(id, mode, outcome, writeId),
        });
        return logQdrantSyncResult("qdrant.upsert", id, r, ctx);
      } catch (err) {
        logQdrantSyncException("qdrant.upsert", id, err, ctx);
        return false;
      }
    },
    { kind: "upsert", reembed: true }
  );
}

export function scheduleQdrantUpdateSync(id: string, shouldReembed: boolean): Promise<void> {
  return enqueueQdrantSync(
    id,
    async (ctx) => {
      const latest = _deletingMemoryIds.has(id) ? null : readLatestPointInput(id);
      if (!latest || ctx.signal.aborted) return false;
      try {
        const r = await syncSemanticMemoryPoint(latest, {
          reembed: ctx.effectiveReembed,
          signal: ctx.signal,
          onWriteStarted: ctx.markMutating,
          onLateWriteSettled: (mode, outcome, writeId) =>
            reconcileLateQdrantWrite(id, mode, outcome, writeId),
        });
        return logQdrantSyncResult("qdrant.sync", id, r, ctx);
      } catch (err) {
        logQdrantSyncException("qdrant.sync", id, err, ctx);
        return false;
      }
    },
    { kind: "upsert", reembed: shouldReembed }
  );
}

export async function runWithQdrantDeleteGuard<T>(
  id: string,
  runBeforeDelete: () => Promise<void>,
  runSqlDelete: () => T
): Promise<T> {
  _deletingMemoryIds.add(id);
  try {
    await runBeforeDelete();
    const deleteSync = enqueueQdrantSync(
      id,
      async (ctx) => {
        const r = await deleteSemanticMemoryPoint(id, {
          signal: ctx.signal,
          onWriteStarted: ctx.markMutating,
          onLateWriteSettled: (mode, outcome, writeId) =>
            reconcileLateQdrantWrite(id, mode, outcome, writeId),
        }).catch((e: unknown) => {
          if (!(e instanceof QdrantTimeoutError) || ctx.tryMarkTimeoutLogged()) {
            log.warn("memory.qdrant.delete.fail", {
              id,
              error: sanitizeErrorMessage(e instanceof Error ? e.message : String(e)),
            });
          }
          return null;
        });
        logQdrantDeleteFailure("memory.qdrant.delete.fail", id, r, ctx);
        return Boolean(r?.ok);
      },
      { kind: "delete" }
    );
    await waitForQdrantSync(deleteSync);
    return runSqlDelete();
  } finally {
    _deletingMemoryIds.delete(id);
  }
}
