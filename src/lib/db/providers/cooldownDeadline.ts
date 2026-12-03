/**
 * Normalize a persisted `rate_limited_until` to epoch ms.
 *
 * The column is written in two shapes: epoch ms by `setConnectionRateLimitUntil`
 * (the chat path) and an ISO-8601 string by `updateProviderConnection` (the
 * dashboard/AUTH path). Returns null when the value is absent or unparseable —
 * callers treat that as "no usable deadline".
 */
export function parseCooldownUntilMs(value: unknown): number | null {
  if (value == null || value === "") return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const raw = String(value).trim();
  if (raw === "") return null;
  if (/^\d+(\.\d+)?$/.test(raw)) {
    const numeric = Number(raw);
    return Number.isFinite(numeric) ? numeric : null;
  }
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : null;
}
