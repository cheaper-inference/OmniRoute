// Claude fast mode (`speed: "fast"`) is billed at twice the Standard price on Claude Opus 5.5:
// 8/40 USD per million tokens instead of 4/20.
// https://platform.claude.com/docs/en/about-claude/pricing
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-fast-mode-cost");
const { computeCostFromPricing } = await import("../../src/lib/usage/costCalculator.ts");
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

test("a /v1/messages fast mode request is stored with the priority tier", async () => {
  await harness.seedConnection("anthropic");
  let sentSpeed: unknown;
  globalThis.fetch = async (_url, init) => {
    sentSpeed = JSON.parse(String(init?.body)).speed;
    return Response.json({
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: "claude-opus-5-5",
      content: [{ type: "text", text: "ok" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 1000, output_tokens: 1000, speed: "fast" },
    });
  };

  const response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-beta": "fast-mode-2026-02-01", "anthropic-version": "2023-06-01" },
      body: {
        model: "anthropic/claude-opus-5-5",
        max_tokens: 100,
        speed: "fast",
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(sentSpeed, "fast");

  const read = () =>
    harness.core.getDbInstance().prepare("SELECT service_tier FROM usage_history").all();
  for (let i = 0; i < 100 && read().length === 0; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.deepEqual(
    read().map((row) => (row as { service_tier: string }).service_tier),
    ["priority"]
  );
});

test("fast mode doubles the cost of Claude Opus 5.5 only", () => {
  const cost = (provider: string, model: string, serviceTier: string) =>
    computeCostFromPricing(
      { input: 4, output: 20 },
      { input: 1000, output: 1000 },
      { provider, model, serviceTier }
    );
  for (const provider of ["anthropic", "claude", "cc"]) {
    assert.equal(cost(provider, "claude-opus-5-5", "priority"), 0.048, provider);
    assert.equal(cost(provider, "claude-opus-5-5", "standard"), 0.024, provider);
  }
  // No confirmed fast price for these.
  assert.equal(cost("anthropic", "claude-opus-4-8", "priority"), 0.024);
  assert.equal(cost("anthropic-compatible-relay", "claude-opus-5-5", "priority"), 0.024);
});

test("a streamed fast mode request is stored with the priority tier", async () => {
  harness.core.getDbInstance().prepare("DELETE FROM usage_history").run();
  const events = [
    [
      "message_start",
      {
        message: {
          id: "msg_2",
          type: "message",
          role: "assistant",
          content: [],
          model: "claude-opus-5-5",
          usage: { input_tokens: 1000, output_tokens: 1, speed: "fast" },
        },
      },
    ],
    ["content_block_start", { index: 0, content_block: { type: "text", text: "" } }],
    ["content_block_delta", { index: 0, delta: { type: "text_delta", text: "ok" } }],
    ["content_block_stop", { index: 0 }],
    ["message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 1000 } }],
    ["message_stop", {}],
  ] as const;
  const sse = events
    .map(([type, data]) => `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`)
    .join("");
  globalThis.fetch = async () =>
    new Response(sse, { headers: { "Content-Type": "text/event-stream" } });

  const response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-beta": "fast-mode-2026-02-01", "anthropic-version": "2023-06-01" },
      body: {
        model: "anthropic/claude-opus-5-5",
        max_tokens: 100,
        speed: "fast",
        stream: true,
        messages: [{ role: "user", content: "hello again" }],
      },
    })
  );
  assert.equal(response.status, 200);
  await response.text();

  const read = () =>
    harness.core.getDbInstance().prepare("SELECT service_tier FROM usage_history").all();
  for (let i = 0; i < 100 && read().length === 0; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.deepEqual(
    read().map((row) => (row as { service_tier: string }).service_tier),
    ["priority"]
  );
});
