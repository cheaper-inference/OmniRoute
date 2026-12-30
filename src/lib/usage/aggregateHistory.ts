import {
  RAW_CACHE_READ_SQL,
  archivedCacheUnknownSql,
  cacheReadSubtotalSql,
  cacheReadUnknownCountSql,
  validCacheReadSql,
} from "../db/cacheReadSql";
import { ESTIMATED_USAGE_SQL, UNKNOWN_USAGE_SQL } from "../db/usageEvidenceAggregates";
/**
 * Aggregation utility functions for usage data summarization.
 * Rolls up usage_history (and quota_snapshots) into daily summary tables.
 *
 * @module lib/usage/aggregateHistory
 */

import { getDbInstance } from "../db/core";
import { getUserDatabaseSettings } from "../db/databaseSettings";
import {
  getEffectiveUsageHistoryRetentionDays,
  resolveAnalyticsRawCutoffDate,
} from "./usageHistoryRetention";
import { calculateCost } from "./costCalculator";
import {
  advanceUsageCountedThrough,
  assertUsagePurgeMarkUnchanged,
  getUsagePurgeMark,
} from "./usagePurgedBefore";

interface AggregationResult {
  processed: number;
  inserted: number;
  errors: number;
}

/**
 * Roll up quota_snapshots into daily_usage_summary table.
 * Aggregates by provider, model, and date.
 *
 * @param fromDate - Start date (YYYY-MM-DD format)
 * @param toDate - End date (YYYY-MM-DD format)
 * @returns Aggregation result with counts
 */
export async function rollupDailyUsage(
  fromDate: string,
  toDate: string
): Promise<AggregationResult> {
  const db = getDbInstance();

  const result: AggregationResult = {
    processed: 0,
    inserted: 0,
    errors: 0,
  };

  try {
    // Aggregate quota_snapshots by provider, model, and date
    const aggregateQuery = `
      INSERT INTO daily_usage_summary (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cost)
      SELECT 
        provider,
        COALESCE(json_extract(raw_data, '$.model'), 'unknown') as model,
        DATE(created_at) as date,
        COUNT(*) as total_requests,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.input_tokens') AS INTEGER)), 0) as total_input_tokens,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.output_tokens') AS INTEGER)), 0) as total_output_tokens,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.cost') AS REAL)), 0.0) as total_cost
      FROM quota_snapshots
      WHERE DATE(created_at) >= ? AND DATE(created_at) <= ?
      GROUP BY provider, model, DATE(created_at)
      ON CONFLICT(provider, model, date) DO UPDATE SET
        total_requests = excluded.total_requests,
        total_input_tokens = excluded.total_input_tokens,
        total_output_tokens = excluded.total_output_tokens,
        total_cache_read_tokens = NULL,
        estimated_requests = NULL,
        unknown_evidence_requests = NULL,
        cached_input_unknown_requests = NULL,
        total_cost = excluded.total_cost
    `;

    const stmt = db.prepare(aggregateQuery);
    const runResult = stmt.run(fromDate, toDate);

    result.processed = runResult.changes;
    result.inserted = runResult.changes;

    console.log(`[Aggregation] Daily rollup: ${result.inserted} rows for ${fromDate} to ${toDate}`);
  } catch (err: any) {
    console.error("[Aggregation] Daily rollup error:", err);
    result.errors++;
  }

  return result;
}

/**
 * Roll up quota_snapshots into hourly_usage_summary table.
 * Aggregates by provider, model, and hour.
 *
 * @param fromDate - Start datetime (YYYY-MM-DD HH:MM:SS format)
 * @param toDate - End datetime (YYYY-MM-DD HH:MM:SS format)
 * @returns Aggregation result with counts
 */
export async function rollupHourlyQuota(
  fromDate: string,
  toDate: string
): Promise<AggregationResult> {
  const db = getDbInstance();

  const result: AggregationResult = {
    processed: 0,
    inserted: 0,
    errors: 0,
  };

  try {
    // Aggregate quota_snapshots by provider, model, and hour
    const aggregateQuery = `
      INSERT INTO hourly_usage_summary (provider, model, date_hour, total_requests, total_input_tokens, total_output_tokens, total_cost)
      SELECT 
        provider,
        COALESCE(json_extract(raw_data, '$.model'), 'unknown') as model,
        datetime(strftime('%Y-%m-%d %H:00:00', created_at)) as date_hour,
        COUNT(*) as total_requests,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.input_tokens') AS INTEGER)), 0) as total_input_tokens,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.output_tokens') AS INTEGER)), 0) as total_output_tokens,
        COALESCE(SUM(CAST(json_extract(raw_data, '$.cost') AS REAL)), 0.0) as total_cost
      FROM quota_snapshots
      WHERE created_at >= ? AND created_at <= ?
      GROUP BY provider, model, datetime(strftime('%Y-%m-%d %H:00:00', created_at))
      ON CONFLICT(provider, model, date_hour) DO UPDATE SET
        total_requests = excluded.total_requests,
        total_input_tokens = excluded.total_input_tokens,
        total_output_tokens = excluded.total_output_tokens,
        total_cost = excluded.total_cost
    `;

    const stmt = db.prepare(aggregateQuery);
    const runResult = stmt.run(fromDate, toDate);

    result.processed = runResult.changes;
    result.inserted = runResult.changes;

    console.log(
      `[Aggregation] Hourly rollup: ${result.inserted} rows for ${fromDate} to ${toDate}`
    );
  } catch (err: any) {
    console.error("[Aggregation] Hourly rollup error:", err);
    result.errors++;
  }

  return result;
}

/**
 * SQL predicate: a retained Team shape map honours the count contract of
 * parseBillingShapeCounts (a JSON object of non-negative integer counts that sum to the
 * bucket's request count). Syntactic validity alone is not enough: a negative count could
 * cancel against the next rollup and leave a map that parses as fully priced.
 */
function teamShapeMapHonoursContractSql(column: string, requests: string): string {
  // Nested CASEs keep json_type/json_each away from malformed JSON, which they reject.
  return `CASE WHEN json_valid(${column}) THEN CASE WHEN json_type(${column}) = 'object' THEN
    NOT EXISTS (SELECT 1 FROM json_each(${column}) WHERE type != 'integer' OR value < 0)
    AND (SELECT COALESCE(SUM(value), 0) FROM json_each(${column})) = ${requests}
    ELSE 0 END ELSE 0 END`;
}

/** Token-shape groups priced at once; a day with more groups is priced chunk by chunk. */
const PRICING_CHUNK_SIZE = 500;

/** One token-shape group of usage_history, as the rollup reads it. */
interface UsageGroupRow {
  provider: string;
  model: string;
  date: string;
  serviceTier: string;
  totalRequests: number;
  requestInputTokens: number;
  requestOutputTokens: number;
  requestCacheReadTokens: number;
  requestCacheCreationTokens: number;
  requestReasoningTokens: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number | null;
  estimatedRequests: number;
  unknownEvidenceRequests: number;
  cachedInputUnknownRequests: number;
  cacheCreationTokens: number;
  reasoningTokens: number;
  hasStoredCost: number;
  storedCost: number;
}

/** Totals for one provider, model and day: what the summary row holds. */
interface DayTotals {
  provider: string;
  model: string;
  date: string;
  totalRequests: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number | null;
  estimatedRequests: number;
  unknownEvidenceRequests: number;
  cachedInputUnknownRequests: number;
  totalCost: number;
}

/**
 * Total cost of one token-shape group.
 *
 * Price one request of this exact token shape, then multiply by how many
 * identical requests the group holds. Pricing is a pure function of the
 * token shape, so this equals per-request pricing while still collapsing
 * duplicates. Pricing the day's SUMMED tokens instead would be wrong:
 * non-cached input is clamped at zero per request, and summing first lets
 * one cache-heavy request's clamped surplus cancel another request's
 * billable input.
 *
 * A request with a provider-reported cost or catalogue snapshot is
 * archived at that cost; none of its tokens are priced.
 */
async function priceGroup(row: UsageGroupRow): Promise<number> {
  if (row.hasStoredCost) return row.storedCost;
  const perRequest = await calculateCost(
    row.provider,
    row.model,
    {
      input: row.requestInputTokens,
      output: row.requestOutputTokens,
      cacheRead: row.requestCacheReadTokens,
      cacheCreation: row.requestCacheCreationTokens,
      reasoning: row.requestReasoningTokens,
    },
    {
      provider: row.provider,
      model: row.model,
      serviceTier: row.serviceTier,
      // The archive stores API-equivalent value. Billed-cost consumers
      // still mask flat-rate providers when they read this value.
      flatRateAsZero: false,
    }
  );
  return perRequest * row.totalRequests;
}

/**
 * Price `rows` in chunks of `size`, at most `size` pricing calls in flight, and yield to
 * the event loop between chunks. Priced rows keep input order. A rejection from `price`
 * rejects the whole call.
 *
 * With `onChunk`, each priced chunk is handed over as soon as it is done and nothing is
 * kept here, so the caller can fold it and let it go. Without it, every priced row is
 * returned.
 */
export async function priceInChunks<T>(
  rows: readonly T[],
  price: (row: T) => Promise<number>,
  size: number,
  onChunk?: (chunk: Array<T & { totalCost: number }>) => void
): Promise<Array<T & { totalCost: number }>> {
  const collected: Array<T & { totalCost: number }> = [];
  const sink =
    onChunk ?? ((chunk: Array<T & { totalCost: number }>) => void collected.push(...chunk));
  for (let start = 0; start < rows.length; start += size) {
    if (start > 0) await new Promise<void>((resolve) => setImmediate(resolve));
    const chunk = await Promise.all(
      rows.slice(start, start + size).map(async (row) => ({ ...row, totalCost: await price(row) }))
    );
    sink(chunk);
  }
  return collected;
}

let usageGroupSnapshotSequence = 0;

/** Keep the synchronous group SELECT's snapshot without bringing it all into the JS heap. */
async function priceGroupedUsage(
  db: ReturnType<typeof getDbInstance>,
  query: string,
  params: readonly [string, string, string, number, number],
  onChunk: (chunk: Array<UsageGroupRow & { totalCost: number }>) => void
): Promise<number> {
  // The sql.js adapter persists the main database on run/exec, including TEMP
  // statements. Do not add database exports to the WASM fallback.
  if (db.driver === "sql.js") {
    const rows = db.prepare<UsageGroupRow>(query).all(...params);
    await priceInChunks(rows, priceGroup, PRICING_CHUNK_SIZE, onChunk);
    return rows.length;
  }

  // A connection-local name also separates overlapping rollups on that connection.
  // CTAS materializes the same groups once, before any pricing yields to writers.
  const snapshot = `temp.usage_rollup_groups_${++usageGroupSnapshotSequence}`;
  try {
    db.prepare(`CREATE TEMP TABLE ${snapshot} AS ${query}`).run(...params);
    const page = db.prepare<UsageGroupRow & { pageId: number }>(
      `SELECT rowid AS pageId, * FROM ${snapshot} WHERE rowid > ? ORDER BY rowid LIMIT ?`
    );
    let after = 0;
    let processed = 0;
    while (true) {
      const rows = page.all(after, PRICING_CHUNK_SIZE);
      await priceInChunks(rows, priceGroup, PRICING_CHUNK_SIZE, onChunk);
      processed += rows.length;
      if (rows.length < PRICING_CHUNK_SIZE) return processed;
      after = rows[rows.length - 1].pageId;
      await new Promise<void>((resolve) => setImmediate(resolve));
    }
  } finally {
    db.exec(`DROP TABLE IF EXISTS ${snapshot}`);
  }
}

/** Add one priced group to its provider, model and day total. Additive, in row order. */
function foldIntoDay(byDay: Map<string, DayTotals>, row: UsageGroupRow & { totalCost: number }) {
  const key = `${row.provider}\u0000${row.model}\u0000${row.date}`;
  const existing = byDay.get(key);
  if (!existing) {
    byDay.set(key, {
      provider: row.provider,
      model: row.model,
      date: row.date,
      totalRequests: row.totalRequests,
      inputTokens: row.inputTokens,
      outputTokens: row.outputTokens,
      cacheReadTokens: row.cacheReadTokens,
      estimatedRequests: row.estimatedRequests,
      unknownEvidenceRequests: row.unknownEvidenceRequests,
      cachedInputUnknownRequests: row.cachedInputUnknownRequests,
      totalCost: row.totalCost,
    });
    return;
  }
  existing.totalRequests += row.totalRequests;
  existing.inputTokens += row.inputTokens;
  existing.outputTokens += row.outputTokens;
  if (row.cacheReadTokens !== null) {
    existing.cacheReadTokens = (existing.cacheReadTokens ?? 0) + row.cacheReadTokens;
  }
  existing.estimatedRequests += row.estimatedRequests;
  existing.unknownEvidenceRequests += row.unknownEvidenceRequests;
  existing.cachedInputUnknownRequests += row.cachedInputUnknownRequests;
  existing.totalCost += row.totalCost;
}

/**
 * Roll up usage_history into daily_usage_summary before raw rows are deleted.
 * This is the authoritative rollup — sourced from actual per-request token data,
 * not from quota_snapshots. Should be called before cleanupUsageHistory() deletes rows.
 *
 * Each complete provider/model/day row replaces any prior summary. usage_history
 * is authoritative, so retries after a crash between rollup and delete remain
 * idempotent instead of double-counting the same raw rows. A day the purge already
 * deleted has no complete raw rows left: a late row for it is added to the summary,
 * once (see usagePurgedBefore.ts).
 *
 * @param beforeDate - ISO timestamp/date boundary. Rows strictly before this value are rolled up.
 * @returns Aggregation result with counts
 */
export async function rollupUsageHistoryBeforeDate(beforeDate: string): Promise<AggregationResult> {
  const db = getDbInstance();

  const result: AggregationResult = {
    processed: 0,
    inserted: 0,
    errors: 0,
  };

  try {
    const rollupStartedAt = new Date().toISOString();
    const teamCacheRead = validCacheReadSql("uh.tokens_cache_read");
    const teamShapeTokens = `COALESCE(tokens_input,0), COALESCE(tokens_output,0),
      COALESCE((${RAW_CACHE_READ_SQL}),0), COALESCE(tokens_cache_creation,0), COALESCE(tokens_reasoning,0)`;
    const mergedTeamCacheRead = (column: string) => {
      const previous = validCacheReadSql(`daily_team_usage_summary.${column}`);
      const sum = `COALESCE((${previous}), 0) + excluded.${column}`;
      return `CASE WHEN ${sum} <= ${Number.MAX_SAFE_INTEGER} THEN ${sum} ELSE 0 END`;
    };
    // The shape map preserves unpriced requests independently of the numeric subtotal.
    const teamAggregateQuery = `
      WITH shape_counts AS (
        SELECT billing_team_id AS team_id,
          COALESCE(NULLIF(api_key_id, ''), 'unknown') AS api_key_id,
          MAX(NULLIF(api_key_name, '')) AS api_key_name,
          COALESCE(NULLIF(LOWER(provider), ''), '__unknown_provider__') AS provider,
          COALESCE(NULLIF(LOWER(model), ''), '__unknown_model__') AS model,
          COALESCE(NULLIF(service_tier, ''), 'standard') AS service_tier,
          DATE(timestamp) AS date,
          CASE
            WHEN tokens_cache_read IS NOT NULL AND (${RAW_CACHE_READ_SQL}) IS NULL
              AND COALESCE(provider_cost_usd, calculated_cost_usd) IS NULL THEN 'legacy_invalid'
            WHEN provider_cost_usd IS NULL AND calculated_cost_usd IS NULL
              AND endpoint IS NULL AND billing_unit IS NULL THEN json_array(${teamShapeTokens})
            ELSE json_array(${teamShapeTokens},
              provider_cost_usd, calculated_cost_usd, endpoint, billing_unit)
          END AS shape,
          COUNT(*) AS count_all,
          SUM(CASE WHEN success = 1 THEN 1 ELSE 0 END) AS count_success
        FROM usage_history
        WHERE timestamp < ? AND billing_team_id IS NOT NULL AND billing_team_id != ''
          AND team_rollup_processed_at IS NULL
        GROUP BY billing_team_id, COALESCE(NULLIF(api_key_id, ''), 'unknown'),
          COALESCE(NULLIF(LOWER(provider), ''), '__unknown_provider__'),
          COALESCE(NULLIF(LOWER(model), ''), '__unknown_model__'),
          COALESCE(NULLIF(service_tier, ''), 'standard'), DATE(timestamp), shape
      ), grouped_shapes AS (
        SELECT team_id, api_key_id, api_key_name, provider, model, service_tier, date,
          json_group_object(shape, count_all) AS token_shapes_json,
          json_group_object(shape, count_success) AS successful_token_shapes_json
        FROM shape_counts
        GROUP BY team_id, api_key_id, provider, model, service_tier, date
      )
      INSERT INTO daily_team_usage_summary (
        team_id, api_key_id, api_key_name, provider, model, service_tier, date,
        total_requests, successful_requests, total_input_tokens, total_output_tokens,
        total_cache_read_tokens, total_cache_creation_tokens, total_reasoning_tokens,
        successful_input_tokens, successful_output_tokens, successful_cache_read_tokens,
        successful_cache_creation_tokens, successful_reasoning_tokens,
        token_shapes_json, successful_token_shapes_json
      )
      SELECT
        uh.billing_team_id,
        COALESCE(NULLIF(uh.api_key_id, ''), 'unknown'),
        MAX(NULLIF(uh.api_key_name, '')),
        COALESCE(NULLIF(LOWER(uh.provider), ''), '__unknown_provider__'),
        COALESCE(NULLIF(LOWER(uh.model), ''), '__unknown_model__'),
        COALESCE(NULLIF(uh.service_tier, ''), 'standard'),
        DATE(uh.timestamp),
        COUNT(*),
        COALESCE(SUM(CASE WHEN success = 1 THEN 1 ELSE 0 END), 0),
        COALESCE(SUM(uh.tokens_input), 0),
        COALESCE(SUM(uh.tokens_output), 0),
        COALESCE(${cacheReadSubtotalSql(teamCacheRead)}, 0),
        COALESCE(SUM(uh.tokens_cache_creation), 0),
        COALESCE(SUM(uh.tokens_reasoning), 0),
        COALESCE(SUM(CASE WHEN uh.success = 1 THEN uh.tokens_input ELSE 0 END), 0),
        COALESCE(SUM(CASE WHEN uh.success = 1 THEN uh.tokens_output ELSE 0 END), 0),
        COALESCE(${cacheReadSubtotalSql(`CASE WHEN uh.success = 1 THEN ${teamCacheRead} END`)}, 0),
        COALESCE(SUM(CASE WHEN uh.success = 1 THEN uh.tokens_cache_creation ELSE 0 END), 0),
        COALESCE(SUM(CASE WHEN uh.success = 1 THEN uh.tokens_reasoning ELSE 0 END), 0),
        grouped_shapes.token_shapes_json, grouped_shapes.successful_token_shapes_json
      FROM usage_history AS uh
      JOIN grouped_shapes ON grouped_shapes.team_id = uh.billing_team_id
        AND grouped_shapes.api_key_id = COALESCE(NULLIF(uh.api_key_id, ''), 'unknown')
        AND grouped_shapes.provider = COALESCE(NULLIF(LOWER(uh.provider), ''), '__unknown_provider__')
        AND grouped_shapes.model = COALESCE(NULLIF(LOWER(uh.model), ''), '__unknown_model__')
        AND grouped_shapes.service_tier = COALESCE(NULLIF(uh.service_tier, ''), 'standard')
        AND grouped_shapes.date = DATE(uh.timestamp)
      WHERE uh.timestamp < ?
        AND uh.billing_team_id IS NOT NULL AND uh.billing_team_id != ''
        AND uh.team_rollup_processed_at IS NULL
      GROUP BY uh.billing_team_id, COALESCE(NULLIF(uh.api_key_id, ''), 'unknown'),
        COALESCE(NULLIF(LOWER(uh.provider), ''), '__unknown_provider__'),
        COALESCE(NULLIF(LOWER(uh.model), ''), '__unknown_model__'),
        COALESCE(NULLIF(uh.service_tier, ''), 'standard'), DATE(uh.timestamp)
      ON CONFLICT(team_id, api_key_id, provider, model, service_tier, date) DO UPDATE SET
        api_key_name = COALESCE(excluded.api_key_name, daily_team_usage_summary.api_key_name),
        total_requests = daily_team_usage_summary.total_requests + excluded.total_requests,
        successful_requests = daily_team_usage_summary.successful_requests + excluded.successful_requests,
        total_input_tokens = daily_team_usage_summary.total_input_tokens + excluded.total_input_tokens,
        total_output_tokens = daily_team_usage_summary.total_output_tokens + excluded.total_output_tokens,
        total_cache_read_tokens = ${mergedTeamCacheRead("total_cache_read_tokens")},
        total_cache_creation_tokens = daily_team_usage_summary.total_cache_creation_tokens + excluded.total_cache_creation_tokens,
        total_reasoning_tokens = daily_team_usage_summary.total_reasoning_tokens + excluded.total_reasoning_tokens,
        successful_input_tokens = daily_team_usage_summary.successful_input_tokens + excluded.successful_input_tokens,
        successful_output_tokens = daily_team_usage_summary.successful_output_tokens + excluded.successful_output_tokens,
        successful_cache_read_tokens = ${mergedTeamCacheRead("successful_cache_read_tokens")},
        successful_cache_creation_tokens = daily_team_usage_summary.successful_cache_creation_tokens + excluded.successful_cache_creation_tokens,
        successful_reasoning_tokens = daily_team_usage_summary.successful_reasoning_tokens + excluded.successful_reasoning_tokens,
        token_shapes_json = (
          SELECT json_group_object(shape, total) FROM (
            SELECT key AS shape, SUM(value) AS total FROM (
              SELECT key, value FROM json_each(CASE
                WHEN ${teamShapeMapHonoursContractSql("daily_team_usage_summary.token_shapes_json", "daily_team_usage_summary.total_requests")} THEN daily_team_usage_summary.token_shapes_json
                ELSE json_object(CASE WHEN daily_team_usage_summary.token_shapes_json IS NULL
                  THEN 'legacy_unpriced' ELSE 'legacy_invalid' END, daily_team_usage_summary.total_requests) END)
              UNION ALL SELECT key, value FROM json_each(excluded.token_shapes_json)
            ) GROUP BY key
          )
        ),
        successful_token_shapes_json = (
          SELECT json_group_object(shape, total) FROM (
            SELECT key AS shape, SUM(value) AS total FROM (
              SELECT key, value FROM json_each(CASE
                WHEN ${teamShapeMapHonoursContractSql("daily_team_usage_summary.successful_token_shapes_json", "daily_team_usage_summary.successful_requests")} THEN daily_team_usage_summary.successful_token_shapes_json
                ELSE json_object(CASE WHEN daily_team_usage_summary.successful_token_shapes_json IS NULL
                  THEN 'legacy_unpriced' ELSE 'legacy_invalid' END, daily_team_usage_summary.successful_requests) END)
              UNION ALL SELECT key, value FROM json_each(excluded.successful_token_shapes_json)
            ) GROUP BY key
          )
        )
    `;
    // Rows of a purged day (below mark.day) that arrived after the mark (id above it) are late:
    // they are counted whatever `beforeDate` is. Read in the same synchronous turn as the SELECT
    // below, so a row that arrives while the pricing awaits has a higher id and waits. The late
    // rows are bounded by maxId too: the mark only moves to maxId, so a row another process
    // commits between the two reads must wait for the next run, not be counted twice.
    const mark = getUsagePurgeMark();
    const { maxId } = db
      .prepare("SELECT COALESCE(MAX(id), 0) AS maxId FROM usage_history")
      .get() as { maxId: number };
    const groupQuery = `SELECT
          COALESCE(NULLIF(LOWER(provider), ''), 'unknown') as provider,
          COALESCE(NULLIF(LOWER(model), ''), 'unknown') as model,
          DATE(timestamp) as date,
          COALESCE(NULLIF(service_tier, ''), 'standard') as serviceTier,
          COUNT(*) as totalRequests,
          COALESCE(tokens_input, 0) as requestInputTokens,
          COALESCE(tokens_output, 0) as requestOutputTokens,
          COALESCE((${RAW_CACHE_READ_SQL}), 0) as requestCacheReadTokens,
          COALESCE(tokens_cache_creation, 0) as requestCacheCreationTokens,
          COALESCE(tokens_reasoning, 0) as requestReasoningTokens,
          COALESCE(SUM(tokens_input), 0) as inputTokens,
          COALESCE(SUM(tokens_output), 0) as outputTokens,
          ${cacheReadSubtotalSql(RAW_CACHE_READ_SQL)} as cacheReadTokens,
          SUM(${ESTIMATED_USAGE_SQL}) as estimatedRequests,
          SUM(${UNKNOWN_USAGE_SQL}) as unknownEvidenceRequests,
          ${cacheReadUnknownCountSql(
            RAW_CACHE_READ_SQL,
            `COUNT(*) - COUNT(${RAW_CACHE_READ_SQL})`,
            "COUNT(*)"
          )} as cachedInputUnknownRequests,
          COALESCE(SUM(tokens_cache_creation), 0) as cacheCreationTokens,
          COALESCE(SUM(tokens_reasoning), 0) as reasoningTokens,
          (COALESCE(provider_cost_usd, calculated_cost_usd) IS NOT NULL) as hasStoredCost,
          COALESCE(SUM(COALESCE(provider_cost_usd, calculated_cost_usd)), 0) as storedCost
        FROM usage_history
        WHERE ((timestamp < ? AND DATE(timestamp) >= ?) OR (DATE(timestamp) < ? AND id > ? AND id <= ?))
        GROUP BY LOWER(provider), LOWER(model), DATE(timestamp), serviceTier,
          requestInputTokens, requestOutputTokens, requestCacheReadTokens,
          requestCacheCreationTokens, requestReasoningTokens, hasStoredCost`;

    const byDay = new Map<string, DayTotals>();
    const processed = await priceGroupedUsage(
      db,
      groupQuery,
      [beforeDate, mark.day, mark.day, mark.id, maxId],
      (chunk) => {
        for (const row of chunk) foldIntoDay(byDay, row);
      }
    );
    const archivedRows = Array.from(byDay.values());

    const upsert = db.prepare(
      `INSERT INTO daily_usage_summary
        (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cache_read_tokens, total_cost, estimated_requests, unknown_evidence_requests, cached_input_unknown_requests)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(provider, model, date) DO UPDATE SET
        total_requests = excluded.total_requests,
        total_input_tokens = excluded.total_input_tokens,
        total_output_tokens = excluded.total_output_tokens,
        total_cache_read_tokens = excluded.total_cache_read_tokens,
        estimated_requests = excluded.estimated_requests,
        unknown_evidence_requests = excluded.unknown_evidence_requests,
        cached_input_unknown_requests = excluded.cached_input_unknown_requests,
        total_cost = excluded.total_cost`
    );
    // A late row is added to the purged day's summary. An unknown (NULL) total
    // stays unknown: adding to it would publish a partial count.
    const priorCacheRead = validCacheReadSql("daily_usage_summary.total_cache_read_tokens");
    const lateCacheRead = "excluded.total_cache_read_tokens";
    const combinedCacheRead = `COALESCE((${priorCacheRead}), 0) + COALESCE(${lateCacheRead}, 0)`;
    const addLate = db.prepare(
      `INSERT INTO daily_usage_summary
        (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cache_read_tokens, total_cost, estimated_requests, unknown_evidence_requests, cached_input_unknown_requests)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(provider, model, date) DO UPDATE SET
        total_requests = daily_usage_summary.total_requests + excluded.total_requests,
        total_input_tokens = daily_usage_summary.total_input_tokens + excluded.total_input_tokens,
        total_output_tokens = daily_usage_summary.total_output_tokens + excluded.total_output_tokens,
        total_cache_read_tokens = CASE
          WHEN (${priorCacheRead}) IS NULL AND ${lateCacheRead} IS NULL THEN NULL
          WHEN ${combinedCacheRead} <= ${Number.MAX_SAFE_INTEGER} THEN ${combinedCacheRead}
        END,
        estimated_requests = daily_usage_summary.estimated_requests + excluded.estimated_requests,
        unknown_evidence_requests = daily_usage_summary.unknown_evidence_requests + excluded.unknown_evidence_requests,
        cached_input_unknown_requests = CASE
          WHEN ${combinedCacheRead} > ${Number.MAX_SAFE_INTEGER}
            THEN COALESCE(daily_usage_summary.total_requests, 0) + excluded.total_requests
          ELSE (${archivedCacheUnknownSql("daily_usage_summary")}) + excluded.cached_input_unknown_requests
        END,
        total_cost = daily_usage_summary.total_cost + excluded.total_cost`
    );
    const insertRows = db.transaction((items: typeof archivedRows) => {
      let addedLate = false;
      const changes = items.reduce((total, row) => {
        const late = row.date < mark.day;
        addedLate ||= late;
        return (
          total +
          (late ? addLate : upsert).run(
            row.provider,
            row.model,
            row.date,
            row.totalRequests,
            row.inputTokens,
            row.outputTokens,
            Number.isSafeInteger(row.cacheReadTokens) ? row.cacheReadTokens : null,
            row.totalCost,
            row.estimatedRequests,
            row.unknownEvidenceRequests,
            row.cacheReadTokens !== null && !Number.isSafeInteger(row.cacheReadTokens)
              ? row.totalRequests
              : row.cachedInputUnknownRequests
          ).changes
        );
      }, 0);
      // Every summary write checks the mark it classified the days with. A purge or a late-row
      // add since then may have changed a day this transaction would replace, so roll back.
      if (addedLate) advanceUsageCountedThrough(mark, maxId);
      else assertUsagePurgeMarkUnchanged(mark);
      // The Team upsert and raw-row processed marker are one transaction. If
      // either fails, neither becomes visible and a retry cannot double count.
      db.prepare(teamAggregateQuery).run(beforeDate, beforeDate);
      db.prepare(
        `UPDATE usage_history
         SET team_rollup_processed_at = ?
         WHERE timestamp < ?
           AND billing_team_id IS NOT NULL AND billing_team_id != ''
           AND team_rollup_processed_at IS NULL`
      ).run(rollupStartedAt, beforeDate);
      return changes;
    });

    result.processed = processed;
    result.inserted = insertRows(archivedRows);

    console.log(
      `[Aggregation] usage_history rollup: ${result.inserted} rows for dates before ${beforeDate}`
    );
  } catch (err: any) {
    console.error("[Aggregation] usage_history rollup error:", err);
    result.errors++;
  }

  return result;
}

/**
 * Get the cutoff date for raw data based on retention settings.
 * Data older than this should be aggregated and cleaned up.
 *
 * @returns ISO date string (YYYY-MM-DD)
 */
export async function getRawDataCutoffDate(): Promise<string> {
  // The raw-data cutoff MUST match the actual rollup/delete boundary used by
  // cleanupUsageHistory (src/lib/db/cleanup.ts), which is driven by
  // retention.usageHistory — NOT aggregation.rawDataRetentionDays.
  // Using rawDataRetentionDays (default 7 per migration 046) creates a gap:
  // analytics floors raw data at day-7 while cleanup doesn't roll up until
  // day-30, so the window [day-30, day-7) is excluded from BOTH UNION legs.
  const rawDataRetentionDays = getEffectiveUsageHistoryRetentionDays(
    getUserDatabaseSettings().retention.usageHistory
  );

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - rawDataRetentionDays);

  return resolveAnalyticsRawCutoffDate(cutoffDate.toISOString().split("T")[0]);
}

/**
 * Check if aggregation is enabled in settings.
 */
export async function isAggregationEnabled(): Promise<boolean> {
  return getUserDatabaseSettings().aggregation.enabled;
}
