import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-effort-catalog-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_PLUGINS_DIR = path.join(dataDir, "plugins");
process.env.API_KEY_SECRET = "synthetic-agy-effort-catalog";
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const outbound = test.mock.method(globalThis, "fetch", async () =>
  Response.json({ error: "Catalog tests use only local discovery fixtures" }, { status: 404 })
);
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createLaunchSession, setLaunchSessionView } =
  await import("../../src/lib/db/launchSessions.ts");
const { viewHash } = await import("../../src/shared/launch/viewSelect.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const {
  addCustomModel,
  removeCustomModel,
  replaceSyncedAvailableModelsForConnection,
  setModelIsHidden,
} = await import("../../src/lib/db/models.ts");
const { __resetCatalogBuilderRunsForTest } =
  await import("../../src/app/api/v1/models/catalogCache.ts");
const { GET } = await import("../../src/app/api/v1/models/route.ts");
const { findPublishedModel } = await import("../../src/lib/db/apiKeys/publishedModelLookup.ts");
const { setModelCapabilityOverride, removeModelCapabilityOverride } =
  await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { appendAgyEffortFamilies } = await import("../../src/app/api/v1/models/catalogAgyEffort.ts");
const { finalizeCatalogResponse } = await import("../../src/app/api/v1/models/catalogResponse.ts");

const FAMILY_FLAG = "ANTIGRAVITY_EFFORT_FAMILY_ROUTING";
const NEON = "gemini-4-neon";
const CARBON = "gemini-4-carbon";
const neon = `agy/${NEON}`;
const carbon = `agy/${CARBON}`;

type Row = {
  id: string;
  root: string;
  parent: string | null;
  name?: string;
  owned_by: string;
  context_length?: number;
  capabilities?: { effort_tiers?: string[] };
};

async function publicCatalog(query = "", key?: string): Promise<Row[]> {
  __resetCatalogBuilderRunsForTest();
  const response = await GET(
    new Request(`http://localhost/v1/models${query}`, {
      headers: key ? { Authorization: `Bearer ${key}` } : {},
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  return (await response.json()).data;
}

function entry(rows: Row[], id: string): Row {
  const matches = rows.filter((m) => m.id === id);
  assert.equal(matches.length, 1, `Expected one catalog row for ${id}`);
  return matches[0];
}

async function seed(
  provider: string,
  name: string,
  models: string[],
  options: { isActive?: boolean; excludedModels?: string[] } = {}
): Promise<string> {
  const connection = await createProviderConnection({
    provider,
    name,
    authType: "oauth",
    email: `${name}@example.test`,
    accessToken: "synthetic-token",
    isActive: options.isActive ?? true,
    testStatus: "active",
    providerSpecificData: { excludedModels: options.excludedModels },
  });
  assert.ok(connection);
  const { id } = connection;
  assert.ok(typeof id === "string");
  await replaceSyncedAvailableModelsForConnection(
    provider,
    id,
    models.map((model) => ({
      id: model,
      name: `Discovery ${model}`,
      source: "imported",
      inputTokenLimit: 24000,
    }))
  );
  return id;
}

let lowConnection: string;
let highConnection: string;
let ideConnection: string;

test.before(async () => {
  await updateSettings({ hideAutoCombos: true });
  lowConnection = await seed("agy", "low", [`${NEON}-low`, `${CARBON}-low`]);
  highConnection = await seed("agy", "high", [`${NEON}-high`, `${CARBON}-high`]);
  await seed("agy", "inactive", [`${NEON}-medium`], { isActive: false });
  await seed("agy", "excluded", [`${NEON}-xhigh`, `${CARBON}-medium`], {
    excludedModels: [`${NEON}-xhigh`, `agy/${CARBON}`],
  });
  ideConnection = await seed("antigravity", "ide", [`${NEON}-medium`, `${CARBON}-xhigh`]);
});

test.beforeEach(() => {
  process.env[FAMILY_FLAG] = "1";
  process.env.ANTIGRAVITY_CLIENT_EFFORT_MODELS = "0";
  process.env.ANTIGRAVITY_EFFORT_TIER_SELECTION = "0";
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  assert.equal(outbound.mock.callCount(), 0);
});

test("only AGY discovery supplies virtual families and existing exact rows keep their metadata", async () => {
  const rows = await publicCatalog("?prefix=dual");
  for (const [id, root] of [
    [neon, NEON],
    [carbon, CARBON],
  ]) {
    const base = entry(rows, id);
    assert.equal(base.owned_by, "agy");
    assert.equal(base.root, root);
    assert.equal(base.parent, null);
    assert.deepEqual(base.capabilities?.effort_tiers, ["low", "high"]);
  }
  assert.equal(entry(rows, `${neon}-low`).root, `${NEON}-low`);
  assert.equal(entry(rows, `${neon}-low`).name, "Gemini 4 Neon (Low)");
  assert.equal(entry(rows, `${neon}-low`).context_length, 24000);
  assert.ok(!rows.some((row) => [`antigravity/${NEON}`, `antigravity/${CARBON}`].includes(row.id)));
});

test("an operator reasoning_efforts override cannot advertise undiscovered tiers", async () => {
  assert.ok(
    setModelCapabilityOverride(`antigravity/${NEON}`, "reasoning_efforts", [
      "low",
      "medium",
      "high",
    ])
  );
  try {
    const exact = ["low", "high"].map((tier) => ({
      id: `${neon}-${tier}`,
      object: "model",
      owned_by: "agy",
      root: `${NEON}-${tier}`,
      capabilities: {},
    }));
    const rows = await appendAgyEffortFamilies([], exact, { isBaseHidden: () => false, key: null });
    const response = await finalizeCatalogResponse(
      new Request("http://localhost/v1/models"),
      rows,
      () => undefined,
      {}
    );
    const listed: Row[] = (await response.json()).data;
    assert.deepEqual(entry(listed, neon).capabilities?.effort_tiers, ["low", "high"]);
  } finally {
    removeModelCapabilityOverride(`antigravity/${NEON}`, "reasoning_efforts");
  }
});

test("unset and off keep the upstream catalog and published-model lookup", async (t) => {
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  delete process.env[FAMILY_FLAG];
  const upstream = await publicCatalog("?prefix=dual");
  assert.ok(!upstream.some((row) => row.id === neon || row.id === carbon));
  assert.equal(entry(upstream, `${neon}-low`).name, "Gemini 4 Neon (Low)");
  assert.equal(await findPublishedModel("agy", NEON), null);
  process.env[FAMILY_FLAG] = "0";
  assert.deepEqual(await publicCatalog("?prefix=dual"), upstream);
  assert.equal(await findPublishedModel("agy", NEON), null);
});

test("either existing effort mode takes precedence over family routing", async () => {
  for (const flag of ["ANTIGRAVITY_CLIENT_EFFORT_MODELS", "ANTIGRAVITY_EFFORT_TIER_SELECTION"]) {
    process.env[flag] = "true";
    // The existing mode may publish its own rows; family routing must add nothing on top.
    const withFamily = await publicCatalog();
    process.env[FAMILY_FLAG] = "0";
    assert.deepEqual(withFamily, await publicCatalog());
    process.env[FAMILY_FLAG] = "1";
    assert.equal(await findPublishedModel("agy", NEON), null);
    process.env[flag] = "0";
  }
});

test("non-public-model lookup publishes virtual AGY families only from AGY discovery", async () => {
  assert.deepEqual(await findPublishedModel("agy", NEON), {
    providerId: "agy",
    publishedModelId: NEON,
  });
  assert.equal(await findPublishedModel("antigravity", NEON), null);
  assert.equal(await findPublishedModel("agy", "gemini-4-other"), null);
});

test("configuredOnly and model/connection permissions narrow virtual tiers", async () => {
  const key = await createApiKey("restricted AGY catalog", "catalog-tests", [], {
    modelAccessMode: "restricted",
    allowedModels: [neon, carbon, `${neon}-low`, `${neon}-high`, `${carbon}-low`],
    allowedConnections: [lowConnection],
  });
  const query = "?prefix=canonical&configuredOnly=true";
  let rows = await publicCatalog(query, key.key);
  assert.deepEqual(entry(rows, neon).capabilities?.effort_tiers, ["low"]);
  assert.deepEqual(entry(rows, carbon).capabilities?.effort_tiers, ["low"]);
  await updateApiKeyPermissions(key.id, { forcedModel: neon });
  rows = await publicCatalog(query, key.key);
  assert.deepEqual(
    rows.map((row) => row.id),
    [neon]
  );
  assert.deepEqual(entry(rows, neon).capabilities?.effort_tiers, ["low"]);
  await updateApiKeyPermissions(key.id, {
    forcedModel: null,
    blockedModels: [`${neon}-low`, carbon],
  });
  rows = await publicCatalog(query, key.key);
  assert.ok(!rows.some((row) => row.id === neon || row.id === carbon));
  await updateApiKeyPermissions(key.id, {
    blockedModels: [],
    allowedConnections: [highConnection],
  });
  rows = await publicCatalog(query, key.key);
  assert.deepEqual(entry(rows, neon).capabilities?.effort_tiers, ["high"]);
  assert.ok(!rows.some((row) => row.id === carbon));
  await updateApiKeyPermissions(key.id, { allowedConnections: [ideConnection] });
  rows = await publicCatalog(query, key.key);
  assert.ok(!rows.some((row) => row.id === neon || row.id === carbon));
});

test("a launch session lists only the IDs in its view, including selected virtual families", async () => {
  const { id, key } = await createApiKey("launch parent", "catalog-tests");
  const { session, token } = createLaunchSession({
    parentKeyId: id,
    parentCredential: key,
    toolId: "opencode",
  });
  const ids = [`${neon}-low`, carbon];
  setLaunchSessionView(session.id, { hash: viewHash(ids), ids });
  assert.deepEqual(
    (await publicCatalog("", token)).map((row) => row.id),
    ids
  );
});

test("synthetic families honor base hidden/deny settings and exact tier visibility/pricing gates", async () => {
  try {
    setModelIsHidden("agy", NEON, true);
    setModelIsHidden("agy", `${CARBON}-high`, true);
    let rows = await publicCatalog();
    assert.ok(!rows.some((row) => row.id === neon || row.id === `${carbon}-high`));
    assert.equal(entry(rows, `${neon}-low`).root, `${NEON}-low`);
    assert.deepEqual(entry(rows, carbon).capabilities?.effort_tiers, ["low"]);
    setModelIsHidden("agy", NEON, false);
    await updateSettings({
      modelVisibilityDenylist: [carbon, `${neon}-low`],
      modelVisibilityAllowlist: [`${neon}-high`, `${carbon}-low`],
    });
    rows = await publicCatalog();
    assert.deepEqual(entry(rows, neon).capabilities?.effort_tiers, ["high"]);
    assert.ok(!rows.some((row) => row.id === carbon || row.id === `${neon}-low`));
    await updateSettings({ hidePaidModels: true });
    rows = await publicCatalog();
    assert.ok(!rows.some((row) => row.id === neon || row.id === `${neon}-high`));
  } finally {
    setModelIsHidden("agy", NEON, false);
    setModelIsHidden("agy", `${CARBON}-high`, false);
    await updateSettings({
      hidePaidModels: false,
      modelVisibilityDenylist: [],
      modelVisibilityAllowlist: [],
    });
  }
});

test("a real explicitly configured base retains its name and metadata", async () => {
  await seed("agy", "real-base", [NEON]);
  await addCustomModel(
    "agy",
    NEON,
    "Operator's Neon",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {
      inputTokenLimit: 12345,
    }
  );
  try {
    const base = entry(await publicCatalog(), neon);
    assert.equal(base.name, "Operator's Neon");
    assert.equal(base.context_length, 12345);
    assert.notDeepEqual(base.capabilities?.effort_tiers, ["low", "high"]);
  } finally {
    await removeCustomModel("agy", NEON);
  }
});
