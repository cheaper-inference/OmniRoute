/**
 * Allowlisted read-only SQL statements for prompt-cache statistics over `usage_history`.
 *
 * Leaf module (no imports) so `readQueryWorker.ts` can load it natively in `worker_threads`
 * without pulling the DB singleton into the worker.
 */

// A row says whether it used the cache only when it reported both counters. Some providers report
// reads and never writes: counting just their hits as known would show a cache rate of 100%.
const CACHE_ACTIVITY_KNOWN_COLUMNS = `
        COUNT(CASE WHEN tokens_cache_read IS NOT NULL AND tokens_cache_creation IS NOT NULL
          THEN 1 END) as cacheActivityKnownRequests,
        COUNT(CASE WHEN tokens_cache_read IS NOT NULL AND tokens_cache_creation IS NOT NULL
          AND (tokens_cache_read > 0 OR tokens_cache_creation > 0)
          THEN 1 END) as cacheActivityKnownCachedRequests`;

export const CACHE_TOTALS_SQL = `
      SELECT
        COUNT(*) as totalRequests,
        SUM(tokens_input) as totalInputTokens,
        SUM(tokens_cache_read) as totalCachedTokens,
        SUM(tokens_cache_creation) as totalCacheCreationTokens,
        MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
        COUNT(tokens_cache_read) = COUNT(*) as totalCachedTokensComplete,
        COUNT(tokens_cache_creation) = COUNT(*) as totalCacheCreationTokensComplete,
        COUNT(tokens_cache_read) as cacheReadKnownRequests,
        SUM(CASE WHEN tokens_cache_read IS NOT NULL THEN tokens_input END) as cacheReadKnownInputTokens,
        ${CACHE_ACTIVITY_KNOWN_COLUMNS},
        SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests
      FROM usage_history
    `;

export const CACHE_ALL_REQUESTS_SQL = `
      SELECT COUNT(*) as totalRequests
      FROM usage_history
    `;

export const CACHE_BY_PROVIDER_SQL = `
      SELECT
        provider,
        COUNT(*) as totalRequests,
        SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests,
        SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN tokens_input ELSE 0 END) as inputTokens,
        SUM(tokens_cache_read) as cachedTokens,
        SUM(tokens_cache_creation) as cacheCreationTokens,
        MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
        COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
        COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete,
        COUNT(tokens_cache_read) as cacheReadKnownRequests,
        SUM(CASE WHEN tokens_cache_read IS NOT NULL
          AND (tokens_cache_read > 0 OR tokens_cache_creation > 0)
          THEN tokens_input END) as cacheReadKnownInputTokens,
        ${CACHE_ACTIVITY_KNOWN_COLUMNS}
      FROM usage_history
      WHERE provider IS NOT NULL
      GROUP BY provider
    `;

export const CACHE_BY_STRATEGY_SQL = `
      SELECT
        COALESCE(combo_strategy, 'direct') as strategy,
        COUNT(*) as requests,
        SUM(tokens_input) as inputTokens,
        SUM(tokens_cache_read) as cachedTokens,
        SUM(tokens_cache_creation) as cacheCreationTokens,
        MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
        COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
        COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
      FROM usage_history
      GROUP BY COALESCE(combo_strategy, 'direct')
    `;

export function cacheTrendSql(windowParam = "@windowOffset"): string {
  return `
        SELECT
          strftime('%Y-%m-%dT%H:00:00Z', timestamp) as hour,
          COUNT(*) as requests,
          SUM(CASE WHEN tokens_cache_read > 0 OR tokens_cache_creation > 0 THEN 1 ELSE 0 END) as cachedRequests,
          SUM(tokens_input) as inputTokens,
          SUM(tokens_cache_read) as cachedTokens,
          SUM(tokens_cache_creation) as cacheCreationTokens,
        MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
        COUNT(tokens_cache_read) = COUNT(*) as cachedTokensComplete,
        COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete,
        ${CACHE_ACTIVITY_KNOWN_COLUMNS}
        FROM usage_history
        WHERE timestamp >= datetime('now', ${windowParam})
        GROUP BY hour
        ORDER BY hour ASC
      `;
}
