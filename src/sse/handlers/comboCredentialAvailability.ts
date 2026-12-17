import type { ModelAvailabilityResult } from "@omniroute/open-sse/services/combo/types.ts";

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
  const resetAt =
    "retryAfter" in credentials && typeof credentials.retryAfter === "string"
      ? Date.parse(credentials.retryAfter)
      : NaN;
  const retryAfterMs = resetAt - now;
  if (!Number.isFinite(retryAfterMs) || retryAfterMs <= 0) return false;
  // Only an explicit cached-quota verdict may enroll the target for the combo's
  // bounded recovery attempt; every other cooldown keeps its plain shape.
  if ("cachedQuotaExhausted" in credentials && credentials.cachedQuotaExhausted === true) {
    return {
      available: false,
      reason: "connection_cooldown",
      retryAfterMs,
      cachedQuotaExhausted: true,
    };
  }
  return { available: false, reason: "connection_cooldown", retryAfterMs };
}
