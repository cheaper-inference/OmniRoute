/**
 * Round-robin combos must spend `maxRetries` on the SAME target before failing over,
 * like the priority loop does.
 *
 * The first transient failure (here an upstream header timeout → 502) persists a short
 * connection cooldown through markAccountUnavailable. The priority loop waits that out
 * before its retry (waitForAuthorizedRetry → waitOutPinnedRetryCooldown); the round-robin
 * loop only slept retryDelayMs, so every retry was refused locally at credential
 * selection and the combo moved to the next target after ONE upstream attempt.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-rr-retry-own-cooldown");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { BaseExecutor, buildRequest, combosDb, handleChat, resetStorage, seedConnection } = harness;
const { settingsDb } = harness;

const MODEL = "gpt-oss-120b";
const calls: string[] = [];

function headersTimeout() {
  const cause = Object.assign(new Error("Headers Timeout Error"), {
    code: "UND_ERR_HEADERS_TIMEOUT",
    name: "HeadersTimeoutError",
  });
  return Object.assign(new TypeError("fetch failed"), { cause });
}

const served = () =>
  Response.json({
    id: "ok",
    object: "chat.completion",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });

async function runCombo(
  strategy: string,
  fireworksPlan: Array<"timeout" | "ok">,
  extraConfig: Record<string, unknown> = {}
) {
  const a = (await seedConnection("fireworks")) as { id: string };
  const b = (await seedConnection("cerebras")) as { id: string };
  await combosDb.createCombo({
    name: "rr-combo",
    strategy,
    models: [
      { model: `fireworks/${MODEL}`, connectionId: a.id },
      { model: `cerebras/${MODEL}`, connectionId: b.id },
    ],
    config: {
      maxRetries: 4,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      maxSetRetries: 0,
      ...extraConfig,
    },
  });
  calls.length = 0;
  let fireworksCalls = 0;
  globalThis.fetch = (async (url: unknown) => {
    const u = String(url);
    if (u.includes("fireworks")) {
      calls.push("fireworks");
      const step = fireworksPlan[Math.min(fireworksCalls++, fireworksPlan.length - 1)];
      if (step === "timeout") throw headersTimeout();
      return served();
    }
    if (u.includes("cerebras")) {
      calls.push("cerebras");
      return served();
    }
    return Response.json({ data: [] });
  }) as typeof fetch;

  const response = await handleChat(
    buildRequest({
      body: {
        model: "rr-combo",
        messages: [{ role: "user", content: `hi ${crypto.randomUUID()}` }],
        max_tokens: 8,
        stream: false,
      } as Record<string, unknown>,
    })
  );
  await response.text();
  return response.status;
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({
    requestRetry: 3,
    modelLockout: { enabled: false },
    // Keep the per-failure connection cooldown short so the waits stay fast.
    resilienceSettings: {
      connectionCooldown: { apikey: { baseCooldownMs: 50, maxBackoffSteps: 0 } },
    },
  });
});

test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await harness.cleanup();
});

for (const strategy of ["round-robin", "priority"]) {
  test(`${strategy}: header timeouts use all maxRetries on the same target before failing over`, async () => {
    const status = await runCombo(strategy, ["timeout"]);
    assert.equal(status, 200);
    assert.deepEqual(calls, [
      "fireworks",
      "fireworks",
      "fireworks",
      "fireworks",
      "fireworks",
      "cerebras",
    ]);
  });

  test(`${strategy}: a same-target retry that recovers never touches the next target`, async () => {
    const status = await runCombo(strategy, ["timeout", "timeout", "ok"]);
    assert.equal(status, 200);
    assert.deepEqual(calls, ["fireworks", "fireworks", "fireworks"]);
  });
}

async function setConnectionCooldownMs(baseCooldownMs: number, comboCooldownWait = true) {
  await settingsDb.updateSettings({
    requestRetry: 3,
    modelLockout: { enabled: false },
    resilienceSettings: {
      connectionCooldown: { apikey: { baseCooldownMs, maxBackoffSteps: 0 } },
      comboCooldownWait: { enabled: comboCooldownWait },
    },
  });
}

test("round-robin: a cooldown that ends within retryDelayMs still gets the retry, even with the cooldown wait off", async () => {
  await setConnectionCooldownMs(50, false);
  const status = await runCombo("round-robin", ["timeout", "ok"], {
    retryDelayMs: 300,
    comboCooldownWaitEnabled: false,
  });
  assert.equal(status, 200);
  assert.deepEqual(calls, ["fireworks", "fireworks"]);
});

test("round-robin: with the combo wait off, a cooldown longer than retryDelayMs fails over without waiting", async () => {
  await setConnectionCooldownMs(5_000);
  const started = Date.now();
  const status = await runCombo("round-robin", ["timeout"], { comboCooldownWaitEnabled: false });
  assert.equal(status, 200);
  assert.deepEqual(calls, ["fireworks", "cerebras"]);
  assert.ok(Date.now() - started < 4_000, "the 5s cooldown must not be waited out");
});

test("round-robin: comboTimeoutMs ends an in-flight cooldown wait and authorizes no further attempt", async () => {
  await setConnectionCooldownMs(5_000);
  const started = Date.now();
  const status = await runCombo("round-robin", ["timeout"], { comboTimeoutMs: 1_500 });
  assert.equal(status, 504);
  assert.deepEqual(calls, ["fireworks"], "no attempt after the safety deadline");
  assert.ok(Date.now() - started < 4_500, "the wait must end at the deadline, not the cooldown");
});

test("round-robin: comboTimeoutMs firing during retryDelayMs dispatches no further attempt", async () => {
  await setConnectionCooldownMs(50);
  const started = Date.now();
  const status = await runCombo("round-robin", ["timeout"], {
    retryDelayMs: 5_000,
    comboTimeoutMs: 1_500,
  });
  assert.equal(status, 504);
  assert.deepEqual(calls, ["fireworks"], "no attempt after the safety deadline");
  assert.ok(Date.now() - started < 4_500, "the delay must end at the deadline");
});

test("round-robin: with empty-stream recovery on, the retry delay also ends at comboTimeoutMs", async () => {
  const previous = process.env.EMPTY_STREAM_SIBLING_RECOVERY_ENABLED;
  process.env.EMPTY_STREAM_SIBLING_RECOVERY_ENABLED = "true";
  try {
    await setConnectionCooldownMs(50);
    const started = Date.now();
    const status = await runCombo("round-robin", ["timeout"], {
      retryDelayMs: 6_000,
      comboTimeoutMs: 1_500,
    });
    assert.equal(status, 504);
    assert.deepEqual(calls, ["fireworks"], "no attempt after the safety deadline");
    assert.ok(Date.now() - started < 4_500, "the delay must end at the deadline");
  } finally {
    if (previous === undefined) delete process.env.EMPTY_STREAM_SIBLING_RECOVERY_ENABLED;
    else process.env.EMPTY_STREAM_SIBLING_RECOVERY_ENABLED = previous;
  }
});
