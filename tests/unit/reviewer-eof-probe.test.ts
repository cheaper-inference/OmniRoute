import test from "node:test";
import assert from "node:assert/strict";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
async function run(events: Record<string, unknown>[], format: string) {
  const failures: Array<{ code?: string }> = [];
  const complete: Array<{ status?: number }> = [];
  const trans = createSSEStream({
    sourceFormat: format,
    targetFormat: FORMATS.CLAUDE,
    model: "claude",
    provider: "synthetic",
    onComplete: (x) => complete.push(x),
    onFailure: (x) => {
      failures.push(x);
      return true;
    },
  });
  const wire = events.map((x) => `event: ${x.type}\ndata: ${JSON.stringify(x)}\n\n`).join("");
  let output = "";
  let error = "";
  try {
    output = await new Response(new Blob([wire]).stream().pipeThrough(trans)).text();
  } catch (e) {
    error = String(e);
  }
  return { output, error, failures, complete };
}
const start = {
  type: "message_start",
  message: { id: "m", model: "claude", usage: { input_tokens: 10, output_tokens: 1 } },
};
const text = {
  type: "content_block_delta",
  index: 0,
  delta: { type: "text_delta", text: "hello" },
};
// The native EOF guard applies to Claude-format clients (the reviewer path);
// translated clients keep the upstream tail-preserving policy.
for (const format of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, FORMATS.CLAUDE]) {
  test(`usage later delta ${format}`, async () => {
    let r = await run(
      [
        start,
        text,
        { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } },
        { type: "message_delta", delta: { stop_reason: null }, usage: { output_tokens: 9 } },
        { type: "message_stop" },
      ],
      format
    );
    assert.equal(r.complete[0]?.status, 200);
    assert.equal(r.failures.length, 0);
    assert.match(
      r.output,
      format === FORMATS.OPENAI ? /"completion_tokens":9/ : /"output_tokens":9/
    );
  });
  if (format === FORMATS.CLAUDE) {
    // A fragment with no message_start cannot produce a success terminal; the
    // disconnect-aware handler classifies the silent close upstream.
    test(`no start partial ${format}`, async () => {
      let r = await run([text], format);
      assert.ok(!r.output.includes("response.completed"));
      assert.ok(!r.output.includes("[DONE]"));
      assert.ok(!/event: message_stop/.test(r.output));
    });
  }
}
