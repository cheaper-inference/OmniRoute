import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initTranslators } from "../../open-sse/translator/index.ts";
import { createSSETransformStreamWithLogger } from "../../open-sse/utils/stream.ts";
import { openaiToAntigravityResponse } from "../../open-sse/translator/response/openai-to-antigravity.ts";
import {
  convertOpenAIResponseToGemini,
  transformOpenAISSEToGeminiSSE,
} from "../../open-sse/translator/response/openai-to-gemini-sse.ts";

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

type Part = Record<string, unknown>;

function antigravityParts(delta: object): Part[] {
  const result = openaiToAntigravityResponse(chunk(delta), {}) as {
    response: { candidates: Array<{ content: { parts: Part[] } }> };
  } | null;
  return result?.response.candidates[0].content.parts ?? [];
}

// The native Gemini route (`:streamGenerateContent`): an OpenAI SSE upstream converted
// frame by frame by transformOpenAISSEToGeminiSSE.
async function nativeStreamParts(delta: object): Promise<Part[]> {
  const body = [chunk(delta), chunk({ content: "ans" }), chunk({}, "stop")]
    .map((item) => `data: ${JSON.stringify(item)}\n\n`)
    .join("");
  const upstream = new Response(body + "data: [DONE]\n\n", {
    headers: { "Content-Type": "text/event-stream" },
  });
  const text = await transformOpenAISSEToGeminiSSE(upstream, "m").text();
  const parts: Part[] = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const frame = JSON.parse(line.slice(5).trim()) as {
      candidates?: Array<{ content?: { parts?: Part[] } }>;
    };
    parts.push(...(frame.candidates?.[0]?.content?.parts ?? []));
  }
  return parts;
}

// The native Gemini route (`:generateContent`): one OpenAI JSON response.
async function nativeJsonParts(message: object): Promise<Part[]> {
  const upstream = Response.json({
    model: "m",
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: "ans", ...message },
        finish_reason: "stop",
      },
    ],
  });
  const body = (await (await convertOpenAIResponseToGemini(upstream, "m")).json()) as {
    candidates: Array<{ content: { parts: Part[] } }>;
  };
  return body.candidates[0].content.parts;
}

const thoughts = (parts: Part[]) => parts.filter((part) => part.thought === true);

test("native Gemini stream: the reasoning alias becomes a thought part", async () => {
  assert.deepEqual(thoughts(await nativeStreamParts({ reasoning: "alias-thinking" })), [
    { text: "alias-thinking", thought: true },
  ]);
});

test("native Gemini stream: reasoning_content wins over the alias", async () => {
  assert.deepEqual(
    thoughts(await nativeStreamParts({ reasoning_content: "primary", reasoning: "alias" })),
    [{ text: "primary", thought: true }]
  );
});

test("native Gemini stream: a non-string reasoning value is not emitted as a thought", async () => {
  assert.deepEqual(thoughts(await nativeStreamParts({ reasoning: { effort: "high" } })), []);
  assert.deepEqual(thoughts(await nativeStreamParts({ reasoning_content: 42 })), []);
});

test("native Gemini JSON: the reasoning alias becomes a thought part, reasoning_content first", async () => {
  assert.deepEqual(thoughts(await nativeJsonParts({ reasoning: "alias-thinking" })), [
    { text: "alias-thinking", thought: true },
  ]);
  assert.deepEqual(
    thoughts(await nativeJsonParts({ reasoning_content: "primary", reasoning: "alias" })),
    [{ text: "primary", thought: true }]
  );
  assert.deepEqual(thoughts(await nativeJsonParts({ reasoning: { effort: "high" } })), []);
});

test("Antigravity: a non-string reasoning value is not emitted as a thought", () => {
  assert.deepEqual(thoughts(antigravityParts({ reasoning: { effort: "high" } })), []);
  assert.deepEqual(thoughts(antigravityParts({ reasoning_content: 42, content: "x" })), []);
});

test("Antigravity: an empty reasoning_content falls back to the alias", () => {
  assert.deepEqual(thoughts(antigravityParts({ reasoning_content: "", reasoning: "alias" })), [
    { thought: true, text: "alias" },
  ]);
});
