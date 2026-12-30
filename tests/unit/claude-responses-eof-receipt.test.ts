import test from "node:test";
import assert from "node:assert/strict";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
async function run(stop: boolean) {
  const events: { type: string; [key: string]: unknown }[] = [
    { type: "message_start", message: { id: "msg_1", model: "claude" } },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "hello" } },
    { type: "content_block_stop", index: 0 },
    { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } },
  ];
  if (stop) events.push({ type: "message_stop" });
  let complete: { status?: number }[] = [];
  let failures = 0;
  const trans = createSSEStream({
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    targetFormat: FORMATS.CLAUDE,
    model: "claude",
    provider: "synthetic",
    onComplete: (x) => complete.push(x),
    onFailure: () => {
      failures++;
      return true;
    },
  });
  const input = events.map((x) => `event: ${x.type}\ndata: ${JSON.stringify(x)}\n\n`).join("");
  let output = "",
    error = false;
  try {
    output = await new Response(new Blob([input]).stream().pipeThrough(trans)).text();
  } catch {
    error = true;
  }
  return { output, error, complete, failures };
}
test("upstream message_stop produces completed Responses output", async () => {
  const r = await run(true);
  assert.match(r.output, /response.completed/);
  assert.equal(
    r.complete.some((x) => x.status === 200),
    true
  );
});
// A Claude-wire stream cut after message_delta is treated by the upstream
// tail-preserving policy (#22223) for translated clients: they complete with
// the observed content. The reviewer path uses Claude-format clients, where
// the native EOF guard fails closed instead (reviewer-native-spoof-terminal).
test("EOF after Claude message_delta keeps the tail-preserving completion for Responses clients", async () => {
  const r = await run(false);
  assert.match(r.output, /response.completed/);
  assert.equal(
    r.complete.some((x) => x.status === 200),
    true
  );
});
