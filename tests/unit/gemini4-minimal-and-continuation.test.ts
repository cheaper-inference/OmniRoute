// Gemini 4 answers 400 to thinkingLevel "minimal", and ends an answer that stops at its output
// cap with finishReason CONTINUATION.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("gemini4-minimal-and-continuation");
const chat = await import("../../src/app/api/v1/chat/completions/route.ts");
const messages = await import("../../src/app/api/v1/messages/route.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

type Sent = { generationConfig?: { thinkingConfig?: { thinkingLevel?: string } } };
let sent: Sent[] = [];
let finishReason = "STOP";

// Background reads of the routes can run past a test: the fake fetch stays for the whole file.
const fakeFetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!/generateContent/i.test(url)) return Response.json({});
  sent.push(JSON.parse(String(init?.body)));
  const answer = {
    candidates: [{ content: { role: "model", parts: [{ text: "part one" }] }, finishReason }],
    usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 7, totalTokenCount: 12 },
  };
  if (!url.includes("streamGenerateContent")) return Response.json(answer);
  return new Response(`data: ${JSON.stringify(answer)}\n\n`, {
    headers: { "Content-Type": "text/event-stream" },
  });
}) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(async () => {
  await keepFakeFetch(harness.resetStorage);
  await harness.seedConnection("gemini", { apiKey: "sk-test-0000" });
  sent = [];
  finishReason = "STOP";
});
test.after(() => keepFakeFetch(harness.cleanup));

async function ask(route: typeof chat, path: string, body: Record<string, unknown>) {
  const response = await route.POST(
    harness.buildRequest({
      url: `http://localhost${path}`,
      body: { messages: [{ role: "user", content: "hi" }], ...body },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text.slice(0, 300));
  return text;
}

async function sentLevel(model: string) {
  await ask(chat, "/v1/chat/completions", {
    model: `gemini/${model}`,
    stream: true,
    thinkingLevel: "minimal",
  });
  return sent[0]?.generationConfig?.thinkingConfig?.thinkingLevel;
}

for (const model of ["gemini-4-argon", "gemini-4-carbon", "gemini-4-hydrogen", "gemini-4-neon"]) {
  test(`${model}: an explicit minimal thinkingLevel is sent as low`, async () => {
    assert.equal(await sentLevel(model), "low");
  });
}

test("gemini-helium keeps minimal, which it supports", async () => {
  assert.equal(await sentLevel("gemini-helium"), "minimal");
});

test("every spelling of minimal becomes low, other levels stay", () => {
  const level = (model: string, extra: Record<string, unknown>) =>
    (
      openaiToGeminiRequest(
        model,
        { messages: [{ role: "user", content: "hi" }], ...extra },
        true
      ) as Sent
    ).generationConfig?.thinkingConfig?.thinkingLevel;
  for (const extra of [
    { thinkingLevel: "minimal" },
    { thinking_level: "MINIMAL" },
    { generationConfig: { thinkingConfig: { thinkingLevel: "minimal" } } },
  ]) {
    assert.equal(level("vertex/gemini-4-argon", extra), "low", JSON.stringify(extra));
  }
  assert.equal(level("gemini-4-argon", { thinkingLevel: "high" }), "high");
  assert.equal(level("gemini-3.5-flash-lite", { thinkingLevel: "minimal" }), "minimal");
});

for (const stream of [true, false]) {
  const how = stream ? "streamed" : "non-streamed";

  test(`/v1/chat/completions, ${how}: CONTINUATION reads as length`, async () => {
    finishReason = "CONTINUATION";
    const text = await ask(chat, "/v1/chat/completions", {
      model: "gemini/gemini-4-argon",
      stream,
    });
    assert.match(text, /"finish_reason":"length"/);
    assert.doesNotMatch(text, /continuation/i);
  });

  test(`/v1/messages, ${how}: CONTINUATION reads as max_tokens`, async () => {
    finishReason = "CONTINUATION";
    const text = await ask(messages, "/v1/messages", {
      model: "gemini/gemini-4-argon",
      stream,
      max_tokens: 64,
    });
    assert.match(text, /"stop_reason":"max_tokens"/);
    assert.doesNotMatch(text, /continuation/i);
  });
}
