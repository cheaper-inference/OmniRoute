import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { startDatabase } from "../_helpers/startDatabase.ts";

// A database that lost its migration ledger is refused by the pending-migrations check. Every
// refused start, and every request to the server that stayed up after it, saved one more full copy
// of that database: the copy is named after its contents, and each open changes SQLite's schema
// counter, so no copy was ever found again.

const MIGRATIONS = path.resolve(import.meta.dirname, "../../../src/lib/db/migrations");

function tempDir(t: test.TestContext, name: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `omniroute-${name}-`));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  return dir;
}

/** A finished install with one setting of its own, and no copies. */
function installedDatabase(t: test.TestContext): { dataDir: string; file: string } {
  const dataDir = tempDir(t, "refused-upgrade");
  assert.equal(startDatabase(dataDir).error, null);
  const file = path.join(dataDir, "storage.sqlite");
  execSql(file, "INSERT INTO key_value (namespace, key, value) VALUES ('t', 'k', 'mine')");
  assert.deepEqual(copies(dataDir), []);
  return { dataDir, file };
}

function copies(dataDir: string): string[] {
  const dir = path.join(dataDir, "db_backups");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith("_pre-migration.sqlite"))
    .map((name) => path.join(dir, name));
}

function execSql(file: string, sql: string): void {
  const db = new DatabaseSync(file);
  db.exec(sql);
  db.close();
}

test("a refused upgrade does not copy the database", (t) => {
  const { dataDir, file } = installedDatabase(t);
  execSql(file, "DROP TABLE _omniroute_migrations");
  for (const attempt of [1, 2]) {
    const { error } = startDatabase(dataDir);
    assert.match(error ?? "", /pending migrations on an existing database/, `start ${attempt}`);
    assert.deepEqual(copies(dataDir), [], `start ${attempt}`);
  }
});

test("an upgrade that fails in the middle leaves a copy from before it", (t) => {
  const { dataDir } = installedDatabase(t);
  const migrations = tempDir(t, "failing-migrations");
  for (const file of fs.readdirSync(MIGRATIONS)) {
    fs.copyFileSync(path.join(MIGRATIONS, file), path.join(migrations, file));
  }
  fs.writeFileSync(path.join(migrations, "998_first.sql"), "CREATE TABLE half_done (id TEXT);\n");
  fs.writeFileSync(path.join(migrations, "999_second.sql"), "SELECT * FROM stop_here;\n");

  const { error } = startDatabase(dataDir, { OMNIROUTE_MIGRATIONS_DIR: migrations });
  assert.match(error ?? "", /stop_here/);

  const untouched = copies(dataDir).filter((file) => {
    const db = new DatabaseSync(file, { readOnly: true });
    const mine = db.prepare("SELECT value FROM key_value WHERE namespace = 't'").get();
    const halfDone = db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'half_done'").get();
    db.close();
    return mine?.value === "mine" && halfDone === undefined;
  });
  assert.equal(untouched.length, 1);
});
