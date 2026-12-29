import test from "node:test";
import assert from "node:assert/strict";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";

for (const format of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES]) {
  test(`${format}: terminal usage reflects final cumulative source usage`, async () => {
    const events = [
      {
        type: "message_start",
        message: { id: "m", model: "claude", usage: { input_tokens: 10, output_tokens: 1 } },
      },
      { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "hello" } },
      { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } },
      { type: "message_delta", delta: { stop_reason: null }, usage: { output_tokens: 9 } },
      { type: "message_delta", delta: { stop_reason: null }, usage: { output_tokens: -1 } },
      { type: "message_delta", delta: { stop_reason: null }, usage: {} },
      { type: "message_stop" },
    ];
    const completions: Array<{ status?: number; usage?: { completion_tokens?: number } }> = [];
    const transform = createSSEStream({
      sourceFormat: format,
      targetFormat: FORMATS.CLAUDE,
      model: "claude",
      provider: "synthetic",
      onComplete: (result) => completions.push(result),
    });
    const input = events
      .map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`)
      .join("");
    const output = await new Response(new Blob([input]).stream().pipeThrough(transform)).text();
    const frames = output
      .split("\n")
      .filter((line) => line.startsWith("data: {"))
      .map((line) => JSON.parse(line.slice(6)));
    assert.equal(completions[0]?.status, 200);
    assert.equal(completions[0]?.usage?.completion_tokens, 9);
    if (format === FORMATS.OPENAI) {
      assert.equal(
        frames.find((frame) => frame.choices?.[0]?.finish_reason)?.usage?.completion_tokens,
        9
      );
    } else {
      assert.equal(
        frames.find((frame) => frame.type === "response.completed")?.response?.usage?.output_tokens,
        9
      );
    }
  });
}
