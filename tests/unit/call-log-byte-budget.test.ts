import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-call-log-budget-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_MAX_TOTAL = process.env.CALL_LOG_MAX_TOTAL_MB;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { cleanupCallLogArtifactsOverByteBudget, rotateCallLogs } =
  await import("../../src/lib/usage/callLogs.ts");
const { isCallLogRotatePaused, resetCallLogRotateFence } =
  await import("../../src/lib/usage/callLogRotation.ts");
const { resetPagerCorruption } = await import("../../src/lib/db/healthCheck.ts");
const { getCallLogsDir } = await import("../../src/lib/usage/callLogArtifacts.ts");
const { getCallLogMaxTotalBytes } = await import("../../src/lib/logEnv.ts");
const LOGS_DIR = getCallLogsDir() as string;

function seed(count: number, size: number, { writeFiles = true } = {}) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
  const db = core.getDbInstance();
  const base = Date.now() - 60_000;
  const insert = db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, account,
       detail_state, artifact_relpath, artifact_size_bytes, artifact_sha256, has_request_body)
     VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'm', 'p', 'a', 'ready', ?, ?, 'sha', 1)`
  );
  const rels: string[] = [];
  for (let i = 0; i < count; i++) {
    const rel = `day/${String(i).padStart(4, "0")}_200.json`;
    rels.push(rel);
    if (writeFiles) {
      fs.mkdirSync(path.join(LOGS_DIR, "day"), { recursive: true });
      fs.writeFileSync(path.join(LOGS_DIR, rel), "x".repeat(size));
    }
    insert.run(`id-${String(i).padStart(4, "0")}`, new Date(base + i * 1000).toISOString(), rel, size);
  }
  return rels;
}

function row(id: string) {
  return core
    .getDbInstance()
    .prepare(
      "SELECT detail_state, artifact_relpath, artifact_size_bytes, artifact_sha256 FROM call_logs WHERE id = ?"
    )
    .get(id) as Record<string, unknown>;
}

function referencedCount() {
  return (
    core
      .getDbInstance()
      .prepare("SELECT COUNT(*) AS n FROM call_logs WHERE artifact_relpath IS NOT NULL")
      .get() as { n: number }
  ).n;
}

test.beforeEach(() => {
  resetCallLogRotateFence();
  resetPagerCorruption();
  core.resetDbInstance();
  fs.rmSync(LOGS_DIR, { recursive: true, force: true });
  core.getDbInstance().prepare("DELETE FROM call_logs").run();
  delete process.env.CALL_LOG_MAX_TOTAL_MB;
});

test.afterEach(() => core.resetDbInstance());

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_MAX_TOTAL === undefined) delete process.env.CALL_LOG_MAX_TOTAL_MB;
  else process.env.CALL_LOG_MAX_TOTAL_MB = ORIGINAL_MAX_TOTAL;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("prunes oldest artifacts until under budget, keeping the newest", () => {
  const rels = seed(10, 100);
  const deleted = cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 450);
  assert.equal(deleted, 6);
  assert.equal(referencedCount(), 4);
  for (let i = 0; i < 6; i++) assert.equal(fs.existsSync(path.join(LOGS_DIR, rels[i])), false);
  for (let i = 6; i < 10; i++) assert.equal(fs.existsSync(path.join(LOGS_DIR, rels[i])), true);
  assert.notEqual(row("id-0009").artifact_relpath, null);
});

test("pruned rows become missing with artifact columns cleared", () => {
  seed(5, 100);
  cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 200);
  const pruned = row("id-0000");
  assert.equal(pruned.detail_state, "missing");
  assert.equal(pruned.artifact_relpath, null);
  assert.equal(pruned.artifact_size_bytes, null);
  assert.equal(pruned.artifact_sha256, null);
  assert.equal(row("id-0004").detail_state, "ready");
});

test("batch limit of 100 per pass, second pass drains (files absent on disk)", () => {
  seed(250, 10, { writeFiles: false });
  assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 500, 100), 100);
  assert.equal(referencedCount(), 150);
  // Second pass: drain to budget (50 rows kept); terminates despite missing files.
  assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 500, 100), 100);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 500, 100), 0);
  assert.equal(referencedCount(), 50);
});

test("already within budget deletes nothing", () => {
  seed(3, 100);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 1000), 0);
  assert.equal(referencedCount(), 3);
});

test("CALL_LOG_MAX_TOTAL_MB=0 disables byte pruning in rotateCallLogs", () => {
  seed(5, 1024 * 1024);
  process.env.CALL_LOG_MAX_TOTAL_MB = "0";
  assert.equal(getCallLogMaxTotalBytes(), 0);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 0), 0);
  rotateCallLogs();
  assert.equal(referencedCount(), 5);
});

test("rotateCallLogs enforces the configured budget", () => {
  seed(5, 1024 * 1024);
  process.env.CALL_LOG_MAX_TOTAL_MB = "2";
  rotateCallLogs();
  assert.equal(referencedCount(), 2);
});

test("CALL_LOG_MAX_TOTAL_MB parsing is strict: only whole digits are honored", () => {
  const def = 2048 * 1024 * 1024;
  assert.equal(getCallLogMaxTotalBytes(), def);
  for (const v of [
    "0.5",
    "-0.5",
    "-5",
    "0oops",
    "1.9",
    "2GiB",
    "1e3",
    "abc",
    "",
    "   ",
    "999999999999999",
  ]) {
    process.env.CALL_LOG_MAX_TOTAL_MB = v;
    assert.equal(getCallLogMaxTotalBytes(), def, JSON.stringify(v));
  }
  process.env.CALL_LOG_MAX_TOTAL_MB = "0";
  assert.equal(getCallLogMaxTotalBytes(), 0);
  process.env.CALL_LOG_MAX_TOTAL_MB = " 1 ";
  assert.equal(getCallLogMaxTotalBytes(), 1024 * 1024);
});

type Stmt = { run: (...a: unknown[]) => { changes: number | bigint }; get: (...a: unknown[]) => unknown };
type PatchableDb = { prepare: (sql: string) => Stmt };

function patchPrepare(
  rawDb: unknown,
  match: RegExp,
  wrap: (stmt: Stmt, sql: string) => Partial<Stmt>
): () => void {
  const db = rawDb as PatchableDb;
  const original = db.prepare.bind(db);
  db.prepare = (sql: string) => {
    const stmt = original(sql);
    return match.test(sql) ? (wrap(stmt, sql) as Stmt) : stmt;
  };
  return () => {
    delete (db as Partial<PatchableDb>).prepare;
  };
}

test("SQLITE_CORRUPT during byte pruning propagates, fences rotation and skips orphan sweep", () => {
  seed(5, 1024 * 1024);
  const orphan = path.join(LOGS_DIR, "day", "orphan_999_200.json");
  fs.writeFileSync(orphan, "orphan");
  const old = new Date(Date.now() - 3_600_000);
  fs.utimesSync(orphan, old, old);
  process.env.CALL_LOG_MAX_TOTAL_MB = "2";

  const db = core.getDbInstance();
  const corrupt = Object.assign(new Error("database disk image is malformed"), {
    code: "SQLITE_CORRUPT",
  });
  const restore = patchPrepare(db, /SUM\(artifact_size_bytes\)/, () => ({
    get() {
      throw corrupt;
    },
  }));
  const origError = console.error;
  console.error = () => {};
  try {
    assert.throws(() => cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 2 * 1024 * 1024), corrupt);
    rotateCallLogs();
  } finally {
    console.error = origError;
    restore();
  }
  assert.equal(isCallLogRotatePaused(), true);
  assert.equal(fs.existsSync(orphan), true, "orphan sweep must not run after corruption");
});

test("non-corruption errors do not throw and keep the count of references already cleared", () => {
  seed(3, 100);
  const db = core.getDbInstance();
  const restore = patchPrepare(db, /SUM\(artifact_size_bytes\)/, () => ({
    get() {
      throw new Error("simulated transient failure");
    },
  }));
  const origError = console.error;
  console.error = () => {};
  try {
    assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 100), 0);
  } finally {
    console.error = origError;
    restore();
  }
  assert.equal(referencedCount(), 3);
});

test("a reference another process already cleared (changes === 0) is not counted", () => {
  seed(10, 100);
  const db = core.getDbInstance();
  let first = true;
  const restore = patchPrepare(db, /^\s*UPDATE call_logs\s+SET detail_state = 'missing'/, (stmt) => ({
    run(rel: unknown) {
      if (first) {
        first = false;
        stmt.run(rel); // "another process" got there first
        return stmt.run(rel); // changes === 0 for us
      }
      return stmt.run(rel);
    },
  }));
  try {
    // Budget 450 of 1000: row 0 was cleared by someone else and must not be discounted.
    assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 450), 6);
  } finally {
    restore();
  }
  assert.equal(referencedCount(), 3);
});

test("a failing unlink does not stall the queue and the path is logged", () => {
  const rels = seed(5, 100);
  // Make the oldest artifact undeletable by rmSync (a non-empty directory).
  fs.rmSync(path.join(LOGS_DIR, rels[0]));
  fs.mkdirSync(path.join(LOGS_DIR, rels[0]));
  fs.writeFileSync(path.join(LOGS_DIR, rels[0], "keep"), "x");
  const logged: string[] = [];
  const origError = console.error;
  console.error = (...args: unknown[]) => logged.push(args.join(" "));
  try {
    assert.equal(cleanupCallLogArtifactsOverByteBudget(LOGS_DIR, 200), 3);
  } finally {
    console.error = origError;
  }
  assert.equal(referencedCount(), 2);
  assert.equal(row("id-0000").artifact_relpath, null);
  assert.ok(logged.some((m) => m.includes(rels[0])), logged.join("\n"));
});
