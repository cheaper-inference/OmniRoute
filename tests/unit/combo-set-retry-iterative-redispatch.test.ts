/**
 * Regression coverage for the iterative cooldown/set-retry loop in
 * dispatchWithCooldownRetry.
 *
 * - #7360: lastStatus/earliestRetryAfter persist across set retries. A model that
 *   locked out on set 0 is pre-skipped on sets 1..N; the final answer must still be
 *   the upstream 429, not a bogus 503.
 * - A cooldown re-dispatch happens only after the model lock has cleared.
 * - A cooldown re-dispatch restarts the set counter, exactly like the old recursive call.
 * - A re-dispatch keeps the combo's comboTimeoutMs deadline: a set retry after it that
 *   would end past the deadline is not started.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-combo-set-retry-redispatch-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-combo-set-retry-redispatch-secret";

const core = await import("../../src/lib/db/core.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");

function createLog() {
  return { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };
}

function lockoutSettings(baseCooldownMs: number) {
  return {
    modelLockout: {
      enabled: true,
      errorCodes: [403, 429],
      baseCooldownMs,
      maxCooldownMs: 60_000,
      maxBackoffSteps: 0,
      useExponentialBackoff: false,
    },
  };
}

function rateLimit(retryAfterMs: number) {
  return new Response(
    JSON.stringify({
      error: { message: "rate limited (429)" },
      retryAfter: new Date(Date.now() + retryAfterMs).toISOString(),
    }),
    { status: 429, headers: { "content-type": "application/json" } }
  );
}

function success() {
  return new Response(JSON.stringify({ id: "ok", choices: [{ message: { content: "ok" } }] }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

test.beforeEach(() => {
  clearAllModelLockouts();
});

test.after(() => {
  clearAllModelLockouts();
  try {
    core.resetDbInstance();
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {
    /* best effort */
  }
});

test("set retries keep the upstream 429 once the locked model is pre-skipped (#7360)", async () => {
  let calls = 0;
  const res = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: `set-retry-${Math.random().toString(16).slice(2, 8)}`,
      strategy: "priority",
      models: ["openai/gpt-4"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        maxSetRetries: 2,
        setRetryDelayMs: 0,
      },
    },
    handleSingleModel: async () => {
      calls += 1;
      return rateLimit(30_000);
    },
    isModelAvailable: async () => true,
    log: createLog() as never,
    settings: {
      ...lockoutSettings(30_000),
      resilienceSettings: { comboCooldownWait: { enabled: false } },
    },
    allCombos: null,
  });

  assert.equal(calls, 1, "the locked model is pre-skipped on the later set retries");
  assert.equal(res.status, 429, `expected the upstream 429, got ${res.status}`);
});

test("a cooldown re-dispatch waits for the model lock to clear", async () => {
  const LOCK_MS = 400;
  const dispatchedAt: number[] = [];
  const res = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: `lock-wait-${Math.random().toString(16).slice(2, 8)}`,
      strategy: "priority",
      models: ["openai/gpt-4"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        maxSetRetries: 0,
      },
    },
    handleSingleModel: async () => {
      dispatchedAt.push(Date.now());
      return dispatchedAt.length === 1 ? rateLimit(LOCK_MS) : success();
    },
    isModelAvailable: async () => true,
    log: createLog() as never,
    settings: lockoutSettings(LOCK_MS),
    allCombos: null,
  });

  assert.equal(res.status, 200);
  assert.equal(dispatchedAt.length, 2);
  assert.ok(
    dispatchedAt[1] - dispatchedAt[0] >= LOCK_MS - 50,
    `re-dispatch fired ${dispatchedAt[1] - dispatchedAt[0]}ms after the 429, before the ${LOCK_MS}ms lock cleared`
  );
});

test("a cooldown re-dispatch restarts the set counter, as the recursive call did", async () => {
  const LOCK_MS = 120;
  const messages: string[] = [];
  let calls = 0;
  const res = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: `redispatch-${Math.random().toString(16).slice(2, 8)}`,
      strategy: "priority",
      models: ["openai/gpt-4"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        maxSetRetries: 1,
        setRetryDelayMs: 0,
      },
    },
    handleSingleModel: async () => {
      calls += 1;
      return calls <= 2 ? rateLimit(LOCK_MS) : success();
    },
    isModelAvailable: async () => true,
    log: { ...createLog(), info: (_tag: string, msg: string) => messages.push(msg) } as never,
    settings: lockoutSettings(LOCK_MS),
    allCombos: null,
  });

  assert.equal(res.status, 200);
  assert.equal(calls, 3);
  // Without the reset the re-dispatch stays on set 1 and logs a set retry per pass (3).
  assert.equal(messages.filter((msg) => msg.includes("retrying set (1/1)")).length, 2);
});

test("a set retry after a cooldown re-dispatch still ends at the combo deadline", async () => {
  // The re-dispatch restarts the set counter, so the loop may run another set retry.
  // That retry must still be measured against comboStartTime, not a fresh budget.
  const LOCK_MS = 150;
  const SET_RETRY_DELAY_MS = 1200;
  const BUDGET_MS = 3000;
  const dispatchedAt: number[] = [];
  const startedAt = Date.now();
  const res = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: `redispatch-deadline-${Math.random().toString(16).slice(2, 8)}`,
      strategy: "priority",
      models: ["openai/gpt-4"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        maxSetRetries: 1,
        setRetryDelayMs: SET_RETRY_DELAY_MS,
        comboTimeoutMs: BUDGET_MS,
      },
    },
    handleSingleModel: async () => {
      dispatchedAt.push(Date.now() - startedAt);
      // Set 0 and its set retry hit a short lock, then the cooldown wait re-dispatches.
      if (dispatchedAt.length <= 2) return rateLimit(LOCK_MS);
      // After the re-dispatch, a transient failure asks for one more set retry. Its delay
      // ends no earlier than 1200 + 150 + 600 + 1200 = 3150ms, past the 3000ms deadline.
      await new Promise((resolve) => setTimeout(resolve, 600));
      return new Response(JSON.stringify({ error: { message: "overloaded" } }), {
        status: 503,
        headers: { "content-type": "application/json" },
      });
    },
    isModelAvailable: async () => true,
    log: createLog() as never,
    settings: lockoutSettings(LOCK_MS),
    allCombos: null,
  });
  const elapsedMs = Date.now() - startedAt;

  assert.equal(res.status, 504, `dispatched at ${dispatchedAt.join(", ")}ms`);
  assert.equal(dispatchedAt.length, 3, `dispatched at ${dispatchedAt.join(", ")}ms`);
  assert.ok(elapsedMs < BUDGET_MS + SET_RETRY_DELAY_MS, `combo answered after ${elapsedMs}ms`);
});
