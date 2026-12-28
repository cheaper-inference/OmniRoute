import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ollama-show-context-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.APP_LOG_TO_FILE = "false";
process.env.API_KEY_SECRET = "ollama-show-context-test-secret";
process.env.REQUIRE_API_KEY = "false";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { cancelPendingPostSyncReconcile } =
  await import("../../src/lib/db/models/syncedAvailableModelPersistence.ts");
const { applyOllamaShowCapabilities } =
  await import("../../src/lib/providerModels/ollamaCapabilities.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const providerModelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");

const originalFetch = globalThis.fetch;

const GEMMA_SHOW = {
  capabilities: ["completion", "vision", "tools", "thinking"],
  model_info: {
    "general.architecture": "gemma4",
    "gemma4.context_length": 262144,
    "gemma4.embedding_length": 5376,
  },
};

function resetStorage() {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(resetStorage);

test.after(() => {
  cancelPendingPostSyncReconcile();
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Ollama /api/show architecture context_length becomes the model window", () => {
  const enriched = applyOllamaShowCapabilities(
    { id: "gemma4:31b", name: "Gemma 4 31B", context_length: 128000 },
    GEMMA_SHOW
  );

  assert.equal(enriched.context_length, 262144);
  assert.equal(enriched.supportsVision, true);
  assert.equal(enriched.supportsTools, true);
  assert.equal(enriched.supportsThinking, true);
  assert.deepEqual(enriched.supportedEndpoints, ["chat"]);

  const [imported] = normalizeDiscoveredModels([enriched], "ollama-local");
  assert.equal(imported?.inputTokenLimit, 262144);
});

test("missing or invalid Ollama model_info keeps the previous window", () => {
  const listed = { id: "gemma4:31b", name: "Gemma 4 31B", context_length: 8192 };
  const cases: unknown[] = [
    { capabilities: ["completion"] },
    null,
    { capabilities: ["completion"], model_info: null },
    { capabilities: ["completion"], model_info: [] },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4" },
    },
    {
      capabilities: ["completion"],
      model_info: { "gemma4.context_length": 262144 },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4", "gemma4.context_length": "262144" },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4", "gemma4.context_length": 0 },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4", "gemma4.context_length": -1 },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4", "gemma4.context_length": 262144.5 },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma 4", "gemma 4.context_length": 262144 },
    },
    {
      capabilities: ["completion"],
      model_info: { "general.architecture": "llama", "gemma4.context_length": 262144 },
    },
  ];

  for (const showResponse of cases) {
    const enriched = applyOllamaShowCapabilities(listed, showResponse);
    assert.equal(enriched.context_length, 8192, JSON.stringify(showResponse));
  }

  const [imported] = normalizeDiscoveredModels(
    [applyOllamaShowCapabilities({ id: "plain", name: "plain" }, { capabilities: ["completion"] })],
    "ollama-local"
  );
  assert.equal(imported?.inputTokenLimit, undefined);
});

test("imported Gemma window is stored and published, invalid show payloads stay on the fallback", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "ollama-local",
    authType: "apikey",
    name: "Ollama test host",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    priority: 1,
    providerSpecificData: { baseUrl: "http://127.0.0.1:11434/v1" },
  });
  if (typeof connection.id !== "string") throw new Error("connection id missing");
  const connectionId = connection.id;

  const shows: Record<string, unknown> = {
    "gemma4:31b": GEMMA_SHOW,
    "no-info": { capabilities: ["completion"] },
    "invalid-info": {
      capabilities: ["completion"],
      model_info: { "general.architecture": "gemma4", "gemma4.context_length": "262144" },
    },
  };

  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/v1/models")) {
      return Response.json({
        data: Object.keys(shows).map((id) => ({ id, object: "model" })),
      });
    }
    if (url.endsWith("/api/show")) {
      const rawBody = init?.body;
      const body = JSON.parse(typeof rawBody === "string" ? rawBody : "{}") as { model?: string };
      return Response.json(shows[body.model || ""] ?? { capabilities: [] });
    }
    return new Response("not found", { status: 404 });
  };

  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  const body = (await response.json()) as { models: Array<{ id: string }> };
  assert.equal(response.status, 200);

  const imported = await importManagedModels({
    providerId: "ollama-local",
    connectionId,
    mode: "sync",
    fetchedModels: body.models,
  });
  assert.equal(
    imported.syncedAvailableModels.find((model) => model.id === "gemma4:31b")?.inputTokenLimit,
    262144
  );
  assert.equal(
    imported.syncedAvailableModels.find((model) => model.id === "no-info")?.inputTokenLimit,
    undefined
  );
  assert.equal(
    imported.syncedAvailableModels.find((model) => model.id === "invalid-info")?.inputTokenLimit,
    undefined
  );

  const persisted = await modelsDb.getSyncedAvailableModelsForConnection(
    "ollama-local",
    connectionId
  );
  assert.equal(persisted.find((model) => model.id === "gemma4:31b")?.inputTokenLimit, 262144);

  const catalogResponse = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/v1/models")
  );
  const catalog = (await catalogResponse.json()) as {
    data: Array<{ id: string; context_length?: number }>;
  };
  const contextOf = (id: string) =>
    catalog.data.find((model) => model.id.endsWith(`/${id}`))?.context_length;

  assert.equal(contextOf("gemma4:31b"), 262144);
  assert.equal(contextOf("no-info"), 128000);
  assert.equal(contextOf("invalid-info"), 128000);
});

test("Ollama Cloud imports take the /api/show window instead of the generic 128k (#22994)", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "ollama-cloud",
    authType: "apikey",
    name: "Ollama Cloud test",
    apiKey: "cloud-key",
    isActive: true,
    testStatus: "active",
    priority: 1,
  });
  if (typeof connection.id !== "string") throw new Error("connection id missing");
  const connectionId = connection.id;

  const shows: Record<string, unknown> = {
    "deepseek-v4.1-flash:1214": {
      capabilities: ["completion", "thinking", "tools"],
      model_info: {
        "general.architecture": "deepseek_v41",
        "deepseek_v41.context_length": 1048576,
      },
    },
    "no-info": { capabilities: ["completion"] },
  };
  const showRequests: Array<{ url: string; model?: string; auth?: string | null }> = [];

  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url === "https://ollama.com/api/tags") {
      return Response.json({ models: Object.keys(shows).map((id) => ({ name: id, model: id })) });
    }
    if (url === "https://ollama.com/api/show") {
      const rawBody = init?.body;
      const body = JSON.parse(typeof rawBody === "string" ? rawBody : "{}") as { model?: string };
      showRequests.push({
        url,
        model: body.model,
        auth: new Headers(init?.headers).get("authorization"),
      });
      return Response.json(shows[body.model || ""] ?? { capabilities: [] });
    }
    return new Response("not found", { status: 404 });
  };

  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  const body = (await response.json()) as { models: Array<{ id: string }> };
  assert.equal(response.status, 200);
  assert.deepEqual(showRequests.map((request) => request.model).sort(), Object.keys(shows).sort());
  assert.ok(showRequests.every((request) => request.auth === "Bearer cloud-key"));

  await importManagedModels({
    providerId: "ollama-cloud",
    connectionId,
    mode: "sync",
    fetchedModels: body.models,
  });
  const persisted = await modelsDb.getSyncedAvailableModelsForConnection(
    "ollama-cloud",
    connectionId
  );
  assert.equal(
    persisted.find((model) => model.id === "deepseek-v4.1-flash:1214")?.inputTokenLimit,
    1048576
  );
  assert.equal(persisted.find((model) => model.id === "no-info")?.inputTokenLimit, undefined);

  const catalogResponse = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/v1/models")
  );
  const catalog = (await catalogResponse.json()) as {
    data: Array<{ id: string; context_length?: number }>;
  };
  const contextOf = (id: string) =>
    catalog.data.find((model) => model.id === `ollama-cloud/${id}`)?.context_length;
  assert.equal(contextOf("deepseek-v4.1-flash:1214"), 1048576);
});
