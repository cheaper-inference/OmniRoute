// Amazon Bedrock has no tool use on DeepSeek R1. The registry says so, and the general rules for
// such models apply: a combo skips it, a direct request gets a clear error, history goes as text.
import test from "node:test";
import assert from "node:assert/strict";

import { getUnsupportedParams } from "../../open-sse/config/providerRegistry.ts";
import { checkToolCallingRequiredButUnsupported } from "../../open-sse/handlers/chatCore/toolCallingRequiredCheck.ts";
import { stripUnsupportedParams } from "../../open-sse/handlers/chatCore/unsupportedParamsStrip.ts";
import { filterTargetsByRequestCompatibility } from "../../open-sse/services/combo/comboStructure.ts";
import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";

const R1 = ["us.deepseek.r1-v1:0", "deepseek.r1-v1:0"];
const CLAUDE = "anthropic.claude-sonnet-4-6";
const tools = [{ type: "function", function: { name: "ls", parameters: { type: "object" } } }];
const ask = { role: "user", content: "List the files." };

type Targets = Parameters<typeof filterTargetsByRequestCompatibility>[0];
const target = (model: string) => ({
  kind: "model",
  stepId: model,
  executionKey: model,
  modelStr: `bedrock/${model}`,
  provider: "bedrock",
  providerId: "bedrock",
  weight: 1,
});
const log = { info() {}, warn() {}, debug() {}, error() {} };
const keptFor = (body: Record<string, unknown>) =>
  filterTargetsByRequestCompatibility(
    [...R1, CLAUDE].map(target) as unknown as Targets,
    body,
    log
  ).map((kept) => kept.stepId);

test("a combo skips DeepSeek R1 only when the request has tools", () => {
  assert.deepEqual(keptFor({ messages: [ask], tools }), [CLAUDE]);
  assert.deepEqual(keptFor({ messages: [ask] }), [...R1, CLAUDE]);
});

test("a direct request with tools gets a clear error, other Bedrock models do not", () => {
  const check = (model: string) =>
    checkToolCallingRequiredButUnsupported(
      { tools },
      getUnsupportedParams("bedrock", model),
      false,
      model
    );
  for (const model of R1) {
    assert.equal(check(model).blocked, true, model);
    assert.match(check(model).message ?? "", /does not support tool calling/);
  }
  assert.equal(check(CLAUDE).blocked, false);
});

test("tool history without tools reaches DeepSeek R1 as text", () => {
  const call = { id: "call_ls", type: "function", function: { name: "ls", arguments: "{}" } };
  const body: Record<string, unknown> = {
    messages: [
      ask,
      { role: "assistant", content: null, tool_calls: [call] },
      { role: "tool", tool_call_id: "call_ls", content: "a.txt" },
      { role: "user", content: "Summarize." },
    ],
  };
  stripUnsupportedParams(body, getUnsupportedParams("bedrock", R1[0]));
  const payload = openAIToBedrockConverse(R1[0], body);
  const blocks = payload.messages.flatMap((message) => message.content ?? []);
  assert.equal(payload.toolConfig, undefined);
  assert.equal(blocks.filter((block) => block.toolUse || block.toolResult).length, 0);
  assert.match(blocks.map((block) => block.text).join("\n"), /ls[\s\S]*a\.txt/);
});
