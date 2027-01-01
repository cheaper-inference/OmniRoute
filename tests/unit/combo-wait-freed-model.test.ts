/**
 * A combo whose models all refuse with a temporary limit waits for the first one to come
 * back. A model can come back while a slower one is still refusing: its lock is gone when
 * the combo decides, and only the slower model's pause was left to wait for.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-combo-freed-model-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-combo-freed-model-secret";

const core = await import("../../src/lib/db/core.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts, lockModel } =
  await import("../../open-sse/services/accountFallback.ts");
const { markNoSameConnectionReplayResponse } =
  await import("../../open-sse/utils/noReplayResponse.ts");
const { findFreedModels, hasTimeForExtraRound, noteModelLock, resolveWaitWithFreedModels } =
  await import("../../open-sse/services/combo/observedModelLocks.ts");
const { COMBO_COOLDOWN_WAIT_MARGIN_MS, resolveComboCooldownWaitDecision } =
  await import("../../open-sse/services/combo/comboCooldownRetry.ts");

const FAST = "gemini/gemma-4-31b-it";
const FAST_2 = "gemini/gemma-3-27b-it";
const SLOW = "gemini/gemma-4-26b-a4b-it";
const FAST_PAUSE_MS = 200;
const SLOW_REFUSAL_MS = 400;
const SLOW_PAUSE_MS = 3000;

test.beforeEach(() => {
  clearAllModelLockouts();
  core.resetDbInstance();
});

test.after(() => {
  clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function refusal(pauseMs: number, headers: Record<string, string> = {}) {
  const body = {
    error: { message: "rate limited (429)" },
    retryAfter: new Date(Date.now() + pauseMs).toISOString(),
  };
  return new Response(JSON.stringify(body), {
    status: 429,
    headers: { "content-type": "application/json", ...headers },
  });
}

const recovered = () =>
  new Response(JSON.stringify({ id: "ok", choices: [{ message: { content: "recovered" } }] }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
const refusesAgain = () => refusal(FAST_PAUSE_MS);
const failsWithoutRetryTime = () =>
  new Response(JSON.stringify({ error: { message: "upstream failed" } }), {
    status: 500,
    headers: { "content-type": "application/json" },
  });
const asksForTwoMinutes = () => refusal(120_000, { "retry-after": "120" });

/**
 * The fast models refuse at once; SLOW takes longer than their pause to refuse, asks for 3 s
 * and answers the next time it is called. `fastAgain` is every later answer of a fast model.
 */
async function runCombo(options: {
  fastAgain: () => Response;
  models?: string[];
  config?: Record<string, unknown>;
  maxAttempts?: number;
  maxWaitMs?: number;
}) {
  const calls: string[] = [];
  let slowRefusedAt = 0;
  let afterSlowMs = Number.NaN;
  const response = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: "freed-model",
      strategy: "priority",
      models: options.models ?? [FAST, SLOW],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        maxSetRetries: 0,
        ...options.config,
      },
    },
    handleSingleModel: async (_body: unknown, model: string) => {
      calls.push(model);
      const first = calls.indexOf(model) === calls.length - 1;
      if (model === SLOW && first) {
        await new Promise((resolve) => setTimeout(resolve, SLOW_REFUSAL_MS));
        slowRefusedAt = Date.now();
        return refusal(SLOW_PAUSE_MS, { "retry-after": String(SLOW_PAUSE_MS / 1000) });
      }
      if (first && model !== SLOW) return refusal(FAST_PAUSE_MS);
      if (calls.length === 3) afterSlowMs = Date.now() - slowRefusedAt;
      return model === SLOW ? recovered() : options.fastAgain();
    },
    isModelAvailable: async () => true,
    log: { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} } as never,
    settings: {
      modelLockout: {
        enabled: true,
        errorCodes: [429],
        baseCooldownMs: FAST_PAUSE_MS,
        maxCooldownMs: 60_000,
        maxBackoffSteps: 0,
        useExponentialBackoff: false,
      },
      resilienceSettings: {
        comboCooldownWait: {
          maxAttempts: options.maxAttempts ?? 5,
          maxWaitMs: options.maxWaitMs ?? 90_000,
        },
      },
    },
    allCombos: null,
  });
  return { response, calls, afterSlowMs };
}

test("a model that came back while the other was refusing is tried at once", async () => {
  const { response, calls, afterSlowMs } = await runCombo({ fastAgain: recovered });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [FAST, SLOW, FAST]);
  assert.ok(
    afterSlowMs < SLOW_PAUSE_MS,
    `waited ${afterSlowMs}ms for the slow model although the fast one was free`
  );
});

test("a freed model that refuses again does not cost the slow model its turn", async () => {
  const { response, calls } = await runCombo({ fastAgain: refusesAgain });
  assert.equal(response.status, 200);
  // One extra try of the free model, then the same wait and the same order as before.
  assert.deepEqual(calls, [FAST, SLOW, FAST, FAST, SLOW]);
});

test("two models that keep refusing do not use up the slow model's turn", async () => {
  const { response, calls } = await runCombo({
    fastAgain: refusesAgain,
    models: [FAST, FAST_2, SLOW],
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [FAST, FAST_2, SLOW, FAST, FAST_2, FAST, FAST_2, SLOW]);
});

test("the extra try does not use up the only wait the user allows", async () => {
  const { response, calls } = await runCombo({ fastAgain: refusesAgain, maxAttempts: 1 });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [FAST, SLOW, FAST, FAST, SLOW]);
});

for (const [name, fastAgain] of [
  ["fails without a retry time", failsWithoutRetryTime],
  ["asks for a pause longer than any allowed wait", asksForTwoMinutes],
] as const) {
  test(`a freed model that ${name} does not cost the slow model its turn`, async () => {
    const { response, calls } = await runCombo({ fastAgain });
    assert.equal(response.status, 200);
    assert.deepEqual(calls.slice(0, 3), [FAST, SLOW, FAST]);
    assert.equal(calls.at(-1), SLOW);
  });
}

test("the final error never carries a retry time that already passed", async () => {
  // SLOW asks for more than the combo may wait, so the extra round is the last one.
  const { response, calls } = await runCombo({ fastAgain: asksForTwoMinutes, maxWaitMs: 1000 });
  assert.deepEqual(calls, [FAST, SLOW, FAST]);
  assert.equal(response.status, 429);
  const retryAfter = Number(response.headers.get("retry-after"));
  assert.ok(retryAfter > 60, `retry-after: ${retryAfter}`);
});

test("the combo does not wait for a model that it will not try again", async () => {
  const { response, calls } = await runCombo({
    // SLOW asks for more than the combo may wait, so the lock of FAST is the only one in range.
    maxWaitMs: 1000,
    fastAgain: () => {
      lockModel("gemini", "", FAST.split("/")[1], "server_error", 800);
      return markNoSameConnectionReplayResponse(new Response(null, { status: 503 }));
    },
  });
  assert.deepEqual(calls, [FAST, SLOW, FAST]);
  // Waiting for FAST led to a round with nobody to call, and its error was replaced by a
  // generic "all targets were skipped".
  const body = await response.text();
  assert.ok(body.includes(`${FAST}: `), body);
});

test("a user who allows no wait gets no extra try either", async () => {
  const { response, calls } = await runCombo({ fastAgain: recovered, maxAttempts: 0 });
  assert.equal(response.status, 429);
  assert.deepEqual(calls, [FAST, SLOW]);
});

test("a combo that opted out of waiting still answers without another try", async () => {
  const { response, calls } = await runCombo({
    fastAgain: recovered,
    config: { comboCooldownWaitEnabled: false },
  });
  assert.equal(response.status, 429);
  assert.deepEqual(calls, [FAST, SLOW]);
});

const target = (connectionId: string | null) =>
  ({ executionKey: "a", provider: "gemini", connectionId, modelStr: FAST }) as never;
const lock = (reason: string, remainingMs: number, lockedAtMs: number) => ({
  reason,
  remainingMs,
  lockedAt: new Date(lockedAtMs).toISOString(),
});

const freedKeys = (state: object, live: ReturnType<typeof lock> | null, now: number) => [
  ...findFreedModels(state, () => live, now).keys(),
];

test("only a lock that ran out counts as a freed model", () => {
  const state = {};
  noteModelLock(state, target("c1"), () => lock("rate_limit", 1000, 0), 0);
  assert.deepEqual(freedKeys(state, null, 999), []);
  assert.deepEqual(freedKeys(state, null, 1000), ["a"]);
  // Another request locked the same account again.
  assert.deepEqual(freedKeys(state, lock("rate_limit", 500, 900), 1000), []);
  // It was tried again and failed without a lock: the old note says nothing now.
  noteModelLock(state, target("c1"), () => null, 1100);
  assert.deepEqual(freedKeys(state, null, 1200), []);
});

test("quota, auth and missing-model locks never count as a freed model", () => {
  for (const reason of ["quota_exhausted", "auth_error", "not_found"]) {
    const state = {};
    noteModelLock(state, target("c1"), () => lock(reason, 1000, 0), 0);
    assert.deepEqual(freedKeys(state, null, 5000), [], reason);
  }
});

test("without a pinned account, one free account is enough", () => {
  const state = {};
  noteModelLock(state, target(null), () => lock("rate_limit", 1000, 0), 10);
  // What is left is the other account's lock, older than the note.
  assert.deepEqual(freedKeys(state, lock("rate_limit", 50_000, 5), 1500), ["a"]);
  // A lock newer than the note may be the same account, locked again.
  assert.deepEqual(freedKeys(state, lock("rate_limit", 50_000, 1200), 1500), []);
});

test("an extra round needs as much time as the round that just failed", () => {
  // The combo started at 0 and may take 10 s; the round that failed took 4 s.
  assert.equal(hasTimeForExtraRound(10_000, 0, 1000, 5000), true);
  assert.equal(hasTimeForExtraRound(10_000, 0, 3000, 7000), false);
  assert.equal(hasTimeForExtraRound(0, 0, 1000, 5_000_000), true, "no deadline");
});

test("extra rounds are never consecutive, and need room and an allowed wait", () => {
  const decide = (state: object, overrides: Record<string, unknown> = {}) => {
    noteModelLock(state, target("c1"), () => lock("rate_limit", 1000, 0), 0);
    return resolveWaitWithFreedModels(state, () => null, {
      targets: [target("c1")],
      earliestRetryAfter: new Date().toISOString(),
      attempt: 0,
      budgetLeftMs: 300_000,
      settings: { enabled: true, maxWaitMs: 90_000, maxAttempts: 1, budgetMs: 300_000 },
      lookupLock: () => ({ reason: "rate_limit", remainingMs: 60_000 }),
      computeWaitMs: () => 60_000,
      extraRoundAllowed: true,
      ...overrides,
    });
  };
  const state = {};
  assert.equal(decide(state).extraRound, true);
  const counted = decide(state);
  assert.equal(counted.extraRound, undefined);
  assert.equal(counted.waitMs, 60_000 + COMBO_COOLDOWN_WAIT_MARGIN_MS);
  assert.equal(decide({}, { attempt: 1 }).wait, false);
  assert.equal(decide({}, { extraRoundAllowed: false }).extraRound, undefined);
});

test("a freed model asks only for the safety margin, within the same limits", () => {
  const input = {
    targets: [{ provider: "gemini", connectionId: "c1" }],
    earliestRetryAfter: new Date().toISOString(),
    attempt: 0,
    budgetLeftMs: 300_000,
    settings: { enabled: true, maxWaitMs: 90_000, maxAttempts: 5, budgetMs: 300_000 },
    lookupLock: () => ({ reason: "rate_limit", remainingMs: 60_000 }),
    computeWaitMs: () => 60_000,
    freedReason: "rate_limit",
  };
  const freed = { wait: true, waitMs: COMBO_COOLDOWN_WAIT_MARGIN_MS, reason: "rate_limit" };
  assert.deepEqual(resolveComboCooldownWaitDecision(input), freed);
  // No lock left at all: every model is free.
  assert.deepEqual(resolveComboCooldownWaitDecision({ ...input, lookupLock: () => null }), freed);
  assert.equal(resolveComboCooldownWaitDecision({ ...input, attempt: 5 }).wait, false);
  assert.equal(resolveComboCooldownWaitDecision({ ...input, budgetLeftMs: 10 }).wait, false);
});
