/**
 * The provider page's "Intercept web_search" switch reported on only for GitHub Copilot and
 * MiniMax when no rule was stored, while the request pipeline already sends the web_search of
 * most providers to OmniRoute. The GET has to report what the pipeline decides, for every
 * provider in the registry, and to say so when that decision depends on the client (#20121).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-interception-pipeline-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  API_KEY_SECRET: process.env.API_KEY_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
};
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ??= "interception-pipeline-test-secret";

const { createManagementSessionHeaders } = await import("../helpers/managementSession.ts");
const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { createProviderNode } = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/providers/[id]/interception-rules/route.ts");
const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
const { prepareWebSearchFallbackBody } =
  await import("../../open-sse/services/webSearchFallback.ts");
const { resolveChatCoreRequestFormat } =
  await import("../../open-sse/handlers/chatCore/requestFormat.ts");
const { resolveChatCoreTargetFormat } =
  await import("../../open-sse/handlers/chatCore/targetFormat.ts");

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

const MODEL = "model-outside-the-catalog";
const CLIENT_REQUESTS = [
  {
    endpoint: "/v1/messages",
    body: {
      model: MODEL,
      max_tokens: 512,
      messages: [{ role: "user", content: "news" }],
      tools: [{ type: "web_search_20250305", name: "web_search" }],
    },
  },
  {
    endpoint: "/v1/chat/completions",
    body: {
      model: MODEL,
      messages: [{ role: "user", content: "news" }],
      tools: [{ type: "web_search" }],
    },
  },
  {
    endpoint: "/v1/responses",
    body: { model: MODEL, input: "news", tools: [{ type: "web_search" }] },
  },
];

/** What the chat pipeline does with each client's web_search when no rule is stored. */
function pipelineDefault(provider: string): "on" | "off" | "client" {
  const converted = CLIENT_REQUESTS.map(({ endpoint, body }) => {
    const request = resolveChatCoreRequestFormat({
      clientRawRequest: { endpoint, headers: {} },
      body,
      provider,
      userAgent: "unit-test",
    });
    const { targetFormat } = resolveChatCoreTargetFormat({
      provider,
      resolvedModel: MODEL,
      apiFormat: undefined,
      sourceFormat: request.sourceFormat,
      isResponsesRequest: request.isResponsesEndpoint,
      customModelTargetFormat: undefined,
      providerSpecificData: undefined,
      nativeXaiResponsesPassthrough: request.nativeXaiResponsesPassthrough,
    });
    return prepareWebSearchFallbackBody(structuredClone(body) as Record<string, unknown>, {
      provider,
      sourceFormat: request.sourceFormat,
      targetFormat,
      nativeCodexPassthrough:
        request.nativeCodexPassthrough || request.nativeXaiResponsesPassthrough,
    }).fallback.enabled;
  });
  if (converted.every(Boolean)) return "on";
  return converted.some(Boolean) ? "client" : "off";
}

async function reportedDefault(provider: string, headers: Headers): Promise<unknown> {
  const res = await route.GET(
    new Request(`http://localhost/api/providers/${provider}/interception-rules`, { headers }),
    { params: Promise.resolve({ id: provider }) }
  );
  assert.equal(res.status, 200, provider);
  const body = (await res.json()) as { defaults?: { interceptSearch?: unknown } };
  return body.defaults?.interceptSearch;
}

test("the card's default matches the pipeline for every provider in the registry", async () => {
  const headers = await createManagementSessionHeaders();
  const providers = Object.keys(REGISTRY);
  const mismatches: string[] = [];
  const seen = new Set<string>();
  for (const provider of providers) {
    const expected = pipelineDefault(provider);
    seen.add(expected);
    const reported = await reportedDefault(provider, headers);
    if (reported !== expected) {
      mismatches.push(`${provider}: card ${String(reported)}, pipeline ${expected}`);
    }
  }
  assert.ok(providers.length > 0);
  assert.deepEqual([...seen].sort(), ["client", "off", "on"], "the registry covers every state");
  assert.equal(
    mismatches.length,
    0,
    `${mismatches.length} of ${providers.length} differ: ${mismatches.slice(0, 5).join("; ")}`
  );
});

test("named providers report the state their upstream gives them", async () => {
  const headers = await createManagementSessionHeaders();
  const expected = {
    openai: "on",
    minimax: "on",
    github: "on",
    anthropic: "client",
    codex: "client",
    xai: "client",
    gemini: "off",
    antigravity: "off",
  };
  for (const [provider, state] of Object.entries(expected)) {
    assert.equal(await reportedDefault(provider, headers), state, provider);
  }
});

test("compatible providers follow the API type of their node", async () => {
  const headers = await createManagementSessionHeaders();
  const nodes = [
    { id: "openai-compatible-chat-t1", type: "openai-compatible", apiType: "chat", state: "on" },
    {
      id: "openai-compatible-responses-t2",
      type: "openai-compatible",
      apiType: "responses",
      state: "client",
    },
    // The node id keeps its original segment when the operator edits the API type.
    {
      id: "openai-compatible-chat-t3",
      type: "openai-compatible",
      apiType: "responses",
      state: "client",
    },
    { id: "anthropic-compatible-t4", type: "anthropic-compatible", state: "client" },
  ];
  for (const { state, ...node } of nodes) {
    await createProviderNode({
      ...node,
      name: node.id,
      prefix: node.id.slice(-2),
      baseUrl: "https://upstream.example/v1",
    });
    assert.equal(await reportedDefault(node.id, headers), state, `${node.id} ${node.apiType}`);
  }
});
