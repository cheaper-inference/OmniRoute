import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import type { SqliteAdapter } from "../../../src/lib/db/adapters/types.ts";
import { openMemorySqliteAdapter } from "../_helpers/memorySqliteAdapter.ts";

const version = "20261130222148";
const name = "call_logs_quota_metadata";
const filename = `${version}_${name}.sql`;
const migrationsDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-call-logs-quota-"));
fs.copyFileSync(
  new URL(`../../../src/lib/db/migrations/${filename}`, import.meta.url),
  path.join(migrationsDir, filename)
);
const originalMigrationsDir = process.env.OMNIROUTE_MIGRATIONS_DIR;
process.env.OMNIROUTE_MIGRATIONS_DIR = migrationsDir;

const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { runMigrations } = await import("../../../src/lib/db/migrationRunner.ts");
const handles: SqliteAdapter[] = [];

test.after(() => {
  for (const db of handles) db.close();
  resetDbInstance();
  fs.rmSync(migrationsDir, { recursive: true, force: true });
  if (originalMigrationsDir === undefined) delete process.env.OMNIROUTE_MIGRATIONS_DIR;
  else process.env.OMNIROUTE_MIGRATIONS_DIR = originalMigrationsDir;
});

const columns = ["quota_id", "quota_window", "retry_delay_ms", "reset_at"];
const columnDdl = [
  "quota_id TEXT",
  "quota_window TEXT",
  "retry_delay_ms INTEGER",
  "reset_at INTEGER",
];

for (const [scenario, existingColumns] of [
  ["fresh schema", []],
  ["partially migrated schema", columnDdl.slice(0, 1)],
  ["fully migrated schema without a ledger entry", columnDdl],
] as const) {
  test(`quota metadata migration is idempotent on a ${scenario}`, (t) => {
    const db = openMemorySqliteAdapter();
    handles.push(db);
    db.exec(`CREATE TABLE call_logs (${["id TEXT PRIMARY KEY", ...existingColumns].join(", ")})`);
    db.prepare("INSERT INTO call_logs (id) VALUES (?)").run("existing-log");
    const exec = t.mock.method(db, "exec");

    assert.equal(runMigrations(db, { isNewDb: true }), 1);
    assert.equal(runMigrations(db, { isNewDb: true }), 0);
    assert.deepEqual(
      db.prepare("SELECT name FROM pragma_table_info('call_logs') ORDER BY cid").all(),
      ["id", ...columns].map((name) => ({ name }))
    );
    assert.deepEqual(db.prepare("SELECT id FROM call_logs").all(), [{ id: "existing-log" }]);
    assert.deepEqual(db.prepare("SELECT version, name FROM _omniroute_migrations").all(), [
      { version, name },
    ]);
    if (existingColumns.length === columns.length) {
      assert.equal(
        exec.mock.calls.some(({ arguments: [sql] }) => /ALTER TABLE call_logs/i.test(sql)),
        false,
        "a complete schema should be recorded without attempting a duplicate ALTER TABLE"
      );
    }
  });
}
