/**
 * The integrity scan must not run on the event loop of a server with a large database: a startup
 * quick_check once froze every route, /healthz included, for six minutes.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import Database from "better-sqlite3";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-health-offload-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { runDbHealthInChild } = await import("../../src/lib/db/healthCheckRunner.ts");

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

test("a managed health check logs its start, size, duration and issues; the poll stays quiet", async (t) => {
  const db = core.getDbInstance();
  db.prepare(
    "INSERT INTO quota_snapshots (provider, connection_id, window_key, remaining_percentage, is_exhausted, created_at) VALUES ('openai', 'missing', 'monthly', 75, 0, ?)"
  ).run(new Date().toISOString());
  const lines: string[] = [];
  for (const method of ["log", "warn"] as const) {
    t.mock.method(console, method, (...args: unknown[]) => lines.push(args.join(" ")));
  }
  const health = () => lines.filter((line) => line.includes("Health check"));

  await core.runManagedDbHealthCheck({ skipIntegrityCheck: true });
  assert.deepEqual(health(), []);

  await core.runManagedDbHealthCheck();
  assert.match(health()[0], /started \(with quick_check, [\d.]+ MB\)/);
  assert.match(health()[1], /finished in \d+ms .*quota_snapshots stale_snapshot x1; repaired 0/);
});

test("a failed health check logs its duration and size", async (t) => {
  const db = core.getDbInstance();
  // Unrepairable: the child cannot delete the orphaned row.
  db.exec(
    "INSERT INTO quota_snapshots (provider, connection_id, window_key, remaining_percentage, is_exhausted, created_at) VALUES ('openai', 'missing', 'monthly', 75, 0, '2026-01-01'); CREATE TRIGGER keep BEFORE DELETE ON quota_snapshots BEGIN SELECT RAISE(ABORT, 'kept'); END"
  );
  const lines: string[] = [];
  t.mock.method(console, "warn", (...args: unknown[]) => lines.push(args.join(" ")));
  await assert.rejects(core.runManagedDbHealthCheck({ autoRepair: true }), /worker/);
  assert.match(lines.join("\n"), /Health check failed after \d+ms \(with quick_check, [\d.]+ MB\)/);
});

test("a repair scans the file once, outside the write lock, and keeps the integrity result", async () => {
  const file = path.join(TEST_DATA_DIR, "repair.sqlite");
  const raw = new Database(file);
  raw.pragma("journal_mode = WAL");
  raw.exec(
    "CREATE TABLE provider_connections (id TEXT PRIMARY KEY); CREATE TABLE quota_snapshots (id INTEGER PRIMARY KEY, connection_id TEXT, created_at TEXT); INSERT INTO quota_snapshots VALUES (1, 'absent', '2026-01-01'); CREATE TABLE damaged (n INTEGER CHECK (n > 0)); PRAGMA ignore_check_constraints = ON; INSERT INTO damaged VALUES (-1);"
  );
  raw.close();

  const scans = path.join(TEST_DATA_DIR, "scans.log");
  const repoUrl = (file: string) => JSON.stringify(pathToFileURL(path.resolve(file)).href);
  const workerFile = path.join(TEST_DATA_DIR, "recording-worker.mjs");
  fs.writeFileSync(
    workerFile,
    `import fs from "node:fs";
import { createRequire } from "node:module";
const Database = createRequire(${repoUrl("package.json")})("better-sqlite3");
const pragma = Database.prototype.pragma;
Database.prototype.pragma = function (sql, ...rest) {
  if (sql === "quick_check") fs.appendFileSync(${JSON.stringify(scans)}, this.inTransaction + "\\n");
  return pragma.call(this, sql, ...rest);
};
// The driver loader resolves better-sqlite3 from the entry script.
process.argv[1] = ${JSON.stringify(path.resolve("package.json"))};
await import(${repoUrl("src/lib/db/healthCheckWorker.ts")});
`
  );
  const result = await runDbHealthInChild(
    {
      filePath: file,
      autoRepair: true,
      skipIntegrityCheck: false,
      backupDir: path.join(TEST_DATA_DIR, "backups"),
      pagerCorruption: null,
    },
    { workerFile, execArgv: ["--import", "tsx/esm"] }
  );
  assert.equal(fs.readFileSync(scans, "utf8"), "false\n");
  assert.equal(result.repairedCount, 1);
  assert.equal(result.isHealthy, false);
  assert.deepEqual(
    result.issues.map((issue) => issue.type),
    ["integrity_check_failed", "stale_snapshot"]
  );
});
