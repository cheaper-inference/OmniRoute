import assert from "node:assert/strict";
import test from "node:test";

import { bufferedToolCompletion } from "../../open-sse/executors/bufferedToolCompletion.ts";

test("raw and cleaned answers retain the same text envelope and zero usage", async () => {
  for (const result of ["ok", { content: "ok", toolCalls: null, finishReason: "stop" }]) {
    const response = bufferedToolCompletion("msg", 42, "model", result);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/json");
    assert.equal(
      await response.text(),
      JSON.stringify({
        id: "msg",
        object: "chat.completion",
        created: 42,
        model: "model",
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
      })
    );
  }
});

test("tool calls omit usage and replace the text with null", async () => {
  const calls = [
    { id: "call", type: "function" as const, function: { name: "lookup", arguments: "{}" } },
  ];
  const response = bufferedToolCompletion("msg", 42, "model", {
    content: "ignored",
    toolCalls: calls,
    finishReason: "tool_calls",
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "application/json");
  assert.equal(
    await response.text(),
    JSON.stringify({
      id: "msg",
      object: "chat.completion",
      created: 42,
      model: "model",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: null, tool_calls: calls },
          finish_reason: "tool_calls",
        },
      ],
    })
  );
});
