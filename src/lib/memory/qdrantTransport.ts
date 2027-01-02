const DEFAULT_QDRANT_FETCH_TIMEOUT_MS = 10_000;
const DEFAULT_QDRANT_SYNC_TIMEOUT_MS = 60_000;
const DEFAULT_QDRANT_WAIT_TIMEOUT_MS = 5_000;
const DEFAULT_QDRANT_DELETE_TIMEOUT_MS = 5_000;
const DEFAULT_QDRANT_RECONCILE_DELAY_MS = 2_000;
const DEFAULT_QDRANT_LATE_CLEANUP_MS = 60_000;
const MIN_QDRANT_SYNC_TIMEOUT_MS = 1_000;
const MAX_QDRANT_SYNC_TIMEOUT_MS = 600_000;
const MAX_QDRANT_ERROR_BODY_BYTES = 4096;

export class QdrantTimeoutError extends Error {
  readonly timeoutMs: number;

  constructor(timeoutMs: number, message = `Qdrant operation timed out after ${timeoutMs}ms`) {
    super(message);
    this.name = "QdrantTimeoutError";
    this.timeoutMs = timeoutMs;
  }
}

export interface QdrantTimeoutOverrides {
  fetchMs?: number;
  syncMs?: number;
  waitMs?: number;
  deleteMs?: number;
  reconcileDelayMs?: number;
  lateCleanupMs?: number;
}

export interface QdrantSyncTimeouts {
  fetchMs: number;
  syncMs: number;
  waitMs: number;
  deleteMs: number;
  reconcileDelayMs: number;
  lateCleanupMs: number;
}

export type QdrantWriteMode = "upsert" | "payload" | "delete";

export interface QdrantOperationOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  /** Invoked right before an outbound mutating write (`PUT /points`, `POST /points/payload`, or `POST /points/delete`). */
  onWriteStarted?: () => void;
  /**
   * Invoked if a mutating write settles after the local operation already timed out or aborted,
   * or fails with an indeterminate outcome after dispatch (e.g. connection reset or transport
   * abort), carrying a unique `writeId` so concurrent writes never cancel each other's timers.
   */
  onLateWriteSettled?: (
    mode: QdrantWriteMode,
    outcome: "settled" | "unknown",
    writeId: number
  ) => void;
}

interface TimedAbort {
  signal: AbortSignal;
  abort: (reason?: unknown) => void;
  cleanup: () => void;
}

interface WriteOutcomeTracker {
  reportUnknown: () => void;
  reportSettled: () => void;
}

let _qdrantTimeoutOverrides: QdrantTimeoutOverrides | null = null;
let _nextQdrantWriteId = 0;

function resolveConfiguredSyncTimeoutMs(): number {
  const raw = process.env.QDRANT_SYNC_TIMEOUT_MS;
  if (typeof raw !== "string" || raw.trim().length === 0) {
    return DEFAULT_QDRANT_SYNC_TIMEOUT_MS;
  }
  const parsed = Number(raw.trim());
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_QDRANT_SYNC_TIMEOUT_MS;
  }
  return Math.min(
    MAX_QDRANT_SYNC_TIMEOUT_MS,
    Math.max(MIN_QDRANT_SYNC_TIMEOUT_MS, Math.round(parsed))
  );
}

export function getQdrantSyncTimeouts(): QdrantSyncTimeouts {
  return {
    fetchMs: _qdrantTimeoutOverrides?.fetchMs ?? DEFAULT_QDRANT_FETCH_TIMEOUT_MS,
    syncMs: _qdrantTimeoutOverrides?.syncMs ?? resolveConfiguredSyncTimeoutMs(),
    waitMs: _qdrantTimeoutOverrides?.waitMs ?? DEFAULT_QDRANT_WAIT_TIMEOUT_MS,
    deleteMs: _qdrantTimeoutOverrides?.deleteMs ?? DEFAULT_QDRANT_DELETE_TIMEOUT_MS,
    reconcileDelayMs:
      _qdrantTimeoutOverrides?.reconcileDelayMs ?? DEFAULT_QDRANT_RECONCILE_DELAY_MS,
    lateCleanupMs: _qdrantTimeoutOverrides?.lateCleanupMs ?? DEFAULT_QDRANT_LATE_CLEANUP_MS,
  };
}

export function _setQdrantTimeoutsForTest(overrides: QdrantTimeoutOverrides | null): void {
  _qdrantTimeoutOverrides = overrides;
}

export function toAbortError(reason: unknown): Error {
  return reason instanceof Error ? reason : new Error(String(reason || "Aborted"));
}

export function createTimedAbort(timeoutMs: number, parentSignal?: AbortSignal): TimedAbort {
  if (parentSignal?.aborted) {
    return { signal: parentSignal, abort: () => {}, cleanup: () => {} };
  }
  const timeoutController = new AbortController();
  const timer = setTimeout(() => {
    timeoutController.abort(new QdrantTimeoutError(timeoutMs));
  }, timeoutMs);
  timer.unref?.();
  const signal = parentSignal
    ? AbortSignal.any([parentSignal, timeoutController.signal])
    : timeoutController.signal;
  return {
    signal,
    abort: (reason?: unknown) => {
      if (!timeoutController.signal.aborted) {
        timeoutController.abort(reason ?? new Error("Aborted"));
      }
    },
    cleanup: () => clearTimeout(timer),
  };
}

export function isIndeterminateWriteStatus(status: number): boolean {
  return status === 408 || status === 500 || status === 502 || status === 503 || status === 504;
}

export function raceWithAbort<T>(
  promise: Promise<T>,
  signal?: AbortSignal,
  onLateResolve?: (value: T) => void,
  onLateReject?: (err: unknown) => void
): Promise<T> {
  if (!signal) return promise;
  if (signal.aborted) {
    promise.then(
      (value) => onLateResolve?.(value),
      (err) => onLateReject?.(err)
    );
    return Promise.reject(toAbortError(signal.reason));
  }
  return new Promise<T>((resolve, reject) => {
    let settled = false;
    const onAbort = () => {
      if (settled) return;
      settled = true;
      reject(toAbortError(signal.reason));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        if (settled) {
          onLateResolve?.(value);
          return;
        }
        settled = true;
        resolve(value);
      },
      (err) => {
        signal.removeEventListener("abort", onAbort);
        if (settled) {
          onLateReject?.(err);
          return;
        }
        settled = true;
        reject(err);
      }
    );
  });
}

export async function drainResponseBody(res: Response, signal?: AbortSignal): Promise<void> {
  try {
    if (!res.body) return;
    const cancelPromise = res.body.cancel().catch(() => {});
    await raceWithAbort(cancelPromise, signal);
  } catch {
    // best-effort cancel to release the underlying HTTP connection
  }
}

function buildQdrantHeaders(apiKey: string | null, extra?: HeadersInit): Record<string, string> {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    ...(extra as Record<string, string> | undefined),
  };
  if (apiKey) headers["api-key"] = apiKey;
  return headers;
}

/**
 * Executes a Qdrant HTTP request and keeps the per-request timeout signal alive through both
 * header arrival and response body consumption (`consume`), preventing stalled bodies from
 * exhausting an outer sync budget.
 */
export async function withBoundedQdrantFetch<T>(
  baseUrlStr: string,
  apiKey: string | null,
  path: string,
  init: (RequestInit & { timeoutMs?: number }) | undefined,
  consume: (res: Response, signal: AbortSignal) => Promise<T>
): Promise<T> {
  const {
    timeoutMs = getQdrantSyncTimeouts().fetchMs,
    signal: parentSignal,
    ...restInit
  } = init ?? {};
  const headers = buildQdrantHeaders(apiKey, restInit.headers);
  const { signal: waitSignal, cleanup: cleanupWait } = createTimedAbort(
    timeoutMs,
    parentSignal ?? undefined
  );
  try {
    if (waitSignal.aborted) {
      throw toAbortError(waitSignal.reason);
    }
    const fetchPromise = fetch(`${baseUrlStr}${path}`, {
      ...restInit,
      headers,
      signal: waitSignal,
    });
    const res = await raceWithAbort(fetchPromise, waitSignal, (lateRes) => {
      void drainResponseBody(lateRes);
    });
    return await consume(res, waitSignal);
  } finally {
    cleanupWait();
  }
}

/**
 * Reads a JSON response body while keeping `signal` enforced without truncating valid large
 * payloads. Rethrows the abort reason when `signal` aborts; returns `null` only for malformed JSON.
 */
export async function readJsonWithAbort<T = unknown>(
  res: Response,
  signal: AbortSignal
): Promise<T | null> {
  try {
    return (await raceWithAbort(res.json(), signal)) as T;
  } catch (err) {
    if (signal.aborted) {
      void drainResponseBody(res);
      throw toAbortError(signal.reason);
    }
    if (err instanceof SyntaxError) {
      return null;
    }
    throw err;
  }
}

export async function readResponseTextWithAbort(
  res: Response,
  signal: AbortSignal,
  onTruncated?: () => void
): Promise<string> {
  if (!res.body) {
    return await raceWithAbort(res.text(), signal);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  const onAbort = () => {
    void reader.cancel().catch(() => {});
  };
  if (signal.aborted) {
    onAbort();
    throw toAbortError(signal.reason);
  }
  signal.addEventListener("abort", onAbort, { once: true });
  try {
    return await readBoundedStreamChunks(reader, decoder, signal, onTruncated);
  } finally {
    signal.removeEventListener("abort", onAbort);
    try {
      reader.releaseLock();
    } catch {
      // reader may still be cancelling after abort
    }
  }
}

export async function readBoundedErrorText(res: Response, signal: AbortSignal): Promise<string> {
  try {
    const text = await readResponseTextWithAbort(res, signal);
    return text.slice(0, 300) || `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}`;
  }
}

async function readBoundedStreamChunks(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  decoder: TextDecoder,
  signal: AbortSignal,
  onTruncated?: () => void
): Promise<string> {
  let text = "";
  let remainingBytes = MAX_QDRANT_ERROR_BODY_BYTES;
  for (;;) {
    const chunk = await raceWithAbort(reader.read(), signal);
    if (chunk.done) break;
    const bytes = chunk.value;
    const slice = bytes.byteLength > remainingBytes ? bytes.subarray(0, remainingBytes) : bytes;
    text += decoder.decode(slice, { stream: true });
    remainingBytes -= slice.byteLength;
    if (remainingBytes <= 0) {
      void reader.cancel().catch(() => {});
      onTruncated?.();
      break;
    }
  }
  return text + decoder.decode();
}

function createWriteOutcomeTracker(
  mode: QdrantWriteMode,
  writeId: number,
  onLateWriteSettled?: QdrantOperationOptions["onLateWriteSettled"]
): WriteOutcomeTracker {
  let unknownReported = false;
  let settledReported = false;
  return {
    reportUnknown: () => {
      if (unknownReported || settledReported) return;
      unknownReported = true;
      onLateWriteSettled?.(mode, "unknown", writeId);
    },
    reportSettled: () => {
      if (settledReported) return;
      settledReported = true;
      onLateWriteSettled?.(mode, "settled", writeId);
    },
  };
}

function handleLateMutatingResponse(
  lateRes: Response,
  transportAbort: TimedAbort,
  cleanupTransport: () => void,
  tracker: WriteOutcomeTracker
): void {
  void drainResponseBody(lateRes);
  // Late response body is unused; abort transport immediately so hung cancels cannot linger.
  transportAbort.abort();
  cleanupTransport();
  if (lateRes.ok) {
    tracker.reportSettled();
  } else if (isIndeterminateWriteStatus(lateRes.status)) {
    tracker.reportUnknown();
  }
  // Deterministic late failures (e.g. 400/401/403) do not schedule extra reconciliation.
}

async function readMutatingErrorResponse(
  res: Response,
  waitSignal: AbortSignal,
  transportAbort: TimedAbort
): Promise<{ ok: false; error: string }> {
  try {
    const text = await readResponseTextWithAbort(res, waitSignal, () => {
      transportAbort.abort();
    });
    return { ok: false, error: text.slice(0, 300) || `HTTP ${res.status}` };
  } catch (bodyErr) {
    // Response headers arrived but reading the error body stalled or aborted: actively abort
    // the underlying transport so sockets and readers do not accumulate.
    transportAbort.abort(bodyErr);
    return { ok: false, error: `HTTP ${res.status}` };
  }
}

export async function qdrantMutatingWrite(
  baseUrlStr: string,
  apiKey: string | null,
  path: string,
  init: {
    method: "PUT" | "POST";
    body: string;
    signal: AbortSignal;
    timeoutMs: number;
    mode: QdrantWriteMode;
    onWriteStarted?: () => void;
    onLateWriteSettled?: QdrantOperationOptions["onLateWriteSettled"];
  }
): Promise<{ ok: boolean; error?: string }> {
  const { method, body, signal: parentSignal, timeoutMs, mode, onLateWriteSettled } = init;
  const headers = buildQdrantHeaders(apiKey);
  const writeId = onLateWriteSettled ? ++_nextQdrantWriteId : 0;
  const writeBudgetMs = Math.min(timeoutMs, getQdrantSyncTimeouts().fetchMs);
  // When observing late settlement, keep transport alive slightly beyond local wait; also keep
  // transport timeout active across body reading to cancel stalled bodies.
  const transportTimeoutMs = Math.min(Math.max(writeBudgetMs * 2, writeBudgetMs + 50), 30_000);
  const localWait = createTimedAbort(writeBudgetMs, parentSignal);
  const transportAbort = createTimedAbort(transportTimeoutMs);
  const tracker = createWriteOutcomeTracker(mode, writeId, onLateWriteSettled);

  let writeDispatched = false;
  let responseStatusReceived = false;
  let keepTransportForLateObservation = false;
  const onTransportAbort = () => {
    if (localWait.signal.aborted && !responseStatusReceived) tracker.reportUnknown();
  };
  transportAbort.signal.addEventListener("abort", onTransportAbort, { once: true });

  const cleanupTransport = () => {
    transportAbort.signal.removeEventListener("abort", onTransportAbort);
    transportAbort.cleanup();
  };

  try {
    if (localWait.signal.aborted) {
      throw toAbortError(localWait.signal.reason);
    }
    init.onWriteStarted?.();
    writeDispatched = true;
    const fetchPromise = fetch(`${baseUrlStr}${path}`, {
      method,
      headers,
      body,
      signal: transportAbort.signal,
    });
    const res = await raceWithAbort(
      fetchPromise,
      localWait.signal,
      (lateRes) => {
        responseStatusReceived = true;
        handleLateMutatingResponse(lateRes, transportAbort, cleanupTransport, tracker);
      },
      () => {
        cleanupTransport();
        tracker.reportUnknown();
      }
    );

    responseStatusReceived = true;
    if (isIndeterminateWriteStatus(res.status)) tracker.reportUnknown();
    if (!res.ok) {
      return await readMutatingErrorResponse(res, localWait.signal, transportAbort);
    }
    await drainResponseBody(res, localWait.signal);
    if (localWait.signal.aborted) transportAbort.abort(localWait.signal.reason);
    return { ok: true };
  } catch (err) {
    if (writeDispatched && !localWait.signal.aborted) {
      tracker.reportUnknown();
    } else if (writeDispatched && onLateWriteSettled) {
      keepTransportForLateObservation = true;
    } else if (writeDispatched) {
      transportAbort.abort(err);
    }
    throw err;
  } finally {
    localWait.cleanup();
    if (!keepTransportForLateObservation) cleanupTransport();
  }
}
