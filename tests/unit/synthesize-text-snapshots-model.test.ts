import test from "node:test";
import assert from "node:assert/strict";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

const encoder = new TextEncoder();

// A Responses stream whose events carry no `model` (no response.created with a model).
const events = [
  {
    type: "response.output_item.added",
    output_index: 0,
    item: { id: "m1", type: "message", role: "assistant", content: [] },
  },
  {
    type: "response.output_text.delta",
    item_id: "m1",
    output_index: 0,
    content_index: 0,
    delta: "hi",
  },
  {
    type: "response.output_text.done",
    item_id: "m1",
    output_index: 0,
    content_index: 0,
    text: "hi",
  },
  {
    type: "response.completed",
    response: {
      id: "r1",
      status: "completed",
      output: [],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    },
  },
];

async function chunkModels(requestModel: string | null, withModelEvent = false) {
  const all = withModelEvent
    ? [{ type: "response.created", response: { id: "r1", model: "upstream-model" } }, ...events]
    : events;
  const source = new ReadableStream({
    start(controller) {
      for (const event of all) {
        controller.enqueue(
          encoder.encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`)
        );
      }
      controller.close();
    },
  });
  const text = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "openai-responses",
        sourceFormat: "openai",
        provider: "codex",
        model: requestModel,
      })
    )
  ).text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)) as { model?: string })
    .map((chunk) => chunk.model)
    .filter(Boolean);
}

test("chunks of a stream without an upstream model carry the request model, not gpt-4", async () => {
  const models = await chunkModels("gpt-5");
  assert.ok(models.length >= 2, `models=${models}`);
  assert.deepEqual([...new Set(models)], ["gpt-5"]);
});

test("chunks of a stream with neither upstream nor request model do not claim gpt-4", async () => {
  const models = await chunkModels(null);
  assert.ok(models.length >= 2, `models=${models}`);
  assert.ok(!models.includes("gpt-4"), `models=${models}`);
});

test("an upstream model still wins over the request model", async () => {
  const models = await chunkModels("gpt-5", true);
  assert.deepEqual([...new Set(models)], ["upstream-model"]);
});
