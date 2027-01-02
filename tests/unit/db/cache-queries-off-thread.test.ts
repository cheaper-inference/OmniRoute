// #25700: GET /api/cache and GET /api/settings/cache-metrics run usage_history aggregates
// off the event loop via readQueryOffThread + createSharedRead.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";

import type { ReadQueryName } from "../../../src/lib/db/readQueries.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-off-thread-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
delete process.env.OMNIROUTE_CACHE_METRICS_MIN_COMPUTE_MS;

const core = await import("../../../src/lib/db/core.ts");
const accessTokens = await import("../../../src/lib/db/accessTokens.ts");
const { executeReadQuery } = await import("../../../src/lib/db/readQueries.ts");
const offThread = await import("../../../src/lib/db/readQueryOffThread.ts");
const analyticsCache = await import("../../../src/lib/usage/analyticsResponseCache.ts");
const cacheRoute = await import("../../../src/app/api/cache/route.ts");
const settingsCacheMetricsRoute =
  await import("../../../src/app/api/settings/cache-metrics/route.ts");

interface CacheApiPayload {
  semanticCache: Record<string, unknown>;
  promptCache: {
    estimated: boolean;
    totalRequests: number;
    requestsWithCacheControl: number;
    totalInputTokens: number;
    totalCachedTokens: number | null;
    totalCacheCreationTokens: number | null;
    totalCachedTokensComplete: boolean;
    totalCacheCreationTokensComplete: boolean;
    savingsComplete: boolean;
    tokensSaved: number | null;
    estimatedCostSaved: number | null;
    byProvider: Record<string, unknown>;
    byStrategy: Record<string, unknown>;
    lastUpdated?: string;
  };
  trend: Array<{
    estimated: boolean;
    timestamp: string;
    requests: number;
    cachedRequests: number;
    inputTokens: number;
    cachedTokens: number | null;
    cacheCreationTokens: number | null;
    cachedTokensComplete: boolean;
    cacheCreationTokensComplete: boolean;
  }>;
  idempotency: Record<string, unknown>;
  config: { semanticCacheEnabled: boolean };
}

const db = core.getDbInstance();
db.exec(`
  WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 400)
    INSERT INTO usage_history (
      provider, model, combo_strategy, tokens_input, tokens_output,
      tokens_cache_read, tokens_cache_creation, usage_provenance, success, timestamp
    )
    SELECT
      CASE i % 3 WHEN 0 THEN 'anthropic' WHEN 1 THEN 'openai' ELSE NULL END,
      'cache-test-model',
      CASE i % 3 WHEN 0 THEN 'priority' WHEN 1 THEN 'direct' ELSE NULL END,
      1000,
      100,
      CASE WHEN i % 2 = 0 THEN 600 ELSE 0 END,
      CASE WHEN i % 5 = 0 THEN 200 ELSE 0 END,
      CASE WHEN i % 11 = 0 THEN 'estimated' ELSE NULL END,
      1,
      strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-' || (i % 180) || ' minutes')
    FROM n;
`);

const { secret } = accessTokens.createAccessToken({ name: "cache-off-thread", scope: "read" });

const getCache = (query = "") =>
  cacheRoute.GET(new NextRequest(`http://localhost/api/cache${query}`, { method: "GET" }));

const deleteCache = () =>
  cacheRoute.DELETE(new NextRequest("http://localhost/api/cache", { method: "DELETE" }));

const getSettingsCacheMetrics = () =>
  settingsCacheMetricsRoute.GET(
    new Request("http://localhost/api/settings/cache-metrics", {
      headers: { authorization: `Bearer ${secret}` },
    })
  );

function resetEnv() {
  offThread.__setReadQueryRunnerForTests(null);
  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
  delete process.env.OMNIROUTE_CACHE_METRICS_MIN_COMPUTE_MS;
  analyticsCache.clearAnalyticsResponseCache();
}

test.beforeEach(async () => {
  resetEnv();
  // Ensure shared read state starts clean for each test.
  await deleteCache();
});

test.after(() => {
  resetEnv();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.DATA_DIR;
  delete process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE;
});

async function usageHistoryOnMainConnection(work: () => Promise<unknown>): Promise<string[]> {
  const seen: string[] = [];
  const original = db.prepare;
  db.prepare = function (this: typeof db, sql: string) {
    if (/FROM usage_history\b/.test(sql)) seen.push(sql);
    return original.call(this, sql);
  } as typeof db.prepare;
  try {
    await work();
  } finally {
    db.prepare = original;
  }
  return seen;
}

type ControlledRun = {
  name: string;
  params: Record<string, string | number | null> | undefined;
  resolve: (rows: unknown[]) => void;
  reject: (err: Error) => void;
};

function controlledRunner(): ControlledRun[] {
  const runs: ControlledRun[] = [];
  offThread.__setReadQueryRunnerForTests(
    (_file, name, params) =>
      new Promise((resolve, reject) => {
        runs.push({ name, params, resolve, reject });
      })
  );
  return runs;
}

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

function totalsRows(totalRequests: number) {
  return [
    {
      totalRequests,
      totalInputTokens: totalRequests * 1000,
      totalCachedTokens: totalRequests * 500,
      totalCacheCreationTokens: totalRequests * 100,
      estimated: 0,
      totalCachedTokensComplete: 1,
      totalCacheCreationTokensComplete: 1,
      cachedRequests: totalRequests,
    },
  ];
}

function trendRows(requests: number) {
  return [
    {
      hour: "2026-01-01T00:00:00Z",
      requests,
      cachedRequests: requests,
      inputTokens: requests * 1000,
      cachedTokens: requests * 500,
      cacheCreationTokens: 0,
      estimated: 0,
      cachedTokensComplete: 1,
      cacheCreationTokensComplete: 1,
    },
  ];
}

function stripLastUpdated<T extends { lastUpdated?: string }>(value: T): Omit<T, "lastUpdated"> {
  const copy = { ...value };
  delete copy.lastUpdated;
  return copy;
}

async function waitForRun(
  runs: ControlledRun[],
  predicate: (run: ControlledRun) => boolean,
  timeoutMs = 5_000
): Promise<ControlledRun> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const match = runs.find(predicate);
    if (match) return match;
    await tick();
  }
  throw new Error(
    `Timed out waiting for controlled run (seen: ${runs.map((r) => r.name).join(",")})`
  );
}

async function resolveCacheCycle(runs: ControlledRun[], startIndex: number, count: number) {
  const isAtOrAfter = (name: string) => (run: ControlledRun) =>
    runs.indexOf(run) >= startIndex && run.name === name;

  const [totalsRun, trendRun] = await Promise.all([
    waitForRun(runs, isAtOrAfter("cacheTotals")),
    waitForRun(runs, isAtOrAfter("cacheTrend")),
  ]);
  totalsRun.resolve(totalsRows(count));

  const providerRun = await waitForRun(runs, isAtOrAfter("cacheByProvider"));
  providerRun.resolve([]);

  const strategyRun = await waitForRun(runs, isAtOrAfter("cacheByStrategy"));
  strategyRun.resolve([]);

  trendRun.resolve(trendRows(count));
}

test("GET /api/cache and GET /api/settings/cache-metrics run zero usage_history queries on main connection and match in-process payload", async () => {
  process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD = "false";
  let expectedCache!: CacheApiPayload;
  let expectedSettingsMetrics!: CacheApiPayload["promptCache"];
  const inProcessStatements = await usageHistoryOnMainConnection(async () => {
    const cacheRes = await getCache();
    assert.equal(cacheRes.status, 200);
    expectedCache = (await cacheRes.json()) as CacheApiPayload;

    const settingsRes = await getSettingsCacheMetrics();
    assert.equal(settingsRes.status, 200);
    expectedSettingsMetrics = (await settingsRes.json()) as CacheApiPayload["promptCache"];
  });
  // cacheTotals, cacheByProvider, cacheByStrategy, cacheTrend (4) + settings cache-metrics (3)
  assert.equal(inProcessStatements.length, 7);

  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
  await deleteCache();
  let ticks = 0;
  const timer = setInterval(() => {
    ticks += 1;
  }, 1);
  let actualCache!: CacheApiPayload;
  let actualSettingsMetrics!: CacheApiPayload["promptCache"];
  const offLoopStatements = await usageHistoryOnMainConnection(async () => {
    const [cacheRes, settingsRes] = await Promise.all([getCache(), getSettingsCacheMetrics()]);
    assert.equal(cacheRes.status, 200);
    assert.equal(settingsRes.status, 200);
    actualCache = (await cacheRes.json()) as CacheApiPayload;
    actualSettingsMetrics = (await settingsRes.json()) as CacheApiPayload["promptCache"];
  });
  clearInterval(timer);

  assert.deepEqual(offLoopStatements, [], "no usage_history query on the main connection");
  assert.ok(ticks >= 3, `event-loop timers keep firing while queries run (${ticks})`);
  assert.deepEqual(
    { ...actualCache, promptCache: stripLastUpdated(actualCache.promptCache) },
    { ...expectedCache, promptCache: stripLastUpdated(expectedCache.promptCache) }
  );
  assert.deepEqual(
    stripLastUpdated(actualSettingsMetrics),
    stripLastUpdated(expectedSettingsMetrics)
  );
  assert.equal(actualCache.promptCache.totalRequests, 400);
});

test("concurrent GET /api/cache requests share one off-thread run and execute metrics queries sequentially", async () => {
  const runs = controlledRunner();
  const requests = [getCache(), getCache(), getCache()];

  try {
    await waitForRun(runs, (r) => r.name === "cacheTotals");
    await waitForRun(runs, (r) => r.name === "cacheTrend");
    await tick();

    // Only one cacheTotals + one cacheTrend started across 3 concurrent requests,
    // and cacheByProvider / cacheByStrategy have not started yet (sequential).
    assert.deepEqual(runs.map((r) => r.name).sort(), ["cacheTotals", "cacheTrend"]);

    runs.find((r) => r.name === "cacheTotals")!.resolve(totalsRows(42));
    const providerRun = await waitForRun(runs, (r) => r.name === "cacheByProvider");
    await tick();
    assert.equal(
      runs.filter((r) => r.name === "cacheByStrategy").length,
      0,
      "cacheByStrategy waits for cacheByProvider"
    );

    providerRun.resolve([]);
    const strategyRun = await waitForRun(runs, (r) => r.name === "cacheByStrategy");
    strategyRun.resolve([]);
    runs.find((r) => r.name === "cacheTrend")!.resolve(trendRows(42));

    const responses = await Promise.all(requests);
    for (const res of responses) {
      assert.equal(res.status, 200);
      const body = (await res.json()) as CacheApiPayload;
      assert.equal(body.promptCache.totalRequests, 42);
      assert.equal(body.trend[0].requests, 42);
    }
    assert.equal(runs.length, 4);
  } finally {
    for (const run of runs) run.resolve([]);
    await Promise.allSettled(requests);
  }
});

test("slow refresh serves previous result up to 60s old, then serves new result; expired (>60s) waits for refresh", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const runs = controlledRunner();

  try {
    // 1. Prime with initial value (10)
    const first = getCache();
    await resolveCacheCycle(runs, 0, 10);
    const firstBody = (await (await first).json()) as CacheApiPayload;
    assert.equal(firstBody.promptCache.totalRequests, 10);
    assert.equal(firstBody.trend[0].requests, 10);

    // 2. Advance 59s; start a slow refresh and tick 1s (60s old when returned: still allowed).
    t.mock.timers.tick(59_000);
    const cycle2Start = runs.length;
    const staleWhileSlow = getCache();
    await waitForRun(runs, (r) => runs.indexOf(r) >= cycle2Start && r.name === "cacheTotals");
    await waitForRun(runs, (r) => runs.indexOf(r) >= cycle2Start && r.name === "cacheTrend");
    t.mock.timers.tick(1_000);
    const staleBody = (await (await staleWhileSlow).json()) as CacheApiPayload;
    assert.equal(staleBody.promptCache.totalRequests, 10, "slow refresh serves previous result");
    assert.equal(staleBody.trend[0].requests, 10);

    // 3. Complete the in-flight slow refresh with new value (20), then verify a subsequent slow
    //    refresh serves the newly refreshed value (20) rather than 10.
    await resolveCacheCycle(runs, cycle2Start, 20);
    await tick();

    const cycle3Start = runs.length;
    const refreshed = getCache();
    await resolveCacheCycle(runs, cycle3Start, 25);
    const refreshedBody = (await (await refreshed).json()) as CacheApiPayload;
    assert.equal(refreshedBody.promptCache.totalRequests, 25);
    assert.equal(refreshedBody.trend[0].requests, 25);

    // 4. Advance past maxAgeMs (61s): caller must wait for refresh instead of serving stale 25.
    t.mock.timers.tick(61_000);
    const cycle4Start = runs.length;
    let settled = false;
    const expired = getCache().finally(() => {
      settled = true;
    });
    await waitForRun(runs, (r) => runs.indexOf(r) >= cycle4Start && r.name === "cacheTotals");
    await waitForRun(runs, (r) => runs.indexOf(r) >= cycle4Start && r.name === "cacheTrend");
    t.mock.timers.tick(1_000);
    await tick();
    assert.equal(settled, false, "expired (>60s) previous result is not served; waits for refresh");

    await resolveCacheCycle(runs, cycle4Start, 30);
    const expiredBody = (await (await expired).json()) as CacheApiPayload;
    assert.equal(expiredBody.promptCache.totalRequests, 30);
    assert.equal(expiredBody.trend[0].requests, 30);
  } finally {
    for (const run of runs) run.resolve([]);
  }
});

test("a failed worker falls back to the main connection without failing GET /api/cache", async () => {
  offThread.__setReadQueryRunnerForTests(async () => {
    throw new Error("Read query worker failed: Error");
  });

  const statements = await usageHistoryOnMainConnection(async () => {
    const responses = await Promise.all([getCache(), getCache(), getCache()]);
    for (const res of responses) {
      assert.equal(res.status, 200);
      const body = (await res.json()) as CacheApiPayload;
      assert.equal(body.promptCache.totalRequests, 400);
      assert.ok(body.trend.length > 0);
    }
  });
  // Shared read ensures all 3 concurrent callers share a single fallback scan (4 statements).
  assert.equal(statements.length, 4);
});

test("DELETE /api/cache resets shared read state so subsequent GET sees new usage_history rows", async (t) => {
  const initialRes = await getCache();
  assert.equal(initialRes.status, 200);
  const initialBody = (await initialRes.json()) as CacheApiPayload;
  const initialTotal = initialBody.promptCache.totalRequests;

  // Insert a new usage_history row after priming shared state.
  db.prepare(
    `INSERT INTO usage_history (
      provider, model, combo_strategy, tokens_input, tokens_output,
      tokens_cache_read, tokens_cache_creation, success, timestamp
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run("anthropic", "cache-test-model", "direct", 500, 50, 250, 0, 1, new Date().toISOString());

  const delRes = await deleteCache();
  assert.equal(delRes.status, 200);

  // Even under a slow refresh after DELETE, the pre-DELETE cached result must NOT be served.
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const runs = controlledRunner();
  let settled = false;
  const slowAfterDelete = getCache().finally(() => {
    settled = true;
  });
  try {
    await waitForRun(runs, (r) => r.name === "cacheTotals");
    await waitForRun(runs, (r) => r.name === "cacheTrend");
    t.mock.timers.tick(1_000);
    await tick();
    assert.equal(settled, false, "DELETE cleared previous shared read value");
    await resolveCacheCycle(runs, 0, initialTotal + 1);
    const body = (await (await slowAfterDelete).json()) as CacheApiPayload;
    assert.equal(body.promptCache.totalRequests, initialTotal + 1);
  } finally {
    for (const run of runs) run.resolve([]);
    await Promise.allSettled([slowAfterDelete]);
    t.mock.timers.reset();
  }

  // Real off-thread read after DELETE also sees the newly inserted row.
  offThread.__setReadQueryRunnerForTests(null);
  await deleteCache();
  const afterRes = await getCache();
  assert.equal(afterRes.status, 200);
  const afterBody = (await afterRes.json()) as CacheApiPayload;
  assert.equal(afterBody.promptCache.totalRequests, initialTotal + 1);
});

test("runReadQueryBatchInWorker matches main connection results and rejects unknown query names", async () => {
  const batch = [
    { name: "cacheTotals" as const },
    { name: "cacheByProvider" as const },
    { name: "cacheByStrategy" as const },
    { name: "cacheTrend" as const, params: { windowModifier: "-24 hours" } },
  ];
  const expected = batch.map((item) => executeReadQuery(db, item.name, item.params));
  const actual = await offThread.runReadQueryBatchInWorker(db.name, batch);
  assert.deepEqual(actual, expected);

  await assert.rejects(
    offThread.runReadQueryBatchInWorker(db.name, [
      { name: "cacheTotals" },
      { name: "SELECT 1" as ReadQueryName },
    ]),
    /Read query worker failed/
  );
});
