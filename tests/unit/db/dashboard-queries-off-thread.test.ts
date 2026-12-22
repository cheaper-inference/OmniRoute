/**
 * #17944: the two heavy dashboard-home queries do not hold the event loop.
 *
 * GET /api/provider-metrics and GET /api/pricing/unpriced-usage aggregate call_logs and
 * usage_history. better-sqlite3 is synchronous, so on a large database each of them stopped
 * every other request while it ran. They now run in a worker thread on a read-only
 * connection, and concurrent callers share one run.
 */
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

type QueryName = keyof typeof READ_QUERIES;

const NOW = new Date().toISOString();
const SINCE = new Date(Date.now() - 86_400_000).toISOString();
const PARAMS: Record<QueryName, Record<string, string> | undefined> = {
  multiTurnConversationCount: undefined,
  providerMetrics: undefined,
  usageModelGroups: { sinceIso: SINCE },
  limitedApiKeysUsingModels: {
    sinceIso: SINCE,
    labels: JSON.stringify(["openai/off-thread-unpriced"]),
  },
};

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

test.after(() => {
  offThread.__setReadQueryRunnerForTests(null);
  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  offThread.__setReadQueryRunnerForTests(null);
  delete process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD;
});

const getMetrics = () => metricsRoute.GET();
const getUnpriced = () =>
  unpricedRoute.GET(
    new Request("http://localhost/api/pricing/unpriced-usage", {
      headers: { authorization: `Bearer ${secret}` },
    })
  );

/** Runs `work` and lists the heavy statements that the main connection prepared meanwhile. */
async function heavyOnMainConnection(work: () => Promise<unknown>): Promise<string[]> {
  const seen: string[] = [];
  const original = db.prepare;
  db.prepare = function (this: typeof db, sql: string) {
    if (/FROM (call_logs|usage_history)\b/.test(sql)) seen.push(sql);
    return original.call(this, sql);
  } as typeof db.prepare;
  try {
    await work();
  } finally {
    db.prepare = original;
  }
  return seen;
}

/** A runner whose calls stay pending until the test settles them. */
function controlledRunner() {
  const runs: Array<{
    name: string;
    resolve: (rows: unknown[]) => void;
    reject: (err: Error) => void;
  }> = [];
  offThread.__setReadQueryRunnerForTests(
    (_file, name) =>
      new Promise((resolve, reject) => {
        runs.push({ name, resolve, reject });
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
      responses.map((response) => response.status),
      [200, 200]
    );
    actual = await Promise.all(responses.map((response) => response.json()));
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
  for (const name of Object.keys(READ_QUERIES) as QueryName[]) {
    const expected = executeReadQuery(db, name, PARAMS[name]);
    assert.ok(expected.length > 0, name);
    assert.deepEqual(
      await offThread.runReadQueryInWorker(db.name, name, PARAMS[name]),
      expected,
      name
    );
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
  const metrics = [getMetrics(), getMetrics(), getMetrics()];
  const reports = [getUnpriced(), getUnpriced()];
  while (runs.length < 2) await tick();
  await tick();
  assert.deepEqual(runs.map((run) => run.name).sort(), ["providerMetrics", "usageModelGroups"]);
  for (const run of runs) run.resolve([]);
  for (const response of await Promise.all([...metrics, ...reports])) {
    assert.equal(response.status, 200);
  }
  assert.equal(runs.length, 2);
});

test("a failed worker falls back to the event loop once for all concurrent requests", async () => {
  offThread.__setReadQueryRunnerForTests(async () => {
    throw new Error("Read query worker is missing");
  });
  const statements = await heavyOnMainConnection(async () => {
    const responses = await Promise.all([getMetrics(), getMetrics(), getMetrics()]);
    for (const response of responses) {
      const body = (await response.json()) as { metrics: object };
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

test("a slow refresh returns the previous result, then the new one", async () => {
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
  assert.equal(await read(), "first", "the refresh is slow");
  assert.equal(await read(), "first");
  assert.equal(pending.length, 2, "one refresh at a time");
  pending[1]("second");
  await tick();

  const third = read();
  await tick();
  pending[2]("third");
  assert.equal(await third, "third", "a quick refresh is returned at once");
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
