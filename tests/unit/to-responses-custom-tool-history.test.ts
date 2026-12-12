import test from "node:test";
import assert from "node:assert/strict";

import { initTranslators, translateRequest } from "../../open-sse/translator/index.ts";

initTranslators();

type Item = Record<string, unknown>;

const customTool = {
  type: "custom",
  custom: { name: "apply_patch", description: "Apply a patch" },
};

function toResponses(messages: unknown[], tools: unknown[] = [customTool]) {
  return translateRequest(
    "openai",
    "openai-responses",
    "gpt-5",
    { model: "gpt-5", tools, messages } as never,
    false,
    null,
    "codex"
  ) as { input: Item[]; tools: Item[] };
}

const patchCall = {
  id: "c1",
  type: "custom",
  custom: { name: "apply_patch", input: "*** Begin Patch\n*** End Patch" },
};

test("Chat history with a custom tool call and its result reaches the Responses input", () => {
  const out = toResponses([
    { role: "user", content: "patch a" },
    { role: "assistant", content: null, tool_calls: [patchCall] },
    { role: "tool", tool_call_id: "c1", content: "Done a" },
    { role: "user", content: "patch b" },
  ]);
  const call = out.input.find((item) => item.type === "custom_tool_call");
  assert.deepEqual(
    { name: call?.name, call_id: call?.call_id, input: call?.input },
    { name: "apply_patch", call_id: "c1", input: "*** Begin Patch\n*** End Patch" }
  );
  const output = out.input.find((item) => item.type === "custom_tool_call_output");
  assert.deepEqual(
    { call_id: output?.call_id, output: output?.output },
    { call_id: "c1", output: "Done a" }
  );
  assert.ok(out.input.indexOf(call as Item) < out.input.indexOf(output as Item));
});

test("a custom tool call without a result gets an empty custom output, not a function output", () => {
  const out = toResponses([
    { role: "user", content: "patch a" },
    { role: "assistant", content: null, tool_calls: [patchCall] },
    { role: "user", content: "patch b" },
  ]);
  assert.equal(out.input.filter((item) => item.type === "custom_tool_call").length, 1);
  const outputs = out.input.filter((item) => String(item.type).endsWith("_output"));
  assert.deepEqual(
    outputs.map((item) => [item.type, item.call_id, item.output]),
    [["custom_tool_call_output", "c1", ""]]
  );
});

test("a function tool call and a custom tool call in one turn each keep their own kind", () => {
  const out = toResponses(
    [
      { role: "user", content: "go" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "f1",
            type: "function",
            function: { name: "read_file", arguments: '{"path":"a"}' },
          },
          patchCall,
        ],
      },
      { role: "tool", tool_call_id: "f1", content: "file a" },
      { role: "tool", tool_call_id: "c1", content: "Done a" },
    ],
    [
      customTool,
      { type: "function", function: { name: "read_file", parameters: { type: "object" } } },
    ]
  );
  const kinds = out.input.filter((item) => item.call_id).map((item) => [item.type, item.call_id]);
  assert.deepEqual(kinds, [
    ["function_call", "f1"],
    ["custom_tool_call", "c1"],
    ["function_call_output", "f1"],
    ["custom_tool_call_output", "c1"],
  ]);
});

test("a plain function tool call history is unchanged", () => {
  const out = toResponses(
    [
      { role: "user", content: "go" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "f1",
            type: "function",
            function: { name: "read_file", arguments: '{"path":"a"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "f1", content: "file a" },
    ],
    []
  );
  assert.deepEqual(
    out.input.filter((item) => item.call_id).map((item) => [item.type, item.call_id]),
    [
      ["function_call", "f1"],
      ["function_call_output", "f1"],
    ]
  );
});

test("a Chat custom tool declaration reaches Responses in the Responses shape", () => {
  const out = toResponses([{ role: "user", content: "x" }]);
  assert.equal(out.tools[0].name, "apply_patch");
});
