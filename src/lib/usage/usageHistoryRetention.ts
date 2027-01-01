/**
 * usage_history retention that keeps every row a running usage limit still sums.
 *
 * Per-key weekly USD limits (apiKeyUsageLimits.ts) and the daily, weekly or monthly
 * input/output token limits (db/tokenLimits.ts) add up raw usage_history rows from
 * their window start; neither reads the daily rollup. A retention shorter
 * than such a window purged rows the window still counted, so the limit reopened
 * before its reset. cleanupDomainCostHistory keeps budget windows the same way.
 *
 * The result is a day count, so every reader of the raw/rollup boundary (the purge,
 * its rollup and the analytics routes) still derives the same cutoff from it.
 *
 * @module lib/usage/usageHistoryRetention
 */

import { getBudgetWindow, type BudgetResetInterval } from "@/domain/costRules";
import { getDbInstance } from "@/lib/db/core";
import { getApiKeySpendLimitMetadata } from "@/lib/db/apiKeySpend";
import { tableExists } from "@/lib/db/cleanup/usagePurge";

const DAY_MS = 86_400_000;
// The rolling or calendar week of a weekly USD limit; a provider-aligned week ends at
// an upstream reset that is still ahead, so it does not start earlier either.
const WEEK_MS = 7 * DAY_MS;

/** Start (epoch ms) of the oldest window an enforced usage_history-backed limit sums, or null. */
function getOldestLimitWindowStart(now: number): number | null {
  const starts: number[] = [];
  if (getApiKeySpendLimitMetadata(now).some((key) => key.weeklyUsageLimitUsd)) {
    starts.push(now - WEEK_MS);
  }
  if (tableExists("api_key_token_limits")) {
    const windows = getDbInstance()
      .prepare(
        `SELECT DISTINCT reset_interval AS resetInterval, reset_time AS resetTime
         FROM api_key_token_limits WHERE enabled = 1 AND metric IN ('input', 'output')`
      )
      .all() as Array<{ resetInterval: BudgetResetInterval; resetTime: string | null }>;
    for (const { resetInterval, resetTime } of windows) {
      starts.push(getBudgetWindow(resetInterval, resetTime ?? "00:00", now).periodStartAt);
    }
  }
  return starts.length > 0 ? Math.min(...starts) : null;
}

/**
 * The configured usage_history retention, raised when a limit window reaches further
 * back. One extra day covers the whole-day purge boundary and a DST shift in the
 * local-date arithmetic the callers use. Never shortens the configured value; if the
 * limits cannot be read, the configured value is returned unchanged.
 */
export function getEffectiveUsageHistoryRetentionDays(
  configuredDays: number,
  now = Date.now()
): number {
  let oldestStart: number | null;
  try {
    oldestStart = getOldestLimitWindowStart(now);
  } catch {
    return configuredDays;
  }
  if (oldestStart === null) return configuredDays;
  return Math.max(configuredDays, Math.ceil((now - oldestStart) / DAY_MS) + 1);
}

/** First whole day kept at the existing retention boundary. */
export function usageHistoryCutoffDay(retentionDays: number, now = Date.now()): string {
  const cutoffDate = new Date(now);
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  return cutoffDate.toISOString().slice(0, 10);
}

/** The same usage policy and day boundary for startup and scheduled archiving. */
export function getEffectiveUsageHistoryCutoff(configuredDays: number, now = Date.now()) {
  const retentionDays = getEffectiveUsageHistoryRetentionDays(configuredDays, now);
  return { retentionDays, cutoffDay: usageHistoryCutoffDay(retentionDays, now) };
}
