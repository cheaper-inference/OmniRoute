import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("aggregate frame bound applies across many individually bounded lines", async () => {
  const enc = new TextEncoder();
  const line = enc.encode(":" + "x".repeat(1024 * 1024 - 1) + "\n");
  let count = 0;
  const input = new ReadableStream<Uint8Array>({
    pull(c) {
      if (count++ < 65) c.enqueue(line);
      else c.close();
    },
  });
  const failures: string[] = [];
  const statuses: number[] = [];
  const reader = input
    .pipeThrough(
      createSSEStream({
        mode: "passthrough",
        clientResponseFormat: FORMATS.CLAUDE,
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
  try {
    while (!(await reader.read()).done) {
      /* drain */
    }
  } catch {
    /* failure is observable below */
  }
  assert.deepEqual(failures, ["invalid_sse_payload"]);
  assert.ok(!statuses.includes(200));
});
