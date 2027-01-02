import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-shared-reads-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
delete process.env.OMNIROUTE_CACHE_METRICS_MIN_COMPUTE_MS;

const core = await import("../../../src/lib/db/core.ts");
const offThread = await import("../../../src/lib/db/readQueryOffThread.ts");
const analyticsCache = await import("../../../src/lib/usage/analyticsResponseCache.ts");
const cacheRoute = await import("../../../src/app/api/cache/route.ts");
const metricsRoute = await import("../../../src/app/api/settings/cache-metrics/route.ts");

type Metrics = {
  totalRequests: number;
  byProvider: Record<string, { totalRequests: number }>;
  byStrategy: Record<string, { requests: number }>;
};

const getCache = (trendHours = 24) =>
  cacheRoute.GET(new Request(`http://localhost/api/cache?trendHours=${trendHours}`) as never);
const getMetrics = () =>
  metricsRoute.GET(new Request("http://localhost/api/settings/cache-metrics"));
const metricsOf = async (response: Response) =>
  ((await response.json()) as { promptCache: Metrics }).promptCache;
const turn = () => new Promise((resolve) => setImmediate(resolve));

function insertUsage(rows: number) {
  core
    .getDbInstance()
    .prepare(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < ?)
       INSERT INTO usage_history (provider, model, tokens_input, tokens_cache_read, success, timestamp)
       SELECT 'openai', 'shared-read', 100, 50, 1, ? FROM n`
    )
    .run(rows, new Date().toISOString());
}

/** Answers the worker reads by hand; `total` is what the totals say. */
function controlledReads() {
  const reads: Array<{ name: string; answer(total: number): void; fail(): void }> = [];
  offThread.__setReadQueryRunnerForTests(
    (_file, name) =>
      new Promise((resolve, reject) => {
        reads.push({
          name,
          answer: (total) =>
            resolve(
              name === "cacheTotals" || name === "cacheAllRequests"
                ? [{ totalRequests: total, totalInputTokens: 0, cachedRequests: 0 }]
                : []
            ),
          fail: () => reject(new Error("worker failed")),
        });
      })
  );
  let done = 0;
  return {
    reads,
    /** Answers every read until the response is ready. */
    async settle(response: Promise<Response>, act: (read: (typeof reads)[number]) => void) {
      let ready = false;
      const settled = response.finally(() => {
        ready = true;
      });
      while (!ready) {
        for (; done < reads.length; done++) act(reads[done]);
        await turn();
      }
      return settled;
    },
  };
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
  core.getDbInstance();
  analyticsCache.clearAnalyticsResponseCache();
});

test.afterEach(() => {
  offThread.__setReadQueryRunnerForTests(null);
  delete process.env.OMNIROUTE_CACHE_METRICS_MIN_COMPUTE_MS;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("totals and breakdowns describe the same moment while usage is being recorded", async () => {
  insertUsage(60_000);
  for (let round = 0; round < 3; round++) {
    let reading = true;
    const response = getCache().finally(() => {
      reading = false;
    });
    while (reading) {
      insertUsage(1);
      await turn();
    }
    const metrics = await metricsOf(await response);
    const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
    assert.equal(
      sum(Object.values(metrics.byProvider).map((row) => row.totalRequests)),
      metrics.totalRequests
    );
    assert.equal(
      sum(Object.values(metrics.byStrategy).map((row) => row.requests)),
      metrics.totalRequests
    );
  }
});

test("a read that failed is never shown again as the last result", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  t.mock.method(console, "warn", () => {});
  const logged = t.mock.method(console, "error", () => {});
  const worker = controlledReads();
  await worker.settle(getCache(), (read) => read.answer(400));

  const db = core.getDbInstance();
  const prepare = db.prepare;
  db.prepare = function (this: typeof db, sql: string) {
    if (/FROM usage_history\b/.test(sql)) throw new Error("disk I/O error");
    return prepare.call(this, sql);
  } as typeof db.prepare;
  const failed = await worker.settle(getCache(), (read) => read.fail());
  db.prepare = prepare;
  assert.equal(failed.status, 500, "a failed read is an error, not zeros");
  assert.ok(logged.mock.callCount() > 0);

  const slow = getCache();
  const before = worker.reads.length;
  while (worker.reads.length === before) await turn();
  t.mock.timers.tick(2_000);
  const recovered = await metricsOf(await worker.settle(slow, (read) => read.answer(401)));
  assert.equal(recovered.totalRequests, 401);
});

test("the opt-in history cache never stores a result that was already old", async (t) => {
  process.env.OMNIROUTE_CACHE_METRICS_MIN_COMPUTE_MS = "0";
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const worker = controlledReads();
  await worker.settle(getCache(24), (read) => read.answer(400));

  const other = getCache(12);
  const before = worker.reads.length;
  while (worker.reads.length === before) await turn();
  t.mock.timers.tick(2_000);
  const metrics = await metricsOf(await worker.settle(other, (read) => read.answer(401)));
  assert.equal(metrics.totalRequests, 401);
});

test("different trend windows take turns instead of opening one worker each", async () => {
  const worker = controlledReads();
  const windows = [3, 4, 5, 6];
  let answered = false;
  const responses = Promise.all(windows.map((hours) => getCache(hours))).finally(() => {
    answered = true;
  });
  const trends = () => worker.reads.filter((read) => read.name === "cacheTrend").length;
  let handled = 0;
  let trendsDone = 0;
  let mostAtOnce = 0;
  while (!answered) {
    mostAtOnce = Math.max(mostAtOnce, trends() - trendsDone);
    for (const read of worker.reads.slice(handled)) read.answer(1);
    handled = worker.reads.length;
    trendsDone = trends();
    // Longer than the event loop needs to start every run that does not wait for its turn.
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  for (const response of await responses) assert.equal(response.status, 200);
  assert.equal(trends(), windows.length);
  assert.equal(mostAtOnce, 1);
});

test("GET /api/settings/cache-metrics reads the history off the event loop too", async (t) => {
  insertUsage(50);
  const db = core.getDbInstance();
  const prepared = t.mock.method(db, "prepare");
  const response = await getMetrics();
  assert.equal(response.status, 200);
  assert.equal(((await response.json()) as Metrics).totalRequests, 50);
  assert.deepEqual(
    prepared.mock.calls
      .map((call) => String(call.arguments[0]))
      .filter((sql) => /FROM usage_history\b/.test(sql)),
    []
  );
});

test("requests to both routes at the same time share one read of the metrics", async () => {
  const worker = controlledReads();
  const metrics = Promise.all([getMetrics(), getMetrics(), getMetrics()]);
  const page = await worker.settle(getCache(), (read) => read.answer(400));
  assert.equal((await metricsOf(page)).totalRequests, 400);
  for (const response of await metrics) {
    assert.equal(((await response.json()) as Metrics).totalRequests, 400);
  }
  assert.equal(worker.reads.filter((read) => read.name === "cacheTotals").length, 1);
});
