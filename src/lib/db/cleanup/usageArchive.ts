/**
 * Archive-then-delete pass for expired usage_history rows, shared by the scheduled
 * retention job (`../cleanup.ts`) and the boot-time retention pass
 * (`@/lib/compliance`).
 *
 * @module lib/db/cleanup/usageArchive
 */
import { getDbInstance } from "../core";
import { rollupUsageHistoryBeforeDate } from "@/lib/usage/aggregateHistory";
import { deleteWholeDaysBefore, type DeleteProgress } from "./usagePurge";

/** Where the next pass stops: the end of the oldest remaining day, or the cutoff. */
function nextPassBoundary(oldestTimestamp: unknown, cutoffDate: string): string | null {
  if (typeof oldestTimestamp !== "string") return null;
  const dayStart = Date.parse(`${oldestTimestamp.slice(0, 10)}T00:00:00Z`);
  // A value that does not start with a date cannot be split by day: take all of it.
  const nextDay = Number.isFinite(dayStart)
    ? new Date(dayStart + 86_400_000).toISOString().slice(0, 10)
    : cutoffDate;
  return nextDay < cutoffDate ? nextDay : cutoffDate;
}

/**
 * Roll up and delete every usage_history row before `cutoffDate` (YYYY-MM-DD), one UTC
 * day per pass, oldest first.
 *
 * Every day is rolled up into the daily summaries and then deleted, with the purge mark
 * recorded, before the next day starts. A pass holds one day of rows instead of the whole
 * backlog, and a run that stops part way keeps the days it finished: the next run resumes
 * at the first day left.
 *
 * rollupUsageHistoryBeforeDate reports its errors in the result rather than throwing. On
 * an error nothing more is deleted, so raw rows that were never aggregated are not lost,
 * and the call resolves with the error count. A failed delete throws. `progress.deleted`
 * always holds the rows already deleted.
 *
 * The cutoff comes from the caller: this does not read retention settings.
 */
export async function archiveAndDeleteUsageHistoryBefore(
  cutoffDate: string,
  progress: DeleteProgress
): Promise<{ rollupErrors: number }> {
  const oldest = getDbInstance().prepare(
    "SELECT MIN(timestamp) AS t FROM usage_history WHERE timestamp < ?"
  );
  for (;;) {
    const row = oldest.get(cutoffDate) as { t?: unknown } | undefined;
    const passBefore = nextPassBoundary(row?.t, cutoffDate);
    if (passBefore === null) return { rollupErrors: 0 };

    const rollup = await rollupUsageHistoryBeforeDate(passBefore);
    if (rollup.errors > 0) {
      console.error(
        "[Cleanup] Aborting usage_history deletion because the pre-delete rollup failed."
      );
      return { rollupErrors: rollup.errors };
    }

    // Same day boundary as the rollup above. One whole day per statement, not
    // fixed-size batches: the rollup overwrites a day's summary from the raw
    // rows left, so an interrupted run must never leave part of a day.
    await deleteWholeDaysBefore("usage_history", "timestamp", passBefore, progress);
  }
}
