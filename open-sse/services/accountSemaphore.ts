/**
 * Hierarchical in-memory concurrency admission.
 *
 * `acquire()` preserves the account-semaphore API. `acquireMany()` admits one
 * request only when every applicable global/provider/account gate has room.
 */
import { onCoolingOptOutEnabled } from "./coolingOptOut.ts";

export interface AccountSemaphoreKeyParts {
  provider: string;
  accountKey: string;
}

export interface AcquireAccountSemaphoreOptions {
  maxConcurrency?: number | null;
  timeoutMs?: number;
  signal?: AbortSignal | null;
  /**
   * Max queued waiters before SEMAPHORE_QUEUE_FULL. `0` (and any non-positive
   * value) means NO queue limit — it is what chatCore forwards from
   * `resilienceSettings.requestQueue.maxQueueDepth`, whose documented default is
   * `0 = disabled` (#6593). To reject instead of waiting, use `failFast`.
   */
  maxQueueSize?: number;
  /** Reject with SEMAPHORE_QUEUE_FULL whenever the slot cannot be taken right now. */
  failFast?: boolean;
}

export interface SemaphoreRequirement {
  key: string;
  maxConcurrency?: number | null;
}

export type AcquireManyOptions = Omit<AcquireAccountSemaphoreOptions, "maxConcurrency">;

interface AcquireRequest {
  /** Arrival order; a scoped drain admits its candidates oldest first. */
  seq: number;
  keys: string[];
  resolve: (release: () => void) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout> | null;
  signal: AbortSignal | null;
  abortListener: (() => void) | null;
  settled: boolean;
}

interface QueuedAcquire {
  request: AcquireRequest;
}

interface AccountGate {
  running: number;
  maxConcurrency: number;
  queue: QueuedAcquire[];
  blockedUntil: number | null;
  cleanupTimer: ReturnType<typeof setTimeout> | null;
}

export interface AccountSemaphoreStatsEntry {
  running: number;
  queued: number;
  maxConcurrency: number;
  blockedUntil: string | null;
}

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_QUEUE_SIZE = 20;
const admissionKey = Symbol.for("omniroute.accountSemaphore.admission.v1");
interface AdmissionState {
  gates: Map<string, AccountGate>;
  queuedRequests: Set<AcquireRequest>;
  // Keys of gates that were blocked. A drain re-checks them, so a waiter on a gate whose
  // block has expired is still woken by the next drain anywhere (as the full rescan did).
  blockedKeys: Set<string>;
  nextRequestSeq: number;
}
const registry = globalThis as typeof globalThis & {
  [admissionKey]?: AdmissionState;
};
const admissionState = (registry[admissionKey] ??= {
  gates: new Map<string, AccountGate>(),
  queuedRequests: new Set<AcquireRequest>(),
  blockedKeys: new Set<string>(),
  nextRequestSeq: 0,
});
const { gates, queuedRequests, blockedKeys } = admissionState;

export function buildAccountSemaphoreKey({
  provider,
  accountKey,
}: AccountSemaphoreKeyParts): string {
  // The OAuth and API-key Kimi routes can select the same stored connection.
  const accountProvider = provider === "kimi-coding-apikey" ? "kimi-coding" : provider;
  return `${String(accountProvider)}:${String(accountKey)}`;
}

export interface ModelSemaphoreKeyParts extends AccountSemaphoreKeyParts {
  model: string;
}

/**
 * Collision-safe key for the per-connection, per-model concurrency gate.
 * The `model:` infix keeps model gates disjoint from account gates even
 * when a model id itself contains `:` characters.
 */
export function buildModelSemaphoreKey({
  provider,
  accountKey,
  model,
}: ModelSemaphoreKeyParts): string {
  return `${String(provider)}:${String(accountKey)}:model:${String(model)}`;
}

function isBypassed(maxConcurrency?: number | null): boolean {
  return maxConcurrency == null || !Number.isFinite(maxConcurrency) || maxConcurrency <= 0;
}

function createNoopReleaseFn(): () => void {
  let released = false;
  return () => {
    if (released) return;
    released = true;
  };
}

function ensureGate(key: string, maxConcurrency: number): AccountGate {
  const existing = gates.get(key);
  if (existing) {
    existing.maxConcurrency = maxConcurrency;
    return existing;
  }
  const created: AccountGate = {
    running: 0,
    maxConcurrency,
    queue: [],
    blockedUntil: null,
    cleanupTimer: null,
  };
  gates.set(key, created);
  return created;
}

function isBlocked(gate: AccountGate): boolean {
  if (!gate.blockedUntil) return false;
  if (Date.now() >= gate.blockedUntil) {
    gate.blockedUntil = null;
    return false;
  }
  return true;
}

function clearCleanupTimer(gate: AccountGate): void {
  if (!gate.cleanupTimer) return;
  clearTimeout(gate.cleanupTimer);
  gate.cleanupTimer = null;
}

function cleanupGateIfIdle(key: string): void {
  const gate = gates.get(key);
  if (!gate || gate.running > 0 || gate.queue.length > 0 || isBlocked(gate)) return;
  clearCleanupTimer(gate);
  gates.delete(key);
}

function scheduleCleanup(key: string): void {
  const gate = gates.get(key);
  if (!gate) return;
  clearCleanupTimer(gate);
  gate.cleanupTimer = setTimeout(() => {
    gate.cleanupTimer = null;
    cleanupGateIfIdle(key);
  }, 0);
  gate.cleanupTimer.unref?.();
}

function makeAbortError(signal: AbortSignal): Error {
  if (signal.reason instanceof Error) return signal.reason;
  const error = new Error(
    typeof signal.reason === "string" ? signal.reason : "The operation was aborted"
  );
  error.name = "AbortError";
  return error;
}

function createSemaphoreError(code: string, message: string): Error & { code: string } {
  const error = new Error(message) as Error & { code: string };
  error.code = code;
  return error;
}

function removeRequest(request: AcquireRequest): void {
  queuedRequests.delete(request);
  if (request.timer) clearTimeout(request.timer);
  if (request.abortListener && request.signal) {
    request.signal.removeEventListener("abort", request.abortListener);
  }
  for (const key of request.keys) {
    const gate = gates.get(key);
    if (!gate) continue;
    const index = gate.queue.findIndex((queued) => queued.request === request);
    if (index >= 0) gate.queue.splice(index, 1);
    if (gate.running === 0 && gate.queue.length === 0) scheduleCleanup(key);
  }
}

/**
 * Whether every gate the request needs has a free slot right now. Order between
 * waiters comes from drainQueues walking them oldest first, not from each
 * gate's queue head: a waiter stuck on its own full account must not hold a
 * shared parent gate (global, provider) shut for requests that could run.
 */
function canAcquire(request: AcquireRequest): boolean {
  return request.keys.every((key) => {
    const gate = gates.get(key);
    return gate != null && !isBlocked(gate) && gate.running < gate.maxConcurrency;
  });
}

function createCompositeReleaseFn(keys: string[]): () => void {
  let released = false;
  return () => {
    if (released) return;
    released = true;
    for (const key of keys) {
      const gate = gates.get(key);
      if (gate && gate.running > 0) gate.running--;
    }
    drainQueues(keys);
    for (const key of keys) {
      const gate = gates.get(key);
      if (gate && gate.running === 0 && gate.queue.length === 0) scheduleCleanup(key);
    }
  };
}

function admitRequest(request: AcquireRequest): void {
  request.settled = true;
  removeRequest(request);
  for (const key of request.keys) gates.get(key)!.running++;
  request.resolve(createCompositeReleaseFn(request.keys));
}

function gateHasRoom(key: string): boolean {
  const gate = gates.get(key);
  return gate != null && !isBlocked(gate) && gate.running < gate.maxConcurrency;
}

/** The changed keys plus every gate whose block has expired since the last drain. */
function collectDirtyKeys(keys: Iterable<string>): string[] {
  const dirty = new Set(keys);
  for (const key of blockedKeys) {
    const gate = gates.get(key);
    if (gate && isBlocked(gate)) continue;
    blockedKeys.delete(key);
    dirty.add(key);
  }
  return [...dirty];
}

/** Oldest not-yet-seen request across the snapshotted queues (each one is in arrival order). */
function takeOldest(
  queues: AcquireRequest[][],
  cursors: number[],
  seen: Set<AcquireRequest>
): AcquireRequest | null {
  let best = -1;
  for (let i = 0; i < queues.length; i++) {
    while (cursors[i] < queues[i].length && seen.has(queues[i][cursors[i]])) cursors[i]++;
    const head = queues[i][cursors[i]];
    if (head && (best < 0 || head.seq < queues[best][cursors[best]].seq)) best = i;
  }
  if (best < 0) return null;
  const request = queues[best][cursors[best]++];
  seen.add(request);
  return request;
}

/**
 * Admit every queued request that can run, oldest first (#21820): a waiter stuck on its own
 * full gate does not hold a shared gate shut for the waiters behind it.
 *
 * With `keys`, only waiters of those gates (and of gates whose block expired) are checked.
 * Between drains no queued request can run, and admitting one only takes seats, so a waiter
 * that touches none of the changed gates still cannot run and is skipped. The walk stops as
 * soon as no changed gate has room. Without `keys`, every queued request is checked.
 */
function drainQueues(keys?: Iterable<string>): void {
  if (keys === undefined) {
    drainAllQueues();
    return;
  }
  const dirty = collectDirtyKeys(keys);
  const queues = dirty.map((key) => (gates.get(key)?.queue ?? []).map((queued) => queued.request));
  const cursors = queues.map(() => 0);
  const seen = new Set<AcquireRequest>();
  while (dirty.some(gateHasRoom)) {
    const request = takeOldest(queues, cursors, seen);
    if (!request) return;
    if (!request.settled && canAcquire(request)) admitRequest(request);
  }
}

function drainAllQueues(): void {
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const request of queuedRequests) {
      if (request.settled || !canAcquire(request)) continue;
      admitRequest(request);
      progressed = true;
      break;
    }
  }
}

export function acquire(
  key: string,
  {
    maxConcurrency = null,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal = null,
    maxQueueSize = DEFAULT_MAX_QUEUE_SIZE,
    failFast = false,
  }: AcquireAccountSemaphoreOptions = {}
): Promise<() => void> {
  return acquireMany([{ key, maxConcurrency }], { timeoutMs, signal, maxQueueSize, failFast });
}

export function canAdoptAccountSlot(key: string, cap: number): boolean {
  const gate = gates.get(key);
  return (
    !!gate &&
    !isBlocked(gate) &&
    gate.running > 0 &&
    gate.running <= Math.min(cap, gate.maxConcurrency)
  );
}

/** Waiting for an occupied account must never raise a stricter active admission limit. */
export function waitForAccountSlot(key: string, cap: number, options: AcquireManyOptions) {
  return acquire(key, {
    ...options,
    maxConcurrency: Math.min(cap, gates.get(key)?.maxConcurrency ?? cap),
  });
}

/**
 * Admission policy for a request that cannot take its slots right now.
 * `failFast` (#12911, Codex WS leases): never wait. `maxQueueSize > 0`: bounded
 * queue. `maxQueueSize <= 0`: unbounded — the #6593 "0 = disabled" contract that
 * chatCore relies on under default resilience settings.
 */
function findQueueRejection(keys: string[], maxQueueSize: number, failFast: boolean): Error | null {
  if (failFast) {
    return createSemaphoreError(
      "SEMAPHORE_QUEUE_FULL",
      `Semaphore busy (fail-fast) for ${keys[0]}`
    );
  }
  if (maxQueueSize <= 0) return null;
  for (const key of keys) {
    if (gates.get(key)!.queue.length >= maxQueueSize) {
      return createSemaphoreError(
        "SEMAPHORE_QUEUE_FULL",
        `Semaphore queue full (${maxQueueSize}) for ${key}`
      );
    }
  }
  return null;
}

/**
 * Acquire all enabled requirements as one FIFO reservation.
 *
 * Waiting never increments any gate, preventing a saturated child gate from
 * holding capacity in a parent gate.
 */
export function acquireMany(
  requirements: SemaphoreRequirement[],
  {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal = null,
    maxQueueSize = DEFAULT_MAX_QUEUE_SIZE,
    failFast = false,
  }: AcquireManyOptions = {}
): Promise<() => void> {
  const enabled = new Map<string, number>();
  for (const requirement of requirements) {
    if (isBypassed(requirement.maxConcurrency)) continue;
    const limit = Math.trunc(requirement.maxConcurrency as number);
    enabled.set(requirement.key, Math.min(enabled.get(requirement.key) ?? limit, limit));
  }
  if (enabled.size === 0) return Promise.resolve(createNoopReleaseFn());
  if (signal?.aborted) return Promise.reject(makeAbortError(signal));

  const keys = [...enabled.keys()].sort();
  for (const key of keys) {
    const gate = ensureGate(key, enabled.get(key)!);
    clearCleanupTimer(gate);
  }

  // Let older waiters that can run take their slots first, so a new request
  // only skips the queue past waiters that are blocked by some other gate.
  drainQueues();
  const canAcquireImmediately = keys.every((key) => {
    const gate = gates.get(key)!;
    return gate.running < gate.maxConcurrency && !isBlocked(gate);
  });
  if (canAcquireImmediately) {
    for (const key of keys) gates.get(key)!.running++;
    return Promise.resolve(createCompositeReleaseFn(keys));
  }

  const rejection = findQueueRejection(keys, maxQueueSize, failFast);
  if (rejection) return Promise.reject(rejection);

  return new Promise((resolve, reject) => {
    const request: AcquireRequest = {
      seq: admissionState.nextRequestSeq++,
      keys,
      resolve,
      reject,
      timer: null,
      signal,
      abortListener: null,
      settled: false,
    };
    request.timer = setTimeout(() => {
      if (request.settled) return;
      request.settled = true;
      removeRequest(request);
      reject(
        createSemaphoreError(
          "SEMAPHORE_TIMEOUT",
          `Semaphore timeout after ${timeoutMs}ms for ${keys.join(",")}`
        )
      );
      drainQueues(keys);
    }, timeoutMs);
    request.timer.unref?.();
    if (signal) {
      request.abortListener = () => {
        if (request.settled) return;
        request.settled = true;
        removeRequest(request);
        reject(makeAbortError(signal));
        drainQueues(keys);
      };
      signal.addEventListener("abort", request.abortListener, { once: true });
    }
    queuedRequests.add(request);
    for (const key of keys) gates.get(key)!.queue.push({ request });
    drainQueues(keys);
  });
}

/**
 * Block one gate until a deadline. Queued and new requests wait until the block
 * ends or the gate is reset.
 *
 * @param key - Semaphore gate key.
 * @param until - A `number` is a duration in milliseconds from now. A `Date` or
 *   date string is an absolute deadline. Never pass an epoch timestamp as a number.
 */
export function markBlocked(key: string, until: Date | string | number): void {
  const untilMs =
    until instanceof Date
      ? until.getTime()
      : typeof until === "number"
        ? Date.now() + Math.max(0, until)
        : new Date(until).getTime();
  if (!Number.isFinite(untilMs) || untilMs <= Date.now()) return;
  const gate = ensureGate(key, gates.get(key)?.maxConcurrency ?? 1);
  clearCleanupTimer(gate);
  gate.blockedUntil = untilMs;
  blockedKeys.add(key);
}

/**
 * How long the provider pipeline's `markAccountSemaphoreBlocked` hook blocks an
 * account gate. It is a duration for `markBlocked`, not an epoch deadline (#23107).
 */
export const PIPELINE_ACCOUNT_BLOCK_MS = 60_000;

/** Drop the account-level block of every provider gate keyed to this connection. */
export function unblockConnection(connectionId: string): void {
  const suffix = `:${connectionId}`;
  for (const key of Array.from(gates.keys())) {
    if (key.endsWith(suffix)) unblock(key);
  }
}

// #2997: a block written before the connection opted out of cooling must not outlive it.
onCoolingOptOutEnabled(unblockConnection);

export function unblock(key: string): void {
  const gate = gates.get(key);
  if (!gate) return;
  gate.blockedUntil = null;
  drainQueues([key]);
  cleanupGateIfIdle(key);
}

/**
 * Release the quota block on one provider account's gate. Called by the quota
 * recovery paths: a QUOTA_EXHAUSTED 429 parks the gate until the upstream reset,
 * so once recovery is proven (usage poll, headroom snapshot, manual release) the
 * gate must open too, or every request waits out the queue timeout.
 */
export function unblockAccount({ provider, accountKey }: AccountSemaphoreKeyParts): void {
  if (!provider || !accountKey) return;
  unblock(buildAccountSemaphoreKey({ provider, accountKey }));
}

export function getStats(): Record<string, AccountSemaphoreStatsEntry> {
  const stats: Record<string, AccountSemaphoreStatsEntry> = {};
  for (const [key, gate] of gates) {
    stats[key] = {
      running: gate.running,
      queued: gate.queue.length,
      maxConcurrency: gate.maxConcurrency,
      blockedUntil: gate.blockedUntil ? new Date(gate.blockedUntil).toISOString() : null,
    };
  }
  return stats;
}

export function getAccountSemaphoreFullReason(
  provider: string,
  accountKey: string,
  maxConcurrency?: number | null
): "blocked" | "occupied" | null {
  if (isBypassed(maxConcurrency)) return null;
  const gate = gates.get(buildAccountSemaphoreKey({ provider, accountKey }));
  if (!gate) return null;
  const effectiveCap = maxConcurrency ?? gate.maxConcurrency;
  if (isBypassed(effectiveCap)) return null;
  if (isBlocked(gate)) return "blocked";
  return gate.running >= effectiveCap ? "occupied" : null;
}

export function isAccountSemaphoreFull(
  provider: string,
  accountKey: string,
  maxConcurrency?: number | null
): boolean {
  return getAccountSemaphoreFullReason(provider, accountKey, maxConcurrency) !== null;
}

export function reset(key: string): void {
  const gate = gates.get(key);
  if (!gate) return;
  clearCleanupTimer(gate);
  const error = createSemaphoreError("SEMAPHORE_RESET", `Semaphore reset for ${key}`);
  const rejections: AcquireRequest[] = [];
  for (const queued of [...gate.queue]) {
    const request = queued.request;
    if (request.settled) continue;
    request.settled = true;
    removeRequest(request);
    rejections.push(request);
  }
  gates.delete(key);
  for (const request of rejections) request.reject(error);
  drainQueues(rejections.flatMap((request) => request.keys));
}

export function resetAll(): void {
  const error = createSemaphoreError("SEMAPHORE_RESET", "Semaphore reset");
  const rejections: AcquireRequest[] = [];
  for (const request of [...queuedRequests]) {
    if (request.settled) continue;
    request.settled = true;
    removeRequest(request);
    rejections.push(request);
  }
  for (const gate of gates.values()) clearCleanupTimer(gate);
  gates.clear();
  queuedRequests.clear();
  blockedKeys.clear();
  for (const request of rejections) request.reject(error);
}
