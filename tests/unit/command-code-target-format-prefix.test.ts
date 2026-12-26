import test from "node:test";
import assert from "node:assert/strict";

import { getModelTargetFormat } from "../../open-sse/config/providerModels.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";

// #22719: the Command Code executor picks /provider/v1/messages after stripping every own
// prefix, in any case. The chatCore body format must come from the same id, or a Claude
// request leaves as an OpenAI body for the Messages endpoint.
const CLAUDE_IDS = [
  "cmd/claude-opus-5",
  "cmd/cmd/claude-opus-5",
  "CMD/claude-opus-5",
  "Command-Code/cmd/claude-opus-5",
];

function chatCoreFormat(resolvedModel: string) {
  return resolveChatCoreTargetFormat({
    provider: "command-code",
    resolvedModel,
    apiFormat: undefined,
    sourceFormat: "openai",
    customModelTargetFormat: undefined,
    providerSpecificData: null,
  }).targetFormat;
}

for (const model of CLAUDE_IDS) {
  test(`#22719: ${model} gets the Claude body format, matching the executor's /messages`, async () => {
    assert.equal(getModelTargetFormat("cmd", model), "claude");
    assert.equal(getModelTargetFormat("command-code", model), "claude");
    assert.equal(chatCoreFormat(model), "claude");
    const url = (await getExecutor("command-code")).buildUrl(model);
    assert.ok(url.endsWith("/provider/v1/messages"), `executor URL for ${model}: ${url}`);
  });
}

test("#22719: a repeated prefix on a non-Claude Command Code model keeps the OpenAI format", () => {
  assert.notEqual(getModelTargetFormat("cmd", "command-code/cmd/gpt-5.6-luna"), "claude");
  assert.notEqual(chatCoreFormat("cmd/cmd/moonshotai/Kimi-K2.5"), "claude");
});
