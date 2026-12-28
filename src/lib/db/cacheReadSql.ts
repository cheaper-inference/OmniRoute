const MAX_CACHE_READ = Number.MAX_SAFE_INTEGER;

/** Validate persisted evidence before SQLite can hand an unsafe INTEGER to JavaScript. */
export function validCacheReadSql(column: string): string {
  return `CASE WHEN typeof(${column}) = 'integer' AND ${column} BETWEEN 0 AND ${MAX_CACHE_READ} THEN ${column} END`;
}

export const RAW_CACHE_READ_SQL = validCacheReadSql("tokens_cache_read");
export const ARCHIVED_CACHE_READ_SQL = validCacheReadSql("total_cache_read_tokens");

export function archivedCacheUnknownSql(table?: string): string {
  const prefix = table ? `${table}.` : "";
  return `CASE WHEN (${validCacheReadSql(`${prefix}total_cache_read_tokens`)}) IS NULL
    THEN COALESCE(${prefix}total_requests, 0)
    ELSE COALESCE(${prefix}cached_input_unknown_requests, ${prefix}total_requests, 0) END`;
}

/** Sum validated values without an integer overflow and keep an unmeasured sum null. */
export function cacheReadSubtotalSql(cacheRead: string): string {
  const sum = `SUM(CAST((${cacheRead}) AS REAL))`;
  return `CASE WHEN ${sum} <= ${MAX_CACHE_READ} THEN ${sum} END`;
}

export function cacheReadUnknownCountSql(
  cacheRead: string,
  unknownCount: string,
  requestCount: string
): string {
  return `CASE WHEN TOTAL(${cacheRead}) > ${MAX_CACHE_READ} THEN ${requestCount} ELSE ${unknownCount} END`;
}
