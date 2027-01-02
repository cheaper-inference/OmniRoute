/**
 * Shared row-mapping helpers for prompt-cache statistics returned by SQLite
 * (either from the synchronous repository or the off-thread read worker).
 */
import type {
  CacheTrendBucket,
  CacheUsageByProvider,
  CacheUsageByStrategy,
  CacheUsageSnapshot,
} from "@/domain/persistence/usageStatsReadRepository";

export type CacheTotalsRow = {
  estimated: number;
  cachedRequests: number;
  totalCachedTokensComplete: number;
  totalCacheCreationTokensComplete: number;
  totalRequests: number;
  totalInputTokens: number | null;
  totalCachedTokens: number | null;
  totalCacheCreationTokens: number | null;
};

export type CacheByProviderRow = {
  provider: string;
  totalRequests: number;
  cachedRequests: number;
  inputTokens: number | null;
  cachedTokens: number | null;
  estimated: number;
  cacheCreationTokens: number | null;
  cachedTokensComplete: number;
  cacheCreationTokensComplete: number;
};

export type CacheByStrategyRow = {
  strategy: string;
  requests: number;
  inputTokens: number | null;
  cachedTokens: number | null;
  estimated: number;
  cacheCreationTokens: number | null;
  cachedTokensComplete: number;
  cacheCreationTokensComplete: number;
};

export type CacheTrendRow = {
  hour: string;
  requests: number;
  cachedRequests: number;
  inputTokens: number | null;
  cachedTokens: number | null;
  estimated: number;
  cacheCreationTokens: number | null;
  cachedTokensComplete: number;
  cacheCreationTokensComplete: number;
};

export function mapCacheTotalsRow(
  totalsRow: CacheTotalsRow | undefined
): CacheUsageSnapshot["totals"] {
  return totalsRow
    ? {
        totalRequests: totalsRow.totalRequests,
        totalInputTokens: totalsRow.totalInputTokens,
        totalCachedTokens: totalsRow.totalCachedTokens,
        totalCacheCreationTokens: totalsRow.totalCacheCreationTokens,
        cachedRequests: totalsRow.cachedRequests,
        estimated: Boolean(totalsRow.estimated),
        totalCachedTokensComplete: Boolean(totalsRow.totalCachedTokensComplete),
        totalCacheCreationTokensComplete: Boolean(totalsRow.totalCacheCreationTokensComplete),
      }
    : null;
}

export function mapCacheByProviderRows(rows: CacheByProviderRow[]): CacheUsageByProvider[] {
  return rows.map((row) => ({
    provider: row.provider,
    totalRequests: row.totalRequests,
    cachedRequests: row.cachedRequests,
    inputTokens: row.inputTokens,
    cachedTokens: row.cachedTokens,
    cacheCreationTokens: row.cacheCreationTokens,
    estimated: Boolean(row.estimated),
    cachedTokensComplete: Boolean(row.cachedTokensComplete),
    cacheCreationTokensComplete: Boolean(row.cacheCreationTokensComplete),
  }));
}

export function mapCacheByStrategyRows(rows: CacheByStrategyRow[]): CacheUsageByStrategy[] {
  return rows.map((row) => ({
    strategy: row.strategy,
    requests: row.requests,
    inputTokens: row.inputTokens,
    cachedTokens: row.cachedTokens,
    cacheCreationTokens: row.cacheCreationTokens,
    estimated: Boolean(row.estimated),
    cachedTokensComplete: Boolean(row.cachedTokensComplete),
    cacheCreationTokensComplete: Boolean(row.cacheCreationTokensComplete),
  }));
}

export function mapCacheTrendRows(rows: CacheTrendRow[]): CacheTrendBucket[] {
  return rows.map((row) => ({
    hour: row.hour,
    requests: row.requests,
    cachedRequests: row.cachedRequests,
    inputTokens: row.inputTokens,
    cachedTokens: row.cachedTokens,
    cacheCreationTokens: row.cacheCreationTokens,
    estimated: Boolean(row.estimated),
    cachedTokensComplete: Boolean(row.cachedTokensComplete),
    cacheCreationTokensComplete: Boolean(row.cacheCreationTokensComplete),
  }));
}
