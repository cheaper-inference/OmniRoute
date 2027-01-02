// The key check on every request reads api_keys by key_hash. The table had an index on the
// secret column only, so each lookup scanned the whole table. A migration adds the index.
// key_hash is not a column of the base schema: the api-keys module adds it on first use. A
// database that no key code has touched yet must still get the index, so the migration adds
// the column first. The index stays plain: backup imports keep rows with the same hash.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-hash-index-"));
const dataDir = path.join(fixture, "data");
const migrationsDir = path.join(fixture, "migrations");
const repoMigrations = fileURLToPath(new URL("../../../src/lib/db/migrations/", import.meta.url));
const indexMigration = fs
  .readdirSync(repoMigrations)
  .find((name) => /^\d{14}_api_keys_key_hash_index\.sql$/.test(name));
fs.mkdirSync(migrationsDir);
for (const name of fs.readdirSync(repoMigrations).filter((name) => name.endsWith(".sql"))) {
  fs.copyFileSync(path.join(repoMigrations, name), path.join(migrationsDir, name));
}
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_MIGRATIONS_DIR = migrationsDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../../src/lib/db/core.ts");
const { runMigrations } = await import("../../../src/lib/db/migrationRunner.ts");

type Db = ReturnType<typeof core.getDbInstance>;

function freshDatabase(): Db {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
  return core.getDbInstance();
}

function removeIndexMigration() {
  fs.rmSync(path.join(migrationsDir, indexMigration ?? "missing.sql"), { force: true });
}

function restoreIndexMigration() {
  if (!indexMigration) return;
  fs.copyFileSync(
    path.join(repoMigrations, indexMigration),
    path.join(migrationsDir, indexMigration)
  );
}

function columns(db: Db): string[] {
  return (db.prepare("PRAGMA table_info(api_keys)").all() as Array<{ name: string }>).map(
    (column) => column.name
  );
}

// Plain (not unique, not partial) indexes whose first column is key_hash.
function keyHashIndexes(db: Db): Array<{ name: string; unique: number; partial: number }> {
  const indexes = db.prepare("PRAGMA index_list(api_keys)").all() as Array<{
    name: string;
    unique: number;
    partial: number;
  }>;
  return indexes.filter((index) => {
    const first = (
      db.prepare(`PRAGMA index_info(${index.name})`).all() as Array<{ name: string }>
    )[0];
    return first?.name === "key_hash";
  });
}

function lookupPlan(db: Db): string {
  const rows = db
    .prepare("EXPLAIN QUERY PLAN SELECT id, source FROM api_keys WHERE key_hash = ?")
    .all("sk-test-0000") as Array<{ detail: string }>;
  return rows.map((row) => row.detail).join(" | ");
}

function insertKey(db: Db, id: string, hash: string | null) {
  db.prepare(
    "INSERT INTO api_keys (id, name, key, machine_id, created_at, key_hash) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(id, `name-${id}`, `secret-${id}`, "machine-1", "2026-12-01T00:00:00.000Z", hash);
}

function insertKeyWithoutHashColumn(db: Db, id: string) {
  db.prepare(
    "INSERT INTO api_keys (id, name, key, machine_id, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(id, `name-${id}`, `secret-${id}`, "machine-1", "2026-12-01T00:00:00.000Z");
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(fixture, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a fresh database has a plain index on api_keys(key_hash) that the key lookup uses", () => {
  const db = freshDatabase();
  const indexes = keyHashIndexes(db);
  assert.equal(indexes.length, 1, "one index starts with key_hash");
  assert.equal(indexes[0].unique, 0, "not unique: a backup import can keep equal hashes");
  assert.equal(indexes[0].partial, 0);
  assert.match(lookupPlan(db), /SEARCH api_keys USING (COVERING )?INDEX idx_api_keys_key_hash/);
  assert.ok(columns(db).includes("key_hash"), "key_hash exists before any key code has run");
  assert.equal(runMigrations(db, { isNewDb: false }), 0, "a second run applies nothing");

  insertKey(db, "a", "hash-same");
  insertKey(db, "b", "hash-same");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM api_keys").get().n, 2);
});

test("an upgrade keeps existing keys when no key code has added key_hash yet", () => {
  removeIndexMigration();
  const db = freshDatabase();
  assert.equal(columns(db).includes("key_hash"), false, "precondition: the base has no key_hash");
  insertKeyWithoutHashColumn(db, "before-1");
  insertKeyWithoutHashColumn(db, "before-2");
  assert.equal(keyHashIndexes(db).length, 0);

  restoreIndexMigration();
  assert.equal(runMigrations(db, { isNewDb: false }), 1);

  assert.deepEqual(db.prepare("SELECT id, name, key, key_hash FROM api_keys ORDER BY id").all(), [
    { id: "before-1", name: "name-before-1", key: "secret-before-1", key_hash: null },
    { id: "before-2", name: "name-before-2", key: "secret-before-2", key_hash: null },
  ]);
  assert.equal(keyHashIndexes(db).length, 1);
  assert.match(lookupPlan(db), /USING (COVERING )?INDEX idx_api_keys_key_hash/);
  assert.equal(runMigrations(db, { isNewDb: false }), 0);
});

test("an upgrade keeps existing keys when key_hash already exists, with equal and empty hashes", () => {
  removeIndexMigration();
  const db = freshDatabase();
  // What the api-keys module does on first use.
  db.exec("ALTER TABLE api_keys ADD COLUMN key_hash TEXT");
  insertKey(db, "k1", "hash-1");
  insertKey(db, "k2", "hash-same");
  insertKey(db, "k3", "hash-same");
  insertKey(db, "k4", null);
  insertKey(db, "k5", "");
  assert.equal(keyHashIndexes(db).length, 0);

  restoreIndexMigration();
  assert.equal(runMigrations(db, { isNewDb: false }), 1);

  assert.deepEqual(db.prepare("SELECT id, key_hash FROM api_keys ORDER BY id").all(), [
    { id: "k1", key_hash: "hash-1" },
    { id: "k2", key_hash: "hash-same" },
    { id: "k3", key_hash: "hash-same" },
    { id: "k4", key_hash: null },
    { id: "k5", key_hash: "" },
  ]);
  assert.equal(keyHashIndexes(db).length, 1);
  assert.equal(
    db
      .prepare(
        "SELECT COUNT(*) AS n FROM _omniroute_migrations WHERE name = 'api_keys_key_hash_index'"
      )
      .get().n,
    1
  );
  assert.equal(runMigrations(db, { isNewDb: false }), 0);
});
