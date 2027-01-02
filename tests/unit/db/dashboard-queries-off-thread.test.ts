// #17944: GET /api/provider-metrics and GET /api/pricing/unpriced-usage run off the event loop.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-home-off-thread-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;

const core = await import("../../../src/lib/db/core.ts");
const accessTokens = await import("../../../src/lib/db/accessTokens.ts");
const { READ_QUERIES, executeReadQuery } = await import("../../../src/lib/db/readQueries.ts");
const offThread = await import("../../../src/lib/db/readQueryOffThread.ts");
const metricsRoute = await import("../../../src/app/api/provider-metrics/route.ts");
const unpricedRoute = await import("../../../src/app/api/pricing/unpriced-usage/route.ts");
const cacheRoute = await import("../../../src/app/api/cache/route.ts");

type QueryName = keyof typeof READ_QUERIES;

const NOW = new Date().toISOString();
const db = core.getDbInstance();
db.exec(`
  INSERT INTO provider_connections (id, provider, created_at, updated_at)
    VALUES ('c1', 'openai', '${NOW}', '${NOW}'), ('c2', 'claude', '${NOW}', '${NOW}');
  INSERT INTO api_keys (id, name, key, created_at, usage_limit_enabled, daily_usage_limit_usd)
    VALUES ('k1', 'limited', 'sk-off-thread-1', '${NOW}', 1, 5),
           ('k2', 'unlimited', 'sk-off-thread-2', '${NOW}', 0, 0);
  WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 400)
    INSERT INTO call_logs (id, timestamp, provider, status, duration, error_summary)
    SELECT 'log-' || i, strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-' || i || ' seconds'),
      CASE i % 3 WHEN 0 THEN 'openai' WHEN 1 THEN 'claude' ELSE 'deleted-provider' END,
      CASE WHEN i % 7 = 0 THEN 500 ELSE 200 END, i, CASE WHEN i % 7 = 0 THEN 'boom' END
    FROM n;
  WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 400)
    INSERT INTO usage_history (provider, model, api_key_id, success, timestamp)
    SELECT 'OpenAI', 'off-thread-unpriced', 'k' || (i % 2 + 1), 1, '${NOW}' FROM n;
`);
const { secret } = accessTokens.createAccessToken({ name: "off-thread", scope: "read" });

const resetEnv = () => {
  offThread.__setReadQueryRunnerForTests(null);
  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
};

test.beforeEach(resetEnv);
test.after(() => {
  resetEnv();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const getMetrics = () => metricsRoute.GET();
const getUnpriced = () =>
  unpricedRoute.GET(
    new Request("http://localhost/api/pricing/unpriced-usage", {
      headers: { authorization: `Bearer ${secret}` },
    })
  );
const getCache = (trendHours = 24) =>
  cacheRoute.GET(
    new Request(`http://localhost/api/cache?trendHours=${trendHours}`, {
      headers: { authorization: `Bearer ${secret}` },
    }) as never
  );

async function heavyOnMainConnection(work: () => Promise<unknown>): Promise<string[]> {
  const seen: string[] = [];
  const activeDb = core.getDbInstance();
  const original = activeDb.prepare;
  activeDb.prepare = function (this: typeof activeDb, sql: string) {
    if (/FROM (call_logs|usage_history)\b/.test(sql)) seen.push(sql);
    return original.call(this, sql);
  } as typeof activeDb.prepare;
  try {
    await work();
  } finally {
    activeDb.prepare = original;
  }
  return seen;
}

function controlledRunner() {
  const runs: Array<{ name: string; resolve: (rows: unknown[]) => void }> = [];
  offThread.__setReadQueryRunnerForTests(
    (_file, name) =>
      new Promise((resolve) => {
        runs.push({ name, resolve });
      })
  );
  return runs;
}

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

test("both routes leave the event loop free and keep their answers", async () => {
  process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD = "false";
  let expected: unknown[] = [];
  const inProcess = await heavyOnMainConnection(async () => {
    expected = [await (await getMetrics()).json(), await (await getUnpriced()).json()];
  });
  assert.equal(inProcess.length, 3, "switched off, all three queries run on the main connection");

  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
  let ticks = 0;
  const timer = setInterval(() => ticks++, 1);
  let actual: unknown[] = [];
  const offLoop = await heavyOnMainConnection(async () => {
    const responses = await Promise.all([getMetrics(), getUnpriced()]);
    assert.deepEqual(
      responses.map((r) => r.status),
      [200, 200]
    );
    actual = await Promise.all(responses.map((r) => r.json()));
  });
  clearInterval(timer);

  assert.deepEqual(offLoop, [], "no heavy query on the main connection");
  assert.ok(ticks >= 3, `timers keep firing while the queries run (${ticks})`);
  for (const report of [expected[1], actual[1]]) delete (report as { sinceIso?: string }).sinceIso;
  assert.deepEqual(actual, expected);
  assert.deepEqual(Object.keys((actual[0] as { metrics: object }).metrics).sort(), [
    "claude",
    "openai",
  ]);
  assert.equal((actual[1] as { limitedApiKeysAffected: number }).limitedApiKeysAffected, 1);
});

test("the worker returns the same rows as the main connection for every listed query", async () => {
  const sinceIso = new Date(Date.now() - 86_400_000).toISOString();
  const params: Record<QueryName, Record<string, string> | undefined> = {
    multiTurnConversationCount: undefined,
    providerMetrics: undefined,
    usageModelGroups: { sinceIso },
    limitedApiKeysUsingModels: { sinceIso, labels: JSON.stringify(["openai/off-thread-unpriced"]) },
    cacheTotals: undefined,
    cacheAllRequests: undefined,
    cacheByProvider: undefined,
    cacheByStrategy: undefined,
    cacheTrend: { windowOffset: "-24 hours" },
  };
  for (const name of Object.keys(READ_QUERIES) as QueryName[]) {
    const expected = executeReadQuery(db, name, params[name]);
    assert.ok(expected.length > 0, name);
    assert.deepEqual(await offThread.runReadQueryInWorker(db.name, name, params[name]), expected);
  }
});

test("the worker runs listed names only", async () => {
  for (const name of ["SELECT 1", "constructor", "__proto__"]) {
    await assert.rejects(
      offThread.runReadQueryInWorker(db.name, name as QueryName),
      /Read query worker failed/
    );
  }
});

test("concurrent requests share one run per route", async () => {
  const runs = controlledRunner();
  const requests = [getMetrics(), getMetrics(), getMetrics(), getUnpriced(), getUnpriced()];
  try {
    const deadline = Date.now() + 10_000;
    while (runs.length < 2 && Date.now() < deadline) await tick();
    await tick();
    assert.deepEqual(runs.map((r) => r.name).sort(), ["providerMetrics", "usageModelGroups"]);
  } finally {
    // A failed check must not leave requests waiting for runs that nobody finishes.
    for (const run of runs) run.resolve([]);
    await Promise.allSettled(requests);
  }
  for (const res of await Promise.all(requests)) assert.equal(res.status, 200);
  assert.equal(runs.length, 2);
});

test("a failed worker falls back to the event loop once for all concurrent requests", async () => {
  offThread.__setReadQueryRunnerForTests(async () => {
    throw new Error("Read query worker is missing");
  });
  const statements = await heavyOnMainConnection(async () => {
    for (const res of await Promise.all([getMetrics(), getMetrics(), getMetrics()])) {
      const body = (await res.json()) as { metrics: object };
      assert.deepEqual(Object.keys(body.metrics).sort(), ["claude", "openai"]);
    }
  });
  assert.equal(statements.length, 1);
});

test("a driver that has no worker support answers from the main connection", async () => {
  offThread.__setReadQueryRunnerForTests(async () => {
    throw new Error("the worker must not start");
  });
  const driver = db.driver;
  const writable = db as { driver: string };
  try {
    for (const other of ["sql.js", "bun:sqlite", "node:sqlite"]) {
      writable.driver = other;
      assert.equal(offThread.getReadQueryWorkerTarget(), null, other);
    }
    assert.deepEqual(
      await offThread.runReadQuery("providerMetrics"),
      executeReadQuery(db, "providerMetrics")
    );
  } finally {
    writable.driver = driver;
  }
});

test("a caller that stops waiting never moves the query back to the event loop", async () => {
  const runs = controlledRunner();
  const shared = offThread.createSharedRead<unknown[]>();
  const read = (waitMs: number) =>
    shared.read(() => offThread.runReadQuery("providerMetrics"), { waitMs });

  const statements = await heavyOnMainConnection(async () => {
    await assert.rejects(read(5), /still running/);
    await assert.rejects(read(5), /still running/);
    assert.equal(runs.length, 1, "the running query is joined, not started again");
    const late = read(5_000);
    await tick();
    runs[0].resolve([{ provider: "late" }]);
    assert.deepEqual(await late, [{ provider: "late" }]);
  });
  assert.deepEqual(statements, []);
});

test("a slow refresh returns the previous result, then the new one", async (t) => {
  // The 20 ms pass only when the test says so, however busy the machine is.
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pending: Array<(value: string) => void> = [];
  const shared = offThread.createSharedRead<string>();
  const read = () =>
    shared.read(() => new Promise<string>((resolve) => pending.push(resolve)), {
      staleAfterMs: 20,
    });

  const first = read();
  await tick();
  pending[0]("first");
  assert.equal(await first, "first");
  const slowRead = () => {
    const result = read();
    t.mock.timers.tick(20);
    return result;
  };
  assert.equal(await slowRead(), "first", "slow refresh serves previous result");
  assert.equal(await slowRead(), "first");
  assert.equal(pending.length, 2, "one refresh at a time");
  pending[1]("second");
  await tick();
  const third = read();
  await tick();
  pending[2]("third");
  assert.equal(await third, "third", "quick refresh returns fresh result");
});

test("a result past its maximum age is not returned while a refresh runs", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const pending: Array<(value: string) => void> = [];
  const shared = offThread.createSharedRead<string>();
  const run = () => new Promise<string>((resolve) => pending.push(resolve));
  const read = () => shared.read(run, { staleAfterMs: 1_000, maxAgeMs: 60_000 });

  const first = read();
  await tick();
  pending[0]("first");
  assert.equal(await first, "first");

  t.mock.timers.tick(59_000);
  const recent = read();
  t.mock.timers.tick(1_000);
  assert.equal(await recent, "first", "60 s old when returned: still allowed");

  let settled = false;
  const expired = read().finally(() => {
    settled = true;
  });
  await tick();
  t.mock.timers.tick(1_000);
  await tick();
  assert.equal(settled, false, "older than 60 s: the caller waits for the refresh");
  assert.equal(pending.length, 2, "it joins the running refresh");
  pending[1]("second");
  assert.equal(await expired, "second");
});

test("without a maximum age the previous result is returned however old it is", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const shared = offThread.createSharedRead<string>();
  const options = { staleAfterMs: 0, reuseMs: 1_000 };
  assert.equal(await shared.read(async () => "first", options), "first");
  t.mock.timers.tick(3_600_000);
  assert.equal(await shared.read(() => new Promise<string>(() => {}), options), "first");
});

test("provider metrics from an hour ago are not returned as current", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const runs = controlledRunner();
  const row = (totalRequests: number) => ({
    provider: "openai",
    totalRequests,
    totalSuccesses: totalRequests,
  });
  const totalOf = async (res: Response) =>
    ((await res.json()) as { metrics: { openai: { totalRequests: number } } }).metrics.openai
      .totalRequests;

  const first = getMetrics();
  await tick();
  runs[0].resolve([row(1)]);
  assert.equal(await totalOf(await first), 1);

  t.mock.timers.tick(3_600_000);
  const later = getMetrics();
  await tick();
  t.mock.timers.tick(1_000);
  await tick();
  runs[1].resolve([row(2)]);
  assert.equal(await totalOf(await later), 2);
});

test("a failed refresh is reported and drops the previous result", async () => {
  const shared = offThread.createSharedRead<string>();
  const options = { staleAfterMs: 1_000 };
  assert.equal(await shared.read(async () => "first", options), "first");
  await assert.rejects(
    shared.read(async () => {
      throw new Error("boom");
    }, options),
    /boom/
  );
  await assert.rejects(
    shared.read(() => new Promise<string>(() => {}), { ...options, waitMs: 5 }),
    /still running/
  );
});

test("a reopened database never gets a result read from the previous one", async () => {
  const shared = offThread.createSharedRead<string>();
  const options = { staleAfterMs: 5, waitMs: 5 };
  assert.equal(await shared.read(async () => "old database", options), "old database");
  core.resetDbInstance();
  await assert.rejects(
    shared.read(() => new Promise<string>(() => {}), options),
    /still running/
  );
});

test("GET /api/cache runs usage_history queries off the event loop and matches in-process results", async () => {
  const activeDb = core.getDbInstance();
  activeDb.exec(`
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 200)
      INSERT INTO usage_history (provider, model, api_key_id, tokens_input, tokens_cache_read, tokens_cache_creation, success, timestamp)
      SELECT 'OpenAI', 'off-thread-cache', 'k1', 100, 50, 10, 1, '${NOW}' FROM n;
  `);

  process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD = "false";
  let expected: Record<string, unknown> = {};
  const inProcess = await heavyOnMainConnection(async () => {
    const res = await getCache();
    assert.equal(res.status, 200);
    expected = (await res.json()) as Record<string, unknown>;
  });
  assert.equal(inProcess.length, 5, "switched off, all five cache queries run on main connection");

  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
  let ticks = 0;
  const timer = setInterval(() => ticks++, 1);
  let actual: Record<string, unknown> = {};
  const offLoop = await heavyOnMainConnection(async () => {
    const res = await getCache();
    assert.equal(res.status, 200);
    actual = (await res.json()) as Record<string, unknown>;
  });
  clearInterval(timer);

  assert.deepEqual(offLoop, [], "no usage_history query runs on the main connection");
  assert.ok(ticks >= 1, `timers keep firing while cache queries run (${ticks})`);
  delete (expected.promptCache as { lastUpdated?: string }).lastUpdated;
  delete (actual.promptCache as { lastUpdated?: string }).lastUpdated;
  assert.deepEqual(actual, expected);
});

test("GET /api/cache shares concurrent runs and serves stale snapshot during slow refresh", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const runs = controlledRunner();

  const firstPair = [getCache(12), getCache(12)];
  const deadline = Date.now() + 10_000;
  while (runs.length < 2 && Date.now() < deadline) await tick();
  await tick();
  // One cacheTotals worker + one cacheTrend worker should be active across both concurrent calls.
  assert.deepEqual(runs.map((r) => r.name).sort(), ["cacheTotals", "cacheTrend"]);

  const resolveCacheRun = (run: { name: string; resolve: (rows: unknown[]) => void }, count: number) => {
    if (run.name === "cacheTotals") {
      run.resolve([
        {
          totalRequests: count,
          totalInputTokens: count * 10,
          totalCachedTokens: 0,
          totalCacheCreationTokens: 0,
          estimated: 0,
          totalCachedTokensComplete: 1,
          totalCacheCreationTokensComplete: 1,
          cachedRequests: 0,
        },
      ]);
    } else if (run.name === "cacheAllRequests") {
      run.resolve([{ totalRequests: count }]);
    } else {
      run.resolve([]);
    }
  };

  for (let i = 0; i < runs.length; i++) {
    resolveCacheRun(runs[i], 400);
  }
  while (runs.length < 5) {
    await tick();
    for (const run of runs) {
      if (run.name === "cacheAllRequests" || run.name === "cacheByProvider" || run.name === "cacheByStrategy") {
        resolveCacheRun(run, 400);
      }
    }
  }
  const responses = await Promise.all(firstPair);
  for (const res of responses) {
    assert.equal(res.status, 200);
    const body = (await res.json()) as { promptCache: { totalRequests: number } };
    assert.equal(body.promptCache.totalRequests, 400);
  }

  // Slow refresh (>2s) serves the previous snapshot without blocking.
  const slowReq = getCache(12);
  await tick();
  t.mock.timers.tick(2_000);
  const slowRes = await slowReq;
  assert.equal(slowRes.status, 200);
  const slowBody = (await slowRes.json()) as { promptCache: { totalRequests: number } };
  assert.equal(slowBody.promptCache.totalRequests, 400);

  // Finish the background refresh so no pending runs remain.
  for (let step = 0; step < 10; step++) {
    for (const run of runs) resolveCacheRun(run, 401);
    await tick();
  }
});
