/**
 * Regression test (#23362) — built-in provider alias prefixes in custom model
 * ids must normalize to the bare upstream id on write and collapse at catalog
 * emission so they merge cleanly onto synced catalog rows without emitting
 * double-prefixed ghost entries.
 *
 * Distinct from compatible-provider nodes (#17334):
 * - Built-in providers with a distinct public alias (e.g. `tokenrouter` -> `trk`)
 *   have no `provider_nodes` row, so storing a pasted `trk/<upstream>` id used
 *   to persist verbatim, emit ghost `trk/trk/<upstream>` and
 *   `tokenrouter/trk/<upstream>` rows, and drop `supportsVision` / `custom`
 *   overlays from the real synced row.
 * - Self-aliased canonical providers (`nvidia` -> `nvidia`) whose upstream ids
 *   legitimately begin with the canonical provider name (`nvidia/nemotron-*`),
 *   and built-in providers whose registered upstream ids begin with their own
 *   alias (`freetheai` -> `fta`, upstream `fta/zai/glm-5.3`), must remain
 *   untouched.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-builtin-alias-23362-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "builtin-alias-23362-test-secret";

type CoreModule = typeof import("../../src/lib/db/core.ts");
type ProvidersDbModule = typeof import("../../src/lib/db/providers.ts");
type ModelsDbModule = typeof import("../../src/lib/db/models.ts");
type AliasesDbModule = typeof import("../../src/lib/db/models/aliases.ts");
type CatalogModule = typeof import("../../src/app/api/v1/models/catalog.ts");
type V1BetaModelsRouteModule = typeof import("../../src/app/api/v1beta/models/route.ts");
type ProviderModelsRouteModule = typeof import("../../src/app/api/provider-models/route.ts");
type NormalizationModule = typeof import("../../src/lib/providerModels/modelIdNormalization.ts");
type SseModelModule = typeof import("../../src/sse/services/model.ts");

let core: CoreModule;
let providersDb: ProvidersDbModule;
let modelsDb: ModelsDbModule;
let aliasesDb: AliasesDbModule;
let v1ModelsCatalog: CatalogModule;
let v1BetaModelsRoute: V1BetaModelsRouteModule;
let providerModelsRoute: ProviderModelsRouteModule;
let modelIdNormalization: NormalizationModule;
let sseModelService: SseModelModule;

const PROVIDER = "tokenrouter";
const ALIAS = "trk";
const MODEL_BARE = "deepseek/deepseek-v4.1-flash-1214-free";
const MODEL_PREFIXED = `${ALIAS}/${MODEL_BARE}`;
const MODEL_DOUBLE = `${ALIAS}/${ALIAS}/${MODEL_BARE}`;
const SIBLING_BARE = "deepseek/deepseek-v4.1-flash-1017-free";

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

async function seedTokenRouterWithSyncedModels() {
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "tokenrouter-conn",
    apiKey: "sk-tokenrouter-test",
    isActive: true,
    testStatus: "active",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(PROVIDER, conn.id, [
    {
      id: MODEL_BARE,
      name: MODEL_BARE,
      supportedEndpoints: ["chat"],
      supportedThinkingEfforts: ["low", "medium", "high"],
    },
    {
      id: SIBLING_BARE,
      name: SIBLING_BARE,
      supportedEndpoints: ["chat"],
    },
  ]);
  return conn;
}

test.before(async () => {
  core = await import("../../src/lib/db/core.ts");
  providersDb = await import("../../src/lib/db/providers.ts");
  modelsDb = await import("../../src/lib/db/models.ts");
  aliasesDb = await import("../../src/lib/db/models/aliases.ts");
  v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
  v1BetaModelsRoute = await import("../../src/app/api/v1beta/models/route.ts");
  providerModelsRoute = await import("../../src/app/api/provider-models/route.ts");
  modelIdNormalization = await import("../../src/lib/providerModels/modelIdNormalization.ts");
  sseModelService = await import("../../src/sse/services/model.ts");
  await resetStorage();
});

test.after(async () => {
  delete process.env.OMNIROUTE_API_KEY;
  if (core) core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("POST and PUT /api/provider-models strip a built-in provider's distinct alias prefix", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";

  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer sk-builtin-alias-mgmt",
  };

  const postRes = await providerModelsRoute.POST(
    new Request("http://localhost/api/provider-models", {
      method: "POST",
      headers,
      body: JSON.stringify({
        provider: PROVIDER,
        modelId: MODEL_PREFIXED,
        supportsVision: true,
      }),
    })
  );
  assert.equal(postRes.status, 200);

  const putRes = await providerModelsRoute.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers,
      body: JSON.stringify({
        provider: PROVIDER,
        modelId: `${ALIAS}/${ALIAS}/${SIBLING_BARE}`,
        supportsVision: true,
      }),
    })
  );
  assert.equal(putRes.status, 200);

  const stored = (await modelsDb.getCustomModels(PROVIDER)) as Array<{
    id: string;
    supportsVision?: boolean;
  }>;
  const storedIds = stored.map((m) => m.id);
  assert.ok(
    storedIds.includes(MODEL_BARE),
    `expected bare "${MODEL_BARE}", got ${JSON.stringify(storedIds)}`
  );
  assert.ok(
    storedIds.includes(SIBLING_BARE),
    `expected bare "${SIBLING_BARE}", got ${JSON.stringify(storedIds)}`
  );
  for (const id of storedIds) {
    assert.equal(
      id.startsWith(`${ALIAS}/`),
      false,
      `built-in alias prefix must not remain stored, got "${id}"`
    );
  }
});

test("catalog merges a legacy alias-prefixed custom row onto synced rows without ghost entries", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  // Simulate pre-existing live DB state from #23362: prefixed row stored verbatim
  // beside a bare sibling row.
  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_PREFIXED,
    MODEL_PREFIXED,
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    true
  );
  await modelsDb.addCustomModel(
    PROVIDER,
    SIBLING_BARE,
    SIBLING_BARE,
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    true
  );

  for (const prefixParam of ["alias", "dual", "canonical"] as const) {
    v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
    const response = await v1ModelsCatalog.getUnifiedModelsResponse(
      new Request(`http://localhost/api/v1/models?prefix=${prefixParam}`)
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as { data: Array<Record<string, unknown>> };
    const ids = body.data.map((m) => String(m.id));

    assert.equal(
      ids.includes(MODEL_DOUBLE),
      false,
      `[${prefixParam}] must not emit double-prefixed ghost "${MODEL_DOUBLE}"`
    );
    assert.equal(
      ids.includes(`${PROVIDER}/${MODEL_PREFIXED}`),
      false,
      `[${prefixParam}] must not emit canonical-plus-alias ghost "${PROVIDER}/${MODEL_PREFIXED}"`
    );

    if (prefixParam !== "canonical") {
      const aliasRow = body.data.find((m) => m.id === MODEL_PREFIXED);
      assert.ok(aliasRow, `[${prefixParam}] expected real row "${MODEL_PREFIXED}"`);
      assert.equal(aliasRow.root, MODEL_BARE);
      assert.equal(aliasRow.custom, true, `[${prefixParam}] real row must receive custom overlay`);
      const aliasCaps = aliasRow.capabilities as Record<string, unknown> | undefined;
      assert.equal(
        aliasCaps?.vision,
        true,
        `[${prefixParam}] real row must receive supportsVision overlay`
      );
      assert.deepEqual(
        aliasCaps?.effort_tiers,
        ["low", "medium", "high"],
        `[${prefixParam}] custom vision overlay must preserve synced capabilities`
      );
      assert.deepEqual(aliasRow.input_modalities, ["text", "image"]);
    }

    if (prefixParam === "dual" || prefixParam === "canonical") {
      const canonicalRow = body.data.find((m) => m.id === `${PROVIDER}/${MODEL_BARE}`);
      assert.ok(canonicalRow, `[${prefixParam}] expected canonical row`);
      assert.equal(canonicalRow.custom, true);
      const canonicalCaps = canonicalRow.capabilities as Record<string, unknown> | undefined;
      assert.equal(canonicalCaps?.vision, true);
      assert.deepEqual(canonicalCaps?.effort_tiers, ["low", "medium", "high"]);
      assert.deepEqual(canonicalRow.input_modalities, ["text", "image"]);
    }
  }
});

test("alias-backed entry for a built-in provider collapses a stacked alias prefix", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  await aliasesDb.setModelAlias("tr-flash", `${PROVIDER}/${MODEL_PREFIXED}`);

  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=alias")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };
  const ids = body.data.map((m) => String(m.id));

  assert.ok(ids.includes(MODEL_PREFIXED));
  assert.equal(ids.includes(MODEL_DOUBLE), false, "alias-backed entry must not emit ghost row");
});

test("canonical self-aliased ids (nvidia/*) and alias-namespaced upstream ids (freetheai fta/*) stay untouched", async () => {
  await resetStorage();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer sk-builtin-alias-mgmt",
  };

  // Self-aliased built-in provider: nvidia/nemotron-* is a legitimate upstream namespace.
  const nvPost = await providerModelsRoute.POST(
    new Request("http://localhost/api/provider-models", {
      method: "POST",
      headers,
      body: JSON.stringify({
        provider: "nvidia",
        modelId: "nvidia/nemotron-3-nano-30b-a3b",
      }),
    })
  );
  assert.equal(nvPost.status, 200);
  const nvStored = (await modelsDb.getCustomModels("nvidia")) as Array<{ id: string }>;
  assert.ok(
    nvStored.some((m) => m.id === "nvidia/nemotron-3-nano-30b-a3b"),
    `nvidia/ upstream id must stay verbatim, got ${JSON.stringify(nvStored.map((m) => m.id))}`
  );

  // Distinct-alias provider whose own upstream models legitimately start with `<alias>/`:
  // freetheai (alias `fta`) uses `fta/zai/glm-5.3` verbatim upstream.
  const ftaPost = await providerModelsRoute.POST(
    new Request("http://localhost/api/provider-models", {
      method: "POST",
      headers,
      body: JSON.stringify({
        provider: "freetheai",
        modelId: "fta/zai/glm-5.3",
      }),
    })
  );
  assert.equal(ftaPost.status, 200);
  const ftaStored = (await modelsDb.getCustomModels("freetheai")) as Array<{ id: string }>;
  assert.ok(
    ftaStored.some((m) => m.id === "fta/zai/glm-5.3"),
    `freetheai fta/ upstream id must stay verbatim, got ${JSON.stringify(ftaStored.map((m) => m.id))}`
  );

  // Distinct-alias provider whose upstream ids begin with the canonical provider name
  // (`llmtr/qwen3-8-27b`, alias `lt`): keep `llmtr/` intact while stripping `lt/`.
  const llmtrPost = await providerModelsRoute.POST(
    new Request("http://localhost/api/provider-models", {
      method: "POST",
      headers,
      body: JSON.stringify({
        provider: "llmtr",
        modelId: "lt/llmtr/qwen3-8-27b",
      }),
    })
  );
  assert.equal(llmtrPost.status, 200);
  const llmtrStored = (await modelsDb.getCustomModels("llmtr")) as Array<{ id: string }>;
  assert.ok(
    llmtrStored.some((m) => m.id === "llmtr/qwen3-8-27b"),
    `only distinct alias prefix lt/ should strip, preserving llmtr/, got ${JSON.stringify(llmtrStored.map((m) => m.id))}`
  );
});

test("DELETE /api/provider-models removes a built-in model whether addressed bare or alias-prefixed", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const auth = { Authorization: "Bearer sk-builtin-alias-mgmt" };

  await modelsDb.addCustomModel(PROVIDER, MODEL_BARE, MODEL_BARE, "manual");
  const del = await providerModelsRoute.DELETE(
    new Request(
      `http://localhost/api/provider-models?provider=${encodeURIComponent(PROVIDER)}&model=${encodeURIComponent(MODEL_PREFIXED)}`,
      { method: "DELETE", headers: auth }
    )
  );
  assert.equal(del.status, 200);
  assert.equal(((await del.json()) as { removed: boolean }).removed, true);
  assert.deepEqual(await modelsDb.getCustomModels(PROVIDER), []);
});

test("PATCH hide and /v1beta/models resolve built-in alias-prefixed ids cleanly", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer sk-builtin-alias-mgmt",
  };

  // Legacy alias-prefixed custom row must merge onto the synced /v1beta/models row
  // instead of creating `models/tokenrouter/trk/...`.
  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_PREFIXED,
    "DeepSeek V4.1 Flash",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    { inputTokenLimit: 262144 }
  );
  const betaRes = await v1BetaModelsRoute.GET(new Request("http://localhost/api/v1beta/models"));
  assert.equal(betaRes.status, 200);
  const betaBody = (await betaRes.json()) as { models: Array<Record<string, unknown>> };
  const betaNames = betaBody.models.map((m) => String(m.name));
  assert.equal(
    betaNames.includes(`models/${PROVIDER}/${MODEL_PREFIXED}`),
    false,
    `/v1beta/models must not emit alias-prefixed ghost row, got ${JSON.stringify(betaNames)}`
  );
  const betaRow = betaBody.models.find((m) => m.name === `models/${PROVIDER}/${MODEL_BARE}`);
  assert.ok(betaRow, "/v1beta/models must include the real synced row");
  assert.equal(betaRow.inputTokenLimit, 262144, "/v1beta/models must apply custom overlay");

  // PATCH hide addressed by alias-prefixed id hides the real synced row.
  const patchRes = await providerModelsRoute.PATCH(
    new Request(
      `http://localhost/api/provider-models?provider=${encodeURIComponent(PROVIDER)}&modelId=${encodeURIComponent(MODEL_PREFIXED)}`,
      { method: "PATCH", headers, body: JSON.stringify({ isHidden: true }) }
    )
  );
  assert.equal(patchRes.status, 200);
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
  const afterHide = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=alias")
  );
  const afterBody = (await afterHide.json()) as { data: Array<Record<string, unknown>> };
  assert.equal(
    afterBody.data.some((m) => m.id === MODEL_PREFIXED),
    false,
    "PATCH hide by alias-prefixed id must suppress the synced row"
  );
});

test("resolveBuiltInAliasPrefix and stripStoredModelPrefix guardrails", () => {
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("tokenrouter"), "trk");
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("trk"), "trk");
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("llmtr"), "lt");
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("nvidia"), null);
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("freetheai"), null);
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix("testplain"), null);
  assert.equal(modelIdNormalization.resolveBuiltInAliasPrefix(""), null);

  assert.equal(
    modelIdNormalization.stripStoredModelPrefix("trk/deepseek/m", {
      alias: "trk",
      providerId: "tokenrouter",
      canonicalProviderId: "tokenrouter",
    }),
    "deepseek/m"
  );
  assert.equal(
    modelIdNormalization.stripStoredModelPrefix("fta/zai/glm-5.3", {
      alias: "fta",
      providerId: "freetheai",
      canonicalProviderId: "freetheai",
    }),
    "fta/zai/glm-5.3"
  );
  assert.equal(
    modelIdNormalization.stripStoredModelPrefix("nvidia/nemotron-3-nano-30b-a3b", {
      alias: "nvidia",
      providerId: "nvidia",
      canonicalProviderId: "nvidia",
    }),
    "nvidia/nemotron-3-nano-30b-a3b"
  );
});

test("synced canonical row uses bareModelId so prefixed synced and custom rows merge into one", async () => {
  await resetStorage();
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "tokenrouter-prefixed-sync",
    apiKey: "sk-tokenrouter-test",
    isActive: true,
    testStatus: "active",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(PROVIDER, conn.id, [
    {
      id: MODEL_PREFIXED,
      name: MODEL_BARE,
      supportedEndpoints: ["chat"],
    },
  ]);
  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_PREFIXED,
    MODEL_BARE,
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    true
  );

  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=canonical")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };
  const tokenRouterRows = body.data.filter(
    (m) => m.owned_by === PROVIDER && String(m.id).includes(MODEL_BARE)
  );
  assert.deepEqual(
    tokenRouterRows.map((m) => m.id),
    [`${PROVIDER}/${MODEL_BARE}`],
    `expected a single merged canonical row, got ${JSON.stringify(tokenRouterRows.map((m) => m.id))}`
  );
  assert.equal(tokenRouterRows[0].custom, true);
  assert.equal(
    (tokenRouterRows[0].capabilities as Record<string, unknown> | undefined)?.vision,
    true
  );
});

test("PUT reconciles a legacy alias-prefixed custom row so clearing supportsVision leaves one bare row", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer sk-builtin-alias-mgmt",
  };

  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_PREFIXED,
    "Operator Custom Name",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    { inputTokenLimit: 131072 },
    true
  );

  const putRes = await providerModelsRoute.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers,
      body: JSON.stringify({
        provider: PROVIDER,
        modelId: MODEL_PREFIXED,
        supportsVision: null,
      }),
    })
  );
  assert.equal(putRes.status, 200);

  const stored = (await modelsDb.getCustomModels(PROVIDER)) as Array<Record<string, unknown>>;
  assert.deepEqual(
    stored.map((m) => m.id),
    [MODEL_BARE],
    `expected legacy row reconciled to one bare row, got ${JSON.stringify(stored.map((m) => m.id))}`
  );
  assert.equal(stored[0].name, "Operator Custom Name", "other metadata must be preserved");
  assert.equal(stored[0].inputTokenLimit, 131072, "token limit metadata must be preserved");
  assert.equal(stored[0].supportsVision, undefined, "supportsVision must be cleared");

  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
  const catalogRes = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=alias")
  );
  const catalogBody = (await catalogRes.json()) as { data: Array<Record<string, unknown>> };
  const row = catalogBody.data.find((m) => m.id === MODEL_PREFIXED);
  assert.ok(row);
  assert.equal(
    (row.capabilities as Record<string, unknown> | undefined)?.vision,
    undefined,
    "cleared vision override must not remain active from a stale legacy row"
  );
});

test("PATCH reconciles a legacy hidden alias-prefixed custom row when unhiding", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer sk-builtin-alias-mgmt",
  };

  await modelsDb.addCustomModel(PROVIDER, MODEL_PREFIXED, "Hidden Legacy Model", "manual");
  await modelsDb.updateCustomModel(PROVIDER, MODEL_PREFIXED, { isHidden: true });

  const patchRes = await providerModelsRoute.PATCH(
    new Request(
      `http://localhost/api/provider-models?provider=${encodeURIComponent(PROVIDER)}&modelId=${encodeURIComponent(MODEL_PREFIXED)}`,
      { method: "PATCH", headers, body: JSON.stringify({ isHidden: false }) }
    )
  );
  assert.equal(patchRes.status, 200);
  const patchBody = (await patchRes.json()) as { ok: boolean; updated: number };
  assert.equal(patchBody.ok, true);
  assert.equal(patchBody.updated, 1, "unhiding a legacy hidden row must count as 1 update");

  const stored = (await modelsDb.getCustomModels(PROVIDER)) as Array<Record<string, unknown>>;
  assert.deepEqual(
    stored.map((m) => m.id),
    [MODEL_BARE],
    `expected legacy hidden row migrated to bare id, got ${JSON.stringify(stored.map((m) => m.id))}`
  );
  assert.equal(stored[0].isHidden, false);
  assert.equal(stored[0].name, "Hidden Legacy Model");

  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
  const v1Res = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=alias")
  );
  const v1Body = (await v1Res.json()) as { data: Array<Record<string, unknown>> };
  assert.ok(
    v1Body.data.some((m) => m.id === MODEL_PREFIXED),
    "unhidden model must appear in /v1/models"
  );

  const betaRes = await v1BetaModelsRoute.GET(new Request("http://localhost/api/v1beta/models"));
  const betaBody = (await betaRes.json()) as { models: Array<Record<string, unknown>> };
  assert.ok(
    betaBody.models.some((m) => m.name === `models/${PROVIDER}/${MODEL_BARE}`),
    "unhidden model must appear in /v1beta/models"
  );
});

test("DELETE reconciles a legacy alias-prefixed custom row when addressed bare without deleting the synced row", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  process.env.OMNIROUTE_API_KEY = "sk-builtin-alias-mgmt";
  const auth = { Authorization: "Bearer sk-builtin-alias-mgmt" };

  await modelsDb.addCustomModel(PROVIDER, MODEL_PREFIXED, "Legacy Prefixed Custom", "manual");

  const del = await providerModelsRoute.DELETE(
    new Request(
      `http://localhost/api/provider-models?provider=${encodeURIComponent(PROVIDER)}&model=${encodeURIComponent(MODEL_BARE)}`,
      { method: "DELETE", headers: auth }
    )
  );
  assert.equal(del.status, 200);
  assert.equal(((await del.json()) as { removed: boolean }).removed, true);
  assert.deepEqual(
    await modelsDb.getCustomModels(PROVIDER),
    [],
    "legacy alias-prefixed custom row must be removed when deleted by bare id"
  );
  const synced = (await modelsDb.getSyncedAvailableModels(PROVIDER)) as Array<{ id: string }>;
  assert.ok(
    synced.some((m) => m.id === MODEL_BARE),
    "deleting the legacy custom overlay must leave the synced row intact"
  );
});

test("/v1beta/models collapses a legacy alias-prefixed synced row and merges it with a bare custom row", async () => {
  await resetStorage();
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "tokenrouter-v1beta-prefixed-sync",
    apiKey: "sk-tokenrouter-test",
    isActive: true,
    testStatus: "active",
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(PROVIDER, conn.id, [
    {
      id: MODEL_PREFIXED,
      name: MODEL_BARE,
      supportedEndpoints: ["chat"],
    },
  ]);
  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_BARE,
    "DeepSeek Custom Overlay",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    { inputTokenLimit: 262144 }
  );

  const betaRes = await v1BetaModelsRoute.GET(new Request("http://localhost/api/v1beta/models"));
  assert.equal(betaRes.status, 200);
  const betaBody = (await betaRes.json()) as { models: Array<Record<string, unknown>> };
  const matching = betaBody.models.filter((m) => String(m.name).includes(MODEL_BARE));
  assert.deepEqual(
    matching.map((m) => m.name),
    [`models/${PROVIDER}/${MODEL_BARE}`],
    `expected a single normalized /v1beta/models entry, got ${JSON.stringify(matching.map((m) => m.name))}`
  );
  assert.equal(matching[0].inputTokenLimit, 262144);
});

test("getModelInfo attaches runtime metadata from a legacy alias-prefixed custom row", async () => {
  await resetStorage();
  await seedTokenRouterWithSyncedModels();
  await modelsDb.addCustomModel(
    PROVIDER,
    MODEL_PREFIXED,
    "Legacy Responses Model",
    "manual",
    "responses",
    ["chat"],
    "openai-responses",
    {},
    true
  );

  for (const addressed of [MODEL_PREFIXED, `${PROVIDER}/${MODEL_BARE}`]) {
    const info = await sseModelService.getModelInfo(addressed);
    assert.equal(info.provider, PROVIDER, `[${addressed}] provider`);
    assert.equal(info.model, MODEL_BARE, `[${addressed}] model`);
    assert.equal(
      info.apiFormat,
      "responses",
      `[${addressed}] expected legacy custom row apiFormat`
    );
    assert.equal(
      info.targetFormat,
      "openai-responses",
      `[${addressed}] expected legacy custom row targetFormat`
    );
    assert.equal(
      info.supportsVision,
      true,
      `[${addressed}] expected legacy custom row supportsVision`
    );
  }
});
