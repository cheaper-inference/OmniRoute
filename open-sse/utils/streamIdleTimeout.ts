import { STREAM_IDLE_TIMEOUT_MS } from "../config/constants.ts";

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
