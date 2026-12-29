import {
  ARCHIVED_CACHE_READ_SQL,
  RAW_CACHE_READ_SQL,
  archivedCacheUnknownSql,
} from "../cacheReadSql";
import { ESTIMATED_USAGE_SQL, UNKNOWN_USAGE_SQL } from "../usageEvidenceAggregates";
import { buildAggregatedBillingFilterWhere, buildRawBillingFilterWhere } from "./billingFilterSql";
import type { AnalyticsBillingFilter } from "@/lib/usage/subscriptionBilling";
/**
 * db/usageAnalytics/sources.ts — Pure SQL source-string builders for usage analytics.
 *
 * Builds the UNION subqueries that merge recent `usage_history` rows with older
 * `daily_usage_summary` aggregates. These functions are pure (no DB calls)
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
  /** Optional billing-type filter ("all" | "api" | "subscription"). Defaults to "all". */
  billingFilter?: AnalyticsBillingFilter;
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
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN ${RAW_CACHE_READ_SQL} ELSE 0 END as cost_tokens_cache_read,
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

function knownFreshInputSql(inputColumn: string, cacheRead: string, complete = "1"): string {
  const input = `COALESCE(${inputColumn}, 0)`;
  return `CASE WHEN typeof(${input}) = 'integer'
            AND ${input} BETWEEN 0 AND ${Number.MAX_SAFE_INTEGER}
            AND (${complete}) AND (${cacheRead}) <= ${input}
            THEN ${input} - (${cacheRead}) ELSE 0 END`;
}

const RAW_KNOWN_FRESH_INPUT_SQL = knownFreshInputSql("tokens_input", RAW_CACHE_READ_SQL);
const ARCHIVED_CACHE_UNKNOWN_SQL = archivedCacheUnknownSql();
const ARCHIVED_KNOWN_FRESH_INPUT_SQL = knownFreshInputSql(
  "total_input_tokens",
  ARCHIVED_CACHE_READ_SQL,
  `cached_input_unknown_requests IS NOT NULL AND (${ARCHIVED_CACHE_UNKNOWN_SQL}) = 0`
);

// Input on rows without a cache reading: the row's whole input when the reading is missing,
// 0 when it is known, and NULL when the row cannot prove either. These read the stored
// columns, not the validated ones: an invalid reading is not a missing one.
const RAW_UNCLASSIFIED_INPUT_SQL = `CASE
            WHEN typeof(tokens_input) <> 'integer' OR tokens_input NOT BETWEEN 0 AND ${Number.MAX_SAFE_INTEGER} THEN NULL
            WHEN tokens_cache_read IS NULL THEN tokens_input
            WHEN typeof(tokens_cache_read) = 'integer' AND tokens_cache_read BETWEEN 0 AND tokens_input THEN 0
            ELSE NULL
          END`;
const ARCHIVED_UNCLASSIFIED_INPUT_SQL = `CASE
            WHEN typeof(total_input_tokens) <> 'integer' OR total_input_tokens NOT BETWEEN 0 AND ${Number.MAX_SAFE_INTEGER} THEN NULL
            WHEN cached_input_unknown_requests = 0
              AND typeof(total_cache_read_tokens) = 'integer'
              AND total_cache_read_tokens BETWEEN 0 AND total_input_tokens THEN 0
            WHEN cached_input_unknown_requests = total_requests AND total_requests > 0
              AND total_cache_read_tokens IS NULL THEN total_input_tokens
            ELSE NULL
          END`;

/**
 * Columns that let a query give the same answer whether it reads event rows or rows
 * already grouped by `materializeAnalyticsRollup` (./rollup): an exact token total
 * (input + output is NULL when either is), the earliest time, and how many rows had a
 * latency (AVG skips NULLs, so the average is SUM(latency_ms) / SUM(latency_count)).
 * `label_rank_key` orders rows by time, then id, for the account label pick.
 */
const RAW_ROLLUP_COLUMNS = `timestamp as first_timestamp,
          tokens_input + tokens_output as tokens_total,
          CASE WHEN latency_ms IS NULL THEN 0 ELSE 1 END as latency_count,
          account_label,
          account_label_priority,
          timestamp || '#' || printf('%020d', id) as label_rank_key`;

const SUMMARY_ROLLUP_COLUMNS = `date || 'T12:00:00.000Z' as first_timestamp,
          total_input_tokens + total_output_tokens as tokens_total,
          0 as latency_count,
          NULL as account_label,
          NULL as account_label_priority,
          NULL as label_rank_key`;

/** Columns of one usage_history row in the unified source, in UNION order. */
const RAW_SELECT_COLUMNS = `
          timestamp,
          provider,
          model,
          tokens_input,
          tokens_output,
          ${RAW_CACHE_READ_SQL} as tokens_cache_read,
          ${RAW_CACHE_READ_SQL} as cached_input_tokens,
          ${RAW_KNOWN_FRESH_INPUT_SQL} as known_fresh_input,
          ${RAW_UNCLASSIFIED_INPUT_SQL} as unclassified_input_tokens,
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
          CASE WHEN (${RAW_CACHE_READ_SQL}) IS NULL THEN 1 ELSE 0 END as cached_input_unknown_requests,
          ${ESTIMATED_USAGE_SQL} as estimated_requests,
          ${UNKNOWN_USAGE_SQL} as unknown_evidence_requests,
          0 as is_aggregated,
          1 as requests,
          ${RAW_ROLLUP_COLUMNS}`;

/**
 * Summaries are included only when the window starts before rawCutoffDate and no
 * api_key filter is active; the raw rows are then floored at rawCutoffDate.
 */
function includesSummaries(opts: BuildUnifiedSourceOptions): boolean {
  const sinceDate = opts.sinceIso?.split("T")[0] ?? null;
  return (!sinceDate || sinceDate < opts.rawCutoffDate) && !opts.apiKeyWhere;
}

/**
 * The raw rows in the window that `buildUnifiedSource` leaves out: when it includes
 * summaries, rows stamped before rawCutoffDate (kept until retention deletes them).
 * Queries that read usage_history directly still count them. Null when there are none
 * to add. Same columns as the unified source.
 */
export function buildRawRowsBeforeCutoff(
  opts: BuildUnifiedSourceOptions
): UnifiedSourceResult | null {
  if (!includesSummaries(opts)) return null;
  const params: AnalyticsParams = { rawCutoff: opts.rawCutoffDate };
  const conditions = ["timestamp < @rawCutoff"];
  if (opts.sinceIso) {
    conditions.push("timestamp >= @since");
    params.since = opts.sinceIso;
  }
  if (opts.untilIso) {
    conditions.push("timestamp <= @until");
    params.until = opts.untilIso;
  }
  const billingWhere = buildRawBillingFilterWhere(opts.billingFilter ?? "all", "usage_history");
  if (billingWhere) conditions.push(billingWhere);
  return {
    unifiedSource: `(SELECT ${RAW_SELECT_COLUMNS}
        FROM usage_history
        WHERE ${conditions.join(" AND ")}
      )`,
    unifiedParams: params,
  };
}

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
  const { sinceIso, untilIso, rawCutoffDate, apiKeyWhere, apiKeyParams, billingFilter } = opts;
  const sinceDate = sinceIso?.split("T")[0] ?? null;
  const needsAggregated = includesSummaries(opts);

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
  const rawBillingWhere = buildRawBillingFilterWhere(billingFilter ?? "all", "usage_history");
  if (rawBillingWhere) rawConditions.push(rawBillingWhere);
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
    const aggBillingWhere = buildAggregatedBillingFilterWhere(billingFilter ?? "all");
    if (aggBillingWhere) aggConditions.push(aggBillingWhere);
  }
  const aggWhere = aggConditions.length > 0 ? `WHERE ${aggConditions.join(" AND ")}` : "";
  const unifiedSource = needsAggregated
    ? `(
        SELECT ${RAW_SELECT_COLUMNS}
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
          ${ARCHIVED_CACHE_READ_SQL} as cached_input_tokens,
          ${ARCHIVED_KNOWN_FRESH_INPUT_SQL} as known_fresh_input,
          ${ARCHIVED_UNCLASSIFIED_INPUT_SQL} as unclassified_input_tokens,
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
          ${ARCHIVED_CACHE_UNKNOWN_SQL} as cached_input_unknown_requests,
          COALESCE(estimated_requests, 0) as estimated_requests,
          COALESCE(unknown_evidence_requests, total_requests, 0) as unknown_evidence_requests,
          1 as is_aggregated,
          total_requests as requests,
          ${SUMMARY_ROLLUP_COLUMNS}
        FROM daily_usage_summary
        ${aggWhere}
       )`
    : `(SELECT ${RAW_SELECT_COLUMNS}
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
  const { sinceIso, rawCutoffDate, apiKeyWhere, apiKeyParams, billingFilter } = opts;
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
  const rawBillingWhere = buildRawBillingFilterWhere(billingFilter ?? "all", "usage_history");
  if (rawBillingWhere) rawConditions.push(rawBillingWhere);
  const presetRawWhere = rawConditions.length > 0 ? `WHERE ${rawConditions.join(" AND ")}` : "";

  const aggConditions: string[] = [];
  if (needsAggregated) {
    if (sinceIso) {
      aggConditions.push("date >= @presetSinceDate");
      presetParams.presetSinceDate = sinceDate!;
    }
    aggConditions.push("date < @presetRawCutoffDate");
    presetParams.presetRawCutoffDate = rawCutoffDate;
    const aggBillingWhere = buildAggregatedBillingFilterWhere(billingFilter ?? "all");
    if (aggBillingWhere) aggConditions.push(aggBillingWhere);
  }
  const presetAggWhere = aggConditions.length > 0 ? `WHERE ${aggConditions.join(" AND ")}` : "";

  const unifiedSource = needsAggregated
    ? `(
        SELECT timestamp, provider, model, service_tier,
          tokens_input, tokens_output,
          ${RAW_CACHE_READ_SQL} as tokens_cache_read, tokens_cache_creation, tokens_reasoning,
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
          ${RAW_CACHE_READ_SQL} as tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          ${RAW_COST_COLUMNS},
          0 as is_aggregated
        FROM usage_history
        ${presetRawWhere}
      )`;

  return { unifiedSource, unifiedParams: presetParams };
}
