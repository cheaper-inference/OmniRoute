import assert from "node:assert/strict";
import test from "node:test";

import { streamJsonlToOpenAi } from "../../open-sse/executors/huggingchat/jsonlStream.ts";

for (const [label, input, deltas] of [
  ["unterminated final answer", '{"type":"finalAnswer","text":"end"}', [{ content: "end" }]],
  ["standalone final answer", '{"type":"finalAnswer","text":"ok"}\n', [{ content: "ok" }]],
  [
    "reasoning and final suffix",
    [
      '{"type":"reasoning","subtype":"stream","token":"why"}',
      '{"type":"stream","token":"a"}',
      '{"type":"finalAnswer","text":"abc"}',
      "",
    ].join("\n"),
    [{ reasoning_content: "why" }, { content: "a" }, { content: "bc" }],
  ],
] as const) {
  test(`HuggingChat frames ${label} with one assistant role and one stop`, async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(input));
        controller.close();
      },
    });
    const frames: string[] = [];
    for await (const frame of streamJsonlToOpenAi(body, "demo", "msg", 42)) frames.push(frame);
    const expected = [{ role: "assistant" }, ...deltas, {}].map((delta, index) => {
      const chunk = {
        id: "msg",
        object: "chat.completion.chunk",
        created: 42,
        model: "demo",
        choices: [{ index: 0, delta, finish_reason: index === deltas.length + 1 ? "stop" : null }],
      };
      return `data: ${JSON.stringify(chunk)}\n\n`;
    });
    assert.deepEqual(frames, [...expected, "data: [DONE]\n\n"]);
    assert.equal(body.locked, false);
  });
}
