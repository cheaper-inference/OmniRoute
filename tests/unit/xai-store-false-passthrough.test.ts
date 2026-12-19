import assert from "node:assert/strict";
import test from "node:test";
import { stripStore } from "../../open-sse/handlers/chatCore/agentRouterProtocol.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("xai-store-false");

// xAI teams on zero data retention send store:false. The default store is true, so
// dropping the field silently turns retention on for them.
const XAI_PROVIDERS = ["xai", "xai-oauth", "xao"];

test("a client store:false is kept for xAI on Chat Completions and Responses", () => {
  for (const provider of XAI_PROVIDERS) {
    for (const targetFormat of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES]) {
      const body: Record<string, unknown> = { model: "grok-4.3", store: false };
      stripStore(body, provider, targetFormat);
      assert.equal(body.store, false, `${provider} ${targetFormat}`);
    }
  }
});

test("only store:false is kept for xAI: store:true and other values are still dropped", () => {
  for (const provider of XAI_PROVIDERS) {
    for (const store of [true, "false", 0, null]) {
      const body: Record<string, unknown> = { model: "grok-4.3", store };
      stripStore(body, provider, FORMATS.OPENAI);
      assert.equal("store" in body, false, `${provider} store=${String(store)}`);
    }
    const bare: Record<string, unknown> = { model: "grok-4.3" };
    stripStore(bare, provider, FORMATS.OPENAI);
    assert.equal("store" in bare, false, `${provider} adds no store`);
  }
});

test("providers other than xAI still lose a client store:false", () => {
  for (const provider of ["deepseek", "groq", "mistral", "openrouter", "agentrouter"]) {
    const body: Record<string, unknown> = { model: "m", store: false };
    stripStore(body, provider, FORMATS.OPENAI);
    assert.equal("store" in body, false, provider);
  }
});

test("a second call with one more turn keeps store:false on xAI (call N and N+1)", () => {
  const first: Record<string, unknown> = {
    model: "grok-4.3",
    store: false,
    messages: [{ role: "user", content: "hi" }],
  };
  const second: Record<string, unknown> = {
    ...first,
    messages: [...(first.messages as unknown[]), { role: "assistant", content: "hello" }],
  };
  stripStore(first, "xai", FORMATS.OPENAI);
  stripStore(second, "xai", FORMATS.OPENAI);
  assert.equal(first.store, false);
  assert.equal(second.store, false);
  const { messages: _a, ...restFirst } = first;
  const { messages: _b, ...restSecond } = second;
  assert.deepEqual(restSecond, restFirst);
});

// The same two calls through the real request path: the bytes xAI receives keep store:false.
test.after(() => harness.cleanup());

async function sendTwoTurns(t: test.TestContext, model: string) {
  await harness.resetStorage();
  await harness.seedConnection("xai", { apiKey: "fixture-xai-key" });
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      id: "resp_xai",
      object: "response",
      created_at: 1,
      status: "completed",
      model,
      output: [
        {
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: "ok" }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    })
  );
  const turns = [{ role: "user", content: "hi" }];
  for (const messages of [turns, [...turns, { role: "assistant", content: "hello" }]]) {
    const response = await harness.handleChat(
      harness.buildRequest({
        body: { model: `xai/${model}`, messages, store: false, stream: false },
      })
    );
    assert.equal(response.status, 200, await response.text());
  }
  return fetch.mock.calls.map((call) => {
    assert.equal(String(call.arguments[0]), "https://api.x.ai/v1/responses");
    const body = JSON.parse(String((call.arguments[1] as RequestInit).body));
    assert.ok(Array.isArray(body.input));
    assert.equal(body.messages, undefined);
    return body;
  });
}

test("xAI chat route: both upstream bodies carry store:false and the same other top-level fields", async (t) => {
  const [first, second] = await sendTwoTurns(t, "grok-4.3");
  assert.equal(first.store, false);
  assert.equal(second.store, false);
  const { input: _a, ...restFirst } = first;
  const { input: _b, ...restSecond } = second;
  assert.deepEqual(restSecond, restFirst);
});

test("a non-xAI provider still receives no store field through the same path", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("groq", { apiKey: "fixture-groq-key" });
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      id: "chatcmpl-groq",
      object: "chat.completion",
      created: 1,
      model: "llama-3.3-70b-versatile",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    })
  );
  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model: "groq/llama-3.3-70b-versatile",
        messages: [{ role: "user", content: "hi" }],
        store: false,
      },
    })
  );
  assert.equal(response.status, 200, await response.text());
  const body = JSON.parse(String((fetch.mock.calls[0].arguments[1] as RequestInit).body));
  assert.equal("store" in body, false);
});
