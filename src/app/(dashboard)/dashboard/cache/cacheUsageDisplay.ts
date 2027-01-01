/** Cache sums may cover only known rows. Missing never means measured zero. */
export function cacheMetric(
  value: number | null | undefined,
  complete: boolean | undefined,
  unknown: string,
  partial: string
): string {
  return value == null
    ? unknown
    : `${value.toLocaleString()}${complete === false ? ` (${partial})` : ""}`;
}
export function cacheRatio(
  numerator: number | null | undefined,
  denominator: number,
  _complete?: boolean
): number | null {
  if (numerator == null) return null;
  return denominator > 0 ? (numerator / denominator) * 100 : 0;
}
export function cachePercent(
  value: number | null,
  unknown: string,
  complete?: boolean,
  partial?: string
): string {
  if (value == null) return unknown;
  return `${value.toFixed(1)}%${complete === false && partial ? ` (${partial})` : ""}`;
}
export function cacheActivityKnown(read: number | null, write: number | null): boolean {
  return read !== null && write !== null;
}
export function cacheActivityComplete(
  read: number | null,
  write: number | null,
  readComplete?: boolean,
  writeComplete?: boolean
): boolean {
  return cacheActivityKnown(read, write) && readComplete !== false && writeComplete !== false;
}
