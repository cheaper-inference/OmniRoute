import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("complete self-describing legacy data-only Claude stream reaches real reader", async () => {
  const statuses: number[] = [];
  const frames = [
    { type: "message_start", message: { id: "msg", model: "synthetic" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "héllo" } },
    { type: "message_delta", delta: { stop_reason: "end_turn" } },
    { type: "message_stop" },
  ];
  const bytes = new TextEncoder().encode(
    frames.map((f) => `data: ${JSON.stringify(f)}\n\n`).join("")
  );
  let position = 0;
  const input = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (position === bytes.length) return controller.close();
      controller.enqueue(bytes.slice(position, ++position));
    },
  });
  const stream = createSSEStream({
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: FORMATS.OPENAI,
    pendingRequestId: false,
    onComplete: (result) => {
      statuses.push(result.status);
    },
  });
  const output = await new Response(input.pipeThrough(stream)).text();
  assert.match(output, /héllo/);
  assert.match(output, /"finish_reason":"stop"/);
  assert.deepEqual(statuses, [200]);
});
