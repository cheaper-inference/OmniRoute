import type { ModelAvailabilityResult } from "@omniroute/open-sse/services/combo/types.ts";

function parseRetryAfterMs(credentials: object, now: number): number | null {
  const resetAt =
    "retryAfter" in credentials && typeof credentials.retryAfter === "string"
      ? Date.parse(credentials.retryAfter)
      : NaN;
  const retryAfterMs = resetAt - now;
  return Number.isFinite(retryAfterMs) && retryAfterMs > 0 ? retryAfterMs : null;
}

/** Preserve an account timer without leaking credentials or weakening caller policy. */
export function getComboCredentialAvailability(
  credentials: object | null | undefined,
  now = Date.now()
): ModelAvailabilityResult {
  if (
    !credentials ||
    ("modelUnavailable" in credentials && credentials.modelUnavailable) ||
    ("waitingForCapacity" in credentials && credentials.waitingForCapacity)
  ) {
    return false;
  }
  if (!("allRateLimited" in credentials) || !credentials.allRateLimited) return true;

  // Auth returns an ISO deadline, not Retry-After header seconds. Missing,
  // malformed or expired hints must not fabricate a new cooldown deadline.
  const retryAfterMs = parseRetryAfterMs(credentials, now);
  if ("quotaExhausted" in credentials && credentials.quotaExhausted === true) {
    return retryAfterMs !== null
      ? { available: false, reason: "quota_exhausted", retryAfterMs }
      : { available: false, reason: "quota_exhausted" };
  }

  if (retryAfterMs === null) return false;
  return { available: false, reason: "connection_cooldown", retryAfterMs };
}
