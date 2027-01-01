import test from "node:test";
import assert from "node:assert/strict";

const { APIKEY_PROVIDERS, AGGREGATOR_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { PROVIDER_ENDPOINTS } = await import("../../src/shared/constants/config.ts");
const { REGISTRY: providerRegistry } = await import("../../open-sse/config/providerRegistry.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { PROVIDER_MODELS_CONFIG } =
  await import("../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts");

test.after(() => resetDbInstance());

const SIDEHOP_CHAT_URL = "https://api.sidehop.com/v1/chat/completions";
const SIDEHOP_MODELS_URL = "https://api.sidehop.com/v1/models";
const SEED_IDS = [
  "deepseek-v4.1-flash-1214",
  "kimi-k3.1-pro",
  "deepseek-v4.1-flash",
  "deepseek-v4-pro",
  "deepseek-v3.2",
  "deepseek-v4.1-flash-1017",
  "kimi-k3",
  "glm-5.4",
  "glm-5.3",
  "glm-5.3-flash",
  "minimax-m3.1-flash",
  "muse-ember-1.1",
  "mistral-5-flash",
  "muse-glimmer-1.5",
  "gpt-oss-120b",
  "gpt-oss-20b",
  "qwen3.5-9b",
  "qwen3-235b-a22b-2507",
  "qwen4-35b-a3b",
  "gemma-4-31b",
  "gemma-4-26b-a4b",
  "deepseek-v4.1-flash-uncensored",
  "glm-5.3-flash-uncensored",
  "abliterated-large-flash-v2",
  "abliterated-large-v2",
  "abliterated-large-flash",
  "deepseek-v4.1-flash-1017-uncensored",
  "qwen3.6-plus-uncensored",
  "gemma-4-26b-a4b-uncensored",
  "glm-4.7-flash-heretic",
  "venice-uncensored-1.2",
  "venice-uncensored-role-play",
  "kimi-k3.1-pro-abliterated",
];

test("sidehop is registered as an API-key gateway provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS.sidehop;
  assert.ok(entry, "APIKEY_PROVIDERS.sidehop must be defined");
  assert.equal(entry.id, "sidehop");
  assert.equal(entry.alias, "sidehop");
  assert.equal(entry.name, "Sidehop");
  assert.equal(entry.website, "https://sidehop.com");
  assert.equal(entry.apiKeyUrl, "https://sidehop.com/dashboard/keys/");
  assert.equal(entry.passthroughModels, true);
  assert.notEqual(
    (entry as Record<string, unknown>).hasFree,
    true,
    "no free-tier claim for a pay-as-you-go provider"
  );
  assert.equal(
    entry.apiHint,
    "Create an API key at https://sidehop.com/dashboard/keys/, then paste it here as a Bearer token. " +
      "OpenAI-compatible base URL: https://api.sidehop.com/v1."
  );
});

test("sidehop registry entry uses OpenAI format with bearer API-key auth", () => {
  const entry = providerRegistry.sidehop;
  assert.ok(entry, "providerRegistry.sidehop must be defined");
  assert.equal(entry.id, "sidehop");
  assert.equal(entry.alias, "sidehop");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, SIDEHOP_CHAT_URL);
  assert.equal(entry.modelsUrl, SIDEHOP_MODELS_URL);
  // The keyless model list answers 200 for any key, so key checks probe chat instead.
  assert.equal(entry.testKeyModelsUrl, SIDEHOP_CHAT_URL);
  assert.equal(entry.passthroughModels, true);
});

test("sidehop seeds its chat catalog and accepts other ids via passthrough", () => {
  const ids = providerRegistry.sidehop.models.map((m: { id: string }) => m.id);
  assert.deepEqual(ids, SEED_IDS);
  assert.equal(new Set(ids).size, ids.length, "seed ids must be unique");
  assert.equal(ids.includes("jev-1.14"), false, "jev-1.14 is served on /v1/decisions, not chat");
  assert.equal(isValidModel("sidehop", "glm-5.3"), true);
  assert.equal(isValidModel("sidehop", "some-new-model"), true);
});

test("sidehop seeds carry context windows and mark MiniMax M3.1 Flash text-only", () => {
  const models = providerRegistry.sidehop.models as Array<{
    id: string;
    contextLength?: number;
    supportsVision?: boolean;
  }>;
  for (const model of models) assert.ok((model.contextLength ?? 0) > 0, model.id);
  assert.equal(models.find((m) => m.id === "minimax-m3.1-flash")?.supportsVision, false);
});

test("sidehop default executor targets the Sidehop chat completions endpoint", async () => {
  assert.ok((await getExecutor("sidehop")) instanceof DefaultExecutor);
  assert.equal(new DefaultExecutor("sidehop").buildUrl("glm-5.3", false), SIDEHOP_CHAT_URL);
  assert.equal(new DefaultExecutor("sidehop").buildUrl("glm-5.3", true), SIDEHOP_CHAT_URL);
});

test("sidehop is on the aggregator list and display endpoint", () => {
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("sidehop"), true);
  assert.equal(PROVIDER_ENDPOINTS.sidehop, SIDEHOP_CHAT_URL);
});

test("sidehop is reached only by explicit prefix", () => {
  const entry = providerRegistry.sidehop;
  assert.equal(entry.manualRoutingOnly, true);
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
  }
});

test("a bare seed id does not route to sidehop, a prefixed one does", async () => {
  for (const id of SEED_IDS) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "sidehop", id);
    const prefixed = await getModelInfoCore(`sidehop/${id}`, null);
    assert.equal(prefixed.provider, "sidehop", id);
    assert.equal(prefixed.model, id);
  }
});

test("sidehop discovery keeps only models served on /v1/chat/completions", () => {
  const cfg = PROVIDER_MODELS_CONFIG.sidehop;
  assert.ok(cfg, "expected a sidehop entry in PROVIDER_MODELS_CONFIG");
  assert.equal(cfg.method, "GET");
  assert.equal(cfg.url, SIDEHOP_MODELS_URL);

  const models = cfg.parseResponse({
    object: "list",
    data: [
      {
        id: "glm-5.3",
        object: "model",
        endpoint: "/v1/chat/completions",
        context_length: 1048576,
      },
      { id: "jev-1.14", object: "model", endpoint: "/v1/decisions" },
      { id: "some-new-model", object: "model" },
    ],
  }) as Array<{ id: string; name: string; contextLength?: number }>;

  assert.deepEqual(models, [
    { id: "glm-5.3", name: "glm-5.3", contextLength: 1048576 },
    { id: "some-new-model", name: "some-new-model" },
  ]);
  assert.deepEqual(cfg.parseResponse({ data: [] }), []);
  assert.deepEqual(cfg.parseResponse(undefined), []);
});

test("sidehop key check reports a bad key as invalid although /v1/models answers 200", async (t) => {
  // Live behavior (2026-12-22): GET /v1/models is public (200 for any key), GET
  // /v1/chat/completions answers 405, and the chat POST answers 401 for a bad key.
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit | undefined) => {
    const method = init?.method ?? "GET";
    calls.push(`${method} ${String(url)}`);
    if (String(url) === SIDEHOP_MODELS_URL) {
      return Response.json({ object: "list", data: [{ id: "glm-5.3" }] });
    }
    if (String(url) === SIDEHOP_CHAT_URL && method === "GET") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    if (String(url) === SIDEHOP_CHAT_URL && method === "POST") {
      return Response.json(
        { error: { message: "Invalid API key", type: "invalid_request_error" } },
        { status: 401 }
      );
    }
    return new Response("unexpected URL", { status: 500 });
  });

  const result = await validateProviderApiKey({ provider: "sidehop", apiKey: "sk-sidehop-bad" });
  assert.equal(result.valid, false);
  assert.equal(result.error, "Invalid API key");
  assert.deepEqual(calls, [`GET ${SIDEHOP_CHAT_URL}`, `POST ${SIDEHOP_CHAT_URL}`]);
});

test("sidehop key check accepts a key the chat probe accepts", async (t) => {
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit | undefined) => {
    if ((init?.method ?? "GET") === "GET") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    return Response.json({ choices: [{ index: 0, message: { role: "assistant", content: "" } }] });
  });

  const result = await validateProviderApiKey({ provider: "sidehop", apiKey: "sk-sidehop-good" });
  assert.equal(result.valid, true);
  assert.equal(result.error, null);
});
