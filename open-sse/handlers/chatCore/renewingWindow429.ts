import { isCreditsExhausted, MAX_PROVIDER_COOLDOWN_MS } from "../../services/accountFallback.ts";
import { SUBSCRIPTION_QUOTA_COOLDOWN_MS } from "../../services/quotaTextCooldowns.ts";

/**
 * A 429 with no spent-credits text is a usage window. It renews by itself, so it must not be
 * stored as `credits_exhausted`, a state that waits for a person. The account cooldown that
 * follows the request parks the connection with a time.
 */
export function isRenewingWindow429(status: number, errorText: string): boolean {
  return status === 429 && !isCreditsExhausted(errorText);
}

/**
 * That cooldown can be the default window although the provider stated a longer wait. Keep the
 * longer one. An opted-out connection gets no cooldown.
 */
export function statedWindowWait(retryAfterMs: number | null | undefined, optedOut: boolean) {
  if (optedOut || !retryAfterMs || retryAfterMs <= SUBSCRIPTION_QUOTA_COOLDOWN_MS) return {};
  const until = Date.now() + Math.min(retryAfterMs, MAX_PROVIDER_COOLDOWN_MS);
  return { testStatus: "unavailable", rateLimitedUntil: new Date(until).toISOString() };
}
