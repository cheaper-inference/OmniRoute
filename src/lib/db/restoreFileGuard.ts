import { tryOpenSync } from "./adapters/driverFactory";
import type { SqliteAdapter } from "./adapters/types";
import { isDbFileInUse } from "./dbFileUsers";
import { closeAuxiliaryDbConnections } from "./stateReset";

export class DbFileInUseError extends Error {
  constructor(localWork = false) {
    super(
      localWork
        ? "Database work is still running. Retry after it completes."
        : "Database use detected. Stop other processes using this data directory, then retry. " +
            "This check can miss processes that have opened the file without querying it, " +
            "or that open it after the last check. Stop them even if no warning appears."
    );
    this.name = "DbFileInUseError";
  }
}

function isSqliteBusy(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const { code, errcode } = error as { code?: unknown; errcode?: unknown };
  if (typeof errcode === "number") return (errcode & 0xff) === 5;
  return typeof code === "string" && (code === "SQLITE_BUSY" || code.startsWith("SQLITE_BUSY_"));
}

function readJournalMode(db: SqliteAdapter): unknown {
  try {
    return db.pragma("journal_mode", { simple: true });
  } catch (error) {
    if (isSqliteBusy(error)) throw new DbFileInUseError();
    throw error;
  }
}

function checkWalDb(db: SqliteAdapter) {
  if (db.driver === "sql.js" || readJournalMode(db) !== "wal") return;
  if (isDbFileInUse() || db.inTransaction) throw new DbFileInUseError(true);
  closeAuxiliaryDbConnections();

  // In WAL mode BEGIN IMMEDIATE alone only excludes another writer. In EXCLUSIVE
  // locking mode, starting the transaction also needs exclusive access to the
  // database file, which an idle peer that has used the WAL can prevent. Do not
  // switch the persistent journal mode just to check: interruption between DELETE
  // and WAL could otherwise leave the live file in rollback-journal mode.
  const locking = db.pragma("locking_mode", { simple: true });
  // Any holder means refusal, so do not wait for it: the native drivers wait
  // synchronously, which would stall every request on the warm main handle.
  const busyTimeout = Number(db.pragma("busy_timeout", { simple: true })) || 0;
  try {
    db.pragma("busy_timeout = 0");
    db.pragma("locking_mode = EXCLUSIVE");
    db.immediate(() => {});
  } catch (error) {
    if (isSqliteBusy(error)) throw new DbFileInUseError();
    throw error;
  } finally {
    // Release the lock even if the timeout cannot be restored, and the reverse.
    try {
      if (locking !== "exclusive") {
        db.pragma("locking_mode = NORMAL");
        // The next access releases the exclusive lock on the already-warm handle.
        db.pragma("page_count", { simple: true });
      }
    } finally {
      db.pragma(`busy_timeout = ${busyTimeout}`);
    }
  }
}

/**
 * Best-effort only: a peer with an open file but no SQL yet may not hold a lock;
 * a peer can also open it after the last check. Stop other processes before restore.
 * Use the main handle before the safety copy, then a temporary handle after it closes.
 */
export function assertDbFileReplaceable(
  sqliteFile: string,
  main: SqliteAdapter | null,
  requireNative = false
) {
  const db = main ?? tryOpenSync(sqliteFile, { fileMustExist: true, timeout: 0 });
  if (!db) {
    if (requireNative)
      throw new Error("Could not open the database to check for other connections.");
    return; // No native driver (e.g. sql.js): retain the existing restore behaviour.
  }
  try {
    checkWalDb(db);
  } finally {
    if (!main) db.close({ checkpoint: false });
  }
}
