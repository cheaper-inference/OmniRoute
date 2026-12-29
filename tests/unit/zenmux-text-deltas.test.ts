import assert from "node:assert/strict";
import test from "node:test";
import { ZenmuxFreeExecutor } from "../../open-sse/executors/zenmux-free.ts";

async function completion(stream: boolean) {
  const lines = [
    "event: content_block_delta",
    'data: {"type":"content_block_delta","delta":{"text":"A💡","thinking":"ignored"}}',
    "data: {bad",
    'data: {"type":"other","delta":{"text":"ignored"}}',
    'data: {"type":"content_block_delta","delta":{"text":"","thinking":"B"}}',
    'data: {"type":"content_block_delta","delta":{}}',
    'data: {"type":"message_delta","delta":{"stop_reason":"end_turn"}}',
    "data: [DONE]",
    "",
  ];
  const bytes = new TextEncoder().encode(lines.join("\r\n"));
  const split = bytes.indexOf(0xf0) + 1;
  const original = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(bytes.slice(0, split));
          controller.enqueue(bytes.slice(split));
          controller.close();
        },
      })
    );
  try {
    const executor = new ZenmuxFreeExecutor();
    const result = await executor.execute({
      model: "test",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream,
      credentials: { apiKey: "ctoken=synthetic" },
      signal: AbortSignal.timeout(5000),
    } as Parameters<typeof executor.execute>[0]);
    assert.equal(result.response.status, 200);
    return result.response;
  } finally {
    globalThis.fetch = original;
  }
}

test("collected text prefers text over thinking and joins split UTF-8 bytes", async () => {
  const response = await completion(false);
  const data = await response.json();
  assert.equal(data.choices[0].message.content, "A💡B");
});

test("streamed deltas retain role, content order, stop reason and both completion markers", async () => {
  const response = await completion(true);
  const chunks = (await response.text()).trim().split("\n\n");
  assert.deepEqual(chunks.slice(-2), ["data: [DONE]", "data: [DONE]"]);
  assert.deepEqual(
    chunks.slice(0, -2).map((line) => JSON.parse(line.slice(6)).choices[0]),
    [
      { index: 0, delta: { role: "assistant" }, finish_reason: null },
      { index: 0, delta: { content: "A💡" }, finish_reason: null },
      { index: 0, delta: { content: "B" }, finish_reason: null },
      { index: 0, delta: {}, finish_reason: "end_turn" },
    ]
  );
});
