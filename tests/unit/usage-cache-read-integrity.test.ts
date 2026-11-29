import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import BetterSqlite from "better-sqlite3";
import { DatabaseSync } from "node:sqlite";
import { createBetterSqliteAdapter } from "../../src/lib/db/adapters/betterSqliteAdapter.ts";
import { createNodeSqliteAdapterFromDatabase } from "../../src/lib/db/adapters/nodeSqliteShared.ts";
import type { SqliteAdapter } from "../../src/lib/db/adapters/types.ts";
import { setDbInstance } from "../../src/lib/db/singleton.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-read-"));
const sqliteFile = path.join(dataDir, "storage.sqlite");
process.env.DATA_DIR = dataDir;
process.env.SQLITE_FILE = sqliteFile;
process.env.OMNIROUTE_SQLITE_FILE = sqliteFile;

const core = await import("../../src/lib/db/core.ts");
const { getCachedInputAnalytics } = await import("../../src/lib/db/cachedInputAnalytics.ts");
const { getUserDatabaseSettings, updateDatabaseSettings } =
  await import("../../src/lib/db/databaseSettings.ts");
const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");
const { recordUsagePurgedBefore } = await import("../../src/lib/usage/usagePurgedBefore.ts");
const { getUsageStats } = await import("../../src/lib/usage/usageStats.ts");

const day = "2020-01-01";
const cutoff = "2020-02-01";
const analyticsOptions = {
  sinceIso: null,
  untilIso: null,
  rawCutoffDate: cutoff,
  apiKeyWhere: "",
  apiKeyParams: {},
};

test.before(() => {
  core.getDbInstance();
  core.resetDbInstance();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const openAdapters = {
  "better-sqlite3": () => createBetterSqliteAdapter(new BetterSqlite(sqliteFile)),
  "node:sqlite": () =>
    createNodeSqliteAdapterFromDatabase(new DatabaseSync(sqliteFile), sqliteFile),
};

function seedRaw(db: SqliteAdapter, model: string, timestamp: string, cacheRead: string) {
  db.prepare(
    `INSERT INTO usage_history (provider, model, timestamp, tokens_input, tokens_output, tokens_cache_read)
     VALUES ('cache-fixture', ?, ?, 200, 10, ${cacheRead})`
  ).run(model, timestamp);
}

function seedArchive(db: SqliteAdapter, model: string, subtotal: string) {
  db.prepare(
    `INSERT INTO daily_usage_summary
       (provider, model, date, total_requests, total_input_tokens, total_output_tokens, total_cache_read_tokens)
     VALUES ('cache-fixture', ?, ?, 2, 400, 20, ${subtotal})`
  ).run(model, day);
}

function setAggregation(enabled: boolean) {
  const { aggregation } = getUserDatabaseSettings();
  updateDatabaseSettings({ aggregation: { ...aggregation, enabled } });
}

async function assertBothReaders(cacheRead: number | null, complete: boolean) {
  const stats = await getUsageStats();
  const analytics = getCachedInputAnalytics(analyticsOptions);
  assert.equal(stats.totalCachedInputTokens, cacheRead, "dashboard subtotal");
  assert.equal(stats.totalCachedInputTokensComplete, complete, "dashboard coverage");
  assert.deepEqual(analytics.summary, {
    cachedInputTokens: cacheRead,
    cachedInputTokensComplete: complete,
  });
}

for (const [driver, open] of Object.entries(openAdapters)) {
  test(driver, async (t) => {
    const db = open();
    setDbInstance(db);
    t.after(() => core.resetDbInstance());

    const clean = () =>
      db.exec(
        "DELETE FROM usage_history; DELETE FROM daily_usage_summary; DELETE FROM key_value WHERE namespace = 'usageRollup'"
      );

    for (const [archived, late] of [
      ["100", "NULL"],
      ["NULL", "100"],
    ]) {
      await t.test(`merges legacy ${archived} with late ${late}`, async () => {
        clean();
        setAggregation(true);
        seedArchive(db, "legacy", archived);
        recordUsagePurgedBefore(cutoff);
        await assertBothReaders(archived === "100" ? 100 : null, false);
        seedRaw(db, "legacy", day, late);
        assert.equal((await rollupUsageHistoryBeforeDate(cutoff)).errors, 0);
        assert.equal((await rollupUsageHistoryBeforeDate(cutoff)).errors, 0);
        await assertBothReaders(100, false);
        assert.deepEqual(
          db
            .prepare(
              "SELECT total_requests AS requests, cached_input_unknown_requests AS unknownRequests FROM daily_usage_summary"
            )
            .get(),
          { requests: 3, unknownRequests: late === "NULL" ? 3 : 2 }
        );
      });
    }

    await t.test("reads recent invalid counters as unknown and retains zero", async () => {
      clean();
      setAggregation(false);
      const timestamp = new Date().toISOString();
      for (const value of ["-50", "0.5", "'malformed'", "9007199254740992", "NULL", "100"]) {
        seedRaw(db, "mixed", timestamp, value);
      }
      seedRaw(db, "known-zero", timestamp, "0");
      await assertBothReaders(100, false);
      const { GET } = await import("../../src/app/api/usage/analytics/route.ts");
      const response = await GET(new Request("http://localhost/api/usage/analytics?range=all"));
      assert.equal(response.status, 200);
      const body = await response.json();
      assert.equal(body.summary.cachedInputTokens, 100);
      assert.equal(body.summary.cachedInputTokensComplete, false);
      const stats = await getUsageStats();
      const recent = stats.last10Minutes.find((bucket) => bucket.requests === 7);
      assert.equal(recent?.cachedInputTokens, 100);
      assert.equal(recent?.cachedInputTokensComplete, false);
      assert.deepEqual(
        getCachedInputAnalytics(analyticsOptions).byProviderModel.get("cache-fixture:known-zero"),
        {
          cachedInputTokens: 0,
          cachedInputTokensComplete: true,
        }
      );
    });

    await t.test(
      "archives mixed invalid rows without exposing unsafe SQLite integers",
      async () => {
        clean();
        setAggregation(true);
        for (const value of ["-50", "0.5", "'malformed'", "9007199254740992", "NULL", "100", "0"]) {
          seedRaw(db, "mixed", day, value);
        }
        seedArchive(db, "overflow", "9007199254740992");
        assert.equal((await rollupUsageHistoryBeforeDate(cutoff)).errors, 0);
        await assertBothReaders(100, false);
        assert.deepEqual(
          db
            .prepare(
              "SELECT total_requests AS requests, cached_input_unknown_requests AS unknownRequests FROM daily_usage_summary WHERE model = 'mixed'"
            )
            .get(),
          { requests: 7, unknownRequests: 5 }
        );
      }
    );

    await t.test("marks a subtotal exceeding the safe range as unknown", async () => {
      clean();
      setAggregation(false);
      const timestamp = new Date().toISOString();
      seedRaw(db, "overflow", timestamp, "9007199254740991");
      seedRaw(db, "overflow", timestamp, "1");
      await assertBothReaders(null, false);
    });
  });
}
