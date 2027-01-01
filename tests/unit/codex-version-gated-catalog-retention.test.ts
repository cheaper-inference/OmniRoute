// A Codex client version that could not be refreshed gates the newest models for a while. That is a
// state of this process, not of the account, so no read, failed refresh or sync may delete the gated
// rows from the stored catalog: routing answers 404 model_not_found for a model that is not stored.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-version-gated-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "codex-version-gated-test-secret";
delete process.env.CODEX_CLIENT_VERSION;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const { buildModelSyncInternalHeaders } =
  await import("../../src/shared/services/modelSyncScheduler.ts");
const { clearCodexGithubCatalogCacheForTests } =
  await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { resetCodexClientVersionCacheForTests } =
  await import("../../open-sse/config/codexClient.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { scrubCodexPersistedCatalogs } =
  await import("../../src/shared/services/codexCatalogRevalidation.ts");

const originalFetch = globalThis.fetch;

const GATED = "gpt-9.1-gated";
const OPEN = "gpt-9.0-open";
const RETIRED = "gpt-5.4";
const NEW_LIVE = "gpt-9.2-new";
const ASTRA = "gpt-6.3-astra";

type ModelsBody = {
  source: string;
  warning?: string;
  models: { id: string }[];
  discovery?: { clientVersion?: { source?: string } };
};

const storedRow = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  name: id,
  source: "imported" as const,
  apiFormat: "responses",
  supportedEndpoints: ["responses"],
  ...extra,
});

async function seed(rows: ReturnType<typeof storedRow>[]) {
  const connection = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "version-gated",
    isActive: true,
    testStatus: "active",
    accessToken: "fixture-access-token",
    providerSpecificData: { autoFetchModels: true },
  });
  const id = String(connection!.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection("codex", id, rows);
  return id;
}

/** The npm registry is down in every test; `live` is the answer of the Codex models endpoint. */
function mockUpstreams(live: () => Response) {
  globalThis.fetch = async (input) => {
    const request = input instanceof Request ? input : new Request(String(input));
    const url = new URL(request.url);
    if (url.hostname === "127.0.0.1") {
      // The model-sync self-fetch: answer it with the real models route.
      const id = /\/api\/providers\/([^/]+)\/models$/.exec(url.pathname)?.[1];
      return id ? GET(request, { params: { id } }) : new Response(null, { status: 404 });
    }
    return url.hostname === "chatgpt.com" ? live() : new Response("down", { status: 503 });
  };
  setSafeOutboundPinnedFetchTestOverride(() => async () => new Response("down", { status: 503 }));
}

async function readModels(id: string, query = ""): Promise<ModelsBody> {
  const response = await GET(new Request(`http://localhost/api/providers/${id}/models${query}`), {
    params: { id },
  });
  assert.equal(response.status, 200);
  return (await response.json()) as ModelsBody;
}

const ids = (models: { id: string }[]) => models.map((model) => model.id).sort();
const storedIds = async (id: string) =>
  ids(await modelsDb.getSyncedAvailableModelsForConnection("codex", id));

test.beforeEach(() => {
  delete process.env.CODEX_CLIENT_VERSION;
  resetCodexClientVersionCacheForTests();
  clearCodexGithubCatalogCacheForTests();
  syncRoute.__resetLoopbackReadinessForTests();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});

test.after(() => {
  setSafeOutboundPinnedFetchTestOverride(undefined);
  globalThis.fetch = originalFetch;
  delete process.env.CODEX_CLIENT_VERSION;
  resetCodexClientVersionCacheForTests();
  clearCodexGithubCatalogCacheForTests();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

/** Age the stored catalog past the freshness window, so that routing does not gate on it. */
function expireCatalog(id: string): string {
  const syncedAt = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString();
  core
    .getDbInstance()
    .prepare("UPDATE provider_connections SET synced_models_at = ? WHERE id = ?")
    .run(syncedAt, id);
  invalidateDbCache("connections");
  return syncedAt;
}

const syncedAt = (id: string) =>
  (
    core
      .getDbInstance()
      .prepare("SELECT synced_models_at AS at FROM provider_connections WHERE id = ?")
      .get(id) as { at: string }
  ).at;

async function syncModels(id: string) {
  const response = await syncRoute.POST(
    new Request(`http://localhost/api/providers/${id}/sync-models`, {
      method: "POST",
      headers: buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id }) }
  );
  assert.equal(response.status, 200);
  return (await response.json()) as {
    syncedModels: number;
    availableModelsCount: number;
    removedModelIds: string[];
    storedCatalogKept?: boolean;
  };
}

const liveList = (...slugs: string[]) =>
  Response.json({
    models: slugs.map((slug) => ({ slug, visibility: "list", supported_in_api: true })),
  });

const catalog = () => [
  storedRow(RETIRED),
  storedRow(OPEN),
  storedRow(GATED, { minimalClientVersion: "9.0.0" }),
];

test("a cached read hides a version-gated model but does not delete it", async () => {
  const id = await seed(catalog());
  mockUpstreams(() => new Response("down", { status: 503 }));

  const gated = await readModels(id);
  assert.equal(gated.source, "cache");
  assert.deepEqual(ids(gated.models), [OPEN]);
  assert.match(gated.warning || "", new RegExp(GATED));
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);

  // The version recovers: the model is usable again without a new discovery.
  process.env.CODEX_CLIENT_VERSION = "9.9.9";
  resetCodexClientVersionCacheForTests();
  assert.deepEqual(ids((await readModels(id)).models), [OPEN, GATED]);
});

test("a failed refresh does not delete a version-gated model", async () => {
  const id = await seed(catalog());
  mockUpstreams(() => new Response("down", { status: 503 }));

  const degraded = await readModels(id, "?refresh=true");
  assert.equal(degraded.source, "cache");
  assert.deepEqual(ids(degraded.models), [OPEN]);
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);

  const resolved = (await getModelInfo(`codex/${GATED}`)) as { errorType?: string; model?: string };
  assert.equal(resolved.errorType, undefined, "routing must still know the stored model");
  assert.equal(resolved.model, GATED);
});

test("model sync does not import the trimmed list while the client version is a fallback", async () => {
  const id = await seed(catalog());
  // The backend answers, and hides the gated model from the outdated client version.
  mockUpstreams(() => liveList(OPEN));

  const report = await syncModels(id);
  // The retired row goes, the version-gated row stays.
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);
  // Startup revalidation reads this: the catalog was kept, not refreshed.
  assert.equal(report.storedCatalogKept, true);
});

test("a healthy live catalog stays authoritative and removes a model it no longer lists", async () => {
  process.env.CODEX_CLIENT_VERSION = "9.9.9";
  resetCodexClientVersionCacheForTests();
  const id = await seed(catalog());
  mockUpstreams(() => liveList(OPEN));

  await readModels(id, "?refresh=true");
  assert.deepEqual(await storedIds(id), [OPEN]);
});

test("model sync with a healthy client version is a refresh", async () => {
  process.env.CODEX_CLIENT_VERSION = "9.9.9";
  resetCodexClientVersionCacheForTests();
  const id = await seed(catalog());
  mockUpstreams(() => liveList(OPEN));

  const report = await syncModels(id);
  assert.equal(report.storedCatalogKept, undefined);
});

test("discovery cleanup keeps a catalog that another refresh stored while it waited", async () => {
  const id = await seed(catalog());
  const newer = [storedRow(OPEN), storedRow(NEW_LIVE)];
  mockUpstreams(() => {
    // Another refresh of this connection commits while discovery waits for the backend.
    void modelsDb.replaceSyncedAvailableModelsForConnection("codex", id, newer);
    return liveList(OPEN);
  });

  await readModels(id, "?refresh=true");
  // The cleanup removes only the retired row, from the newer catalog, and does not restore GATED.
  assert.deepEqual(await storedIds(id), [OPEN, NEW_LIVE].sort());
});

test("the startup scrub removes a retired row without renewing the sync time", async () => {
  const id = await seed(catalog());
  const before = expireCatalog(id);

  const result = await scrubCodexPersistedCatalogs();
  assert.equal(result.connectionsChanged, 1);
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);
  assert.equal(syncedAt(id), before);
});

// Removing a retired row, or keeping the stored rows, learns nothing about the account. If it renewed
// the sync time, an expired catalog would gate routing again and reject models the backend lists.
const unconfirmed: [string, (id: string) => Promise<unknown>][] = [
  ["a cached read", (id) => readModels(id)],
  ["a refresh with a fallback client version", (id) => readModels(id, "?refresh=true")],
  ["model sync with a fallback client version", (id) => syncModels(id)],
];
for (const [name, run] of unconfirmed) {
  test(`${name} does not make an expired catalog authoritative again`, async () => {
    const id = await seed(catalog());
    const before = expireCatalog(id);
    mockUpstreams(() => liveList(OPEN, NEW_LIVE));

    await run(id);
    assert.deepEqual(await storedIds(id), [OPEN, GATED]);
    assert.equal(syncedAt(id), before);
    const resolved = (await getModelInfo(`codex/${NEW_LIVE}`)) as { errorType?: string };
    assert.equal(resolved.errorType, undefined, "a model the backend lists must stay routable");
  });
}

test("model sync reports the removal when only retired rows were stored", async () => {
  const id = await seed([storedRow(RETIRED)]);
  mockUpstreams(() => liveList(OPEN));

  const report = await syncModels(id);
  assert.deepEqual(await storedIds(id), []);
  assert.deepEqual(report.removedModelIds, [RETIRED]);
  assert.equal(report.availableModelsCount, 0);
});

test("a cached read with a pinned old client version does not delete a version-gated model", async () => {
  process.env.CODEX_CLIENT_VERSION = "0.1.0";
  resetCodexClientVersionCacheForTests();
  const id = await seed(catalog());
  mockUpstreams(() => new Response("down", { status: 503 }));

  assert.deepEqual(ids((await readModels(id)).models), [OPEN]);
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);
});

// GPT-6.3 Astra needs recent evidence from the account. Old evidence is hidden, not retired.
const astraRow = () => storedRow(ASTRA, { discoverySource: "live" });

test("the cleanup of a cached read does not delete stale GPT-6.3 Astra evidence", async () => {
  const id = await seed([...catalog(), astraRow()]);
  const before = expireCatalog(id);
  mockUpstreams(() => new Response("down", { status: 503 }));

  assert.deepEqual(ids((await readModels(id)).models), [OPEN]);
  assert.deepEqual(await storedIds(id), [ASTRA, OPEN, GATED]);
  assert.equal(syncedAt(id), before);
});

test("model sync stores a newly offered GPT-6.3 Astra and keeps the version-gated row", async () => {
  const id = await seed(catalog());
  mockUpstreams(() => liveList(OPEN, ASTRA));

  const report = await syncModels(id);
  assert.deepEqual(await storedIds(id), [ASTRA, OPEN, GATED]);
  assert.equal(report.storedCatalogKept, true);
});

test("model sync removes a withdrawn GPT-6.3 Astra and keeps the version-gated row", async () => {
  const id = await seed([...catalog(), astraRow()]);
  mockUpstreams(() => liveList(OPEN));

  await syncModels(id);
  assert.deepEqual(await storedIds(id), [OPEN, GATED]);
});
