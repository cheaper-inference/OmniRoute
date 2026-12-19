import { ESTIMATED_USAGE_SQL, UNKNOWN_USAGE_SQL } from "../usageEvidenceAggregates";
/**
 * db/usageAnalytics/sources.ts — Pure SQL source-string builders for usage analytics.
 *
 * Builds the UNION subqueries that merge recent `usage_history` rows with older
 * `daily_usage_summary` aggregates. These functions are pure (no DB calls, no imports)
 * and are consumed by the query functions in the parent `usageAnalytics.ts` module.
 */

export type AnalyticsParams = Record<string, string>;

// ---------------------------------------------------------------------------
// Unified source CTE builder
// ---------------------------------------------------------------------------

export interface BuildUnifiedSourceOptions {
  /** ISO-8601 timestamp lower bound (e.g. "2024-01-01T00:00:00.000Z"). Null = all time. */
  sinceIso: string | null;
  /** ISO-8601 timestamp upper bound. Null = no upper bound. */
  untilIso: string | null;
  /** YYYY-MM-DD date string: rows older than this have been rolled up to daily_usage_summary. */
  rawCutoffDate: string;
  /**
   * SQL condition fragment for API-key filtering, e.g.
   * "(api_key_name IN (@apiKey0) OR api_key_id IN (@apiKey0))".
   * Empty string = no API-key filter.
   */
  apiKeyWhere: string;
  /** Named-param entries for the apiKey placeholders (apiKey0, apiKey1, …). */
  apiKeyParams: AnalyticsParams;
}

export interface UnifiedSourceResult {
  /** Pre-built subquery SQL string (parenthesised, suitable for `FROM <unifiedSource> AS _u`). */
  unifiedSource: string;
  /** Named params that must be passed to every query that uses `unifiedSource`. */
  unifiedParams: AnalyticsParams;
}

/**
 * Stored cost and priceable tokens of a raw usage_history row. A row carrying a
 * provider-reported cost or catalogue-priced snapshot uses that cost; tokens
 * remain available for display, but are never priced again. Rows without a
 * stored cost are priced from their tokens as before. `reported_cost` keeps the
 * provider-billed share apart from the calculated_cost_usd estimate.
 */
const RAW_COST_COLUMNS = `
          COALESCE(provider_cost_usd, calculated_cost_usd, 0.0) as stored_cost,
          COALESCE(provider_cost_usd, 0.0) as reported_cost,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_input ELSE 0 END as cost_tokens_input,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_output ELSE 0 END as cost_tokens_output,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_read ELSE 0 END as cost_tokens_cache_read,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_creation ELSE 0 END as cost_tokens_cache_creation,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_reasoning ELSE 0 END as cost_tokens_reasoning`;

/**
 * The same columns for a daily_usage_summary row. Its `total_cost` is already
 * priced at rollup time; a legacy zero-cost summary falls back to its
 * input/output totals (see computeUsageRowCost in the analytics route). The
 * rollup keeps no provenance, so none of it counts as provider-reported.
 */
const SUMMARY_COST_COLUMNS = `
          COALESCE(total_cost, 0.0) as stored_cost,
          0.0 as reported_cost,
          total_input_tokens as cost_tokens_input,
          total_output_tokens as cost_tokens_output,
          0 as cost_tokens_cache_read,
          0 as cost_tokens_cache_creation,
          0 as cost_tokens_reasoning`;

/**
 * Builds the UNION subquery that merges recent `usage_history` rows with
 * older `daily_usage_summary` aggregates, preventing double-counting and
 * preventing api_key leakage from summary rows.
 *
 * The returned `unifiedSource` is a parenthesised subquery suitable for use
 * as `FROM ${unifiedSource} AS _u`.  All WHERE filters are embedded inside
 * the subquery — no additional outer WHERE is needed.
 */
export function buildUnifiedSource(opts: BuildUnifiedSourceOptions): UnifiedSourceResult {
  const { sinceIso, untilIso, rawCutoffDate, apiKeyWhere, apiKeyParams } = opts;
  const sinceDate = sinceIso?.split("T")[0] ?? null;

  // Include summaries only when the window starts before rawCutoffDate and no api_key filter is active.
  const needsAggregated = (!sinceDate || sinceDate < rawCutoffDate) && !apiKeyWhere;

  const unifiedParams: AnalyticsParams = {};

  // Floor raw rows at rawCutoffDate when summary rows are included to avoid double-counting.
  const rawConditions: string[] = [];
  if (needsAggregated) {
    rawConditions.push("timestamp >= @rawCutoff");
    unifiedParams.rawCutoff = rawCutoffDate;
  } else if (sinceIso) {
    rawConditions.push("timestamp >= @since");
    unifiedParams.since = sinceIso;
  }
  if (untilIso) {
    rawConditions.push("timestamp <= @until");
    unifiedParams.until = untilIso;
  }
  if (apiKeyWhere) {
    rawConditions.push(apiKeyWhere);
    Object.assign(unifiedParams, apiKeyParams);
  }
  const rawWhere = rawConditions.length > 0 ? `WHERE ${rawConditions.join(" AND ")}` : "";

  // Aggregated leg: bounded strictly before rawCutoffDate so it never overlaps raw.
  const aggConditions: string[] = [];
  if (needsAggregated) {
    if (sinceIso) {
      aggConditions.push("date >= @sinceDate");
      unifiedParams.sinceDate = sinceDate!;
    }
    if (untilIso) {
      aggConditions.push("date <= @untilDate");
      unifiedParams.untilDate = untilIso.split("T")[0];
    }
    aggConditions.push("date < @rawCutoffDate");
    unifiedParams.rawCutoffDate = rawCutoffDate;
  }
  const aggWhere = aggConditions.length > 0 ? `WHERE ${aggConditions.join(" AND ")}` : "";
  const unifiedSource = needsAggregated
    ? `(
        SELECT
          timestamp,
          provider,
          model,
          tokens_input,
          tokens_output,
          tokens_cache_read,
          tokens_cache_read as cached_input_tokens,
          CASE
            WHEN typeof(tokens_input) <> 'integer' OR tokens_input NOT BETWEEN 0 AND 9007199254740991 THEN NULL
            WHEN tokens_cache_read IS NULL THEN tokens_input
            WHEN typeof(tokens_cache_read) = 'integer' AND tokens_cache_read BETWEEN 0 AND tokens_input THEN 0
            ELSE NULL
          END as unclassified_input_tokens,
          CASE WHEN typeof(tokens_cache_read) = 'integer'
            AND tokens_cache_read BETWEEN 0 AND 9007199254740991
            AND typeof(COALESCE(tokens_input, 0)) = 'integer'
            AND COALESCE(tokens_input, 0) BETWEEN 0 AND 9007199254740991
            AND tokens_cache_read <= COALESCE(tokens_input, 0)
            THEN COALESCE(tokens_input, 0) - tokens_cache_read
            ELSE 0 END as known_fresh_input,
          tokens_cache_creation,
          tokens_reasoning,
          service_tier,
          success,
          latency_ms,
          connection_id,
          account_key,
          api_key_id,
          api_key_name,
          ${RAW_COST_COLUMNS},
          CASE WHEN tokens_cache_read IS NULL THEN 1 ELSE 0 END as cached_input_unknown_requests,
          ${ESTIMATED_USAGE_SQL} as estimated_requests,
          ${UNKNOWN_USAGE_SQL} as unknown_evidence_requests,
          0 as is_aggregated,
          1 as requests
        FROM usage_history
        ${rawWhere}
        UNION ALL
        SELECT
          date || 'T12:00:00.000Z' as timestamp,
          provider,
          model,
          total_input_tokens as tokens_input,
          total_output_tokens as tokens_output,
          0 as tokens_cache_read,
          total_cache_read_tokens as cached_input_tokens,
          CASE
            WHEN typeof(total_input_tokens) <> 'integer' OR total_input_tokens NOT BETWEEN 0 AND 9007199254740991 THEN NULL
            WHEN cached_input_unknown_requests = 0
              AND typeof(total_cache_read_tokens) = 'integer'
              AND total_cache_read_tokens BETWEEN 0 AND total_input_tokens THEN 0
            WHEN cached_input_unknown_requests = total_requests AND total_requests > 0
              AND total_cache_read_tokens IS NULL THEN total_input_tokens
            ELSE NULL
          END as unclassified_input_tokens,
          CASE WHEN typeof(total_cache_read_tokens) = 'integer'
            AND total_cache_read_tokens BETWEEN 0 AND 9007199254740991
            AND typeof(COALESCE(total_input_tokens, 0)) = 'integer'
            AND COALESCE(total_input_tokens, 0) BETWEEN 0 AND 9007199254740991
            AND COALESCE(cached_input_unknown_requests, 0) = 0
            AND total_cache_read_tokens <= COALESCE(total_input_tokens, 0)
            THEN COALESCE(total_input_tokens, 0) - total_cache_read_tokens
            ELSE 0 END as known_fresh_input,
          0 as tokens_cache_creation,
          0 as tokens_reasoning,
          'standard' as service_tier,
          1 as success,
          NULL as latency_ms,
          NULL as connection_id,
          NULL as account_key,
          NULL as api_key_id,
          NULL as api_key_name,
          ${SUMMARY_COST_COLUMNS},
          COALESCE(cached_input_unknown_requests, CASE WHEN total_cache_read_tokens IS NULL THEN total_requests ELSE 0 END) as cached_input_unknown_requests,
          COALESCE(estimated_requests, 0) as estimated_requests,
          COALESCE(unknown_evidence_requests, total_requests, 0) as unknown_evidence_requests,
          1 as is_aggregated,
          total_requests as requests
        FROM daily_usage_summary
        ${aggWhere}
       )`
    : `(SELECT
          timestamp, provider, model,
          tokens_input, tokens_output,
          tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          tokens_cache_read as cached_input_tokens,
          CASE
            WHEN typeof(tokens_input) <> 'integer' OR tokens_input NOT BETWEEN 0 AND 9007199254740991 THEN NULL
            WHEN tokens_cache_read IS NULL THEN tokens_input
            WHEN typeof(tokens_cache_read) = 'integer' AND tokens_cache_read BETWEEN 0 AND tokens_input THEN 0
            ELSE NULL
          END as unclassified_input_tokens,
          CASE WHEN typeof(tokens_cache_read) = 'integer'
            AND tokens_cache_read BETWEEN 0 AND 9007199254740991
            AND typeof(COALESCE(tokens_input, 0)) = 'integer'
            AND COALESCE(tokens_input, 0) BETWEEN 0 AND 9007199254740991
            AND tokens_cache_read <= COALESCE(tokens_input, 0)
            THEN COALESCE(tokens_input, 0) - tokens_cache_read
            ELSE 0 END as known_fresh_input,
          service_tier, success, latency_ms,
          connection_id, account_key, api_key_id, api_key_name,
          ${RAW_COST_COLUMNS},
          CASE WHEN tokens_cache_read IS NULL THEN 1 ELSE 0 END as cached_input_unknown_requests,
          ${ESTIMATED_USAGE_SQL} as estimated_requests,
          ${UNKNOWN_USAGE_SQL} as unknown_evidence_requests,
          0 as is_aggregated,
          1 as requests
        FROM usage_history
        ${rawWhere}
      )`;

  return { unifiedSource, unifiedParams };
}

/**
 * Builds the UNION subquery for preset cost calculations (narrower column set
 * than the main analytics query — no connection_id / api_key columns needed).
 */
export function buildPresetUnifiedSource(opts: BuildUnifiedSourceOptions): UnifiedSourceResult {
  const { sinceIso, rawCutoffDate, apiKeyWhere, apiKeyParams } = opts;
  const sinceDate = sinceIso?.split("T")[0] ?? null;

  const needsAggregated = (!sinceDate || sinceDate < rawCutoffDate) && !apiKeyWhere;

  const presetParams: AnalyticsParams = {};

  const rawConditions: string[] = [];
  if (needsAggregated) {
    rawConditions.push("timestamp >= @presetRawCutoff");
    presetParams.presetRawCutoff = rawCutoffDate;
  } else if (sinceIso) {
    rawConditions.push("timestamp >= @presetSince");
    presetParams.presetSince = sinceIso;
  }
  if (apiKeyWhere) {
    rawConditions.push(apiKeyWhere);
    Object.assign(presetParams, apiKeyParams);
  }
  const presetRawWhere = rawConditions.length > 0 ? `WHERE ${rawConditions.join(" AND ")}` : "";

  const aggConditions: string[] = [];
  if (needsAggregated) {
    if (sinceIso) {
      aggConditions.push("date >= @presetSinceDate");
      presetParams.presetSinceDate = sinceDate!;
    }
    aggConditions.push("date < @presetRawCutoffDate");
    presetParams.presetRawCutoffDate = rawCutoffDate;
  }
  const presetAggWhere = aggConditions.length > 0 ? `WHERE ${aggConditions.join(" AND ")}` : "";

  const unifiedSource = needsAggregated
    ? `(
        SELECT timestamp, provider, model, service_tier,
          tokens_input, tokens_output,
          tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          ${RAW_COST_COLUMNS},
          0 as is_aggregated
        FROM usage_history
        ${presetRawWhere}
        UNION ALL
        SELECT
          date || 'T12:00:00.000Z' as timestamp,
          provider, model,
          'standard' as service_tier,
          total_input_tokens as tokens_input,
          total_output_tokens as tokens_output,
          0 as tokens_cache_read,
          0 as tokens_cache_creation,
          0 as tokens_reasoning,
          ${SUMMARY_COST_COLUMNS},
          1 as is_aggregated
        FROM daily_usage_summary
        ${presetAggWhere}
      )`
    : `(SELECT timestamp, provider, model, service_tier,
          tokens_input, tokens_output,
          tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          ${RAW_COST_COLUMNS},
          0 as is_aggregated
        FROM usage_history
        ${presetRawWhere}
      )`;

  return { unifiedSource, unifiedParams: presetParams };
}
