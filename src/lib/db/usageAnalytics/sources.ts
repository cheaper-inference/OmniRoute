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
  /** YYYY-MM-DD retention boundary, used to prefer summaries for overlapping, unmarked days. */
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

/** The billing filter on raw rows: one condition, or none for "all". */
function rawBillingConditions({ billingFilter = "all" }: BuildUnifiedSourceOptions): string[] {
  return [buildRawBillingFilterWhere(billingFilter)].filter(Boolean);
}

/** The billing filter on archived days, which only know the provider. */
function archivedBillingConditions({ billingFilter = "all" }: BuildUnifiedSourceOptions): string[] {
  return [buildAggregatedBillingFilterWhere(billingFilter)].filter(Boolean);
}

/** Daily summaries have no key ownership and must never enter a key-scoped report. */
function includesSummaries(opts: BuildUnifiedSourceOptions): boolean {
  return !opts.apiKeyWhere;
}

// Read the archive watermark (see getUsagePurgeMark) in the same SQL snapshot as
// the report rows. The cleanup process updates the watermark with the data it covers.
const PURGE_MARK_CTE = `WITH usage_purge_mark AS (
  SELECT json_extract(value, '$.day') AS day, json_extract(value, '$.id') AS id
  FROM key_value
  WHERE namespace = 'usageRollup' AND key = 'usageHistoryPurgedBefore'
    AND CASE WHEN json_valid(value) THEN
      json_type(value, '$.day') = 'text' AND json_type(value, '$.id') = 'integer'
    ELSE 0 END
)`;

const PURGED_BEFORE = "(SELECT day FROM usage_purge_mark)";
const COUNTED_THROUGH = "(SELECT id FROM usage_purge_mark)";
const RAW_MATCHES_SUMMARY = `
  COALESCE(NULLIF(LOWER(usage_history.provider), ''), 'unknown') = LOWER(daily_usage_summary.provider)
  AND COALESCE(NULLIF(LOWER(usage_history.model), ''), 'unknown') = LOWER(daily_usage_summary.model)`;

// For a purged day, a late row may not have reached the summary yet. On an
// unmarked day, prefer an overlapping summary only beyond the retention boundary.
const RAW_COVERED_BY_SUMMARY = `(
  CASE WHEN timestamp < ${PURGED_BEFORE} THEN id <= ${COUNTED_THROUGH}
       ELSE timestamp < @rawCutoffDate END
  AND EXISTS (
    SELECT 1 FROM daily_usage_summary
    WHERE date = DATE(usage_history.timestamp) AND ${RAW_MATCHES_SUMMARY}
  )
)`;

// `npm run backfill-aggregation` stores the number of quota readings of a day in the same
// table. Those rows name no model and carry no tokens and no usage evidence.
export const SUMMARY_COUNTS_REQUESTS = `(
  estimated_requests IS NOT NULL OR model <> 'unknown'
  OR total_input_tokens + total_output_tokens > 0
)`;

// Look for overlap across the whole UTC bucket, not just the requested time or
// billing filter. Otherwise the archive could reintroduce raw rows those filters excluded.
const SUMMARY_NOT_REPLACED_BY_RAW = `(
  date < @rawCutoffDate OR (
    ${SUMMARY_COUNTS_REQUESTS} AND (date < ${PURGED_BEFORE} OR NOT EXISTS (
      SELECT 1 FROM usage_history
      WHERE timestamp >= daily_usage_summary.date
        AND timestamp < DATE(daily_usage_summary.date, '+1 day')
        AND ${RAW_MATCHES_SUMMARY}
    ))
  )
)`;

function rawWindow(opts: BuildUnifiedSourceOptions, params: AnalyticsParams): string[] {
  const conditions = rawBillingConditions(opts);
  if (opts.sinceIso) {
    conditions.push("timestamp >= @since");
    params.since = opts.sinceIso;
  }
  if (opts.untilIso) {
    conditions.push("timestamp <= @until");
    params.until = opts.untilIso;
  }
  if (opts.apiKeyWhere) {
    conditions.push(opts.apiKeyWhere);
    Object.assign(params, opts.apiKeyParams);
  }
  return conditions;
}

function summaryWindow(opts: BuildUnifiedSourceOptions, params: AnalyticsParams): string {
  const conditions = archivedBillingConditions(opts);
  if (opts.sinceIso) {
    conditions.push("date >= @sinceDate");
    params.sinceDate = opts.sinceIso.split("T")[0];
  }
  if (opts.untilIso) {
    conditions.push("date <= @untilDate");
    params.untilDate = opts.untilIso.split("T")[0];
  }
  conditions.push(SUMMARY_NOT_REPLACED_BY_RAW);
  return where(conditions);
}

function where(conditions: string[]): string {
  return conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
}

/** Only probes whether the window has unattributed archived usage, not its totals. */
export function buildArchivedCoverageProbe(opts: BuildUnifiedSourceOptions) {
  const params: AnalyticsParams = { rawCutoffDate: opts.rawCutoffDate };
  const summaryWhere = summaryWindow(opts, params);
  return {
    sql: `${PURGE_MARK_CTE}
      SELECT 1 FROM daily_usage_summary ${summaryWhere} AND total_requests > 0 LIMIT 1`,
    params,
  };
}

/**
 * The raw rows omitted in favor of a summary. Queries that need raw-only
 * dimensions still read these alongside the unified source's raw rows.
 */
export function buildRawRowsBeforeCutoff(
  opts: BuildUnifiedSourceOptions
): UnifiedSourceResult | null {
  if (!includesSummaries(opts)) return null;
  const params: AnalyticsParams = { rawCutoffDate: opts.rawCutoffDate };
  const conditions = rawWindow(opts, params);
  // Give SQLite a timestamp upper bound so a recent, raw-only window need not
  // scan its events a second time looking for rows that an archive replaced.
  conditions.push(
    `timestamp < MAX(@rawCutoffDate, COALESCE(${PURGED_BEFORE}, ''))`,
    RAW_COVERED_BY_SUMMARY
  );
  return {
    unifiedSource: `(${PURGE_MARK_CTE}
        SELECT ${RAW_SELECT_COLUMNS}
        FROM usage_history
        ${where(conditions)}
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
  const needsAggregated = includesSummaries(opts);
  const unifiedParams: AnalyticsParams = {};
  const rawConditions = rawWindow(opts, unifiedParams);
  if (needsAggregated) {
    rawConditions.push(`NOT ${RAW_COVERED_BY_SUMMARY}`);
    unifiedParams.rawCutoffDate = opts.rawCutoffDate;
  }
  const rawWhere = where(rawConditions);
  const unifiedSource = needsAggregated
    ? `(${PURGE_MARK_CTE}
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
        ${summaryWindow(opts, unifiedParams)}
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
  const needsAggregated = includesSummaries(opts);
  const presetParams: AnalyticsParams = {};
  const rawConditions = rawWindow(opts, presetParams);
  if (needsAggregated) {
    rawConditions.push(`NOT ${RAW_COVERED_BY_SUMMARY}`);
    presetParams.rawCutoffDate = opts.rawCutoffDate;
  }
  const presetRawWhere = where(rawConditions);

  const unifiedSource = needsAggregated
    ? `(${PURGE_MARK_CTE}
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
        ${summaryWindow(opts, presetParams)}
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
