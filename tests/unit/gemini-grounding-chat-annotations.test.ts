import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("gemini-grounding-annotations");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");
const { geminiToOpenAIResponse } =
  await import("../../open-sse/translator/response/gemini-to-openai.ts");
const { sanitizeStreamingChunk } = await import("../../open-sse/handlers/responseSanitizer.ts");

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
    [ANNOTATION]
  );
});

test("an annotation-only chunk of a Chat upstream reaches the client", async () => {
  const chunk = (delta: object, finishReason: string | null = null) => ({
    id: "chatcmpl-search",
    object: "chat.completion.chunk",
    created: 1,
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  });
  const deltas = await clientDeltas("openai", "openai/gpt-4o-mini", [
    chunk({ role: "assistant", content: "Today is sunny." }),
    chunk({ annotations: [ANNOTATION] }),
    chunk({}, "stop"),
  ]);
  assert.deepEqual(
    deltas.flatMap((delta) => delta.annotations ?? []),
    [ANNOTATION]
  );
});
