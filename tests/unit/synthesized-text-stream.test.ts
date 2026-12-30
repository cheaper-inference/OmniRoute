import test from "node:test";
import assert from "node:assert/strict";
import { buildSynthesizedTextStream } from "../../open-sse/utils/synthesizedTextStream.ts";
import {
  buildStreamingResponse,
  buildToolStreamingResponse,
} from "../../open-sse/executors/gitlabResponses.ts";

for (const content of ["", "Hello ä\nworld"]) {
  test(`synthesized stream preserves wire framing for ${JSON.stringify(content)}`, async () => {
    const response = buildSynthesizedTextStream(content, "model", "id", 123);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "text/event-stream");
    const deltas = [
      { delta: { role: "assistant" }, finish_reason: null },
      ...(content ? [{ delta: { content }, finish_reason: null }] : []),
      { delta: {}, finish_reason: "stop" },
    ];
    const expected =
      deltas
        .map(
          (choice) =>
            `data: ${JSON.stringify({
              id: "id",
              object: "chat.completion.chunk",
              created: 123,
              model: "model",
              choices: [{ index: 0, ...choice }],
            })}\n\n`
        )
        .join("") + "data: [DONE]\n\n";
    assert.equal(await response.text(), expected);
    assert.equal(await buildStreamingResponse(content, "model", "id", 123).text(), expected);
  });
}

for (const message of [
  {},
  {
    tool_calls: [
      {
        index: 0,
        id: "call",
        type: "function",
        function: { name: "lookup", arguments: '{"city":"Köln"}' },
      },
    ],
  },
]) {
  test(`GitLab emits a separate message chunk for ${JSON.stringify(message)}`, async () => {
    const response = buildToolStreamingResponse(message, "tool_calls", "duo", "chat", 42);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "text/event-stream");
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    for (const [index, value] of [{ role: "assistant" }, message, {}].entries()) {
      const frame = {
        id: "chat",
        object: "chat.completion.chunk",
        created: 42,
        model: "duo",
        choices: [{ index: 0, delta: value, finish_reason: index === 2 ? "tool_calls" : null }],
      };
      assert.equal(
        decoder.decode((await reader.read()).value),
        `data: ${JSON.stringify(frame)}\n\n`
      );
    }
    assert.equal(decoder.decode((await reader.read()).value), "data: [DONE]\n\n");
    assert.equal((await reader.read()).done, true);
  });
}
