import {
  STREAM_IDLE_TIMEOUT_MS,
  RESPONSES_DEFERRED_COMPLETION_GRACE_MS,
} from "../config/constants.ts";

/**
 * DeepSeek asks clients to allow at least 15 minutes of silence between chunks: a request can
 * wait in its queue that long before the first byte of the next chunk. The global idle limit
 * (10 minutes by default) stays as it is for every other provider.
 *
 * This is the idle watchdog's limit only. With the default settings the HTTP body timeout
 * (FETCH_BODY_TIMEOUT_MS, 10 minutes) ends a silent stream first, so the 15 minutes take effect
 * only when the operator raises that timeout above 15 minutes or sets it to 0.
 */
export const DEEPSEEK_STREAM_IDLE_TIMEOUT_MS = 15 * 60_000;

const DEEPSEEK_PROVIDERS = new Set(["deepseek", "deepseek-web"]);

/**
 * The idle limit (ms) for a stream of `provider`. A DeepSeek target gets the longer of the global
 * limit and 15 minutes; 0 (watchdog disabled) stays 0. `globalMs` is for tests.
 */
export function resolveStreamIdleTimeoutMs(
  provider: string | null | undefined,
  globalMs: number = STREAM_IDLE_TIMEOUT_MS
): number {
  if (!provider || !DEEPSEEK_PROVIDERS.has(provider) || !(globalMs > 0)) return globalMs;
  return Math.max(globalMs, DEEPSEEK_STREAM_IDLE_TIMEOUT_MS);
}

/** A full output queue: the client is not reading, so nothing is asked of the provider. */
const isHeld = (output: { desiredSize: number | null }) =>
  output.desiredSize !== null && output.desiredSize <= 0;

/**
 * Silence clock for the idle check of `createSSEStream`. Time spent waiting for the client is
 * not provider silence, so the count starts over while the output is held.
 */
export function createIdleClock(limitMs: number) {
  let lastChunkAt = Date.now();
  return {
    touch(now: number): void {
      lastChunkAt = now;
    },
    expired(output: { desiredSize: number | null }): boolean {
      const now = Date.now();
      if (isHeld(output)) lastChunkAt = now;
      return now - lastChunkAt > limitMs;
    },
  };
}

/**
 * Short wait for the usage chunk that may follow the end of the output. That chunk cannot get
 * through while the client is not reading, so a wait counts only if the output had room when it
 * began, after each chunk (`start()` is called again) and when it ended; any other starts over.
 * `end()` is final: an ended output also reports `desiredSize` 0, and a wait started on it would
 * start over forever.
 */
export function createUsageGrace() {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let ended = false;
  let held = false;
  const start = (output: { desiredSize: number | null }, onExpire: () => void) => {
    if (ended) return;
    held ||= isHeld(output);
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      const counts = !held && !isHeld(output);
      held = false;
      if (counts) onExpire();
      else start(output, onExpire);
    }, RESPONSES_DEFERRED_COMPLETION_GRACE_MS);
    timer.unref?.();
  };
  const end = () => {
    ended = true;
    if (timer) clearTimeout(timer);
    timer = null;
  };
  return { start, end };
}
