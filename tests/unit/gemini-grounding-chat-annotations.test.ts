import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("gemini-grounding-annotations");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");
const { geminiToOpenAIResponse } =
  await import("../../open-sse/translator/response/gemini-to-openai.ts");
const { sanitizeOpenAIResponse, sanitizeStreamingChunk } =
  await import("../../open-sse/handlers/responseSanitizer.ts");
const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

// The fake upstream stays in place for the whole file, so no background read leaves the run.
let upstreamFrames: unknown[] = [];
const fakeFetch = (async (input: string | URL | Request) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!/GenerateContent|chat\/completions/.test(url)) return Response.json({});
  const sse = upstreamFrames.map((frame) => `data: ${JSON.stringify(frame)}\n\n`).join("");
  return new Response(sse, { headers: { "Content-Type": "text/event-stream" } });
}) as typeof fetch;
// The egress address probe does not use fetch.
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(() => keepFakeFetch(harness.cleanup));

/** The deltas a Chat client receives when it reads the streaming reply to its end. */
async function clientDeltas(provider: string, model: string, frames: unknown[]) {
  await harness.seedConnection(provider);
  upstreamFrames = frames;
  const response = await route.POST(
    harness.buildRequest({
      body: { model, stream: true, messages: [{ role: "user", content: "weather?" }] },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0]?.delta ?? {}) as Delta[];
}

const SOURCE = { title: "Weather Today", url: "https://weather.example/today" };
const ANNOTATION = { type: "url_citation", url_citation: SOURCE };
/** No passage is known here, so both positions reach the client as 0. */
const RECEIVED = {
  type: "url_citation",
  url_citation: { ...SOURCE, start_index: 0, end_index: 0 },
};

type Delta = { content?: string; citations?: unknown[]; annotations?: unknown[] };
type Chunk = { choices: Array<{ delta: Delta }> };

function groundedStream(): Chunk[] {
  const state = { toolCalls: new Map() };
  return geminiToOpenAIResponse(
    {
      responseId: "resp-grounding",
      modelVersion: "gemini-2.5-flash",
      candidates: [
        {
          content: { parts: [{ text: "Today is sunny." }] },
          groundingMetadata: {
            groundingChunks: [
              { web: { title: "Weather Today", uri: "https://weather.example/today" } },
              { retrievedContext: { uri: "https://not-web.example" } },
              { web: { title: "Forecast", uri: "https://forecast.example/week" } },
            ],
          },
        },
      ],
    },
    state
  ) as Chunk[];
}

test("a grounded Gemini answer reaches a Chat client as url_citation annotations", () => {
  const delta = groundedStream().find((chunk) => chunk.choices[0].delta.annotations)?.choices[0]
    .delta;
  assert.deepEqual(delta?.annotations, [
    {
      type: "url_citation",
      url_citation: { title: "Weather Today", url: "https://weather.example/today" },
    },
    {
      type: "url_citation",
      url_citation: { title: "Forecast", url: "https://forecast.example/week" },
    },
  ]);
});

test("the citations field stays next to the annotations", () => {
  const delta = groundedStream().find((chunk) => chunk.choices[0].delta.citations)?.choices[0]
    .delta;
  assert.deepEqual(delta?.citations, [
    { title: "Weather Today", url: "https://weather.example/today" },
    { title: "Forecast", url: "https://forecast.example/week" },
  ]);
});

test("the annotations survive the stream sanitizer", () => {
  const chunk = groundedStream().find((item) => item.choices[0].delta.annotations);
  const sanitized = sanitizeStreamingChunk(chunk) as Chunk;
  assert.equal(sanitized.choices[0].delta.annotations?.length, 2);
});

test("an answer without web sources carries no annotations", () => {
  const state = { toolCalls: new Map() };
  const chunks = geminiToOpenAIResponse(
    {
      responseId: "resp-plain",
      modelVersion: "gemini-2.5-flash",
      candidates: [
        {
          content: { parts: [{ text: "Hello." }] },
          groundingMetadata: {
            groundingChunks: [{ retrievedContext: { uri: "https://x.example" } }],
          },
        },
      ],
    },
    state
  ) as Chunk[];
  assert.equal(
    chunks.some((chunk) => chunk.choices[0].delta.annotations),
    false
  );
});

test("a Chat stream client of the route receives the sources of a grounded answer", async () => {
  const deltas = await clientDeltas("gemini", "gemini/gemini-2.5-flash", [
    {
      responseId: "resp-grounding-route",
      modelVersion: "gemini-2.5-flash",
      candidates: [
        {
          content: { parts: [{ text: "Today is sunny." }] },
          groundingMetadata: {
            groundingChunks: [{ web: { title: SOURCE.title, uri: SOURCE.url } }],
          },
          finishReason: "STOP",
        },
      ],
      usageMetadata: { promptTokenCount: 4, candidatesTokenCount: 4, totalTokenCount: 8 },
    },
  ]);
  assert.equal(deltas.map((delta) => delta.content ?? "").join(""), "Today is sunny.");
  assert.deepEqual(
    deltas.flatMap((delta) => delta.annotations ?? []),
    [RECEIVED]
  );
});

/** One chunk of a Chat upstream. A short id would be replaced, which rewrites the whole chunk. */
const chatChunk = (delta: object, finishReason: string | null = null) => ({
  id: "chatcmpl-search",
  object: "chat.completion.chunk",
  created: 1,
  model: "gpt-4o-mini",
  choices: [{ index: 0, delta, finish_reason: finishReason }],
});

test("an annotation-only chunk of a Chat upstream reaches the client", async () => {
  const deltas = await clientDeltas("openai", "openai/gpt-4o-mini", [
    chatChunk({ role: "assistant", content: "Today is sunny." }),
    chatChunk({ annotations: [ANNOTATION] }),
    chatChunk({}, "stop"),
  ]);
  assert.deepEqual(
    deltas.flatMap((delta) => delta.annotations ?? []),
    [RECEIVED]
  );
});

test("a Chat upstream source without positions gets them next to the text too", async () => {
  const deltas = await clientDeltas("openai", "openai/gpt-4o-mini", [
    chatChunk({ role: "assistant", content: "Today is sunny.", annotations: [ANNOTATION] }),
    chatChunk({}, "stop"),
  ]);
  assert.equal(deltas[0].content, "Today is sunny.");
  assert.deepEqual(deltas[0].annotations, [RECEIVED]);
});

test("a Chat upstream source that has both positions goes out as it came", async () => {
  const placed = {
    type: "url_citation",
    url_citation: { ...SOURCE, start_index: 0, end_index: 15, content: "A snippet." },
  };
  const deltas = await clientDeltas("openai", "openai/gpt-4o-mini", [
    chatChunk({ role: "assistant", content: "Today is sunny.", annotations: [placed] }),
    chatChunk({}, "stop"),
  ]);
  assert.deepEqual(deltas[0].annotations, [placed]);
});

type Citation = { url: string; title: string; start_index: number; end_index: number };

const ANSWER = ["São Paulo está quente.", " Amanhã chove. São Paulo está quente."];
const GROUNDING = {
  groundingChunks: [
    { web: { title: "tempo.example", uri: "https://tempo.example/hoje" } },
    { retrievedContext: { uri: "https://not-web.example" } },
    { web: { uri: "https://previsao.example/semana" } },
    { web: { title: "extra.example", uri: "https://extra.example" } },
  ],
  // Gemini counts bytes: "ã" and "á" take two each.
  groundingSupports: [
    { segment: { endIndex: 24, text: "São Paulo está quente." }, groundingChunkIndices: [0] },
    {
      segment: { startIndex: 25, endIndex: 39, text: "Amanhã chove." },
      groundingChunkIndices: [0, 2],
    },
  ],
};

function geminiFrame(text: string, grounding?: unknown) {
  return {
    responseId: "resp-positions",
    modelVersion: "gemini-2.5-flash",
    candidates: [
      {
        content: { parts: [{ text }] },
        ...(grounding ? { finishReason: "STOP", groundingMetadata: grounding } : {}),
      },
    ],
  };
}

/** What a streaming Chat client receives, after every filter of the stream. */
async function streamedCitations(grounding: unknown): Promise<Citation[]> {
  const frames = [geminiFrame(ANSWER[0]), geminiFrame(ANSWER[1], grounding)];
  const upstream = new Response(
    frames.map((frame) => `data: ${JSON.stringify(frame)}\n\n`).join("")
  );
  const stream = createSSEStream({
    targetFormat: FORMATS.GEMINI,
    sourceFormat: FORMATS.OPENAI,
    provider: "gemini",
    model: "gemini-2.5-flash",
  });
  const body = await new Response(upstream.body!.pipeThrough(stream)).text();
  return body
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .flatMap((line) => JSON.parse(line.slice(6)).choices?.[0]?.delta?.annotations ?? [])
    .map((annotation: { url_citation: Citation }) => annotation.url_citation);
}

function jsonCitations(grounding: unknown): Citation[] {
  const reply = sanitizeOpenAIResponse(
    translateNonStreamingResponse(
      geminiFrame(ANSWER.join(""), grounding),
      FORMATS.GEMINI,
      FORMATS.OPENAI
    )
  ) as { choices: Array<{ message: { annotations?: Array<{ url_citation: Citation }> } }> };
  return (reply.choices[0].message.annotations ?? []).map((annotation) => annotation.url_citation);
}

test("the client receives each source once, with the place of the passage it supports", async () => {
  for (const citations of [await streamedCitations(GROUNDING), jsonCitations(GROUNDING)]) {
    assert.deepEqual(
      citations.map(({ url, title, start_index, end_index }) => [
        url,
        title,
        ANSWER.join("").slice(start_index, end_index),
        start_index,
      ]),
      [
        ["https://tempo.example/hoje", "tempo.example", "São Paulo está quente.", 0],
        [
          "https://previsao.example/semana",
          "https://previsao.example/semana",
          "Amanhã chove.",
          ANSWER[0].length + 1,
        ],
        ["https://extra.example", "extra.example", "", 0],
      ]
    );
  }
});

test("without supports the client still receives the sources, with both positions as numbers", async () => {
  const grounding = { groundingChunks: GROUNDING.groundingChunks };
  for (const citations of [await streamedCitations(grounding), jsonCitations(grounding)]) {
    assert.equal(citations.length, 3);
    for (const { start_index, end_index } of citations) {
      assert.deepEqual([start_index, end_index], [0, 0]);
    }
  }
});

test("an answer without grounding carries no annotations in either form", async () => {
  assert.deepEqual(await streamedCitations(undefined), []);
  assert.deepEqual(jsonCitations(undefined), []);
});
