/**
 * With retention.autoCleanupEnabled off, the retention pass at server start must not delete
 * history by age. The row-count limits of the log tables still apply.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-boot-cleanup-switch-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "boot-cleanup-switch-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { runAutoCleanup } = await import("../../src/lib/db/cleanup.ts");

const OLD = new Date(Date.now() - 4000 * 86_400_000).toISOString();
const TABLES = [
  "usage_history",
  "call_logs",
  "proxy_logs",
  "request_detail_logs",
  "audit_log",
  "mcp_tool_audit",
];

function seedOldRows(id: string, timestamp: string) {
  const db = core.getDbInstance();
  db.prepare(
    "INSERT INTO usage_history (provider, model, timestamp) VALUES ('openai', 'm', ?)"
  ).run(timestamp);
  db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, detail_state)
     VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'm', 'openai', 'none')`
  ).run(id, timestamp);
  db.prepare("INSERT INTO proxy_logs (id, timestamp) VALUES (?, ?)").run(id, timestamp);
  db.prepare("INSERT INTO request_detail_logs (id, timestamp) VALUES (?, ?)").run(id, timestamp);
  compliance.logAuditEvent({ action: "test.old-entry", createdAt: timestamp });
  db.prepare("INSERT INTO mcp_tool_audit (tool_name, created_at) VALUES ('t', ?)").run(timestamp);
}

/** Rows of each table that are as old as the seeded ones. */
function oldRows(): Record<string, number> {
  const db = core.getDbInstance();
  return Object.fromEntries(
    TABLES.map((table) => {
      const column = table === "mcp_tool_audit" ? "created_at" : "timestamp";
      const row = db
        .prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${column} < ?`)
        .get(new Date(Date.now() - 3000 * 86_400_000).toISOString());
      return [table, (row as { n: number }).n];
    })
  );
}

const each = (n: number) => Object.fromEntries(TABLES.map((table) => [table, n]));

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  compliance.initAuditLog();
  delete process.env.CALL_LOGS_TABLE_MAX_ROWS;
  delete process.env.PROXY_LOGS_TABLE_MAX_ROWS;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("the start-up pass keeps old history when automatic clean-up is off", async () => {
  updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
  seedOldRows("a", OLD);

  await compliance.cleanupExpiredLogs();

  assert.deepEqual(oldRows(), each(1));
});

// A backup import can store these. The 6-hour pass reads them as off.
for (const stored of [null, 0]) {
  test(`the start-up pass keeps old history when the switch is stored as ${stored}`, async () => {
    updateDatabaseSettings({
      retention: { autoCleanupEnabled: stored as unknown as boolean },
    });
    seedOldRows("a", OLD);

    await compliance.cleanupExpiredLogs();
    await runAutoCleanup();

    assert.deepEqual(oldRows(), each(1));
  });
}

test("the row-count limits still apply when automatic clean-up is off", async () => {
  updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
  process.env.CALL_LOGS_TABLE_MAX_ROWS = "2";
  process.env.PROXY_LOGS_TABLE_MAX_ROWS = "2";
  for (const id of ["a", "b", "c"]) seedOldRows(id, OLD);

  const result = await compliance.cleanupExpiredLogs();

  assert.equal(result.trimmedCallLogs, 1);
  assert.equal(result.trimmedProxyLogs, 1);
  assert.deepEqual(oldRows(), { ...each(3), call_logs: 2, proxy_logs: 2 });
});

test("the start-up pass still deletes old history when automatic clean-up is on", async () => {
  seedOldRows("a", OLD);

  await compliance.cleanupExpiredLogs();

  assert.deepEqual(oldRows(), each(0));
});
