// tests/unit/chatcore-target-format.test.ts
// Characterization of resolveChatCoreTargetFormat — the wire target-format resolution extracted
// from handleChatCore (chatCore god-file decomposition, #3501). Resolves the provider alias and the
// upstream target format: apiFormat==="responses" forces OpenAI Responses; otherwise the model's
// registry target format, then the custom-model override, then the provider default. Returns both
// `alias` (reused downstream when stripping the alias/ prefix off the upstream model) and
// `targetFormat`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildAzureAiChatUrl } from "../../open-sse/config/azureAi.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import {
  PROVIDER_ID_TO_ALIAS,
  getModelTargetFormat,
} from "../../open-sse/config/providerModels.ts";
import { getTargetFormat } from "../../open-sse/services/provider.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

function expected(
  provider: string,
  resolvedModel: string,
  apiFormat: string | undefined,
  customModelTargetFormat: string | undefined,
  providerSpecificData: unknown
) {
  const alias = PROVIDER_ID_TO_ALIAS[provider] || provider;
  const modelTargetFormat = getModelTargetFormat(alias, resolvedModel);
  const targetFormat =
    apiFormat === "responses"
      ? FORMATS.OPENAI_RESPONSES
      : modelTargetFormat ||
        customModelTargetFormat ||
        getTargetFormat(provider, providerSpecificData);
  return { alias, targetFormat };
}

test("apiFormat='responses' short-circuits to OPENAI_RESPONSES (alias still resolved)", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "openai",
    resolvedModel: "gpt-4o",
    apiFormat: "responses",
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  assert.equal(r.targetFormat, FORMATS.OPENAI_RESPONSES);
  assert.equal(r.alias, PROVIDER_ID_TO_ALIAS["openai"] || "openai");
});

test("delegates byte-identically for a normal model (no apiFormat / no custom override)", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "openai",
    resolvedModel: "gpt-4o",
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  assert.deepEqual(r, expected("openai", "gpt-4o", undefined, undefined, undefined));
});

test("OpenAI dual-protocol models require a native request and the unmodified public connection", () => {
  const request = {
    provider: "openai",
    resolvedModel: "gpt-4o-mini",
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    isResponsesRequest: true,
    apiFormat: undefined,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  };
  assert.equal(resolveChatCoreTargetFormat(request).targetFormat, FORMATS.OPENAI_RESPONSES);
  assert.equal(resolveChatCoreTargetFormat(request).automaticOpenAIResponses, true);
  assert.equal(
    resolveChatCoreTargetFormat({ ...request, apiFormat: "responses" }).automaticOpenAIResponses,
    undefined
  );
  for (const override of [
    { isResponsesRequest: false },
    { sourceFormat: FORMATS.OPENAI },
    { resolvedModel: "unknown-deployment" },
    { resolvedModel: "gpt-4o-audio-preview" },
    { apiFormat: "chat-completions" },
    { customModelTargetFormat: FORMATS.OPENAI },
    { providerSpecificData: { baseUrl: "https://chat-only.invalid/v1" } },
    { providerSpecificData: { apiType: "chat" } },
    { providerSpecificData: { targetFormat: FORMATS.OPENAI } },
  ]) {
    assert.equal(
      resolveChatCoreTargetFormat({ ...request, ...override }).targetFormat,
      FORMATS.OPENAI,
      JSON.stringify(override)
    );
  }
});

test("Azure classic deployments still use Chat even with apiType=responses", () => {
  const baseUrl = "https://fixture.openai.azure.com";
  const resolvedModel = "deployment";
  assert.match(buildAzureAiChatUrl(baseUrl, "responses", resolvedModel), /\/chat\/completions\?/);
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider: "azure-ai",
    resolvedModel,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    isResponsesRequest: true,
    apiFormat: undefined,
    customModelTargetFormat: undefined,
    providerSpecificData: { baseUrl, apiType: "responses" },
  });
  assert.equal(targetFormat, FORMATS.OPENAI);
});

test("#25084 Azure AI Foundry routes GPT-5.6+/GPT-6* to Responses while classic URLs stay on Chat", () => {
  for (const providerSpecificData of [
    { baseUrl: "https://fixture.services.ai.azure.com/openai/v1" },
    { baseUrl: "https://fixture.openai.azure.com/openai/v1" },
    undefined,
  ]) {
    assert.equal(
      resolveChatCoreTargetFormat({
        provider: "azure-ai",
        resolvedModel: "gpt-6.3-astra",
        apiFormat: undefined,
        sourceFormat: FORMATS.OPENAI,
        customModelTargetFormat: undefined,
        providerSpecificData,
      }).targetFormat,
      FORMATS.OPENAI_RESPONSES
    );
  }

  for (const baseUrl of [
    "https://fixture.openai.azure.com",
    "https://fixture.cognitiveservices.azure.com",
  ]) {
    assert.equal(
      resolveChatCoreTargetFormat({
        provider: "azure-ai",
        resolvedModel: "gpt-6.3-astra",
        apiFormat: undefined,
        sourceFormat: FORMATS.OPENAI,
        customModelTargetFormat: undefined,
        providerSpecificData: { baseUrl },
      }).targetFormat,
      FORMATS.OPENAI
    );
    assert.equal(
      resolveChatCoreTargetFormat({
        provider: "azure-ai",
        resolvedModel: "gpt-5.6-terra",
        apiFormat: "responses",
        sourceFormat: FORMATS.OPENAI,
        customModelTargetFormat: undefined,
        providerSpecificData: { baseUrl },
      }).targetFormat,
      FORMATS.OPENAI
    );
  }
});

test("provider-local target format does not leak from another provider", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "openai-compatible-chat-example",
    resolvedModel: "gpt-5.6-sol",
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  assert.equal(r.targetFormat, FORMATS.OPENAI);
});

test("customModelTargetFormat is used when the model has no registry target format", () => {
  const customModel = "totally-unknown-custom-model-xyz";
  // precondition: the registry has no target format for this unknown model
  assert.ok(!getModelTargetFormat(PROVIDER_ID_TO_ALIAS["openai"] || "openai", customModel));
  const r = resolveChatCoreTargetFormat({
    provider: "openai",
    resolvedModel: customModel,
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: "claude",
    providerSpecificData: undefined,
  });
  assert.equal(r.targetFormat, "claude");
});

test("falls back to getTargetFormat(provider) when neither model nor custom format apply", () => {
  const customModel = "totally-unknown-custom-model-xyz";
  const r = resolveChatCoreTargetFormat({
    provider: "openai",
    resolvedModel: customModel,
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  assert.equal(r.targetFormat, getTargetFormat("openai", undefined));
});

test("AgentRouter explicit connection protocol overrides the inferred inbound protocol", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "agentrouter",
    resolvedModel: "gpt-5.6-sol",
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    customModelTargetFormat: undefined,
    providerSpecificData: { targetFormat: FORMATS.CLAUDE },
  });
  assert.equal(r.targetFormat, FORMATS.CLAUDE);
});

for (const resolvedModel of ["gpt-6-astra", "gpt-6.1-sol", "gpt-5.6-sol"]) {
  test(`#17997 AgentRouter ${resolvedModel} automatic input defaults to Responses`, () => {
    for (const sourceFormat of [
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      undefined,
      FORMATS.OPENAI_RESPONSES,
    ]) {
      for (const providerSpecificData of [undefined, null, {}, { targetFormat: "" }]) {
        const result = resolveChatCoreTargetFormat({
          provider: "agentrouter",
          resolvedModel,
          apiFormat: undefined,
          sourceFormat,
          customModelTargetFormat: undefined,
          providerSpecificData,
        });
        assert.equal(result.alias, "agentrouter");
        assert.equal(result.targetFormat, FORMATS.OPENAI_RESPONSES);
      }
    }
  });

  test(`#17997 AgentRouter ${resolvedModel} explicit formats beat automatic Responses`, () => {
    for (const targetFormat of [FORMATS.OPENAI, FORMATS.CLAUDE, FORMATS.OPENAI_RESPONSES]) {
      const result = resolveChatCoreTargetFormat({
        provider: "agentrouter",
        resolvedModel,
        apiFormat: undefined,
        sourceFormat: FORMATS.OPENAI_RESPONSES,
        customModelTargetFormat: undefined,
        providerSpecificData: { targetFormat },
      });
      assert.equal(result.targetFormat, targetFormat);
    }
  });

  test(`#17997 AgentRouter ${resolvedModel} custom-model format beats automatic Responses`, () => {
    const result = resolveChatCoreTargetFormat({
      provider: "agentrouter",
      resolvedModel,
      apiFormat: "responses",
      sourceFormat: FORMATS.OPENAI,
      customModelTargetFormat: FORMATS.CLAUDE,
      providerSpecificData: {},
    });
    assert.equal(result.targetFormat, FORMATS.CLAUDE);
  });
}

test("#17997 automatic Responses does not change unrelated models or providers", () => {
  for (const { provider, resolvedModel, sourceFormat, targetFormat } of [
    {
      provider: "agentrouter",
      resolvedModel: "claude-opus-4-8",
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.CLAUDE,
    },
    {
      provider: "agentrouter",
      resolvedModel: "unknown-gpt-model",
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.OPENAI,
    },
    {
      provider: "agentrouter",
      resolvedModel: "gpt-6-astra-preview",
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.OPENAI,
    },
    {
      provider: "openai-compatible-chat-example",
      resolvedModel: "gpt-6-astra",
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.OPENAI,
    },
  ]) {
    const result = resolveChatCoreTargetFormat({
      provider,
      resolvedModel,
      apiFormat: undefined,
      sourceFormat,
      customModelTargetFormat: undefined,
      providerSpecificData: {},
    });
    assert.equal(result.targetFormat, targetFormat);
  }
});

test("#8994: customModelTargetFormat takes precedence over apiFormat='responses'", () => {
  // When a Vertex Claude model has customModelTargetFormat="claude" and the
  // handler also receives apiFormat="responses", the model-level override
  // must win — otherwise the request body is translated to OpenAI Responses
  // format (which Vertex's Claude endpoint cannot parse).
  const r = resolveChatCoreTargetFormat({
    provider: "vertex",
    resolvedModel: "claude-sonnet-4-6",
    apiFormat: "responses",
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: "claude",
    providerSpecificData: undefined,
  });
  // BUG: apiFormat short-circuits before customModelTargetFormat is checked
  assert.equal(r.targetFormat, "claude", "model-level targetFormat must win over apiFormat");
});

test("a declared connection alternate overrides the inbound Responses protocol", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "deepseek",
    resolvedModel: "deepseek-v4-pro",
    apiFormat: "responses",
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    customModelTargetFormat: undefined,
    providerSpecificData: { targetFormat: FORMATS.CLAUDE },
  });
  assert.equal(r.targetFormat, FORMATS.CLAUDE);
});

test("unmapped provider → alias falls back to the provider id", () => {
  const r = resolveChatCoreTargetFormat({
    provider: "some-unmapped-provider",
    resolvedModel: "x",
    apiFormat: "responses",
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  assert.equal(r.alias, "some-unmapped-provider");
});

test("Kimi Code uses Responses only when the saved connection choice says so", () => {
  const resolve = (apiFormat: string | undefined, sourceFormat: string, psd: unknown) =>
    resolveChatCoreTargetFormat({
      provider: "kimi-coding",
      resolvedModel: "kimi-for-coding",
      apiFormat,
      sourceFormat,
      customModelTargetFormat: undefined,
      providerSpecificData: psd,
    }).targetFormat;

  // The saved choice wins, with any caller protocol.
  assert.equal(
    resolve(undefined, FORMATS.OPENAI, { targetFormat: FORMATS.OPENAI_RESPONSES }),
    FORMATS.OPENAI_RESPONSES
  );
  // No saved choice: a caller on /responses must not move a Kimi Code connection to Responses.
  assert.equal(resolve("responses", FORMATS.OPENAI_RESPONSES, null), FORMATS.CLAUDE);
  assert.equal(resolve("responses", FORMATS.OPENAI_RESPONSES, {}), FORMATS.CLAUDE);
  assert.equal(resolve(undefined, FORMATS.OPENAI, null), FORMATS.CLAUDE);
  // A saved value that is not a declared alternate falls back to the default.
  assert.equal(
    resolve("responses", FORMATS.OPENAI_RESPONSES, { targetFormat: "gemini" }),
    FORMATS.CLAUDE
  );
});
