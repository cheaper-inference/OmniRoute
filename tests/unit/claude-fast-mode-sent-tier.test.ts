// Claude fast mode is charged at the fast price only when the request was sent with
// `speed: "fast"`. The gateway can send it without that field: after a 429/529 it resends on
// standard speed, a connection can block the field, and a translated request drops it.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-fast-mode-sent-tier");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { computeCostFromPricing } = await import("../../src/lib/usage/costCalculator.ts");
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

type Sent = { speed?: unknown };

/** Sends one direct request and returns the `speed` of each upstream call and the stored tier. */
async function run(options: { path?: string; refuseFirst?: number; blockTierFields?: boolean }) {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await createProviderConnection({
    provider: "anthropic",
    authType: "apikey",
    name: "fast-mode",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: options.blockTierFields ? { blockClientTierFields: true } : {},
  });
  const sent: unknown[] = [];
  globalThis.fetch = async (_url, init) => {
    sent.push((JSON.parse(String(init?.body)) as Sent).speed);
    if (options.refuseFirst && sent.length === 1) {
      return Response.json(
        { type: "error", error: { type: "rate_limit_error", message: "fast mode rate limit" } },
        { status: options.refuseFirst }
      );
    }
    return Response.json({
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: "claude-opus-5-5",
      content: [{ type: "text", text: "ok" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 1000, output_tokens: 1000 },
    });
  };
  const path = options.path ?? "/v1/messages";
  const response = await harness.handleChat(
    harness.buildRequest({
      url: `http://localhost${path}`,
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: "anthropic/claude-opus-5-5",
        max_tokens: 100,
        speed: "fast",
        messages: [{ role: "user", content: `hello ${path} ${JSON.stringify(options)}` }],
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  const read = () =>
    harness.core
      .getDbInstance()
      .prepare("SELECT service_tier FROM usage_history WHERE success = 1")
      .all() as { service_tier: string }[];
  for (let i = 0; i < 100 && read().length === 0; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return { sent, tiers: read().map((row) => row.service_tier) };
}

test("a direct request sent on fast speed keeps the fast tier", async () => {
  assert.deepEqual(await run({}), { sent: ["fast"], tiers: ["priority"] });
});

test("a direct request resent on standard speed after a refusal is stored as standard", async () => {
  for (const refuseFirst of [429, 529]) {
    assert.deepEqual(await run({ refuseFirst }), {
      sent: ["fast", undefined],
      tiers: ["standard"],
    });
  }
});

test("a direct request whose speed the connection blocks is stored as standard", async () => {
  assert.deepEqual(await run({ blockTierFields: true }), {
    sent: [undefined],
    tiers: ["standard"],
  });
});

test("a translated direct request that does not carry speed is stored as standard", async () => {
  assert.deepEqual(await run({ path: "/v1/chat/completions" }), {
    sent: [undefined],
    tiers: ["standard"],
  });
});

test("every Claude model with a published fast price costs 2x", () => {
  const cost = (model: string, serviceTier: string) =>
    computeCostFromPricing(
      { input: 4, output: 20 },
      { input: 1000, output: 1000 },
      { provider: "anthropic", model, serviceTier }
    );
  for (const model of [
    "claude-fable-5-2",
    "claude-mythos-5-2",
    "claude-opus-5",
    "claude-opus-5-5",
    "claude-opus-5.5",
    "claude-opus-5-5-high",
    "claude-opus-5-20260801",
  ]) {
    assert.equal(cost(model, "priority"), 0.048, model);
    assert.equal(cost(model, "standard"), 0.024, model);
  }
  for (const model of [
    "claude-fable-5-1",
    "claude-fable-5",
    "claude-opus-4-8",
    "claude-opus-5-7",
  ]) {
    assert.equal(cost(model, "priority"), 0.024, model);
  }
});
