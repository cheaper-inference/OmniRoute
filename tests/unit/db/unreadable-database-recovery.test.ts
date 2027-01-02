import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { isUnfinishedInstall, renameDatabase } from "../../../src/lib/db/unreadableDatabase.ts";
import { startDatabase } from "../_helpers/startDatabase.ts";

// Two first-start failures ended in the same misleading message, "Detected N pending migrations on
// an existing database", with the advice to set OMNIROUTE_MAX_PENDING_MIGRATIONS=0:
// - an unreadable database was kept under another name and an empty one took its place, so
//   following the advice opened an OmniRoute without providers or keys;
// - an install stopped in its first migrations could not be opened again.

const MIGRATIONS = path.resolve(import.meta.dirname, "../../../src/lib/db/migrations");
const MASS_GUARD = /pending migrations on an existing database/;
const BYPASS = /OMNIROUTE_MAX_PENDING_MIGRATIONS/;

function makeDataDir(t: test.TestContext): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-unreadable-db-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  return dir;
}

const database = (dataDir: string) => path.join(dataDir, "storage.sqlite");
const kept = (dataDir: string) =>
  fs.readdirSync(dataDir).filter((name) => name.startsWith("storage.sqlite.probe-failed-"));

function execSql(file: string, sql: string): void {
  const db = new DatabaseSync(file);
  db.exec(sql);
  db.close();
}

/** An install stopped early: the tables, the first migrations in the ledger, and no other rows. */
function stopInstall(t: test.TestContext, dataDir: string, applied = 1): void {
  const migrations = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-stopped-migrations-"));
  t.after(() => fs.rmSync(migrations, { recursive: true, force: true }));
  for (const file of fs.readdirSync(MIGRATIONS).sort().slice(0, applied)) {
    fs.copyFileSync(path.join(MIGRATIONS, file), path.join(migrations, file));
  }
  const next = String(applied + 1).padStart(3, "0");
  fs.writeFileSync(path.join(migrations, `${next}_stop.sql`), "SELECT * FROM stop_here;\n");
  const stopped = startDatabase(dataDir, { OMNIROUTE_MIGRATIONS_DIR: migrations });
  assert.match(stopped.error ?? "", /stop_here/);
  fs.rmSync(path.join(dataDir, "db_backups"), { recursive: true, force: true });
}

const damaged = Buffer.alloc(8192, "not a database ");

test("an unreadable database is kept, named in the error, and not replaced by an empty one", (t) => {
  const dataDir = makeDataDir(t);
  fs.writeFileSync(database(dataDir), damaged);
  const backups = path.join(dataDir, "db_backups");
  fs.mkdirSync(backups);
  // Newest first: a damaged copy, a copy of an empty database, and one with data.
  const good = path.join(backups, "db_2026-12-29T10-00-00-000Z_pre-write.sqlite");
  const table = "CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT);";
  const copies: Array<[string, string | null]> = [
    [good, `${table} INSERT INTO key_value VALUES ('t', 'k', 'v');`],
    [path.join(backups, `db_state-${"0".repeat(64)}_pre-migration.sqlite`), table],
    [path.join(backups, "db_2026-12-31T10-00-00-000Z_pre-write.sqlite"), null],
  ];
  for (const [day, [file, sql]] of copies.entries()) {
    if (sql === null) fs.writeFileSync(file, damaged);
    else execSql(file, sql);
    const time = new Date(Date.UTC(2026, 11, 29 + day));
    fs.utimesSync(file, time, time);
  }
  const before = fs.readdirSync(backups).sort();

  for (const attempt of [1, 2, 3]) {
    const { error } = startDatabase(dataDir);
    assert.ok(error, `start ${attempt} must fail`);
    const [name, ...others] = kept(dataDir);
    assert.deepEqual(others, [], "one kept database, not one per start");
    assert.ok(name && error.includes(path.join(dataDir, name)), error);
    assert.match(error, /Nothing was deleted/);
    assert.ok(error.includes(`copy ${good} to `), error);
    assert.doesNotMatch(error, MASS_GUARD);
    assert.doesNotMatch(error, BYPASS);
    assert.deepEqual(fs.readFileSync(path.join(dataDir, name)), damaged);
    assert.equal(fs.existsSync(database(dataDir)), false, "no empty database in its place");
    assert.deepEqual(fs.readdirSync(backups).sort(), before, "a failed start adds no copy");
  }
});

test("the steps in the error bring the data back", (t) => {
  const dataDir = makeDataDir(t);
  assert.equal(startDatabase(dataDir).error, null);
  execSql(
    database(dataDir),
    "INSERT INTO key_value (namespace, key, value) VALUES ('t', 'k', 'from-backup')"
  );
  const backup = path.join(dataDir, "db_backups", "db_2026-12-31T10-00-00-000Z_pre-write.sqlite");
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.copyFileSync(database(dataDir), backup);

  // The write-ahead log of the damaged database must not be replayed over the restored copy.
  const writer = new DatabaseSync(database(dataDir));
  writer.exec("UPDATE key_value SET value = 'from-old-log' WHERE namespace = 't'");
  const log = fs.readFileSync(`${database(dataDir)}-wal`);
  writer.close();
  fs.writeFileSync(database(dataDir), damaged);
  fs.writeFileSync(`${database(dataDir)}-wal`, log);
  assert.ok(log.length > 0);

  assert.match(startDatabase(dataDir).error ?? "", /Nothing was deleted/);
  assert.equal(fs.existsSync(`${database(dataDir)}-wal`), false);
  const keptLog = kept(dataDir).find((name) => name.endsWith("-wal"));
  assert.ok(keptLog, "the log stays with the database it belongs to");

  fs.copyFileSync(backup, database(dataDir));
  assert.equal(startDatabase(dataDir).error, null);
  const db = new DatabaseSync(database(dataDir), { readOnly: true });
  const row = db.prepare("SELECT value FROM key_value WHERE namespace = 't'").get();
  db.close();
  assert.equal(row?.value, "from-backup");
});

/** A file that cannot be moved to `target`: a folder with something in it is in the way. */
function blockRename(target: string): void {
  fs.mkdirSync(target);
  fs.writeFileSync(path.join(target, "in-the-way"), "");
}

test("a kept database does not come back without its write-ahead log", (t) => {
  const dataDir = makeDataDir(t);
  assert.equal(startDatabase(dataDir).error, null);
  const keptFile = `${database(dataDir)}.probe-failed-${Date.UTC(2026, 11, 31)}`;
  const writer = new DatabaseSync(database(dataDir));
  writer.exec("INSERT INTO key_value (namespace, key, value) VALUES ('t', 'k', 'newest')");
  // The newest write is only in the log.
  fs.copyFileSync(database(dataDir), keptFile);
  fs.copyFileSync(`${database(dataDir)}-wal`, `${keptFile}-wal`);
  writer.close();
  for (const suffix of ["", "-wal", "-shm"]) {
    fs.rmSync(database(dataDir) + suffix, { force: true });
  }

  blockRename(`${database(dataDir)}-wal`);
  assert.ok(startDatabase(dataDir).error?.includes(keptFile), "the error names the kept database");
  assert.ok(fs.existsSync(keptFile) && fs.existsSync(`${keptFile}-wal`), "both stay together");
  assert.equal(fs.existsSync(database(dataDir)), false);

  fs.rmSync(`${database(dataDir)}-wal`, { recursive: true });
  assert.equal(startDatabase(dataDir).error, null);
  const db = new DatabaseSync(database(dataDir), { readOnly: true });
  const row = db.prepare("SELECT value FROM key_value WHERE namespace = 't'").get();
  db.close();
  assert.equal(row?.value, "newest");
});

test("a database that cannot be moved stays whole under its name", (t) => {
  const from = database(makeDataDir(t));
  for (const blocked of ["", "-wal", "-shm"]) {
    for (const suffix of ["", "-wal", "-shm"]) fs.writeFileSync(from + suffix, `file${suffix}`);
    const to = `${from}.probe-failed-${blocked.length}`;
    blockRename(to + blocked);
    assert.throws(() => renameDatabase(from, to));
    for (const suffix of ["", "-wal", "-shm"]) {
      assert.equal(fs.readFileSync(from + suffix, "utf8"), `file${suffix}`, `blocked: ${blocked}`);
    }
  }
});

test("a backup with a damaged page is not recommended", (t) => {
  const dataDir = makeDataDir(t);
  fs.writeFileSync(database(dataDir), damaged);
  const backups = path.join(dataDir, "db_backups");
  fs.mkdirSync(backups);
  const older = path.join(backups, "db_2026-12-29T10-00-00-000Z_pre-write.sqlite");
  const newer = path.join(backups, "db_2026-12-30T10-00-00-000Z_pre-write.sqlite");
  for (const [day, file] of [older, newer].entries()) {
    execSql(
      file,
      `CREATE TABLE notes (body TEXT);
       WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 200)
       INSERT INTO notes SELECT printf('%0500d', i) FROM n;`
    );
    if (file === newer) {
      const handle = fs.openSync(file, "r+");
      fs.writeSync(handle, Buffer.alloc(4096, 0xff), 0, 4096, 4096 * 9);
      fs.closeSync(handle);
    }
    const time = new Date(Date.UTC(2026, 11, 29 + day));
    fs.utimesSync(file, time, time);
  }
  const { error } = startDatabase(dataDir);
  assert.ok(error?.includes(`copy ${older} to `), String(error));
});

test("the error names the kept database when the backup folder cannot be listed", (t) => {
  const dataDir = makeDataDir(t);
  fs.writeFileSync(database(dataDir), damaged);
  fs.writeFileSync(path.join(dataDir, "db_backups"), "not a folder");
  const { error } = startDatabase(dataDir);
  assert.ok(error?.includes(path.join(dataDir, kept(dataDir)[0])), String(error));
  assert.match(error, /Nothing was deleted/);
});

test("an install stopped in its first migrations opens on the next start", (t) => {
  // From migration 013 on, the mass-migration guard recognizes the schema by itself.
  for (const applied of [1, 3, 12]) {
    const dataDir = makeDataDir(t);
    stopInstall(t, dataDir, applied);
    const { error, migrations } = startDatabase(dataDir);
    assert.equal(error, null, `stopped after ${applied}`);
    assert.ok(migrations > 100, `${migrations} migrations recorded`);
  }
});

test("a database is not taken for empty when one of its tables cannot be read", () => {
  const unreadable = {
    prepare: (sql: string) => ({
      all: () => [{ name: "provider_connections" }, { name: "vec_memories" }],
      get: () => {
        if (sql.includes("vec_memories")) throw new Error("no such module: vec0");
      },
    }),
  };
  assert.equal(isUnfinishedInstall(unreadable as never), false);
});

test("an empty database next to a kept one names the kept one, however old it is", (t) => {
  const dataDir = makeDataDir(t);
  stopInstall(t, dataDir);
  const old = `${database(dataDir)}.probe-failed-${Date.UTC(2026, 5, 1)}`;
  fs.writeFileSync(old, damaged);

  const { error } = startDatabase(dataDir);
  assert.ok(error?.includes(old), String(error));
  assert.doesNotMatch(error, BYPASS);
  assert.deepEqual(fs.readFileSync(old), damaged);

  fs.renameSync(old, path.join(makeDataDir(t), "kept.sqlite"));
  assert.equal(
    startDatabase(dataDir).error,
    null,
    "moving the kept file away starts an empty database"
  );
});

test("a database with data that lost its migration ledger is still refused", (t) => {
  const dataDir = makeDataDir(t);
  stopInstall(t, dataDir);
  execSql(
    database(dataDir),
    "INSERT INTO key_value (namespace, key, value) VALUES ('t', 'k', 'v')"
  );
  assert.match(startDatabase(dataDir).error ?? "", MASS_GUARD);

  fs.writeFileSync(`${database(dataDir)}.probe-failed-${Date.UTC(2026, 5, 1)}`, damaged);
  assert.match(startDatabase(dataDir).error ?? "", MASS_GUARD);
});

test("a working database opens with an old kept database next to it", (t) => {
  const dataDir = makeDataDir(t);
  assert.equal(startDatabase(dataDir).error, null);
  const old = `${database(dataDir)}.probe-failed-${Date.UTC(2026, 5, 1)}`;
  fs.writeFileSync(old, damaged);
  assert.equal(startDatabase(dataDir).error, null);
  assert.deepEqual(fs.readFileSync(old), damaged);
});
