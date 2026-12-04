import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initTranslators } from "../../open-sse/translator/index.ts";
import { createSSETransformStreamWithLogger } from "../../open-sse/utils/stream.ts";
import { openaiToAntigravityResponse } from "../../open-sse/translator/response/openai-to-antigravity.ts";

initTranslators();

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const chunk = (delta: object, finishReason: string | null = null) => ({
  id: "chatcmpl-1",
  object: "chat.completion.chunk",
  created: 1,
  model: "m",
  choices: [{ index: 0, delta, finish_reason: finishReason }],
});

// Real stream pipeline: an OpenAI-format upstream (reasoning under `key`) to a Gemini-format client.
async function geminiClientSees(key: string, clientFormat: string): Promise<string> {
  const stream = createSSETransformStreamWithLogger(
    FORMATS.OPENAI,
    clientFormat,
    "openrouter",
    null,
    null,
    "m",
    "conn-reasoning-alias",
    { model: "m", messages: [{ role: "user", content: "hi" }] }
  );
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  let out = "";
  const reading = (async () => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      out += decoder.decode(value);
    }
  })();
  for (const item of [
    chunk({ role: "assistant", [key]: "THINKING-TEXT" }),
    chunk({ content: "ans" }),
    chunk({}, "stop"),
  ]) {
    await writer.write(encoder.encode(`data: ${JSON.stringify(item)}\n\n`));
  }
  await writer.write(encoder.encode("data: [DONE]\n\n"));
  await writer.close();
  await reading;
  return out;
}

test("reasoning_content reaches a Gemini client as a thought part", async () => {
  assert.match(await geminiClientSees("reasoning_content", FORMATS.GEMINI), /THINKING-TEXT/);
});

test("the reasoning alias (OpenRouter, Groq) reaches a Gemini client like reasoning_content", async () => {
  assert.match(await geminiClientSees("reasoning", FORMATS.GEMINI), /THINKING-TEXT/);
});

test("the reasoning alias reaches an Antigravity client as a thought part", () => {
  const result = openaiToAntigravityResponse(chunk({ role: "assistant", reasoning: "hm" }), {}) as {
    response: { candidates: Array<{ content: { parts: Array<Record<string, unknown>> } }> };
  };
  assert.deepEqual(result.response.candidates[0].content.parts, [{ thought: true, text: "hm" }]);
});

test("reasoning_content wins when a chunk carries both fields", () => {
  const result = openaiToAntigravityResponse(
    chunk({ reasoning_content: "primary", reasoning: "alias" }),
    {}
  ) as { response: { candidates: Array<{ content: { parts: Array<Record<string, unknown>> } }> } };
  assert.deepEqual(result.response.candidates[0].content.parts, [
    { thought: true, text: "primary" },
  ]);
});
