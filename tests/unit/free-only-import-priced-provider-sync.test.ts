import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// The free-only import of a provider that publishes prices has to survive the whole path: the
// discovery normalizer, the stored catalog and the routing read. Every step works on the real
// routes here; only the upstream listing is stubbed.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-priced-free-only-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const catalog = await import("../../src/lib/db/models/activeSyncedCatalog.ts");
const providerModelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncModelsRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");

const PROVIDER = "vercel-ai-gateway";
const originalFetch = globalThis.fetch;

const ZERO_PRICED = { id: "stealth/pixel-canary", pricing: { input: "0", output: "0" } };
const PAID = { id: "vendor/paid", pricing: { input: "0.0000001", output: "0.0000004" } };
const UNPRICED = { id: "vendor/unpriced" };
const TAGGED_UNPRICED = { id: "vendor/tagged-unpriced", tags: ["free"] };
const LISTING = [ZERO_PRICED, PAID, UNPRICED, TAGGED_UNPRICED];

async function resetStorage() {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(importFreeModelsOnly: boolean): Promise<string> {
  const connection = (await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: `vag-${importFreeModelsOnly ? "free" : "all"}`,
    apiKey: "vag-fixture-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: true, importFreeModelsOnly },
  })) as { id: string };
  return connection.id;
}

/** Answer the upstream listing; the sync's discovery loopback runs the real route in-process. */
function serveListing(connectionId: string, listing: unknown[]) {
  globalThis.fetch = async (input, init) => {
    const rawUrl = input instanceof Request ? input.url : String(input);
    const url = new URL(rawUrl);
    if (url.pathname.includes("__readiness_probe__")) return new Response("", { status: 404 });
    if (url.pathname === `/api/providers/${connectionId}/models`) {
      return providerModelsRoute.GET(new Request(rawUrl, init), { params: { id: connectionId } });
    }
    if (rawUrl === "https://ai-gateway.vercel.sh/v1/models") {
      return Response.json({ object: "list", data: listing });
    }
    return new Response("not found", { status: 404 });
  };
}

async function refresh(connectionId: string, listing: unknown[]) {
  serveListing(connectionId, listing);
  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200);
}

async function sync(connectionId: string, listing: unknown[]) {
  serveListing(connectionId, listing);
  const response = await syncModelsRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200);
  return (await response.json()) as Record<string, unknown>;
}

async function storedIds(connectionId: string) {
  const synced = await modelsDb.getSyncedAvailableModelsForConnection(PROVIDER, connectionId);
  return synced.map((model) => model.id).sort();
}

async function dispatchAdmits(modelId: string) {
  const reconciled = await catalog.reconcileProvidersWithActiveSyncedCatalog([PROVIDER], modelId);
  return reconciled.providers.includes(PROVIDER);
}

test.beforeEach(resetStorage);

test.after(async () => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a free-only sync stores the zero-priced model and routing can reach it", async () => {
  const connectionId = await seedConnection(true);

  const body = await sync(connectionId, LISTING);

  assert.notEqual(body.freeFilterEmpty, true);
  assert.deepEqual(await storedIds(connectionId), [ZERO_PRICED.id]);
  assert.equal(await dispatchAdmits(ZERO_PRICED.id), true);
  assert.equal(await dispatchAdmits(PAID.id), false);
});

test("a refresh before the next sync keeps paid and unpriced models out of routing", async () => {
  const connectionId = await seedConnection(true);

  // A refresh caches the full listing; the free-only rule applies where the rows are read.
  await refresh(connectionId, LISTING);

  assert.equal(await dispatchAdmits(ZERO_PRICED.id), true);
  for (const { id } of [PAID, UNPRICED]) {
    assert.equal(await dispatchAdmits(id), false, id);
  }

  // The stored row has no prices, so only the sync can drop a model that is tagged and not priced.
  await sync(connectionId, LISTING);
  assert.equal(await dispatchAdmits(ZERO_PRICED.id), true);
  assert.equal(await dispatchAdmits(TAGGED_UNPRICED.id), false);
});

test("a free-only sync of a listing without a zero price stores nothing and reports it", async () => {
  const connectionId = await seedConnection(true);

  const body = await sync(connectionId, [PAID, UNPRICED, TAGGED_UNPRICED]);

  assert.equal(body.freeFilterEmpty, true);
  assert.deepEqual(await storedIds(connectionId), []);
});

test("without the option every listed model is imported and callable", async () => {
  const connectionId = await seedConnection(false);

  await sync(connectionId, LISTING);

  assert.deepEqual(await storedIds(connectionId), LISTING.map(({ id }) => id).sort());
  for (const { id } of LISTING) assert.equal(await dispatchAdmits(id), true, id);
});
