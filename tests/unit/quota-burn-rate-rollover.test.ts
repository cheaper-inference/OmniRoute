/**
 * The burn rate of a quota pool must not depend on how long ago the counter window rolled over.
 *
 * The store reports the consumption of the whole last window: the current bucket plus the part of
 * the previous bucket that is still inside it. The rate is that consumption over one window.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-burn-rollover-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const poolsDb = await import("../../src/lib/db/quotaPools.ts");
const { SqliteQuotaStore } = await import("../../src/lib/quota/sqliteQuotaStore.ts");

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const ROLLOVER = 500_000 * HOUR; // the first millisecond of an hourly bucket

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a steady load keeps the same burn rate before and after the window rolls over", async (t) => {
  const store = new SqliteQuotaStore();
  const pool = poolsDb.createPool({
    connectionId: "conn-burn-rollover",
    name: "Burn Rollover Pool",
    allocations: [{ apiKeyId: "key-rollover", weight: 100, policy: "hard" }],
  });
  const dim = { poolId: pool.id, unit: "tokens" as const, window: "hourly" as const };

  // The database opens with the real clock; from here on the test sets the time.
  let nowMs = ROLLOVER - HOUR;
  t.mock.method(Date, "now", () => nowMs);

  // 600 tokens a minute, in the middle of each minute: 10 tokens a second, 36,000 an hour.
  const consumeUntil = async (end: number) => {
    for (; nowMs + MINUTE / 2 < end; nowMs += MINUTE / 2) {
      nowMs += MINUTE / 2;
      await store.consume("key-rollover", dim, 600);
    }
    nowMs = end;
  };
  const readBurnRate = async () => {
    const plan = [{ unit: "tokens", window: "hourly", limit: 72_000 }];
    const { burnRate } = await store.poolUsageWithDimensions(pool.id, plan);
    assert.ok(burnRate?.timeToExhaustionMs, "a pool with usage and quota left has an estimate");
    return {
      perSecond: burnRate.tokensPerSecond,
      minutesLeft: burnRate.timeToExhaustionMs / MINUTE,
    };
  };

  await consumeUntil(ROLLOVER - 1);
  for (const sinceRollover of [-1, 1, MINUTE, 30 * MINUTE, 59 * MINUTE]) {
    await consumeUntil(ROLLOVER + sinceRollover);
    const { perSecond, minutesLeft } = await readBurnRate();
    const when = `${sinceRollover} ms from the rollover`;
    assert.ok(Math.abs(perSecond - 10) < 0.2, `${when}: ${perSecond} tokens/s, expected 10`);
    assert.ok(Math.abs(minutesLeft - 60) < 2, `${when}: ${minutesLeft} minutes left, expected 60`);
  }
});
