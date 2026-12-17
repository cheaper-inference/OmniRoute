import { ESTIMATED_USAGE_SQL, UNKNOWN_USAGE_SQL } from "../usageEvidenceAggregates";
import { buildAggregatedBillingFilterWhere, buildRawBillingFilterWhere } from "./billingFilterSql";
import type { AnalyticsBillingFilter } from "@/lib/usage/subscriptionBilling";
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
 * stored cost are priced from their tokens as before.
 */
const RAW_COST_COLUMNS = `
          COALESCE(provider_cost_usd, calculated_cost_usd, 0.0) as stored_cost,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_input ELSE 0 END as cost_tokens_input,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_output ELSE 0 END as cost_tokens_output,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_read ELSE 0 END as cost_tokens_cache_read,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_cache_creation ELSE 0 END as cost_tokens_cache_creation,
          CASE WHEN COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN tokens_reasoning ELSE 0 END as cost_tokens_reasoning`;

/**
 * The same columns for a daily_usage_summary row. Its `total_cost` is already
 * priced at rollup time; a legacy zero-cost summary falls back to its
 * input/output totals (see computeUsageRowCost in the analytics route).
 */
const SUMMARY_COST_COLUMNS = `
          COALESCE(total_cost, 0.0) as stored_cost,
          total_input_tokens as cost_tokens_input,
          total_output_tokens as cost_tokens_output,
          0 as cost_tokens_cache_read,
          0 as cost_tokens_cache_creation,
          0 as cost_tokens_reasoning`;

interface BuildSourceClausesResult {
  needsAggregated: boolean;
  rawWhere: string;
  aggWhere: string;
  params: AnalyticsParams;
}

function buildParamName(paramPrefix: string, name: string): string {
  return paramPrefix ? `${paramPrefix}${name[0].toUpperCase()}${name.slice(1)}` : name;
}

function buildRawConditions(
  opts: BuildUnifiedSourceOptions,
  needsAggregated: boolean,
  paramPrefix: string,
  params: AnalyticsParams
): string[] {
  const { sinceIso, untilIso, rawCutoffDate, apiKeyWhere, apiKeyParams, billingFilter } = opts;
  const conditions: string[] = [];

  if (needsAggregated) {
    const rawCutoffKey = buildParamName(paramPrefix, "rawCutoff");
    conditions.push(`timestamp >= @${rawCutoffKey}`);
    params[rawCutoffKey] = rawCutoffDate;
  } else if (sinceIso) {
    const sinceKey = buildParamName(paramPrefix, "since");
    conditions.push(`timestamp >= @${sinceKey}`);
    params[sinceKey] = sinceIso;
  }
  if (untilIso) {
    const untilKey = buildParamName(paramPrefix, "until");
    conditions.push(`timestamp <= @${untilKey}`);
    params[untilKey] = untilIso;
  }
  if (apiKeyWhere) {
    conditions.push(apiKeyWhere);
    Object.assign(params, apiKeyParams);
  }
  const rawBillingWhere = buildRawBillingFilterWhere(billingFilter ?? "all", "usage_history");
  if (rawBillingWhere) conditions.push(rawBillingWhere);
  return conditions;
}

function buildAggConditions(
  opts: BuildUnifiedSourceOptions,
  sinceDate: string | null,
  paramPrefix: string,
  params: AnalyticsParams
): string[] {
  const { sinceIso, untilIso, rawCutoffDate, billingFilter } = opts;
  const conditions: string[] = [];
  if (sinceIso) {
    const sinceDateKey = buildParamName(paramPrefix, "sinceDate");
    conditions.push(`date >= @${sinceDateKey}`);
    params[sinceDateKey] = sinceDate!;
  }
  if (untilIso) {
    const untilDateKey = buildParamName(paramPrefix, "untilDate");
    conditions.push(`date <= @${untilDateKey}`);
    params[untilDateKey] = untilIso.split("T")[0];
  }
  const rawCutoffDateKey = buildParamName(paramPrefix, "rawCutoffDate");
  conditions.push(`date < @${rawCutoffDateKey}`);
  params[rawCutoffDateKey] = rawCutoffDate;
  const aggBillingWhere = buildAggregatedBillingFilterWhere(billingFilter ?? "all");
  if (aggBillingWhere) conditions.push(aggBillingWhere);
  return conditions;
}

function buildSourceClauses(
  opts: BuildUnifiedSourceOptions,
  paramPrefix = ""
): BuildSourceClausesResult {
  const sinceDate = opts.sinceIso?.split("T")[0] ?? null;
  const needsAggregated = (!sinceDate || sinceDate < opts.rawCutoffDate) && !opts.apiKeyWhere;
  const params: AnalyticsParams = {};
  const rawConditions = buildRawConditions(opts, needsAggregated, paramPrefix, params);
  const aggConditions = needsAggregated
    ? buildAggConditions(opts, sinceDate, paramPrefix, params)
    : [];

  return {
    needsAggregated,
    rawWhere: rawConditions.length > 0 ? `WHERE ${rawConditions.join(" AND ")}` : "",
    aggWhere: aggConditions.length > 0 ? `WHERE ${aggConditions.join(" AND ")}` : "",
    params,
  };
}

function buildUnifiedRawLeg(rawWhere: string): string {
  return `SELECT
          timestamp,
          provider,
          model,
          tokens_input,
          tokens_output,
          tokens_cache_read,
          tokens_cache_read as cached_input_tokens,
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
        ${rawWhere}`;
}

function buildUnifiedAggLeg(aggWhere: string): string {
  return `SELECT
          date || 'T12:00:00.000Z' as timestamp,
          provider,
          model,
          total_input_tokens as tokens_input,
          total_output_tokens as tokens_output,
          0 as tokens_cache_read,
          total_cache_read_tokens as cached_input_tokens,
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
        ${aggWhere}`;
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
  const { needsAggregated, rawWhere, aggWhere, params } = buildSourceClauses(opts);
  const unifiedSource = needsAggregated
    ? `(
        ${buildUnifiedRawLeg(rawWhere)}
        UNION ALL
        ${buildUnifiedAggLeg(aggWhere)}
       )`
    : `(${buildUnifiedRawLeg(rawWhere)})`;

  return { unifiedSource, unifiedParams: params };
}

/**
 * Builds the UNION subquery for preset cost calculations (narrower column set
 * than the main analytics query — no connection_id / api_key columns needed).
 */
export function buildPresetUnifiedSource(opts: BuildUnifiedSourceOptions): UnifiedSourceResult {
  const { needsAggregated, rawWhere, aggWhere, params } = buildSourceClauses(
    { ...opts, untilIso: null },
    "preset"
  );

  const unifiedSource = needsAggregated
    ? `(
        SELECT timestamp, provider, model, service_tier,
          tokens_input, tokens_output,
          tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          ${RAW_COST_COLUMNS},
          0 as is_aggregated
        FROM usage_history
        ${rawWhere}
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
        ${aggWhere}
      )`
    : `(SELECT timestamp, provider, model, service_tier,
          tokens_input, tokens_output,
          tokens_cache_read, tokens_cache_creation, tokens_reasoning,
          ${RAW_COST_COLUMNS},
          0 as is_aggregated
        FROM usage_history
        ${rawWhere}
      )`;

  return { unifiedSource, unifiedParams: params };
}
