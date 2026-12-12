import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-thinking-budget-cap-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { fitThinkingToMaxTokens } =
  await import("../../open-sse/translator/request/openai-to-claude/thinkingBudget.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// anthropic accepts at most 65536 output tokens; chatCore clamps max_tokens to that after translation.
const PROVIDER_CAP = 65536;
const HIGH_BUDGET = { type: "enabled", budget_tokens: 131072 };

test("fitThinkingToMaxTokens keeps the budget under the provider's max_tokens cap", () => {
  const fitted = fitThinkingToMaxTokens("claude-opus-4-1", 1000, HIGH_BUDGET, "anthropic");
  const budget = Number(fitted.thinking?.budget_tokens);
  assert.ok(budget <= PROVIDER_CAP - 1024, `budget_tokens=${budget}`);
  assert.ok(budget >= 1024);
});

test("fitThinkingToMaxTokens is unchanged for a provider with no max_tokens cap", () => {
  const fitted = fitThinkingToMaxTokens("claude-opus-4-1", 1000, HIGH_BUDGET, "claude");
  assert.equal(fitted.thinking?.budget_tokens, 131072);
  assert.equal(fitted.maxTokens, 132096);
});

test("fitThinkingToMaxTokens leaves a budget that already fits the provider cap alone", () => {
  const fitted = fitThinkingToMaxTokens(
    "claude-opus-4-1",
    1000,
    { type: "enabled", budget_tokens: 8000 },
    "anthropic"
  );
  assert.equal(fitted.thinking?.budget_tokens, 8000);
});

test("anthropic/claude-opus-4-1 with reasoning_effort=high sends budget_tokens < max_tokens", async () => {
  let sent: { max_tokens?: number; thinking?: { budget_tokens?: number } } | null = null;
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    sent = JSON.parse(String(init.body));
    return Response.json({
      id: "m1",
      type: "message",
      role: "assistant",
      model: "c",
      content: [{ type: "text", text: "ok" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  }) as typeof fetch;
  const body = {
    model: "anthropic/claude-opus-4-1",
    stream: false,
    reasoning_effort: "high",
    max_tokens: 1000,
    messages: [{ role: "user", content: "hi" }],
  };
  await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "anthropic", model: "claude-opus-4-1", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never);
  assert.ok(sent, "the request reached the provider");
  const { max_tokens: maxTokens, thinking } = sent as NonNullable<typeof sent>;
  assert.ok(
    !thinking?.budget_tokens || thinking.budget_tokens < Number(maxTokens),
    `budget_tokens=${thinking?.budget_tokens} max_tokens=${maxTokens}`
  );
});
