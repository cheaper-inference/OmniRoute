import { isBusyError } from "@omniroute/open-sse/utils/activeVacuum.ts";
import { tryOpenSync } from "../adapters/driverFactory";
import type { SqliteAdapter } from "../adapters/types";
import { migrationConsole as console } from "./logger";

/** How long a process waits for another one that is alive and still migrating. */
export const MIGRATION_LOCK_WAIT_MS = 10 * 60_000;
const RETRY_MS = 1_000;
const LOG_EVERY_MS = 30_000;

export function migrationLockPath(sqliteFile: string): string {
  return `${sqliteFile}.migration-lock`;
}

/** Never throws: the database work is done by now, and exiting frees the lock anyway. */
function closeLock(lock: SqliteAdapter): void {
  try {
    lock.exec("ROLLBACK");
  } catch {
    // The lock was not held.
  }
  try {
    lock.close({ checkpoint: false });
  } catch {
    // Already closed.
  }
}

/**
 * Let one process at a time migrate a database, and make the others wait for it.
 *
 * The runner commits each migration on its own, so the writer lock of the database itself is
 * free between two of them and cannot cover the whole upgrade. This lock is an empty SQLite
 * file next to the database, held in an open transaction: the operating system drops it when
 * its owner exits or is killed, so nothing is left to clean up and the next process continues
 * from the last committed migration. The file stays, because removing it would let a waiter
 * and a newcomer lock two different files.
 *
 * Returns the release function. When the lock file cannot be used at all, the upgrade goes on
 * without it.
 */
export function acquireMigrationLock(
  sqliteFile: string,
  waitMs: number = MIGRATION_LOCK_WAIT_MS
): () => void {
  const lockPath = migrationLockPath(sqliteFile);
  const lock = tryOpenSync(lockPath);
  if (!lock) return () => {};

  const deadline = Date.now() + waitMs;
  // The first try does not wait, so that a wait is announced before it starts.
  let busyTimeoutMs = 0;
  let nextLogAt = 0;
  for (;;) {
    try {
      lock.pragma(`busy_timeout = ${busyTimeoutMs}`);
      lock.exec("BEGIN EXCLUSIVE");
      return () => closeLock(lock);
    } catch (error: unknown) {
      if (!isBusyError(error)) {
        closeLock(lock);
        const message = error instanceof Error ? error.message : String(error);
        console.warn(`[Migration] Continuing without the migration lock ${lockPath}: ${message}`);
        return () => {};
      }
    }

    const remainingMs = deadline - Date.now();
    if (remainingMs <= 0) {
      closeLock(lock);
      throw new Error(
        `[Migration] Another OmniRoute process has been updating ${sqliteFile} for more than ` +
          `${Math.round(waitMs / 1000)} seconds. Stop the other OmniRoute processes that use ` +
          `this data directory, then start again. The database was left as it is.`
      );
    }
    if (Date.now() >= nextLogAt) {
      console.warn(
        `[Migration] Another OmniRoute process is updating this database; waiting for it to finish.`
      );
      nextLogAt = Date.now() + LOG_EVERY_MS;
    }
    busyTimeoutMs = Math.min(RETRY_MS, remainingMs);
  }
}
