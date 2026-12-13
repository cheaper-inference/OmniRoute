import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { getSettledModelCatalogRouteResponse } from "../_setup/modelCatalogFixture.ts";

await import("../_helpers/offlineCatalogDiscovery.ts");

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const providers = await import("../../src/lib/db/providers.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const settings = await import("../../src/lib/db/settings.ts");
const combos = await import("../../src/lib/db/combos.ts");
const models = await import("../../src/lib/db/models.ts");

const groqModelRoot = "catalog-base-fixture-model";
const groqModelId = `groq/${groqModelRoot}`;

async function seedGroqConnection(excludedModels: string[] = []) {
  const connection = await providers.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Catalog cache fixture",
    apiKey: "groq-fixture-key",
    providerSpecificData: { excludedModels },
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof connection?.id === "string");
  await models.replaceSyncedAvailableModelsForConnection("groq", connection.id, [
    { id: groqModelRoot, name: groqModelRoot, supportedEndpoints: ["chat"] },
  ]);
  return connection.id;
}

async function readCatalog(
  key: string,
  query = "",
  headers: Record<string, string> = {},
  options?: Parameters<typeof catalog.getUnifiedModelsResponse>[2]
) {
  const response = await getSettledModelCatalogRouteResponse(catalog, () =>
    catalog.getUnifiedModelsResponse(
      new Request(`http://127.0.0.1/v1/models${query}`, {
        headers: { authorization: `Bearer ${key}`, ...headers },
      }),
      {},
      options
    )
  );
  assert.equal(response.status, 200, await response.clone().text());
  return (await response.json()) as {
    data: Array<{ id: string; owned_by: string }>;
    models?: unknown[];
  };
}

test.after(() => {
  apiKeys.resetApiKeyState();
  core.resetDbInstance();
});

test("the shared catalog keeps Qoder image eligibility without retaining credentials", async (t) => {
  await settings.updateSettings({ hideAutoCombos: true });
  const fakePat = "pt-catalog-fixture-only";
  const fakeSession = "qoder-catalog-fixture-session";
  const imageId = "qoder/imagegen";
  const seedPat = (name: string, apiKey: string, providerSpecificData = {}) =>
    providers.createProviderConnection({
      provider: "qoder",
      authType: "apikey",
      name,
      apiKey,
      providerSpecificData,
      isActive: true,
      testStatus: "active",
    });
  const excluded = await seedPat("Excluded image PAT", fakePat, {
    excludedModels: [imageId],
    sessionToken: fakeSession,
  });
  assert.ok(typeof excluded?.id === "string");
  const eligible = await seedPat("Eligible image PAT", "pt-eligible-fixture");
  assert.ok(typeof eligible?.id === "string");
  t.after(async () => {
    await providers.deleteProviderConnection(String(excluded.id));
    await providers.deleteProviderConnection(String(eligible.id));
  });

  const deniedKey = await apiKeys.createApiKey("Excluded Qoder image", "catalog-base-test", [], {
    allowedConnections: [excluded.id],
  });
  const allowedKey = await apiKeys.createApiKey("Allowed Qoder image", "catalog-base-test", [], {
    allowedConnections: [eligible.id],
  });
  const before = catalog.getCatalogBaseBuildCountForTests();
  assert.ok(!(await readCatalog(deniedKey.key)).data.some(({ id }) => id === imageId));
  assert.ok((await readCatalog(allowedKey.key)).data.some(({ id }) => id === imageId));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);

  const serialized = catalog.__serializeCachedCatalogBasesForTest();
  assert.ok(serialized.includes(imageId), "the cache must hold the built image catalog");
  const retained = [fakePat, fakeSession].filter((credential) => serialized.includes(credential));
  t.diagnostic(`Qoder fixture credentials retained by the base: ${retained.length}`);
  assert.equal(retained.length, 0, "the cached base must not retain Qoder credentials");
});

test("Codex, configured-only, and combos-only listings share one base", async (t) => {
  const comboName = "catalog-base-fixture-combo";
  const connectionId = await seedGroqConnection([comboName]);
  await combos.createCombo({
    name: comboName,
    strategy: "priority",
    models: [{ model: groqModelId, providerId: "groq" }],
  });
  // Read both views under one settings generation, as management does when the setting is on.
  await settings.updateSettings({ exposeCombosOnly: true, hideAutoCombos: true });
  t.after(async () => {
    await settings.updateSettings({ exposeCombosOnly: false });
    await combos.deleteComboByName(comboName);
    await providers.deleteProviderConnection(connectionId);
  });
  const { key } = await apiKeys.createApiKey("Catalog variants", "catalog-base-test");
  const allModels = { ignoreExposeCombosOnly: true };
  const before = catalog.getCatalogBaseBuildCountForTests();
  const builds = () => catalog.getCatalogBaseBuildCountForTests() - before;

  const normal = await readCatalog(key, "", {}, allModels);
  const afterNormal = builds();
  const codex = await readCatalog(key, "", { originator: "codex_cli_rs" }, allModels);
  const afterCodex = builds();
  const configured = await readCatalog(key, "?configuredOnly=true", {}, allModels);
  const afterConfigured = builds();
  const combosOnly = await readCatalog(key);
  const afterCombos = builds();

  assert.ok(normal.data.some(({ id }) => id === groqModelId));
  assert.equal(normal.models, undefined);
  assert.deepEqual(codex.models, []);
  assert.deepEqual(
    codex.data.map(({ id }) => id),
    normal.data.map(({ id }) => id)
  );
  assert.deepEqual(
    configured.data.map(({ id }) => id),
    normal.data.filter(({ id }) => id !== comboName).map(({ id }) => id)
  );
  assert.deepEqual(
    combosOnly.data.map(({ id }) => id),
    [comboName]
  );
  const lists = { normal, codex, configured, combosOnly };
  for (const [name, { data }] of Object.entries(lists)) {
    const digest = createHash("sha256")
      .update(JSON.stringify(data.map(({ id }) => id)))
      .digest("hex");
    t.diagnostic(`${name}: ${data.length} model IDs, sha256=${digest}`);
  }
  const buildCounts = [afterNormal, afterCodex, afterConfigured, afterCombos];
  t.diagnostic(`Cumulative base builds: ${buildCounts.join(", ")}`);
  assert.deepEqual(buildCounts, [1, 1, 1, 1]);
});

test("a failed settings read builds a request-local base before the operator-filtered build", async (t) => {
  const setSettingsReader = catalog.__setCatalogSettingsReaderForTest;
  assert.equal(
    typeof setSettingsReader,
    "function",
    "the core settings reader must support injection"
  );
  t.after(() => setSettingsReader(null));
  // Empty settings enable the auto-combo path, which may try live Groq discovery.
  const offlineFetch = globalThis.fetch;
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url === "https://api.groq.com/openai/v1/models") return new Response(null, { status: 503 });
    return offlineFetch(input, init);
  });

  await seedGroqConnection();
  await settings.updateSettings({ blockedProviders: ["groq"], hideAutoCombos: false });
  const fallbackKey = await apiKeys.createApiKey("Catalog settings failure", "catalog-base-test");
  const normalKey = await apiKeys.createApiKey("Catalog settings recovered", "catalog-base-test");
  catalog.__resetCatalogBuilderRunsForTest();
  const before = catalog.getCatalogBaseBuildCountForTests();
  let failedReads = 0;
  setSettingsReader(async () => {
    failedReads++;
    throw new Error("Catalog settings fixture read failure");
  });

  const fallback = await readCatalog(fallbackKey.key);
  assert.equal(failedReads, 1);
  assert.ok(fallback.data.some(({ id }) => id === groqModelId));
  assert.equal(catalog.getCatalogBaseBuildCountForTests() - before, 1);
  assert.equal(catalog.__serializeCachedCatalogBasesForTest(), "[]");

  // A distinct API key bypasses the serialized response cache but can share the base.
  setSettingsReader(null);
  const recovered = await readCatalog(normalKey.key);
  assert.ok(!recovered.data.some(({ id }) => id === groqModelId));
  const totalBuilds = catalog.getCatalogBaseBuildCountForTests() - before;
  assert.equal(totalBuilds, 2);
  t.diagnostic(`Base builds: 1 after the failed settings read, ${totalBuilds} after recovery`);
});
