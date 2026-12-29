import type { ModelAvailabilityResult } from "@omniroute/open-sse/services/combo/types.ts";

function parseRetryAfterMs(credentials: object, now: number): number | null {
  const resetAt =
    "retryAfter" in credentials && typeof credentials.retryAfter === "string"
      ? Date.parse(credentials.retryAfter)
      : NaN;
  const retryAfterMs = resetAt - now;
  return Number.isFinite(retryAfterMs) && retryAfterMs > 0 ? retryAfterMs : null;
}

function hasFlag(credentials: object, name: string): boolean {
  return (credentials as Record<string, unknown>)[name] === true;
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
  // Only an explicit cached-quota verdict may enroll the target for the combo's
  // bounded recovery attempt; every other verdict keeps its plain shape.
  const cached =
    retryAfterMs !== null && hasFlag(credentials, "cachedQuotaExhausted")
      ? { cachedQuotaExhausted: true as const }
      : {};
  if (hasFlag(credentials, "quotaExhausted")) {
    return {
      available: false,
      reason: "quota_exhausted",
      ...(retryAfterMs !== null ? { retryAfterMs } : {}),
      ...cached,
    };
  }

  if (retryAfterMs === null) return false;
  return { available: false, reason: "connection_cooldown", retryAfterMs, ...cached };
}
