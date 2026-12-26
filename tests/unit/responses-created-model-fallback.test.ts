import test from "node:test";
import assert from "node:assert/strict";

const { openaiToOpenAIResponsesResponse } =
  await import("../../open-sse/translator/response/openai-responses.ts");
const { initState } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

type Event = { event: string; data: { response?: { model?: string } } };

// Chat Completions chunks whose `model` field is absent (some OpenAI-compatible upstreams omit it).
const noModelChunks = () => [
  { id: "chatcmpl-1", choices: [{ index: 0, delta: { content: "hi" }, finish_reason: null }] },
  { id: "chatcmpl-1", choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
  null,
];

function translate(chunks: Array<Record<string, unknown> | null>, requestModel?: string) {
  const state = initState(FORMATS.OPENAI_RESPONSES) as Record<string, unknown>;
  if (requestModel !== undefined) state.requestModel = requestModel;
  const events: Event[] = [];
  for (const chunk of chunks) {
    const out = openaiToOpenAIResponsesResponse(chunk as never, state as never);
    if (out) events.push(...(out as unknown as Event[]));
  }
  return events;
}
const modelOf = (events: Event[], name: string) =>
  events.find((e) => e.event === name)?.data.response?.model;

test("response.created and response.in_progress carry the request model when no chunk names one", () => {
  const events = translate(noModelChunks(), "gpt-5");
  assert.equal(modelOf(events, "response.created"), "gpt-5");
  assert.equal(modelOf(events, "response.in_progress"), "gpt-5");
});

test("an upstream model on the first chunk still wins over the request model", () => {
  const chunks = noModelChunks().map((c) => (c ? { ...c, model: "upstream-model" } : c));
  const events = translate(chunks, "gpt-5");
  assert.equal(modelOf(events, "response.created"), "upstream-model");
  assert.equal(modelOf(events, "response.in_progress"), "upstream-model");
  assert.equal(modelOf(events, "response.completed"), "upstream-model");
});

test("a later upstream model replaces the request model on response.completed", () => {
  const chunks = noModelChunks();
  chunks[1] = { ...chunks[1], model: "upstream-model" };
  const events = translate(chunks, "gpt-5");
  assert.equal(modelOf(events, "response.created"), "gpt-5");
  assert.equal(modelOf(events, "response.completed"), "upstream-model");
});

test("without a request model the model field stays absent, as before", () => {
  const events = translate(noModelChunks());
  assert.equal(modelOf(events, "response.created"), undefined);
  assert.equal(modelOf(events, "response.in_progress"), undefined);
});

test("through the stream pipeline, created and in_progress name the request model", async () => {
  const encoder = new TextEncoder();
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of noModelChunks().slice(0, 2)) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  const text = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "openai",
        sourceFormat: "openai-responses",
        provider: "openrouter",
        model: "gpt-5",
      })
    )
  ).text();
  const models = new Map<string, unknown>();
  for (const block of text.split("\n\n")) {
    const type = /^event: (.+)$/m.exec(block)?.[1];
    const data = /^data: (.+)$/m.exec(block)?.[1];
    if (type && data && !models.has(type)) models.set(type, JSON.parse(data).response?.model);
  }
  assert.equal(models.get("response.created"), "gpt-5");
  assert.equal(models.get("response.in_progress"), "gpt-5");
});
