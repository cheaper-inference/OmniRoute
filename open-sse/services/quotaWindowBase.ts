/**
 * Quota windows that are alternatives to a base window carry a suffix: `<base>_freetrial` (Kiro free
 * trial credits) and `<base>_bonus` (Kiro bonus credits such as the first-upgrade trial). An account
 * is out of a resource only when the base window and every alternative are spent, so grouping,
 * cutoff and aggregation work on the base name.
 */
const ALTERNATIVE_WINDOW_SUFFIX = /_(?:freetrial|bonus)$/;

export function quotaWindowBase(windowName: string): string {
  return windowName.replace(ALTERNATIVE_WINDOW_SUFFIX, "");
}
