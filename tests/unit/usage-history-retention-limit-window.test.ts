/**
 * Retention must not purge usage_history rows that a running usage limit still sums.
 *
 * Per-key USD limits (weekly window) and input/output token limits (daily, weekly or
 * monthly window) add up raw usage_history rows from their window start. With a
 * usage-history retention shorter than the window, the purge deleted spend the window
 * still counted, and the limit reopened before its reset.
 */

import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-usage-retention-window-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "usage-retention-window-secret";
process.env.APP_LOG_TO_FILE = "false";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { cleanupUsageHistory } = await import("../../src/lib/db/cleanup.ts");
const { cleanupExpiredLogs } = await import("../../src/lib/compliance/index.ts");
const usageLimits = await import("../../src/lib/usage/apiKeyUsageLimits.ts");
const tokenLimits = await import("../../src/lib/db/tokenLimits.ts");
const { getEffectiveUsageHistoryRetentionDays } =
  await import("../../src/lib/usage/usageHistoryRetention.ts");
const { getRawDataCutoffDate } = await import("../../src/lib/usage/aggregateHistory.ts");

const DAY_MS = 86_400_000;
// Tuesday 2026-03-31 12:00 UTC, the last day of a 31-day month.
const NOW = Date.UTC(2026, 2, 31, 12, 0, 0);

test.after(() => {
  mock.timers.reset();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  const db = core.getDbInstance();
  db.prepare("DELETE FROM usage_history").run();
  db.prepare("DELETE FROM daily_usage_summary").run();
  db.prepare("UPDATE api_keys SET usage_limit_enabled = 0").run();
  db.prepare("DELETE FROM key_value WHERE namespace = 'usageRollup'").run();
  for (const id of tokenLimitIds.splice(0)) tokenLimits.deleteTokenLimit(id);
  apiKeysDb.clearApiKeyCaches();
});

const tokenLimitIds: string[] = [];

function logUsage(apiKeyId: string, timestamp: number, input: number) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO usage_history
         (api_key_id, timestamp, provider, model, tokens_input, tokens_output, success)
       VALUES (?, ?, 'claude', 'claude-opus-4-8', ?, 0, 1)`
    )
    .run(apiKeyId, new Date(timestamp).toISOString(), input);
}

function remainingUsage(apiKeyId: string): string[] {
  return (
    core
      .getDbInstance()
      .prepare("SELECT timestamp FROM usage_history WHERE api_key_id = ? ORDER BY timestamp")
      .all(apiKeyId) as Array<{ timestamp: string }>
  ).map((row) => row.timestamp);
}

async function atNow<T>(run: () => Promise<T>): Promise<T> {
  mock.timers.enable({ apis: ["Date"], now: NOW });
  try {
    return await run();
  } finally {
    mock.timers.reset();
  }
}

async function weeklyLimitedKey(name: string) {
  await updatePricing({
    claude: {
      "claude-opus-4-8": { input: 1, cached: 1, output: 1, reasoning: 1, cache_creation: 1 },
    },
  });
  const created = await apiKeysDb.createApiKey(name, `machine-${name}`);
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    weeklyUsageLimitUsd: 5,
  });
  apiKeysDb.clearApiKeyCaches();
  return created;
}

async function weeklyStatus(key: { key: string }) {
  const metadata = await apiKeysDb.getApiKeyMetadata(key.key);
  assert.ok(metadata);
  return usageLimits.getApiKeyUsageLimitStatus(metadata, {
    now: () => NOW,
    getProviderConnectionById: async () => null,
    getProviderConnections: async () => [],
    getProviderLimitsCache: () => null,
    getAllProviderLimitsCache: () => ({}),
  });
}

test("the usage-history purge keeps the spend a weekly USD limit still sums", async () => {
  const key = await weeklyLimitedKey("weekly-purge");
  logUsage(key.id, NOW - 4 * DAY_MS, 6_000_000); // $6 inside the rolling week
  logUsage(key.id, NOW - 20 * DAY_MS, 1_000_000); // outside every window

  updateDatabaseSettings({ retention: { usageHistory: 2 } } as never);
  try {
    const result = await atNow(() => cleanupUsageHistory());
    assert.equal(result.errors, 0);
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
  }

  const status = await weeklyStatus(key);
  assert.equal(status.weeklySpentUsd, 6);
  assert.equal(status.weeklyExceeded, true, "the $5 weekly limit stays closed until its reset");
  assert.deepEqual(remainingUsage(key.id), [new Date(NOW - 4 * DAY_MS).toISOString()]);
});

test("the startup retention pass keeps the spend a weekly USD limit still sums", async () => {
  const key = await weeklyLimitedKey("weekly-boot");
  logUsage(key.id, NOW - 4 * DAY_MS, 6_000_000);
  logUsage(key.id, NOW - 20 * DAY_MS, 1_000_000);

  const previous = process.env.CALL_LOG_RETENTION_DAYS;
  process.env.CALL_LOG_RETENTION_DAYS = "90";
  updateDatabaseSettings({ retention: { usageHistory: 2 } });
  try {
    await atNow(() => cleanupExpiredLogs());
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: 30 } });
    if (previous === undefined) delete process.env.CALL_LOG_RETENTION_DAYS;
    else process.env.CALL_LOG_RETENTION_DAYS = previous;
  }

  const status = await weeklyStatus(key);
  assert.equal(status.weeklySpentUsd, 6);
  assert.equal(status.weeklyExceeded, true);
  assert.deepEqual(remainingUsage(key.id), [new Date(NOW - 4 * DAY_MS).toISOString()]);
});

test("the usage-history purge keeps the tokens a monthly input-token limit still sums", async () => {
  const key = await apiKeysDb.createApiKey("monthly-input", "machine-monthly-input");
  const limit = tokenLimits.upsertTokenLimit({
    apiKeyId: key.id,
    scopeType: "global",
    metric: "input",
    tokenLimit: 1_000,
    resetInterval: "monthly",
    resetTime: "00:00",
  });
  tokenLimitIds.push(limit.id);
  const monthStart = Date.UTC(2026, 2, 1, 0, 0, 0);
  logUsage(key.id, monthStart + DAY_MS, 800); // March 2nd, inside this month's window
  logUsage(key.id, monthStart - 3 * DAY_MS, 500); // February, outside it

  updateDatabaseSettings({ retention: { usageHistory: 7 } } as never);
  try {
    await atNow(() => cleanupUsageHistory());
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
  }

  assert.equal(tokenLimits.getWindowUsage(limit, NOW), 800);
  assert.deepEqual(remainingUsage(key.id), [new Date(monthStart + DAY_MS).toISOString()]);
});

test("without a limit that needs older rows, the configured retention is used as is", async () => {
  const key = await apiKeysDb.createApiKey("no-limit", "machine-no-limit");
  logUsage(key.id, NOW - 4 * DAY_MS, 6_000_000);
  logUsage(key.id, NOW - 1 * DAY_MS, 1_000);

  assert.equal(getEffectiveUsageHistoryRetentionDays(2, NOW), 2);
  updateDatabaseSettings({ retention: { usageHistory: 2 } } as never);
  try {
    await atNow(() => cleanupUsageHistory());
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
  }

  assert.deepEqual(remainingUsage(key.id), [new Date(NOW - 1 * DAY_MS).toISOString()]);
});

test("a longer configured retention is never shortened", async () => {
  await weeklyLimitedKey("weekly-long-retention");
  assert.equal(getEffectiveUsageHistoryRetentionDays(30, NOW), 30);
  assert.equal(getEffectiveUsageHistoryRetentionDays(2, NOW), 8);
});

test("the analytics raw/rollup boundary moves with the purge boundary", async () => {
  await weeklyLimitedKey("weekly-analytics");
  updateDatabaseSettings({ retention: { usageHistory: 2 } } as never);
  try {
    const cutoff = await atNow(() => getRawDataCutoffDate());
    const expected = new Date(NOW);
    expected.setDate(expected.getDate() - 8);
    assert.equal(cutoff, expected.toISOString().split("T")[0]);
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
  }
});
