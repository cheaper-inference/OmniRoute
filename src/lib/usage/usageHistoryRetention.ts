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
import { getUsagePurgeMark } from "./usagePurgedBefore";

const DAY_MS = 86_400_000;
const ISO_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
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

function nextUtcDay(day: string): string | null {
  if (!ISO_DAY_RE.test(day)) return null;
  const ms = Date.parse(`${day}T00:00:00.000Z`);
  return Number.isFinite(ms) ? new Date(ms + DAY_MS).toISOString().slice(0, 10) : null;
}

function readIsoDay(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const day = value.slice(0, 10);
  return ISO_DAY_RE.test(day) ? day : null;
}

function readLatestSummaryDay(
  db: ReturnType<typeof getDbInstance>,
  minDay: string,
  beforeDay?: string
): string | null {
  const row = beforeDay
    ? (db
        .prepare(
          "SELECT MAX(date) AS day FROM daily_usage_summary WHERE total_requests > 0 AND date >= ? AND date < ?"
        )
        .get(minDay, beforeDay) as { day?: unknown } | undefined)
    : (db
        .prepare(
          "SELECT MAX(date) AS day FROM daily_usage_summary WHERE total_requests > 0 AND date >= ?"
        )
        .get(minDay) as { day?: unknown } | undefined);
  return readIsoDay(row?.day);
}

/**
 * Exclusive upper bound (YYYY-MM-DD) for legacy `daily_usage_summary` rows at or
 * after `minDay` on installs that purged before `usageHistoryPurgedBefore` existed.
 * Queries `daily_usage_summary` first so normal requests with no summary rows at or
 * after `minDay` never touch `usage_history`, and only advances for summary days
 * strictly preceding the earliest remaining raw row.
 */
function getLegacyArchivedBoundary(minDay: string): string | null {
  if (!tableExists("daily_usage_summary") || !tableExists("usage_history")) return null;
  const db = getDbInstance();
  const latestAny = readLatestSummaryDay(db, minDay);
  if (!latestAny) return null;

  const rawRow = db
    .prepare("SELECT MIN(timestamp) AS ts FROM usage_history WHERE timestamp >= ?")
    .get(minDay) as { ts?: unknown } | undefined;
  // No raw row left: every summary day is archived.
  if (rawRow?.ts == null) return nextUtcDay(latestAny);
  const earliestRawDay = readIsoDay(rawRow.ts);
  if (!earliestRawDay) return null;

  const archivedDay =
    latestAny < earliestRawDay ? latestAny : readLatestSummaryDay(db, minDay, earliestRawDay);
  return archivedDay ? nextUtcDay(archivedDay) : null;
}

/**
 * Resolves the raw/summary boundary (YYYY-MM-DD) for analytics readers.
 *
 * Raising `retention.usageHistory` does not restore raw rows that were already
 * rolled up into `daily_usage_summary` and deleted under an earlier retention
 * setting. Advancing the boundary to cover the recorded purge watermark (and, on
 * legacy installs without a watermark, any archived summary days strictly before
 * the earliest remaining raw row) keeps historical summaries visible without
 * hiding raw rows or double-counting.
 */
export function resolveAnalyticsRawCutoffDate(retentionCutoffDate: string): string {
  try {
    const purgedBefore = getUsagePurgeMark().day;
    if (ISO_DAY_RE.test(purgedBefore)) {
      return purgedBefore > retentionCutoffDate ? purgedBefore : retentionCutoffDate;
    }
    const legacyBoundary = getLegacyArchivedBoundary(retentionCutoffDate);
    if (legacyBoundary && legacyBoundary > retentionCutoffDate) {
      return legacyBoundary;
    }
  } catch {
    return retentionCutoffDate;
  }
  return retentionCutoffDate;
}
