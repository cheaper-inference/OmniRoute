/**
 * Allowlisted read-only SQL statements for prompt-cache statistics over `usage_history`.
 *
 * Leaf module (no imports) so `readQueryWorker.ts` can load it natively in `worker_threads`
 * without pulling the DB singleton into the worker.
 */

export const CACHE_TOTALS_SQL = `
      SELECT
        COUNT(*) as totalRequests,
        SUM(tokens_input) as totalInputTokens,
        SUM(tokens_cache_read) as totalCachedTokens,
        SUM(tokens_cache_creation) as totalCacheCreationTokens,
        MAX(CASE WHEN usage_provenance = 'estimated' THEN 1 ELSE 0 END) as estimated,
        COUNT(tokens_cache_read) = COUNT(*) as totalCachedTokensComplete,
        COUNT(tokens_cache_creation) = COUNT(*) as totalCacheCreationTokensComplete,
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
        COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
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
        COUNT(tokens_cache_creation) = COUNT(*) as cacheCreationTokensComplete
        FROM usage_history
        WHERE timestamp >= datetime('now', ${windowParam})
        GROUP BY hour
        ORDER BY hour ASC
      `;
}
