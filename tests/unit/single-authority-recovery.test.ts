import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const frame = (type: string, payload: object) =>
  `event: ${type}\ndata: ${JSON.stringify(payload)}\n\n`;
const start = frame("message_start", {
  type: "message_start",
  message: { id: "m", model: "synthetic" },
});
const content = frame("content_block_delta", {
  type: "content_block_delta",
  index: 0,
  delta: { type: "text_delta", text: "SENTINEL" },
});
const stop = frame("message_stop", { type: "message_stop" });
const bad = frame("ping", { type: "message_stop" });

// Framing validation applies to every Claude-wire upstream, so an invalid
// frame must surface for translated clients too; only the "missing stop before
// EOF" policy is scoped to Claude-format clients.
for (const format of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, FORMATS.CLAUDE]) {
  test(`same-chunk valid prefix before invalid frame survives for ${format}`, async () => {
    const failures: string[] = [];
    const statuses: number[] = [];
    const input = new ReadableStream<Uint8Array>({
      start(c) {
        c.enqueue(new TextEncoder().encode(start + content + bad));
        c.close();
      },
    });
    const reader = input
      .pipeThrough(
        createSSEStream({
          targetFormat: FORMATS.CLAUDE,
          sourceFormat: format,
          pendingRequestId: false,
          onFailure: (x) => {
            failures.push(x.code ?? "");
            return true;
          },
          onComplete: (x) => {
            statuses.push(x.status);
          },
        })
      )
      .getReader();
    let output = "";
    try {
      for (;;) {
        const r = await reader.read();
        if (r.done) break;
        output += new TextDecoder().decode(r.value);
      }
    } catch {
      /* inspect output and callbacks */
    }
    assert.match(output, /SENTINEL/);
    assert.deepEqual(failures, ["invalid_sse_payload"]);
    assert.ok(!statuses.includes(200));
  });
}

test("stop followed by error in one transport chunk never publishes success", async () => {
  const statuses: number[] = [];
  const input = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(
        new TextEncoder().encode(
          start +
            content +
            stop +
            frame("error", {
              type: "error",
              error: { type: "overloaded_error", message: "unavailable" },
            })
        )
      );
      c.close();
    },
  });
  const reader = input
    .pipeThrough(
      createSSEStream({
        targetFormat: FORMATS.CLAUDE,
        sourceFormat: FORMATS.OPENAI_RESPONSES,
        pendingRequestId: false,
        onFailure: () => true,
        onComplete: (x) => {
          statuses.push(x.status);
        },
      })
    )
    .getReader();
  let output = "";
  try {
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      output += new TextDecoder().decode(r.value);
    }
  } catch {
    /* inspect output and callbacks */
  }
  assert.match(output, /SENTINEL/);
  assert.doesNotMatch(output, /response\.completed|\[DONE\]/);
  assert.ok(!statuses.includes(200));
});
