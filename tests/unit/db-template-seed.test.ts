import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-template-seed-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { seedDataDirFromTemplate, getDbTemplateFile } = await import("../_setup/dbTemplate.ts");

type Row = Record<string, unknown>;

function wipeDataDir() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

// Seed rows (job schedules, embedded-service defaults, counters...) are stamped with
// datetime('now') when the migration runs, so a template copy carries the template's build
// time instead of the copy's. That is the one expected difference; everything else must match.
const SQLITE_TIMESTAMP = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}/;

function sortRows(rows: Row[]): string[] {
  return rows
    .map((row) =>
      JSON.stringify(
        Object.fromEntries(
          Object.entries(row).map(([column, value]) => [
            column,
            typeof value === "string" && SQLITE_TIMESTAMP.test(value) ? "<timestamp>" : value,
          ])
        )
      )
    )
    .sort();
}

/** Everything a migrated database is made of: schema, migration ledger, pragmas, rows. */
function snapshotDatabase() {
  const db = core.getDbInstance();
  const schema = db
    .prepare(
      "SELECT type, name, tbl_name, sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name"
    )
    .all() as Array<{ type: string; name: string; tbl_name: string; sql: string | null }>;
  const contents: Record<string, string[]> = {};
  for (const { name } of schema.filter((entry) => entry.type === "table")) {
    contents[name] = sortRows(db.prepare(`SELECT * FROM "${name}"`).all() as Row[]);
  }
  return {
    schema,
    contents,
    userVersion: db.pragma("user_version", { simple: true }),
    autoVacuum: db.pragma("auto_vacuum", { simple: true }),
    journalMode: db.pragma("journal_mode", { simple: true }),
    integrity: db.pragma("integrity_check", { simple: true }),
  };
}

function readLedger(): Row[] {
  return core
    .getDbInstance()
    .prepare("SELECT version, name, applied_at FROM _omniroute_migrations ORDER BY version")
    .all() as Row[];
}

function sha256(file: string): string {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a database seeded from the template equals a freshly migrated one", () => {
  wipeDataDir();
  const fresh = snapshotDatabase();
  assert.ok(fresh.contents._omniroute_migrations.length > 100, "the fresh DB ran the migrations");

  // First seed in the process: builds the template from a real fresh migration.
  wipeDataDir();
  assert.equal(getDbTemplateFile(), null, "no template before the first seed");
  assert.equal(seedDataDirFromTemplate(core, TEST_DATA_DIR), true);
  const templateFile = getDbTemplateFile();
  assert.ok(templateFile && fs.existsSync(templateFile), "the template file exists");
  assert.equal(fs.existsSync(`${templateFile}-wal`), false, "the template has no WAL to carry");
  assert.deepEqual(snapshotDatabase(), fresh);
  const builtLedger = readLedger();

  // Second seed: a plain file copy. Same schema, ledger and rows as the fresh database...
  wipeDataDir();
  assert.equal(seedDataDirFromTemplate(core, TEST_DATA_DIR), true);
  assert.deepEqual(
    fs.readdirSync(TEST_DATA_DIR),
    ["storage.sqlite"],
    "only the main file is copied (no -wal/-shm)"
  );
  const seeded = snapshotDatabase();
  assert.deepEqual(seeded, fresh);
  assert.equal(seeded.integrity, "ok");
  // ...and opening it applied nothing: every ledger row keeps the template's applied_at.
  assert.deepEqual(readLedger(), builtLedger);
});

test("writes in one seeded copy do not leak into the next copy or the template", () => {
  wipeDataDir();
  seedDataDirFromTemplate(core, TEST_DATA_DIR);
  const templateFile = getDbTemplateFile();
  assert.ok(templateFile);
  const templateHash = sha256(templateFile);

  core
    .getDbInstance()
    .prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("db-template-test", "leak", "1");
  core.resetDbInstance();
  assert.equal(sha256(templateFile), templateHash, "the template file is untouched");

  wipeDataDir();
  seedDataDirFromTemplate(core, TEST_DATA_DIR);
  const leaked = core
    .getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get("db-template-test", "leak");
  assert.equal(leaked, undefined);
});

test("seeding leaves a directory alone when it is not the DB module's DATA_DIR", () => {
  wipeDataDir();
  const otherDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-template-other-"));
  try {
    assert.equal(seedDataDirFromTemplate(core, otherDir), false);
    assert.deepEqual(fs.readdirSync(otherDir), []);
  } finally {
    fs.rmSync(otherDir, { recursive: true, force: true });
  }
});

test("seeding never overwrites an existing database", () => {
  wipeDataDir();
  core
    .getDbInstance()
    .prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("db-template-test", "kept", "1");
  core.resetDbInstance();
  assert.equal(seedDataDirFromTemplate(core, TEST_DATA_DIR), false);
  const kept = core
    .getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get("db-template-test", "kept");
  assert.deepEqual(kept, { value: "1" });
});

test("seeding steps aside for a custom migrations directory", () => {
  wipeDataDir();
  const previous = process.env.OMNIROUTE_MIGRATIONS_DIR;
  process.env.OMNIROUTE_MIGRATIONS_DIR = path.join(TEST_DATA_DIR, "custom-migrations");
  try {
    assert.equal(seedDataDirFromTemplate(core, TEST_DATA_DIR), false);
    assert.deepEqual(fs.readdirSync(TEST_DATA_DIR), []);
  } finally {
    if (previous === undefined) delete process.env.OMNIROUTE_MIGRATIONS_DIR;
    else process.env.OMNIROUTE_MIGRATIONS_DIR = previous;
  }
});
