import assert from "node:assert/strict";
import test from "node:test";

import { buildZaiStreamingBody, parseZaiFrame } from "../../open-sse/executors/zai-web/stream.ts";

test("client cancellation forwards the original reason once", async () => {
  const reasons: unknown[] = [];
  const upstream = new ReadableStream<Uint8Array>({
    cancel(reason: unknown) {
      reasons.push(reason);
    },
  });
  const output = buildZaiStreamingBody(upstream, () => {}, null);
  const reason = { source: "client" };
  await output.cancel(reason);
  assert.equal(reasons.length, 1);
  assert.equal(reasons[0], reason);
});
test("an upstream read failure reaches the client unchanged", async () => {
  const failure = { source: "reader" };
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.error(failure);
    },
  });
  const reader = buildZaiStreamingBody(upstream, () => {}, null).getReader();
  await assert.rejects(reader.read(), (error: unknown) => error === failure);
  reader.releaseLock();
});
test("malformed first choices preserve empty deltas and explicit finish markers", () => {
  for (const choice of [null, 42, { delta: "invalid" }]) {
    assert.deepEqual(parseZaiFrame({ choices: [choice], content: "ignored" }), {
      content: "",
      reasoning: "",
      done: false,
    });
  }
  assert.deepEqual(parseZaiFrame({ choices: [{ delta: null, finish_reason: "stop" }] }), {
    content: "",
    reasoning: "",
    done: true,
  });
  assert.equal(parseZaiFrame({ data: false, content: "ignored" }), null);
});
