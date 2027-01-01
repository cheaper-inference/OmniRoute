import assert from "node:assert/strict";
import test from "node:test";

import { declaresNamedOpenAITool } from "../../open-sse/translator/request/openai-to-claude/unwrapToolDefinition.ts";

test("malformed declarations and blank tool names cannot activate tool choice", () => {
  const unusable = [
    null,
    "inspect",
    [{ name: "nested" }],
    { type: "custom", custom: [{ name: "nested" }] },
    { function: { name: 7 } },
    { type: "custom", custom: { name: "  " } },
  ];
  assert.equal(declaresNamedOpenAITool(unusable), false);
  assert.equal(
    declaresNamedOpenAITool([...unusable, { type: "custom", custom: { name: "inspect" } }]),
    true
  );
});
