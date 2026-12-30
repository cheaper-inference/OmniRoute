import test from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { getModelInfoCore } from "../../open-sse/services/model.ts";
import { filterChatSelectableModels } from "../../open-sse/services/modelEndpointPolicy.ts";
import { getTargetFormat } from "../../open-sse/services/provider.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initState, translateRequest, translateResponse } from "../../open-sse/translator/index.ts";
import { normalizeOpenAiLikeModelsResponse } from "../../src/app/api/providers/[id]/models/discovery/normalizers.ts";
import { popnowProvider } from "../../open-sse/config/providers/registry/popnow/index.ts";

// Source: https://popnow.ai/docs/chat (USD per 1M tokens, checked 2026-12-27).
const SONNET_INPUT = 1.7;
const SONNET_OUTPUT = 8.5;
const SONNET_CACHED = 0.17;

test.after(resetDbInstance);

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `expected ${expected}, got ${actual}`);
}

test("popnow registry entry exposes OpenAI-compatible config and seed models", () => {
  assert.equal(popnowProvider.id, "popnow");
  assert.equal(popnowProvider.baseUrl, "https://api.popnow.ai/v1/chat/completions");
  assert.equal(popnowProvider.authType, "apikey");
  assert.equal(popnowProvider.authHeader, "bearer");
  assert.equal(popnowProvider.passthroughModels, true);
  assert.equal(popnowProvider.models.length, 9);
  const model = popnowProvider.models.find((m) => m.id === "anthropic/claude-sonnet-5.5/chat");
  assert.ok(model, "anthropic/claude-sonnet-5.5/chat missing from registry seed");
  assert.equal(model.contextLength, 1000000);
  assert.equal(model.maxOutputTokens, 128000);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("anthropic/claude-sonnet-5.5/chat has a nonzero base estimate, including published cache-read rate", async () => {
  const result = await calculateCostDetailed("popnow", "anthropic/claude-sonnet-5.5/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, true);
  near(result.costUsd, 0.1 * SONNET_INPUT + 0.01 * SONNET_OUTPUT);

  const withCache = await calculateCostDetailed("popnow", "anthropic/claude-sonnet-5.5/chat", {
    input: 100000,
    cacheRead: 50000,
    output: 10000,
  });
  assert.equal(withCache.priced, true);
  near(withCache.costUsd, 0.05 * SONNET_INPUT + 0.05 * SONNET_CACHED + 0.01 * SONNET_OUTPUT);
});

test("GPT-6.1 Sol applies PopNow long-context rates only above 272K input tokens", async () => {
  const model = "openai/gpt-6.1-sol/chat";
  const atLimit = await calculateCostDetailed("popnow", model, {
    input: 272_000,
    cacheRead: 72_000,
    output: 10_000,
  });
  near(atLimit.costUsd, 0.2 * 2 + 0.072 * 0.1 + 0.01 * 10);

  const overLimit = await calculateCostDetailed("popnow", model, {
    input: 272_001,
    cacheRead: 72_001,
    output: 10_000,
  });
  near(overLimit.costUsd, 0.2 * 4 + 0.072001 * 0.2 + 0.01 * 15);

  const longPrompt = await calculateCostDetailed("popnow", model, {
    input: 300_000,
    output: 10_000,
  });
  near(longPrompt.costUsd, 1.35);
});

test("unknown popnow models stay unpriced", async () => {
  const result = await calculateCostDetailed("popnow", "popnow/nonexistent-model/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, false);
});

const CHAT_MODEL = "deepseek/v4.1-flash/chat";
const API_KEY = "unit-test-only";

test("PopNow translates a Messages request and streams the reply through the default executor", async (t) => {
  const model = await getModelInfoCore(`popnow/${CHAT_MODEL}`, null);
  assert.equal(model.provider, "popnow");
  assert.equal(model.model, CHAT_MODEL);
  const executor = await getExecutor("popnow");
  assert.ok(executor instanceof DefaultExecutor);
  const target = getTargetFormat("popnow");
  assert.equal(target, FORMATS.OPENAI);
  const body = translateRequest(
    FORMATS.CLAUDE,
    target,
    CHAT_MODEL,
    {
      model: CHAT_MODEL,
      messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
      max_tokens: 24,
    },
    true,
    null,
    "popnow"
  );
  const chunk = {
    id: "chatcmpl-test",
    object: "chat.completion.chunk",
    model: CHAT_MODEL,
    choices: [{ index: 0, delta: { role: "assistant", content: "Hi there" }, finish_reason: null }],
  };
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (..._args: Parameters<typeof fetch>) =>
      new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
        headers: { "content-type": "text/event-stream" },
      })
  );

  const { response } = await executor.execute({
    model: CHAT_MODEL,
    body,
    stream: true,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(response.status, 200);
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(String(url), "https://api.popnow.ai/v1/chat/completions");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  const sent = JSON.parse(String(init?.body));
  assert.equal(sent.model, CHAT_MODEL);
  assert.equal(sent.messages[0].content, "Hello");
  const first = JSON.parse((await response.text()).split("\n")[0].slice("data: ".length));
  const events = translateResponse(target, FORMATS.CLAUDE, first, initState(FORMATS.CLAUDE));
  const text = events.find((event) => event.type === "content_block_delta");
  assert.deepEqual(text?.delta, { type: "text_delta", text: "Hi there" });
});

test("PopNow preserves an upstream authentication error without retrying", async (t) => {
  const error = { error: { message: "Invalid API key", type: "authentication_error" } };
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const executor = await getExecutor("popnow");

  const { response } = await executor.execute({
    model: CHAT_MODEL,
    body: { model: CHAT_MODEL, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), error);
  assert.equal(upstream.mock.callCount(), 1);
});

test("PopNow discovery keeps only the ids that end in /chat as chat models", () => {
  const rows = normalizeOpenAiLikeModelsResponse(
    {
      data: [
        { id: CHAT_MODEL },
        { id: "bytedance/seedance-2.6/text-to-video" },
        { id: "alibaba/qwen-image-1.0-lora/edit" },
        { id: "alibaba/qwen-3-tts/text-to-speech" },
        { id: "openai/text-embedding-3-large/embedding" },
      ],
    },
    "popnow"
  );
  assert.equal(rows.length, 5);
  assert.deepEqual(
    filterChatSelectableModels("popnow", rows).map((row) => row.id),
    [CHAT_MODEL]
  );
  // The task is the last part, however long the id is; an id without one stays selectable.
  const kept = [{ id: "openai/gpt-6.1-sol/preview/chat" }, { id: "openai/gpt-6.1-sol" }];
  assert.deepEqual(filterChatSelectableModels("popnow", kept), kept);
  assert.deepEqual(filterChatSelectableModels("popnow", [{ id: "openai/gpt-image/v2/edit" }]), []);
  // Other providers keep their own rules.
  assert.equal(filterChatSelectableModels("openrouter", [{ id: "vendor/model/edit" }]).length, 1);
});
