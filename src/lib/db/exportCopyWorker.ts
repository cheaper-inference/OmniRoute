import fs from "node:fs";
import { openDatabaseAsync } from "./adapters/driverFactory";
import { SYSTEM_API_KEY_SOURCE } from "./apiKeys/systemKey";

// Only touches the private staged file, never the live database.
async function scrubCopy(filePath: string, marker: string): Promise<void> {
  const db = await openDatabaseAsync(filePath, { fileMustExist: true });
  const persistedCopy = db.driver === "sql.js" ? `${filePath}.scrubbed` : null;
  try {
    const journalMode = db.pragma("journal_mode = DELETE", { simple: true });
    if (journalMode !== "delete" && !(persistedCopy && journalMode === "memory")) {
      throw new Error("Could not disable WAL on the database export copy");
    }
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

process.once("message", async ({ filePath, marker }: { filePath: string; marker: string }) => {
  try {
    await scrubCopy(filePath, marker);
    process.send?.("scrubbed", () => process.disconnect?.());
  } catch (error) {
    process.exitCode = 1;
    process.send?.({ sqliteCode: sqliteErrorCode(error) }, () => process.disconnect?.());
  }
});
