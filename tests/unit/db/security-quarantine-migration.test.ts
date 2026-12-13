import assert from "node:assert/strict";
import { after, test } from "node:test";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import { getDbInstance, resetDbInstance } from "../../../src/lib/db/core.ts";

const tables = [
  "security_quarantine_incidents",
  "security_origin_locks",
  "security_connection_locks",
  "security_quarantine_audit",
  "security_quarantine_audit_members",
];

after(() => resetDbInstance());

test("the retention column upgrade applies to a database created before it", () => {
  const file = readFileSync(
    new URL(
      "../../../src/lib/db/migrations/20261213120000_security_quarantine_audit_retained_rows.sql",
      import.meta.url
    ),
    "utf8"
  );
  const db = new Database(
    join(mkdtempSync(join(tmpdir(), "quarantine-upgrade-")), "legacy.sqlite")
  );
  db.exec("CREATE TABLE security_quarantine_audit (id TEXT PRIMARY KEY, at_ms INTEGER NOT NULL)");
  db.prepare("INSERT INTO security_quarantine_audit VALUES ('old', 1)").run();
  db.exec(file);
  const columns = db.prepare("PRAGMA table_info(security_quarantine_audit)").all();
  assert.ok(
    columns.some(
      (column: { name: string; dflt_value: string }) =>
        column.name === "retained_legacy_rows" && column.dflt_value === "0"
    )
  );
  assert.equal(
    (
      db
        .prepare("SELECT retained_legacy_rows AS n FROM security_quarantine_audit WHERE id = 'old'")
        .get() as { n: number }
    ).n,
    0
  );
  db.close();
});

test("real startup creates the quarantine ledger and activation triggers idempotently", () => {
  const db = getDbInstance();
  const rows = db.prepare<{ name: string }>("SELECT name FROM sqlite_master").all();
  const names = new Set(rows.map((row) => row.name));
  for (const name of tables) assert.ok(names.has(name), `missing ${name}`);
  for (const name of [
    "security_quarantine_activation_insert",
    "security_quarantine_activation_update",
  ]) {
    assert.ok(names.has(name), `missing ${name}`);
  }
  const migrations = new URL("../../../src/lib/db/migrations/", import.meta.url);
  const file = readdirSync(migrations).filter((name) =>
    name.endsWith("_security_quarantine_foundation.sql")
  );
  assert.equal(file.length, 1);
  const sql = readFileSync(new URL(file[0], migrations), "utf8");
  db.exec(sql);
  const seeded = [
    "INSERT INTO security_quarantine_incidents VALUES ('synthetic-incident', 'https://migration.example', 'synthetic-id', 'Hold', 1)",
    "INSERT INTO security_origin_locks VALUES ('https://migration.example', 'synthetic-incident', 1)",
    "INSERT INTO security_connection_locks VALUES ('synthetic-id', 'https://migration.example', 'openai', 1)",
    "INSERT INTO security_quarantine_audit (id, action, incident_id, origin, reason, actor_kind, actor_id, reactivate, retained_legacy_rows, at_ms) VALUES ('synthetic-audit', 'quarantine', 'synthetic-incident', 'https://migration.example', 'Hold', 'cli', 'cli', 0, 0, 1)",
    "INSERT INTO security_quarantine_audit_members VALUES ('synthetic-audit', 'synthetic-id', 'openai', 1, 'disabled')",
  ];
  for (const statement of seeded) db.exec(statement);
  const snapshot = () => tables.map((name) => db.prepare(`SELECT * FROM ${name}`).all());
  const before = snapshot();
  db.exec(sql);
  assert.deepEqual(snapshot(), before);
  assert.throws(() => db.exec("UPDATE security_connection_locks SET was_active = 2"), /CHECK/);
  assert.throws(
    () => db.exec("UPDATE security_quarantine_audit SET actor_kind = 'unknown'"),
    /CHECK/
  );
  assert.throws(
    () => db.exec("UPDATE security_quarantine_audit_members SET outcome = 'unknown'"),
    /CHECK/
  );
  assert.deepEqual(snapshot(), before);
  resetDbInstance();
  const reopened = getDbInstance();
  assert.ok(
    (
      reopened.prepare("PRAGMA table_info(security_quarantine_audit)").all() as Array<{
        name: string;
      }>
    ).some((column) => column.name === "retained_legacy_rows"),
    "retention count column missing"
  );
  for (const name of tables) {
    assert.ok(reopened.prepare("SELECT name FROM sqlite_master WHERE name = ?").get(name));
  }
});

test("quarantine migration enforces declared row bounds and foreign-key links", () => {
  const db = getDbInstance();
  db.prepare(
    "INSERT INTO security_quarantine_incidents VALUES (?, 'https://bounds.example', 'observed', 'Hold', 0)"
  ).run("bounds-incident");
  db.exec(
    "INSERT INTO security_origin_locks VALUES ('https://bounds.example', 'bounds-incident', 0)"
  );
  db.exec(
    "INSERT INTO security_quarantine_audit (id, action, incident_id, origin, reason, actor_kind, actor_id, reactivate, retained_legacy_rows, at_ms) VALUES ('bounds-audit', 'quarantine', 'bounds-incident', 'https://bounds.example', 'Hold', 'cli', 'cli', 0, 0, 0)"
  );
  const before = tables.map((name) => db.prepare(`SELECT * FROM ${name} ORDER BY 1`).all());
  const cases = [
    ["UPDATE security_quarantine_incidents SET id = ? WHERE id = 'bounds-incident'", ""],
    [
      "UPDATE security_quarantine_incidents SET id = ? WHERE id = 'bounds-incident'",
      "x".repeat(201),
    ],
    [
      "UPDATE security_quarantine_incidents SET observed_connection_id = ? WHERE id = 'bounds-incident'",
      "x".repeat(201),
    ],
    [
      "UPDATE security_quarantine_incidents SET reason = ? WHERE id = 'bounds-incident'",
      "x".repeat(501),
    ],
    [
      "UPDATE security_quarantine_incidents SET origin = ? WHERE id = 'bounds-incident'",
      "x".repeat(2049),
    ],
    ["UPDATE security_quarantine_incidents SET created_at_ms = ? WHERE id = 'bounds-incident'", -1],
    [
      "UPDATE security_origin_locks SET locked_at_ms = ? WHERE origin = 'https://bounds.example'",
      -1,
    ],
    [
      "UPDATE security_quarantine_audit SET actor_id = ? WHERE id = 'bounds-audit'",
      "x".repeat(201),
    ],
    ["UPDATE security_quarantine_audit SET reason = ? WHERE id = 'bounds-audit'", ""],
    ["UPDATE security_quarantine_audit SET at_ms = ? WHERE id = 'bounds-audit'", -1],
    ["UPDATE security_quarantine_audit SET retained_legacy_rows = ? WHERE id = 'bounds-audit'", -1],
  ] satisfies [string, string | number][];
  for (const [sql, value] of cases) assert.throws(() => db.prepare(sql).run(value), /CHECK/);
  assert.deepEqual(
    tables.map((name) => db.prepare(`SELECT * FROM ${name} ORDER BY 1`).all()),
    before
  );
  assert.equal(db.pragma("foreign_keys", { simple: true }), 1);
  for (const sql of [
    "INSERT INTO security_origin_locks VALUES ('https://orphan.example', 'absent', 0)",
    "INSERT INTO security_connection_locks VALUES ('orphan', 'https://absent.example', 'openai', 1)",
    "INSERT INTO security_quarantine_audit (id, action, incident_id, origin, reason, actor_kind, actor_id, reactivate, retained_legacy_rows, at_ms) VALUES ('orphan', 'unlock', 'absent', 'https://bounds.example', 'Release', 'cli', 'cli', 0, 0, 0)",
    "INSERT INTO security_quarantine_audit_members VALUES ('absent', 'orphan', 'openai', 1, 'disabled')",
  ])
    assert.throws(() => db.exec(sql), /FOREIGN KEY/);
  assert.deepEqual(
    tables.map((name) => db.prepare(`SELECT * FROM ${name} ORDER BY 1`).all()),
    before
  );
});
