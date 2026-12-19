import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #18898 (question 3): the usage writer skips a row whose natural key (timestamp to the
// millisecond, provider, model, connection, key and token counts) is already stored. That
// skipped row must not be added to the token-limit counter a second time.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-18898-dedup-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const tokenLimits = await import("../../src/lib/db/tokenLimits.ts");
const counter = await import("../../open-sse/services/tokenLimitCounter.ts");
const { recordNonStreamingUsageStats } =
  await import("../../open-sse/handlers/chatCore/nonStreamingUsageStats.ts");
const { recordStreamingUsageStats } =
  await import("../../open-sse/handlers/chatCore/streamingUsageStats.ts");

const flush = async () => {
  for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
};

// A frozen clock gives both writes the same millisecond timestamp, so the second one is
// a duplicate by the dedup key.
const MID_WINDOW = Date.UTC(2026, 5, 15, 12, 0, 0);

test.beforeEach(() => {
  mock.timers.enable({ apis: ["Date"], now: MID_WINDOW });
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  counter.clearTokenLimitCache();
});

test.afterEach(() => {
  mock.timers.reset();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

function dailyModelLimit(apiKeyId: string) {
  return tokenLimits.upsertTokenLimit({
    apiKeyId,
    scopeType: "model",
    scopeValue: "gpt-4o",
    tokenLimit: 1_000_000,
    resetInterval: "daily",
  });
}

function storedUsage(apiKeyId: string) {
  return core
    .getDbInstance()
    .prepare(
      "SELECT COUNT(*) AS n, SUM(tokens_input + tokens_output) AS t FROM usage_history WHERE api_key_id = ?"
    )
    .get(apiKeyId) as { n: number; t: number };
}

const usage = { prompt_tokens: 70, completion_tokens: 30, total_tokens: 100 };

test("#18898 Q3: a non-streaming usage row skipped by the dedup guard is not added to the token counter", async () => {
  const limit = dailyModelLimit("k-dup-ns");
  const ctx = () => ({
    traceEnabled: false,
    provider: "openai",
    connectionId: null,
    model: "gpt-4o",
    startTime: Date.now() - 50,
    apiKeyInfo: { id: "k-dup-ns", name: "k-dup-ns" },
    effectiveServiceTier: "default" as never,
    isCombo: false,
    comboStrategy: null,
  });

  recordNonStreamingUsageStats(usage, ctx());
  await flush();
  recordNonStreamingUsageStats(usage, ctx());
  await flush();

  assert.deepEqual(storedUsage("k-dup-ns"), { n: 1, t: 100 }, "the second write is a dedup no-op");
  assert.equal(
    tokenLimits.getWindowUsage(limit, Date.now()),
    100,
    "counter must agree with usage_history, not count the skipped duplicate"
  );
});

test("#18898 Q3: a streaming usage row skipped by the dedup guard is not added to the token counter", async () => {
  const limit = dailyModelLimit("k-dup-st");
  const ctx = () =>
    ({
      provider: "openai",
      model: "gpt-4o",
      streamStatus: 200,
      startTime: Date.now() - 50,
      ttft: 10,
      connectionId: null,
      apiKeyInfo: { id: "k-dup-st", name: "k-dup-st" },
      effectiveServiceTier: "default" as never,
      isCombo: false,
      comboStrategy: null,
    }) as never;

  recordStreamingUsageStats(usage, ctx());
  await flush();
  recordStreamingUsageStats(usage, ctx());
  await flush();

  assert.deepEqual(storedUsage("k-dup-st"), { n: 1, t: 100 }, "the second write is a dedup no-op");
  assert.equal(
    tokenLimits.getWindowUsage(limit, Date.now()),
    100,
    "counter must agree with usage_history, not count the skipped duplicate"
  );
});

test("#18898: tokens go to the window open when the request is recorded, even if the write settles after a reset", async () => {
  // An agent-session usage write prices the usage before inserting the row, so it can settle
  // after the window resets. The counter must still charge the window the request belongs to.
  const limit = dailyModelLimit("k-window");
  const boundary = tokenLimits.resetWindowIfElapsed(limit, MID_WINDOW).nextResetAt;
  mock.timers.setTime(boundary - 1);
  let settle: (skippedDuplicate: boolean) => void = () => {};
  const usageWrite = new Promise<boolean>((resolve) => {
    settle = resolve;
  });

  counter.recordTokenUsage("k-window", "openai", "gpt-4o", 100, boundary - 51, usageWrite);
  mock.timers.tick(2);
  settle(false);
  await flush();

  assert.equal(
    tokenLimits.getWindowUsage(limit, boundary - 1),
    100,
    "counted in the window open when the request was recorded"
  );
  assert.equal(
    tokenLimits.getWindowUsage(limit, Date.now()),
    0,
    "not moved into the window that opened while the write was pending"
  );
});
