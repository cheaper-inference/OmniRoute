import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-copied-node-models-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function connect(provider: string, baseUrl?: string): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider,
    name: provider,
    authType: "apikey",
    apiKey: `key-${provider}`,
    isActive: true,
    testStatus: "active",
    ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}),
  });
  return String(connection.id);
}

test("#24104 the public list hides copied node models and the provider keeps them", async () => {
  const node = "openai-compatible-chat-550e8400-e29b-41d4-a716-446655440000";
  await providersDb.createProviderNode({
    id: node,
    type: "openai-compatible",
    name: "Qwen direct",
    prefix: "qwen",
    baseUrl: "https://proxy.example.com",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(node, await connect(node), [
    { id: "qwen3-32b", name: "Qwen3 32B" },
  ]);
  // Another router behind a node uses names of its own, and they can match a node here.
  const router = "openai-compatible-chat-550e8400-e29b-41d4-a716-446655440001";
  await providersDb.createProviderNode({
    id: router,
    type: "openai-compatible",
    name: "Second router",
    prefix: "peerbox",
    baseUrl: "https://router.example.com",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(router, await connect(router), [
    { id: "qwen/qwen3-32b", name: "Qwen3 32B" },
  ]);
  const ollama = await connect("ollama-cloud");
  const local = await connect("lm-studio", "http://127.0.0.1:1234/v1");
  const listed = [
    { id: "qwen/qwen3-32b", name: "Qwen3 32B" },
    { id: "qwen/qwen3-8b", name: "Qwen3 8B" },
  ];
  for (const [providerId, connectionId] of [
    ["ollama-cloud", ollama],
    ["lm-studio", local],
  ]) {
    await importManagedModels({ providerId, connectionId, mode: "sync", fetchedModels: listed });
    const saved = await modelsDb.getSyncedAvailableModelsForConnection(providerId, connectionId);
    assert.deepEqual(saved.map((model) => model.id).sort(), listed.map((model) => model.id).sort());
  }

  // The name of a node must not stop a self-hosted server from serving its own model.
  const selected = await getProviderCredentials("lm-studio", null, null, "qwen/qwen3-32b");
  assert.equal((selected as { connectionId?: string } | null)?.connectionId, local);

  const response = await getUnifiedModelsResponse(new Request("http://localhost/v1/models"));
  const { data } = (await response.json()) as { data: Array<{ id: string }> };
  const ids = data.map((model) => model.id);
  assert.ok(ids.includes("qwen/qwen3-32b"), "the node still lists its own model");
  assert.ok(!ids.includes("ollamacloud/qwen/qwen3-32b"), "the copied row is hidden");
  assert.ok(ids.includes("ollamacloud/qwen/qwen3-8b"), "a model the node does not list stays");
  assert.ok(ids.includes("peerbox/qwen/qwen3-32b"), "a node keeps the rows of its own upstream");
});
