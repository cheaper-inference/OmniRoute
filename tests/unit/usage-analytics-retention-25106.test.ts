import assert from "node:assert/strict";
import test, { mock } from "node:test";

const core = await import("../../src/lib/db/core.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { cleanupUsageHistory } = await import("../../src/lib/db/cleanup.ts");
const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");
const { GET } = await import("../../src/app/api/usage/analytics/route.ts");
const { clearAnalyticsResponseCache } =
  await import("../../src/lib/usage/analyticsResponseCache.ts");

const older = "2026-02-10T12:00:00.000Z";
const newer = "2026-02-27T12:00:00.000Z";
const keyId = "synthetic-key";

test.beforeEach(() => {
  const db = core.getDbInstance();
  db.exec("DELETE FROM usage_history; DELETE FROM daily_usage_summary;");
  db.prepare("DELETE FROM key_value WHERE namespace = 'usageRollup'").run();
  updateDatabaseSettings({ retention: { usageHistory: 7 } });
  mock.timers.enable({ apis: ["Date"], now: new Date("2026-03-01T12:00:00.000Z") });
});

test.afterEach(() => {
  mock.timers.reset();
  clearAnalyticsResponseCache();
});

test.after(() => core.resetDbInstance());

function seed(timestamp: string, count: number, apiKeyId = keyId, model = "test-model") {
  const db = core.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO usage_history
      (timestamp, provider, model, api_key_id, tokens_input, tokens_output, tokens_cache_read,
       provider_cost_usd, success)
     VALUES (?, 'test-provider', ?, ?, 10, 5, 0, 0.01, 1)`
  );
  db.transaction(() => {
    for (let i = 0; i < count; i++) insert.run(timestamp, model, apiKeyId);
  })();
}

async function report(apiKeyId?: string) {
  clearAnalyticsResponseCache();
  const url = new URL("http://localhost/api/usage/analytics");
  url.searchParams.set("startDate", "2026-02-01T00:00:00.000Z");
  url.searchParams.set("endDate", "2026-02-28T23:59:59.999Z");
  url.searchParams.set("presets", "ytd");
  if (apiKeyId) url.searchParams.set("apiKeyIds", apiKeyId);
  const response = await GET(new Request(url));
  assert.equal(response.status, 200);
  return (await response.json()) as {
    summary: {
      totalRequests: number;
      totalTokens: number;
      totalCost: number;
      cachedInputTokensComplete: boolean;
    };
    dailyTrend: { date: string; requests: number }[];
    dailyCostByApiKey: { date: string }[];
    presetSummaries: { ytd: { totalCost: number } };
  };
}

function checkReport(
  body: Awaited<ReturnType<typeof report>>,
  oldRequests: number,
  newRequests: number
) {
  const total = oldRequests + newRequests;
  assert.equal(body.summary.totalRequests, total);
  assert.equal(body.summary.totalTokens, total * 15);
  assert.equal(body.summary.totalCost, total / 100);
  assert.equal(body.presetSummaries.ytd.totalCost, total / 100);
  assert.deepEqual(
    body.dailyTrend.map(({ date, requests }) => [date, requests]),
    [
      ...(oldRequests ? [["2026-02-10", oldRequests]] : []),
      ...(newRequests ? [["2026-02-27", newRequests]] : []),
    ]
  );
}

test("increasing raw retention does not hide archived requests or costs", async () => {
  seed(older, 100);
  seed(newer, 5, "other-key");
  assert.deepEqual(await cleanupUsageHistory(), { deleted: 100, errors: 0 });
  checkReport(await report(), 100, 5);

  updateDatabaseSettings({ retention: { usageHistory: 90 } });
  const expanded = await report();
  checkReport(expanded, 100, 5);
  assert.deepEqual(
    expanded.dailyCostByApiKey.map(({ date }) => date),
    ["2026-02-27"]
  );
  const scoped = await report("other-key");
  checkReport(scoped, 0, 5);
  assert.equal(scoped.summary.cachedInputTokensComplete, false);
  // Archives created before purge watermarks were recorded remain readable.
  core.getDbInstance().prepare("DELETE FROM key_value WHERE namespace = 'usageRollup'").run();
  checkReport(await report(), 100, 5);
});

test("an archive snapshot may overlap the raw rows it represents", async () => {
  seed(older, 3);
  seed(newer, 2, "other-key");
  const result = await rollupUsageHistoryBeforeDate("2026-02-11");
  assert.equal(result.errors, 0);
  assert.equal(result.inserted, 1);
  // This group was not part of the archive snapshot and must still be counted.
  seed(older, 1, keyId, "another-model");

  checkReport(await report(), 4, 2);
  updateDatabaseSettings({ retention: { usageHistory: 90 } });
  checkReport(await report(), 4, 2);
  checkReport(await report(keyId), 4, 0);
  checkReport(await report("other-key"), 0, 2);
});

test("late raw rows on a purged day count once before and after the late rollup", async () => {
  seed(older, 3);
  seed(newer, 2, "other-key");
  assert.deepEqual(await cleanupUsageHistory(), { deleted: 3, errors: 0 });

  updateDatabaseSettings({ retention: { usageHistory: 90 } });
  seed(older, 1);
  checkReport(await report(), 4, 2);

  assert.deepEqual(await cleanupUsageHistory(), { deleted: 0, errors: 0 });
  checkReport(await report(), 4, 2);
  checkReport(await report(keyId), 1, 0);
  checkReport(await report("other-key"), 0, 2);
});
