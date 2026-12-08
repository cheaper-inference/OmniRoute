/**
 * Production-path companion to combo-last-target-lockout-retry.test.ts.
 *
 * On the real dispatch path the first transient 429 already locks the model inside
 * markAccountUnavailable (persistUnavailableState: false → lockModel) before the
 * combo loop sees the response. The last target's same-model retry must still reach
 * the upstream instead of being refused at credential selection by that lock.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-last-target-lockout-pipeline");
const { clearAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");
const { BaseExecutor, buildRequest, combosDb, handleChat, resetStorage, seedConnection } = harness;
const { settingsDb } = harness;

const MODEL = "gpt-oss-120b";
let calls = 0;

const served = () =>
  Response.json({
    id: "chatcmpl-ok",
    object: "chat.completion",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });
const rateLimited = () =>
  Response.json(
    { error: { message: "Rate limit exceeded", type: "rate_limit_error" } },
    { status: 429 }
  );

function stubUpstream(plan: Array<() => Response>) {
  calls = 0;
  globalThis.fetch = (async (url: unknown) => {
    if (!String(url).includes("fireworks")) return Response.json({ data: [] });
    const reply = plan[Math.min(calls, plan.length - 1)];
    calls++;
    return reply();
  }) as typeof fetch;
}

function comboRequest() {
  return buildRequest({
    body: {
      model: "lone-combo",
      messages: [{ role: "user", content: `Reply with OK only. ${crypto.randomUUID()}` }],
      max_tokens: 16,
      stream: false,
    } as Record<string, unknown>,
  });
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({
    requestRetry: 0,
    modelLockout: { enabled: true, baseCooldownMs: 60_000, maxCooldownMs: 60_000 },
  });
  await combosDb.createCombo({
    name: "lone-combo",
    strategy: "priority",
    models: [`fireworks/${MODEL}`],
    config: { maxRetries: 1, maxSetRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("a one-target combo recovers from a transient 429 through the real dispatch path", async () => {
  const conn = (await seedConnection("fireworks")) as { id: string };
  stubUpstream([rateLimited, served]);
  const started = Date.now();
  const response = await handleChat(comboRequest());
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.equal(calls, 2, "the same-model retry must reach the upstream");
  assert.ok(Date.now() - started < 15_000, "no wait for the lockout to expire");
  assert.equal(isModelLocked("fireworks", conn.id, MODEL), false, "success clears the lock");
});

test("a one-target combo that keeps failing still answers with the upstream 429", async () => {
  // Isolate this change from the combo cooldown wait (comboCooldownWait, on by
  // default): with it, a persistently failing target is re-dispatched after its
  // short lock expires, bounded by that feature's own attempt/time budget.
  await settingsDb.updateSettings({
    resilienceSettings: { comboCooldownWait: { enabled: false } },
  });
  await seedConnection("fireworks");
  stubUpstream([rateLimited]);
  const response = await handleChat(comboRequest());
  await response.text();
  assert.equal(response.status, 429);
  assert.equal(calls, 2, "one retry, then the combo gives up");
});

test("a last target whose 429 declares a 160-hour reset is called exactly once", async () => {
  await settingsDb.updateSettings({
    resilienceSettings: { comboCooldownWait: { enabled: false } },
  });
  const conn = (await seedConnection("fireworks")) as { id: string };
  const longReset = () =>
    Response.json(
      { error: { message: "Rate limit exceeded", type: "rate_limit_error" } },
      { status: 429, headers: { "retry-after": String(160 * 3600) } }
    );
  stubUpstream([longReset, served]);
  const response = await handleChat(comboRequest());
  await response.text();
  assert.equal(response.status, 429);
  assert.equal(calls, 1, "a long declared reset must not be retried upstream");
  assert.equal(isModelLocked("fireworks", conn.id, MODEL), true, "the long lock stays");
});
