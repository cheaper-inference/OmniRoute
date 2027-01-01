import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cache-known-requests-"));
process.env.DATA_DIR = dir;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getCacheMetrics, getCacheTrend } =
  await import("../../src/lib/db/settings/cacheMetrics.ts");

interface UsageRow {
  provider?: string;
  input: number;
  read: number | null;
  write: number | null;
}

/** Replaces the table with these requests, all in the current hour. */
function store(rows: UsageRow[]): void {
  const db = getDbInstance();
  db.prepare("DELETE FROM usage_history").run();
  const insert = db.prepare(
    "INSERT INTO usage_history(provider, model, tokens_input, tokens_cache_read, tokens_cache_creation, timestamp) VALUES (?, 'fixture', ?, ?, ?, ?)"
  );
  for (const row of rows) {
    insert.run(row.provider ?? "claude", row.input, row.read, row.write, new Date().toISOString());
  }
}

const HIT: UsageRow = { input: 1000, read: 800, write: 0 };
const MISS: UsageRow = { input: 1000, read: 0, write: 0 };

test.after(() => {
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
});

test("when every request reported its counters, the known requests are all of them", async () => {
  store([HIT, MISS]);
  const metrics = await getCacheMetrics();
  assert.equal(metrics.cacheReadKnownRequests, 2);
  assert.equal(metrics.cacheReadKnownInputTokens, metrics.totalInputTokens);
  assert.equal(metrics.cacheActivityKnownRequests, 2);
  assert.equal(metrics.cacheActivityKnownCachedRequests, metrics.requestsWithCacheControl);

  const { claude } = metrics.byProvider;
  assert.equal(claude.cacheReadKnownRequests, 2);
  assert.equal(claude.cacheReadKnownInputTokens, claude.inputTokens);
  assert.equal(claude.cacheActivityKnownRequests, 2);
  assert.equal(claude.cacheActivityKnownCachedRequests, 1);

  const [hour] = await getCacheTrend(4);
  assert.equal(hour.cacheActivityKnownRequests, 2);
  assert.equal(hour.cacheActivityKnownCachedRequests, 1);
});

test("a request without counters stays out of the known requests and their input tokens", async () => {
  store([HIT, MISS, { provider: "other", input: 9000, read: null, write: null }]);
  const metrics = await getCacheMetrics();
  assert.equal(metrics.totalRequests, 3);
  assert.equal(metrics.totalInputTokens, 11000);
  assert.equal(metrics.cacheReadKnownRequests, 2);
  assert.equal(metrics.cacheReadKnownInputTokens, 2000);
  assert.equal(metrics.cacheActivityKnownRequests, 2);
  assert.equal(metrics.cacheActivityKnownCachedRequests, 1);
  assert.equal(metrics.byProvider.claude.cacheActivityKnownRequests, 2);
  assert.equal(metrics.byProvider.other.cacheReadKnownRequests, 0);
  assert.equal(metrics.byProvider.other.cacheActivityKnownRequests, 0);

  const [hour] = await getCacheTrend(4);
  assert.equal(hour.requests, 3);
  assert.equal(hour.cacheActivityKnownRequests, 2);
});

test("a provider that reports reads but never writes has known reads and unknown activity", async () => {
  // Counting only its hits as known would show a cache rate of 100%.
  store([
    { provider: "codex", input: 1000, read: 600, write: null },
    { provider: "codex", input: 1000, read: 0, write: null },
  ]);
  const { codex } = (await getCacheMetrics()).byProvider;
  assert.equal(codex.cacheReadKnownRequests, 2);
  assert.equal(codex.cacheReadKnownInputTokens, codex.inputTokens);
  assert.equal(codex.cacheActivityKnownRequests, 0);
  assert.equal(codex.cacheActivityKnownCachedRequests, 0);
});

test("with no counters at all, and on an empty table, nothing is known", async () => {
  store([{ input: 1000, read: null, write: null }]);
  for (const rows of [1, 0]) {
    if (rows === 0) store([]);
    const metrics = await getCacheMetrics();
    assert.equal(metrics.totalRequests, rows);
    assert.equal(metrics.totalCachedTokens, null);
    assert.equal(metrics.cacheReadKnownRequests, 0);
    assert.equal(metrics.cacheReadKnownInputTokens, 0);
    assert.equal(metrics.cacheActivityKnownRequests, 0);
    assert.equal(metrics.cacheActivityKnownCachedRequests, 0);
  }
});
