import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";

test.after(resetDbInstance);

const tools = [
  {
    type: "function",
    function: { name: "read_file", parameters: { type: "object", properties: {} } },
  },
];

// Bedrock takes the OpenAI wire shape (its executor builds the Converse toolConfig); every
// other host in the list is reached through the Claude Messages shape.
async function toolChoiceSentUpstream(model: string, provider: string, toolChoice: unknown) {
  const targetFormat = provider === "bedrock" ? FORMATS.OPENAI : FORMATS.CLAUDE;
  const body = {
    model,
    messages: [{ role: "user", content: "Read the file." }],
    tools,
    tool_choice: toolChoice,
  };
  const translatedBody = translateRequest(
    FORMATS.OPENAI,
    targetFormat,
    model,
    structuredClone(body),
    false,
    null,
    provider
  );
  const out = await prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat,
    rawBody: body,
    credentials: null,
  });
  return out as Record<string, unknown>;
}

// Opus and Sonnet 5.5 and 5.6, Fable 5.1 and Mythos 5.1 answer 400 to tool_choice any/tool.
// The same model is reachable under several spellings; every spelling must be relaxed.
const REJECTING_IDS: Array<[string, string]> = [
  ["claude-opus-5-5", "anthropic"],
  ["claude-sonnet-5-5", "anthropic"],
  ["claude-fable-5-1", "claude"],
  ["claude-fable-5.1", "github"],
  ["claude-sonnet-5.5", "anthropic"],
  ["claude-opus-5.5", "anthropic"],
  ["claude-sonnet-5-5-20261001", "anthropic"],
  ["claude-sonnet-5-5@20261001", "vertex"],
  ["anthropic/claude-sonnet-5.5", "openrouter"],
  ["anthropic/claude-fable-5.1", "openrouter"],
  ["anthropic.claude-opus-5-5-v1:0", "bedrock"],
  ["us.anthropic.claude-sonnet-5-5-v1:0", "bedrock"],
  ["claude-mythos-5-1", "anthropic"],
  ["claude-mythos-5.1", "anthropic"],
  ["claude-opus-5-6", "anthropic"],
  ["claude-opus-5.6", "github"],
  ["claude-opus-5-6-20261210", "claude"],
  ["claude-sonnet-5-6", "anthropic"],
  ["claude-sonnet-5-6@20261210", "vertex"],
  ["anthropic/claude-sonnet-5.6", "openrouter"],
  ["us.anthropic.claude-sonnet-5-6-v1:0", "bedrock"],
];

// Neighbours that still accept a forced tool choice must keep it.
const ACCEPTING_IDS: Array<[string, string]> = [
  ["claude-opus-5", "anthropic"],
  ["claude-sonnet-5", "anthropic"],
  ["claude-fable-5", "anthropic"],
  ["claude-haiku-5-5", "anthropic"],
  ["claude-haiku-5.5", "anthropic"],
  ["claude-mythos-5", "anthropic"],
  ["claude-sonnet-5-20261001", "anthropic"],
  ["claude-opus-4-8", "anthropic"],
  ["claude-sonnet-4-6", "anthropic"],
];

const FORCED_CHOICES: unknown[] = [
  "required",
  { type: "function", function: { name: "read_file" } },
];

for (const [model, provider] of REJECTING_IDS) {
  test(`${provider}/${model} drops a forced tool_choice and keeps the tools`, async () => {
    for (const choice of FORCED_CHOICES) {
      const out = await toolChoiceSentUpstream(model, provider, choice);
      assert.equal(
        out.tool_choice,
        undefined,
        `tool_choice ${JSON.stringify(choice)} reached upstream as ${JSON.stringify(out.tool_choice)}`
      );
      assert.equal((out.tools as unknown[]).length, 1);
    }
  });
}

for (const [model, provider] of ACCEPTING_IDS) {
  test(`${provider}/${model} keeps a forced tool_choice`, async () => {
    const out = await toolChoiceSentUpstream(model, provider, "required");
    assert.deepEqual(out.tool_choice, { type: "any" });
    const named = await toolChoiceSentUpstream(model, provider, FORCED_CHOICES[1]);
    assert.equal((named.tool_choice as Record<string, unknown>).type, "tool");
  });
}

test("auto and none are never touched on a rejecting id", async () => {
  for (const model of ["claude-fable-5.1", "claude-mythos-5-1"]) {
    const auto = await toolChoiceSentUpstream(model, "anthropic", "auto");
    assert.deepEqual(auto.tool_choice, { type: "auto" });
    const none = await toolChoiceSentUpstream(model, "anthropic", "none");
    assert.deepEqual(none.tool_choice, { type: "none" });
  }
});

test("a Claude Messages client sending any/tool on a rejecting id gets the choice dropped", async () => {
  for (const model of ["claude-fable-5.1", "claude-mythos-5-1", "claude-sonnet-5-5-20261001"]) {
    for (const choice of [{ type: "any" }, { type: "tool", name: "read_file" }]) {
      const body = {
        model,
        max_tokens: 64,
        messages: [{ role: "user", content: "Read the file." }],
        tools: [{ name: "read_file", input_schema: { type: "object", properties: {} } }],
        tool_choice: choice,
      };
      const out = await prepareUpstreamBody({
        translatedBody: structuredClone(body),
        modelToCall: model,
        provider: "claude",
        targetFormat: FORMATS.CLAUDE,
        rawBody: body,
        credentials: null,
      });
      assert.equal(out.tool_choice, undefined, `${model} ${JSON.stringify(choice)}`);
      assert.equal((out.tools as unknown[]).length, 1);
    }
  }
});
