/**
 * getApiKeyUsageLimitStatus runs on every request of a limited key. It must not
 * (a) resolve the weekly window start (2-3 SQL statements) for every active
 * connection when only the earliest-reset one is used, nor (b) answer from an
 * earlier call's spend: a key must not pass its limit between two requests.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-limit-scan-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "usage-limit-test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const { saveRequestUsage } = await import("../../src/lib/usage/usageHistory.ts");
const usageLimits = await import("../../src/lib/usage/apiKeyUsageLimits.ts");

const NOW = Date.parse("2026-06-19T20:00:00.000Z");

/** Count prepared statements whose SQL matches, for the duration of `fn`. */
async function countStatements(pattern: RegExp, fn: () => Promise<unknown>): Promise<number> {
  const db = core.getDbInstance() as unknown as { prepare: (sql: string) => unknown };
  const original = db.prepare;
  let count = 0;
  db.prepare = function (this: unknown, sql: string) {
    if (pattern.test(sql)) count++;
    return original.call(this, sql);
  };
  try {
    await fn();
  } finally {
    db.prepare = original;
  }
  return count;
}

test.beforeEach(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("weekly window start is resolved for the earliest-reset connection only", async () => {
  const created = await apiKeysDb.createApiKey("Scan Key A", "machine-scan-a");
  const resets = {
    "conn-a": "2026-06-24T00:00:00.000Z",
    "conn-b": "2026-06-22T00:00:00.000Z", // earliest
    "conn-c": "2026-06-26T00:00:00.000Z",
  };
  const quotas = (resetAt: string) => ({ quotas: [{ name: "weekly (7d)", resetAt }] });
  const status = await (async () => {
    let result: Awaited<ReturnType<typeof usageLimits.getApiKeyUsageLimitStatus>> | undefined;
    const windowStatements = await countStatements(
      /quota_snapshots|provider_quota_reset_events/,
      async () => {
        result = await usageLimits.getApiKeyUsageLimitStatus(
          { id: created.id, usageLimitEnabled: true, weeklyUsageLimitUsd: 20 },
          {
            now: () => NOW,
            getProviderConnections: async () =>
              Object.keys(resets).map((id) => ({ id, provider: "claude", isActive: true })),
            getAllProviderLimitsCache: () =>
              Object.fromEntries(
                Object.entries(resets).map(([id, at]) => [id, quotas(at)])
              ) as never,
          }
        );
      }
    );
    return { result: result!, windowStatements };
  })();

  assert.equal(status.result.weeklyResetAtIso, resets["conn-b"], "earliest reset still wins");
  // One connection resolves its window start: at most 3 statements (recorded, observed, observed again).
  assert.ok(
    status.windowStatements <= 3,
    `window start resolved for more than one connection: ${status.windowStatements} statements`
  );
});

test("a second status call inside two seconds counts the spend recorded in between", async (t) => {
  await updatePricing({
    claude: {
      "claude-opus-4-8": { input: 1, cached: 1, output: 1, reasoning: 1, cache_creation: 1 },
    },
  });
  const created = await apiKeysDb.createApiKey("Scan Key B", "machine-scan-b");
  t.mock.timers.enable({ apis: ["Date"], now: NOW });
  // A fixed weekly reset keeps both window starts the same in the two calls.
  const weekly = { quotas: [{ name: "weekly (7d)", resetAt: "2026-06-22T00:00:00.000Z" }] };
  const status = () =>
    usageLimits.getApiKeyUsageLimitStatus(
      {
        id: created.id,
        usageLimitEnabled: true,
        dailyUsageLimitUsd: 1,
        weeklyUsageLimitUsd: 1,
      },
      {
        getProviderConnections: async () => [{ id: "conn-a", provider: "claude", isActive: true }],
        getAllProviderLimitsCache: () => ({ "conn-a": weekly }) as never,
      }
    );

  const first = await status();
  assert.equal(first.dailySpentUsd, 0);
  assert.equal(first.weeklySpentUsd, 0);

  await saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    tokens: { input: 1_200_000, output: 0 },
    success: true,
    timestamp: new Date().toISOString(),
  });
  t.mock.timers.tick(1_000);

  const second = await status();
  assert.equal(second.dailyWindowStartIso, first.dailyWindowStartIso);
  assert.equal(second.weeklyWindowStartIso, first.weeklyWindowStartIso);
  assert.equal(second.dailySpentUsd, 1.2);
  assert.equal(second.weeklySpentUsd, 1.2);
  assert.equal(second.dailyExceeded, true, "the next request must be over the daily limit");
  assert.equal(second.weeklyExceeded, true, "the next request must be over the weekly limit");
});
