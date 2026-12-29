/**
 * The boot retention pass runs while the server is answering requests, so clearing a large
 * call_logs backlog must give the event loop a turn between batches. Both call_logs steps are
 * covered: expired rows, and rows over the table cap.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-boot-call-logs-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "boot-call-logs-batches-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_RETENTION_DAYS = "10";
process.env.CALL_LOG_RETENTION_DAYS = "5";

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { getCallLogsDir } = await import("../../src/lib/usage/callLogArtifacts.ts");

const DAY_MS = 86_400_000;

function insertCallLogs(
  prefix: string,
  count: number,
  firstTimestamp: number,
  artifact: (index: number) => string | null = () => null
) {
  const db = core.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, detail_state, artifact_relpath)
     VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'm', 'openai', 'none', ?)`
  );
  db.transaction(() => {
    for (let i = 0; i < count; i++) {
      const id = `${prefix}-${String(i).padStart(5, "0")}`;
      insert.run(id, new Date(firstTimestamp + i * 1000).toISOString(), artifact(i));
    }
  })();
}

function countCallLogs(): number {
  const row = core.getDbInstance().prepare("SELECT COUNT(*) AS n FROM call_logs").get();
  return (row as { n: number }).n;
}

function remainingIds(): string[] {
  const rows = core.getDbInstance().prepare("SELECT id FROM call_logs ORDER BY id").all();
  return (rows as Array<{ id: string }>).map((row) => row.id);
}

/** Run the pass next to another task that counts the rows once per event-loop turn. */
async function runPassNextToAnotherTask() {
  const seen = new Set<number>();
  let done = false;
  const otherTask = () => {
    if (done) return;
    seen.add(countCallLogs());
    setImmediate(otherTask);
  };
  setImmediate(otherTask);
  try {
    return { result: await compliance.cleanupExpiredLogs(), seen: [...seen] };
  } finally {
    done = true;
  }
}

function writeArtifact(relativePath: string): string {
  const logsDir = getCallLogsDir();
  assert.ok(logsDir, "the call log directory must be available");
  const file = path.join(logsDir, relativePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, "{}");
  return file;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.CALL_LOGS_TABLE_MAX_ROWS;
  compliance.initAuditLog();
});

test.after(() => {
  delete process.env.CALL_LOGS_TABLE_MAX_ROWS;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("another task runs between batches while expired call_logs are deleted", async () => {
  const expiredFile = writeArtifact("expired-day/last.json");
  const freshFile = writeArtifact("fresh-day/kept.json");
  insertCallLogs("expired", 1200, Date.now() - 8 * DAY_MS, (i) =>
    i === 1199 ? "expired-day/last.json" : null
  );
  insertCallLogs("fresh", 3, Date.now() - DAY_MS, (i) => (i === 0 ? "fresh-day/kept.json" : null));

  const { result, seen } = await runPassNextToAnotherTask();

  assert.equal(result.deletedCallLogs, 1200);
  assert.deepEqual(remainingIds(), ["fresh-00000", "fresh-00001", "fresh-00002"]);
  assert.equal(fs.existsSync(expiredFile), false, "the body file of an expired row goes with it");
  assert.equal(fs.existsSync(freshFile), true, "the body file of a kept row stays");
  assert.ok(
    seen.some((count) => count > 3 && count < 1203),
    `the other task must see a partly deleted table, saw [${seen.join(", ")}]`
  );
});

test("another task runs between batches while call_logs is trimmed to its row cap", async () => {
  process.env.CALL_LOGS_TABLE_MAX_ROWS = "100";
  insertCallLogs("row", 1300, Date.now() - DAY_MS);

  const { result, seen } = await runPassNextToAnotherTask();

  assert.equal(result.trimmedCallLogs, 1200);
  const kept = remainingIds();
  assert.equal(kept.length, 100);
  assert.equal(kept[0], "row-01200", "the oldest rows are the ones removed");
  assert.ok(
    seen.some((count) => count > 100 && count < 1300),
    `the other task must see a partly trimmed table, saw [${seen.join(", ")}]`
  );
});

test("a failed batch reports the expired call_logs already deleted", async () => {
  insertCallLogs("expired", 750, Date.now() - 8 * DAY_MS);
  core.getDbInstance().exec(`
    CREATE TRIGGER fail_second_call_logs_batch
    BEFORE DELETE ON call_logs
    WHEN (SELECT COUNT(*) FROM call_logs) <= 250
    BEGIN
      SELECT RAISE(ABORT, 'simulated second batch failure');
    END;
  `);

  const result = await compliance.cleanupExpiredLogs();

  assert.equal(countCallLogs(), 250);
  assert.equal(result.deletedCallLogs, 500);
});
