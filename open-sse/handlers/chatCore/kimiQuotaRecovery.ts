type JsonRecord = Record<string, unknown>;

const MINUTES_PER_WEEK = 7 * 24 * 60;
const WINDOW_UNIT_MINUTES: Record<string, number> = {
  m: 1,
  h: 60,
  d: 24 * 60,
  w: MINUTES_PER_WEEK,
};

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function remaining(value: JsonRecord | null): number | null {
  if (!value) return null;
  const candidate = value.remaining ?? value.remainingPercentage;
  const parsed = typeof candidate === "number" ? candidate : Number(candidate);
  return Number.isFinite(parsed) ? parsed : null;
}

function getWindowKind(key: string): "weekly" | "short" | null {
  if (key === "Weekly" || key === "weekly (7d)") return "weekly";
  if (key === "Ratelimit" || key === "session (5h)") return "short";

  // The fetcher derives keys from the duration and may add a suffix to keep duplicate windows.
  const match = /^code_([0-9]{1,7}(?:\.[0-9]{1,6})?)([mhdw])(?:_[0-9]{1,10})?$/.exec(key);
  if (!match) return null;
  const duration = Number(match[1]) * WINDOW_UNIT_MINUTES[match[2]];
  if (duration === MINUTES_PER_WEEK) return "weekly";
  return duration > 0 && duration < MINUTES_PER_WEEK ? "short" : null;
}

/**
 * Kimi uses the same 403 wording for two different conditions:
 * a depleted weekly subscription and a temporary request window. The latter
 * must stay recoverable, otherwise a healthy subscription is marked terminal.
 */
export function getKimiTemporaryRateLimitResetAt(
  usage: unknown,
  nowMs = Date.now()
): string | null {
  const quotas = asRecord(asRecord(usage)?.quotas);
  let hasWeeklyQuota = false;
  let latestResetAt: string | null = null;
  let latestResetMs = nowMs;

  for (const [key, value] of Object.entries(quotas ?? {})) {
    const kind = getWindowKind(key);
    const quota = asRecord(value);
    const quotaRemaining = remaining(quota);
    if (kind === "weekly" && quotaRemaining !== null) {
      if (quotaRemaining <= 0) return null;
      hasWeeklyQuota = true;
    }
    if (kind !== "short" || quotaRemaining !== 0 || typeof quota?.resetAt !== "string") continue;

    const resetMs = Date.parse(quota.resetAt);
    if (resetMs > latestResetMs) {
      latestResetMs = resetMs;
      latestResetAt = quota.resetAt;
    }
  }

  return hasWeeklyQuota ? latestResetAt : null;
}
