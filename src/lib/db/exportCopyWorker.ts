import fs from "node:fs";
import { openDatabaseAsync } from "./adapters/driverFactory";
import type { SqliteAdapter } from "./adapters/types";
import { SYSTEM_API_KEY_SOURCE } from "./apiKeys/systemKey";
import type { ExportCopyJob } from "./exportCopyRunner";

const HISTORY_TABLES = ["usage_history", "call_logs"];

/** A database without one of the tables has nothing to drop there, so it is not an error. */
function dropHistoryRows(db: SqliteAdapter): void {
  const exists = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?");
  for (const table of HISTORY_TABLES) {
    if (exists.get(table)) db.exec(`DELETE FROM ${table}`);
  }
}

// Only touches the private staged file, never the live database.
async function scrubCopy({ filePath, marker, dropHistory }: ExportCopyJob): Promise<void> {
  const db = await openDatabaseAsync(filePath, { fileMustExist: true });
  const persistedCopy = db.driver === "sql.js" ? `${filePath}.scrubbed` : null;
  try {
    const journalMode = db.pragma("journal_mode = DELETE", { simple: true });
    if (journalMode !== "delete" && !(persistedCopy && journalMode === "memory")) {
      throw new Error("Could not disable WAL on the database export copy");
    }
    // Before secure_delete, which would zero every freed page: VACUUM drops them anyway.
    if (dropHistory) dropHistoryRows(db);
    db.pragma("secure_delete = ON");

    // The row-specific marker satisfies UNIQUE(key). Keeping the original key_hash
    // makes the marker unusable as a credential, including after an import.
    db.prepare("UPDATE api_keys SET key = ? || id, key_prefix = '' WHERE source = ?").run(
      marker,
      SYSTEM_API_KEY_SOURCE
    );
    // Rebuild the file to discard stale bytes in freed pages and indexes.
    db.exec("VACUUM");
    // The WASM adapter's close is best-effort. Its backup propagates write errors.
    if (persistedCopy) await db.backup(persistedCopy);
  } finally {
    db.close();
  }

  if (persistedCopy) fs.renameSync(persistedCopy, filePath);
  if (["-wal", "-shm", "-journal"].some((suffix) => fs.existsSync(`${filePath}${suffix}`))) {
    throw new Error("Database export copy has unexpected journal files");
  }
}

/** Only the code leaves the worker: SQLite messages can carry paths or stored values. */
function sqliteErrorCode(error: unknown): string | number | null {
  const { code, errcode } = (error ?? {}) as { code?: unknown; errcode?: unknown };
  // better-sqlite3 and bun:sqlite name the code; node:sqlite only has the numeric one.
  if (typeof code === "string" && /^SQLITE_[A-Z_]{1,60}$/.test(code)) return code;
  return typeof errcode === "number" ? errcode : null;
}

process.once("message", async (job: ExportCopyJob) => {
  try {
    await scrubCopy(job);
    process.send?.("scrubbed", () => process.disconnect?.());
  } catch (error) {
    process.exitCode = 1;
    process.send?.({ sqliteCode: sqliteErrorCode(error) }, () => process.disconnect?.());
  }
});
