import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-discovery-reconciliation-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "fixture-reconciliation-app-secret";
const originalFetch = globalThis.fetch;
const originalLookup = dns.promises.lookup;
const fakeLookup = (async () => [{ address: "93.184.216.34", family: 4 }]) as typeof originalLookup;
(dns.promises as { lookup: unknown }).lookup = fakeLookup;

const core = await import("../../src/lib/db/core.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const db = await import("../../src/lib/db/providers.ts");
const settings = await import("../../src/lib/db/settings.ts");
const models = await import("../../src/app/api/providers/[id]/models/route.ts");
const sync = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const network = await import("../../src/shared/network/safeOutboundFetch.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");

test.after(async () => {
  await callLogs.waitForCallLogSaves(1_000);
  globalThis.fetch = originalFetch;
  (dns.promises as { lookup: unknown }).lookup = originalLookup;
  network.setSafeOutboundPinnedFetchTestOverride(undefined);
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const providerUrl = "https://api.cheaperinference.com/v1/models";
const PAGINATION_CAP = 20;
const upstream = [
  { id: "fixture-chat", supported_endpoints: ["/v1/chat/completions"] },
  { id: "fixture-image", supported_endpoints: ["POST /v1/images/generations"] },
  { id: "fixture-only-batch", supported_endpoints: ["/v4/ai/batch/start"] },
  { id: "fixture-unsupported", supported_endpoints: ["/fixture-unsupported"] },
  { id: "https://example.invalid/?secret=fixture", supported_endpoints: [] },
  { supported_endpoints: [] },
  { name: "fixture-fallback-name", supported_endpoints: ["/unsupported"] },
  null,
];

const expected = {
  providerModelCount: 8,
  discoveredModelCount: 2,
  excludedByPolicy: { "batch-api": 1, "unsupported-api-surface": 3 },
  unusableModelCount: 2,
};

function request(connection: string, query: string, apiKey?: string) {
  return models.GET(
    new Request(`http://localhost/api/providers/${connection}/models?${query}`, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
    }),
    { params: { id: connection } }
  );
}

function mockProviderAndSyncNetwork() {
  let liveRequests = 0;
  const fakeFetch = (async (input, init) => {
    const url = new URL(String(input));
    if (url.toString() === providerUrl) {
      liveRequests += 1;
      const source = new Headers(init?.headers).get("authorization");
      if (source === "Bearer fixture-discovery-key") return Response.json({ data: upstream });
      if (source === "Bearer fixture-other-upstream-key") {
        return Response.json({
          data: [{ id: "second-batch", supported_endpoints: ["/v4/ai/batch/start"] }],
        });
      }
      throw new Error("Unexpected upstream fixture identity");
    }
    if (url.origin + url.pathname === "https://api.inferbase.ai/v1/models") {
      const source = new Headers(init?.headers).get("authorization");
      if (source === "Bearer fixture-inferbase-key") {
        return Response.json({ data: [{ id: "auto" }, { id: "other-gateway-model" }, null] });
      }
      if (source === "Bearer fixture-repeated-token-key") {
        liveRequests += 1;
        return Response.json({
          data: [{ id: "auto" }, { id: "unavailable" }],
          nextPageToken: "repeat-fixture",
        });
      }
      if (source === "Bearer fixture-paging-cap-key" || source === "Bearer fixture-exact-cap-key") {
        liveRequests += 1;
        const pageNumber = Number(url.searchParams.get("pageToken") ?? "1");
        const complete = source === "Bearer fixture-exact-cap-key" && pageNumber === PAGINATION_CAP;
        return Response.json({
          data: pageNumber === 1 ? [{ id: "auto" }] : [{ id: `unavailable-${pageNumber}` }],
          ...(complete ? {} : { nextPageToken: String(pageNumber + 1) }),
        });
      }
      if (source === "Bearer fixture-invalid-envelope-key")
        return Response.json({ unexpected: [] });
      throw new Error("Unexpected Inferbase fixture identity");
    }
    assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname), url.hostname);
    if (url.pathname.includes("__readiness_probe__")) {
      return new Response(null, { status: 404 });
    }
    const match = url.pathname.match(/^\/api\/providers\/([^/]+)\/models$/);
    assert.ok(match, url.pathname);
    return models.GET(new Request(url, init), { params: { id: decodeURIComponent(match[1]!) } });
  }) as typeof fetch;
  globalThis.fetch = fakeFetch;
  network.setSafeOutboundPinnedFetchTestOverride(() => fakeFetch);
  return () => liveRequests;
}

test("live discovery and model sync reconcile policy exclusions without exposing IDs by default", async () => {
  await settings.updateSettings({ requireLogin: false });
  const primary = await db.createProviderConnection({
    provider: "cheaperinference",
    authType: "apikey",
    name: "First fixture account",
    apiKey: "fixture-discovery-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: true },
  });
  const second = await db.createProviderConnection({
    provider: "cheaperinference",
    authType: "apikey",
    name: "Second fixture account",
    apiKey: "fixture-other-upstream-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: true },
  });
  assert.ok(primary && second);
  const getLiveRequests = mockProviderAndSyncNetwork();

  const response = await request(primary.id, "refresh=true");
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.source, "api");
  assert.deepEqual(body.discoveryReconciliation, expected);
  assert.deepEqual(
    body.models.find((row: { id: string }) => row.id === "fixture-image")?.supportedEndpoints,
    ["images-generations"]
  );
  assert.equal(
    body.models.some((row: { id: string }) => row.id === "fixture-only-batch"),
    false
  );

  const optIn = "refresh=true&includeExcludedModelIds=true";
  const firstRequestCount = getLiveRequests();
  assert.equal((await request(primary.id, optIn)).status, 401);
  const inferenceKey = await keys.createApiKey("Fixture inference", "machine-discovery-test");
  assert.equal((await request(primary.id, optIn, inferenceKey.key)).status, 403);
  assert.equal(
    getLiveRequests(),
    firstRequestCount,
    "denied callers must not trigger another discovery"
  );

  const admin = await keys.createApiKey("Fixture management", "machine-discovery-test");
  await keys.updateApiKeyPermissions(admin.id, { scopes: ["manage"] });
  const explicit = await request(primary.id, optIn, admin.key);
  const explicitBody = await explicit.json();
  assert.equal(explicit.status, 200, JSON.stringify(explicitBody));
  assert.deepEqual(explicitBody.discoveryReconciliation, {
    ...expected,
    excludedModelIds: ["fixture-only-batch", "fixture-unsupported"],
  });
  const hiddenSafe = await request(primary.id, optIn + "&excludeHidden=true", admin.key);
  assert.equal(hiddenSafe.status, 200);
  assert.deepEqual((await hiddenSafe.json()).discoveryReconciliation, expected);

  const empty = await request(second.id, optIn, admin.key);
  const emptyBody = await empty.json();
  assert.equal(empty.status, 200);
  assert.equal(emptyBody.degraded, true);
  assert.equal(emptyBody.discoveryReconciliation.discoveredModelCount, 0);
  assert.deepEqual(emptyBody.discoveryReconciliation.excludedModelIds, ["second-batch"]);

  const synced = await sync.POST(
    new Request(`http://localhost/api/providers/${primary.id}/sync-models?mode=import`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id: primary.id }) }
  );
  const syncedBody = await synced.json();
  assert.equal(synced.status, 200, JSON.stringify(syncedBody));
  assert.deepEqual(syncedBody.discoveryReconciliation, expected);
  const seedInferbase = (key: string) =>
    db.createProviderConnection({
      provider: "inferbase",
      authType: "apikey",
      name: key,
      apiKey: key,
      isActive: true,
      testStatus: "active",
      providerSpecificData: { autoFetchModels: true },
    });
  const inferbase = await seedInferbase("fixture-inferbase-key");
  const invalidEnvelope = await seedInferbase("fixture-invalid-envelope-key");
  assert.ok(inferbase && invalidEnvelope);
  const inferbaseResult = await request(inferbase.id, "refresh=true");
  assert.equal(inferbaseResult.status, 200);
  assert.deepEqual((await inferbaseResult.json()).discoveryReconciliation, {
    providerModelCount: 3,
    discoveredModelCount: 1,
    excludedByPolicy: { "gateway-auto-only": 1 },
    unusableModelCount: 1,
  });
  const invalid = await request(invalidEnvelope.id, "refresh=true");
  assert.equal(invalid.status, 200);
  assert.equal("discoveryReconciliation" in (await invalid.json()), false);

  const unrelated = await request("jules", "");
  assert.equal("discoveryReconciliation" in (await unrelated.json()), false);
});

test("live discovery omits reconciliation on truncated pagination without discarding models", async () => {
  await settings.updateSettings({ requireLogin: false });
  const getLiveRequests = mockProviderAndSyncNetwork();
  for (const [key, pages, complete] of [
    ["fixture-repeated-token-key", 2, false],
    ["fixture-paging-cap-key", PAGINATION_CAP, false],
    ["fixture-exact-cap-key", PAGINATION_CAP, true],
  ] as const) {
    const connection = await db.createProviderConnection({
      provider: "inferbase",
      authType: "apikey",
      name: key,
      apiKey: key,
      isActive: true,
      testStatus: "active",
      providerSpecificData: { autoFetchModels: true },
    });
    assert.ok(connection);
    const before = getLiveRequests();
    const result = await request(connection.id, "refresh=true");
    const body = await result.json();
    assert.equal(result.status, 200);
    assert.equal(body.source, "api");
    assert.deepEqual(
      body.models.map((model: { id: string }) => model.id),
      key === "fixture-repeated-token-key" ? ["auto", "auto"] : ["auto"]
    );
    assert.equal(getLiveRequests() - before, pages, key);
    assert.equal("discoveryReconciliation" in body, complete, key);
    if (complete) {
      assert.deepEqual(body.discoveryReconciliation, {
        providerModelCount: PAGINATION_CAP,
        discoveredModelCount: 1,
        excludedByPolicy: { "gateway-auto-only": PAGINATION_CAP - 1 },
        unusableModelCount: 0,
      });
    }
  }
});
