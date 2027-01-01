import fs from "fs";
import path from "path";
import { tryOpenSync } from "./adapters/driverFactory";
import type { SqliteAdapter } from "./adapters/types";
import { listBackupIds, resolveBackupFile } from "./backupPaths";

const MIGRATION_LEDGER = "_omniroute_migrations";

/**
 * Rename a database together with its write-ahead log. The log can hold the newest commits, and
 * SQLite would replay it over any other database later put under the old name.
 */
export function renameDatabase(from: string, to: string): void {
  fs.renameSync(from, to);
  for (const suffix of ["-wal", "-shm"]) {
    try {
      fs.renameSync(from + suffix, to + suffix);
    } catch (error: unknown) {
      if ((error as NodeJS.ErrnoException | null)?.code === "ENOENT") continue;
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[DB] Could not move ${path.basename(from + suffix)}: ${message}`);
    }
  }
}

/**
 * True for an install that stopped in its first migrations: no table has a row, apart from the
 * migration ledger and the setting that migration 006 adds. There is nothing to lose, so it can be
 * migrated from the start. A database that only lost its ledger still has rows, so it never
 * matches and the mass-migration guard keeps protecting it. From migration 013 on, the guard
 * recognizes the schema of an unfinished install by itself.
 */
export function isUnfinishedInstall(db: Pick<SqliteAdapter, "prepare">): boolean {
  try {
    const tables = db
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
      .all() as Array<{ name: string }>;
    return tables.every(({ name }) => {
      if (name === MIGRATION_LEDGER) return true;
      const filter = name === "key_value" ? "WHERE key <> 'detailed_logs_enabled'" : "";
      return !db.prepare(`SELECT 1 FROM "${name.replaceAll('"', '""')}" ${filter} LIMIT 1`).get();
    });
  } catch {
    return false; // a damaged page or a missing extension: it has something in it
  }
}

/** The newest automatic backup that opens and has data: a copy of an empty database is no help. */
function newestUsableBackup(backupDir: string): string | null {
  if (!fs.existsSync(backupDir)) return null;
  const files = listBackupIds(backupDir)
    .flatMap((id) => {
      try {
        const file = resolveBackupFile(backupDir, id);
        return [{ file, time: fs.statSync(file).mtimeMs }];
      } catch {
        return []; // removed or replaced since the folder was listed
      }
    })
    .sort((left, right) => right.time - left.time);
  return files.find(({ file }) => hasData(file))?.file ?? null;
}

function hasData(file: string): boolean {
  let db: SqliteAdapter | null = null;
  try {
    db = tryOpenSync(file, { readonly: true });
    // Reading the schema fails on a damaged file.
    return !!db?.prepare("SELECT 1 FROM sqlite_master").get() && !isUnfinishedInstall(db);
  } catch {
    return false; // an older one may open
  } finally {
    db?.close();
  }
}

/** What to do about a database that could not be read and was kept under another name. */
export function unreadableDatabaseHelp(sqliteFile: string, keptFile: string): string {
  const backupDir = path.join(path.dirname(sqliteFile), "db_backups");
  const backup = newestUsableBackup(backupDir);
  return (
    `OmniRoute could not read your database. Nothing was deleted: it is kept as ${keptFile}. ` +
    (backup
      ? `To get your data back, stop OmniRoute, delete ${sqliteFile} and the -wal and -shm files ` +
        `next to it if they exist, copy ${backup} to ${sqliteFile} and start OmniRoute again. `
      : `There is no usable automatic backup in ${backupDir}. `) +
    `"omniroute restore" lists the backups made with "omniroute backup create". ` +
    `To start with an empty database instead, move the kept file to another folder first.`
  );
}
