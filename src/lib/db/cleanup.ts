/**
 * Database cleanup functions for removing old data based on retention policies.
 *
 * @module lib/db/cleanup
 */

import path from "path";

import { isBackgroundServicesDisabled } from "@/lib/env/backgroundServices";
import { getEffectiveUsageHistoryRetentionDays } from "@/lib/usage/usageHistoryRetention";

import { DATA_DIR, DB_BACKUPS_DIR, getDbInstance } from "./core";
import { invalidateConnectionSpeedCache } from "./cacheInvalidation";
import { bumpAvailabilityCacheVersion } from "./stateReset";
import { pruneExpiredDashboardSessions } from "./dashboardSessions";
import { deleteAgentSessionMessagesBefore } from "./agentSessionMessages";
import { purgeExpiredResponsesOutputItems } from "./responsesOutputItems";
import { purgeExpiredContinuations } from "./responsesContinuationStoreOwn";
import { removeStaleBackupTemps, removeStaleSnapshotTemps } from "./backupRetention";
import { getUserDatabaseSettings, isAutoCleanupEnabled } from "./databaseSettings";
import { maintainSqlitePlannerStats } from "./sqlitePlannerStats";
import { getSettings } from "./settings";
import {
  describeReclaim,
  reclaimFreedPages,
  type ReclaimFreedPagesOptions,
  type ReclaimFreedPagesResult,
  type ReclaimStopReason,
} from "./reclaimFreedPages";
import {
  collectCallLogArtifactsBefore,
  deleteAllFromTable,
  deleteAllFromTableInBatches,
  deleteCallLogArtifacts,
  deleteFromTableBefore,
  deleteFromTableBeforeInBatches,
  deleteWhereInBatches,
  deleteUnreferencedCallLogArtifacts,
  tableExists,
  type DeleteByPeriodTarget,
} from "./cleanup/usagePurge";
import { archiveAndDeleteUsageHistoryBefore } from "./cleanup/usageArchive";
import { runRetentionPassExclusive } from "./cleanup/retentionPassGate";
import { ensureCompressionRunTelemetryTable } from "./compressionRunTelemetry";
import { WINDOW_MS } from "@/lib/quota/dimensions";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { getBudgetWindow, getOtherPeriodBudgetLimits } from "@/domain/costRules";
import { loadAllBudgets } from "./domainState";
import { sqliteBudgetCounterStore } from "./budgetCounters";
import {
  pruneDbBackupsOutsideMigrationWindow,
  resolveReusedPreMigrationSha,
} from "./cleanup/backupPrune";

interface CleanupResult {
  deleted: number;
  deletedArtifacts?: number;
  errors: number;
}

function getRetentionSettings() {
  return getUserDatabaseSettings().retention;
}

/**
 * Clean up old quota_snapshots based on retention settings.
 */
export async function cleanupQuotaSnapshots(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.quotaSnapshots;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "quota_snapshots", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} quota_snapshots older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning quota_snapshots:", err);
    result.errors++;
  } finally {
    if (result.deleted > 0) {
      bumpAvailabilityCacheVersion();
    }
  }

  return result;
}

/**
 * Prune Budget Rules spend counters older than two windows back for each daily, weekly
 * and monthly period. Enforcement reads only the current window; `total` rows are kept.
 */
export async function cleanupBudgetCounters(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };
  try {
    result.deleted = sqliteBudgetCounterStore.prune(Date.now());
    console.log(`[Cleanup] Deleted ${result.deleted} expired budget_spend_counters`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning budget_spend_counters:", err);
    result.errors++;
  }
  return result;
}

/**
 * Clean up old call_logs based on retention settings.
 */
export async function cleanupCallLogs(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.callLogs;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    // Batched (10k rows per statement, yielding between batches): a single
    // DELETE over a retention backlog holds the event loop for seconds.
    // `result` doubles as the running total, so a failed batch still reports
    // the rows the earlier batches removed.
    await deleteFromTableBeforeInBatches(
      { table: "call_logs", column: "timestamp", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );
    // A failed legacy offload keeps old bodies in call_logs_v1_legacy. Age them out too; a row that
    // has not expired stays for the next boot's retry. The helper skips a missing table.
    await deleteFromTableBeforeInBatches(
      { table: "call_logs_v1_legacy", column: "timestamp", cutoff: "iso" },
      cutoffISO
    );

    console.log(`[Cleanup] Deleted ${result.deleted} call_logs older than ${retentionDays} days`);
  } catch (err: unknown) {
    console.error(`[Cleanup] Error cleaning call_logs (${result.deleted} rows deleted):`, err);
    result.errors++;
  }

  return result;
}

/** First day (YYYY-MM-DD) kept by usage_history retention; older rows are removed. */
function usageHistoryCutoffDay(retentionDays: number): string {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  return cutoffDate.toISOString().split("T")[0];
}

/**
 * Clean up old agent_session_messages with the same day boundary as usage_history.
 */
export async function cleanupAgentSessionMessages(): Promise<CleanupResult> {
  const db = getDbInstance();
  const cutoffDay = usageHistoryCutoffDay(getRetentionSettings().usageHistory);

  const result: CleanupResult = { deleted: 0, errors: 0 };
  try {
    result.deleted = deleteAgentSessionMessagesBefore(db, cutoffDay);
  } catch (err) {
    result.errors++;
    console.error("[Cleanup] Error cleaning agent_session_messages:", err);
  }
  return result;
}

/**
 * Clean up expired Responses output items and continuations (RESPONSES_ITEM_REFERENCE_RESOLVE,
 * RESPONSES_CONTINUATION_STORE_ENABLED). Runs whatever the
 * flag says, so rows left behind by a flag that was turned off still expire.
 */
export async function cleanupResponsesOutputItems(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };
  try {
    result.deleted = purgeExpiredResponsesOutputItems() + purgeExpiredContinuations();
  } catch (err) {
    result.errors++;
    console.error("[Cleanup] Error cleaning responses_output_items:", err);
  }
  return result;
}

/**
 * Clean up old usage_history based on retention settings.
 */
export async function cleanupUsageHistory(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  // Never inside a running usage limit window (see usageHistoryRetention.ts).
  const retentionDays = getEffectiveUsageHistoryRetentionDays(retention.usageHistory);
  const cutoffDateStr = usageHistoryCutoffDay(retentionDays);

  const result: CleanupResult = { deleted: 0, errors: 0 };

  // Roll up rows that are about to be deleted into daily_usage_summary so that the
  // analytics route can still surface historical data via the UNION query. The rollup
  // uses the exact same day boundary as the DELETE below, so every deleted row
  // is guaranteed to have been aggregated first.
  //
  // rollupUsageHistoryBeforeDate catches its own errors and reports them via the
  // returned result, so we inspect that rather than relying on a thrown exception.
  // If the rollup failed, abort the DELETE to avoid permanently losing raw usage data
  // that was never aggregated.
  try {
    const { rollupErrors } = await archiveAndDeleteUsageHistoryBefore(cutoffDateStr, result);
    if (rollupErrors > 0) {
      result.errors += rollupErrors;
      return result;
    }

    console.log(
      `[Cleanup] Deleted ${result.deleted} usage_history older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error(`[Cleanup] Error cleaning usage_history (${result.deleted} rows deleted):`, err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old compression_analytics based on retention settings.
 */
export async function cleanupCompressionAnalytics(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.compressionAnalytics;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "compression_analytics", column: "timestamp", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} compression_analytics older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning compression_analytics:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old compression_engine_breakdown based on retention settings (#14268).
 * Uses retention.compressionAnalytics (same retention window as compression_analytics).
 */
export async function cleanupCompressionEngineBreakdown(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.compressionAnalytics;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    if (!tableExists("compression_engine_breakdown")) return result;

    await deleteFromTableBeforeInBatches(
      { table: "compression_engine_breakdown", column: "timestamp", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} compression_engine_breakdown older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning compression_engine_breakdown:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old mcp_tool_audit based on retention settings.
 */
export async function cleanupMcpAudit(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.mcpAudit;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "mcp_tool_audit", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} mcp_tool_audit older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning mcp_tool_audit:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old config_audit_log based on retention settings.
 */
export async function cleanupConfigAudit(
  retentionDays = getRetentionSettings().configAudit
): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteWhereInBatches(
      "config_audit_log",
      "datetime(timestamp) < datetime('now', '-' || ? || ' days')",
      [String(retentionDays)],
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} config_audit_log older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning config_audit_log:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old a2a_task_events based on retention settings.
 */
export async function cleanupA2aEvents(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.a2aEvents;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "a2a_task_events", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} a2a_task_events older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning a2a_task_events:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old memory_entries based on retention settings.
 */
export async function cleanupMemoryEntries(): Promise<CleanupResult> {
  const db = getDbInstance();
  const retention = getRetentionSettings();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    // The memory page has its own retention value. Never delete inside the longer of the two.
    // A backup import can bring any number. Cap it at the 365 days that the API accepts; a
    // value below 1 never wins over memoryEntries.
    const { memoryRetentionDays } = await getSettings();
    const pageDays = Math.min(Number(memoryRetentionDays) || 0, 365);
    const retentionDays = Math.max(retention.memoryEntries, pageDays);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
    const cutoffISO = cutoffDate.toISOString();

    await deleteFromTableBeforeInBatches(
      { table: "memories", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    // Compact FTS5 segments once after all batches to reclaim space from tombstoned
    // rows left by the DELETE trigger (memory_fts_ad). Without this, orphaned FTS
    // data/docsize rows grow without bound after retention deletes.
    if (result.deleted > 0) {
      try {
        db.prepare("INSERT INTO memory_fts(memory_fts) VALUES('optimize')").run();
      } catch {
        // Best-effort; FTS compaction failure is non-fatal.
      }
    }

    console.log(
      `[Cleanup] Deleted ${result.deleted} memory_entries older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning memory_entries:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old domain_cost_history based on retention settings. (#6848)
 * The `timestamp` column stores epoch milliseconds (saveCostEntry default
 * is Date.now()), so the cutoff must be in milliseconds to match. (#9625)
 */
export async function cleanupDomainCostHistory(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.domainCostHistory;
  let cutoffEpoch = Date.now() - retentionDays * 86_400_000;

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    // Budgets sum this table from the start of their current window. Never delete
    // inside a window: a 31-day month outlives the 30-day default.
    // shortcut: one floor for all keys, so keys without a budget keep rows up to
    // one window longer; split the DELETE per key if that ever matters.
    for (const budget of Object.values(loadAllBudgets())) {
      const { periodStartAt } = getBudgetWindow(budget.resetInterval, budget.resetTime);
      cutoffEpoch = Math.min(cutoffEpoch, periodStartAt);
      for (const { window } of getOtherPeriodBudgetLimits(budget)) {
        cutoffEpoch = Math.min(cutoffEpoch, window.periodStartAt);
      }
    }
    await deleteFromTableBeforeInBatches(
      { table: "domain_cost_history", column: "timestamp", cutoff: "epochMs" },
      new Date(cutoffEpoch).toISOString(),
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} domain_cost_history older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning domain_cost_history:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old compression_cache_stats based on retention settings. (#6848)
 * Uses `created_at` column (DATETIME string).
 */
export async function cleanupCompressionCacheStats(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.compressionCacheStats;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "compression_cache_stats", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} compression_cache_stats older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning compression_cache_stats:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old xp_audit_log based on retention settings.
 */
export async function cleanupXpAuditLog(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.xpAuditLog;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "xp_audit_log", column: "created_at", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} xp_audit_log older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning xp_audit_log:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old compression_run_telemetry based on retention settings. (#6848)
 * The `timestamp` column stores epoch milliseconds (recordCompressionRun stamps
 * Date.now()), so the cutoff must be in milliseconds to match. Same unit bug as
 * domain_cost_history (#9625), which this function was missed by.
 */
export async function cleanupCompressionRunTelemetry(): Promise<CleanupResult> {
  ensureCompressionRunTelemetryTable();
  const retention = getRetentionSettings();

  const retentionDays = retention.compressionRunTelemetry;
  const cutoffEpoch = Date.now() - retentionDays * 86_400_000;

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    if (!tableExists("compression_run_telemetry")) return result;

    await deleteFromTableBeforeInBatches(
      { table: "compression_run_telemetry", column: "timestamp", cutoff: "epochMs" },
      new Date(cutoffEpoch).toISOString(),
      { progress: result }
    );

    console.log(
      `[Cleanup] Deleted ${result.deleted} compression_run_telemetry older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning compression_run_telemetry:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up expired CCR blocks (#9061).
 *
 * Unlike the tables above, these rows carry their own expiry: the engine writes
 * `expires_at` from the block's TTL, so this needs no retention-days setting of its own.
 * It is the same sweep the engine does opportunistically, run on the operator's schedule
 * so the table cannot sit on rows nobody will read again.
 */
export async function cleanupCcrBlocks(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    const { pruneExpiredCcrBlocks } = await import("./ccrBlocks");
    result.deleted = pruneExpiredCcrBlocks(Date.now());
    console.log(`[Cleanup] Deleted ${result.deleted} expired ccr_blocks`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning ccr_blocks:", err);
    result.errors++;
  }

  return result;
}

/**
 * Delete closed quota-share buckets. The sliding window reads only the current and the
 * previous bucket, so a row not updated for two of the longest windows (monthly) is dead
 * for every window. No retention setting: the cutoff follows the window table.
 *
 * The percent attribution book (quota_percent_ledger and its token counters) ages out with
 * the same cutoff. A book is not rewritten while the account bar does not move, so the cutoff
 * must exceed the longest plan window; two monthly windows does.
 */
export async function cleanupQuotaConsumption(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };
  const cutoffIso = new Date(Date.now() - 2 * WINDOW_MS.monthly).toISOString();

  try {
    for (const table of [
      "quota_consumption",
      "quota_percent_ledger",
      "quota_percent_ledger_tokens",
    ]) {
      await deleteFromTableBeforeInBatches(
        { table, column: "updated_at", cutoff: "epochMs" },
        cutoffIso,
        { progress: result }
      );
    }
    console.log(
      `[Cleanup] Deleted ${result.deleted} closed quota_consumption buckets and idle percent ledger rows`
    );
  } catch (err: unknown) {
    console.error(
      `[Cleanup] Error cleaning quota_consumption and percent ledger (${result.deleted} rows deleted):`,
      err
    );
    result.errors++;
  }

  return result;
}

const BATCH_RETENTION_DAYS_DEFAULT = 30; // matches OpenAI's own Batch API output retention window

function getBatchRetentionDays(): number {
  const raw = process.env.OMNIROUTE_BATCH_RETENTION_DAYS;
  if (!raw) return BATCH_RETENTION_DAYS_DEFAULT;
  const parsed = Number.parseInt(raw, 10);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : BATCH_RETENTION_DAYS_DEFAULT;
}

/**
 * Clean up terminal batches (completed/failed/cancelled/expired) older than the
 * retention window, along with their per-line checkpoints and referenced files.
 *
 * batch_item_checkpoints had no cleanup path at all before this: the only
 * existing sweep (deleteCompletedBatches(), the operator-triggered DELETE
 * /api/v1/batches/delete-completed route) is scoped to `status = 'completed'`
 * with no age filter, and is left untouched here -- it's a public API
 * contract, not the automatic cleanup path. Observed live: 182K checkpoint
 * rows / 5.25 GB, with no batch ever explicitly deleted by an operator.
 *
 * Gated by `BATCH_AND_FILE_AUTO_CLEANUP_ENABLED` (default off, #12999): every
 * existing install would otherwise start deleting terminal batches (and their
 * checkpoints) that today are kept forever, on the very next 6-hourly sweep.
 * Fail closed -- an operator must opt in before this sweep touches anything.
 */
export async function cleanupOldBatches(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  if (!isFeatureFlagEnabled("BATCH_AND_FILE_AUTO_CLEANUP_ENABLED")) {
    console.log(
      "[Cleanup] Batch auto-cleanup disabled (BATCH_AND_FILE_AUTO_CLEANUP_ENABLED=false); skipping."
    );
    return result;
  }

  try {
    const { deleteTerminalBatchesOlderThan } = await import("./batches");
    const retentionDays = getBatchRetentionDays();
    const { deletedBatches, hasMore } = deleteTerminalBatchesOlderThan(retentionDays);
    result.deleted = deletedBatches;
    console.log(
      `[Cleanup] Deleted ${result.deleted} terminal batches older than ${retentionDays} days` +
        (hasMore ? " (per-run cap reached; the remainder is swept on the next run)" : "")
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning old batches:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clear the content of files past their own `expires_at`.
 *
 * Like ccr_blocks, a file carries its own expiry -- this needs no separate
 * retention-days setting, just an operator-scheduled sweep, since nothing
 * previously enforced expires_at at all. Observed live: 1,874 rows / 5.19 GB
 * of uploaded file content, most long past expiry.
 *
 * Gated by `BATCH_AND_FILE_AUTO_CLEANUP_ENABLED` (default off, #12999): every
 * existing install would otherwise start clearing file content that today is
 * kept until explicitly deleted. Fail closed -- an operator must opt in.
 */
export async function cleanupExpiredFiles(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  if (!isFeatureFlagEnabled("BATCH_AND_FILE_AUTO_CLEANUP_ENABLED")) {
    console.log(
      "[Cleanup] Expired-file auto-cleanup disabled (BATCH_AND_FILE_AUTO_CLEANUP_ENABLED=false); skipping."
    );
    return result;
  }

  try {
    const { pruneExpiredFiles } = await import("./files");
    result.deleted = pruneExpiredFiles(Math.floor(Date.now() / 1000));
    console.log(`[Cleanup] Deleted ${result.deleted} expired files`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning expired files:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up conversation_turn_nodes older than their own retention window (#12453).
 *
 * The nodes are identity-only: the transcript view resolves each turn's display
 * content from the call_logs row `last_correlation_id` points at. Once
 * cleanupCallLogs purges that row the node can never render again, so this
 * window should not outlive `retention.callLogs` in practice — but the two
 * settings are independent knobs (`retention.conversationTurnNodes`, default
 * 30, matching callLogs' default so upgrading changes nothing until an
 * operator overrides one of them). `CALL_LOG_RETENTION_DAYS` configures the
 * separate compliance cleanup path and does not override this window.
 * Deleting an old node only affects reconnect anchors: a conversation resumed
 * after the window mints a new id, which is already the documented
 * anchor-miss behavior of resolveConversationId. `last_seen_at` is indexed
 * (migration 186, #13973 — migration 156 originally missed it). Bounded
 * batches yield between writes so an existing large table cannot park the
 * event loop for the whole cleanup pass.
 */
export async function cleanupConversationTurnNodes(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.conversationTurnNodes;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    result.deleted = await deleteFromTableBeforeInBatches(
      { table: "conversation_turn_nodes", column: "last_seen_at", cutoff: "iso" },
      cutoffISO
    );
    console.log(
      `[Cleanup] Deleted ${result.deleted} conversation_turn_nodes older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning conversation_turn_nodes:", err);
    result.errors++;
  }

  return result;
}

/**
 * Sweep agentic_conversations left without any conversation_turn_nodes (#12453).
 *
 * Runs after cleanupConversationTurnNodes so a root whose whole chain just
 * expired goes in the same pass. The indexed `last_seen_at` predicate bounds
 * the NOT EXISTS probe to roots that are already past the retention window.
 * Deletion is batched for the same event-loop fairness guarantee as the
 * preceding node cleanup.
 */
export async function cleanupAgenticConversations(): Promise<CleanupResult> {
  const db = getDbInstance();
  const retention = getRetentionSettings();
  const retentionDays = retention.conversationTurnNodes;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    if (!tableExists("agentic_conversations") || !tableExists("conversation_turn_nodes")) {
      return result;
    }
    const stmt = db.prepare(
      `DELETE FROM agentic_conversations
       WHERE rowid IN (
         SELECT rowid FROM agentic_conversations
         WHERE last_seen_at < ?
           AND NOT EXISTS (
             SELECT 1 FROM conversation_turn_nodes n
             WHERE n.conversation_id = agentic_conversations.id
           )
         LIMIT 10000
       )`
    );
    while (true) {
      const batch = stmt.run(cutoffISO).changes;
      result.deleted += batch;
      if (batch < 10_000) break;
      await new Promise<void>((resolve) => setImmediate(resolve));
    }
    console.log(
      `[Cleanup] Deleted ${result.deleted} orphaned agentic_conversations older than ${retentionDays} days`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning agentic_conversations:", err);
    result.errors++;
  }

  return result;
}

/**
 * Run all cleanup functions if auto-cleanup is enabled.
 */
async function runAutoCleanupUnlocked(): Promise<{
  totalDeleted: number;
  totalErrors: number;
  results: Record<string, CleanupResult>;
}> {
  const retention = getRetentionSettings();

  if (!isAutoCleanupEnabled(retention)) {
    console.log("[Cleanup] Auto-cleanup is disabled");
    return { totalDeleted: 0, totalErrors: 0, results: {} };
  }

  console.log("[Cleanup] Starting auto-cleanup...");

  const results: Record<string, CleanupResult> = {
    quotaSnapshots: await cleanupQuotaSnapshots(),
    budgetCounters: await cleanupBudgetCounters(),
    callLogs: await cleanupCallLogs(),
    usageHistory: await cleanupUsageHistory(),
    agentSessionMessages: await cleanupAgentSessionMessages(),
    responsesOutputItems: await cleanupResponsesOutputItems(),
    compressionAnalytics: await cleanupCompressionAnalytics(),
    compressionEngineBreakdown: await cleanupCompressionEngineBreakdown(),
    mcpAudit: await cleanupMcpAudit(),
    configAudit: await cleanupConfigAudit(),
    a2aEvents: await cleanupA2aEvents(),
    memoryEntries: await cleanupMemoryEntries(),
    domainCostHistory: await cleanupDomainCostHistory(),
    compressionCacheStats: await cleanupCompressionCacheStats(),
    xpAuditLog: await cleanupXpAuditLog(),
    compressionRunTelemetry: await cleanupCompressionRunTelemetry(),
    proxyLogs: await cleanupProxyLogs(),
    ...(await cleanupLeaseAndResetHistory()),
    ccrBlocks: await cleanupCcrBlocks(),
    quotaConsumption: await cleanupQuotaConsumption(),
    conversationTurnNodes: await cleanupConversationTurnNodes(),
    agenticConversations: await cleanupAgenticConversations(),
    oldBatches: await cleanupOldBatches(),
    expiredFiles: await cleanupExpiredFiles(),
  };

  const totalDeleted = Object.values(results).reduce((sum, r) => sum + r.deleted, 0);
  const totalErrors = Object.values(results).reduce((sum, r) => sum + r.errors, 0);

  console.log(`[Cleanup] Auto-cleanup complete: ${totalDeleted} deleted, ${totalErrors} errors`);

  return { totalDeleted, totalErrors, results };
}

export async function runAutoCleanup(): Promise<{
  totalDeleted: number;
  totalErrors: number;
  results: Record<string, CleanupResult>;
}> {
  return runRetentionPassExclusive(runAutoCleanupUnlocked);
}

/**
 * Purge ALL quota_snapshots immediately (no retention check).
 */
export async function purgeQuotaSnapshots(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteAllFromTableInBatches("quota_snapshots", { progress: result });

    console.log(`[Cleanup] Purged ${result.deleted} quota_snapshots`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error purging quota_snapshots:", err);
    result.errors++;
  } finally {
    if (result.deleted > 0) {
      bumpAvailabilityCacheVersion();
    }
  }

  return result;
}

/**
 * Purge ALL call_logs immediately (no retention check).
 */
export async function purgeCallLogs(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, deletedArtifacts: 0, errors: 0 };

  try {
    await deleteAllFromTableInBatches("call_logs", { progress: result });

    console.log(`[Cleanup] Purged ${result.deleted} call_logs`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error purging call_logs:", err);
    result.errors++;
  }

  try {
    const artifactResult = deleteUnreferencedCallLogArtifacts();
    result.deletedArtifacts = artifactResult.deletedArtifacts;
    result.errors += artifactResult.errors;
  } catch (err: unknown) {
    console.error("[Cleanup] Error purging call log artifacts:", err);
    result.errors++;
  }

  // The opt-in Responses stores keep the same request and reply text, so this purge clears them
  // too. `deleted` stays the number of call logs, which is what the dashboard reports.
  try {
    await deleteAllFromTableInBatches("responses_output_items");
    await deleteAllFromTableInBatches("responses_continuations");
  } catch (err: unknown) {
    console.error("[Cleanup] Error purging the stored Responses turns:", err);
    result.errors++;
  }

  return result;
}

/**
 * Purge ALL request_detail_logs immediately (no retention check).
 */
export async function purgeDetailedLogs(): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteAllFromTableInBatches("request_detail_logs", { progress: result });

    console.log(`[Cleanup] Purged ${result.deleted} request_detail_logs`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error purging request_detail_logs:", err);
    result.errors++;
  }

  return result;
}

/**
 * Whitelist of periods accepted by {@link resetUsageHistory}. `"all"` wipes
 * every row; any other value deletes rows strictly older than `now - period`.
 */
export const RESET_USAGE_HISTORY_PERIODS = [
  "5m",
  "1h",
  "3h",
  "6h",
  "12h",
  "1d",
  "7d",
  "30d",
  "all",
] as const;

export type ResetUsageHistoryPeriod = (typeof RESET_USAGE_HISTORY_PERIODS)[number];

type TimedResetUsageHistoryPeriod = Exclude<ResetUsageHistoryPeriod, "all">;

const RESET_USAGE_HISTORY_PERIOD_MS: Record<TimedResetUsageHistoryPeriod, number> = {
  "5m": 5 * 60 * 1000,
  "1h": 60 * 60 * 1000,
  "3h": 3 * 60 * 60 * 1000,
  "6h": 6 * 60 * 60 * 1000,
  "12h": 12 * 60 * 60 * 1000,
  "1d": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

export interface ResetUsageHistoryResult extends CleanupResult {
  deletedUsageHistory: number;
  deletedAgentSessionMessages: number;
  deletedAgentSessions: number;
  deletedDailySummary: number;
  deletedDailyTeamSummary: number;
  deletedHourlySummary: number;
  deletedCallLogs: number;
  deletedCallLogArtifacts: number;
  deletedRequestDetailLogs: number;
  deletedProxyLogs: number;
  deletedRelayLogs: number;
  deletedCompressionAnalytics: number;
  deletedCompressionEngineBreakdown: number;
  deletedCompressionRunTelemetry: number;
  deletedRoutingDecisions: number;
  deletedQuotaConsumption: number;
  /** Percent attribution books and their token counters (quota share on percent plans). */
  deletedQuotaPercentLedger: number;
  deletedQuotaPercentLedgerTokens: number;
  /**
   * Always 0. `token_ledger` is the transfer record behind token balances and
   * idempotency keys, not usage analytics, so a usage reset never deletes it.
   * The field stays so the response shape of the purge API does not change.
   */
  deletedTokenLedger: number;
  deletedConversationTurnNodes: number;
  deletedAgenticConversations: number;
}

function isResetUsageHistoryPeriod(period: string): period is ResetUsageHistoryPeriod {
  return (RESET_USAGE_HISTORY_PERIODS as readonly string[]).includes(period);
}

/**
 * On-demand, period-scoped reset of usage analytics data (`usage_history`,
 * `daily_usage_summary`, `hourly_usage_summary`).
 *
 * Unlike {@link cleanupUsageHistory} (retention-based background cleanup,
 * which rolls up rows into `daily_usage_summary` before deleting them), this
 * is a destructive user-triggered reset — it intentionally does NOT roll up
 * first, since the whole point is to wipe the data the user selected.
 *
 * @param period - One of {@link RESET_USAGE_HISTORY_PERIODS}. `"all"` wipes
 *   every reset target, including conversation identity metadata; any other
 *   value deletes only time-scoped usage/log rows older than `now - period`.
 *   Throws on an invalid period.
 */
const RESET_TARGETS: Array<
  DeleteByPeriodTarget & {
    resultKey: keyof ResetUsageHistoryResult;
    allOnly?: boolean;
    keptWhileBooked?: boolean;
  }
> = [
  { table: "usage_history", column: "timestamp", cutoff: "iso", resultKey: "deletedUsageHistory" },
  {
    table: "agent_session_messages",
    column: "timestamp",
    cutoff: "iso",
    resultKey: "deletedAgentSessionMessages",
  },
  {
    table: "daily_usage_summary",
    column: "date",
    cutoff: "date",
    resultKey: "deletedDailySummary",
  },
  {
    table: "daily_team_usage_summary",
    column: "date",
    cutoff: "date",
    resultKey: "deletedDailyTeamSummary",
  },
  {
    table: "hourly_usage_summary",
    column: "date_hour",
    cutoff: "dateHour",
    resultKey: "deletedHourlySummary",
  },
  { table: "call_logs", column: "timestamp", cutoff: "iso", resultKey: "deletedCallLogs" },
  {
    table: "request_detail_logs",
    column: "timestamp",
    cutoff: "iso",
    resultKey: "deletedRequestDetailLogs",
  },
  { table: "proxy_logs", column: "timestamp", cutoff: "iso", resultKey: "deletedProxyLogs" },
  {
    table: "relay_logs",
    column: "created_at",
    cutoff: "epochSeconds",
    resultKey: "deletedRelayLogs",
  },
  {
    table: "compression_analytics",
    column: "timestamp",
    cutoff: "iso",
    resultKey: "deletedCompressionAnalytics",
  },
  {
    table: "compression_engine_breakdown",
    column: "timestamp",
    cutoff: "iso",
    resultKey: "deletedCompressionEngineBreakdown",
  },
  {
    table: "compression_run_telemetry",
    column: "timestamp",
    cutoff: "epochMs",
    resultKey: "deletedCompressionRunTelemetry",
  },
  {
    table: "routing_decisions",
    column: "created_at",
    cutoff: "iso",
    resultKey: "deletedRoutingDecisions",
  },
  {
    table: "quota_consumption",
    column: "updated_at",
    cutoff: "epochMs",
    resultKey: "deletedQuotaConsumption",
  },
  {
    table: "quota_percent_ledger",
    column: "updated_at",
    cutoff: "epochMs",
    resultKey: "deletedQuotaPercentLedger",
  },
  {
    table: "quota_percent_ledger_tokens",
    column: "updated_at",
    cutoff: "epochMs",
    resultKey: "deletedQuotaPercentLedgerTokens",
    keptWhileBooked: true,
  },
  {
    table: "conversation_turn_nodes",
    column: "last_seen_at",
    cutoff: "iso",
    resultKey: "deletedConversationTurnNodes",
    allOnly: true,
  },
  {
    table: "agentic_conversations",
    column: "last_seen_at",
    cutoff: "iso",
    resultKey: "deletedAgenticConversations",
    allOnly: true,
  },
  // Session rows hold running totals (requests, tokens, cost) plus the project path and branch
  // of the traffic. A timed reset cannot subtract the deleted rows from those totals, so only
  // "all" removes them. There is no retention pass either: like daily_usage_summary, the totals
  // are meant to outlive the raw usage_history rows.
  {
    table: "agent_sessions",
    column: "last_seen_at",
    cutoff: "iso",
    resultKey: "deletedAgentSessions",
    allOnly: true,
  },
];

/**
 * Deletes the per-key token counters written before the cutoff, except those of a pool
 * connection that still has a book. A kept book marks each key against its counter, so the
 * counter stays with it. The reset runs this after the books, so it sees what is left.
 */
function deleteUnbookedPercentCountersBefore(cutoffIso: string): number {
  // One migration creates both tables, so the counters never exist without the books.
  if (!tableExists("quota_percent_ledger_tokens")) return 0;
  return getDbInstance()
    .prepare(
      `DELETE FROM quota_percent_ledger_tokens
       WHERE updated_at < ?
         AND NOT EXISTS (
           SELECT 1 FROM quota_percent_ledger book
           WHERE book.pool_id = quota_percent_ledger_tokens.pool_id
             AND book.connection_id = quota_percent_ledger_tokens.connection_id
         )`
    )
    .run(new Date(cutoffIso).getTime()).changes;
}

export async function resetUsageHistory(period: string): Promise<ResetUsageHistoryResult> {
  if (!isResetUsageHistoryPeriod(period)) {
    throw new Error(`Invalid reset period: ${period}`);
  }

  const db = getDbInstance();
  ensureCompressionRunTelemetryTable();
  const result: ResetUsageHistoryResult = {
    deleted: 0,
    deletedUsageHistory: 0,
    deletedAgentSessionMessages: 0,
    deletedAgentSessions: 0,
    deletedDailySummary: 0,
    deletedDailyTeamSummary: 0,
    deletedHourlySummary: 0,
    deletedCallLogs: 0,
    deletedCallLogArtifacts: 0,
    deletedRequestDetailLogs: 0,
    deletedProxyLogs: 0,
    deletedRelayLogs: 0,
    deletedCompressionAnalytics: 0,
    deletedCompressionEngineBreakdown: 0,
    deletedCompressionRunTelemetry: 0,
    deletedRoutingDecisions: 0,
    deletedQuotaConsumption: 0,
    deletedQuotaPercentLedger: 0,
    deletedQuotaPercentLedgerTokens: 0,
    deletedTokenLedger: 0,
    deletedConversationTurnNodes: 0,
    deletedAgenticConversations: 0,
    deletedArtifacts: 0,
    errors: 0,
  };

  let artifactsToDelete: string[] = [];
  try {
    const runReset = db.transaction(() => {
      if (period === "all") {
        for (const target of RESET_TARGETS) {
          (result[target.resultKey] as number) = deleteAllFromTable(target.table);
        }
        return;
      }

      const cutoffIso = new Date(Date.now() - RESET_USAGE_HISTORY_PERIOD_MS[period]).toISOString();
      artifactsToDelete = collectCallLogArtifactsBefore(cutoffIso);
      for (const target of RESET_TARGETS) {
        if (target.allOnly) continue;
        (result[target.resultKey] as number) = target.keptWhileBooked
          ? deleteUnbookedPercentCountersBefore(cutoffIso)
          : deleteFromTableBefore(target, cutoffIso);
      }
    });

    runReset();
    invalidateConnectionSpeedCache();
  } catch (err: unknown) {
    // SQLite rolled back every target; do not report attempted deletions or touch their files.
    for (const target of RESET_TARGETS) (result[target.resultKey] as number) = 0;
    console.error("[Cleanup] Error resetting usage history:", err);
    result.errors++;
    return result;
  }

  result.deleted = RESET_TARGETS.reduce((sum, t) => sum + (result[t.resultKey] as number), 0);
  try {
    let artifactResult: { deletedArtifacts: number; errors: number };
    if (period === "all") {
      artifactResult = deleteUnreferencedCallLogArtifacts();
    } else {
      artifactResult = deleteCallLogArtifacts(artifactsToDelete);
    }
    result.deletedCallLogArtifacts = artifactResult.deletedArtifacts;
    result.deletedArtifacts = artifactResult.deletedArtifacts;
    result.errors += artifactResult.errors;

    console.log(
      `[Cleanup] Reset usage/log data (period=${period}): ${result.deleted} row(s), ` +
        `${result.deletedCallLogArtifacts} call log artifact(s)`
    );
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning usage reset artifacts:", err);
    result.errors++;
  }

  return result;
}

/**
 * Clean up old proxy_logs based on retention settings.
 * Uses the same retention period as call_logs (30 days default).
 */
export async function cleanupProxyLogs(): Promise<CleanupResult> {
  const retention = getRetentionSettings();

  const retentionDays = retention.callLogs;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result: CleanupResult = { deleted: 0, errors: 0 };

  try {
    await deleteFromTableBeforeInBatches(
      { table: "proxy_logs", column: "timestamp", cutoff: "iso" },
      cutoffISO,
      { progress: result }
    );

    console.log(`[Cleanup] Deleted ${result.deleted} proxy_logs older than ${retentionDays} days`);
  } catch (err: unknown) {
    console.error("[Cleanup] Error cleaning proxy_logs:", err);
    result.errors++;
  }

  return result;
}

/**
 * Prune lease and provider-reset history older than the call-log retention window.
 * `ended_at` is NULL while a lease is ACTIVE, so `ended_at < cutoff` never matches a
 * live lease. A quota window is history once its reset time is past the cutoff.
 * shortcut: no retention setting of their own; add one if operators ask for it.
 */
export async function cleanupLeaseAndResetHistory(): Promise<{
  exclusiveConnectionLeases: CleanupResult;
  providerQuotaResetEvents: CleanupResult;
}> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - getRetentionSettings().callLogs);
  const cutoffISO = cutoffDate.toISOString();
  const targets = [
    ["exclusiveConnectionLeases", "exclusive_connection_leases", "ended_at"],
    ["providerQuotaResetEvents", "provider_quota_reset_events", "window_resets_at"],
  ] as const;
  const out = {} as Record<(typeof targets)[number][0], CleanupResult>;
  for (const [key, table, column] of targets) {
    const result: CleanupResult = { deleted: 0, errors: 0 };
    try {
      await deleteFromTableBeforeInBatches({ table, column, cutoff: "iso" }, cutoffISO, {
        progress: result,
      });
      console.log(`[Cleanup] Deleted ${result.deleted} ${table} older than the retention window`);
    } catch (err: unknown) {
      console.error(`[Cleanup] Error cleaning ${table}:`, err);
      result.errors++;
    }
    out[key] = result;
  }
  return out;
}

// Post-cleanup space reclamation lives in its own module (#12821, kept out of
// this file to stay under the file-size cap) — re-exported for callers/tests.
export {
  reclaimFreedPages,
  type ReclaimFreedPagesOptions,
  type ReclaimFreedPagesResult,
  type ReclaimStopReason,
};
// Backup-directory pruning for the scheduled pass lives in ./cleanup/backupPrune
// (same file-size reason) — re-exported so tests drive the pass's own symbols.
export { pruneDbBackupsOutsideMigrationWindow, resolveReusedPreMigrationSha };

// ──────────────── Background Cleanup Scheduler ────────────────

const CLEANUP_INTERVAL_MS = 6 * 60 * 60 * 1000; // 6 hours
let _cleanupSchedulerTimer: ReturnType<typeof setInterval> | null = null;

/**
 * One scheduled pass: retention cleanup (`runAutoCleanup` already covers
 * proxy_logs), then incremental space reclamation. Exported so tests can drive
 * the exact code path the timers run.
 */
export async function runScheduledCleanupPass(phase: "startup" | "periodic"): Promise<void> {
  const label = phase === "startup" ? "Startup" : "Periodic";
  // Not a retention choice, so it runs with auto-cleanup off too.
  try {
    pruneExpiredDashboardSessions();
  } catch (pruneErr) {
    console.error(`[Cleanup] ${label} removal of expired dashboard sessions failed:`, pruneErr);
  }
  const result = await runAutoCleanup();
  if (result.totalDeleted > 0) {
    console.log(`[Cleanup] ${label} cleanup freed ${result.totalDeleted} rows.`);
  }

  // The prune pauses while a snapshot temp directory exists; drop the ones a killed upgrade left.
  const backupDir = DB_BACKUPS_DIR ?? path.join(DATA_DIR, "db_backups");
  removeStaleSnapshotTemps(backupDir);
  // A copy killed mid-write leaves `db_*.sqlite.tmp` behind; nothing else removes it.
  removeStaleBackupTemps(backupDir);
  await pruneDbBackupsOutsideMigrationWindow();

  // Always run: it also drains pages left over from a previous capped pass or
  // from deletes made outside this scheduler. Costs a few PRAGMA reads when idle.
  try {
    const reclaim = await reclaimFreedPages();
    if (reclaim.stopReason === "error") {
      console.error(
        `[Cleanup] Space reclamation after ${phase} cleanup stopped early ` +
          `(${describeReclaim(reclaim)}): ${reclaim.error}`
      );
    } else if (reclaim.mode !== "skipped") {
      console.log(
        `[Cleanup] Space reclamation after ${phase} cleanup: ${describeReclaim(reclaim)}.`
      );
    }
  } catch (reclaimErr) {
    console.error(`[Cleanup] Space reclamation after ${phase} cleanup failed:`, reclaimErr);
  }

  // Independent of retention settings; runs after migrations, never on a request path.
  maintainSqlitePlannerStats();
}
/**
 * Start the background cleanup scheduler. Runs cleanup on startup and then
 * every 6 hours, then reclaims freed pages incrementally (never a blocking
 * full VACUUM — see the reclamation section above and #12821).
 *
 * Without the cleanup itself, tables grow unboundedly (compression_analytics
 * 600K+ rows, usage_history 250K+ rows) causing 1.4GB+ SQLite files and
 * 3-8GB RSS from better-sqlite3 memory mapping.
 */
export function startCleanupScheduler(): void {
  if (_cleanupSchedulerTimer) return;

  if (isBackgroundServicesDisabled()) {
    console.log(
      "[Cleanup] Background cleanup scheduler disabled (OMNIROUTE_DISABLE_BACKGROUND_SERVICES)."
    );
    return;
  }

  // Run cleanup 30s after startup (let the server initialize first).
  setTimeout(async () => {
    try {
      await runScheduledCleanupPass("startup");
    } catch (err) {
      console.error("[Cleanup] Startup cleanup failed:", err);
    }
  }, 30_000);

  // Schedule periodic cleanup every 6 hours.
  _cleanupSchedulerTimer = setInterval(async () => {
    try {
      await runScheduledCleanupPass("periodic");
    } catch (err) {
      console.error("[Cleanup] Periodic cleanup failed:", err);
    }
  }, CLEANUP_INTERVAL_MS);

  // Don't keep the process alive solely for cleanup.
  if (_cleanupSchedulerTimer && typeof _cleanupSchedulerTimer.unref === "function") {
    _cleanupSchedulerTimer.unref();
  }

  console.log("[Cleanup] Background cleanup scheduler started (every 6 hours).");
}

/**
 * Stop the background cleanup scheduler (for tests).
 */
export function stopCleanupScheduler(): void {
  if (_cleanupSchedulerTimer) {
    clearInterval(_cleanupSchedulerTimer);
    _cleanupSchedulerTimer = null;
  }
}
