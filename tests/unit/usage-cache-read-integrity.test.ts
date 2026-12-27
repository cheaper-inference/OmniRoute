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
const { materializeAnalyticsRollup } = await import("../../src/lib/db/usageAnalytics/rollup.ts");
const { getUserDatabaseSettings, updateDatabaseSettings } =
  await import("../../src/lib/db/databaseSettings.ts");
const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");
const { recordUsagePurgedBefore } = await import("../../src/lib/usage/usagePurgedBefore.ts");
const { parseBillingShapeCounts } = await import("../../src/lib/usage/teamCostShapes.ts");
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

function seedRaw(
  db: SqliteAdapter,
  model: string,
  timestamp: string,
  cacheRead: string,
  inputTokens = 200
) {
  db.prepare(
    `INSERT INTO usage_history (provider, model, timestamp, tokens_input, tokens_output, tokens_cache_read)
     VALUES ('cache-fixture', ?, ?, ?, 10, ${cacheRead})`
  ).run(model, timestamp, inputTokens);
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

async function assertBothReaders(
  cacheRead: number | null,
  complete: boolean,
  knownFreshInputTokens = 0
) {
  const stats = await getUsageStats();
  const analytics = getCachedInputAnalytics(analyticsOptions);
  assert.equal(stats.totalCachedInputTokens, cacheRead, "dashboard subtotal");
  assert.equal(stats.totalCachedInputTokensComplete, complete, "dashboard coverage");
  assert.deepEqual(analytics.summary, {
    cachedInputTokens: cacheRead,
    cachedInputTokensComplete: complete,
    knownFreshInputTokens,
  });
}

for (const [driver, open] of Object.entries(openAdapters)) {
  test(driver, async (t) => {
    const db = open();
    setDbInstance(db);
    t.after(() => core.resetDbInstance());

    const clean = () =>
      db.exec(
        "DELETE FROM usage_history; DELETE FROM daily_usage_summary; DELETE FROM daily_team_usage_summary; DELETE FROM key_value WHERE namespace = 'usageRollup'"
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
      await assertBothReaders(100, false, 300);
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
          knownFreshInputTokens: 200,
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

    await t.test("retains valid Team costs and cache counts when other rows overflow", async () => {
      clean();
      setAggregation(true);
      const timestamp = `${day}T12:00:00.000Z`;
      const team = `cache-fixture-${driver}`;
      db.prepare("INSERT INTO teams (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)").run(
        team,
        team,
        timestamp,
        timestamp
      );
      db.prepare(
        `INSERT INTO usage_history
           (provider, model, timestamp, billing_team_id, tokens_input, tokens_output, tokens_cache_read, success, provider_cost_usd)
         VALUES
           ('cache-fixture','team',@timestamp,@team,200,10,9223372036854775807,1,NULL),
           ('cache-fixture','team',@timestamp,@team,200,10,9223372036854775807,1,0.12),
           ('cache-fixture','team',@timestamp,@team,200,10,24,1,NULL),
           ('cache-fixture','team',@timestamp,@team,200,10,7,0,0.02)`
      ).run({ timestamp, team });
      for (let repeat = 0; repeat < 2; repeat++) {
        assert.equal((await rollupUsageHistoryBeforeDate(cutoff)).errors, 0);
      }

      const stats = db
        .prepare(
          `SELECT total_requests AS requests, successful_requests AS successes,
                total_cache_read_tokens AS cacheRead, successful_cache_read_tokens AS successfulCacheRead,
                token_shapes_json AS shapes, successful_token_shapes_json AS successfulShapes
         FROM daily_team_usage_summary WHERE team_id = ?`
        )
        .get(team) as {
        requests: number;
        successes: number;
        cacheRead: number;
        successfulCacheRead: number;
        shapes: string;
        successfulShapes: string;
      };
      assert.equal(stats.requests, 4);
      assert.equal(stats.successes, 3);
      assert.equal(stats.cacheRead, 31);
      assert.equal(stats.successfulCacheRead, 24);
      const all = parseBillingShapeCounts(stats.shapes, 4);
      const successful = parseBillingShapeCounts(stats.successfulShapes, 3);
      assert.equal(all.unpricedRequests, 1);
      assert.equal(successful.unpricedRequests, 1);
      assert.equal(all.invalid, true);
      assert.equal(successful.invalid, true);
      assert.deepEqual(
        all.entries.flatMap(({ shape }) => shape.providerCostUsd ?? []).sort(),
        [0.02, 0.12]
      );
      assert.deepEqual(
        successful.entries.flatMap(({ shape }) => shape.providerCostUsd ?? []),
        [0.12]
      );
      assert.deepEqual(
        db
          .prepare(
            "SELECT COUNT(*) AS remaining FROM usage_history WHERE team_rollup_processed_at IS NULL"
          )
          .get(),
        { remaining: 0 }
      );
      await assertBothReaders(31, false);
    });

    await t.test("marks a subtotal exceeding the safe range as unknown", async () => {
      clean();
      setAggregation(false);
      const timestamp = new Date().toISOString();
      seedRaw(db, "overflow", timestamp, "9007199254740991");
      seedRaw(db, "overflow", timestamp, "1");
      await assertBothReaders(null, false, 199);
    });

    await t.test("preserves cache evidence through the materialized analytics rollup", () => {
      clean();
      const timestamp = "2020-03-01T12:00:00.000Z";
      seedRaw(db, "measured", timestamp, "100");
      seedRaw(db, "measured", timestamp, "0");
      seedRaw(db, "measured", timestamp, "'malformed'");
      seedRaw(db, "known-zero", timestamp, "0");
      const direct = getCachedInputAnalytics(analyticsOptions);
      const rollup = materializeAnalyticsRollup(analyticsOptions, "UTC");
      try {
        // After materialization, a query that ignores the supplied source would see no rows.
        db.exec("DELETE FROM usage_history");
        const analytics = getCachedInputAnalytics(analyticsOptions, (model) => model, rollup);
        assert.equal(rollup.rowCount, 2);
        assert.deepEqual(analytics.summary, {
          cachedInputTokens: 100,
          cachedInputTokensComplete: false,
          knownFreshInputTokens: 500,
        });
        assert.deepEqual(analytics.byProviderModel.get("cache-fixture:known-zero"), {
          cachedInputTokens: 0,
          cachedInputTokensComplete: true,
          knownFreshInputTokens: 200,
        });
        assert.deepEqual(analytics, direct);
      } finally {
        rollup.dispose();
      }
    });

    await t.test(
      "reports a materialized cache-read subtotal beyond the safe range as unknown",
      () => {
        clean();
        const timestamp = "2020-03-01T12:00:00.000Z";
        seedRaw(db, "overflow", timestamp, "9007199254740991");
        seedRaw(db, "overflow", timestamp, "1");
        const rollup = materializeAnalyticsRollup(analyticsOptions, "UTC");
        try {
          const analytics = getCachedInputAnalytics(analyticsOptions, (model) => model, rollup);
          assert.equal(rollup.rowCount, 1);
          assert.deepEqual(analytics.summary, {
            cachedInputTokens: null,
            cachedInputTokensComplete: false,
            knownFreshInputTokens: 199,
          });
          assert.deepEqual(analytics, getCachedInputAnalytics(analyticsOptions));
        } finally {
          rollup.dispose();
        }
      }
    );

    await t.test("keeps overflowing fresh-input subtotals out of analytics", () => {
      clean();
      const timestamp = new Date().toISOString();
      for (const [model, input] of [
        ["one-group", Number.MAX_SAFE_INTEGER],
        ["one-group", 1],
        ["model-alias", Number.MAX_SAFE_INTEGER],
        ["Model-Alias", 1],
        ["safe", 3],
      ] as const) {
        seedRaw(db, model, timestamp, "0", input);
      }
      const analytics = getCachedInputAnalytics(analyticsOptions);
      assert.equal(analytics.summary.knownFreshInputTokens, 0);
      assert.equal(analytics.summary.cachedInputTokens, 0);
      assert.equal(analytics.summary.cachedInputTokensComplete, true);
      for (const model of ["one-group", "model-alias"]) {
        assert.equal(
          analytics.byModel.find((row) => row.model === model)?.knownFreshInputTokens,
          0
        );
        assert.equal(
          analytics.byProviderModel.get(`cache-fixture:${model}`)?.knownFreshInputTokens,
          0
        );
      }
      assert.equal(analytics.byProviderModel.get("cache-fixture:safe")?.knownFreshInputTokens, 3);
    });
  });
}
