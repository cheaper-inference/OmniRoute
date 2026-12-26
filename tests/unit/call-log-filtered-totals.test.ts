import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";

const testDataDir = mkdtempSync(join(tmpdir(), "omniroute-log-totals-"));
process.env.DATA_DIR = testDataDir;
const savedRetentionEnv = process.env.CALL_LOG_RETENTION_DAYS;
delete process.env.CALL_LOG_RETENTION_DAYS;

const { resetDbInstance, getDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { GET } = await import("../../src/app/api/usage/call-logs/route.ts");
const { CALL_LOG_HIDEABLE_CATEGORIES } =
  await import("../../src/shared/utils/callLogCategories.ts");
const { GET: getOptions } = await import("../../src/app/api/usage/call-logs/filters/route.ts");

before(async () => {
  await updateSettings({ requireLogin: false });
  const db = getDbInstance();
  const insertConnection = db.prepare(
    `INSERT INTO provider_connections
      (id, provider, auth_type, name, is_active, created_at, updated_at)
      VALUES (?, 'codex', 'oauth', ?, ?, '2026-11-01', '2026-11-01')`
  );
  insertConnection.run("conn-a", "Same account", 1);
  insertConnection.run("conn-a-longer", "Same account", 1);
  insertConnection.run("conn-unused", "Unused account", 1);
  insertConnection.run("conn-inactive", "Inactive account", 0);
  const insertLog = db.prepare(
    `INSERT INTO call_logs (id, timestamp, provider, account, connection_id, model,
       status, tokens_in, tokens_out, tokens_cache_read, tokens_cache_creation,
       duration, ttft_ms, buyer_cost_micro)
     VALUES (?, ?, 'codex', 'Same account', ?, 'model-a', ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const now = Date.now();
  const timestamp = (secondsAgo: number) => new Date(now - secondsAgo * 1_000).toISOString();
  insertLog.run("first", timestamp(0), "conn-a", 200, 10, 20, 3, 2, 120, null, 125000);
  insertLog.run("second", timestamp(1), "conn-a", 200, 30, 40, 5, null, 240, 80, 250000);
  insertLog.run("unpriced", timestamp(2), "conn-a", 200, 60, 70, null, 4, 360, 100, null);
  insertLog.run("homonym", timestamp(3), "conn-a-longer", 200, 100, 200, 30, 20, 400, 90, 900000);
  insertLog.run("failed", timestamp(4), "conn-a", 500, 150, 200, 30, 20, 400, 90, 900000);
});

after(() => {
  if (savedRetentionEnv === undefined) delete process.env.CALL_LOG_RETENTION_DAYS;
  else process.env.CALL_LOG_RETENTION_DAYS = savedRetentionEnv;
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});

function list(query: string) {
  return GET(new Request(`http://localhost/api/usage/call-logs?${query}`));
}

test("connectionId selects exactly one connection without changing the array response", async () => {
  const response = await list("connectionId=conn-a&status=ok");
  assert.equal(response.status, 200);
  const rows = await response.json();
  assert.deepEqual(
    rows.map((row: { id: string }) => row.id),
    ["first", "second", "unpriced"]
  );
});

test("filtered totals cover every matching row on every page", async () => {
  const query = "connectionId=conn-a&provider=codex&status=ok&search=model-a&includeTotals=1";
  const pageOne = await (await list(`${query}&limit=1`)).json();
  const pageTwo = await (await list(`${query}&limit=1&offset=1`)).json();
  const expected = {
    count: 3,
    inputTokens: 100,
    outputTokens: 130,
    cacheReadTokens: 8,
    cacheWriteTokens: 6,
    durationMs: 720,
    averageDurationMs: 240,
    averageTtftMs: 90,
    buyerCostMicro: 375000,
    buyerCostCount: 2,
    retentionDays: 7,
  };
  assert.deepEqual(pageOne.totals, expected);
  assert.deepEqual(pageTwo.totals, expected);
  assert.equal(pageOne.rows[0].id, "first");
  assert.equal(pageTwo.rows[0].id, "second");
});

test("an empty filter result has zero totals and no latency averages", async () => {
  const result = await (await list("connectionId=conn-unused&includeTotals=1")).json();
  assert.deepEqual(result, {
    rows: [],
    totals: {
      count: 0,
      inputTokens: 0,
      outputTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      durationMs: 0,
      averageDurationMs: null,
      averageTtftMs: null,
      buyerCostMicro: 0,
      buyerCostCount: 0,
      retentionDays: 7,
    },
  });
});

test("the totals carry the retention that is really in force", async () => {
  const retentionDays = async () =>
    (await (await list("includeTotals=1")).json()).totals.retentionDays;

  assert.equal(await retentionDays(), 7, "the default");
  updateDatabaseSettings({ retention: { callLogs: 45 } } as never);
  assert.equal(await retentionDays(), 45, "saved in the dashboard");
  process.env.CALL_LOG_RETENTION_DAYS = "14";
  assert.equal(await retentionDays(), 14, "the variable wins over the saved value");
});

test("the filters endpoint exposes separate metadata-only options for homonyms", async () => {
  const response = await getOptions(new Request("http://localhost/api/usage/call-logs/filters"));
  assert.equal(response.status, 200);
  const options = await response.json();
  assert.deepEqual(options.accountConnections, [
    { id: "conn-a", provider: "codex", name: "Same account" },
    { id: "conn-a-longer", provider: "codex", name: "Same account" },
    { id: "conn-unused", provider: "codex", name: "Unused account" },
  ]);
});

test("hideInternal keeps user requests whose model is named like an internal job", async () => {
  const insertLog = getDbInstance().prepare(
    `INSERT INTO call_logs (id, timestamp, provider, path, model, status)
     VALUES (?, ?, 'naming', ?, ?, 200)`
  );
  const now = new Date().toISOString();
  insertLog.run("user-test", now, "/v1/chat/completions", "connection-test");
  insertLog.run("user-sync", now, "/v1/chat/completions", "model-sync");
  insertLog.run("real-test", now, "/api/providers/test", "connection-test");
  insertLog.run("real-sync", now, "/api/providers/conn-a/models", "model-sync");
  const rows = await (await list("provider=naming&hideInternal=1")).json();
  assert.deepEqual(rows.map((row: { id: string }) => row.id).sort(), ["user-sync", "user-test"]);
});

test("excludeCategories accepts every category at once and rejects oversized input", async () => {
  const all = CALL_LOG_HIDEABLE_CATEGORIES.join(",");
  assert.equal((await list(`excludeCategories=${all}`)).status, 200);
  assert.equal((await list(`excludeCategories=${"x".repeat(257)}`)).status, 400);
});

test("hiddenCount counts the rows the visibility filters remove, within the other filters", async () => {
  const insertLog = getDbInstance().prepare(
    `INSERT INTO call_logs (id, timestamp, provider, account, path, request_type, model, status)
     VALUES (?, ?, 'hidden-count', 'Hidden account', ?, ?, ?, ?)`
  );
  const now = new Date().toISOString();
  insertLog.run("hc-user", now, "/v1/chat/completions", null, "m", 200);
  insertLog.run("hc-null-path", now, null, null, "m", 200);
  insertLog.run("hc-embedding", now, "/v1/embeddings", "embeddings", "m", 200);
  insertLog.run("hc-test", now, "/api/providers/test", "connection-test", "m", 500);
  // Internal AND embeddings: hidden by both filters, counted once.
  insertLog.run("hc-both", now, "/v1/embeddings", "combo-test", "m", 200);

  const get = async (query: string) =>
    (await list(`provider=hidden-count&includeTotals=1${query}`)).json();
  const unfiltered = await get("");
  assert.equal("hiddenCount" in unfiltered, false, "no count without a visibility filter");
  assert.equal(unfiltered.rows.length, 5);

  for (const [query, hidden] of [
    ["&hideInternal=1", 2],
    ["&excludeCategories=embeddings", 2],
    ["&hideInternal=1&excludeCategories=embeddings", 3],
    ["&hideInternal=1&excludeCategories=embeddings&limit=1", 3],
    ["&hideInternal=1&status=error", 1],
    ["&hideInternal=1&search=Hidden%20account", 2],
    ["&hideInternal=1&model=absent", 0],
  ] as const) {
    const page = await get(query);
    assert.equal(page.hiddenCount, hidden, query);
    if (!query.includes("status") && !query.includes("absent")) {
      assert.equal(page.totals.count + page.hiddenCount, 5, `${query}: hidden + visible = all`);
    }
  }
});
