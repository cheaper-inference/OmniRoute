// A Token Plan key brings no models by itself. An import brings everything that the account returns,
// and "Clear All Models" takes only that away again: the models in the code stay.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { waitForConnectionFollowUps } from "../../src/lib/providers/connectionFollowUps.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

settleConnectionFollowUpsAfterEachTest();

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-token-plan-import-"));
process.env.DATA_DIR = DATA_DIR;
process.env.API_KEY_SECRET = "token-plan-import-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const providersRoute = await import("../../src/app/api/providers/route.ts");
const discoveryRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncModelsRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const providerModelsRoute = await import("../../src/app/api/provider-models/route.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const syncedModelsRoute = await import("../../src/app/api/synced-available-models/route.ts");
const planModelsRoute = await import("../../src/app/api/v1/providers/[provider]/models/route.ts");
const { mergeProviderModelListing } =
  await import("../../src/lib/providers/mergeProviderModelListing.ts");
const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");

const PLAN = "qwen-cloud-token-plan";
const LISTING = "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/models";
const STATIC = REGISTRY[PLAN].models.map(({ id }) => id);
const OLDER = ["qwen3.7-max", "glm-5.3", "glm-5.2", "deepseek-v4.1-flash"];
const originalFetch = globalThis.fetch;
const requested: string[] = [];

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = input instanceof Request ? input.url : String(input);
  requested.push(url);
  const id = /^\/api\/providers\/([^/]+)\/models$/.exec(new URL(url).pathname)?.[1];
  if (id) return discoveryRoute.GET(new Request(url, init), { params: { id } } as never);
  // The account lists one model that is newer than the static list, and not qwen4-35b-a3b.
  const ids = [...STATIC.filter((model) => model !== "qwen4-35b-a3b"), "qwen5-max", ...OLDER];
  if (url === "https://gateway.example/v1/models") {
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer gateway-key");
    return Response.json({ data: [{ id: "qwen9-gateway" }] });
  }
  if (url === LISTING) return Response.json({ data: ids.map((model) => ({ id: model })) });
  return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
}) as typeof fetch;

/** The chat models of the plan as clients see them, without the reasoning variants. */
async function listed(): Promise<string[]> {
  catalog.__resetCatalogBuilderRunsForTest();
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/v1/models")
  );
  const { data } = (await response.json()) as { data: Array<{ id: string; type?: string }> };
  const known = new Set([...STATIC, ...OLDER, "qwen5-max"]);
  return data
    .filter(({ id, type }) => !type && id.startsWith("qct/"))
    .map(({ id }) => id.slice("qct/".length))
    .filter((id) => known.has(id))
    .sort();
}

/** What the provider page shows: its chat models with their origin, and its media models. */
async function page() {
  const read = async (path: string) =>
    (await makeManagementSessionRequest(`http://localhost${path}`)) as Request;
  const custom = await providerModelsRoute.GET(await read(`/api/provider-models?provider=${PLAN}`));
  const synced = await syncedModelsRoute.GET(
    await read(`/api/synced-available-models?provider=${PLAN}`)
  );
  const { models, authoritative, liveCatalog } = await synced.json();
  const chat = mergeProviderModelListing({
    providerId: PLAN,
    registryModels: REGISTRY[PLAN].models,
    syncedModels: models,
    syncedCatalogAuthoritative: authoritative,
    liveCatalog,
    customModels: (await custom.json()).models ?? [],
  });
  const media = await planModelsRoute.GET(
    await read(`/api/v1/providers/${PLAN}/models?view=services`),
    { params: Promise.resolve({ provider: PLAN }) }
  );
  const rows = ((await media.json()) as { data: Array<{ id: string; type?: string }> }).data;
  return {
    builtIn: chat.filter(({ source }) => source === "system").map(({ id }) => id),
    unavailable: chat.filter((model) => model.liveCatalogMissing).map(({ id }) => id),
    imported: chat.filter(({ source }) => source === "imported").map(({ id }) => id),
    media: rows.filter(({ type }) => type && type !== "chat").map(({ id }) => id),
  };
}

const storedRows = () =>
  core
    .getDbInstance()
    .prepare(
      "SELECT namespace, key FROM key_value WHERE (namespace IN ('syncedAvailableModels', " +
        "'customModels', 'modelCompatOverrides') AND key LIKE ?) OR (namespace = 'modelAliases' AND value LIKE ?)"
    )
    .all(`${PLAN}%`, '%"qct/%');

test("a key imports nothing, an import brings every model, and a clear removes only those", async () => {
  const created = await providersRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/providers", {
      method: "POST",
      body: {
        provider: PLAN,
        apiKey: "test-key",
        name: "plan",
        providerSpecificData: { region: "global-sg" },
      },
    })
  );
  assert.equal(created.status, 201);
  const { connection } = (await created.json()) as { connection: { id: string } };
  assert.equal(await waitForConnectionFollowUps(10_000), true);
  assert.deepEqual(
    requested.filter((url) => url === LISTING || url.includes("/sync-models")),
    [],
    "saving the key must not read the model list"
  );
  await updateProviderConnection(connection.id, { isActive: true, testStatus: "active" });
  assert.deepEqual(storedRows(), []);
  assert.deepEqual(await listed(), [...STATIC].sort());
  const before = await page();
  assert.deepEqual(before.builtIn, STATIC);
  assert.deepEqual(before.imported, []);
  assert.ok(before.media.includes("qwen-image-3.5") && before.media.includes("happywan"));

  const imported = await syncModelsRoute.POST(
    new Request(`http://localhost/api/providers/${connection.id}/sync-models?mode=import`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: { id: connection.id } } as never
  );
  assert.equal(imported.status, 200);
  assert.equal(requested.filter((url) => url === LISTING).length, 1);
  assert.deepEqual(await listed(), [...STATIC, "qwen5-max", ...OLDER].sort());
  assert.deepEqual(await page(), { ...before, imported: ["qwen5-max", ...OLDER] });

  // A script may still name the provider that was merged.
  for (const name of ["bailian-coding-plan", "bcp"]) {
    const read = (path: string) => makeManagementSessionRequest(`http://localhost/api/${path}`);
    const connections = await providersRoute.GET(await read(`providers?provider=${name}`));
    assert.equal((await connections.json()).connections.length, 1, name);
    const synced = await syncedModelsRoute.GET(
      await read(`synced-available-models?provider=${name}`)
    );
    assert.ok((await synced.json()).models.length > OLDER.length, name);
  }

  const cleared = await providerModelsRoute.DELETE(
    await makeManagementSessionRequest(
      `http://localhost/api/provider-models?provider=bailian-coding-plan&all=true`,
      { method: "DELETE" }
    )
  );
  assert.equal(cleared.status, 200);
  assert.deepEqual(storedRows(), []);
  assert.deepEqual(await listed(), [...STATIC].sort());
  // The models in the code are not imported ones: the page shows exactly what it did before.
  assert.deepEqual(await page(), before);

  // A combo or a client that names an older model does not depend on an import.
  for (const model of ["qwen4-35b-a3b", ...OLDER]) {
    const info = await getModelInfo(`qct/${model}`);
    assert.deepEqual([info.provider, info.model], [PLAN, model]);
  }
});

test("a connection with an address of its own lists the models of that server", async () => {
  const { id } = (await createProviderConnection({
    provider: PLAN,
    authType: "apikey",
    name: "gateway",
    apiKey: "gateway-key",
    providerSpecificData: { baseUrl: "https://gateway.example/v1" },
  })) as { id: string };
  requested.length = 0;
  const response = await discoveryRoute.GET(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: { id } } as never
  );
  const { models } = (await response.json()) as { models: Array<{ id: string }> };
  assert.ok(models.some((model) => model.id === "qwen9-gateway"));
  // The key of another server never goes to Alibaba.
  assert.deepEqual(requested, ["https://gateway.example/v1/models"]);
});
