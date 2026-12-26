import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-roster-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.SQLITE_FILE = path.join(TEST_DATA_DIR, "storage.sqlite");

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { normalizeSyncedAvailableModels } = await import("../../src/lib/db/models/synced.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const {
  filterUserCallableAntigravityModels,
  mapAntigravityModelForClient,
  normalizeAntigravityModelsResponse,
} = await import("../../src/app/api/providers/[id]/models/discovery/normalizers.ts");
const { ANTIGRAVITY_PUBLIC_MODELS } =
  await import("../../open-sse/config/antigravityModelAliases.ts");
const { withAntigravityClientEffortModels } =
  await import("../../open-sse/config/antigravityClientEffort.ts");
const { getAntigravityQuotaFamily } =
  await import("../../open-sse/services/antigravityQuotaFamily.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { openaiToAntigravityRequest, openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { resolveQuotaAutoPingModel } = await import("../../src/lib/services/quotaAutoPing.ts");
const { ANTIGRAVITY_AUTO_PING_MODEL } = await import("../../src/shared/constants/quotaAutoPing.ts");

after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const CONSUMER_MODEL_IDS = ANTIGRAVITY_PUBLIC_MODELS.map((model) => model.id);
const ORCHESTRATOR_IDS = [
  "gemini-pro-orchestrator",
  "gemini-pro-orchestrator-neon",
  "gemini-pro-orchestrator-argon",
];
// Listed in `models` on a consumer account, but in none of its selector groups.
const AUXILIARY_IDS = [
  "gemini-3.8-flash-tiered",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3-flash",
  "gemini-flash-worker-agy",
];
// Offered to a wider account in its selector groups (captured on a GCP-project account).
const WIDER_ACCOUNT_IDS = ["gemini-3.8-flash-high", "gemini-4-argon-medium", "gemini-3.1-pro-high"];

function row(id: string, thinkingLevel?: number) {
  return {
    displayName: id,
    maxTokens: 1048576,
    maxOutputTokens: 65536,
    ...(thinkingLevel === undefined ? {} : { thinkingLevel }),
  };
}

/** A `:fetchAvailableModels` body in the shape the upstream returns: an unordered id map. */
function fetchAvailableModels(selectable: readonly string[], listed: readonly string[]) {
  const models: Record<string, unknown> = {};
  // Reversed, so the test also shows the result does not depend on the upstream order.
  for (const id of [...listed].reverse()) {
    models[id] = row(
      id,
      ORCHESTRATOR_IDS.includes(id) || id === "gemini-flash-worker-agy" ? 100 : 3
    );
  }
  return {
    models,
    agentModelSorts: [{ displayName: "Recommended", groups: [{ modelIds: [...selectable] }] }],
  };
}

function discoveredIds(body: unknown, provider: "antigravity" | "agy"): string[] {
  return filterUserCallableAntigravityModels(
    normalizeAntigravityModelsResponse(body),
    provider
  ).map((model) => model.id);
}

test("a consumer account's discovery yields the 17 selectable models in catalog order", () => {
  assert.equal(CONSUMER_MODEL_IDS.length, 17);
  const body = fetchAvailableModels(
    [...CONSUMER_MODEL_IDS, ...ORCHESTRATOR_IDS],
    [...CONSUMER_MODEL_IDS, ...ORCHESTRATOR_IDS, ...AUXILIARY_IDS]
  );
  for (const provider of ["antigravity", "agy"] as const) {
    assert.deepEqual(discoveredIds(body, provider), CONSUMER_MODEL_IDS, provider);
  }
});

test("a model the account's own selector lists passes discovery though the catalog omits it", () => {
  const body = fetchAvailableModels(
    [...CONSUMER_MODEL_IDS, ...WIDER_ACCOUNT_IDS],
    [...CONSUMER_MODEL_IDS, ...WIDER_ACCOUNT_IDS, ...AUXILIARY_IDS]
  );
  for (const provider of ["antigravity", "agy"] as const) {
    const ids = discoveredIds(body, provider);
    assert.deepEqual(ids.slice(0, CONSUMER_MODEL_IDS.length), CONSUMER_MODEL_IDS, provider);
    assert.deepEqual(
      [...ids.slice(CONSUMER_MODEL_IDS.length)].sort(),
      [...WIDER_ACCOUNT_IDS].sort(),
      provider
    );
  }
});

// In ANTIGRAVITY_RETIRED_MODEL_IDS on the base, and offered by the selector of the captured
// GCP-project account.
const RETIRED_BUT_OFFERED_IDS = ["gemini-3.7-flash-high", "gemini-3.6-flash-low"];

test("account-level discovery wins: a retired id the account's selector lists is kept", () => {
  const listed = [...CONSUMER_MODEL_IDS, ...RETIRED_BUT_OFFERED_IDS];
  for (const provider of ["antigravity", "agy"] as const) {
    const offered = discoveredIds(fetchAvailableModels(listed, listed), provider);
    for (const id of RETIRED_BUT_OFFERED_IDS) assert.equal(offered.includes(id), true, id);

    // Without selector groups nothing says the account offers them: the retired set applies.
    const ungrouped = fetchAvailableModels([], listed);
    delete (ungrouped as { agentModelSorts?: unknown }).agentModelSorts;
    assert.deepEqual(discoveredIds(ungrouped, provider), CONSUMER_MODEL_IDS, provider);

    // Listed in `models` only, outside the selector groups: dropped.
    const unlisted = fetchAvailableModels(CONSUMER_MODEL_IDS, listed);
    assert.deepEqual(discoveredIds(unlisted, provider), CONSUMER_MODEL_IDS, provider);
  }
});

test("the import step keeps an account-offered retired id and drops an unmarked one", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    name: "agy-roster-import",
    accessToken: "agy-test-token",
    isActive: true,
    testStatus: "active",
  });
  // What discovery hands to the import: its client mapping keeps the marker on the card.
  const listed = ["gemini-4-neon-high", "gemini-3.7-flash-high"];
  const discovered = filterUserCallableAntigravityModels(
    normalizeAntigravityModelsResponse(fetchAvailableModels(listed, listed)),
    "agy"
  ).map((model) => mapAntigravityModelForClient(model, "agy"));
  assert.equal(
    discovered.find((model) => model.id === "gemini-3.7-flash-high")?.offeredByAccount,
    true
  );

  await importManagedModels({
    providerId: "agy",
    connectionId: connection.id,
    mode: "sync",
    fetchedModels: [...discovered, { id: "gemini-3.6-flash-low", name: "Gemini 3.6 Flash (Low)" }],
  });
  const ids = (await modelsDb.getSyncedAvailableModelsForConnection("agy", connection.id)).map(
    (model) => model.id
  );
  assert.equal(ids.includes("gemini-4-neon-high"), true);
  assert.equal(ids.includes("gemini-3.7-flash-high"), true);
  assert.equal(ids.includes("gemini-3.6-flash-low"), false);
});

test("the same model is dropped for an account whose selector does not list it", () => {
  const body = fetchAvailableModels(CONSUMER_MODEL_IDS, [
    ...CONSUMER_MODEL_IDS,
    ...WIDER_ACCOUNT_IDS,
  ]);
  assert.deepEqual(discoveredIds(body, "antigravity"), CONSUMER_MODEL_IDS);
});

test("Orchestrator and worker entries are never listed, also when the selector names them", () => {
  const listed = [...CONSUMER_MODEL_IDS, ...ORCHESTRATOR_IDS, "gemini-flash-worker-agy"];
  const ids = discoveredIds(fetchAvailableModels(listed, listed), "antigravity");
  for (const id of [...ORCHESTRATOR_IDS, "gemini-flash-worker-agy"]) {
    assert.equal(ids.includes(id), false, id);
  }
  // An unknown entry that carries the Orchestrator level is treated the same way.
  const future = fetchAvailableModels(
    [...CONSUMER_MODEL_IDS, "gemini-next-planner"],
    CONSUMER_MODEL_IDS
  );
  (future.models as Record<string, unknown>)["gemini-next-planner"] = row(
    "gemini-next-planner",
    100
  );
  assert.equal(discoveredIds(future, "antigravity").includes("gemini-next-planner"), false);
});

test("a response without selector groups keeps the id rules it had before", () => {
  const body = fetchAvailableModels(
    [],
    [...CONSUMER_MODEL_IDS, "gemini-3.8-flash-high", ...ORCHESTRATOR_IDS]
  );
  delete (body as { agentModelSorts?: unknown }).agentModelSorts;
  const ids = discoveredIds(body, "antigravity");
  assert.deepEqual(ids.slice(0, CONSUMER_MODEL_IDS.length), CONSUMER_MODEL_IDS);
  assert.equal(ids.includes("gemini-3.8-flash-high"), true);
  assert.equal(ids.includes("gemini-pro-orchestrator"), false);
});

test("selector groups that match no listed model do not empty the catalog", () => {
  const body = fetchAvailableModels(["some-other-id"], CONSUMER_MODEL_IDS);
  assert.deepEqual(discoveredIds(body, "antigravity"), CONSUMER_MODEL_IDS);
  const empty = fetchAvailableModels([], CONSUMER_MODEL_IDS);
  assert.deepEqual(discoveredIds(empty, "antigravity"), CONSUMER_MODEL_IDS);
});

test("a stored account catalog keeps discovered models and drops only Orchestrator entries", () => {
  const stored = [
    { id: "gemini-3.8-flash-high", name: "Gemini 3.8 Flash (High)", source: "imported" },
    { id: "gemini-4-neon-high", name: "Gemini 4 Neon (High)", source: "imported" },
    { id: "gemini-pro-orchestrator", name: "Orchestrator", source: "imported" },
    { id: "gemini-flash-worker-agy", name: "Worker", source: "imported" },
  ];
  for (const provider of ["antigravity", "agy"]) {
    assert.deepEqual(
      normalizeSyncedAvailableModels(stored, provider).map((model) => model.id),
      ["gemini-3.8-flash-high", "gemini-4-neon-high"],
      provider
    );
  }
  // The filter is scoped to Antigravity: another provider's stored ids are left alone.
  assert.deepEqual(
    normalizeSyncedAvailableModels(stored, "vertex").map((model) => model.id),
    stored.map((model) => model.id)
  );
});

test("provider inference does not route an Orchestrator id to an Antigravity account", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "antigravity-roster",
    accessToken: "antigravity-test-token",
    isActive: true,
    testStatus: "active",
  });
  core
    .getDbInstance()
    .prepare("INSERT INTO key_value (namespace, key, value) VALUES ('syncedAvailableModels', ?, ?)")
    .run(
      `antigravity:${connection.id}`,
      JSON.stringify([
        { id: "gemini-pro-orchestrator", name: "Orchestrator" },
        { id: "gemini-3.8-flash-high", name: "Gemini 3.8 Flash (High)" },
      ])
    );

  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel("gemini-pro-orchestrator"), []);
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel("gemini-3.8-flash-high"), [
    "antigravity",
  ]);
});

test("the client effort families cover Gemini 4 Neon and Claude Sonnet 5.5", () => {
  const rows = ANTIGRAVITY_PUBLIC_MODELS.map((model) => ({ id: model.id, supportedInApi: true }));
  const aliases = new Map(
    withAntigravityClientEffortModels(rows, true)
      .filter((entry) => "supportedThinkingEfforts" in entry)
      .map((entry) => [
        entry.id,
        (entry as { supportedThinkingEfforts: string[] }).supportedThinkingEfforts,
      ])
  );
  assert.deepEqual(aliases.get("gemini-4-neon"), ["low", "medium", "high", "xhigh"]);
  assert.deepEqual(aliases.get("claude-sonnet-5-5"), ["low", "medium", "high"]);
});

/** What the upstream receives for an OpenAI-format request, after translation and the executor. */
async function wireMaxOutputTokens(model: string, maxTokens: number): Promise<number | undefined> {
  const translated = openaiToAntigravityRequest(
    model,
    { model, max_tokens: maxTokens, messages: [{ role: "user", content: "hi" }] },
    true,
    { projectId: "project-1" }
  );
  const wire = (await new AntigravityExecutor().transformRequest(model, translated, true, {
    accessToken: "token",
    projectId: "project-1",
  })) as { request?: { generationConfig?: { maxOutputTokens?: number } } };
  return wire.request?.generationConfig?.maxOutputTokens;
}

test("an OpenAI request keeps a Gemini 4 output budget above the provider-neutral 65536", async () => {
  // The shared spec for these ids is 65536 (other providers); Antigravity serves 262144.
  assert.equal(await wireMaxOutputTokens("gemini-4-carbon-high", 100000), 100000);
  assert.equal(await wireMaxOutputTokens("gemini-4-neon-high", 200000), 200000);
  assert.equal(await wireMaxOutputTokens("gemini-4-hydrogen-high", 200000), 200000);
  assert.equal(await wireMaxOutputTokens("gemini-4-neon-high", 1_000_000), 262144);
  assert.equal(await wireMaxOutputTokens("gemini-4-carbon-low", 4000), 4000);
});

test("a bare Gemini 4 id gets the output limit of the tier it is served at", async () => {
  for (const model of ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen"]) {
    assert.equal(await wireMaxOutputTokens(model, 200000), 200000, model);
    assert.equal(await wireMaxOutputTokens(model, 1_000_000), 262144, model);
  }
});

test("a Claude 5.5 tier keeps an output budget up to its declared 128000", async () => {
  for (const model of ["claude-opus-5-5-high", "claude-sonnet-5-5-high"]) {
    assert.equal(await wireMaxOutputTokens(model, 100000), 100000, model);
    assert.equal(await wireMaxOutputTokens(model, 200000), 128000, model);
  }
});

test("other providers keep the provider-neutral Gemini 4 limit", () => {
  const request = openaiToGeminiRequest(
    "gemini-4-neon",
    { model: "gemini-4-neon", max_tokens: 200000, messages: [{ role: "user", content: "hi" }] },
    true
  ) as { generationConfig?: { maxOutputTokens?: number } };
  assert.equal(request.generationConfig?.maxOutputTokens, 65536);
});

test("the quota auto-ping model spends the regular Gemini quota family", async () => {
  // The scheduler tracks gemini_session / gemini_weekly. Carbon draws from the separate
  // Argon weekly pool, so a Carbon ping would not warm the window it is scheduled for.
  assert.equal(getAntigravityQuotaFamily(ANTIGRAVITY_AUTO_PING_MODEL), "gemini");
  assert.equal(await resolveQuotaAutoPingModel("antigravity"), ANTIGRAVITY_AUTO_PING_MODEL);
});
