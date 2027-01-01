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
/** The part of the cache response that counts only requests with their cache counters. */
export interface KnownCacheCounts {
  cacheReadKnownRequests?: number;
  cacheReadKnownInputTokens?: number;
  cacheActivityKnownRequests?: number;
  cacheActivityKnownCachedRequests?: number;
}
/** A percentage over the requests with known counters, and how many requests are not in it. */
export interface KnownCacheRate {
  percent: number | null;
  notCounted: number;
}
function knownRate(
  numerator: number | null,
  denominator: number,
  known: number,
  total: number
): KnownCacheRate {
  if (numerator === null || known === 0) return { percent: null, notCounted: 0 };
  return {
    percent: denominator > 0 ? (numerator / denominator) * 100 : 0,
    notCounted: Math.max(0, total - known),
  };
}
/** Requests that used the cache, over the requests that reported both reads and writes. */
export function cacheActivityRate(
  counts: KnownCacheCounts,
  cachedRequests: number,
  totalRequests: number,
  complete: boolean
): KnownCacheRate {
  const known = counts.cacheActivityKnownRequests ?? (complete ? totalRequests : 0);
  const cached = counts.cacheActivityKnownCachedRequests ?? cachedRequests;
  return knownRate(cached, known, known, totalRequests);
}
/** Cached tokens over the input tokens of the requests that reported reads. */
export function cacheReuseRate(
  counts: KnownCacheCounts,
  cachedTokens: number | null,
  inputTokens: number,
  totalRequests: number,
  complete: boolean | undefined
): KnownCacheRate {
  const known = counts.cacheReadKnownRequests ?? (complete === false ? 0 : totalRequests);
  return knownRate(
    cachedTokens,
    counts.cacheReadKnownInputTokens ?? inputTokens,
    known,
    totalRequests
  );
}
/** The highest known rate. Hours with nothing known do not take part. */
export function peakCacheRate(rates: KnownCacheRate[]): KnownCacheRate {
  return rates.reduce((best, rate) => ((rate.percent ?? -1) > (best.percent ?? -1) ? rate : best), {
    percent: null,
    notCounted: 0,
  });
}
export function cachePercent(value: number | null, unknown: string): string {
  return value == null ? unknown : `${value.toFixed(1)}%`;
}
export function cacheActivityComplete(
  read: number | null,
  write: number | null,
  readComplete?: boolean,
  writeComplete?: boolean
): boolean {
  return read !== null && write !== null && readComplete !== false && writeComplete !== false;
}
