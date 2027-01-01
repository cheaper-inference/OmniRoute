import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { createTempDataDir } from "../_setup/tempDataDir.ts";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const network = installOfflineCatalogNetwork();
const { cleanup } = createTempDataDir("omniroute-large-synced-catalog-");
process.env.API_KEY_SECRET = "large-synced-catalog-test-secret";
process.env.MODELS_CATALOG_PREFIX_MODE = "dual";
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000"; // Compare cold builds, not timeout scheduling.

const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const route = await import("../../src/app/api/v1/models/route.ts");
const providers = await import("../../src/lib/db/providers.ts");
const models = await import("../../src/lib/db/models.ts");
const settings = await import("../../src/lib/db/settings.ts");
network.activate();

test.after(async () => {
  try {
    await catalog.__flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, [], "the model catalog fixture is offline");
  } finally {
    await cleanup();
    await network.restore();
  }
});

const ROWS_PER_NODE = 2048;
const PREFIXES = ["bulk-alpha", "bulk-beta"];
type Row = { id: string; object: string; owned_by: string; subtype?: string; created?: number };

function fixtureModelId(index: number): string {
  return `catalog-model-${String(index).padStart(5, "0")}`;
}

async function seedNode(prefix: string, index: number) {
  const id = `openai-compatible-chat-550e8400-e29b-41d4-a716-44665544000${index}`;
  const baseUrl = "https://fixture.invalid";
  await providers.createProviderNode({
    id,
    type: "openai-compatible",
    name: prefix,
    prefix,
    baseUrl,
    chatPath: "/v1/chat/completions",
    modelsPath: "/v1/models",
  });
  const connection = await providers.createProviderConnection({
    provider: id,
    authType: "apikey",
    name: prefix,
    apiKey: "fixture-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl, chatPath: "/v1/chat/completions", modelsPath: "/v1/models" },
  });
  await models.replaceSyncedAvailableModelsForConnection(
    id,
    connection.id as string,
    Array.from({ length: ROWS_PER_NODE }, (_, i) => ({
      id: fixtureModelId(i),
      source: "imported" as const,
      supportedEndpoints: ["chat"],
      inputTokenLimit: 8192,
    }))
  );
}

async function seedSpecialty() {
  const connection = await providers.createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "gemini-fixture",
    apiKey: "fixture-key",
    isActive: true,
    testStatus: "active",
  });
  await models.replaceSyncedAvailableModelsForConnection("gemini", connection.id as string, [
    {
      id: "gemini-audio-live",
      source: "imported",
      supportedEndpoints: ["audio"],
      inputTokenLimit: 4096,
    },
    { id: "gemini-hidden", source: "imported", supportedEndpoints: ["chat"] },
  ]);
  models.mergeModelCompatOverride("gemini", "gemini-hidden", { isHidden: true });
}

function isBulkRow(value: unknown): value is Row {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Partial<Row>;
  return row.object === "model" && PREFIXES.some((prefix) => row.id?.startsWith(`${prefix}/`));
}

function withoutCreated(data: Row[]) {
  return data.map(({ created: _created, ...row }) => row);
}

async function coldList(query = ""): Promise<Row[]> {
  catalog.__resetCatalogBuilderRunsForTest();
  const response = await route.GET(new Request(`http://localhost/api/v1/models${query}`));
  assert.equal(response.status, 200);
  return ((await response.json()) as { data: Row[] }).data;
}

test("large synced model listing preserves its exact rows and avoids quadratic catalog ID scans", async (context) => {
  await settings.updateSettings({ hideAutoCombos: true });
  await seedNode(PREFIXES[0], 1);
  await seedNode(PREFIXES[1], 2);
  await seedSpecialty();
  const aliasConnection = await providers.createProviderConnection({
    provider: "blackbox",
    authType: "apikey",
    name: "blackbox-fixture",
    apiKey: "fixture-key",
    isActive: true,
    testStatus: "active",
  });
  await models.replaceSyncedAvailableModelsForConnection("blackbox", aliasConnection.id as string, [
    { id: "fixture-synced-model", source: "imported", supportedEndpoints: ["chat"] },
  ]);

  const start = performance.now();
  const expected = await coldList();
  const elapsed = performance.now() - start;
  const digest = createHash("sha256")
    .update(JSON.stringify(withoutCreated(expected)))
    .digest("hex");
  context.diagnostic(
    `cold /v1/models: ${expected.length} rows in ${Math.round(elapsed)}ms; normalized SHA-256 ${digest}`
  );

  // Count the actual number of row comparisons made by linear searches of the growing
  // catalog array. Count only arrays holding our synthetic model rows, and restore the
  // observer before making assertions. This avoids a flaky wall-clock assertion.
  const originalFind = Array.prototype.find;
  type Predicate = (value: unknown, index: number, array: unknown[]) => unknown;
  let comparisons = 0;
  function countFind(this: unknown[], predicate: Predicate, thisArg?: unknown): unknown {
    if (!isBulkRow(this.at(-1))) return Reflect.apply(originalFind, this, [predicate, thisArg]);
    return Reflect.apply(originalFind, this, [
      function (this: unknown, value: unknown, index: number, array: unknown[]) {
        comparisons++;
        return predicate.call(this, value, index, array);
      },
      thisArg,
    ]);
  }

  let observed: Row[];
  Array.prototype.find = countFind as typeof Array.prototype.find;
  try {
    observed = await coldList();
  } finally {
    Array.prototype.find = originalFind;
  }

  assert.deepEqual(withoutCreated(observed), withoutCreated(expected));
  assert.deepEqual(withoutCreated(await coldList("?prefix=dual")), withoutCreated(expected));
  const aliased = expected.filter((row) => row.id.endsWith("/fixture-synced-model"));
  assert.deepEqual(aliased.map((row) => row.id).sort(), [
    "bb/fixture-synced-model",
    "blackbox/fixture-synced-model",
  ]);
  const bulkRows = expected.filter(isBulkRow);
  assert.equal(bulkRows.length, ROWS_PER_NODE * PREFIXES.length);
  const expectedIds = PREFIXES.flatMap((prefix) =>
    Array.from({ length: ROWS_PER_NODE }, (_, index) => `${prefix}/${fixtureModelId(index)}`)
  );
  assert.deepEqual(
    bulkRows.map((row) => row.id),
    expectedIds
  );
  assert.ok(bulkRows.every((row) => row.owned_by === row.id.split("/")[0]));
  assert.ok(!expected.some((row) => row.id.includes("openai-compatible-chat-")));
  const audioVariants = expected.filter((row) => row.id === "gemini/gemini-audio-live");
  assert.deepEqual(audioVariants.map((row) => row.subtype).sort(), ["speech", "transcription"]);
  assert.ok(!expected.some((row) => row.id === "gemini/gemini-hidden"));
  context.diagnostic(`catalog-array find predicate comparisons: ${comparisons}`);
  assert.ok(
    comparisons <= ROWS_PER_NODE * PREFIXES.length * 100,
    `large synced listing should not repeatedly scan the full growing catalog; got ${comparisons} comparisons`
  );
});
