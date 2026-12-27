import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-usage-cutoff-day-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const databaseSettings = await import("../../src/lib/db/databaseSettings.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const usageStats = await import("../../src/lib/usage/usageStats.ts");
const { getRawDataCutoffDate } = await import("../../src/lib/usage/aggregateHistory.ts");

function previousDay(date: string): string {
  const day = new Date(`${date}T00:00:00.000Z`);
  day.setUTCDate(day.getUTCDate() - 1);
  return day.toISOString().slice(0, 10);
}

async function saveRawRow(timestamp: string, input: number) {
  await usageHistory.saveRequestUsage({
    provider: "cutoff-provider",
    model: "cutoff-model",
    tokens: { input, output: 1 },
    success: true,
    timestamp,
  });
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  const current = databaseSettings.getUserDatabaseSettings();
  databaseSettings.updateDatabaseSettings({
    aggregation: { ...current.aggregation, enabled: true },
  });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("with aggregation on, raw usage counts the start of the cutoff day and not the day before", async () => {
  const cutoff = await getRawDataCutoffDate();
  await saveRawRow(`${cutoff}T00:00:00.000Z`, 10);
  await saveRawRow(`${previousDay(cutoff)}T23:59:59.999Z`, 1000);

  const stats = await usageStats.getUsageStats();

  assert.equal(stats.totalRequests, 1);
  assert.equal(stats.totalPromptTokens, 10);
});

test("with aggregation on, a timestamp stored with an offset is cut by its UTC date", async () => {
  const cutoff = await getRawDataCutoffDate();
  // 23:30 at -02:00 on the day before is 01:30 UTC on the cutoff day: counted.
  await saveRawRow(`${previousDay(cutoff)}T23:30:00-02:00`, 10);
  // 01:00 at +02:00 on the cutoff day is 23:00 UTC on the day before: not counted.
  await saveRawRow(`${cutoff}T01:00:00+02:00`, 1000);

  const stats = await usageStats.getUsageStats();

  assert.equal(stats.totalRequests, 1);
  assert.equal(stats.totalPromptTokens, 10);
});
