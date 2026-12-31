/**
 * A direct request (no combo) whose account used up `rateLimitOverrides.rpd` is served by
 * the next account of the same provider instead of being answered with the local 429.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("rpd-account-switch");
const providersDb = await import("../../src/lib/db/providers.ts");
const { __resetRateLimitManagerForTests } =
  await import("../../open-sse/services/rateLimitManager.ts");
const { BaseExecutor, buildOpenAIResponse, buildRequest, handleChat, resetStorage } = harness;

let keysUsed: string[] = [];

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await __resetRateLimitManagerForTests();
  await resetStorage();
  // Measure routing, not waiting: no same-target cooldown restart.
  await harness.settingsDb.updateSettings({ requestRetry: 0 });
  keysUsed = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    keysUsed.push(new Headers(init?.headers).get("authorization") ?? "");
    return buildOpenAIResponse("served");
  }) as typeof fetch;
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await __resetRateLimitManagerForTests();
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

async function seedKey(name: string, priority: number, rpd?: number) {
  const connection = await harness.seedConnection("openai", {
    name,
    priority,
    apiKey: `sk-${name}`,
  });
  if (rpd) {
    await providersDb.updateProviderConnection(String(connection.id), {
      rateLimitOverrides: { rpd },
    });
  }
}

const ask = (content: string) =>
  handleChat(
    buildRequest({
      body: { model: "openai/gpt-4o-mini", stream: false, messages: [{ role: "user", content }] },
    })
  );

test("the next account serves the request once the first one used up its day", async () => {
  await seedKey("capped", 1, 1);
  await seedKey("free", 2);

  for (const prompt of ["first", "second", "third"]) {
    const response = await ask(prompt);
    assert.equal(response.status, 200, await response.text());
  }
  assert.deepEqual(keysUsed, ["Bearer sk-capped", "Bearer sk-free", "Bearer sk-free"]);
});

test("a single account over its daily cap is refused without calling the provider", async () => {
  await seedKey("only", 1, 1);

  const first = await ask("first");
  assert.equal(first.status, 200, await first.text());
  const second = await ask("second");
  assert.notEqual(second.status, 200, await second.text());
  assert.deepEqual(keysUsed, ["Bearer sk-only"]);
});
