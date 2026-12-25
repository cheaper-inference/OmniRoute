// Test-only: a migrated "template" SQLite database, built once per test process and copied
// into a test's DATA_DIR instead of migrating a brand-new database every time.
//
// Why: many unit files reset storage before every test (close the singleton, wipe the
// DATA_DIR, recreate it). The next getDbInstance() then finds no storage.sqlite and runs
// the whole migration chain again, which takes seconds per test on a busy runner. Copying
// an already-migrated file is a few milliseconds, and getDbInstance() treats the copy as
// an existing database whose migrations are all applied (its no-op, read-only path).
//
// Usage, right after the file wipes and recreates its DATA_DIR (DB closed, dir empty):
//
//   const core = await import("../../src/lib/db/core.ts");
//   ...
//   fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
//   seedDataDirFromTemplate(core, TEST_DATA_DIR);
//
// The first call in a process builds the template by letting the real getDbInstance()
// migrate a fresh database in that DATA_DIR (so the template is exactly what the test would
// have got), closes it, and keeps a copy. Later calls only copy. No production code is
// involved: nothing here is imported outside tests.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DB_FILE = "storage.sqlite";

/** The slice of src/lib/db/core.ts the helper needs (passed in: see the file header). */
export type DbCoreLike = {
  SQLITE_FILE: string | null;
  getDbInstance: () => unknown;
  resetDbInstance: () => void;
};

let templateDir: string | null = null;

function removeQuietly(target: string): void {
  try {
    fs.rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {
    // Best-effort: a leftover temp dir must never fail a test.
  }
}

/** Copy the main file and, when present and non-empty, its WAL. The -shm is never copied:
 *  SQLite rebuilds it, and a stale one next to a different WAL is the unsafe combination. */
function copyDbFiles(fromDir: string, toDir: string): void {
  fs.copyFileSync(path.join(fromDir, DB_FILE), path.join(toDir, DB_FILE));
  const wal = path.join(fromDir, `${DB_FILE}-wal`);
  if (fs.existsSync(wal) && fs.statSync(wal).size > 0) {
    fs.copyFileSync(wal, path.join(toDir, `${DB_FILE}-wal`));
  }
}

function isCoreDataDir(core: DbCoreLike, dataDir: string): boolean {
  const expected = path.join(path.resolve(dataDir), DB_FILE);
  return !!core.SQLITE_FILE && path.resolve(core.SQLITE_FILE) === expected;
}

function buildTemplate(core: DbCoreLike, dataDir: string): string {
  const before = new Set(fs.readdirSync(dataDir));
  core.getDbInstance();
  // resetDbInstance() checkpoints with TRUNCATE and closes the only connection, so the
  // main file holds every page; copyDbFiles() still carries a WAL over if one survived.
  core.resetDbInstance();

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-template-"));
  copyDbFiles(dataDir, dir);
  process.on("exit", () => removeQuietly(dir));

  // Leave the DATA_DIR as the caller handed it over, plus the database: drop anything else
  // the first open created (backup dirs, -shm, an empty -wal).
  for (const entry of fs.readdirSync(dataDir)) {
    if (!before.has(entry) && entry !== DB_FILE) removeQuietly(path.join(dataDir, entry));
  }
  const wal = path.join(dataDir, `${DB_FILE}-wal`);
  if (!fs.existsSync(path.join(dir, `${DB_FILE}-wal`))) removeQuietly(wal);
  return dir;
}

/**
 * Put a fully migrated database into `dataDir`, the DATA_DIR the DB module was loaded with,
 * with the DB closed and no storage.sqlite in it yet. Each call gets its own copy, so writes
 * never leak between tests. Returns true when it seeded.
 *
 * It is an optimisation only: whenever seeding could change what the test sees, it does
 * nothing and returns false, and the next getDbInstance() migrates the dir as before. That
 * covers a dir the DB module does not point at (DATA_DIR set after core.ts loaded, or
 * `--test-isolation=none`, where one core.ts serves every file), a dir that already holds a
 * database, and OMNIROUTE_MIGRATIONS_DIR (another migration set means another schema).
 */
export function seedDataDirFromTemplate(core: DbCoreLike, dataDir: string): boolean {
  if (!isCoreDataDir(core, dataDir)) return false;
  if (fs.existsSync(path.join(dataDir, DB_FILE))) return false;
  if (process.env.OMNIROUTE_MIGRATIONS_DIR) return false;
  fs.mkdirSync(dataDir, { recursive: true });
  if (!templateDir) {
    templateDir = buildTemplate(core, dataDir);
    return true;
  }
  copyDbFiles(templateDir, dataDir);
  return true;
}

/** Path of this process's template file, or null before the first seed (for tests). */
export function getDbTemplateFile(): string | null {
  return templateDir ? path.join(templateDir, DB_FILE) : null;
}
