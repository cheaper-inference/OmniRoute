import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initTranslators } from "../../open-sse/translator/index.ts";
import { geminiToOpenAIResponse } from "../../open-sse/translator/response/gemini-to-openai.ts";
import {
  createSSEStream,
  createSSETransformStreamWithLogger,
} from "../../open-sse/utils/stream.ts";
import { createStreamController, pipeWithDisconnect } from "../../open-sse/utils/streamHandler.ts";

initTranslators();

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const sseFrame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;

// Gemini wire chunk that carries text but no finishReason: the upstream was cut here.
const cutChunk = {
  candidates: [{ content: { role: "model", parts: [{ text: "Hello" }] }, index: 0 }],
  modelVersion: "gemini-2.5-flash",
};

async function clientSees(frames: string[], clientFormat: string): Promise<string> {
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        for (const frame of frames) controller.enqueue(encoder.encode(frame));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.GEMINI,
    sourceFormat: clientFormat,
    clientResponseFormat: clientFormat,
    provider: "gemini",
    model: "gemini-2.5-flash",
    connectionId: "conn-gemini-flush",
    body: { model: "gemini-2.5-flash", messages: [{ role: "user", content: "hi" }], stream: true },
  });
  const controller = createStreamController({
    provider: "gemini",
    model: "gemini-2.5-flash",
    clientResponseFormat: clientFormat,
  });
  return new Response(pipeWithDisconnect(upstream, transform, controller)).text();
}

test("gemini -> openai chat: a stream cut before finishReason ends in an error, not a clean stop", async () => {
  const text = await clientSees([sseFrame(cutChunk)], FORMATS.OPENAI);
  assert.match(text, /"error"/, `no error frame:\n${text}`);
  assert.doesNotMatch(text, /"finish_reason":"(stop|length)"/, `looks complete:\n${text}`);
});

test("gemini -> openai chat: a stream with finishReason STOP still ends with stop and [DONE]", async () => {
  const done = {
    candidates: [
      { content: { role: "model", parts: [{ text: "Hello" }] }, index: 0, finishReason: "STOP" },
    ],
    modelVersion: "gemini-2.5-flash",
  };
  const text = await clientSees([sseFrame(done)], FORMATS.OPENAI);
  assert.match(text, /"finish_reason":"stop"/);
  assert.match(text, /\[DONE\]/);
  assert.doesNotMatch(text, /"error"/);
});

// A thinking-only turn: Gemini reports thoughtsTokenCount but no candidatesTokenCount.
// Gemini total = prompt + candidates + thoughts, so completion tokens are the 14 thought tokens.
async function usageFor(clientFormat: string): Promise<string> {
  const chunk = {
    responseId: "resp-thoughts",
    modelVersion: "gemini-2.5-pro",
    candidates: [
      {
        content: { parts: [{ text: "thinking only", thought: true }], role: "model" },
        index: 0,
        finishReason: "MAX_TOKENS",
      },
    ],
    usageMetadata: { promptTokenCount: 1000, thoughtsTokenCount: 14, totalTokenCount: 1014 },
  };
  const stream = createSSETransformStreamWithLogger(
    FORMATS.GEMINI,
    clientFormat,
    "gemini",
    null,
    null,
    "gemini-2.5-pro",
    "conn-gemini-thoughts",
    { model: "gemini-2.5-pro", messages: [{ role: "user", content: "hi" }] }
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
  await writer.write(encoder.encode(sseFrame(chunk)));
  await writer.close();
  await reading;
  return out;
}

const lastNumber = (text: string, key: string) =>
  [...text.matchAll(new RegExp(`"${key}":(\\d+)`, "g"))].map((m) => Number(m[1])).at(-1);

test("gemini -> openai chat: thoughts-only completion_tokens equals thoughtsTokenCount", async () => {
  const out = await usageFor(FORMATS.OPENAI);
  assert.equal(lastNumber(out, "completion_tokens"), 14, out);
});

test("gemini -> openai responses: thoughts-only output_tokens equals thoughtsTokenCount", async () => {
  const out = await usageFor(FORMATS.OPENAI_RESPONSES);
  assert.equal(lastNumber(out, "output_tokens"), 14, out);
});

type TranslatorState = {
  toolCalls: Map<number, unknown>;
  upstreamError?: { code?: string; status?: number };
  usage?: { completion_tokens: number; completion_tokens_details?: { reasoning_tokens: number } };
};

// Translator level: the flush call (chunk === null) is where a missing terminal is detected.
test("gemini flush: text without finishReason sets a stream_early_eof upstream error", () => {
  const state: TranslatorState = { toolCalls: new Map() };
  geminiToOpenAIResponse(cutChunk, state);
  geminiToOpenAIResponse(null, state);
  assert.equal(state.upstreamError?.code, "stream_early_eof");
  assert.equal(state.upstreamError?.status, 502);
});

test("gemini flush: a finished stream and a blocked prompt are not errors", () => {
  const finished: TranslatorState = { toolCalls: new Map() };
  geminiToOpenAIResponse(
    { candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }] },
    finished
  );
  geminiToOpenAIResponse(null, finished);
  assert.equal(finished.upstreamError, undefined);

  const blocked: TranslatorState = { toolCalls: new Map() };
  geminiToOpenAIResponse({ promptFeedback: { blockReason: "SAFETY" } }, blocked);
  geminiToOpenAIResponse(null, blocked);
  assert.equal(blocked.upstreamError, undefined);
});

test("gemini usage: a later snapshot without candidatesTokenCount keeps candidates and thoughts once", () => {
  const state: TranslatorState = { toolCalls: new Map() };
  const snapshot = (usageMetadata: Record<string, number>) =>
    geminiToOpenAIResponse(
      { responseId: "r", candidates: [{ content: { parts: [{ text: "a" }] } }], usageMetadata },
      state
    );
  snapshot({
    promptTokenCount: 1000,
    candidatesTokenCount: 10,
    thoughtsTokenCount: 5,
    totalTokenCount: 1015,
  });
  assert.equal(state.usage?.completion_tokens, 15);
  snapshot({ promptTokenCount: 1000, thoughtsTokenCount: 5, totalTokenCount: 1015 });
  assert.equal(state.usage?.completion_tokens, 15);
  assert.equal(state.usage?.completion_tokens_details?.reasoning_tokens, 5);
});

// --- #22143 review: usage kept across snapshots, a usage-only snapshot, [DONE] and the eof code ---

test("a later snapshot that omits thoughtsTokenCount keeps the thought tokens", () => {
  const state: TranslatorState = { toolCalls: new Map() };
  geminiToOpenAIResponse(
    {
      responseId: "r1",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { role: "model", parts: [{ text: "a" }] }, index: 0 }],
      usageMetadata: {
        promptTokenCount: 1000,
        candidatesTokenCount: 5,
        thoughtsTokenCount: 14,
        totalTokenCount: 1019,
      },
    },
    state
  );
  geminiToOpenAIResponse(
    {
      responseId: "r1",
      modelVersion: "gemini-2.5-pro",
      candidates: [
        { content: { role: "model", parts: [{ text: "b" }] }, index: 0, finishReason: "STOP" },
      ],
      usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 10, totalTokenCount: 1024 },
    },
    state
  );
  const usage = state.usage as {
    completion_tokens: number;
    completion_tokens_details?: { reasoning_tokens: number };
  };
  assert.equal(usage.completion_tokens, 24);
  assert.equal(usage.completion_tokens_details?.reasoning_tokens, 14);
});

test("a usage snapshot with no candidate is recorded, not dropped", () => {
  const state: TranslatorState = { toolCalls: new Map() };
  geminiToOpenAIResponse(cutChunk, state);
  const out = geminiToOpenAIResponse(
    {
      modelVersion: "gemini-2.5-flash",
      usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 7, totalTokenCount: 1007 },
    },
    state
  );
  assert.equal(out, null);
  const usage = state.usage as { prompt_tokens: number; completion_tokens: number } | undefined;
  assert.equal(usage?.prompt_tokens, 1000);
  assert.equal(usage?.completion_tokens, 7);
});

async function failuresFor(frames: string[], clientFormat: string) {
  const failures: Array<{ code?: string }> = [];
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.GEMINI,
    sourceFormat: clientFormat,
    provider: "gemini",
    model: "gemini-2.5-flash",
    body: { model: "gemini-2.5-flash", messages: [{ role: "user", content: "hi" }], stream: true },
    onFailure: (failure: { code?: string }) => failures.push(failure),
  });
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) controller.enqueue(encoder.encode(frame));
      controller.close();
    },
  });
  const text = await new Response(source.pipeThrough(stream)).text();
  return { text, failures };
}

for (const clientFormat of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES]) {
  test(`gemini -> ${clientFormat}: a cut stream is reported as a stream_early_eof failure`, async () => {
    const { failures } = await failuresFor([sseFrame(cutChunk)], clientFormat);
    assert.equal(failures.length, 1);
    assert.equal(failures[0].code, "stream_early_eof");
  });

  test(`gemini -> ${clientFormat}: an upstream [DONE] after the last chunk is a finish, not a cut`, async () => {
    const { text, failures } = await failuresFor(
      [sseFrame(cutChunk), "data: [DONE]\n\n"],
      clientFormat
    );
    assert.equal(failures.length, 0, JSON.stringify(failures));
    assert.doesNotMatch(text, /without a terminal marker/);
  });
}
