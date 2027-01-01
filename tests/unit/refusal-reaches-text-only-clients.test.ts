/**
 * Gemini, Antigravity, Ollama and legacy Completions have no refusal field. Their stream converters
 * read only `delta.content`, so a refused stream reached those clients as an empty answer that ended
 * normally. They now get the refusal as text, as Claude clients already do.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { transformToOllama } from "../../open-sse/utils/ollamaTransform.ts";
import { synthesizeOpenAiSseFromJson } from "../../open-sse/utils/jsonToSse.ts";
import { transformOpenAISSEToGeminiSSE } from "../../open-sse/translator/response/openai-to-gemini-sse.ts";
import { openaiToAntigravityResponse } from "../../open-sse/translator/response/openai-to-antigravity.ts";
import { asTextCompletionResponse } from "../../src/app/api/v1/completions/textCompletionTransform.ts";

const REFUSAL = "I can't help with that request.";

const replay = (message: Record<string, unknown>) =>
  synthesizeOpenAiSseFromJson(
    JSON.stringify({
      id: "chatcmpl-refusal",
      object: "chat.completion",
      created: 1,
      model: "m",
      choices: [{ index: 0, message: { role: "assistant", ...message }, finish_reason: "stop" }],
    })
  );
const stream = (sse: string) =>
  new Response(sse, { headers: { "content-type": "text/event-stream" } });
const jsonLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.replace(/^data:/, "").trim())
    .filter((line) => line && line !== "[DONE]")
    .map((line) => JSON.parse(line));

type GeminiChunk = { candidates: { content: { parts: { text?: string }[] } }[] };
const geminiText = (chunks: GeminiChunk[]) =>
  chunks.flatMap((c) => c.candidates[0].content.parts.map((part) => part.text ?? "")).join("");

const clients: Record<string, (sse: string) => Promise<string>> = {
  Gemini: async (sse) =>
    geminiText(jsonLines(await transformOpenAISSEToGeminiSSE(stream(sse), "m").text())),
  Antigravity: async (sse) => {
    const state = {};
    const chunks = jsonLines(sse).map((chunk) => openaiToAntigravityResponse(chunk, state));
    return geminiText(chunks.flatMap((out) => (out ? [out.response as GeminiChunk] : [])));
  },
  Ollama: async (sse) =>
    jsonLines(await (await transformToOllama(stream(sse), "m")).text())
      .map((line) => line.message.content)
      .join(""),
  "legacy Completions": async (sse) =>
    jsonLines(await (await asTextCompletionResponse(stream(sse))).text())
      .map((chunk) => chunk.choices[0].text)
      .join(""),
};

for (const [name, read] of Object.entries(clients)) {
  test(`a ${name} client receives a refused stream as text`, async () => {
    assert.equal(await read(replay({ content: null, refusal: REFUSAL })), REFUSAL);
  });

  test(`a ${name} client receives the text and then the refusal`, async () => {
    assert.equal(
      await read(replay({ content: "Partial. ", refusal: REFUSAL })),
      `Partial. ${REFUSAL}`
    );
  });

  test(`a ${name} client receives an ordinary answer unchanged`, async () => {
    assert.equal(await read(replay({ content: "Hello", refusal: null })), "Hello");
  });
}

test("a legacy Completions client receives a refusal in a JSON reply as text", async () => {
  const message = { role: "assistant", content: null, refusal: REFUSAL };
  const reply = Response.json({
    object: "chat.completion",
    model: "m",
    choices: [{ index: 0, message, finish_reason: "stop" }],
  });
  const body = await (await asTextCompletionResponse(reply)).json();
  assert.equal(body.choices[0].text, REFUSAL);
});
