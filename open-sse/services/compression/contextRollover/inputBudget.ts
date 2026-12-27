/** A forwarded output reservation consumes window space, not an independent input cap.
 * If no input fits, leave validation and output clamping to the gateway. */
export function rolloverInputBudget(
  window: number | null | undefined,
  reserve: number | null | undefined,
  inputCap?: number | null
): number | null {
  if (window == null || !Number.isFinite(window) || window <= 0) return null;
  const remaining = window - Math.max(0, reserve ?? 0);
  const budget = Math.floor(
    inputCap != null && inputCap > 0 ? Math.min(remaining, inputCap) : remaining
  );
  return Number.isFinite(budget) && budget > 0 ? budget : null;
}
