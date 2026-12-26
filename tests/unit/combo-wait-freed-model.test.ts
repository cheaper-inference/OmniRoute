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
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { findFreedModel, noteModelLock } =
  await import("../../open-sse/services/combo/observedModelLocks.ts");
const { COMBO_COOLDOWN_WAIT_MARGIN_MS, resolveComboCooldownWaitDecision } =
  await import("../../open-sse/services/combo/comboCooldownRetry.ts");

const FAST = "gemini/gemma-4-31b-it";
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

/** FAST refuses at once; SLOW takes longer than FAST's pause to refuse, and asks for 3 s. */
async function runCombo(options: { fastRecovers: boolean; config?: Record<string, unknown> }) {
  const calls: string[] = [];
  let slowRefusedAt = 0;
  let afterSlowMs = Number.NaN;
  const response = await handleComboChat({
    body: { model: "default" },
    combo: {
      name: "freed-model",
      strategy: "priority",
      models: [FAST, SLOW],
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
      if (first && model === FAST) return refusal(FAST_PAUSE_MS);
      if (calls.length === 3) afterSlowMs = Date.now() - slowRefusedAt;
      if (model === FAST && !options.fastRecovers) return refusal(FAST_PAUSE_MS);
      return new Response(
        JSON.stringify({ id: "ok", choices: [{ message: { content: "recovered" } }] }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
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
    },
    allCombos: null,
  });
  return { response, calls, afterSlowMs };
}

test("a model that came back while the other was refusing is tried at once", async () => {
  const { response, calls, afterSlowMs } = await runCombo({ fastRecovers: true });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [FAST, SLOW, FAST]);
  assert.ok(
    afterSlowMs < SLOW_PAUSE_MS,
    `waited ${afterSlowMs}ms for the slow model although the fast one was free`
  );
});

test("a freed model that refuses again does not cost the slow model its turn", async () => {
  const { response, calls } = await runCombo({ fastRecovers: false });
  assert.equal(response.status, 200);
  // One extra try of the free model, then the same wait and the same order as before.
  assert.deepEqual(calls, [FAST, SLOW, FAST, FAST, SLOW]);
});

test("a combo that opted out of waiting still answers without another try", async () => {
  const { response, calls } = await runCombo({
    fastRecovers: true,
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

test("only a lock that ran out counts as a freed model", () => {
  const state = {};
  noteModelLock(state, target("c1"), () => lock("rate_limit", 1000, 0), 0);
  assert.deepEqual(
    findFreedModel(state, () => null, 999),
    null
  );
  assert.deepEqual(
    findFreedModel(state, () => null, 1000),
    { executionKey: "a", reason: "rate_limit" }
  );
  // Another request locked the same account again.
  assert.deepEqual(
    findFreedModel(state, () => lock("rate_limit", 500, 900), 1000),
    null
  );
});

test("quota, auth and missing-model locks never count as a freed model", () => {
  for (const reason of ["quota_exhausted", "auth_error", "not_found"]) {
    const state = {};
    noteModelLock(state, target("c1"), () => lock(reason, 1000, 0), 0);
    assert.equal(
      findFreedModel(state, () => null, 5000),
      null,
      reason
    );
  }
});

test("without a pinned account, one free account is enough", () => {
  const state = {};
  noteModelLock(state, target(null), () => lock("rate_limit", 1000, 0), 10);
  // What is left is the other account's lock, older than the note.
  assert.deepEqual(
    findFreedModel(state, () => lock("rate_limit", 50_000, 5), 1500),
    { executionKey: "a", reason: "rate_limit" }
  );
  // A lock newer than the note may be the same account, locked again.
  assert.deepEqual(
    findFreedModel(state, () => lock("rate_limit", 50_000, 1200), 1500),
    null
  );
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
