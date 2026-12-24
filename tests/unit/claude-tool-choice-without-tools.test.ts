// @ts-nocheck
/**
 * Anthropic answers 400 when a request carries `tool_choice` but declares no tool. OpenAI-format
 * clients often send `tool_choice` ("auto", "required") together with an empty or missing `tools`
 * list, so the translator must not copy the choice onto a request that has no tools.
 */
import assert from "node:assert/strict";
import test from "node:test";

const { openaiToClaudeRequest } =
  await import("../../open-sse/translator/request/openai-to-claude.ts");

const tool = {
  type: "function",
  function: { name: "inspect", parameters: { type: "object", properties: {} } },
};
const user = [{ role: "user", content: "inspect" }];

for (const toolChoice of [
  "auto",
  "required",
  "none",
  { type: "function", function: { name: "inspect" } },
  {
    type: "allowed_tools",
    allowed_tools: {
      mode: "required",
      tools: [{ type: "function", function: { name: "inspect" } }],
    },
  },
]) {
  for (const tools of [undefined, []]) {
    test(`no tools: tool_choice ${JSON.stringify(toolChoice)} is dropped (tools ${JSON.stringify(tools)})`, () => {
      const result = openaiToClaudeRequest(
        "claude-sonnet-4-5",
        { messages: user, tools, tool_choice: toolChoice },
        false
      );
      assert.equal(result.tools?.length ?? 0, 0);
      assert.equal(Object.hasOwn(result, "tool_choice"), false, JSON.stringify(result.tool_choice));
    });
  }
}

// A choice that never reaches the wire cannot force a tool, so it must not cost the request its
// thinking: the same request with "auto" keeps it. `tools` that hold no usable tool count as none.
for (const toolChoice of ["required", { type: "function", function: { name: "inspect" } }]) {
  for (const tools of [undefined, [], [{ type: "function", function: { name: " " } }]]) {
    test(`no tools: thinking is kept with tool_choice ${JSON.stringify(toolChoice)} (tools ${JSON.stringify(tools)})`, () => {
      const result = openaiToClaudeRequest(
        "claude-haiku-4-5",
        { messages: user, tools, tool_choice: toolChoice, reasoning_effort: "low" },
        false
      );
      assert.equal(result.thinking?.type, "enabled");
      assert.equal(Object.hasOwn(result, "tool_choice"), false, JSON.stringify(result.tool_choice));
    });
  }
}

test("no tools and parallel_tool_calls false: no tool_choice is synthesised", () => {
  const result = openaiToClaudeRequest(
    "claude-sonnet-4-5",
    { messages: user, tool_choice: "auto", parallel_tool_calls: false },
    false
  );
  assert.equal(Object.hasOwn(result, "tool_choice"), false);
});

test("with tools: the choice is kept", () => {
  const send = (tool_choice) =>
    openaiToClaudeRequest(
      "claude-sonnet-4-5",
      { messages: user, tools: [tool], tool_choice, _disableToolPrefix: true },
      false
    ).tool_choice;
  assert.deepEqual(send("auto"), { type: "auto" });
  assert.equal(send("required").type, "any");
  assert.deepEqual(send({ type: "function", function: { name: "inspect" } }), {
    type: "tool",
    name: "inspect",
  });
});

test("history tool calls without declared tools: the stub tools keep their none choice", () => {
  const result = openaiToClaudeRequest(
    "claude-sonnet-4-5",
    {
      messages: [
        { role: "user", content: "inspect" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "inspect", arguments: "{}" } },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: "done" },
      ],
      tool_choice: "required",
    },
    false
  );
  assert.equal(result.tools.length, 1);
  assert.deepEqual(result.tool_choice, { type: "none" });
});

test("history tool calls without declared tools: the none choice does not cost the thinking", () => {
  const result = openaiToClaudeRequest(
    "claude-haiku-4-5",
    {
      messages: [
        { role: "user", content: "inspect" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "inspect", arguments: "{}" } },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: "done" },
      ],
      tool_choice: "required",
      reasoning_effort: "low",
    },
    false
  );
  assert.deepEqual(result.tool_choice, { type: "none" });
  assert.equal(result.thinking?.type, "enabled");
});
