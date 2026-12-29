import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The dashboard gives each model an import adds a bare alias, and an alias wins over the
// normal provider choice. A model the registry marks `requiresProviderPrefix` must not get
// one: importing it would take over a name another provider already answers to.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-prefix-only-import-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "prefix-only-import-test-secret";

// The router indexes the marks when it loads, so Arena is marked before anything imports it.
const { getModelsByProviderId } = await import("../../open-sse/config/providerModels.ts");
const UNMARKED = "arena-unmarked-model";
const arenaModels = getModelsByProviderId("lmarena");
for (const model of arenaModels) model.requiresProviderPrefix = true;
const markedIds = arenaModels.map((model) => model.id);
arenaModels.push({ id: UNMARKED, name: "Arena unmarked model" });

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

type ImportReport = { addedModelIds: string[]; prefixOnlyModelIds?: string[] };

const originalFetch = globalThis.fetch;
const sorted = (ids: string[] = []) => [...ids].sort();

async function importModels(provider: string): Promise<ImportReport> {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-main`,
    apiKey: "test-credential",
  });
  const connectionId = String(connection?.id);
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    assert.ok(url.includes(`/api/providers/${connectionId}/models`), `unexpected fetch: ${url}`);
    return modelsRoute.GET(new Request(url, { headers: init?.headers }), {
      params: { id: connectionId },
    });
  };
  const response = await syncRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models?mode=import`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200);
  return (await response.json()) as ImportReport;
}

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  syncRoute.__resetLoopbackReadinessForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an Arena import names the added models that need the provider prefix", async () => {
  const report = await importModels("lmarena");

  assert.ok(markedIds.length > 0);
  assert.deepEqual(sorted(report.addedModelIds), sorted([...markedIds, UNMARKED]));
  assert.deepEqual(sorted(report.prefixOnlyModelIds), sorted(markedIds));
});

test("an import of a provider without marked models names none", async () => {
  const report = await importModels("reka");

  assert.ok(report.addedModelIds.length > 0);
  assert.deepEqual(report.prefixOnlyModelIds, []);
});

test("a no-auth listing names its models that need the provider prefix", async () => {
  const response = await modelsRoute.GET(
    new Request("http://localhost/api/providers/bilibili-index-translate/models?refresh=true"),
    { params: { id: "bilibili-index-translate" } }
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as {
    models: { id: string }[];
    prefixOnlyModelIds: string[];
  };

  const marked = getModelsByProviderId("bilibili-index-translate")
    .filter((model) => model.requiresProviderPrefix)
    .map((model) => model.id);
  assert.ok(marked.length > 0);
  assert.deepEqual(sorted(body.prefixOnlyModelIds), sorted(marked));
});

test("a bare alias sends a marked Arena model to Arena, and without it Arena is not chosen", async () => {
  const [markedId] = markedIds;

  const aliased = await getModelInfoCore(markedId, { [markedId]: `lmarena/${markedId}` });
  const bare = await getModelInfoCore(markedId, {});

  assert.equal(aliased.provider, "lmarena");
  assert.notEqual(bare.provider, "lmarena");
});
