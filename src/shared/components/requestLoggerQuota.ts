/**
 * Provider-quota badge for the call-log detail (#21831).
 *
 * A rate-limited attempt persists the quota metadata Gemini reported (quotaId, its
 * per-minute/per-day window, RetryInfo delay and reset ETA). The API exposes it as
 * `quota: { id, window, retryDelayMs, resetAtMs }`; this helper turns it into one badge so the
 * operator can tell at a glance whether a key was throttled per minute or exhausted for the day
 * instead of opening the stored error body.
 */

export type QuotaBadge = { key: string; label: string; title: string };

export type QuotaFormat = (key: string, values?: Record<string, string | number>) => string;

const WINDOW_LABEL_KEYS: Record<string, string> = {
  per_day: "quotaPerDay",
  per_minute: "quotaPerMinute",
  unknown: "quotaUnknownWindow",
};

export function getQuotaBadge(quota: unknown, format: QuotaFormat): QuotaBadge | null {
  if (quota === null || typeof quota !== "object" || Array.isArray(quota)) return null;
  const record = quota as Record<string, unknown>;
  const id = typeof record.id === "string" ? record.id.trim() : "";
  if (id.length === 0) return null;
  const window =
    typeof record.window === "string" && record.window in WINDOW_LABEL_KEYS
      ? record.window
      : "unknown";
  return {
    key: `quota-${window}`,
    label: format(WINDOW_LABEL_KEYS[window]),
    title: format("quotaWindowTitle", { id }),
  };
}
