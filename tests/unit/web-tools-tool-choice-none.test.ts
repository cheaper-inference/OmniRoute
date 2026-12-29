import test from "node:test";
import assert from "node:assert/strict";

import { prepareToolMessages } from "../../open-sse/translator/webTools.ts";

const tools = [
  {
    type: "function",
    function: {
      name: "get_weather",
      description: "Get the weather",
      parameters: { type: "object", properties: {} },
    },
  },
];
const messages = [{ role: "user", content: "hi" }];

const injected = (toolChoice: unknown) => {
  const result = prepareToolMessages({ tools, tool_choice: toolChoice }, messages);
  return {
    hasTools: result.hasTools,
    messageCount: result.effectiveMessages.length,
    mentionsTool: JSON.stringify(result.effectiveMessages).includes("get_weather"),
  };
};

test("web tool shim: tool_choice none injects no tool contract", () => {
  assert.deepEqual(injected("none"), { hasTools: false, messageCount: 1, mentionsTool: false });
});

test("web tool shim: tool_choice {type: none} injects no tool contract", () => {
  assert.deepEqual(injected({ type: "none" }), {
    hasTools: false,
    messageCount: 1,
    mentionsTool: false,
  });
});

test("web tool shim: tool_choice none leaves the messages untouched", () => {
  const result = prepareToolMessages({ tools, tool_choice: "none" }, messages);
  assert.equal(result.effectiveMessages, messages);
});

test("web tool shim: auto, required, a named function and no tool_choice still inject the contract", () => {
  for (const toolChoice of [
    "auto",
    "required",
    { type: "function", function: { name: "get_weather" } },
    undefined,
  ]) {
    const seen = injected(toolChoice);
    assert.equal(seen.hasTools, true, JSON.stringify(toolChoice));
    assert.equal(seen.messageCount, 2, JSON.stringify(toolChoice));
    assert.equal(seen.mentionsTool, true, JSON.stringify(toolChoice));
  }
});

test("web tool shim: an empty tools array is still no tools", () => {
  assert.equal(prepareToolMessages({ tools: [] }, messages).hasTools, false);
});
