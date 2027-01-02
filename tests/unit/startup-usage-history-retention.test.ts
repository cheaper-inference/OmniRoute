import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-startup-usage-retention-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { cleanupUsageHistory } = await import("../../src/lib/db/cleanup.ts");
const { cleanupExpiredLogs } = await import("../../src/lib/compliance/index.ts");

const dayMs = 86_400_000;
const now = Date.UTC(2026, 5, 15, 12);
const withinLongWindow = new Date(now - 30 * dayMs).toISOString();
const expiredInBothWindows = new Date(now - 120 * dayMs).toISOString();
const newest = new Date(now - dayMs).toISOString();

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function seed(usageHistory: number) {
  const db = getDbInstance();
  db.exec("DELETE FROM usage_history; DELETE FROM daily_usage_summary; DELETE FROM call_logs");
  db.prepare("DELETE FROM key_value WHERE namespace = 'usageRollup'").run();
  updateDatabaseSettings({ retention: { autoCleanupEnabled: true, usageHistory } });

  const insertUsage = db.prepare(
    `INSERT INTO usage_history
      (timestamp, provider, model, tokens_input, tokens_output, provider_cost_usd, success)
      VALUES (?, 'fixture-provider', 'fixture-model', 10, 5, 0.125, 1)`
  );
  const insertLog = db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status)
      VALUES (?, ?, 'POST', '/v1/chat/completions', 200)`
  );
  for (const [index, time] of [expiredInBothWindows, withinLongWindow, newest].entries()) {
    insertUsage.run(time);
    insertLog.run(`fixture-call-${index}`, time);
  }
  return db;
}

function usageSnapshot(db: ReturnType<typeof getDbInstance>) {
  const raw = db.prepare("SELECT timestamp FROM usage_history ORDER BY timestamp").all() as Array<{
    timestamp: string;
  }>;
  const archived = db
    .prepare(
      `SELECT date, total_requests, total_input_tokens, total_output_tokens, total_cost
       FROM daily_usage_summary ORDER BY date`
    )
    .all() as Array<{
    date: string;
    total_requests: number;
    total_input_tokens: number;
    total_output_tokens: number;
    total_cost: number;
  }>;
  return {
    raw: raw.map(({ timestamp }) => timestamp),
    archived: archived.map(
      ({ date, total_requests, total_input_tokens, total_output_tokens, total_cost }) => [
        date,
        total_requests,
        total_input_tokens,
        total_output_tokens,
        total_cost,
      ]
    ),
  };
}

for (const [usageDays, callLogDays] of [
  [90, 7],
  [7, 90],
]) {
  test(`startup uses ${usageDays}-day usage history, not ${callLogDays}-day call logs`, async (t) => {
    const previous = process.env.CALL_LOG_RETENTION_DAYS;
    process.env.CALL_LOG_RETENTION_DAYS = String(callLogDays);
    t.after(() => {
      if (previous === undefined) delete process.env.CALL_LOG_RETENTION_DAYS;
      else process.env.CALL_LOG_RETENTION_DAYS = previous;
    });
    t.mock.timers.enable({ apis: ["Date"], now });

    const db = seed(usageDays);
    const scheduled = await cleanupUsageHistory();
    assert.equal(scheduled.errors, 0);
    const expected = usageSnapshot(db);
    const oldTimestamps =
      usageDays === 7 ? [expiredInBothWindows, withinLongWindow] : [expiredInBothWindows];
    assert.deepEqual(expected.raw, usageDays === 7 ? [newest] : [withinLongWindow, newest]);
    assert.deepEqual(
      expected.archived,
      oldTimestamps.map((time) => [time.slice(0, 10), 1, 10, 5, 0.125])
    );

    seed(usageDays);
    const boot = await cleanupExpiredLogs();
    assert.equal(boot.deletedUsage, scheduled.deleted, "startup and scheduled usage cutoff");
    assert.deepEqual(usageSnapshot(db), expected, "same raw rows and rolled-up totals");
    assert.equal(boot.deletedCallLogs, callLogDays === 7 ? 2 : 1);
    assert.equal(boot.callRetentionDays, callLogDays);
  });
}

test("startup skips usage deletion when it cannot read the usage retention policy", async (t) => {
  const previous = process.env.CALL_LOG_RETENTION_DAYS;
  process.env.CALL_LOG_RETENTION_DAYS = "7";
  t.after(() => {
    if (previous === undefined) delete process.env.CALL_LOG_RETENTION_DAYS;
    else process.env.CALL_LOG_RETENTION_DAYS = previous;
  });
  t.mock.timers.enable({ apis: ["Date"], now });
  const db = seed(90);
  const prepare = db.prepare.bind(db);
  t.mock.method(db, "prepare", (sql: string) => {
    if (sql === "SELECT key, value FROM key_value WHERE namespace = ?") {
      throw new Error("synthetic settings read failure");
    }
    return prepare(sql);
  });

  const boot = await cleanupExpiredLogs();
  assert.equal(boot.deletedUsage, 0);
  assert.deepEqual(usageSnapshot(db), {
    raw: [expiredInBothWindows, withinLongWindow, newest],
    archived: [],
  });
  assert.equal(boot.deletedCallLogs, 2, "independent call-log cleanup still runs");
});
