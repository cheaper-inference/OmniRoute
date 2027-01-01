// Scheduled retention deletes rows older than a cut-off with
// `WHERE <column> < ? LIMIT n` on several tables. Four of them had no index that starts with
// that column, so every pass scanned the whole table, including the last batch when nothing is
// old. The migration adds one plain index per table. These tests use the real migration files
// and the real query plan of the batch select.
//
// compression_engine_breakdown is not in the list: its index on (engine, timestamp) already
// serves the batch select through a skip scan once the planner has statistics, which the
// scheduled pass collects.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-retention-indexes-"));
const dataDir = path.join(fixture, "data");
const migrationsDir = path.join(fixture, "migrations");
const repoMigrations = fileURLToPath(new URL("../../../src/lib/db/migrations/", import.meta.url));
const indexMigration = fs
  .readdirSync(repoMigrations)
  .find((name) => /^\d{14}_retention_delete_indexes\.sql$/.test(name));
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

// The table and column of each retention delete in src/lib/db/cleanup.ts.
const TARGETS = [
  { table: "compression_run_telemetry", column: "timestamp" },
  { table: "a2a_task_events", column: "created_at" },
  { table: "memories", column: "created_at" },
  { table: "exclusive_connection_leases", column: "ended_at" },
] as const;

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

// Plain indexes (not unique, not partial) whose first column is `column`.
function leadingIndexes(db: Db, table: string, column: string): string[] {
  const indexes = db.prepare(`PRAGMA index_list(${table})`).all() as Array<{
    name: string;
    unique: number;
    partial: number;
  }>;
  return indexes
    .filter((index) => index.unique === 0 && index.partial === 0)
    .filter((index) => {
      const first = (
        db.prepare(`PRAGMA index_info(${index.name})`).all() as Array<{ name: string }>
      )[0];
      return first?.name === column;
    })
    .map((index) => index.name);
}

// The batch select of deleteFromTableBeforeInBatches, after the planner has statistics.
function batchPlan(db: Db, table: string, column: string): string {
  const rows = db
    .prepare(`EXPLAIN QUERY PLAN SELECT rowid FROM ${table} WHERE ${column} < ? LIMIT ?`)
    .all("2000-01-01T00:00:00.000Z", 500) as Array<{ detail: string }>;
  return rows.map((row) => row.detail).join(" | ");
}

const ISO = (day: number) => `2026-11-${String(day).padStart(2, "0")}T00:00:00.000Z`;

function seed(db: Db): Record<string, number> {
  db.exec("PRAGMA foreign_keys = OFF");
  const counts: Record<string, number> = {};
  for (let i = 0; i < 40; i++) {
    const old = i % 2 === 0;
    db.prepare(
      "INSERT INTO compression_run_telemetry (timestamp, tokens_before, tokens_after) VALUES (?, 10, 5)"
    ).run(Date.parse(ISO(old ? 1 : 28)) + i);
    db.prepare(
      "INSERT INTO a2a_task_events (task_id, event_type, created_at) VALUES (?, 'x', ?)"
    ).run(`task-${i % 5}`, ISO(old ? 1 : 28));
    db.prepare(
      "INSERT INTO memories (id, api_key_id, type, content, created_at) VALUES (?, 'key-1', 'factual', 'c', ?)"
    ).run(`mem-${i}`, ISO(old ? 1 : 28));
    db.prepare(
      `INSERT INTO exclusive_connection_leases
         (lease_owner_hash, api_key_id, provider, connection_id, generation, state,
          acquired_at, renewed_at, expires_at, ended_at)
       VALUES (?, 'key-1', 'provider-1', ?, 1, 'RELEASED', ?, ?, ?, ?)`
    ).run(String(i).padStart(64, "0"), `conn-${i}`, ISO(1), ISO(1), ISO(1), ISO(old ? 1 : 28));
  }
  for (const { table } of TARGETS) {
    counts[table] = (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;
  }
  return counts;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(fixture, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a fresh database has an index that leads with the retention column of each table", () => {
  const db = freshDatabase();
  seed(db);
  db.exec("ANALYZE");

  for (const { table, column } of TARGETS) {
    assert.equal(
      leadingIndexes(db, table, column).length > 0,
      true,
      `${table}(${column}) has no index that leads with the column`
    );
    assert.match(
      batchPlan(db, table, column),
      new RegExp(`SEARCH ${table} USING (COVERING )?INDEX \\w+ \\(${column}<\\?\\)`),
      `${table}: the retention batch select does not use an index on ${column}`
    );
  }
  assert.equal(runMigrations(db, { isNewDb: false }), 0, "a second run applies nothing");
});

test("an upgrade keeps every row of the four tables and adds the indexes", () => {
  removeIndexMigration();
  const db = freshDatabase();
  const before = seed(db);
  db.exec("ANALYZE");
  for (const { table, column } of TARGETS) {
    assert.match(batchPlan(db, table, column), /\bSCAN\b/, `${table}: precondition, a scan`);
  }

  restoreIndexMigration();
  assert.equal(runMigrations(db, { isNewDb: false }), 1);
  db.exec("ANALYZE");

  for (const { table, column } of TARGETS) {
    const n = (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;
    assert.equal(n, before[table], `${table}: no row is lost`);
    assert.match(batchPlan(db, table, column), new RegExp(`SEARCH ${table} USING`), table);
  }
  assert.equal(
    (
      db
        .prepare(
          "SELECT COUNT(*) AS n FROM _omniroute_migrations WHERE name = 'retention_delete_indexes'"
        )
        .get() as { n: number }
    ).n,
    1
  );
  assert.equal(runMigrations(db, { isNewDb: false }), 0);
});
