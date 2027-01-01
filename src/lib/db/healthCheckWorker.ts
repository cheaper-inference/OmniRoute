import { tryOpenSync } from "./adapters/driverFactory";
import { runDbHealthCheck, notePagerCorruption } from "./healthCheck";
import { createManagedDbBackup } from "./managedBackup";
import { getAutoVacuumModeForDb } from "./optimizationSettings";
import type { DbHealthJob, DbVacuumJob, DbVacuumReply } from "./healthCheckRunner";

const CHECKPOINT_RETRY_MS = 250;
const CHECKPOINT_ATTEMPTS = 240;

function runHealthJob(job: DbHealthJob): void {
  let db: ReturnType<typeof tryOpenSync> = null;
  try {
    db = tryOpenSync(job.filePath, {
      fileMustExist: true,
      readonly: !job.autoRepair,
      timeout: 5000,
    });
    if (!db) throw new Error("Native database driver unavailable");
    if (job.pagerCorruption)
      notePagerCorruption(job.pagerCorruption.source, job.pagerCorruption.message);
    const connection = db;
    const options = {
      skipIntegrityCheck: job.skipIntegrityCheck,
      expectedSchemaVersion: "1",
    };
    let result = runDbHealthCheck(connection, { ...options, autoRepair: false });
    if (job.autoRepair && result.issues.length > 0) {
      // VACUUM INTO cannot run inside a transaction. Snapshot first, then
      // re-check under a write lock so concurrent edits cannot be overwritten.
      if (!createManagedDbBackup(connection, "health-check-repair", job.backupDir)) {
        throw new Error("Database health repair backup failed");
      }
      const isIntegrityIssue = (issue: (typeof result.issues)[number]) =>
        issue.type === "integrity_check_failed";
      const integrityIssues = result.issues.filter(isIntegrityIssue);
      connection.immediate(() => {
        // Keep the first scan's integrity result: a second full scan here would
        // hold the write lock for as long as it takes to read the whole file.
        result = runDbHealthCheck(connection, {
          ...options,
          skipIntegrityCheck: true,
          autoRepair: true,
          createBackupBeforeRepair: () => true,
        });
      });
      result.issues = [
        ...integrityIssues,
        ...result.issues.filter((issue) => !isIntegrityIssue(issue)),
      ];
      result.isHealthy = result.issues.length === 0;
      result.backupCreated = true;
    }
    result.autoRepair = job.autoRepair;
    connection.close();
    db = null;
    process.send?.(result, () => {
      process.disconnect();
    });
  } catch {
    try {
      db?.close();
    } catch {
      /* Preserve the diagnostic failure. */
    }
    process.exitCode = 1;
    if (process.connected) process.disconnect();
  }
}

function sqliteErrorCode(error: unknown): string {
  const { code, errcode } = (error ?? {}) as { code?: unknown; errcode?: unknown };
  // better-sqlite3 and bun:sqlite name the code; node:sqlite only has the numeric one.
  if (typeof code === "string" && /^SQLITE_[A-Z_]{1,60}$/.test(code)) return code;
  return typeof errcode === "number" ? `SQLite error ${errcode}` : "unknown error";
}

function vacuum(job: DbVacuumJob): void {
  const db = tryOpenSync(job.filePath, { fileMustExist: true, timeout: 5000 });
  if (!db) throw new Error("Native database driver unavailable");
  try {
    // In WAL mode VACUUM can change auto_vacuum, but not page_size.
    if (job.autoVacuum) db.pragma(`auto_vacuum = ${job.autoVacuum}`);
    db.exec("VACUUM");
    if (job.autoVacuum && getAutoVacuumModeForDb(db) !== job.autoVacuum) {
      throw new Error("auto_vacuum did not change");
    }
    // The whole rebuilt file is in the WAL now. Copy it back here, waiting out short readers, so
    // that no commit on the server's event loop has to.
    for (let attempt = 0; attempt < CHECKPOINT_ATTEMPTS; attempt++) {
      const [row] = db.pragma("wal_checkpoint(PASSIVE)") as Array<{
        busy: number;
        log: number;
        checkpointed: number;
      }>;
      if (row.busy === 0 && row.log === row.checkpointed) break;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, CHECKPOINT_RETRY_MS);
    }
  } finally {
    db.close();
  }
}

function runVacuumJob(job: DbVacuumJob): void {
  let reply: DbVacuumReply = { vacuumed: true };
  try {
    vacuum(job);
  } catch (error) {
    reply = { vacuumed: false, error: sqliteErrorCode(error) };
    process.exitCode = 1;
  }
  process.send?.(reply, () => process.disconnect());
}

process.once("message", (job: DbHealthJob | DbVacuumJob) => {
  if ("vacuum" in job) runVacuumJob(job);
  else runHealthJob(job);
});
