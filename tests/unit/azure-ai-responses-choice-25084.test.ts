// #25084: sending the GPT-5.6+ and GPT-6 families of Azure AI Foundry to /responses must not
// override a protocol the operator saved, nor refuse the small output limits Chat accepts.
import test from "node:test";
import assert from "node:assert/strict";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const FOUNDRY = "https://my-resource.services.ai.azure.com/openai/v1";

function targetFor(
  resolvedModel: string,
  providerSpecificData: Record<string, unknown>,
  choice: { saved?: string; apiFormat?: string } = {}
): string {
  return resolveChatCoreTargetFormat({
    provider: "azure-ai",
    resolvedModel,
    apiFormat: choice.apiFormat,
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: choice.saved,
    providerSpecificData,
  }).targetFormat;
}

test("a protocol saved for the model wins over the model family", () => {
  assert.equal(targetFor("gpt-5.6-terra", { baseUrl: FOUNDRY }), FORMATS.OPENAI_RESPONSES);
  assert.equal(targetFor("gpt-5.6-terra", { baseUrl: FOUNDRY }, { saved: "openai" }), "openai");
  assert.equal(
    targetFor("my-deployment", { baseUrl: FOUNDRY }, { saved: "openai-responses" }),
    FORMATS.OPENAI_RESPONSES
  );
});

test("a connection set to Chat keeps the model family on Chat", () => {
  const connection = { baseUrl: FOUNDRY, apiType: "chat" };
  assert.equal(targetFor("gpt-5.6-terra", connection), FORMATS.OPENAI);
  assert.equal(
    targetFor("my-deployment", connection, { apiFormat: "responses" }),
    FORMATS.OPENAI_RESPONSES
  );
});

test("a very small output limit is raised to what Responses accepts", async () => {
  const sent = (await translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "gpt-5.6-terra",
    { model: "gpt-5.6-terra", messages: [{ role: "user", content: "Hi" }], max_tokens: 5 },
    false,
    { providerSpecificData: { baseUrl: FOUNDRY } },
    "azure-ai"
  )) as Record<string, unknown>;
  assert.equal(sent.max_output_tokens, 16);
});
