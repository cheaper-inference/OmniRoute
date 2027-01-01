import { z } from "zod";

import { parseRetryAfterMs } from "../../services/apiKeyRotator.ts";

/**
 * Rate-limit wait for calls made without a key. A connection cooldown needs a stored
 * connection; these calls have none, so the wait is kept per provider in memory.
 */
const DEFAULT_WAIT_MS = 60_000;
const MAX_WAIT_MS = 10 * 60_000;
const DAY_MS = 24 * 60 * 60_000;

/** Context.dev's 429 when the day's keyless quota is spent. https://docs.context.dev/keyless.md */
const dailyLimitSchema = z.object({
  error_code: z.literal("KEYLESS_LIMIT_REACHED"),
  retry_after_seconds: z.number().positive().optional().catch(undefined),
});

const waitUntil = new Map<string, number>();

function extendWait(providerId: string, until: number): void {
  // Concurrent calls are answered in any order, so the longest wait stands.
  waitUntil.set(providerId, Math.max(waitUntil.get(providerId) ?? 0, until));
}

/** Records a 429 or 503. Without a readable Retry-After the wait is one minute. */
export function noteRateLimit(
  providerId: string,
  retryAfter: string | null,
  now = Date.now()
): void {
  const waitMs = Math.min(parseRetryAfterMs(retryAfter) ?? DEFAULT_WAIT_MS, MAX_WAIT_MS);
  extendWait(providerId, now + waitMs);
}

/** Wait for a spent daily quota: the stated time, else until 00:00 UTC. Null for other bodies. */
function dailyLimitWaitMs(body: string, now: number): number | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return null;
  }
  const limit = dailyLimitSchema.safeParse(parsed);
  if (!limit.success) return null;
  const seconds = limit.data.retry_after_seconds;
  return seconds ? Math.min(seconds * 1000, DAY_MS) : DAY_MS - (now % DAY_MS);
}

/** Records a refusal of a keyless call: to the end of a spent daily quota, else `Retry-After`. */
export function noteKeylessRefusal(
  providerId: string,
  retryAfter: string | null,
  body: string,
  now = Date.now()
): void {
  const dailyWaitMs = dailyLimitWaitMs(body, now);
  if (dailyWaitMs === null) noteRateLimit(providerId, retryAfter, now);
  else extendWait(providerId, now + dailyWaitMs);
}

/** Milliseconds left before the provider may be called again; 0 when it may be called now. */
export function remainingWaitMs(providerId: string, now = Date.now()): number {
  return Math.max(0, (waitUntil.get(providerId) ?? 0) - now);
}
