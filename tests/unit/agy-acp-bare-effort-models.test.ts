/**
 * A bare-effort id on an authoritative ACP catalog.
 *
 * `agy models` lists only `-high|medium|low|xhigh` variants, and the CLI takes
 * the base id plus `--effort`, so a caller that lets its own harness pick the
 * effort sends the bare id. The live-catalog guard must accept it instead of
 * answering "not available in the active live catalog".
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-bare-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "agy-bare-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");

const PROVIDER = "agy-acp";
const CONNECTION_ID = "agy-bare-test-connection";

async function seedLiveCatalog(ids: string[]): Promise<void> {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections
       (id, provider, auth_type, provider_specific_data, is_active, created_at, updated_at)
     VALUES (?, ?, 'none', ?, 1, ?, ?)`
  ).run(
    CONNECTION_ID,
    PROVIDER,
    JSON.stringify({ agyHome: "aaaaaaaa", agyStorage: "file" }),
    now,
    now
  );
  await replaceSyncedAvailableModelsForConnection(
    PROVIDER,
    CONNECTION_ID,
    ids.map((id) => ({ id, name: id, source: "imported" }))
  );
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the suffixed live ids themselves resolve (sanity)", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high", "gemini-4-hydrogen-medium"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen-high");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
});

test("a bare id resolves when the live catalog lists only its effort variants", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high", "gemini-4-hydrogen-medium"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
});

test("provider inference accepts a bare ACP model even without the HTTP default effort", async () => {
  await seedLiveCatalog(["gemini-4-carbon-high"]);
  const { reconcileProvidersWithActiveSyncedCatalog } =
    await import("../../src/lib/db/models/activeSyncedCatalog.ts");
  for (const id of ["gemini-4-carbon", "agy-acp/gemini-4-carbon"]) {
    const result = await reconcileProvidersWithActiveSyncedCatalog([PROVIDER], id);
    assert.deepEqual(result.providers, [PROVIDER]);
  }
  const unavailable = await reconcileProvidersWithActiveSyncedCatalog(
    [PROVIDER],
    "gemini-4-carbon-low"
  );
  assert.deepEqual(unavailable.excludedProviders, [PROVIDER]);
});

test("a missing ACP family reports availability without inferring a billing restriction", async () => {
  await seedLiveCatalog(["claude-sonnet-5-5-high"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen");
  assert.equal(resolved.errorType, "model_not_found");
  assert.doesNotMatch(
    resolved.errorMessage,
    /paid-plan restriction|reports it disabled|account's live catalog/
  );
  assert.match(resolved.errorMessage, /claude-sonnet-5-5-high/);
});

test("the previous sign-in's catalog cannot establish ACP availability", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const stale = await createProviderConnection({
    provider: PROVIDER,
    authType: "none",
    name: "Unverified",
    providerSpecificData: { agyHome: "invalid!" },
  });
  await replaceSyncedAvailableModelsForConnection(PROVIDER, String(stale.id), [
    { id: "gemini-4-neon-high", name: "Stale", offeredByAccount: true },
  ]);
  const resolved = await getModelInfo("agy-acp/gemini-4-neon-high");
  assert.equal(resolved.errorType, "model_not_found");
});

test("an unusable ACP profile cannot supply a fallback catalog or a provider match", async () => {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { getActiveSyncedCatalog, getAllActiveSyncedModels } =
    await import("../../src/lib/db/models/activeSyncedCatalog.ts");
  const models = await import("../../src/lib/db/models.ts");
  for (const agyHome of ["invalid!", ""]) {
    const row = await createProviderConnection({
      provider: PROVIDER,
      authType: "none",
      name: agyHome || "Missing home",
      providerSpecificData: { agyHome, agyStorage: "file" },
    });
    await replaceSyncedAvailableModelsForConnection(PROVIDER, String(row.id), [
      { id: "stale-cli-only", name: "Old profile", offeredByAccount: true },
    ]);
  }
  for (const includeCustom of [false, true]) {
    assert.deepEqual(await getActiveSyncedCatalog(PROVIDER, includeCustom), {
      authoritative: false,
      models: [],
    });
  }
  assert.equal((await getAllActiveSyncedModels())[PROVIDER], undefined);
  assert.deepEqual(await models.getSyncedAvailableModels(PROVIDER), []);
  assert.deepEqual(await models.getSyncedAvailableModelsByConnection(PROVIDER), {});
  assert.equal((await models.getAllSyncedAvailableModels())[PROVIDER], undefined);
  assert.deepEqual(await models.getActiveProvidersWithSyncedModel("stale-cli-only"), []);

  await seedLiveCatalog(["stale-cli-only"]);
  assert.deepEqual(await models.getActiveProvidersWithSyncedModel("stale-cli-only"), [PROVIDER]);
  assert.equal((await models.getAllSyncedAvailableModels())[PROVIDER][0].name, "stale-cli-only");
});

test("an HTTP catalog cannot make a model appear in the dedicated ACP pool", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const http = await createProviderConnection({ provider: "agy", authType: "oauth", name: "HTTP" });
  await replaceSyncedAvailableModelsForConnection("agy", String(http.id), [
    { id: "gemini-4-neon-high", name: "HTTP only" },
  ]);
  const resolved = await getModelInfo("agy-acp/gemini-4-neon-high");
  assert.equal(resolved.errorType, "model_not_found");
  assert.match(resolved.errorMessage, /only offers: gemini-4-hydrogen-high/);
});

test("an id the account never had lists what the account does offer", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const resolved = await getModelInfo("agy-acp/made-up-model");
  assert.equal(resolved.errorType, "model_not_found");
  assert.match(resolved.errorMessage, /only offers: gemini-4-hydrogen-high/);
});

test("all five bare effort selectors resolve against their own registered live tiers", async () => {
  const selectors = [
    "gemini-4-hydrogen",
    "gemini-4-carbon",
    "gemini-4-neon",
    "claude-opus-5-5",
    "claude-sonnet-5-5",
  ];
  await seedLiveCatalog(selectors.map((id) => `${id}-high`));
  for (const id of selectors) {
    const resolved = await getModelInfo(`agy-acp/${id}`);
    assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
    assert.equal(resolved.model, id);
  }
});

test("an unregistered tier cannot enable a bare effort selector", async () => {
  await seedLiveCatalog(["gemini-4-carbon-xhigh"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-carbon");
  assert.equal(resolved.errorType, "model_not_found");
});

test("an active ACP transport remains eligible alone and after the first declared sibling", async () => {
  const model = "gemini-4-neon-high";
  await seedLiveCatalog([model]);
  const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
  const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
  invalidateDbCache("connections");
  assert.equal((await getModelInfoCore(model, null)).provider, PROVIDER);

  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections (id, provider, is_active, created_at, updated_at)
     VALUES (?, ?, 1, ?, ?)`
    )
    .run("primary", "antigravity", now, now);
  invalidateDbCache("connections");
  const both = await getModelInfoCore(model, null);
  assert.equal(both.provider, "antigravity");
  assert.deepEqual((both as Record<string, unknown>).failoverTargets, [`${PROVIDER}/${model}`]);
  assert.equal((await getModelInfoCore(`${PROVIDER}/${model}`, null)).provider, PROVIDER);
});
