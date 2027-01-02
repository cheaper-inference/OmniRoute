/**
 * SQLite implementation of the `usage_history` statistics read models.
 *
 * SQL text is unchanged from the original modules: `settings/cacheMetrics.ts`
 * (cache totals and hourly trend), `usageSummary.ts` (monthly token total) and
 * `usage/connectionSpeedStats.ts` (recent speed samples of one connection).
 *
 * The synchronous helpers take the database handle from the caller so the
 * legacy facades keep resolving it exactly where they did before (outside
 * their fallback `try` blocks). The async repository resolves the handle at
 * call time so reset/restore never leaves a captured handle.
 */

import type {
  CacheTrendBucket,
  CacheUsageSnapshot,
  ConnectionSpeedSample,
  UsageStatsReadRepository,
} from "@/domain/persistence/usageStatsReadRepository";
import type { SqliteAdapter } from "../adapters/types";
import {
  type CacheByProviderRow,
  type CacheByStrategyRow,
  type CacheTotalsRow,
  type CacheTrendRow,
  mapCacheByProviderRows,
  mapCacheByStrategyRows,
  mapCacheTotalsRow,
  mapCacheTrendRows,
} from "../cacheMetricsMapping";
import {
  CACHE_ALL_REQUESTS_SQL,
  CACHE_BY_PROVIDER_SQL,
  CACHE_BY_STRATEGY_SQL,
  CACHE_TOTALS_SQL,
  cacheTrendSql,
} from "../cacheMetricsSql";
import { getDbInstance } from "../core";

type ConnectionSpeedDbRow = {
  model: unknown;
  latency_ms: unknown;
  ttft_ms: unknown;
  tokens_output: unknown;
  tokens_reasoning: unknown;
};

function readCacheTotals(db: SqliteAdapter): CacheUsageSnapshot["totals"] {
  // Aggregate totals from usage_history
  const totalsRow = db.prepare(CACHE_TOTALS_SQL).get() as CacheTotalsRow | undefined;

  return mapCacheTotalsRow(totalsRow);
}

function readAllRequests(db: SqliteAdapter): number | null {
  // Get all requests count (including those without cache activity)
  const allRequestsRow = db.prepare(CACHE_ALL_REQUESTS_SQL).get() as
    | { totalRequests: number }
    | undefined;

  return allRequestsRow ? allRequestsRow.totalRequests : null;
}

function readCacheByProvider(db: SqliteAdapter): CacheUsageSnapshot["byProvider"] {
  // Aggregate by provider
  const byProviderRows = db.prepare(CACHE_BY_PROVIDER_SQL).all() as CacheByProviderRow[];

  return mapCacheByProviderRows(byProviderRows);
}

function readCacheByStrategy(db: SqliteAdapter): CacheUsageSnapshot["byStrategy"] {
  // Aggregate by combo strategy (direct requests stored as 'direct')
  const byStrategyRows = db.prepare(CACHE_BY_STRATEGY_SQL).all() as CacheByStrategyRow[];

  return mapCacheByStrategyRows(byStrategyRows);
}

/** Runs the four cache queries in the original order: totals, row count, per provider, per strategy. */
function getCacheUsageSnapshotSync(db: SqliteAdapter): CacheUsageSnapshot {
  const totals = readCacheTotals(db);
  const allRequests = readAllRequests(db);
  const byProvider = readCacheByProvider(db);
  const byStrategy = readCacheByStrategy(db);
  return { totals, allRequests, byProvider, byStrategy };
}

function listCacheTrendSync(db: SqliteAdapter, hours: number): CacheTrendBucket[] {
  const rows = db.prepare(cacheTrendSql("?")).all(`-${hours} hours`) as CacheTrendRow[];

  return mapCacheTrendRows(rows);
}

function sumTokensThisMonthSync(db: SqliteAdapter): number {
  const row = db
    .prepare(
      `SELECT
           COALESCE((
             SELECT SUM(tokens_input + tokens_output)
             FROM usage_history
             WHERE timestamp >= strftime('%Y-%m-01T00:00:00.000Z','now')
               AND timestamp < strftime('%Y-%m-01T00:00:00.000Z','now','+1 month')
           ), 0) +
           COALESCE((
             SELECT SUM(total_input_tokens + total_output_tokens)
             FROM daily_usage_summary
             WHERE date >= strftime('%Y-%m-01', 'now')
           ), 0) AS used`
    )
    .get() as { used: number } | undefined;
  return row?.used ?? 0;
}

function listRecentConnectionSpeedSamplesSync(
  db: SqliteAdapter,
  connectionId: string,
  limit: number
): ConnectionSpeedSample[] {
  const rows = db
    .prepare(
      `SELECT model, latency_ms, ttft_ms, tokens_output, tokens_reasoning
       FROM usage_history
       WHERE connection_id = ? AND success = 1
       ORDER BY timestamp DESC
       LIMIT ?`
    )
    .all(connectionId, limit) as ConnectionSpeedDbRow[];
  return rows.map((row) => ({
    model: row.model,
    latencyMs: row.latency_ms,
    ttftMs: row.ttft_ms,
    tokensOutput: row.tokens_output,
    tokensReasoning: row.tokens_reasoning,
  }));
}

export const sqliteUsageStatsReadRepository: UsageStatsReadRepository = {
  async getCacheUsageSnapshot() {
    return getCacheUsageSnapshotSync(getDbInstance());
  },
  async listCacheTrend(hours) {
    return listCacheTrendSync(getDbInstance(), hours);
  },
  async sumTokensThisMonth() {
    return sumTokensThisMonthSync(getDbInstance());
  },
  async listRecentConnectionSpeedSamples(connectionId, limit) {
    return listRecentConnectionSpeedSamplesSync(getDbInstance(), connectionId, limit);
  },
};

/**
 * SQLite-only synchronous access for the existing facades, which run their
 * queries in the caller's turn (and, for the cache metrics, inside their own
 * fallback `try`). Not part of the portable contract.
 */
export const sqliteUsageStatsReadLegacySync = {
  getCacheUsageSnapshot: getCacheUsageSnapshotSync,
  listCacheTrend: listCacheTrendSync,
  sumTokensThisMonth: sumTokensThisMonthSync,
  listRecentConnectionSpeedSamples: listRecentConnectionSpeedSamplesSync,
};
