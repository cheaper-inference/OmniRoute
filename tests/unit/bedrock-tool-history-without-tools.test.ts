// Converse rejects toolUse/toolResult blocks when the request has no toolConfig ("The toolConfig
// field must be defined when using toolUse and toolResult content blocks").
import test from "node:test";
import assert from "node:assert/strict";

import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";

const MODEL = "anthropic.claude-sonnet-4-5";
const ask = { role: "user", content: "List the files." };
const call = { id: "call_ls", type: "function", function: { name: "ls", arguments: "{}" } };
const openAiTurn = [
  ask,
  { role: "assistant", content: null, tool_calls: [call] },
  { role: "tool", tool_call_id: "call_ls", content: "a.txt" },
];
const claudeTurn = [
  ask,
  { role: "assistant", content: [{ type: "tool_use", id: "call_ls", name: "ls", input: {} }] },
  { role: "user", content: [{ type: "tool_result", tool_use_id: "call_ls", content: "a.txt" }] },
];

for (const [label, messages] of [
  ["OpenAI-shaped", openAiTurn],
  ["Claude-shaped", claudeTurn],
] as const) {
  test(`${label} tool history without declared tools gets one placeholder tool`, () => {
    const payload = openAIToBedrockConverse(MODEL, { messages });
    assert.deepEqual(
      payload.toolConfig?.tools?.map((tool) => tool.toolSpec?.name),
      ["noop"]
    );
    assert.equal(payload.toolConfig?.toolChoice, undefined);
    const blocks = payload.messages.flatMap((message) => message.content ?? []);
    assert.equal(blocks.filter((block) => block.toolUse).length, 1, "the history is kept");
    assert.equal(blocks.filter((block) => block.toolResult).length, 1);
  });
}

test("declared tools are sent as they are", () => {
  const payload = openAIToBedrockConverse(MODEL, {
    messages: openAiTurn,
    tools: [{ type: "function", function: { name: "ls", parameters: { type: "object" } } }],
  });
  assert.deepEqual(
    payload.toolConfig?.tools?.map((tool) => tool.toolSpec?.name),
    ["ls"]
  );
});

test("no tool block in the request means no toolConfig", () => {
  for (const messages of [
    [ask],
    // an unanswered call is dropped before the send, so nothing needs a toolConfig
    [ask, { role: "assistant", content: null, tool_calls: [call] }, ask],
  ]) {
    assert.equal(openAIToBedrockConverse(MODEL, { messages }).toolConfig, undefined);
  }
});
