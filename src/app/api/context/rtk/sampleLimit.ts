/** Limit the raw command samples read by discover and learn. */
export function parseSampleLimit(value: string | null): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 500;
  return Math.min(2000, Math.floor(n));
}
