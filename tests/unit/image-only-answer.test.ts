// A streamed Gemini answer that holds only an image is an answer, not an empty turn.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("image-only-answer");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { hasUsefulStreamContent } = await import("../../open-sse/utils/streamReadiness.ts");
const { isKnownNonClaudeStreamPayload } = await import("../../open-sse/utils/streamHelpers.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
let calls: string[] = [];
const fakeFetch = (async (input: string | URL | Request) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!url.includes("GenerateContent")) return Response.json({});
  calls.push(url.split("/models/")[1]?.split(":")[0] ?? url);
  return new Response(`data: ${JSON.stringify(frame)}\n\n`, {
    status: 200,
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

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(() => keepFakeFetch(harness.cleanup));

const PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhWpV3QAAAABJ";
const upstreamFrame = {
  candidates: [
    {
      content: { role: "model", parts: [{ inlineData: { mimeType: "image/png", data: PNG } }] },
      finishReason: "STOP",
    },
  ],
  usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 1290, totalTokenCount: 1295 },
};
let frame: unknown = upstreamFrame;
const imageChunk = (url: string) => ({
  choices: [{ index: 0, delta: { images: [{ type: "image_url", image_url: { url } }] } }],
});

async function ask(model: string) {
  await harness.seedConnection("gemini", { apiKey: "sk-test-0000" });
  await harness.combosDb.createCombo({
    name: "pictures",
    strategy: "priority",
    config: { maxRetries: 0 },
    models: ["gemini/gemini-2.5-flash-image", "gemini/gemini-2.5-flash"],
  });
  calls = [];
  const response = await route.POST(
    harness.buildRequest({
      body: { model, stream: true, messages: [{ role: "user", content: "draw a red dot" }] },
    })
  );
  const text = await response.text();
  return { status: response.status, hasImage: text.includes(PNG.slice(0, 40)), calls, text };
}

test("an image-only streamed answer through a combo reaches the client", async () => {
  const answer = await ask("pictures");
  assert.equal(answer.status, 200, answer.text.slice(0, 300));
  assert.equal(answer.hasImage, true, answer.text.slice(0, 600));
  assert.deepEqual(answer.calls, ["gemini-2.5-flash-image"]);
});

test("an image-only streamed answer of one model has no error after the image", async () => {
  const answer = await ask("gemini/gemini-2.5-flash-image");
  assert.equal(answer.hasImage, true, answer.text.slice(0, 600));
  assert.equal(answer.text.includes('"error"'), false, answer.text.slice(-400));
  assert.equal(answer.text.split("data: [DONE]").length - 1, 1);
});

const sse = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;

test("an image chunk is content, an empty image is not", () => {
  const full = imageChunk(`data:image/png;base64,${PNG}`);
  const empty = imageChunk("");
  assert.equal(isKnownNonClaudeStreamPayload(full), true);
  assert.equal(isKnownNonClaudeStreamPayload(empty), false);
  assert.equal(hasUsefulStreamContent(sse(full)), true);
  assert.equal(hasUsefulStreamContent(sse(empty)), false);

  const inline = (data: string) => ({
    candidates: [{ content: { parts: [{ inlineData: { mimeType: "image/png", data } }] } }],
  });
  assert.equal(isKnownNonClaudeStreamPayload(inline(PNG)), true);
  assert.equal(isKnownNonClaudeStreamPayload(inline("")), false);
  assert.equal(hasUsefulStreamContent(sse(inline(PNG))), true);
  assert.equal(hasUsefulStreamContent(sse(inline(""))), false);
});

test("a generated image item and a refusal are content", () => {
  const item = (result: string) => ({
    type: "response.output_item.done",
    item: { type: "image_generation_call", result },
  });
  assert.equal(hasUsefulStreamContent(sse(item(PNG))), true);
  assert.equal(hasUsefulStreamContent(sse(item(""))), false);
  const refusal = (text: string) => ({ choices: [{ index: 0, delta: { refusal: text } }] });
  assert.equal(hasUsefulStreamContent(sse(refusal("I cannot do that."))), true);
  assert.equal(hasUsefulStreamContent(sse(refusal(""))), false);
});
