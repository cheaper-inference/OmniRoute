type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function remaining(value: JsonRecord | null): number | null {
  if (!value) return null;
  const candidate = value.remaining ?? value.remainingPercentage;
  const parsed = typeof candidate === "number" ? candidate : Number(candidate);
  return Number.isFinite(parsed) ? parsed : null;
}

// Window keys getKimiUsage writes for minute/hour limits[] windows: code_5h, code_90m, code_5h_2.
// Day and week windows are not treated as temporary.
const SHORT_WINDOW_KEY = /^code_\d+[mh](_\d+)?$/;

/** Reset time (ms) of a depleted short window: NaN = depleted with no future reset, null = not depleted. */
function depletedWindowResetMs(window: JsonRecord | null, nowMs: number): number | null {
  if (remaining(window) !== 0) return null;
  const resetMs = typeof window?.resetAt === "string" ? new Date(window.resetAt).getTime() : NaN;
  return Number.isFinite(resetMs) && resetMs > nowMs ? resetMs : Number.NaN;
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
  // `Weekly` / `Ratelimit` are the legacy keys; getKimiUsage now writes `code_7d` for the weekly
  // count and `code_<window>` (for example code_5h) for each limits[] window.
  const weeklyRemaining = remaining(asRecord(quotas?.Weekly ?? quotas?.code_7d));
  if (!quotas || weeklyRemaining === null || weeklyRemaining <= 0) return null;

  let latestMs = Number.NEGATIVE_INFINITY;
  for (const [key, value] of Object.entries(quotas)) {
    if (key !== "Ratelimit" && !SHORT_WINDOW_KEY.test(key)) continue;
    const resetMs = depletedWindowResetMs(asRecord(value), nowMs);
    if (resetMs === null) continue;
    // A depleted window with no future reset cannot be waited out.
    if (Number.isNaN(resetMs)) return null;
    latestMs = Math.max(latestMs, resetMs);
  }
  return Number.isFinite(latestMs) ? new Date(latestMs).toISOString() : null;
}
