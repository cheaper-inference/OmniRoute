/** True when the tab can show the result of a poll; always true outside a browser. */
export function isTabVisible(): boolean {
  return typeof document === "undefined" || document.visibilityState === "visible";
}

const CACHE_POLL_INTERVAL_MS = 5000;
const CACHE_READ_TIMEOUT_MS = 15000;
/** A visible poll may run as many intervals as a cached read: 15s / 5s = three. */
const POLL_TIMEOUT_INTERVALS = CACHE_READ_TIMEOUT_MS / CACHE_POLL_INTERVAL_MS;

/**
 * True when a poll's signal was aborted by the polling deadline rather than by stopping the poller.
 *
 * @param signal - The signal passed to a `startVisiblePolling` callback.
 * @returns Whether the read ran out of time.
 */
export function isPollingTimeout(signal: AbortSignal): boolean {
  return (
    signal.aborted && (signal.reason as { name?: unknown } | undefined)?.name === "TimeoutError"
  );
}

/**
 * Poll on an interval, skipping ticks while the tab is hidden, and catch up as soon as the tab
 * returns so a badge is never stale for up to a full interval. Ticks never overlap, and each one
 * is bounded: its signal is aborted when polling stops or after three intervals (the same ratio
 * as the cached-read bound), unless the caller passes its own `timeoutMs`. A slow read still
 * makes the poller skip ticks, but a read that never settles no longer blocks every later one. A deadline abort carries a `TimeoutError`
 * reason (see `isPollingTimeout`). Pass the signal to `fetch` and skip state updates once it is
 * aborted.
 *
 * @param poll - The refresh to run; receives an AbortSignal for this tick.
 * @param intervalMs - Interval between ticks while the tab is visible.
 * @param options - `timeoutMs` overrides the per-tick deadline for reads that can legitimately
 *   take longer than three intervals.
 * @returns The stop function, which also aborts the tick in flight.
 */
export function startVisiblePolling(
  poll: (signal: AbortSignal) => void | Promise<void>,
  intervalMs: number,
  { timeoutMs = intervalMs * POLL_TIMEOUT_INTERVALS }: { timeoutMs?: number } = {}
): () => void {
  let stopped = false;
  let pending: AbortController | null = null;
  let deadline: ReturnType<typeof setTimeout> | undefined;
  const release = (controller: AbortController) => {
    if (pending !== controller) return;
    clearTimeout(deadline);
    pending = null;
  };
  const tick = async () => {
    if (stopped || pending || !isTabVisible()) return;
    const controller = new AbortController();
    pending = controller;
    deadline = setTimeout(() => {
      controller.abort(new DOMException("The background read timed out.", "TimeoutError"));
      release(controller);
    }, timeoutMs);
    try {
      await poll(controller.signal);
    } catch {
      // Polling is best effort; a failed tick must not stop subsequent refreshes.
    } finally {
      release(controller);
    }
  };

  queueMicrotask(tick);
  const interval = setInterval(tick, intervalMs);
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", tick);

  return () => {
    stopped = true;
    if (pending) {
      pending.abort();
      release(pending);
    }
    clearInterval(interval);
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", tick);
  };
}

/** Cached dashboard reads only: bounded, non-overlapping and suspended in hidden tabs. */
export function startVisibleCachePolling(
  read: (signal: AbortSignal) => Promise<void>,
  immediate = true
) {
  let disposed = false;
  let pending: AbortController | null = null;
  let deadline: ReturnType<typeof setTimeout> | undefined;

  const cancel = () => {
    pending?.abort();
    pending = null;
    clearTimeout(deadline);
  };
  const refresh = async (replacePending = false) => {
    if (disposed || document.visibilityState !== "visible") return;
    if (pending && !replacePending) return;
    if (replacePending) cancel();
    const controller = new AbortController();
    pending = controller;
    deadline = setTimeout(cancel, CACHE_READ_TIMEOUT_MS);
    try {
      await read(controller.signal);
    } catch {
      // Background cache reads are best effort; retain the last observation on failure.
    } finally {
      if (pending === controller) {
        clearTimeout(deadline);
        pending = null;
      }
    }
  };
  const visibilityChanged = () => {
    if (document.visibilityState === "visible") void refresh();
    else cancel();
  };
  const timer = setInterval(() => {
    void refresh();
  }, CACHE_POLL_INTERVAL_MS);
  document.addEventListener("visibilitychange", visibilityChanged);
  if (immediate) void refresh();
  return {
    refresh,
    cancel,
    dispose() {
      disposed = true;
      cancel();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visibilityChanged);
    },
  };
}
