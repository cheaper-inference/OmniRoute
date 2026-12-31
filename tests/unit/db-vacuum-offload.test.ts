/**
 * A full VACUUM must not run on the event loop: it freezes every route, /healthz included, for as
 * long as the rebuild takes, which is minutes on a large database.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import Database from "better-sqlite3";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-vacuum-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const optimization = await import("../../src/lib/db/optimizationSettings.ts");
const scheduler = await import("../../src/lib/db/vacuumScheduler.ts");
const settings = await import("../../src/lib/db/databaseSettings.ts");
const { LARGE_DB_BYTES } = await import("../../src/types/databaseSettings.ts");
const { getActiveVacuum } = await import("../../open-sse/utils/activeVacuum.ts");
const { cancelVacuum, runVacuum } = await import("../../src/lib/db/vacuumRunner.ts");
const healthRunner = await import("../../src/lib/db/healthCheckRunner.ts");
const { trackDbFileUser } = await import("../../src/lib/db/dbFileUsers.ts");

type Db = ReturnType<typeof core.getDbInstance>;

function setSetting(key: string, value: unknown) {
  core
    .getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("databaseSettings", `optimization.${key}`, JSON.stringify(value));
}

/** An existing database that predates INCREMENTAL, with the drift recorded as at boot. */
function makeDriftedDb(): Db {
  const db = core.getDbInstance();
  db.pragma("journal_mode = DELETE");
  db.pragma("auto_vacuum = NONE");
  db.exec("VACUUM");
  db.pragma("journal_mode = WAL");
  setSetting("autoVacuumMode", "INCREMENTAL");
  setSetting("scheduledVacuum", "weekly");
  optimization.applyStoredDatabaseOptimizationSettings(db);
  return db;
}

function makeLarge(db: Db) {
  db.exec("CREATE TABLE filler (data BLOB)");
  db.prepare("INSERT INTO filler VALUES (zeroblob(?))").run(LARGE_DB_BYTES);
  assert.equal(optimization.isLargeDb(db), true);
}

/** Record VACUUM statements run on the main connection, i.e. on the event loop. */
function spyOnMainVacuum(t: test.TestContext, db: Db): string[] {
  const seen: string[] = [];
  const exec = db.exec;
  db.exec = (sql: string) => {
    if (/VACUUM/i.test(sql)) seen.push(sql);
    exec.call(db, sql);
  };
  t.after(() => {
    db.exec = exec;
  });
  return seen;
}

/** Collect the maintenance log lines. */
function captureLog(t: test.TestContext): string[] {
  const lines: string[] = [];
  for (const method of ["log", "warn"] as const) {
    t.mock.method(console, method, (...args: unknown[]) => lines.push(args.join(" ")));
  }
  return lines;
}

const pragma = (db: Db, name: string) => db.pragma(name, { simple: true });
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test.beforeEach(() => {
  scheduler.__resetForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  scheduler.__resetForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

test("a full VACUUM converts the file in a child process while the event loop keeps running", async (t) => {
  const db = makeDriftedDb();
  const onMain = spyOnMainVacuum(t, db);
  const lines = captureLog(t);
  const busyTimeout = pragma(db, "busy_timeout");
  const autoCheckpoint = pragma(db, "wal_autocheckpoint");
  let ticks = 0;
  const heartbeat = setInterval(() => ticks++, 10);
  try {
    const result = await scheduler.runNow();
    assert.equal(result.success, true, result.error);
  } finally {
    clearInterval(heartbeat);
  }
  assert.deepEqual(onMain, []);
  assert.ok(ticks >= 5, `event loop ticked ${ticks} times`);
  assert.match(lines.join("\n"), /VACUUM started \([\d.]+ MB\)/);
  assert.match(lines.join("\n"), /VACUUM finished in \d+ms \([\d.]+ MB before\)/);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "INCREMENTAL");
  assert.equal(pragma(db, "journal_mode"), "wal");
  assert.equal(pragma(db, "busy_timeout"), busyTimeout);
  assert.equal(pragma(db, "wal_autocheckpoint"), autoCheckpoint);
  assert.equal(scheduler.getState().autoVacuumDrift, null);
});

test("a blocked VACUUM cuts the write wait, refuses a close, and restores everything on failure", async (t) => {
  const db = makeDriftedDb();
  const lines = captureLog(t);
  const busyTimeout = pragma(db, "busy_timeout");
  const writer = new Database(db.name);
  writer.exec("BEGIN IMMEDIATE");
  const run = runVacuum(db, "INCREMENTAL");
  const failed = assert.rejects(run, /SQLITE_BUSY/);
  try {
    assert.ok(getActiveVacuum());
    await assert.rejects(runVacuum(db, null), /already in progress/);
    assert.throws(() => core.closeDbInstance(), /VACUUM in progress/);
    await sleep(2_300);
    assert.equal(pragma(db, "busy_timeout"), 10);
    const startedAt = Date.now();
    assert.throws(() => setSetting("vacuumHour", 3), /locked/);
    assert.ok(Date.now() - startedAt < 500, "a contended write must fail fast");
    await failed;
  } finally {
    writer.exec("ROLLBACK");
    writer.close();
  }
  assert.match(lines.join("\n"), /VACUUM failed after \d+ms \([\d.]+ MB\): .*SQLITE_BUSY/);
  assert.equal(getActiveVacuum(), null);
  assert.equal(pragma(db, "busy_timeout"), busyTimeout);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "NONE");
});

test("a mode saved while a VACUUM waits for a health check stays pending", async () => {
  const db = makeDriftedDb();
  scheduler.init();
  const health = core.runManagedDbHealthCheck();
  const run = scheduler.runNow();
  const current = settings.getUserDatabaseSettings().optimization;
  settings.updateDatabaseSettings({ optimization: { ...current, autoVacuumMode: "FULL" } });
  await health;
  assert.equal((await run).success, true);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "INCREMENTAL");
  const drift = { configured: "FULL", live: "INCREMENTAL" };
  assert.deepEqual(scheduler.getState().autoVacuumDrift, drift);
});

test("cancelVacuum() stops the child and leaves a usable database", async () => {
  const db = makeDriftedDb();
  const writer = new Database(db.name);
  writer.exec("BEGIN IMMEDIATE");
  const cancelled = assert.rejects(runVacuum(db, null), /cancelled/);
  try {
    await sleep(100);
    await cancelVacuum();
    await cancelled;
  } finally {
    writer.exec("ROLLBACK");
    writer.close();
  }
  assert.equal(getActiveVacuum(), null);
  assert.equal(pragma(db, "quick_check"), "ok");
});

test("shutdown does not wait for the reader a VACUUM is waiting for", async () => {
  const db = makeDriftedDb();
  let finishRead = () => {};
  void trackDbFileUser(new Promise<void>((resolve) => (finishRead = resolve)));
  const cancelled = assert.rejects(runVacuum(db, null), /cancelled/);
  try {
    const stopped = core.shutdownDbInstance().then(() => "stopped");
    assert.equal(await Promise.race([stopped, sleep(2_000)]), "stopped");
    await cancelled;
  } finally {
    finishRead();
  }
});

test("a VACUUM is not stopped at the time limit of a health check", async (t) => {
  const workerFile = path.join(TEST_DATA_DIR, "vacuum-worker.mjs");
  fs.writeFileSync(
    workerFile,
    'process.once("message", () => process.send({ vacuumed: true }, () => process.disconnect()));'
  );
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const job = { vacuum: true as const, filePath: "unused", autoVacuum: null };
  const run = healthRunner.runDbVacuumInChild(job, { workerFile });
  t.mock.timers.tick(healthRunner.DB_WORKER_TIMEOUT_MS * 2);
  await run;
});

test("the timer never starts a full VACUUM on a large database; the operator can", async (t) => {
  const db = makeDriftedDb();
  makeLarge(db);
  const onMain = spyOnMainVacuum(t, db);
  scheduler.init();

  const skipped = await scheduler.runNow({ automatic: true });
  assert.deepEqual(skipped, { success: false, durationMs: 0, error: "large_database" });
  const pending = scheduler.getState();
  assert.equal(pending.isRunning, false);
  assert.equal(pending.lastRunAt, null);
  assert.equal(typeof pending.fullVacuumRequestedAt, "number");
  assert.deepEqual(pending.autoVacuumDrift, { configured: "INCREMENTAL", live: "NONE" });
  assert.ok((pending.nextRunAt ?? 0) > Date.now(), "the schedule must stay armed");
  assert.equal(optimization.getAutoVacuumModeForDb(db), "NONE");

  const busyTimeout = pragma(db, "busy_timeout");
  const running = scheduler.runNow();
  await sleep(20);
  assert.equal(pragma(db, "busy_timeout"), 10, "no grace period: blocked writes would queue up");
  const manual = await running;
  assert.equal(pragma(db, "busy_timeout"), busyTimeout);
  assert.equal(manual.success, true, manual.error);
  assert.equal(scheduler.getState().fullVacuumRequestedAt, null);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "INCREMENTAL");

  // Converted: the timer's bounded incremental batch is fine at any size.
  const incremental = await scheduler.runNow({ automatic: true });
  assert.equal(incremental.success, true, incremental.error);
  assert.deepEqual(onMain, []);
});

test("the timer checks the size again after waiting for a reader", async () => {
  const db = makeDriftedDb();
  let finishRead = () => {};
  void trackDbFileUser(new Promise<void>((resolve) => (finishRead = resolve)));
  const run = scheduler.runNow({ automatic: true });
  makeLarge(db);
  finishRead();
  const result = await run;
  assert.equal(result.success, false);
  assert.match(result.error ?? "", /too large for a scheduled run/);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "NONE");
  assert.equal(typeof scheduler.getState().fullVacuumRequestedAt, "number");
});

test("the timer still runs a full VACUUM on a small database", async () => {
  const db = makeDriftedDb();
  const result = await scheduler.runNow({ automatic: true });
  assert.equal(result.success, true, result.error);
  assert.equal(optimization.getAutoVacuumModeForDb(db), "INCREMENTAL");
});

test("saving Storage settings records auto_vacuum drift instead of rebuilding", (t) => {
  const db = makeDriftedDb();
  const onMain = spyOnMainVacuum(t, db);
  const current = settings.getUserDatabaseSettings().optimization;
  settings.updateDatabaseSettings({ optimization: { ...current, autoVacuumMode: "FULL" } });
  assert.deepEqual(onMain, []);
  assert.deepEqual(scheduler.getState().autoVacuumDrift, { configured: "FULL", live: "NONE" });
});

test("a new page size on a small database is rebuilt on save, with its size and duration logged", (t) => {
  const db = core.getDbInstance();
  const lines = captureLog(t);
  const current = settings.getUserDatabaseSettings().optimization;
  settings.updateDatabaseSettings({ optimization: { ...current, pageSize: 8192 } });
  assert.equal(pragma(db, "page_size"), 8192);
  assert.match(lines.join("\n"), /page_size 4096->8192, [\d.]+ MB\)/);
  assert.match(lines.join("\n"), /Persistent optimization settings applied in \d+ms/);
});

test("saving a new page size does not rebuild a large database", (t) => {
  const db = core.getDbInstance();
  makeLarge(db);
  const onMain = spyOnMainVacuum(t, db);
  const current = settings.getUserDatabaseSettings().optimization;
  settings.updateDatabaseSettings({
    optimization: { ...current, pageSize: 8192, cacheSize: 20000 },
  });
  assert.deepEqual(onMain, []);
  assert.equal(pragma(db, "page_size"), 4096);
  assert.equal(pragma(db, "cache_size"), -20000, "connection-local settings still apply");
});
