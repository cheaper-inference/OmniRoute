import {
  isAccountSuspendedForBilling,
  isCreditsExhausted,
  MAX_PROVIDER_COOLDOWN_MS,
} from "../../services/accountFallback.ts";
import {
  isClaudeMonthlySpendLimitText,
  SUBSCRIPTION_QUOTA_COOLDOWN_MS,
} from "../../services/quotaTextCooldowns.ts";

/**
 * A 429 that is a usage window renews by itself, so it must not be stored as `credits_exhausted`,
 * a state that waits for a person. The account cooldown that follows the request parks the
 * connection with a time. A 429 that the release reads as spent money keeps that reading: spent
 * credits, a billing suspension, and Claude's monthly spend limit (a billing month, not a window).
 */
export function isRenewingWindow429(
  status: number,
  errorText: string,
  provider?: string | null
): boolean {
  const text = String(errorText || "");
  return (
    status === 429 &&
    !isCreditsExhausted(text) &&
    !isAccountSuspendedForBilling(text) &&
    !isClaudeMonthlySpendLimitText(text.toLowerCase(), provider)
  );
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
