/**
 * Regression tests for getRawDataCutoffDate() / GET /api/usage/history when
 * retention.usageHistory is increased after older rows were rolled up and purged.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { seedDataDirFromTemplate } from "../_setup/dbTemplate.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-history-cutoff-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const databaseSettings = await import("../../src/lib/db/databaseSettings.ts");
const cleanup = await import("../../src/lib/db/cleanup.ts");
const aggregateHistory = await import("../../src/lib/usage/aggregateHistory.ts");
const usageStats = await import("../../src/lib/usage/usageStats.ts");
const historyRoute = await import("../../src/app/api/usage/history/route.ts");
const analyticsCache = await import("../../src/lib/usage/analyticsResponseCache.ts");

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  seedDataDirFromTemplate(core, TEST_DATA_DIR);
  analyticsCache.clearAnalyticsResponseCache();
}

function seedRawRequests(dateIsoPrefix: string, count: number) {
  const db = core.getDbInstance();
  const stmt = db.prepare(
    `INSERT INTO usage_history
      (provider, model, connection_id, tokens_input, tokens_output, success, latency_ms, timestamp)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (let i = 0; i < count; i++) {
    const sec = String(i % 60).padStart(2, "0");
    const min = String(Math.floor(i / 60)).padStart(2, "0");
    stmt.run(
      "openai",
      "gpt-4o",
      "conn-1",
      100,
      50,
      1,
      120,
      `${dateIsoPrefix}T12:${min}:${sec}.000Z`
    );
  }
}

function setUsageRetentionDays(days: number) {
  const current = databaseSettings.getUserDatabaseSettings();
  databaseSettings.updateDatabaseSettings({
    retention: { ...current.retention, usageHistory: days },
    aggregation: { ...current.aggregation, enabled: true },
  });
}

test.beforeEach(() => {
  resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("getRawDataCutoffDate and GET /api/usage/history preserve archived summaries after retention increases", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(7);

  seedRawRequests("2026-02-10", 100);
  seedRawRequests("2026-02-27", 5);

  const cleanupResult = await cleanup.cleanupUsageHistory();
  assert.equal(cleanupResult.errors, 0);

  const cutoffBefore = await aggregateHistory.getRawDataCutoffDate();
  assert.equal(cutoffBefore, "2026-02-22");

  const statsBefore = await usageStats.getUsageStats();
  assert.equal(statsBefore.totalRequests, 105);

  // Increase retention from 7 days to 90 days without touching either usage table.
  setUsageRetentionDays(90);
  analyticsCache.clearAnalyticsResponseCache();

  const cutoffAfter = await aggregateHistory.getRawDataCutoffDate();
  assert.equal(cutoffAfter, "2026-02-11");

  const statsAfter = await usageStats.getUsageStats();
  assert.equal(statsAfter.totalRequests, 105);

  const historyRes = await historyRoute.GET(
    new Request("http://localhost/api/usage/history", { method: "GET" })
  );
  assert.equal(historyRes.status, 200);
  const historyBody = await historyRes.json();
  assert.equal(historyBody.totalRequests, 105);
});

test("getRawDataCutoffDate preserves legacy daily summaries when usageHistoryPurgedBefore is absent", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(90);

  const db = core.getDbInstance();
  db.prepare(
    `INSERT INTO daily_usage_summary
      (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cost)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run("openai", "gpt-4o", "2026-02-10", 100, 10_000, 5_000, 1.0);

  seedRawRequests("2026-02-27", 5);
  assert.equal(await aggregateHistory.getRawDataCutoffDate(), "2026-02-11");
  assert.equal((await usageStats.getUsageStats()).totalRequests, 105);
});

test("getRawDataCutoffDate does not hide unpurged raw rows or double-count after retention increases", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(7);

  seedRawRequests("2026-02-10", 100);
  const cleanupResult = await cleanup.cleanupUsageHistory();
  assert.equal(cleanupResult.errors, 0);

  // Add raw rows after the purged day (2026-02-15) and near present (2026-02-27),
  // then raise retention to 90 days.
  seedRawRequests("2026-02-15", 3);
  seedRawRequests("2026-02-27", 5);
  setUsageRetentionDays(90);
  analyticsCache.clearAnalyticsResponseCache();

  const stats = await usageStats.getUsageStats();
  assert.equal(stats.totalRequests, 108);
});

test("getUsageStats does not count archived quota readings as requests", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(90);

  // What `npm run backfill-aggregation` stores: 40 quota readings, no model and no tokens.
  const insertReading = core.getDbInstance().prepare(
    `INSERT INTO quota_snapshots (provider, connection_id, window_key, raw_data, created_at)
     VALUES (?, ?, ?, ?, ?)`
  );
  for (let i = 0; i < 40; i++) {
    const minute = String(i).padStart(2, "0");
    insertReading.run("openai", "conn-1", "daily", "{}", `2026-02-20T10:${minute}:00.000Z`);
  }
  const backfill = await aggregateHistory.rollupDailyUsage("2026-02-20", "2026-02-20");
  assert.equal(backfill.errors, 0);
  assert.equal(backfill.inserted, 1);

  seedRawRequests("2026-02-27", 5);
  assert.equal((await usageStats.getUsageStats()).totalRequests, 5);
});

test("getRawDataCutoffDate keeps legacy summaries visible when no raw row is left", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(90);

  core
    .getDbInstance()
    .prepare(
      `INSERT INTO daily_usage_summary
        (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cost)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run("openai", "gpt-4o", "2026-02-10", 100, 10_000, 5_000, 1.0);

  assert.equal(await aggregateHistory.getRawDataCutoffDate(), "2026-02-11");
  assert.equal((await usageStats.getUsageStats()).totalRequests, 100);
});

test("getUsageStats counts a row of a purged day that arrived after the purge", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-03-01T12:00:00.000Z") });
  setUsageRetentionDays(7);
  seedRawRequests("2026-02-10", 1);
  assert.equal((await cleanup.cleanupUsageHistory()).errors, 0);

  seedRawRequests("2026-02-09", 5);
  seedRawRequests("2026-02-27", 1);
  assert.equal((await usageStats.getUsageStats()).totalRequests, 7);

  setUsageRetentionDays(90);
  assert.equal((await usageStats.getUsageStats()).totalRequests, 7);

  // The next cleanup adds the late rows to the summary: they must not count twice.
  assert.equal((await cleanup.cleanupUsageHistory()).errors, 0);
  assert.equal((await usageStats.getUsageStats()).totalRequests, 7);
});
