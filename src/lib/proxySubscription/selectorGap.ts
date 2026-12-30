/**
 * Selector switch gap bounds, shared by the switch trigger, the request
 * schema, and the subscription service. Leaf module so none of them import
 * each other for a clamp.
 */
export const SELECTOR_MIN_GAP_DEFAULT_SECONDS = 60;
export const SELECTOR_MIN_GAP_MAX_SECONDS = 3600;

/** Clamp a gap value to [0, 3600]; null/undefined/""/NaN → 60. Never throws. */
export function clampSelectorGapSeconds(v: unknown): number {
  if (v === null || v === undefined || (typeof v === "string" && v.trim() === "")) {
    return SELECTOR_MIN_GAP_DEFAULT_SECONDS;
  }
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return SELECTOR_MIN_GAP_DEFAULT_SECONDS;
  return Math.min(SELECTOR_MIN_GAP_MAX_SECONDS, Math.max(0, Math.floor(n)));
}
