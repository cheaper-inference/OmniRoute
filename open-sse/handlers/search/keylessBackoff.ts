import { parseRetryAfterMs } from "../../services/apiKeyRotator.ts";

/**
 * Rate-limit wait for providers called without a connection. A connection cooldown needs a
 * stored connection; these providers have none, so the wait is kept per provider in memory.
 */
const DEFAULT_WAIT_MS = 60_000;
const MAX_WAIT_MS = 10 * 60_000;

const waitUntil = new Map<string, number>();

/** Records a 429 or 503. Without a readable Retry-After the wait is one minute. */
export function noteRateLimit(
  providerId: string,
  retryAfter: string | null,
  now = Date.now()
): void {
  const waitMs = Math.min(parseRetryAfterMs(retryAfter) ?? DEFAULT_WAIT_MS, MAX_WAIT_MS);
  // Concurrent calls are answered in any order, so the longest wait stands.
  waitUntil.set(providerId, Math.max(waitUntil.get(providerId) ?? 0, now + waitMs));
}

/** Milliseconds left before the provider may be called again; 0 when it may be called now. */
export function remainingWaitMs(providerId: string, now = Date.now()): number {
  return Math.max(0, (waitUntil.get(providerId) ?? 0) - now);
}
