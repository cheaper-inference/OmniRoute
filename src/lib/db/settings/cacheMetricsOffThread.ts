/**
 * Off-thread prompt-cache queries for `GET /api/cache` (#25700).
 *
 * Runs the five `usage_history` aggregate queries through `readQueryOffThread.ts`
 * so the event loop stays responsive to proxy traffic even when `usage_history`
 * is cold in the OS page cache.
 */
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
import { runReadQueries, runReadQuery } from "../readQueryOffThread";
import {
  type CacheTrendPoint,
  emptyCacheMetrics,
  shapeCacheMetrics,
  shapeCacheTrend,
} from "./cacheMetrics";

export async function getCacheMetrics() {
  try {
    // Run the four queries in the original order on a single read-only worker
    // connection so cold usage_history scans warm the page cache once without
    // spawning four separate worker threads.
    const [totalsRows, allRequestsRows, byProviderRows, byStrategyRows] = (await runReadQueries([
      { name: "cacheTotals" },
      { name: "cacheAllRequests" },
      { name: "cacheByProvider" },
      { name: "cacheByStrategy" },
    ])) as [
      CacheTotalsRow[],
      Array<{ totalRequests: number }>,
      CacheByProviderRow[],
      CacheByStrategyRow[],
    ];

    return shapeCacheMetrics({
      totals: mapCacheTotalsRow(totalsRows[0]),
      allRequests: allRequestsRows[0] ? allRequestsRows[0].totalRequests : null,
      byProvider: mapCacheByProviderRows(byProviderRows),
      byStrategy: mapCacheByStrategyRows(byStrategyRows),
    });
  } catch (error) {
    console.error("Failed to fetch cache metrics from usage_history:", error);
    return emptyCacheMetrics();
  }
}

export async function getCacheTrend(hours = 24): Promise<CacheTrendPoint[]> {
  try {
    const rows = await runReadQuery<CacheTrendRow>("cacheTrend", {
      windowOffset: `-${hours} hours`,
    });
    return shapeCacheTrend(mapCacheTrendRows(rows));
  } catch (error) {
    console.error("Failed to fetch cache trend:", error);
    return [];
  }
}
