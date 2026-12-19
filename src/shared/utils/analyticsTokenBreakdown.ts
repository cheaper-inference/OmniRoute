export interface AnalyticsTokenSummary {
  totalRequests?: number | null;
  /** Normalized inclusive input, including cache reads and cache writes. */
  promptTokens?: number | null;
  completionTokens?: number | null;
  /** Provider-reported cache reads, never cache writes or response-cache hits. */
  cachedInputTokens?: number | null;
  cachedInputTokensComplete?: boolean;
  /** Exact subtotal from rows with known, consistent cache reads. */
  knownFreshInputTokens?: number | null;
  /** Proven inclusive input subtotal on records without cache-read measurements. */
  unclassifiedInputTokens?: number | null;
}

/** Return a non-negative safe integer, or null for missing or invalid measurements. */
function tokenCount(value: number | null | undefined): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

/**
 * Derive display-only token totals from normalized, cache-inclusive input.
 * Cache reads are subtracted only when coverage is complete and counts are consistent;
 * otherwise only a positive known fresh-input subtotal is shown as partial. Cache writes stay in input.
 * This does not mutate provider usage or billing counters.
 */
export function getAnalyticsTokenBreakdown(summary: AnalyticsTokenSummary) {
  const totalInputTokens = tokenCount(summary.promptTokens);
  const outputTokens = tokenCount(summary.completionTokens);
  const cachedInputTokens = tokenCount(summary.cachedInputTokens);
  const cacheComplete = cachedInputTokens !== null && summary.cachedInputTokensComplete === true;
  // An incomplete cache subtotal cannot be subtracted to claim an exact fresh-input total.
  // Reject inconsistent values rather than clamping a negative result to a fabricated zero.
  const exactInputTokens =
    cacheComplete && totalInputTokens !== null && cachedInputTokens <= totalInputTokens
      ? totalInputTokens - cachedInputTokens
      : null;
  const knownFresh = tokenCount(summary.knownFreshInputTokens);
  const partialInput =
    knownFresh !== null &&
    knownFresh > 0 &&
    (totalInputTokens === null || knownFresh <= totalInputTokens)
      ? knownFresh
      : null;
  const inputTokens = exactInputTokens ?? partialInput;
  const inputTokensPartial = exactInputTokens === null && partialInput !== null;
  return {
    ...unclassifiedDisplay(summary, cacheComplete, totalInputTokens, cachedInputTokens, knownFresh),
    totalTokens:
      totalInputTokens !== null && outputTokens !== null
        ? tokenCount(totalInputTokens + outputTokens)
        : null,
    totalInputTokens,
    inputTokens,
    inputTokensPartial,
    cachedInputTokens,
    outputTokens,
    cacheComplete,
  };
}

/** Preserve an independently measured subtotal only while its display totals are consistent. */
function unclassifiedDisplay(
  summary: AnalyticsTokenSummary,
  cacheComplete: boolean,
  totalInputTokens: number | null,
  cachedInputTokens: number | null,
  knownFresh: number | null
) {
  const unclassified = tokenCount(summary.unclassifiedInputTokens);
  if (cacheComplete || totalInputTokens === null || unclassified === null || unclassified <= 0)
    return {};
  const maximumUnclassified = totalInputTokens - (cachedInputTokens ?? 0) - (knownFresh ?? 0);
  return unclassified <= maximumUnclassified ? { unclassifiedInputTokens: unclassified } : {};
}
