import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { getSettledModelCatalogResponse } from "../_setup/modelCatalogFixture.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-shared-catalog-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const providers = await import("../../src/lib/db/providers.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");

const models = await import("../../src/lib/db/models.ts");
const settings = await import("../../src/lib/db/settings.ts");
const dbSettings = await import("../../src/lib/db/databaseSettings.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");
const { invalidateModelCatalogCache } = await import("../../src/lib/db/readCache.ts");
const launchSessions = await import("../../src/lib/db/launchSessions.ts");
const { viewHash } = await import("../../src/shared/launch/viewSelect.ts");
const groups = await import("../../src/lib/db/quotaGroups.ts");
const pools = await import("../../src/lib/db/quotaPools.ts");
const { syncQuotaCombos } = await import("../../src/lib/quota/quotaCombos.ts");
const { isQuotaModelName } = await import("../../src/lib/quota/quotaModelNaming.ts");

const modelA = "groq/shared-base-alpha";
const modelB = "groq/shared-base-bravo";
let alphaConnection: string;
let bravoConnection: string;

async function seedGroqModel(model: string) {
  const root = model.split("/")[1];
  const { id } = await providers.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: root,
    apiKey: `groq-test-key-${root}`,
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof id === "string");
  await models.replaceSyncedAvailableModelsForConnection("groq", id, [
    { id: root, name: root, supportedEndpoints: ["chat"] },
  ]);
  return id;
}

async function readCatalog(key: string) {
  const response = await getSettledModelCatalogResponse(
    catalog,
    new Request("http://127.0.0.1/v1/models", {
      headers: { authorization: `Bearer ${key}` },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  const body = JSON.parse(text) as { data: Array<{ id: string }> };
  return { text, ids: body.data.map((model) => model.id) };
}

test.before(async () => {
  aiHordeImageCatalog.setFetch(async () => Response.json([]));
  await aiHordeImageCatalog.ensureFresh();
  await settings.updateSettings({ hideAutoCombos: true, hideNoThinkVariants: true });
  alphaConnection = await seedGroqModel(modelA);
  bravoConnection = await seedGroqModel(modelB);
});

test.after(() => {
  apiKeys.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("startup warms one base that the first authenticated request reuses with a password set", async (t) => {
  const previousPassword = process.env.INITIAL_PASSWORD;
  process.env.INITIAL_PASSWORD = "shared-catalog-test";
  t.after(() => {
    if (previousPassword === undefined) delete process.env.INITIAL_PASSWORD;
    else process.env.INITIAL_PASSWORD = previousPassword;
  });
  const request = new Request("http://127.0.0.1/v1/models");
  assert.equal((await catalog.getUnifiedModelsResponse(request)).status, 401);

  assert.equal(
    typeof catalog.warmUnifiedModelsCatalogBase,
    "function",
    "startup needs a base warmer"
  );
  await catalog.warmUnifiedModelsCatalogBase();
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), 1);

  const key = await apiKeys.createApiKey("New catalog key", "shared-catalog-test");
  assert.ok((await readCatalog(key.key)).ids.includes(modelA));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), 1);
});

test("cold and warm catalogs preserve disjoint key scopes in both call orders", async () => {
  assert.notEqual(alphaConnection, bravoConnection);
  const alpha = await apiKeys.createApiKey("Alpha only", "shared-catalog-test", [], {
    modelAccessMode: "restricted",
    allowedModels: [modelA],
    allowedConnections: [alphaConnection],
  });
  const bravo = await apiKeys.createApiKey("Bravo only", "shared-catalog-test", [], {
    modelAccessMode: "restricted",
    allowedModels: [modelB],
    allowedConnections: [bravoConnection],
  });
  const unrestricted = await apiKeys.createApiKey("Unrestricted", "shared-catalog-test");

  for (const order of [
    [alpha, bravo],
    [bravo, alpha],
  ]) {
    invalidateModelCatalogCache();
    const before = catalog.getCatalogBaseBuildCountForTests();
    const [first, second] = order;
    const firstResult = await readCatalog(first.key);
    const secondResult = await readCatalog(second.key);
    assert.deepEqual(
      firstResult.ids.filter((id) => [modelA, modelB].includes(id)),
      first.allowedModels
    );
    assert.deepEqual(
      secondResult.ids.filter((id) => [modelA, modelB].includes(id)),
      second.allowedModels
    );
    assert.equal((await readCatalog(first.key)).text, firstResult.text);
    assert.equal((await readCatalog(second.key)).text, secondResult.text);
    const full = await readCatalog(unrestricted.key);
    assert.ok(full.ids.includes(modelA));
    assert.ok(full.ids.includes(modelB));
    assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
  }

  invalidateModelCatalogCache();
  const before = catalog.getCatalogBaseBuildCountForTests();
  const [first, second] = await Promise.all([readCatalog(alpha.key), readCatalog(bravo.key)]);
  assert.ok(first.ids.includes(modelA));
  assert.ok(!first.ids.includes(modelB));
  assert.ok(second.ids.includes(modelB));
  assert.ok(!second.ids.includes(modelA));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
});

test("discovery mirrors are scoped by key in both cold and warm call orders", async (t) => {
  const previousValue = process.env.EXPOSE_CC_DISCOVERY_ALIASES;
  process.env.EXPOSE_CC_DISCOVERY_ALIASES = "1";
  t.after(() => {
    if (previousValue === undefined) delete process.env.EXPOSE_CC_DISCOVERY_ALIASES;
    else process.env.EXPOSE_CC_DISCOVERY_ALIASES = previousValue;
  });
  const normal = await apiKeys.createApiKey("Discovery mirrors", "shared-catalog-test");
  const optedOut = await apiKeys.createApiKey("No discovery mirrors", "shared-catalog-test");
  assert.ok(await apiKeys.updateApiKeyPermissions(optedOut.id, { allowCcDiscoveryAliases: false }));
  const isMirror = (id: string) => id.startsWith("claude/");

  for (const order of [
    [optedOut, normal],
    [normal, optedOut],
  ]) {
    invalidateModelCatalogCache();
    const before = catalog.getCatalogBaseBuildCountForTests();
    const [first, second] = order;
    const firstResult = await readCatalog(first.key);
    const secondResult = await readCatalog(second.key);
    const [withMirrors, withoutMirrors] =
      first === normal ? [firstResult, secondResult] : [secondResult, firstResult];
    assert.ok(withMirrors.ids.some(isMirror));
    assert.deepEqual(
      withoutMirrors.ids,
      withMirrors.ids.filter((id) => !isMirror(id))
    );
    assert.equal((await readCatalog(first.key)).text, firstResult.text);
    assert.equal((await readCatalog(second.key)).text, secondResult.text);
    assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
  }
});

test("a key that disables automatic combos still shares the normal catalog base", async (t) => {
  await settings.updateSettings({ hideAutoCombos: false });
  t.after(() => settings.updateSettings({ hideAutoCombos: true }));
  const normal = await apiKeys.createApiKey("Auto combos", "shared-catalog-test");
  const optedOut = await apiKeys.createApiKey("No auto combos", "shared-catalog-test");
  assert.ok(await apiKeys.updateApiKeyPermissions(optedOut.id, { allowAutoCombos: false }));

  const before = catalog.getCatalogBaseBuildCountForTests();
  const withoutAuto = await readCatalog(optedOut.key);
  const withAuto = await readCatalog(normal.key);
  const isAuto = (id: string) => id === "auto" || id.startsWith("auto/");
  assert.ok(withAuto.ids.some(isAuto));
  assert.deepEqual(
    withoutAuto.ids,
    withAuto.ids.filter((id) => !isAuto(id))
  );
  assert.equal((await readCatalog(optedOut.key)).text, withoutAuto.text);
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
});

test("quota callers never build a base or change the normal listing, in either call order", async () => {
  const group = groups.createGroup("Shared catalog test");
  const { id } = await providers.createProviderConnection({
    provider: "glm",
    authType: "apikey",
    name: "shared-catalog-quota",
    apiKey: "glm-test-key",
    isActive: true,
  });
  assert.ok(typeof id === "string");
  const pool = pools.createPool({
    connectionId: id,
    name: group.name,
    groupId: group.id,
  });
  await syncQuotaCombos(pool.id);
  const quota = await apiKeys.createApiKey("Quota-only", "shared-catalog-test");
  assert.ok(await apiKeys.updateApiKeyPermissions(quota.id, { allowedQuotas: [pool.id] }));
  const normal = await apiKeys.createApiKey("Normal", "shared-catalog-test");

  const before = catalog.getCatalogBaseBuildCountForTests();
  const quotaFirst = await readCatalog(quota.key);
  assert.ok(quotaFirst.ids.length > 0);
  assert.ok(quotaFirst.ids.every(isQuotaModelName));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before);
  const normalSecond = await readCatalog(normal.key);
  assert.ok(normalSecond.ids.includes(modelA));
  assert.ok(!normalSecond.ids.some(isQuotaModelName));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
  assert.equal((await readCatalog(quota.key)).text, quotaFirst.text);

  invalidateModelCatalogCache();
  assert.deepEqual((await readCatalog(normal.key)).ids, normalSecond.ids);
  assert.deepEqual((await readCatalog(quota.key)).ids, quotaFirst.ids);
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 2);
});

test("a launch view shares the parent's base and preserves view order in both call orders", async () => {
  const parent = await apiKeys.createApiKey("Launcher parent", "shared-catalog-test");
  const ids = [modelB, modelA];
  const { token } = launchSessions.createLaunchSession({
    parentKeyId: parent.id,
    parentCredential: parent.key,
    toolId: "opencode",
    view: { ids, hash: viewHash(ids) },
  });

  for (const order of [
    [token, parent.key],
    [parent.key, token],
  ]) {
    invalidateModelCatalogCache();
    const before = catalog.getCatalogBaseBuildCountForTests();
    const [first, second] = order;
    const firstResult = await readCatalog(first);
    const secondResult = await readCatalog(second);
    const [view, full] =
      first === token ? [firstResult, secondResult] : [secondResult, firstResult];
    assert.deepEqual(view.ids, ids);
    assert.ok(full.ids.includes(modelA) && full.ids.includes(modelB));
    assert.ok(full.ids.length > ids.length);
    assert.equal((await readCatalog(first)).text, firstResult.text);
    assert.equal((await readCatalog(second)).text, secondResult.text);
    assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
  }
});

test("a provider write invalidates the base and the next response includes the new model", async () => {
  const key = await apiKeys.createApiKey("Catalog edits", "shared-catalog-test");
  const oldCatalog = await readCatalog(key.key);
  const before = catalog.getCatalogBaseBuildCountForTests();
  const newId = "groq/shared-base-charlie";
  assert.ok(!oldCatalog.ids.includes(newId));

  await seedGroqModel(newId);
  assert.ok((await readCatalog(key.key)).ids.includes(newId));
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);
});

test("a new key rebuilds the base once the configured TTL has elapsed", async (t) => {
  const first = await apiKeys.createApiKey("Before TTL", "shared-catalog-test");
  const second = await apiKeys.createApiKey("Within TTL", "shared-catalog-test");
  const third = await apiKeys.createApiKey("After TTL", "shared-catalog-test");
  const { cache } = dbSettings.getUserDatabaseSettings();
  dbSettings.updateDatabaseSettings({ cache: { ...cache, modelCatalogCacheTtlMs: 500 } });
  t.after(() => dbSettings.updateDatabaseSettings({ cache }));
  t.mock.timers.enable({ apis: ["Date"] });
  const before = catalog.getCatalogBaseBuildCountForTests();

  await readCatalog(first.key);
  t.mock.timers.tick(499);
  await readCatalog(second.key);
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 1);

  t.mock.timers.tick(1);
  await readCatalog(third.key);
  assert.equal(catalog.getCatalogBaseBuildCountForTests(), before + 2);
});
