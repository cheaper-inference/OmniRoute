import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const network = installOfflineCatalogNetwork();

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-custom-node-prefix-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "custom-node-catalog-test-secret";

const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const launchSessions = await import("../../src/lib/db/launchSessions.ts");
const { viewHash } = await import("../../src/shared/launch/viewSelect.ts");
const aliasesDb = await import("../../src/lib/db/models/aliases.ts");
const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const modelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
const modelsRoute = await import("../../src/app/api/v1/models/handler.ts");

network.activate();

const NODE_ID = "openai-compatible-chat-550e8400-e29b-41d4-a716-446655440000";
const PREFIX = "infrex";
const EXPECTED_IDS = [
  `${PREFIX}/synced-model`,
  `${PREFIX}/custom-model`,
  `${PREFIX}/alias-backed-model`,
];

async function resetStorage(): Promise<void> {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  modelsCatalog.__resetCatalogBuilderRunsForTest();
  // Prefix semantics do not depend on synthesized auto/* models or live quota APIs.
  await settingsDb.updateSettings({ hideAutoCombos: true });
}

async function seedCustomNode(): Promise<void> {
  await providersDb.createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "Infrex",
    prefix: PREFIX,
    baseUrl: "https://proxy.example.com",
    chatPath: "/v1/chat/completions",
    modelsPath: "/v1/models",
  });
  const connection = await providersDb.createProviderConnection({
    provider: NODE_ID,
    authType: "apikey",
    name: "infrex-primary",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      baseUrl: "https://proxy.example.com",
      chatPath: "/v1/chat/completions",
      modelsPath: "/v1/models",
    },
  });

  await modelsDb.replaceSyncedAvailableModelsForConnection(
    NODE_ID,
    (connection as { id: string }).id,
    [{ id: "synced-model", source: "imported", supportedEndpoints: ["chat"] }]
  );
  await modelsDb.addCustomModel(NODE_ID, "custom-model", "Custom Model");
  await aliasesDb.setModelAlias("alias-backed-model", `${NODE_ID}/alias-backed-model`);
}

async function getCatalogIds(mode: "alias" | "canonical" | "dual"): Promise<string[]> {
  modelsCatalog.__resetCatalogBuilderRunsForTest();
  const response = await modelsRoute.GET(
    new Request(`http://localhost/api/v1/models?prefix=${mode}`)
  );
  const body = (await response.json()) as { data: Array<{ id: string }> };
  assert.equal(response.status, 200, JSON.stringify(body));
  return body.data.map((model) => model.id);
}

function assertCustomNodeModels(ids: string[]): void {
  const actualCustomNodeIds = ids.filter((id) => EXPECTED_IDS.includes(id)).sort();
  assert.deepEqual(
    actualCustomNodeIds,
    [...EXPECTED_IDS].sort(),
    `expected each custom node source exactly once in ${JSON.stringify(ids)}`
  );
  assert.equal(
    ids.some((id) => id.startsWith(`${NODE_ID}/`)),
    false,
    "catalog must not expose the internal provider node id"
  );
}

test.beforeEach(async () => {
  await resetStorage();
  await seedCustomNode();
});

test.after(async () => {
  try {
    await modelsCatalog.__flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, [], "catalog contracts must stay offline");
  } finally {
    try {
      core.resetDbInstance();
      apiKeysDb.resetApiKeyState();
      fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } finally {
      await network.restore();
    }
  }
});

test("alias mode exposes every custom node model under its configured prefix", async () => {
  assertCustomNodeModels(await getCatalogIds("alias"));
});

test("canonical mode keeps custom node models under their configured prefix", async () => {
  assertCustomNodeModels(await getCatalogIds("canonical"));
});

test("dual mode exposes each custom node model once under its configured prefix", async () => {
  assertCustomNodeModels(await getCatalogIds("dual"));
});

test("Codex Desktop prioritizes custom node rows beyond the bounded catalog", async () => {
  const builtIn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "catalog fixture",
    apiKey: "fixture-key",
    isActive: true,
    testStatus: "active",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "openai",
    (builtIn as { id: string }).id,
    Array.from({ length: 305 }, (_, i) => ({
      id: `fixture-${i}`,
      source: "imported",
      supportedEndpoints: ["chat"],
    }))
  );
  const home = os.homedir;
  os.homedir = () => TEST_DATA_DIR;
  try {
    const codexDir = path.join(TEST_DATA_DIR, ".codex");
    fs.mkdirSync(codexDir, { recursive: true });
    fs.writeFileSync(
      path.join(codexDir, "omniroute-catalog-template.json"),
      JSON.stringify({
        models: [{ slug: "gpt-5.5", visibility: "list", base_instructions: "fixture prompt" }],
      })
    );
    const standard = await getCatalogIds("alias");
    assert.ok(standard.indexOf(`${PREFIX}/synced-model`) >= 300);
    const response = await modelsRoute.GET(
      new Request("http://localhost/api/v1/models?prefix=alias&catalog=codex")
    );
    assert.equal(response.status, 200);
    const { models } = (await response.json()) as {
      models: Array<{ slug: string; visibility: string; base_instructions: string }>;
    };
    const listed = models.filter((model) => model.visibility === "list");
    assert.equal(listed.length, 300);
    assertCustomNodeModels(listed.map((model) => model.slug));
    assert.ok(listed.every((model) => standard.includes(model.slug)));
    assert.equal(
      listed.find((model) => model.slug === `${PREFIX}/synced-model`)?.base_instructions,
      "fixture prompt"
    );
    assert.deepEqual(await getCatalogIds("alias"), standard, "normal catalog order is unchanged");

    // Discovery filters and pagination still operate on the authorized OpenAI listing.
    const shortUrl = "http://localhost/api/v1/models?prefix=alias&kind=chat&limit=2";
    const short = (await (await modelsRoute.GET(new Request(shortUrl))).json()) as {
      data: Array<{ id: string }>;
    };
    const shortNative = (await (
      await modelsRoute.GET(new Request(`${shortUrl}&catalog=codex`))
    ).json()) as {
      models: Array<{ slug: string; visibility: string }>;
    };
    assert.deepEqual(
      shortNative.models.filter((m) => m.visibility === "list").map((m) => m.slug),
      short.data.map((m) => m.id)
    );

    // A launch view explicitly chooses its own model ordering, even beyond the cap.
    const parent = await apiKeysDb.createApiKey("catalog launch fixture", "test-machine");
    const viewless = launchSessions.createLaunchSession({
      parentKeyId: parent.id,
      parentCredential: parent.key,
      toolId: "codex",
    });
    const desktop = async (token: string, query = "") => {
      const result = await modelsRoute.GET(
        new Request(`http://localhost/api/v1/models?prefix=alias&catalog=codex${query}`, {
          headers: { authorization: `Bearer ${token}` },
        })
      );
      assert.equal(result.status, 200);
      const body = (await result.json()) as { models: Array<{ slug: string; visibility: string }> };
      return body.models.filter((m) => m.visibility === "list").map((m) => m.slug);
    };
    const parentRows = await desktop(parent.key);
    assertCustomNodeModels(parentRows);
    assert.deepEqual(await desktop(viewless.token), parentRows);
    assert.deepEqual(
      await desktop(viewless.token, "&kind=chat"),
      await desktop(parent.key, "&kind=chat")
    );
    const viewIds = [
      ...standard.filter((id) => /\/fixture-\d+$/.test(id)).slice(0, 300),
      `${PREFIX}/synced-model`,
    ];
    assert.equal(viewIds.length, 301);
    const { token } = launchSessions.createLaunchSession({
      parentKeyId: parent.id,
      parentCredential: parent.key,
      toolId: "codex",
      view: { ids: viewIds, hash: viewHash(viewIds) },
    });
    const launchResponse = await modelsRoute.GET(
      new Request("http://localhost/api/v1/models?prefix=alias&catalog=codex", {
        headers: { authorization: `Bearer ${token}` },
      })
    );
    assert.equal(launchResponse.status, 200);
    const launchBody = (await launchResponse.json()) as {
      models: Array<{ slug: string; visibility: string }>;
    };
    assert.deepEqual(
      launchBody.models.filter((m) => m.visibility === "list").map((m) => m.slug),
      viewIds.slice(0, 300)
    );
    assert.deepEqual(await desktop(token, "&kind=chat"), viewIds.slice(0, 300));
  } finally {
    os.homedir = home;
  }
});
