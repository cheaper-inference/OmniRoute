import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import {
  providerSupportsCaching,
  providerUsesAutomaticPrefixCaching,
} from "../../open-sse/utils/cacheControlPolicy.ts";

// Azure OpenAI caches the longest matching prefix automatically and takes `prompt_cache_key` to
// route related requests, like OpenAI. Its provider id is `azure-openai` (alias `azure`), and a
// client may address either. Both must get the same prompt-cache handling as `openai`.

type Json = Record<string, unknown>;
const OMNI_KEY = /^omni-[0-9a-f]{32}$/;
const SYSTEM = { role: "system", content: "You are a careful coding assistant." };
const turnN = (): Json[] => [SYSTEM, { role: "user", content: "Summarise the release notes." }];
const turnN1 = (): Json[] => [
  ...turnN(),
  { role: "assistant", content: "Here is the summary." },
  { role: "user", content: "Shorter, please." },
];

const reply = {
  id: "chatcmpl_fixture",
  object: "chat.completion",
  model: "gpt-4.1",
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
};

const seenUrls: string[] = [];

async function call(
  context: TestContext,
  provider: string,
  messages: Json[],
  providerSpecificData: Json = {}
): Promise<Json> {
  const seen: Json[] = [];
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    seenUrls.push(String(url));
    seen.push(JSON.parse(String(init.body)) as Json);
    return Response.json(reply);
  });
  const body = { model: "gpt-4.1", stream: false, max_tokens: 64, messages };
  await handleChatCore({
    body: structuredClone(body),
    credentials: {
      apiKey: "fixture-key",
      providerSpecificData: {
        baseUrl: "https://fixture.openai.azure.com",
        ...providerSpecificData,
      },
    },
    modelInfo: { provider, model: "gpt-4.1", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1, `${provider}: one upstream call`);
  return seen[0];
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

for (const provider of ["openai", "azure", "azure-openai"]) {
  test(`${provider}: call N and call N+1 carry the same prompt_cache_key`, async (context) => {
    const first = await call(context, provider, turnN());
    const second = await call(context, provider, turnN1());
    assert.match(String(first.prompt_cache_key), OMNI_KEY);
    assert.equal(second.prompt_cache_key, first.prompt_cache_key);
  });
}

test("azure-openai gets the same key as openai for the same prefix", async (context) => {
  const openai = await call(context, "openai", turnN());
  const azure = await call(context, "azure-openai", turnN());
  assert.equal(azure.prompt_cache_key, openai.prompt_cache_key);
});

test("azure-openai: a prompt_cache_key the client sent is kept", async (context) => {
  const seen: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    seen.push(JSON.parse(String(init.body)) as Json);
    return Response.json(reply);
  });
  const body = {
    model: "gpt-4.1",
    stream: false,
    max_tokens: 64,
    messages: turnN(),
    prompt_cache_key: "client-key",
  };
  await handleChatCore({
    body: structuredClone(body),
    credentials: {
      apiKey: "fixture-key",
      providerSpecificData: { baseUrl: "https://fixture.openai.azure.com" },
    },
    modelInfo: { provider: "azure-openai", model: "gpt-4.1", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen[0].prompt_cache_key, "client-key");
});

test("azure-openai: a connection that opts out of prompt caching gets no injected key", async (context) => {
  const out = await call(context, "azure-openai", turnN(), {
    cache: { supportsPromptCaching: false },
  });
  assert.equal(out.prompt_cache_key, undefined);
});

test("the cache policy treats azure-openai like openai", () => {
  for (const provider of ["azure", "azure-openai"]) {
    assert.equal(providerSupportsCaching(provider), true, provider);
    assert.equal(providerUsesAutomaticPrefixCaching(provider), true, provider);
  }
  // Azure AI Foundry is a different provider and is not added here.
  assert.equal(providerSupportsCaching("azure-ai"), false);
});

test("public model resolution maps the azure/ alias to the azure-openai provider id", async () => {
  const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
  const viaAlias = await getModelInfoCore("azure/gpt-4.1", null);
  const viaId = await getModelInfoCore("azure-openai/gpt-4.1", null);
  assert.equal(viaAlias.provider, "azure-openai");
  assert.equal(viaId.provider, "azure-openai");
  assert.equal(viaAlias.model, viaId.model);
});

test("azure-openai sends the key on its Chat Completions deployment URL, not a Responses URL", async (context) => {
  seenUrls.length = 0;
  const out = await call(context, "azure-openai", turnN());
  assert.match(String(out.prompt_cache_key), OMNI_KEY);
  assert.equal(seenUrls.length, 1);
  assert.match(seenUrls[0], /\/openai\/deployments\/[^/]+\/chat\/completions\?/);
  assert.doesNotMatch(seenUrls[0], /\/responses/);
});
