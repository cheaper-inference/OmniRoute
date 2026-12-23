import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const network = installOfflineCatalogNetwork();
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-persistent-catalog-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "persistent-catalog-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
network.activate();

test.after(async () => {
  try {
    await catalog.__flushCatalogBackgroundRefreshForTest();
  } finally {
    try {
      core.resetDbInstance();
      fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } finally {
      await network.restore();
    }
  }
});

test("catalog advertises direct and combo Persistent capabilities from actual connections", async () => {
  await settingsDb.updateSettings({ hideAutoCombos: true });
  const openai = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "api_key",
    name: "persistent-openai",
    apiKey: "sk-openai-test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  assert.ok(openai?.id);
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "persistent-codex-oauth",
    accessToken: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const appServer = await providersDb.createProviderConnection({
    provider: "codex-app-server",
    authType: "none",
    name: "persistent-codex-app-server",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      codexAppServerUrl: "ws://127.0.0.1:1456",
      codexAppServerToken: "token-123",
    },
  });
  assert.ok(appServer?.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection("codex-app-server", appServer.id, [
    {
      id: "gpt-6.3-astra",
      name: "GPT-6.3 Astra",
      supportsThinking: true,
      supportedThinkingEfforts: ["low", "medium", "high", "max", "persistent"],
    },
  ]);

  await combosDb.createCombo({
    name: "persistent-mixed",
    strategy: "priority",
    models: ["codex/gpt-6.3-astra", "openai/gpt-5", "openai/gpt-6.3-astra"],
  });
  await combosDb.createCombo({
    name: "persistent-openai-astra",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  });
  await combosDb.createCombo({
    name: "persistent-app-server",
    strategy: "priority",
    models: ["codex-app-server/gpt-6.3-astra"],
  });
  await combosDb.createCombo({
    name: "persistent-none",
    strategy: "priority",
    models: ["openai/gpt-5"],
  });

  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };
  assert.equal(response.status, 200, JSON.stringify(body).slice(0, 500));
  const byId = (id: string) => body.data.find((item) => item.id === id);
  const caps = (item: Record<string, unknown> | undefined) =>
    (item?.capabilities ?? {}) as Record<string, unknown>;

  const directOpenAI = byId("openai/gpt-6.3-astra");
  assert.ok(directOpenAI, "direct OpenAI Astra row must be listed");
  assert.equal(caps(directOpenAI).supportsPersistent, true);
  assert.equal(caps(directOpenAI).persistentTransport, "openai-responses");

  const directOpenAIOther = body.data.find(
    (item) =>
      typeof item.id === "string" &&
      item.id.startsWith("openai/") &&
      item.id !== "openai/gpt-6.3-astra"
  );
  assert.ok(directOpenAIOther, "another direct OpenAI row must exist");
  assert.notEqual(caps(directOpenAIOther).supportsPersistent, true);

  const directAppServer = body.data.find(
    (item) =>
      typeof item.id === "string" &&
      item.id.includes("gpt-6.3-astra") &&
      item.owned_by === "codex-app-server"
  );
  assert.ok(directAppServer, "synced codex-app-server Astra row must be listed");
  assert.equal(caps(directAppServer).supportsPersistent, true);
  assert.equal(caps(directAppServer).persistentTransport, "codex-app-server");

  const mixed = byId("persistent-mixed");
  assert.ok(mixed);
  assert.equal(caps(mixed).supportsPersistent, true);
  assert.equal(caps(mixed).persistentTransport, "openai-responses");

  const openaiOnly = byId("persistent-openai-astra");
  assert.ok(openaiOnly);
  assert.equal(caps(openaiOnly).supportsPersistent, true);
  assert.equal(caps(openaiOnly).persistentTransport, "openai-responses");

  const appServerCombo = byId("persistent-app-server");
  assert.ok(appServerCombo);
  assert.equal(caps(appServerCombo).supportsPersistent, true);
  assert.equal(caps(appServerCombo).persistentTransport, "codex-app-server");

  const none = byId("persistent-none");
  assert.ok(none);
  assert.equal(caps(none).supportsPersistent, false);
  assert.match(String(caps(none).persistentUnavailableReason), /Persistent/i);

  await providersDb.deleteProviderConnection(openai.id);
  const expiredOpenAI = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "api_key",
    name: "persistent-openai-expired",
    apiKey: "sk-openai-expired",
    isActive: true,
    testStatus: "expired",
    providerSpecificData: {},
  });
  assert.ok(expiredOpenAI?.id);
  const expiredResponse = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  const expiredBody = (await expiredResponse.json()) as {
    data: Array<Record<string, unknown>>;
  };
  assert.equal(expiredResponse.status, 200);
  const expiredById = (id: string) => expiredBody.data.find((item) => item.id === id);
  const expiredCombo = expiredById("persistent-openai-astra");
  assert.ok(expiredCombo);
  assert.equal(caps(expiredCombo).supportsPersistent, false);
  assert.match(String(caps(expiredCombo).persistentUnavailableReason), /No active|Persistent/i);
  const expiredDirect = expiredById("openai/gpt-6.3-astra");
  if (expiredDirect) {
    assert.equal(caps(expiredDirect).supportsPersistent, false);
    assert.match(String(caps(expiredDirect).persistentUnavailableReason), /No active|Persistent/i);
  }

  await providersDb.deleteProviderConnection(appServer.id);
  const excludedAppServer = await providersDb.createProviderConnection({
    provider: "codex-app-server",
    authType: "none",
    name: "persistent-codex-app-server-excluded",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      codexAppServerUrl: "ws://127.0.0.1:1457",
      codexAppServerToken: "token-456",
      excludedModels: ["gpt-6.3-astra"],
    },
  });
  assert.ok(excludedAppServer?.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "codex-app-server",
    excludedAppServer.id,
    [
      {
        id: "gpt-6.3-astra",
        name: "GPT-6.3 Astra",
        supportsThinking: true,
        supportedThinkingEfforts: ["low", "medium", "high", "max", "persistent"],
      },
    ]
  );
  const excludedResponse = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  const excludedBody = (await excludedResponse.json()) as {
    data: Array<Record<string, unknown>>;
  };
  assert.equal(excludedResponse.status, 200);
  const excludedCombo = excludedBody.data.find((item) => item.id === "persistent-app-server");
  assert.ok(excludedCombo);
  assert.equal(caps(excludedCombo).supportsPersistent, false);
});
