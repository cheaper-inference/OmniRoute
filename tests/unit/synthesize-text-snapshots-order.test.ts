import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initState } from "../../open-sse/translator/index.ts";
import { openaiResponsesToOpenAIResponse } from "../../open-sse/translator/response/openai-responses.ts";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

type Event = Record<string, unknown>;

const message = (id: string, text?: string) => ({
  id,
  type: "message",
  role: "assistant",
  status: text === undefined ? "in_progress" : "completed",
  content: text === undefined ? [] : [{ type: "output_text", text }],
});
const added = (id: string, outputIndex: number): Event => ({
  type: "response.output_item.added",
  output_index: outputIndex,
  item: message(id),
});
const delta = (id: string, outputIndex: number, text: string): Event => ({
  type: "response.output_text.delta",
  item_id: id,
  output_index: outputIndex,
  content_index: 0,
  delta: text,
});
const textDone = (id: string, outputIndex: number, text: string): Event => ({
  type: "response.output_text.done",
  item_id: id,
  output_index: outputIndex,
  content_index: 0,
  text,
});
const itemDone = (id: string, outputIndex: number, text: string): Event => ({
  type: "response.output_item.done",
  output_index: outputIndex,
  item: message(id, text),
});
const completed = (output: unknown[] = []): Event => ({
  type: "response.completed",
  response: {
    id: "resp_1",
    status: "completed",
    model: "gpt-5",
    output,
    usage: { input_tokens: 1, output_tokens: 2, total_tokens: 3 },
  },
});
const created: Event = {
  type: "response.created",
  response: { id: "resp_1", status: "in_progress", model: "gpt-5", output: [] },
};

type Delta = { content?: string; refusal?: string };
type Chunk = { choices?: Array<{ delta?: Delta }> };

function pieces(chunks: Chunk[]): string[] {
  return chunks
    .map((chunk) => chunk.choices?.[0]?.delta?.content)
    .filter((text): text is string => typeof text === "string" && text.length > 0);
}

// Real stream pipeline: Responses upstream (Codex) -> Chat client.
async function throughPipeline(events: Event[]): Promise<string[]> {
  const encoder = new TextEncoder();
  const source = new ReadableStream({
    start(controller) {
      for (const event of events) {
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
        model: "gpt-5",
      })
    )
  ).text();
  const chunks = text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .flatMap((line) => {
      try {
        return [JSON.parse(line.slice(6)) as Chunk];
      } catch {
        return [];
      }
    });
  return pieces(chunks);
}

// Direct translator calls: every call's output, flattened, in order.
function translate(events: Array<Event | null>): Chunk[] {
  const state = initState(FORMATS.OPENAI);
  return events.flatMap((event) => {
    const out = openaiResponsesToOpenAIResponse(event, state) as Chunk | Chunk[] | null;
    return out === null ? [] : Array.isArray(out) ? out : [out];
  });
}

test("interleaved message items reach a Chat client in output_index order", async () => {
  const out = await throughPipeline([
    created,
    added("m0", 0),
    added("m1", 1),
    delta("m0", 0, "Hel"),
    delta("m1", 1, "Wor"),
    textDone("m0", 0, "Hello"),
    textDone("m1", 1, "World"),
    completed(),
  ]);
  assert.deepEqual(out, ["Hel", "lo", "Wor", "ld"], `client assembles ${out.join("")}`);
});

test("the completed output recovers each item's unseen text at its own position", () => {
  const out = pieces(
    translate([
      created,
      added("m0", 0),
      added("m1", 1),
      delta("m0", 0, "Hel"),
      delta("m1", 1, "Wor"),
      completed([message("m0", "Hello"), message("m1", "World")]),
    ])
  );
  assert.deepEqual(out, ["Hel", "lo", "Wor", "ld"]);
});

test("sequential items are not delayed: the second item streams as soon as the first is done", () => {
  const state = initState(FORMATS.OPENAI);
  const seen = (event: Event) =>
    pieces(
      [openaiResponsesToOpenAIResponse(event, state) as Chunk | Chunk[] | null]
        .flat()
        .filter((chunk): chunk is Chunk => chunk !== null)
    );
  assert.deepEqual(seen(created), []);
  assert.deepEqual(seen(added("m0", 0)), []);
  assert.deepEqual(seen(delta("m0", 0, "Hello")), ["Hello"]);
  assert.deepEqual(seen(itemDone("m0", 0, "Hello")), []);
  assert.deepEqual(seen(added("m1", 1)), []);
  assert.deepEqual(seen(delta("m1", 1, "World")), ["World"]);
});

test("a later item is not held when the earlier item has no open part", () => {
  const out = pieces(
    translate([
      created,
      added("m0", 0),
      delta("m0", 0, "Hello"),
      textDone("m0", 0, "Hello"),
      added("m1", 1),
      delta("m1", 1, "World"),
    ])
  );
  assert.deepEqual(out, ["Hello", "World"]);
});

test("held text is released before the error when the upstream fails", () => {
  const out = pieces(
    translate([
      created,
      added("m0", 0),
      added("m1", 1),
      delta("m1", 1, "Wor"),
      {
        type: "response.failed",
        response: { id: "resp_1", status: "failed", error: { message: "x" } },
      },
    ])
  );
  assert.deepEqual(out, ["Wor"]);
});

test("held text is released when the stream ends without a terminal event", () => {
  const out = pieces(
    translate([created, added("m0", 0), added("m1", 1), delta("m1", 1, "Wor"), null])
  );
  assert.deepEqual(out, ["Wor"]);
});

test("a held refusal keeps its field", () => {
  const chunks = translate([
    created,
    added("m0", 0),
    added("m1", 1),
    {
      type: "response.refusal.delta",
      item_id: "m1",
      output_index: 1,
      content_index: 0,
      delta: "No",
    },
    itemDone("m0", 0, "Hi"),
  ]);
  const deltas = chunks.map((chunk) => chunk.choices?.[0]?.delta);
  assert.ok(
    deltas.some((d) => d?.content === "Hi"),
    JSON.stringify(deltas)
  );
  assert.ok(
    deltas.some((d) => d?.refusal === "No"),
    JSON.stringify(deltas)
  );
});
