import assert from "node:assert/strict";
import test from "node:test";

import { getModelTargetFormat } from "../../open-sse/config/providerModels.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const apiKey = "test-key";
const standardUrl = "https://api.z.ai/api/paas/v4/chat/completions";
const anthropicUrl = "https://api.z.ai/api/anthropic/v1/messages";
const codingUrl = "https://api.z.ai/api/coding/paas/v4/chat/completions";
const anthropicHeaders = {
  accept: "application/json",
  "content-type": "application/json",
  "anthropic-version": "2023-06-01",
  "x-api-key": apiKey,
};

for (const model of ["glm-4.7-flash", "glm-4.5-flash", "glm-4.6v-flash"]) {
  test(`zai/${model} selects the standard API and OpenAI wire format by model ID`, () => {
    const executor = new DefaultExecutor("zai");
    for (const providerSpecificData of [
      undefined,
      { targetFormat: "claude", baseUrl: anthropicUrl },
    ]) {
      const credentials = { apiKey, providerSpecificData };
      const { targetFormat } = resolveChatCoreTargetFormat({
        provider: "zai",
        resolvedModel: model,
        apiFormat: undefined,
        sourceFormat: "claude",
        customModelTargetFormat: undefined,
        providerSpecificData,
      });
      const body = translateRequest(
        "claude",
        targetFormat,
        model,
        {
          model,
          max_tokens: 32,
          system: "Keep it brief.",
          messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
        },
        false,
        credentials,
        "zai"
      );
      const headers = new Headers(executor.buildHeaders(credentials, false, null, model));

      assert.deepEqual(
        {
          url: executor.buildUrl(model, false, 0, credentials),
          authorization: headers.get("authorization"),
          apiKey: headers.get("x-api-key"),
          anthropicVersion: headers.get("anthropic-version"),
          modelFormat: getModelTargetFormat("zai", model),
          targetFormat,
        },
        {
          url: standardUrl,
          authorization: `Bearer ${apiKey}`,
          apiKey: null,
          anthropicVersion: null,
          modelFormat: "openai",
          targetFormat: "openai",
        }
      );
      assert.deepEqual(body.messages, [
        { role: "system", content: "Keep it brief." },
        { role: "user", content: "Hello" },
      ]);
      assert.equal(Object.hasOwn(body, "system"), false);
    }
  });
}

test("zai GLM-5.3 and GLM-4.7 retain their existing URL and headers", () => {
  const executor = new DefaultExecutor("zai");
  for (const [model, targetFormat, url] of [
    ["glm-5.3", "openai", codingUrl],
    ["glm-4.7", undefined, `${anthropicUrl}?beta=true`],
  ] as const) {
    const credentials = { apiKey, providerSpecificData: { targetFormat } };
    assert.equal(executor.buildUrl(model, false, 0, credentials), url);
    assert.deepEqual(
      Object.fromEntries(new Headers(executor.buildHeaders(credentials, false, null, model))),
      anthropicHeaders
    );
  }
});

test("glm-coding-apikey retains its existing format override and API key header for Flash", () => {
  const executor = new DefaultExecutor("glm-coding-apikey");
  const model = "glm-4.7-flash";
  const anthropicCredentials = { apiKey, providerSpecificData: { baseUrl: anthropicUrl } };
  const openaiCredentials = { apiKey, providerSpecificData: { targetFormat: "openai" } };

  assert.equal(
    executor.buildUrl(model, false, 0, anthropicCredentials),
    `${anthropicUrl}?beta=true`
  );
  assert.equal(executor.buildUrl(model, false, 0, openaiCredentials), codingUrl);
  for (const credentials of [anthropicCredentials, openaiCredentials]) {
    assert.deepEqual(
      Object.fromEntries(new Headers(executor.buildHeaders(credentials, false, null, model))),
      { accept: "application/json", "content-type": "application/json", "x-api-key": apiKey }
    );
  }
});
