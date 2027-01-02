/**
 * db/settings/cacheMetrics.ts — Cache control metrics (computed from usage_history on-the-fly).
 *
 * The synchronous queries live in `repositories/sqliteUsageStatsReadRepository.ts`,
 * and the off-thread dashboard queries live in `readQueries.ts`; this module
 * shapes both for the dashboard (zero fallbacks, the savings estimate, and the
 * empty fallback on failure for the legacy synchronous facades).
 */

import type {
  CacheTrendBucket,
  CacheUsageByProvider,
  CacheUsageByStrategy,
  CacheUsageSnapshot,
} from "@/domain/persistence/usageStatsReadRepository";
import { getDbInstance } from "../core";
import { runReadQuery, runReadQueryBatch } from "../readQueryOffThread";
import { usageStatsRepositories } from "../repositories/usageStatsRepositories";

type CacheTotalsDbRow = {
  estimated: number;
  cachedRequests: number | null;
  totalCachedTokensComplete: number;
  totalCacheCreationTokensComplete: number;
  totalRequests: number;
  totalInputTokens: number | null;
  totalCachedTokens: number | null;
  totalCacheCreationTokens: number | null;
};

type CacheByProviderDbRow = {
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

type CacheByStrategyDbRow = {
  strategy: string;
  requests: number;
  inputTokens: number | null;
  cachedTokens: number | null;
  estimated: number;
  cacheCreationTokens: number | null;
  cachedTokensComplete: number;
  cacheCreationTokensComplete: number;
};

type CacheTrendDbRow = {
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

export interface CacheMetricsProviderEntry {
  requests: number;
  totalRequests: number;
  cachedRequests: number;
  inputTokens: number;
  estimated: boolean;
  cachedTokens: number | null;
  cacheCreationTokens: number | null;
  cachedTokensComplete: boolean;
  cacheCreationTokensComplete: boolean;
}

export interface CacheMetricsStrategyEntry {
  requests: number;
  inputTokens: number;
  estimated: boolean;
  cachedTokens: number | null;
  cacheCreationTokens: number | null;
  cachedTokensComplete: boolean;
  cacheCreationTokensComplete: boolean;
}

export interface CacheMetrics {
  estimated: boolean;
  totalRequests: number;
  requestsWithCacheControl: number;
  totalInputTokens: number;
  totalCachedTokens: number | null;
  totalCacheCreationTokens: number | null;
  totalCachedTokensComplete: boolean;
  totalCacheCreationTokensComplete: boolean;
  savingsComplete: boolean;
  tokensSaved: number | null;
  estimatedCostSaved: number | null;
  byProvider: Record<string, CacheMetricsProviderEntry>;
  byStrategy: Record<string, CacheMetricsStrategyEntry>;
  lastUpdated: string;
}

function shapeCacheMetrics(snapshot: CacheUsageSnapshot): CacheMetrics {
  const { totals, allRequests, byProvider: byProviderRows, byStrategy: byStrategyRows } = snapshot;
  const totalsRow = totals ?? undefined;

  const tokensSaved = totalsRow?.totalCachedTokens ?? null;

  const AVG_INPUT_PRICE_PER_MILLION = 3;
  const CACHE_DISCOUNT = 0.9;
  const estimatedCostSaved =
    tokensSaved === null
      ? null
      : Math.round((tokensSaved / 1_000_000) * AVG_INPUT_PRICE_PER_MILLION * CACHE_DISCOUNT * 100) /
        100;

  // Build byProvider object
  const byProvider: Record<string, CacheMetricsProviderEntry> = {};
  for (const row of byProviderRows) {
    byProvider[row.provider] = {
      requests: row.cachedRequests,
      totalRequests: row.totalRequests,
      cachedRequests: row.cachedRequests,
      inputTokens: row.inputTokens || 0,
      estimated: row.estimated,
      cachedTokens: row.cachedTokens,
      cacheCreationTokens: row.cacheCreationTokens,
      cachedTokensComplete: row.cachedTokensComplete,
      cacheCreationTokensComplete: row.cacheCreationTokensComplete,
    };
  }

  // Build byStrategy object
  const byStrategy: Record<string, CacheMetricsStrategyEntry> = {};
  for (const row of byStrategyRows) {
    byStrategy[row.strategy] = {
      requests: row.requests,
      inputTokens: row.inputTokens || 0,
      estimated: row.estimated,
      cachedTokens: row.cachedTokens,
      cacheCreationTokens: row.cacheCreationTokens,
      cachedTokensComplete: row.cachedTokensComplete,
      cacheCreationTokensComplete: row.cacheCreationTokensComplete,
    };
  }

  return {
    estimated: Boolean(totalsRow?.estimated),
    totalRequests: allRequests || totalsRow?.totalRequests || 0,
    requestsWithCacheControl: totalsRow?.cachedRequests || 0,
    totalInputTokens: totalsRow?.totalInputTokens || 0,
    totalCachedTokens: totalsRow?.totalCachedTokens ?? null,
    totalCacheCreationTokens: totalsRow?.totalCacheCreationTokens ?? null,
    totalCachedTokensComplete: Boolean(totalsRow?.totalCachedTokensComplete),
    totalCacheCreationTokensComplete: Boolean(totalsRow?.totalCacheCreationTokensComplete),
    savingsComplete: Boolean(totalsRow?.totalCachedTokensComplete),
    tokensSaved,
    estimatedCostSaved,
    byProvider,
    byStrategy,
    lastUpdated: new Date().toISOString(),
  };
}

function shapeCacheTrend(rows: CacheTrendBucket[]): CacheTrendPoint[] {
  return rows.map((r) => ({
    estimated: r.estimated,
    timestamp: r.hour,
    requests: r.requests,
    cachedRequests: r.cachedRequests,
    inputTokens: r.inputTokens || 0,
    cachedTokens: r.cachedTokens,
    cacheCreationTokens: r.cacheCreationTokens,
    cachedTokensComplete: r.cachedTokensComplete,
    cacheCreationTokensComplete: r.cacheCreationTokensComplete,
  }));
}

export async function getCacheMetrics(): Promise<CacheMetrics> {
  const db = getDbInstance();

  try {
    return shapeCacheMetrics(usageStatsRepositories.legacySync.getCacheUsageSnapshot(db));
  } catch (error) {
    console.error("Failed to fetch cache metrics from usage_history:", error);
    return {
      estimated: false,
      totalRequests: 0,
      requestsWithCacheControl: 0,
      totalInputTokens: 0,
      totalCachedTokens: null,
      totalCacheCreationTokens: null,
      totalCachedTokensComplete: false,
      totalCacheCreationTokensComplete: false,
      savingsComplete: false,
      tokensSaved: null,
      estimatedCostSaved: null,
      byProvider: {},
      byStrategy: {},
      lastUpdated: new Date().toISOString(),
    };
  }
}

/**
 * Off-thread equivalent of `getCacheMetrics()` for dashboard API routes (#25700).
 * Runs the three aggregate scans sequentially on a single read-only worker
 * connection so the first warms the OS page cache without repeated worker
 * startup or concurrent cold-disk thrashing, and lets query errors propagate
 * so `createSharedRead` never caches empty fallback data.
 */
export async function getCacheMetricsOffThread(): Promise<CacheMetrics> {
  const [totalsRows, byProviderRows, byStrategyRows] = (await runReadQueryBatch([
    { name: "cacheTotals" },
    { name: "cacheByProvider" },
    { name: "cacheByStrategy" },
  ])) as [CacheTotalsDbRow[], CacheByProviderDbRow[], CacheByStrategyDbRow[]];
  const [totalsRow] = totalsRows;

  const totals = totalsRow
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

  const byProvider: CacheUsageByProvider[] = byProviderRows.map((row) => ({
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

  const byStrategy: CacheUsageByStrategy[] = byStrategyRows.map((row) => ({
    strategy: row.strategy,
    requests: row.requests,
    inputTokens: row.inputTokens,
    cachedTokens: row.cachedTokens,
    cacheCreationTokens: row.cacheCreationTokens,
    estimated: Boolean(row.estimated),
    cachedTokensComplete: Boolean(row.cachedTokensComplete),
    cacheCreationTokensComplete: Boolean(row.cacheCreationTokensComplete),
  }));

  return shapeCacheMetrics({
    totals,
    allRequests: totals?.totalRequests ?? null,
    byProvider,
    byStrategy,
  });
}

export async function updateCacheMetrics(_metrics: Record<string, unknown>) {
  // No-op: metrics are now computed from usage_history on-the-fly
  // The usage_history table is the single source of truth
  return getCacheMetrics();
}

export interface CacheTrendPoint {
  estimated: boolean;
  timestamp: string;
  requests: number;
  cachedRequests: number;
  inputTokens: number;
  cachedTokens: number | null;
  cacheCreationTokens: number | null;
  cachedTokensComplete: boolean;
  cacheCreationTokensComplete: boolean;
}

export async function getCacheTrend(hours = 24): Promise<CacheTrendPoint[]> {
  const db = getDbInstance();

  try {
    return shapeCacheTrend(usageStatsRepositories.legacySync.listCacheTrend(db, hours));
  } catch (error) {
    console.error("Failed to fetch cache trend:", error);
    return [];
  }
}

/**
 * Off-thread equivalent of `getCacheTrend()` for dashboard API routes (#25700).
 * Propagates query errors so `createSharedRead` does not cache an empty array.
 */
export async function getCacheTrendOffThread(hours = 24): Promise<CacheTrendPoint[]> {
  const rows = await runReadQuery<CacheTrendDbRow>("cacheTrend", {
    windowModifier: `-${hours} hours`,
  });
  return shapeCacheTrend(
    rows.map((row) => ({
      hour: row.hour,
      requests: row.requests,
      cachedRequests: row.cachedRequests,
      inputTokens: row.inputTokens,
      cachedTokens: row.cachedTokens,
      cacheCreationTokens: row.cacheCreationTokens,
      estimated: Boolean(row.estimated),
      cachedTokensComplete: Boolean(row.cachedTokensComplete),
      cacheCreationTokensComplete: Boolean(row.cacheCreationTokensComplete),
    }))
  );
}

export async function resetCacheMetrics() {
  // No-op: cache metrics are computed from usage_history.
  console.warn(
    "resetCacheMetrics is deprecated - cache metrics are now computed from usage_history"
  );
  return getCacheMetrics();
}
