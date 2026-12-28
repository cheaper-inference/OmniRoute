import assert from "node:assert/strict";
import test from "node:test";

import { transformNotrackStream } from "../../open-sse/executors/notrack-web/stream.ts";

async function streamEvents(events: object[]) {
  const upstream = new Response(
    events.map((event) => "data: " + JSON.stringify(event) + "\n\n").join("")
  ).body!;
  const stream = transformNotrackStream(
    upstream,
    "model",
    "fixture",
    123,
    "hi",
    true,
    undefined,
    undefined
  );
  const frames = (await new Response(stream).text()).trimEnd().split("\n\n");
  assert.equal(frames.pop(), "data: [DONE]");
  return frames.map((frame) => {
    assert.ok(frame.startsWith("data: "));
    return JSON.parse(frame.slice(6)) as { choices: unknown[]; usage?: unknown };
  });
}

test("notrack-web: stream events emit thinking before a single fallback message", async () => {
  const chunks = await streamEvents([
    { type: "thinking" },
    { type: "message", content: "hello" },
    { type: "message", content: "hello" },
  ]);
  assert.deepEqual(
    chunks.flatMap((chunk) => chunk.choices),
    [
      { index: 0, delta: { role: "assistant", content: "" }, finish_reason: null },
      { index: 0, delta: { reasoning: "[thinking]" }, finish_reason: null },
      { index: 0, delta: { content: "hello" }, finish_reason: null },
      { index: 0, delta: {}, finish_reason: "stop" },
    ]
  );
  assert.deepEqual(chunks.at(-1)?.usage, {
    prompt_tokens: 1,
    completion_tokens: 2,
    total_tokens: 3,
  });
});

test("notrack-web: stream events with no usable content still emit role, stop and prompt usage", async () => {
  const chunks = await streamEvents([
    { type: "delta", chunk: null },
    { type: "message", content: 42 },
  ]);
  assert.deepEqual(
    chunks.map((chunk) => chunk.choices),
    [
      [{ index: 0, delta: { role: "assistant", content: "" }, finish_reason: null }],
      [{ index: 0, delta: {}, finish_reason: "stop" }],
      [],
    ]
  );
  assert.deepEqual(chunks[2].usage, { prompt_tokens: 1, completion_tokens: 0, total_tokens: 1 });
});
