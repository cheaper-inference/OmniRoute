import assert from "node:assert/strict";
import test from "node:test";

import { flattenToolHistory } from "../../open-sse/utils/flattenToolHistory.ts";

test("mixed arrays keep usable blocks and preserve tool name fallback and coercion", () => {
  const content = [
    null,
    "unstructured",
    7,
    { type: "text", text: false },
    { type: "tool_use", name: 12 },
    { type: "tool_use", name: "" },
    { type: "text", text: "intro" },
    { type: "tool_result", content: 0 },
  ];
  const message = { role: "assistant", content };
  assert.deepEqual(flattenToolHistory([message]), [
    { role: "assistant", content: "intro\n[Called tools: 12, tool]\n[Tool result: 0]" },
  ]);
});

test("mixed content without a tool block retains the original message", () => {
  const message = { role: "user", content: [undefined, false, { type: "text", text: "hello" }] };
  assert.equal(flattenToolHistory([message])[0], message);
});
