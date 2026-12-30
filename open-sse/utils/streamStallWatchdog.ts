/**
 * Byte-stall watchdog for `pipeWithDisconnect`: fires `onStall` when no upstream chunk arrived
 * for `stallTimeoutMs`. `arm()` is called on every raw upstream chunk.
 *
 * Two modes, selected per stream by `SSE_STALL_WATCHDOG`:
 * - `timer` (default): the legacy behavior — every `arm()` clears and re-creates a
 *   `setTimeout`, so the stall fires exactly `stallTimeoutMs` after the last chunk.
 * - `interval` (opt-in): `arm()` only stamps `Date.now()`; ONE unref'd `setInterval` per stream
 *   (period `clamp(stallTimeoutMs / 4, 1s, 5s)`) compares the stamp against the budget. That
 *   removes a timer allocation per chunk on long, chatty streams; the stall then fires within
 *   `stallTimeoutMs + period` of the last chunk instead of exactly at `stallTimeoutMs`.
 *
 * While the client is not reading, nothing is asked of the upstream, so its silence means
 * nothing: `pause()` stops the count and `resume()` starts a full budget. undici does the same
 * with its body timeout while a response is paused.
 */

export type StallWatchdog = {
  arm: () => void;
  /** End the watchdog. A later `resume()` does not bring it back; only `arm()` does. */
  clear: () => void;
  /** Stop counting. An `arm()` while paused takes effect on `resume()`. */
  pause: () => void;
  /** Count again, from zero, if the watchdog is armed. No-op unless paused. */
  resume: () => void;
};

export function readStallWatchdogMode(): "timer" | "interval" {
  return process.env.SSE_STALL_WATCHDOG?.trim().toLowerCase() === "interval" ? "interval" : "timer";
}

export function stallWatchdogPeriodMs(stallTimeoutMs: number): number {
  return Math.min(5_000, Math.max(1_000, Math.floor(stallTimeoutMs / 4)));
}

/** `stallTimeoutMs <= 0` (or non-finite) disables the watchdog: `arm()` is a no-op. */
export function createStallWatchdog(
  stallTimeoutMs: number,
  onStall: () => void,
  mode: "timer" | "interval" = readStallWatchdogMode()
): StallWatchdog {
  const enabled = Number.isFinite(stallTimeoutMs) && stallTimeoutMs > 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let interval: ReturnType<typeof setInterval> | null = null;
  let lastChunkAt = 0;
  let armed = false;
  let paused = false;

  const clearTimer = () => {
    if (timer) clearTimeout(timer);
    timer = null;
  };

  const clear = () => {
    armed = false;
    clearTimer();
    if (interval) clearInterval(interval);
    interval = null;
  };

  const fire = () => {
    clear();
    onStall();
  };

  const startTimer = () => {
    clearTimer();
    timer = setTimeout(fire, stallTimeoutMs);
  };

  const stampInterval = () => {
    lastChunkAt = Date.now();
    if (interval) return;
    interval = setInterval(() => {
      if (!paused && Date.now() - lastChunkAt >= stallTimeoutMs) fire();
    }, stallWatchdogPeriodMs(stallTimeoutMs));
    (interval as { unref?: () => void }).unref?.();
  };

  const start = mode === "timer" ? startTimer : stampInterval;

  return {
    arm: () => {
      if (!enabled) return;
      armed = true;
      if (!paused) start();
    },
    clear,
    // The interval keeps ticking while paused, so a slow client costs no timer per pause.
    pause: () => {
      paused = true;
      clearTimer();
    },
    resume: () => {
      if (!paused) return;
      paused = false;
      if (armed) start();
    },
  };
}
