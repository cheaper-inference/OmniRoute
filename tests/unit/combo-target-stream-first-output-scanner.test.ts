import assert from "node:assert/strict";
import { test } from "node:test";

import {
  awaitFirstOutput,
  isEventStreamResponse,
  SseOutputScanner,
} from "../../open-sse/services/combo/firstOutputStream";

test("a pre-aborted first-output wait leaves the original event stream intact", async () => {
  const data = 'data: {"choices":[{"delta":{"content":"ready"}}]}\n\n';
  const response = new Response(data, {
    headers: { "content-type": "Text/Event-Stream; charset=utf-8" },
  });
  assert.equal(isEventStreamResponse(response), true);
  assert.deepEqual(await awaitFirstOutput(response, 1000, AbortSignal.abort()), {
    kind: "stalled",
    reason: "cancelled",
  });
  assert.equal(response.bodyUsed, false);
  assert.equal(await response.text(), data);
});

test("a missing body bypasses the first-output wait even with an event-stream header", async () => {
  const response = new Response(null, { headers: { "content-type": "text/event-stream" } });
  assert.equal(isEventStreamResponse(response), false);
  assert.equal(isEventStreamResponse(new Response(new Uint8Array([1]))), false);
  const result = await awaitFirstOutput(response, 1000);
  assert.equal(result.kind, "output");
  assert.equal(result.response, response);
});

test("incomplete thinking frames do not signal progress or suppress a later valid delta", () => {
  const scanner = new SseOutputScanner();
  for (const payload of [
    { type: "content_block_start", content_block: null },
    { type: "content_block_delta" },
    { type: "content_block_delta", delta: { type: 1 } },
    { type: "content_block_delta", delta: { type: "signature_delta", signature: "" } },
  ]) {
    assert.equal(scanner.push("data: " + JSON.stringify(payload) + "\n\n"), false);
    assert.equal(scanner.reasoningActivity(), null);
  }
  scanner.push(
    'data: {"type":"content_block_delta","delta":{"type":"thinking_delta","thinking":"next"}}\r'
  );
  scanner.push("");
  assert.equal(scanner.push("\n\r\n"), true);
  assert.equal(scanner.reasoningActivity(), null);
  const signature = new SseOutputScanner();
  assert.equal(
    signature.push(
      'data:{"type":"content_block_delta","delta":{"type":"signature_delta","signature":"value"}}\n\n'
    ),
    false
  );
  assert.equal(signature.reasoningActivity(), "signature_delta");
  assert.equal(signature.reasoningActivity(), null);
});
