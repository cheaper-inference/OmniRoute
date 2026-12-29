import assert from "node:assert/strict";
import test from "node:test";

import { extractToolCallsText } from "../../open-sse/executors/promptql/messageText.ts";

test("PromptQL keeps tool call order and the distinct argument formats in fingerprint text", () => {
  const text = extractToolCallsText({
    role: "assistant",
    content: null,
    tool_calls: [
      { function: { name: "nested", arguments: "raw" } },
      { name: "flat", arguments: "raw" },
      { name: "fallback", input: { count: 0 } },
      { function: { name: "empty" } },
    ],
    function_call: { name: "legacy", arguments: { active: false } },
  });

  assert.equal(
    text,
    [
      "tool_call:nested:raw",
      'tool_call:flat:"raw"',
      'tool_call:fallback:{"count":0}',
      "tool_call:empty:{}",
      'function_call:legacy:{"active":false}',
    ].join("\n")
  );
});

test("PromptQL ignores missing nested names without using the outer name", () => {
  assert.equal(
    extractToolCallsText({
      role: "assistant",
      content: null,
      tool_calls: [null, 1, { name: "outer", function: {} }, { name: "" }],
      function_call: { name: "finish", arguments: "" },
    }),
    "tool_call::{}\nfunction_call:finish:"
  );
});
