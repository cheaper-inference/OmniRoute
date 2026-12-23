// Bedrock does not support tool use on DeepSeek R1: a toolConfig, or a tool block, is rejected.
import test from "node:test";
import assert from "node:assert/strict";

import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";

const ask = { role: "user", content: "List the files." };
const call = {
  id: "call_ls",
  type: "function",
  function: { name: "ls", arguments: '{"path":"."}' },
};
const tools = [{ type: "function", function: { name: "ls", parameters: { type: "object" } } }];
const openAiTurn = [
  ask,
  { role: "assistant", content: null, tool_calls: [call] },
  { role: "tool", tool_call_id: "call_ls", content: "a.txt" },
];
const claudeTurn = [
  ask,
  {
    role: "assistant",
    content: [{ type: "tool_use", id: "call_ls", name: "ls", input: { path: "." } }],
  },
  { role: "user", content: [{ type: "tool_result", tool_use_id: "call_ls", content: "a.txt" }] },
];

const blocksOf = (payload: ReturnType<typeof openAIToBedrockConverse>) =>
  payload.messages.flatMap((message) => message.content ?? []);

for (const model of [
  "deepseek.r1-v1:0",
  "us.deepseek.r1-v1:0",
  "arn:aws:bedrock:us-east-1:123456789012:inference-profile/us.deepseek.r1-v1:0",
]) {
  test(`${model}: declared tools are not sent`, () => {
    for (const tool_choice of [undefined, "auto", "none"]) {
      const payload = openAIToBedrockConverse(model, { messages: [ask], tools, tool_choice });
      assert.equal(payload.toolConfig, undefined);
    }
  });
}

for (const [label, messages] of [
  ["OpenAI-shaped", openAiTurn],
  ["Claude-shaped", claudeTurn],
] as const) {
  test(`DeepSeek R1: ${label} tool history goes as text`, () => {
    const payload = openAIToBedrockConverse("us.deepseek.r1-v1:0", { messages });
    assert.equal(payload.toolConfig, undefined);
    assert.equal(blocksOf(payload).filter((b) => b.toolUse || b.toolResult).length, 0);
    assert.deepEqual(
      blocksOf(payload).map((b) => b.text),
      ["List the files.", '[Tool call ls: {"path":"."}]', "[Tool result: a.txt]"]
    );
    assert.deepEqual(
      payload.messages.map((message) => message.role),
      ["user", "assistant", "user"]
    );
  });
}

test("DeepSeek R1: a forced tool choice is sent as asked, so Bedrock reports it", () => {
  for (const tool_choice of ["required", { type: "function", function: { name: "ls" } }]) {
    const payload = openAIToBedrockConverse("us.deepseek.r1-v1:0", {
      messages: openAiTurn,
      tools,
      tool_choice,
    });
    assert.equal(payload.toolConfig?.tools?.length, 1);
    assert.equal(blocksOf(payload).filter((b) => b.toolUse).length, 1);
  }
});

test("models with tool use keep their tools and tool blocks", () => {
  for (const model of ["deepseek.v3-v1:0", "us.anthropic.claude-sonnet-4-5-20250929-v1:0"]) {
    const payload = openAIToBedrockConverse(model, { messages: openAiTurn, tools });
    assert.equal(payload.toolConfig?.tools?.length, 1, model);
    assert.equal(blocksOf(payload).filter((b) => b.toolUse || b.toolResult).length, 2, model);
  }
});
