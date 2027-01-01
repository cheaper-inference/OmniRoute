import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// The dashboard gives each model an import adds a bare alias, and an alias wins over the
// normal provider choice. When another connected provider already lists that bare name,
// the alias would move the name to the importing provider. The import reports such a model
// as prefix-only, so the dashboard creates no alias for it.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-import-served-name-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "import-served-name-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const { getModelsByProviderId } = await import("../../open-sse/config/providerModels.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

type ImportReport = { addedModelIds: string[]; prefixOnlyModelIds?: string[] };
type Gateway = { provider: string; listingUrl: string };

// Two gateways that resell other vendors' models, and a vendor that serves its own.
const GATEWAY: Gateway = {
  provider: "vercel-ai-gateway",
  listingUrl: "https://ai-gateway.vercel.sh/v1/models",
};
const OLDER_GATEWAY: Gateway = {
  provider: "requesty",
  listingUrl: "https://router.requesty.ai/v1/models",
};
const VENDOR = "deepseek";
const [SERVED_PLAIN, SERVED_NESTED] = getModelsByProviderId(VENDOR).map((model) => model.id);
const NESTED_ID = `${VENDOR}/${SERVED_NESTED}`;
// OpenAI's catalog claims this name. Only the tests that connect OpenAI give it a connection.
const OPENAI_NAME = getModelsByProviderId("openai")[0].id;
const UNCONNECTED_ID = `openai/${OPENAI_NAME}`;
// No built-in catalog has these names: only a synced list can carry them.
const SYNCED_ONLY = "import-served-name-shared-model";
const GATEWAY_ONLY = "import-served-name-gateway-model";
const LISTING = [SERVED_PLAIN, NESTED_ID, UNCONNECTED_ID, SYNCED_ONLY, GATEWAY_ONLY];

const originalFetch = globalThis.fetch;
const sorted = (ids: string[] = []) => [...ids].sort();

async function connect(provider: string, isActive = true): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-main`,
    apiKey: "test-credential",
    isActive,
    testStatus: "active",
  });
  return String(connection?.id);
}

/** Import a gateway's listing; only the upstream listing is stubbed. */
async function importModels(gateway: Gateway, listing: string[]): Promise<ImportReport> {
  const connectionId = await connect(gateway.provider);
  globalThis.fetch = async (input, init) => {
    const rawUrl = input instanceof Request ? input.url : String(input);
    const url = new URL(rawUrl);
    if (url.pathname.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    if (url.pathname === `/api/providers/${connectionId}/models`) {
      return modelsRoute.GET(new Request(rawUrl, { headers: init?.headers }), {
        params: { id: connectionId },
      });
    }
    if (rawUrl === gateway.listingUrl) {
      return Response.json({ object: "list", data: listing.map((id) => ({ id })) });
    }
    return new Response("not found", { status: 404 });
  };
  const response = await syncRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models?mode=import`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200);
  const report = (await response.json()) as ImportReport;
  for (const id of listing) assert.ok(report.addedModelIds.includes(id), `${id} was not added`);
  return report;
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

test("an import names the added models whose bare name a connected provider already serves", async () => {
  await connect(VENDOR);

  const report = await importModels(GATEWAY, LISTING);

  assert.deepEqual(sorted(report.prefixOnlyModelIds), sorted([SERVED_PLAIN, NESTED_ID]));
});

test("a name only another provider's synced list carries counts as served", async () => {
  const first = await importModels(OLDER_GATEWAY, [SYNCED_ONLY]);
  const second = await importModels(GATEWAY, LISTING);

  assert.deepEqual(first.prefixOnlyModelIds, []);
  assert.deepEqual(second.prefixOnlyModelIds, [SYNCED_ONLY]);
});

test("an import names none when it is the only connected provider", async () => {
  const report = await importModels(GATEWAY, LISTING);

  assert.deepEqual(report.prefixOnlyModelIds, []);
});

test("a provider whose connection is switched off does not serve its names", async () => {
  await connect(VENDOR, false);

  const report = await importModels(GATEWAY, LISTING);

  assert.deepEqual(report.prefixOnlyModelIds, []);
});

test("a name that reaches no connected provider keeps its alias, even when one lists it", async () => {
  // Another connected provider lists the bare name, but a request for it goes to OpenAI,
  // which has no connection. Without the alias the name would answer nowhere.
  await importModels(OLDER_GATEWAY, [OPENAI_NAME]);
  const bare = await getModelInfoCore(OPENAI_NAME, {});

  const report = await importModels(GATEWAY, [UNCONNECTED_ID]);

  assert.equal(bare.provider, "openai");
  assert.deepEqual(report.prefixOnlyModelIds, []);
});

test("the same name stays with OpenAI once OpenAI is connected", async () => {
  await connect("openai");

  const report = await importModels(GATEWAY, [UNCONNECTED_ID]);

  assert.deepEqual(report.prefixOnlyModelIds, [UNCONNECTED_ID]);
});

test("the same name stays with a connected Codex that serves it while OpenAI is not connected", async () => {
  await connect("codex");

  const report = await importModels(GATEWAY, [UNCONNECTED_ID]);

  assert.equal((await getModelInfoCore(OPENAI_NAME, {})).provider, "codex");
  assert.deepEqual(report.prefixOnlyModelIds, [UNCONNECTED_ID]);
});

test("an import reads the stored catalogs the same number of times for few and for many models", async () => {
  /** Runs an import next to a gateway that lists every one of its models; counts catalog reads. */
  async function readsForImportOf(count: number, unansweredIds: string[] = []): Promise<number> {
    core.resetDbInstance();
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
    const served = Array.from({ length: count }, (_, index) => `import-served-name-${index}`);
    const listing = [...served, ...unansweredIds];
    await importModels(OLDER_GATEWAY, listing);

    const db = core.getDbInstance();
    const prepare = db.prepare;
    let reads = 0;
    db.prepare = (sql: string) => {
      if (sql.includes("syncedAvailableModels")) reads += 1;
      return prepare.call(db, sql);
    };
    try {
      const report = await importModels(GATEWAY, listing);
      assert.deepEqual(sorted(report.prefixOnlyModelIds), sorted(served));
    } finally {
      db.prepare = prepare;
    }
    return reads;
  }

  // OpenAI has no connection here, so a request for one of its names reaches no provider.
  const efforts = ["low", "medium", "high", "xhigh", "max"].map((it) => `${OPENAI_NAME}-${it}`);
  const many = await readsForImportOf(60, [OPENAI_NAME, ...efforts]);
  assert.equal(many, await readsForImportOf(3, [OPENAI_NAME]));
});

test("a bare alias would move a served name to the gateway, and without it the vendor keeps it", async () => {
  await connect(VENDOR);
  await importModels(GATEWAY, LISTING);

  const aliased = await getModelInfoCore(SERVED_PLAIN, {
    [SERVED_PLAIN]: `${GATEWAY.provider}/${SERVED_PLAIN}`,
  });
  const bare = await getModelInfoCore(SERVED_PLAIN, {});

  assert.equal(aliased.provider, GATEWAY.provider);
  assert.equal(bare.provider, VENDOR);
});
