import { tryOpenSync } from "./adapters/driverFactory";
import { runDbHealthCheck, notePagerCorruption } from "./healthCheck";
import { createManagedDbBackup } from "./managedBackup";
import type { DbHealthJob } from "./healthCheckRunner";

process.once("message", (job: DbHealthJob) => {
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
});
