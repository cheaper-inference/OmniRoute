import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";

// A text delta ending in U+200D is held by the obfuscation-joiner cleanup until the
// next visible character resolves it; at EOF the cleanup flushes it unchanged. When the
// same stream also ends without a complete Claude terminal, the held text must still
// reach the client and the incomplete terminal must still be reported.
const frame = (payload: Record<string, unknown>, ending = "\n\n") =>
  `event: ${payload.type}\ndata: ${JSON.stringify(payload)}${ending}`;
const head =
  frame({
    type: "message_start",
    message: {
      id: "msg_synthetic",
      type: "message",
      role: "assistant",
      content: [],
      model: "claude-test",
      usage: { input_tokens: 10, output_tokens: 0 },
    },
  }) +
  frame({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }) +
  frame({
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "hello\u200D" },
  });

async function run(wire: string) {
  const completed: number[] = [];
  const failures: string[] = [];
  const input = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(wire));
      controller.close();
    },
  });
  const transform = createSSEStream({
    mode: "passthrough",
    clientResponseFormat: FORMATS.CLAUDE,
    provider: "claude",
    model: "claude-test",
    pendingRequestId: false,
    onComplete: (x) => completed.push(x.status),
    onFailure: (x) => {
      failures.push(x.code);
      return true;
    },
  });
  let output = "";
  const reader = input.pipeThrough(transform).getReader();
  try {
    for (;;) {
      const item = await reader.read();
      if (item.done) break;
      output += new TextDecoder().decode(item.value);
    }
  } catch {
    // The failure path may error the readable side after the queued frames.
  }
  const text = output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)) as { type?: string; delta?: { text?: string } })
    .filter((event) => event.type === "content_block_delta")
    .map((event) => event.delta?.text ?? "")
    .join("");
  return { completed, failures, output, text };
}

test("native Claude passthrough flushes a pending joiner before reporting a truncated terminal", async () => {
  const r = await run(head + 'event: message_stop\ndata: {"type":');
  assert.equal(r.text, "hello\u200D", JSON.stringify(r));
  assert.deepEqual(r.failures, ["stream_early_eof"]);
  assert.ok(!r.completed.includes(200), JSON.stringify(r));
  assert.doesNotMatch(r.output, /event: message_stop/);
});

test("native Claude passthrough flushes a pending joiner before reporting an invalid terminal frame", async () => {
  const r = await run(head + "event: message_stop\n\n");
  assert.equal(r.text, "hello\u200D", JSON.stringify(r));
  assert.deepEqual(r.failures, ["invalid_sse_payload"]);
  assert.ok(!r.completed.includes(200), JSON.stringify(r));
  assert.doesNotMatch(r.output, /event: message_stop/);
});

test("native Claude passthrough flushes a pending joiner on a cut stream without message_stop", async () => {
  const r = await run(head);
  assert.equal(r.text, "hello\u200D", JSON.stringify(r));
  assert.doesNotMatch(r.output, /event: message_stop/);
  assert.ok(!r.output.includes("[DONE]"));
});
