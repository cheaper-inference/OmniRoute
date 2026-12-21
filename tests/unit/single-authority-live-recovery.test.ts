import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const f = (name: string, data: object) => `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
const start = f("message_start", {
  type: "message_start",
  message: { id: "m", model: "synthetic" },
});
const content = f("content_block_delta", {
  type: "content_block_delta",
  index: 0,
  delta: { type: "text_delta", text: "SENTINEL" },
});
const stop = f("message_stop", { type: "message_stop" });
const error = f("error", {
  type: "error",
  error: { type: "overloaded_error", message: "unavailable" },
});

for (const mode of ["translate", "passthrough"]) {
  test(`stop then error in separate chunks never leaks a success terminal: ${mode}`, async () => {
    const statuses: number[] = [];
    const encoder = new TextEncoder();
    const chunks = [start, content, stop, error];
    const input = new ReadableStream<Uint8Array>({
      pull(c) {
        const x = chunks.shift();
        if (x === undefined) c.close();
        else c.enqueue(encoder.encode(x));
      },
    });
    const transform = createSSEStream({
      mode,
      targetFormat: FORMATS.CLAUDE,
      sourceFormat: FORMATS.CLAUDE,
      clientResponseFormat: FORMATS.CLAUDE,
      pendingRequestId: false,
      onFailure: () => true,
      onComplete: (x) => {
        statuses.push(x.status);
      },
    });
    const reader = input.pipeThrough(transform).getReader();
    let output = "";
    try {
      for (;;) {
        const item = await reader.read();
        if (item.done) break;
        output += new TextDecoder().decode(item.value);
      }
    } catch {
      /* inspect emitted output */
    }
    assert.match(output, /SENTINEL/);
    assert.doesNotMatch(output, /event: message_stop|"type":"message_stop"/);
    assert.ok(!statuses.includes(200));
  });
}
