/**
 * #20065: the provider dashboard's "Not in live catalog" flag must decide authority with
 * the same rule and inputs as the dispatch gate (src/sse/services/model.ts::lookupModelMeta
 * → getActiveSyncedCatalog with custom rows included). Before the fix the dashboard read
 * GET /api/synced-available-models, which builds its catalog WITHOUT custom rows, so a
 * provider whose live catalog held only operator custom rows was authoritative at
 * runtime (built-ins rejected) but not on the dashboard (no flag).
 *
 * Every case drives the real route + the real merge the page uses, and compares each
 * built-in row's flag with what getModelInfo answers for the same model.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { normalizeModelCatalogSource } from "@/shared/utils/modelCatalogSearch";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-20065-parity-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "live-catalog-parity-20065-secret";
process.env.OMNIROUTE_DISABLE_THINKING_LEVEL_VARIANTS = "false";

const core = await import("../../src/lib/db/core.ts");
const { setFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { addCustomModel, getCustomModels, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { getActiveSyncedCatalog } = await import("../../src/lib/db/models/activeSyncedCatalog.ts");
const { GET } = await import("../../src/app/api/synced-available-models/route.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { mergeProviderModelListing } =
  await import("../../src/lib/providers/mergeProviderModelListing.ts");
const { readLiveCatalogGate } = await import("../../src/lib/providers/liveCatalogAdmission.ts");

const PROVIDER = "deepseek";
const CONNECTION_ID = "deepseek-parity-20065";
const REGISTRY = [
  { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro" },
  { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash" },
  { id: "deepseek-flash", name: "DeepSeek V4.1 Flash" },
];

type RouteBody = {
  authoritative: boolean;
  models: Array<{ id: string }>;
  liveCatalog?: unknown;
};

async function seedConnection(
  syncedRows: Array<string | { id: string; supportedInApi: boolean }>,
  syncedAt = new Date().toISOString(),
  provider = PROVIDER
) {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  const connectionId = provider === PROVIDER ? CONNECTION_ID : `${provider}-parity-20065`;
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections (id, provider, is_active, created_at, updated_at)
     VALUES (?, ?, 1, ?, ?)`
  ).run(connectionId, provider, now, now);
  await replaceSyncedAvailableModelsForConnection(
    provider,
    connectionId,
    syncedRows.map((row) => {
      const model = typeof row === "string" ? { id: row } : row;
      return { ...model, name: model.id, source: "imported" as const };
    })
  );
  db.prepare("UPDATE provider_connections SET synced_models_at = ? WHERE id = ?").run(
    syncedAt,
    connectionId
  );
}

/** What the provider page renders: route payload → useProviderModels → merge. */
async function dashboardListing(provider = PROVIDER, registryModels = REGISTRY) {
  const response = await GET(
    new Request(`http://localhost/api/synced-available-models?provider=${provider}`)
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as RouteBody;
  const custom = (await getCustomModels(provider)) as Array<{ id: string; source?: string }>;
  const models = mergeProviderModelListing({
    providerId: provider,
    registryModels,
    syncedModels: body.models,
    syncedCatalogAuthoritative: body.authoritative === true,
    liveCatalog: readLiveCatalogGate(body.liveCatalog),
    customModels: custom.map((model) => ({
      ...model,
      source: normalizeModelCatalogSource(model.source) === "imported" ? "imported" : "custom",
    })),
  });
  return { body, models };
}

async function runtimeRejects(modelId: string): Promise<boolean> {
  const info = (await getModelInfo(`${PROVIDER}/${modelId}`)) as { errorType?: string };
  return info.errorType === "model_not_found";
}

/** For every listed built-in row: flagged on the dashboard ⇔ rejected at dispatch. */
type ListedRow = { id: string; source?: string; liveCatalogMissing?: unknown };

async function assertFlagsMatchRuntime(models: ListedRow[]): Promise<ListedRow[]> {
  const builtIns = models.filter((model) => model.source === "system");
  for (const model of builtIns) {
    const flagged = model.liveCatalogMissing === true;
    assert.equal(flagged, await runtimeRejects(model.id), `flag/runtime mismatch: ${model.id}`);
  }
  return builtIns;
}

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await updateSettings({ requireLogin: false });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("live catalog with only custom rows: dashboard authority equals the runtime's", async () => {
  await seedConnection([]);
  await addCustomModel(PROVIDER, "deepseek-v4-pro", "My V4 Pro");

  const runtimeCatalog = await getActiveSyncedCatalog(PROVIDER);
  assert.equal(runtimeCatalog.authoritative, true, "runtime gates on the custom-only catalog");

  const { body, models } = await dashboardListing();
  assert.equal(body.authoritative, false, "listing authority (custom rows excluded) unchanged");
  assert.deepEqual(body.models, [], "listing still excludes custom rows");
  assert.equal(readLiveCatalogGate(body.liveCatalog)?.authoritative, runtimeCatalog.authoritative);

  // Which rows are listed does not change: every built-in stays, plus the custom row.
  assert.deepEqual(
    models.map((model) => model.id).sort(),
    REGISTRY.map((model) => model.id).sort()
  );
  const builtIns = await assertFlagsMatchRuntime(models);
  assert.deepEqual(
    builtIns.filter((model) => model.liveCatalogMissing === true).map((model) => model.id),
    ["deepseek-v4-flash", "deepseek-flash"]
  );
});

test("normal live catalog with built-ins: listing and runtime unchanged", async () => {
  await seedConnection(["deepseek-flash", "deepseek-v4-pro"]);

  const { body, models } = await dashboardListing();
  assert.equal(body.authoritative, true);
  assert.equal(readLiveCatalogGate(body.liveCatalog)?.authoritative, true);
  // Authoritative listing stays exclusive: the retired built-in is not listed at all.
  assert.deepEqual(models.map((model) => model.id).sort(), ["deepseek-flash", "deepseek-v4-pro"]);
  assert.equal(
    models.some((model) => model.liveCatalogMissing === true),
    false
  );
  assert.equal(await runtimeRejects("deepseek-v4-flash"), true);
  assert.equal(await runtimeRejects("deepseek-v4-pro"), false);
});

test("non-authoritative (stale) live catalog: no missing flags, runtime fails open", async () => {
  await seedConnection(["deepseek-flash"], "2000-01-01T00:00:00.000Z");
  await addCustomModel(PROVIDER, "deepseek-v4-pro", "My V4 Pro");

  assert.equal((await getActiveSyncedCatalog(PROVIDER)).authoritative, false);
  const { body, models } = await dashboardListing();
  assert.equal(readLiveCatalogGate(body.liveCatalog)?.authoritative, false);
  // Static coverage stays listed (deepseek-v4-pro is the operator's custom row).
  assert.deepEqual(
    models.map((model) => model.id).sort(),
    REGISTRY.map((model) => model.id).sort()
  );
  const builtIns = await assertFlagsMatchRuntime(models);
  assert.deepEqual(
    builtIns.map((model) => model.id),
    ["deepseek-v4-flash", "deepseek-flash"]
  );
  assert.equal(
    models.some((model) => model.liveCatalogMissing === true),
    false
  );
});

test("a generated Claude effort variant is admitted through its authoritative live base", async () => {
  const provider = "cheaperinference";
  const base = "claude-haiku-4.5";
  const variant = `${base}-high`;
  await seedConnection([], undefined, provider);
  // The custom base is in the authoritative runtime catalog. The dashboard's
  // separate listing catalog excludes custom rows, so it retains the built-ins.
  await addCustomModel(provider, base, "Claude Haiku 4.5");

  const { body, models } = await dashboardListing(provider, [{ id: variant, name: variant }]);
  const gate = readLiveCatalogGate(body.liveCatalog);
  assert.equal(body.authoritative, false);
  assert.equal(gate?.authoritative, true);
  assert.deepEqual(gate?.modelIds, [base]);

  const info = await getModelInfo(`${provider}/${variant}`);
  assert.equal(info.errorType, undefined, info.errorMessage);
  assert.equal(info.provider, provider);
  assert.equal(info.model, base);
  assert.equal(info.resolvedThinkingEffort, "high");
  const row = models.find((model) => model.id === variant);
  assert.equal(row?.source, "system");
  assert.equal(row?.liveCatalogMissing, undefined);

  setFeatureFlagOverride("OMNIROUTE_DISABLE_THINKING_LEVEL_VARIANTS", "true");
  const disabled = await dashboardListing(provider, [{ id: variant, name: variant }]);
  assert.equal(disabled.models.find((model) => model.id === variant)?.liveCatalogMissing, true);
  assert.equal((await getModelInfo(`${provider}/${variant}`)).errorType, "model_not_found");
});

test("only chat-verified Cheaper Inference batch ids are admitted, even with a stale catalog", async () => {
  const provider = "cheaperinference";
  const batchOnly = "fixture-batch";
  const chatVerified = "fixture-chat-batch";
  await seedConnection(
    [{ id: chatVerified, supportedInApi: true }],
    "2000-01-01T00:00:00.000Z",
    provider
  );

  const { body, models } = await dashboardListing(
    provider,
    [batchOnly, chatVerified].map((id) => ({ id, name: id }))
  );
  assert.equal(readLiveCatalogGate(body.liveCatalog)?.authoritative, false);
  assert.equal((await getModelInfo(`${provider}/${batchOnly}`)).errorType, "model_not_found");
  const verifiedInfo = await getModelInfo(`${provider}/${chatVerified}`);
  assert.equal(verifiedInfo.errorType, undefined, verifiedInfo.errorMessage);
  assert.equal(verifiedInfo.provider, provider);
  assert.deepEqual(
    models.map((model) => [model.id, model.source, model.liveCatalogMissing]),
    [
      [batchOnly, "system", true],
      [chatVerified, "system", undefined],
    ]
  );
});
