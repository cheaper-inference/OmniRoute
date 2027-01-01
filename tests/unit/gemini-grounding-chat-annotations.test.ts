import test from "node:test";
import assert from "node:assert/strict";

const { geminiToOpenAIResponse } =
  await import("../../open-sse/translator/response/gemini-to-openai.ts");
const { sanitizeStreamingChunk } = await import("../../open-sse/handlers/responseSanitizer.ts");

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
