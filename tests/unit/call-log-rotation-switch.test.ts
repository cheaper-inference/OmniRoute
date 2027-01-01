// With retention.autoCleanupEnabled off, the rotation after a request must not delete call logs
// by age. The row-count limit still applies.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-rotate-switch-"));
process.env.DATA_DIR = dataDir;
process.env.CALL_LOG_RETENTION_DAYS = "1";

const core = await import("../../src/lib/db/core.ts");
const { rotateCallLogs } = await import("../../src/lib/usage/callLogRotation.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");

test.after(() => {
  delete process.env.CALL_LOGS_TABLE_MAX_ROWS;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const DAY_MS = 24 * 60 * 60 * 1000;

function seedOldRows(count: number) {
  const db = core.getDbInstance();
  db.prepare("DELETE FROM call_logs").run();
  const insert = db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, detail_state)
     VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'm', 'openai', 'none')`
  );
  for (let i = 0; i < count; i++) {
    insert.run(`old-${i}`, new Date(Date.now() - 30 * DAY_MS + i * 1000).toISOString());
  }
  fs.mkdirSync(path.join(dataDir, "call_logs"), { recursive: true });
}

const ids = () =>
  (
    core.getDbInstance().prepare("SELECT id FROM call_logs ORDER BY id").all() as { id: string }[]
  ).map((row) => row.id);

test("with the switch off, rotation keeps rows older than the retention", () => {
  seedOldRows(3);
  updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
  rotateCallLogs();
  assert.deepEqual(ids(), ["old-0", "old-1", "old-2"]);
});

// A backup import can store these. The start-up pass and the 6-hour pass read them as off.
for (const stored of [null, 0]) {
  test(`with the switch stored as ${stored}, rotation keeps rows older than the retention`, () => {
    seedOldRows(3);
    updateDatabaseSettings({ retention: { autoCleanupEnabled: stored as unknown as boolean } });
    rotateCallLogs();
    assert.deepEqual(ids(), ["old-0", "old-1", "old-2"]);
  });
}

test("with the switch off, the row-count limit still applies", () => {
  seedOldRows(3);
  updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
  process.env.CALL_LOGS_TABLE_MAX_ROWS = "2";
  rotateCallLogs();
  delete process.env.CALL_LOGS_TABLE_MAX_ROWS;
  assert.deepEqual(ids(), ["old-1", "old-2"]);
});

test("with the switch on, rotation deletes old rows as before", () => {
  seedOldRows(3);
  updateDatabaseSettings({ retention: { autoCleanupEnabled: true } });
  rotateCallLogs();
  assert.deepEqual(ids(), []);
});
