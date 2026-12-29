import assert from "node:assert/strict";
import test from "node:test";

import { ensureToolMessageNames } from "../../open-sse/executors/kimiToolNames.ts";

test("Kimi matches numeric call IDs and fills only missing tool names in a mixed history", () => {
  const assistant = {
    role: "assistant",
    tool_calls: [
      null,
      [],
      false,
      { id: 7, function: { name: "first" } },
      { id: "7", function: { name: "lookup" } },
      { id: 7, function: { name: 42 } },
    ],
  };
  const missing = { role: "tool", tool_call_id: "7" };
  const named = { ...missing, name: "provided" };
  const other = { role: "tool", tool_call_id: "other" };
  const request = { messages: [null, assistant, missing, named, other] };
  const result = ensureToolMessageNames(request);
  assert.deepEqual(result.messages, [
    null,
    assistant,
    { ...missing, name: "lookup" },
    named,
    other,
  ]);
  assert.equal("name" in missing, false);
  assert.equal(ensureToolMessageNames(result), result);
});

test("Kimi preserves the request reference without a usable matching call", () => {
  const tool = { role: "tool", tool_call_id: "0" };
  for (const tool_calls of [
    [{ id: 0, function: { name: "zero" } }],
    [null, { id: "0", function: null }],
    { length: 1 },
  ]) {
    const request = { messages: [{ role: "assistant", tool_calls }, tool] };
    assert.equal(ensureToolMessageNames(request), request);
  }
});
