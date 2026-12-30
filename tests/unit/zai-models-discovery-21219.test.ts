/**
 * #21219 — the z.ai API-key provider (`zai`) had neither a PROVIDER_MODELS_CONFIG
 * entry nor a registry `modelsUrl`, so getDiscoveryClass("zai") was "static-only"
 * and model import answered "Model discovery is not configured for this provider —
 * using local catalog" although api.z.ai serves an OpenAI-shaped model list
 * (live probe 2026-11-25: GET /api/paas/v4/models -> 200, Bearer auth, 13 ids
 * including glm-5.4 that the static registry does not list).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-zai-discovery-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const providerModelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const { PROVIDER_MODELS_CONFIG } =
  await import("../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts");
const { getDiscoveryClass } = await import("../../src/lib/providerModels/discoveryClass.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { zaiProvider } = await import("../../open-sse/config/providers/registry/zai/index.ts");

const originalFetch = globalThis.fetch;

const LIVE_LIST = {
  object: "list",
  data: [
    { id: "glm-5.4", object: "model", created: 1, owned_by: "z-ai" },
    { id: "glm-5.3", object: "model", created: 1, owned_by: "z-ai" },
    { id: "glm-4.7-flash", object: "model", created: 1, owned_by: "z-ai" },
  ],
};

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("zai has a live /models discovery config with Bearer auth", () => {
  const cfg = PROVIDER_MODELS_CONFIG.zai;
  assert.ok(cfg, "expected a zai entry in PROVIDER_MODELS_CONFIG");
  assert.equal(cfg.method, "GET");
  assert.equal(cfg.url, "https://api.z.ai/api/paas/v4/models");
  assert.equal(cfg.authHeader, "Authorization");
  assert.equal(cfg.authPrefix, "Bearer ");
});

test("zai discovery is classified openai-compat, not static-only", () => {
  assert.equal(getDiscoveryClass("zai"), "openai-compat");
  // zai-web is a different surface (cookie session) and stays curated.
  assert.equal(getDiscoveryClass("zai-web"), "static-only");
});

test("zai parseResponse maps the OpenAI-style list and tolerates alternate envelopes", () => {
  const cfg = PROVIDER_MODELS_CONFIG.zai;
  assert.deepEqual(
    cfg.parseResponse(LIVE_LIST).map((m: { id: string }) => m.id),
    ["glm-5.4", "glm-5.3", "glm-4.7-flash"]
  );
  assert.deepEqual(cfg.parseResponse({ models: [{ id: "glm-5" }] }), [{ id: "glm-5" }]);
  assert.deepEqual(cfg.parseResponse({}), []);
});

test("provider models route imports the live z.ai catalog instead of the local fallback", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "zai",
    authType: "apikey",
    name: "zai-discovery-test",
    apiKey: "zai-test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: true },
  });

  let calledUrl = "";
  let authorization = "";
  globalThis.fetch = async (url, init) => {
    calledUrl = String(url);
    authorization = new Headers(init?.headers).get("authorization") ?? "";
    return Response.json(LIVE_LIST);
  };

  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connection.id}/models`),
    { params: { id: connection.id } }
  );
  const body = (await response.json()) as { source: string; models: Array<{ id: string }> };

  assert.equal(response.status, 200);
  assert.equal(body.source, "api");
  assert.equal(calledUrl, "https://api.z.ai/api/paas/v4/models");
  assert.equal(authorization, "Bearer zai-test-key");
  const ids = body.models.map((m) => m.id);
  assert.ok(ids.includes("glm-5.4"), "a live model missing from the static registry is imported");
});

test("a partial live catalog keeps the omitted glm-4.7-flash available with its registry-declared format", async () => {
  // Snapshot returned by /api/paas/v4/models on 2026-11-25. The list omits
  // glm-4.7-flash although the provider serves it; #22258 (in the base since
  // v3.8.56) routes the free Flash models through the standard Chat
  // Completions API with targetFormat "openai".
  const ids = [
    "glm-4.5",
    "glm-4.5-air",
    "glm-4.6",
    "glm-4.7",
    "glm-5",
    "glm-5-turbo",
    "glm-5.1",
    "glm-5.2",
    "glm-5.3",
    "glm-5.3-flash",
    "glm-5.3-flashx",
    "glm-5.3-flashx-legal",
    "glm-5.4",
  ];
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections (id, provider, is_active, created_at, updated_at)
     VALUES (?, ?, 1, ?, ?)`
  ).run("zai-partial-live-list", "zai", now, now);
  await replaceSyncedAvailableModelsForConnection(
    "zai",
    "zai-partial-live-list",
    ids.map((id) => ({ id, name: id, source: "imported" }))
  );

  const resolved = await getModelInfo("zai/glm-4.7-flash");
  assert.equal(resolved.provider, "zai");
  const registryRow = zaiProvider.models.find((model) => model.id === "glm-4.7-flash");
  assert.equal(registryRow?.targetFormat, "openai");
  // The unioned registry row carries the tag, so dispatch follows the
  // standard Chat Completions API mapping (#22258) instead of the provider default.
  assert.equal(resolved.targetFormat, "openai");
  const { getActiveSyncedCatalog, getAllActiveSyncedModels } =
    await import("../../src/lib/db/models/activeSyncedCatalog.ts");
  assert.equal((await getActiveSyncedCatalog("zai")).authoritative, true);
  const listed = (await getAllActiveSyncedModels()).zai?.find(
    (model) => model.id === "glm-4.7-flash"
  );
  assert.equal(listed?.catalogOrigin, "registry");
});

test("glm-5.4 dispatches on the OpenAI-compatible coding endpoint, not the Anthropic path that rejects tools", async () => {
  // On the provider-default Anthropic path z.ai answers any request with tool
  // declarations with `[400]: tools[0].type:type is illegal`; the glm-5.3 family
  // avoids it via targetFormat "openai", and glm-5.4 must do the same.
  const { getModelTargetFormat } = await import("../../open-sse/config/providerModels.ts");
  const { resolveChatCoreTargetFormat } =
    await import("../../open-sse/handlers/chatCore/targetFormat.ts");
  const { resolveExecutionCredentials } =
    await import("../../open-sse/handlers/chatCore/executionCredentials.ts");
  const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

  const registryModel = zaiProvider.models.find((model) => model.id === "glm-5.4");
  assert.equal(registryModel?.targetFormat, "openai");
  assert.equal(getModelTargetFormat("zai", "glm-5.4"), "openai");

  const { targetFormat } = resolveChatCoreTargetFormat({
    provider: "zai",
    resolvedModel: "glm-5.4",
    apiFormat: undefined,
    customModelTargetFormat: undefined,
    providerSpecificData: null,
  });
  assert.equal(targetFormat, "openai");

  const credentials = resolveExecutionCredentials({
    credentials: { apiKey: "zai-test-key", providerSpecificData: {} },
    nativeCodexPassthrough: false,
    endpointPath: "/v1/chat/completions",
    targetFormat,
    provider: "zai",
    ccSessionId: null,
  });
  const url = new DefaultExecutor("zai").buildUrl("glm-5.4", true, 0, credentials);
  assert.notEqual(url, "https://api.z.ai/api/anthropic/v1/messages?beta=true");
  assert.match(url, /\/api\/coding\/paas\/v4\/chat\/completions$/);

  // The untagged default stays untouched: a model without the tag keeps the
  // provider's Anthropic path.
  assert.equal(getModelTargetFormat("zai", "glm-5.2"), null);
});

test("glm-5.4 reads images and offers the efforts z.ai documents", async () => {
  // docs.z.ai/guides/llm/glm-5.4 lists image input; docs.z.ai/api-reference/llm/chat-completion
  // lists low, high and max as the reasoning_effort values of GLM-5.4.
  const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");

  const glm54 = getResolvedModelCapabilities({ provider: "zai", model: "glm-5.4" });
  assert.equal(glm54.supportsVision, true);
  assert.equal(glm54.reasoning, true);
  assert.deepEqual(glm54.supportedThinkingEfforts, ["low", "high", "max"]);

  // The text-only sibling stays out of vision routing.
  const glm53 = getResolvedModelCapabilities({ provider: "zai", model: "glm-5.3" });
  assert.notEqual(glm53.supportsVision, true);
});

test("provider models route falls back to the local z.ai catalog when the live fetch fails", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "zai",
    authType: "apikey",
    name: "zai-discovery-fallback",
    apiKey: "zai-test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: true },
  });
  globalThis.fetch = async () => new Response("upstream down", { status: 500 });

  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connection.id}/models`),
    { params: { id: connection.id } }
  );
  const body = (await response.json()) as { source: string; models: Array<{ id: string }> };

  assert.equal(response.status, 200);
  assert.equal(body.source, "local_catalog");
  assert.ok(body.models.length > 0);
});
