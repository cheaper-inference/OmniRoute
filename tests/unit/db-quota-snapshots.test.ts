import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-db-quota-snapshots-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const coreDb = await import("../../src/lib/db/core.ts");
const quotaSnapshotsDb = await import("../../src/lib/db/quotaSnapshots.ts");

async function resetStorage() {
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("quotaSnapshots save and query rows with provider and connection filters", () => {
  quotaSnapshotsDb.saveQuotaSnapshot({
    provider: "openai",
    connection_id: "conn-1",
    window_key: "hourly",
    remaining_percentage: 60,
    is_exhausted: 0,
    next_reset_at: "2026-01-01T01:00:00.000Z",
    window_duration_ms: 3600000,
    raw_data: JSON.stringify({ source: "first" }),
  });
  quotaSnapshotsDb.saveQuotaSnapshot({
    provider: "anthropic",
    connection_id: "conn-2",
    window_key: "daily",
    remaining_percentage: 30,
    is_exhausted: 1,
    next_reset_at: "2026-01-02T00:00:00.000Z",
    window_duration_ms: 86400000,
    raw_data: JSON.stringify({ source: "second" }),
  });

  const openaiRows = quotaSnapshotsDb.getQuotaSnapshots({
    provider: "openai",
    connectionId: "conn-1",
    since: "2000-01-01T00:00:00.000Z",
  });

  assert.equal(openaiRows.length, 1);
  assert.equal(openaiRows[0].provider, "openai");
  assert.equal(openaiRows[0].connectionId, "conn-1");
});

test("latest window uses the newest id on timestamp ties within the same connection", () => {
  const insert = coreDb.getDbInstance().prepare(
    `INSERT INTO quota_snapshots
       (provider, connection_id, window_key, remaining_percentage, created_at)
     VALUES ('codex', ?, 'weekly', ?, '2026-12-01T00:00:00.000Z')`
  );
  insert.run("first", 50);
  const expected = insert.run("first", 40).lastInsertRowid;
  insert.run("other", 20);

  const rows = quotaSnapshotsDb.getLatestQuotaSnapshotsForConnection("first");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, Number(expected));
});

test("latest snapshot lookup seeks distinct windows and preserves idle windows and retirements", () => {
  const db = coreDb.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO quota_snapshots
       (provider, connection_id, window_key, remaining_percentage, created_at, raw_data)
     VALUES ('codex', ?, ?, ?, ?, ?)`
  );
  for (let i = 0; i < 128; i++)
    insert.run("first", "hot", i % 100, "2026-12-01T00:00:00.000Z", null);
  insert.run("first", "idle", 75, "2026-01-01T00:00:00.000Z", null);
  insert.run("first", "retired", 20, "2026-01-01T00:00:00.000Z", null);
  insert.run("first", "retired", null, "2026-12-01T00:00:00.000Z", '{"retired":true}');
  insert.run("other", "foreign", 99, "2026-12-01T00:00:00.000Z", null);
  const prepare = db.prepare.bind(db);
  let query = "";
  const spy = test.mock.method(db, "prepare", (sql: string) => {
    query = sql;
    return prepare(sql);
  });
  let rows;
  try {
    rows = quotaSnapshotsDb.getLatestQuotaSnapshotsForConnection("first");
  } finally {
    spy.mock.restore();
  }
  assert.deepEqual(
    rows.map((row) => [row.windowKey, row.remainingPercentage]),
    [
      ["hot", 27],
      ["idle", 75],
    ]
  );
  assert.deepEqual(quotaSnapshotsDb.getLatestQuotaSnapshotsForConnection("missing"), []);
  const plan = (
    prepare("EXPLAIN QUERY PLAN " + query).all("first", "first", "first") as { detail: string }[]
  )
    .map((row) => row.detail)
    .join("\n");
  assert.match(plan, /connection_id=\? AND window_key>\?/);
});

test("fresh and reopened databases install the latest window lookup index", () => {
  const db = coreDb.getDbInstance();
  const indexName = "idx_quota_snapshots_conn_window_latest";
  const columns = "SELECT name, [desc] FROM pragma_index_xinfo(?) WHERE key = 1 ORDER BY seqno";
  const expected = [
    { name: "connection_id", desc: 0 },
    { name: "window_key", desc: 0 },
    { name: "created_at", desc: 1 },
    { name: "id", desc: 1 },
  ];
  assert.deepEqual(db.prepare(columns).all(indexName), expected);

  // Reopen the pre-index schema to exercise the upgrade path.
  db.exec("DROP INDEX idx_quota_snapshots_conn_window_latest");
  db.prepare("DELETE FROM _omniroute_migrations WHERE version = ?").run("20261203131002");
  coreDb.resetDbInstance();
  const reopened = coreDb.getDbInstance();
  assert.deepEqual(reopened.prepare(columns).all(indexName), expected);
  assert.ok(
    reopened.prepare("SELECT 1 FROM _omniroute_migrations WHERE version = ?").get("20261203131002")
  );
});

test("quotaSnapshots aggregates by provider or connection and rejects invalid buckets", () => {
  quotaSnapshotsDb.saveQuotaSnapshot({
    provider: "openai",
    connection_id: "conn-a",
    window_key: "hourly",
    remaining_percentage: 50,
    is_exhausted: 0,
    next_reset_at: "2026-01-01T01:00:00.000Z",
    window_duration_ms: 3600000,
    raw_data: "{}",
  });
  quotaSnapshotsDb.saveQuotaSnapshot({
    provider: "openai",
    connection_id: "conn-a",
    window_key: "hourly",
    remaining_percentage: 70,
    is_exhausted: 0,
    next_reset_at: "2026-01-01T01:10:00.000Z",
    window_duration_ms: 3600000,
    raw_data: "{}",
  });

  const providerAgg = quotaSnapshotsDb.getAggregatedSnapshots({
    provider: "openai",
    since: "2000-01-01T00:00:00.000Z",
    bucketMinutes: 60,
  });
  const connectionAgg = quotaSnapshotsDb.getAggregatedSnapshots({
    since: "2000-01-01T00:00:00.000Z",
    bucketMinutes: 60,
    aggregateBy: "connection",
  });

  assert.equal(providerAgg.length, 1);
  assert.equal(providerAgg[0].remainingPct, 60);
  assert.equal(connectionAgg[0].provider, "openai:conn-a");

  assert.throws(
    () =>
      quotaSnapshotsDb.getAggregatedSnapshots({
        since: "2000-01-01T00:00:00.000Z",
        bucketMinutes: 0,
      }),
    /Invalid bucket size/
  );
});

test("quotaSnapshots cleanup removes old rows and throttles repeated execution", async () => {
  const db = coreDb.getDbInstance();
  db.prepare(
    `
    INSERT INTO quota_snapshots
    (provider, connection_id, window_key, remaining_percentage, is_exhausted, next_reset_at, window_duration_ms, raw_data, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `
  ).run(
    "openai",
    "old-conn",
    "hourly",
    20,
    1,
    "2000-01-01T01:00:00.000Z",
    3600000,
    "{}",
    "2000-01-01T00:00:00.000Z"
  );

  const deleted = await quotaSnapshotsDb.cleanupOldSnapshots(1);
  const throttled = await quotaSnapshotsDb.cleanupOldSnapshots(1);

  assert.equal(deleted, 1);
  assert.equal(throttled, 0);
});

test("quotaSnapshots aggregation returns one row per bucket with the tightest window", () => {
  const db = coreDb.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO quota_snapshots
     (provider, connection_id, window_key, remaining_percentage, is_exhausted, next_reset_at, window_duration_ms, raw_data, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const row = (windowKey: string, remaining: number, exhausted: number, createdAt: string) =>
    insert.run("claude", "conn-1", windowKey, remaining, exhausted, null, null, "{}", createdAt);

  // 10:00 bucket: the 5h session is almost full but the weekly window is exhausted.
  row("session (5h)", 97, 0, "2026-01-01T10:05:00.000Z");
  row("weekly (7d)", 20, 0, "2026-01-01T10:10:00.000Z");
  row("weekly (7d)", 0, 1, "2026-01-01T10:40:00.000Z");
  // 11:00 bucket: both windows have headroom, the weekly one is still the tightest.
  row("session (5h)", 90, 0, "2026-01-01T11:05:00.000Z");
  row("weekly (7d)", 40, 0, "2026-01-01T11:10:00.000Z");

  const byProvider = quotaSnapshotsDb.getAggregatedSnapshots({
    since: "2000-01-01T00:00:00.000Z",
    bucketMinutes: 60,
  });

  assert.equal(byProvider.length, 2, "one row per bucket, not one per quota window");
  assert.deepEqual(
    byProvider.map((point) => point.timestamp),
    ["2026-01-01T10:00:00Z", "2026-01-01T11:00:00Z"]
  );
  // Window samples are still averaged inside a bucket (weekly: (20 + 0) / 2 = 10), then the tightest wins.
  assert.equal(byProvider[0].remainingPct, 10);
  assert.equal(byProvider[0].isExhausted, true);
  assert.equal(byProvider[0].windowKey, "weekly (7d)");
  assert.equal(byProvider[1].remainingPct, 40);
  assert.equal(byProvider[1].isExhausted, false);
  assert.equal(byProvider[1].windowKey, "weekly (7d)");

  const byConnection = quotaSnapshotsDb.getAggregatedSnapshots({
    since: "2000-01-01T00:00:00.000Z",
    bucketMinutes: 60,
    aggregateBy: "connection",
  });
  assert.equal(byConnection.length, 2);
  assert.equal(byConnection[0].provider, "claude:conn-1");
  assert.equal(byConnection[0].remainingPct, 10);
});
