/**
 * X-RateLimit-Reset of a daily-quota 429, for the cooldown decision only.
 *
 * The chat error response is rebuilt with Retry-After and no other upstream header, so a reset
 * announced in X-RateLimit-Reset never reached checkFallbackError. It is added here to a copy:
 * the client response is not changed, and every other failure keeps the headers it had.
 */
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { isDailyQuotaExhausted } from "./accountFallback.ts";
import { isTpdRateLimit } from "./dailyQuotaReset.ts";
import { readDailyResetHeaderAtMs } from "./upstreamRetryAfter.ts";

type HeaderBag = Headers | Record<string, string> | null;

/** The cooldown reads the header only with the flag on; a TPD 429 keeps its own path. */
function readsResetHeader(errorText: string): boolean {
  return (
    isDailyQuotaExhausted(errorText) &&
    !isTpdRateLimit(errorText) &&
    isRegisteredFeatureFlagEnabled("DAILY_QUOTA_SHORT_FALLBACK_ENABLED")
  );
}

export function withDailyQuotaReset(
  headers: HeaderBag | undefined,
  upstream: HeaderBag | undefined,
  failure: { status: number; errorText: string; nowMs?: number }
): HeaderBag {
  if (failure.status !== 429 || !readsResetHeader(failure.errorText)) return headers ?? null;
  const resetAtMs = readDailyResetHeaderAtMs(upstream, failure.nowMs ?? Date.now());
  if (resetAtMs === null) return headers ?? null;
  const merged = new Headers(headers ?? undefined);
  merged.set("x-ratelimit-reset", String(resetAtMs));
  return merged;
}
