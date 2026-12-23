import assert from "node:assert/strict";
import test from "node:test";

import { parseOpenAIMessages } from "../../open-sse/executors/grok-web/tool-bridge.ts";

test("empty final user input still excludes earlier tool exchanges", () => {
  const messages = [
    { role: "developer", content: "instructions" },
    { role: "user", content: "question" },
    { role: "assistant", content: "old", tool_calls: [] },
    { role: "tool", content: "old result" },
    { role: "user", content: "  " },
  ];
  assert.equal(
    parseOpenAIMessages(messages, "  note  "),
    "system: instructions\n\nquestion\n\nnote"
  );
});

test("only the last visible user is unprefixed and current tool results remain in order", () => {
  const messages = [
    { role: "user", content: "first" },
    { role: "user", content: [{ type: "text", text: "next" }, { type: "image" }] },
    { role: "assistant", tool_calls: [{ id: "a", function: { name: "lookup" }, extra: true }] },
    { role: "tool", name: "lookup", tool_call_id: "a", content: "result" },
  ];
  assert.equal(
    parseOpenAIMessages(messages),
    [
      "user: first",
      "next",
      'assistant: Previous assistant tool calls: [{"id":"a","function":{"name":"lookup"}}]',
      "tool: CLIENT TOOL RESULT from caller runtime for lookup (a). Use this result to answer; do not call the same tool again:\nresult",
    ].join("\n\n")
  );
});
