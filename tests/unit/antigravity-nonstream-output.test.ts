import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

/**
 * `/v1/antigravity` without streaming answers `{ response: { candidates: [...] } }`. The check
 * that refuses empty replies knew only the Chat, Responses and Messages shapes, so every
 * non-streaming reply became a 502.
 */
const h = await createChatPipelineHarness("antigravity-nonstream-output");
const route = await import("../../src/app/api/v1/antigravity/route.ts");
const { detectMalformedNonStream } = await import("../../open-sse/utils/diagnostics.ts");

await h.resetStorage();
await h.seedConnection("openai");
await h.seedConnection("gemini");

const originalFetch = globalThis.fetch;
test.after(async () => {
  globalThis.fetch = originalFetch;
  await h.cleanup();
});

type Part = { text?: string; functionCall?: { name: string; args: Record<string, unknown> } };
type Reply = {
  error?: { code?: string };
  response?: { candidates: Array<{ content: { parts: Part[] }; finishReason: string }> };
};

let turn = 0;
async function ask(model: string, upstream: (url: string) => Response) {
  const sent: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    sent.push(String(input));
    return upstream(String(input));
  }) as typeof fetch;
  const response = await route.POST(
    new Request("http://localhost/v1/antigravity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        userAgent: "antigravity",
        stream: false,
        request: { contents: [{ role: "user", parts: [{ text: `turn ${++turn}` }] }] },
      }),
    })
  );
  const body = (await response.json()) as Reply;
  return { status: response.status, body, sent, candidate: body.response?.candidates[0] };
}

const chat = (message: Record<string, unknown>, finish_reason: string) => () =>
  Response.json({
    id: "chatcmpl_1",
    object: "chat.completion",
    model: "gpt-4o-mini",
    choices: [{ index: 0, message: { role: "assistant", ...message }, finish_reason }],
    usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
  });

const OPENAI = "openai/gpt-4o-mini";
const call = {
  id: "call_1",
  type: "function",
  function: { name: "get_weather", arguments: '{"city":"Oslo"}' },
};

test("text from a Chat upstream reaches the client", async () => {
  const reply = await ask(OPENAI, () => h.buildOpenAIResponse("Hello."));
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
  assert.deepEqual(reply.candidate?.content.parts, [{ text: "Hello." }]);
});

test("text from a Gemini upstream reaches the client", async () => {
  const reply = await ask("gemini/gemini-2.5-flash", () => h.buildGeminiResponse("Hello."));
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
  assert.equal(reply.candidate?.content.parts.map((part) => part.text).join(""), "Hello.");
});

test("a tool call without text reaches the client", async () => {
  const reply = await ask(OPENAI, chat({ content: null, tool_calls: [call] }, "tool_calls"));
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
  assert.deepEqual(reply.candidate?.content.parts, [
    { functionCall: { name: "get_weather", args: { city: "Oslo" } } },
  ]);
});

for (const [finish, expected] of [
  ["length", "MAX_TOKENS"],
  ["content_filter", "SAFETY"],
]) {
  test(`a reply without text that ended with ${finish} keeps its reason`, async () => {
    const reply = await ask(OPENAI, chat({ content: "" }, finish));
    assert.equal(reply.status, 200, JSON.stringify(reply.body));
    assert.equal(reply.candidate?.finishReason, expected);
  });
}

test("a combo answers from its first model", async () => {
  await h.combosDb.createCombo({
    name: "antigravity-nonstream",
    strategy: "priority",
    models: [OPENAI, "gemini/gemini-2.5-flash"],
  });
  const reply = await ask("antigravity-nonstream", () => h.buildOpenAIResponse("Hello."));
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
  assert.equal(reply.sent.length, 1);
});

test("a Chat reply that also carries an empty promptFeedback is read as Chat", () => {
  const message = { role: "assistant", content: "Hello." };
  const reply = { choices: [{ index: 0, message }], promptFeedback: {} };
  assert.equal(detectMalformedNonStream(reply), null);
});

test("an empty reply is still a 502", async () => {
  const reply = await ask(OPENAI, chat({ content: "" }, "stop"));
  assert.equal(reply.status, 502);
  assert.ok(reply.body.error?.code, JSON.stringify(reply.body));
});
