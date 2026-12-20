/**
 * #22825: /api/usage/analytics and /api/usage/history grouped every usage_history row once
 * per query (about twenty times per analytics compute), blocking the event loop for seconds
 * on large tables. Both now group the rows once into a temporary table and read that.
 *
 * These tests pin the two promises of that change: every query gives the same answer on
 * the grouped rows as on the event rows, and a compute reads usage_history only a few times.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-analytics-rollup-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-analytics-rollup-secret";

const core = await import("../../src/lib/db/core.ts");
const usageAnalytics = await import("../../src/lib/db/usageAnalytics.ts");
const sources = await import("../../src/lib/db/usageAnalytics/sources.ts");
const { getCachedInputAnalytics } = await import("../../src/lib/db/cachedInputAnalytics.ts");
const analyticsRoute = await import("../../src/app/api/usage/analytics/route.ts");
const historyRoute = await import("../../src/app/api/usage/history/route.ts");
const analyticsCache = await import("../../src/lib/usage/analyticsResponseCache.ts");
const databaseSettings = await import("../../src/lib/db/databaseSettings.ts");

const DAY = 86_400_000;
const NOW = Date.now();
const RAW_CUTOFF_DATE = new Date(NOW - 30 * DAY).toISOString().slice(0, 10);

/** Deterministic rows with the awkward values the grouping has to preserve. */
function seed() {
  const db = core.getDbInstance();
  let state = 22825;
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648;
  const pick = <T>(values: T[]): T => values[Math.floor(next() * values.length)];
  const insert = db.prepare(
    `INSERT INTO usage_history (provider, model, connection_id, account_key, account_label,
       account_label_priority, api_key_id, api_key_name, tokens_input, tokens_output,
       tokens_cache_read, tokens_cache_creation, tokens_reasoning, success, latency_ms,
       service_tier, provider_cost_usd, calculated_cost_usd, timestamp)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (let i = 0; i < 900; i++) {
    insert.run(
      pick(["codex", "Codex", "claude", "openai"]),
      pick(["gpt-6.2-sol", "GPT-6.2-Sol", "claude-opus-5-5", "gpt-6-luna"]),
      pick([null, "", "c1", " c2 "]),
      pick([null, "", "acct:a", "acct:b"]),
      pick([null, "", " Alice ", "Bob"]),
      pick([null, 0, 1, 2]),
      pick([null, "", "k1", "k2"]),
      pick([null, "", "key one", "key two"]),
      pick([null, 0, 1000, 2500]),
      pick([null, 0, 300, 700]),
      pick([null, 0, 100, 900]),
      pick([null, 0, 50]),
      pick([null, 0, 20]),
      pick([0, 1, 1, 1]),
      pick([null, 0, 250, 1200]),
      pick([null, "", "standard", "priority"]),
      pick([null, null, 0.01]),
      pick([null, 0.002]),
      new Date(NOW - next() * 90 * DAY).toISOString()
    );
  }
  const summary = db.prepare(
    `INSERT INTO daily_usage_summary (provider, model, date, total_requests, total_input_tokens,
       total_output_tokens, total_cost) VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  for (let d = 0; d < 20; d++) {
    const date = new Date(NOW - (31 + d * 2) * DAY).toISOString().slice(0, 10);
    summary.run(
      pick(["codex", "claude"]),
      pick(["gpt-6.2-sol", "claude-opus-5-5"]),
      date,
      9,
      900,
      90,
      0.25
    );
  }
}

test.before(() => {
  core.resetDbInstance();
  seed();
  databaseSettings.updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Sorts rows and rounds floats, so summation order cannot fail an equality. */
function normalize(rows: unknown): unknown {
  const round = (value: unknown): unknown =>
    typeof value === "number" && !Number.isInteger(value) ? Number(value.toPrecision(12)) : value;
  const clean = (row: unknown) =>
    row && typeof row === "object"
      ? Object.fromEntries(Object.entries(row).map(([key, value]) => [key, round(value)]))
      : round(row);
  if (!Array.isArray(rows)) return clean(rows);
  return rows.map(clean).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

const WINDOWS = {
  "all time": { sinceIso: null, untilIso: null },
  "last 20 days": { sinceIso: new Date(NOW - 20 * DAY).toISOString(), untilIso: null },
  "60 to 10 days ago": {
    sinceIso: new Date(NOW - 60 * DAY).toISOString(),
    untilIso: new Date(NOW - 10 * DAY).toISOString(),
  },
};

const KEY_FILTERS = {
  "no key filter": { apiKeyWhere: "", apiKeyParams: {} },
  "keys k1 and 'key two'": {
    apiKeyWhere: "(api_key_name IN (@apiKey0, @apiKey1) OR api_key_id IN (@apiKey0, @apiKey1))",
    apiKeyParams: { apiKey0: "k1", apiKey1: "key two" },
  },
};

for (const [windowName, window] of Object.entries(WINDOWS)) {
  for (const [filterName, filter] of Object.entries(KEY_FILTERS)) {
    for (const timeZone of ["UTC", "Asia/Kolkata", "Asia/Kathmandu"]) {
      test(`rollup matches event rows: ${windowName}, ${filterName}, ${timeZone}`, () => {
        const options = { ...window, ...filter, rawCutoffDate: RAW_CUTOFF_DATE };
        const events = sources.buildUnifiedSource(options);
        const older = sources.buildRawRowsBeforeCutoff(options);
        // What the raw-table queries used to read: the window's raw rows, older ones included.
        const rawEvents = older
          ? {
              unifiedSource: `(SELECT * FROM ${events.unifiedSource} WHERE is_aggregated = 0
                UNION ALL SELECT * FROM ${older.unifiedSource})`,
              unifiedParams: { ...events.unifiedParams, ...older.unifiedParams },
            }
          : events;

        const rollup = usageAnalytics.materializeAnalyticsRollup(options, timeZone);
        try {
          const same = (
            name: string,
            read: (src: string, params: never) => unknown,
            raw = false
          ) => {
            const expected = raw ? rawEvents : events;
            const actual = raw ? rollup.rawSource : rollup.unifiedSource;
            assert.deepEqual(
              normalize(read(actual, rollup.unifiedParams as never)),
              normalize(read(expected.unifiedSource, expected.unifiedParams as never)),
              name
            );
          };
          same("summary", usageAnalytics.getUsageSummary);
          same("daily", (s, p) => usageAnalytics.getDailyUsage(s, p, timeZone));
          same("daily cost", (s, p) => usageAnalytics.getDailyCostRows(s, p, timeZone));
          same("providers", usageAnalytics.getProviderUsageRows);
          same("weekly", (s, p) => usageAnalytics.getWeeklyPatternRows(s, p, timeZone));
          same("provider daily", (s, p) =>
            usageAnalytics.getProviderDailyUsageRows(s, p, timeZone)
          );
          same("account cost", usageAnalytics.getAccountCostRows, true);
          same("accounts", usageAnalytics.getAccountUsageRows, true);
          same("api key usage", usageAnalytics.getApiKeyUsageRows, true);
          same("api key metadata", usageAnalytics.getApiKeyMetadataRows, true);
          assert.deepEqual(
            normalize(getCachedInputAnalytics(options, (m) => m, rollup).summary),
            normalize(getCachedInputAnalytics(options).summary),
            "cached input"
          );
          assert.ok(rollup.rowCount > 0);
        } finally {
          rollup.dispose();
        }
      });
    }
  }
}

/** Counts prepared statements that read usage_history while `run` executes. */
async function countUsageHistoryReads(run: () => Promise<unknown>): Promise<number> {
  const db = core.getDbInstance() as unknown as { prepare: (sql: string) => unknown };
  const original = db.prepare;
  let reads = 0;
  db.prepare = function (this: unknown, sql: string) {
    if (/FROM\s+usage_history\b/.test(String(sql))) reads++;
    return original.call(this, sql);
  };
  try {
    await run();
  } finally {
    db.prepare = original;
  }
  return reads;
}

function leftoverRollupTables(): unknown[] {
  return core
    .getDbInstance()
    .prepare("SELECT name FROM temp.sqlite_master WHERE name LIKE 'usage_%_rollup_%'")
    .all();
}

test("an analytics compute reads usage_history a few times, not once per view", async () => {
  for (const query of ["range=all", "range=30d", "range=30d&apiKeyIds=k1"]) {
    analyticsCache.clearAnalyticsResponseCache();
    const reads = await countUsageHistoryReads(async () => {
      const response = await analyticsRoute.GET(
        new Request(`http://localhost/api/usage/analytics?${query}`)
      );
      assert.equal(response.status, 200, query);
      await response.json();
    });
    // The rollup (plus its rows older than the raw cutoff), the 365-day heatmap and the
    // stable account-label lookup. It was about twenty before #22825.
    assert.ok(reads <= 4, `${query}: ${reads} usage_history reads`);
  }
  assert.deepEqual(leftoverRollupTables(), []);
});

test("usage history groups the rows once and drops its table", async () => {
  analyticsCache.clearAnalyticsResponseCache();
  let body: Record<string, unknown> = {};
  const reads = await countUsageHistoryReads(async () => {
    const response = await historyRoute.GET(new Request("http://localhost/api/usage/history"));
    assert.equal(response.status, 200);
    body = (await response.json()) as Record<string, unknown>;
  });
  // The rollup and the last-ten-minutes buckets; three full groupings before #22825.
  assert.ok(reads <= 2, `${reads} usage_history reads`);
  assert.equal(body.totalRequests, 900);
  assert.deepEqual(leftoverRollupTables(), []);
});

test("a rollup that fails to build drops its table", () => {
  const db = core.getDbInstance() as unknown as { prepare: (sql: string) => unknown };
  const original = db.prepare;
  db.prepare = function (this: unknown, sql: string) {
    if (/INSERT INTO temp\.usage_analytics_rollup_/.test(String(sql))) {
      throw new Error("insert failed");
    }
    return original.call(this, sql);
  };
  try {
    assert.throws(
      () =>
        usageAnalytics.materializeAnalyticsRollup({
          ...WINDOWS["all time"],
          ...KEY_FILTERS["no key filter"],
          rawCutoffDate: RAW_CUTOFF_DATE,
        }),
      /insert failed/
    );
  } finally {
    db.prepare = original;
  }
  assert.deepEqual(leftoverRollupTables(), []);
});
