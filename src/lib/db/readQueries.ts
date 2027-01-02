/**
 * Allowlisted read-only statements for readQueryWorker.ts (and the main-thread fallback).
 * Loaded natively in worker_threads without tsx: import only leaf modules with explicit .ts.
 */
import { NOAUTH_PROVIDERS } from "../../shared/constants/providers/noauth.ts";
import { logicalCallSql } from "./logicalCallSql.ts";
import { MULTI_TURN_CONVERSATION_COUNT_SQL } from "./multiTurnConversationSql.ts";

// Ids and aliases of the no-auth providers. They are catalogue constants, but filtered to
// a safe charset anyway since they are inlined into the SQL text below.
const NOAUTH_PROVIDER_KEYS = Object.values(NOAUTH_PROVIDERS)
  .flatMap((provider: { id: string; alias?: string }) => [provider.id, provider.alias])
  .filter((key): key is string => typeof key === "string" && /^[a-z0-9._-]+$/i.test(key));

/**
 * `call_logs c` rows whose provider still exists: it has a `provider_connections` row
 * (#10714 — a deleted provider must not resurface from retained logs), or it is a
 * no-auth provider, which works without one and logs with connection_id "noauth".
 */
export const LIVE_PROVIDER_FILTER_SQL = `(
        EXISTS (SELECT 1 FROM provider_connections pc WHERE pc.provider = c.provider)
        OR c.provider IN (${NOAUTH_PROVIDER_KEYS.map((key) => `'${key}'`).join(", ") || "NULL"})
      )`;

// A key with an enforceable USD limit; see usageModelGroups.ts.
const LIMITED_KEY_SQL = `k.usage_limit_enabled = 1
  AND (
    COALESCE(k.daily_usage_limit_usd, 0) > 0
    OR COALESCE(k.weekly_usage_limit_usd, 0) > 0
    OR COALESCE(k.five_hour_usage_limit_usd, 0) > 0
  )`;

export const READ_QUERIES = {
  multiTurnConversationCount: MULTI_TURN_CONVERSATION_COUNT_SQL,
  // One row per raw provider (one per topology node, index-backed subqueries); family totals
  // are folded in JS by `foldMetricRowsByFamily` (#15005).
  providerMetrics: `SELECT
      c.provider,
      COUNT(*) as totalRequests,
      SUM(CASE WHEN status >= 200 AND status < 400 THEN 1 ELSE 0 END) as totalSuccesses,
      ROUND(AVG(duration)) as avgLatencyMs,
      COUNT(duration) as latencySamples,
      MAX(timestamp) as lastRequestAt,
      MAX(
        CASE
          WHEN (status IS NOT NULL AND (status < 200 OR status >= 400))
            OR error_summary IS NOT NULL
          THEN timestamp
          ELSE NULL
        END
      ) as lastErrorAt,
      (
        SELECT c2.status
        FROM call_logs c2
        WHERE ${logicalCallSql("c2")} AND c2.provider = c.provider
        ORDER BY c2.timestamp DESC, c2.id DESC
        LIMIT 1
      ) as lastStatus,
      (
        SELECT c3.status
        FROM call_logs c3
        WHERE ${logicalCallSql("c3")} AND c3.provider = c.provider
          AND (
            (c3.status IS NOT NULL AND (c3.status < 200 OR c3.status >= 400))
            OR c3.error_summary IS NOT NULL
          )
        ORDER BY c3.timestamp DESC, c3.id DESC
        LIMIT 1
      ) as lastErrorStatus
    FROM call_logs c
    WHERE ${logicalCallSql("c")} AND c.provider IS NOT NULL AND c.provider != '-'
      AND ${LIVE_PROVIDER_FILTER_SQL}
    GROUP BY c.provider`,
  usageModelGroups: `SELECT
    LOWER(u.provider) as provider,
    LOWER(u.model) as model,
    COUNT(*) as requests,
    SUM(CASE WHEN u.billing_unit IS NOT NULL THEN 1 ELSE 0 END) as unpricedUnitRequests,
    COUNT(DISTINCT u.api_key_id) as apiKeys,
    COUNT(DISTINCT CASE WHEN ${LIMITED_KEY_SQL} THEN u.api_key_id END) as limitedApiKeys,
    MAX(u.timestamp) as lastSeenAt
  FROM usage_history u
  LEFT JOIN api_keys k ON k.id = u.api_key_id
  WHERE u.timestamp >= @sinceIso
    AND u.success = 1
    AND COALESCE(u.provider_cost_usd, u.calculated_cost_usd) IS NULL
  GROUP BY LOWER(u.provider), LOWER(u.model)`,
  limitedApiKeysUsingModels: `SELECT COUNT(DISTINCT u.api_key_id) as affected
  FROM usage_history u
  JOIN api_keys k ON k.id = u.api_key_id
  WHERE u.timestamp >= @sinceIso
    AND u.success = 1
    AND COALESCE(u.provider_cost_usd, u.calculated_cost_usd) IS NULL
    AND ${LIMITED_KEY_SQL}
    AND (LOWER(u.provider) || '/' || LOWER(u.model)) IN (SELECT value FROM json_each(@labels))`,
  cacheTotals: `SELECT
    COUNT(*) as totalRequests,
    SUM(tokens_input) as totalInputTokens,
    SUM(tokens_cache_read) as totalCachedTokens,
    SUM(tokens_cache_creation) as totalCacheCreationTokens,
    MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
    COUNT(tokens_cache_read) = COUNT(*) as totalCachedTokensComplete,
    COUNT(tokens_cache_creation) = COUNT(*) as totalCacheCreationTokensComplete,
    SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests
  FROM usage_history`,
  cacheByProvider: `SELECT
    provider,
    COUNT(*) as totalRequests,
    SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests,
    SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN tokens_input ELSE 0 END) as inputTokens,
    SUM(tokens_cache_read) as cachedTokens,
    SUM(tokens_cache_creation) as cacheCreationTokens,
    MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
    COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
    COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
  FROM usage_history
  WHERE provider IS NOT NULL
  GROUP BY provider`,
  cacheByStrategy: `SELECT
    COALESCE(combo_strategy, 'direct') as strategy,
    COUNT(*) as requests,
    SUM(tokens_input) as inputTokens,
    SUM(tokens_cache_read) as cachedTokens,
    SUM(tokens_cache_creation) as cacheCreationTokens,
    MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
    COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
    COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
  FROM usage_history
  GROUP BY COALESCE(combo_strategy, 'direct')`,
  cacheTrend: `SELECT
    strftime('%Y-%m-%dT%H:00:00Z', timestamp) as hour,
    COUNT(*) as requests,
    SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests,
    SUM(tokens_input) as inputTokens,
    SUM(tokens_cache_read) as cachedTokens,
    SUM(tokens_cache_creation) as cacheCreationTokens,
    MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
    COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
    COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
  FROM usage_history
  WHERE timestamp >= datetime('now', @windowModifier)
  GROUP BY hour
  ORDER BY hour ASC`,
} as const;

export type ReadQueryName = keyof typeof READ_QUERIES;
export type ReadQueryParams = Record<string, string | number | null>;

/** Runs an allowlisted query on `db`; any other name throws. */
export function executeReadQuery(
  db: { prepare(sql: string): { all(...params: unknown[]): unknown[] } },
  name: ReadQueryName,
  params?: ReadQueryParams
): unknown[] {
  if (!Object.hasOwn(READ_QUERIES, name)) throw new Error("Unknown read query");
  const statement = db.prepare(READ_QUERIES[name]);
  return params ? statement.all(params) : statement.all();
}
