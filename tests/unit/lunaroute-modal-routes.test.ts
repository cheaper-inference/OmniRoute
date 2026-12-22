import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-lunaroute-modal-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "lunaroute-modal-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");
const imageGenerationRoute = await import("../../src/app/api/v1/images/generations/route.ts");
const providerEmbeddingsRoute =
  await import("../../src/app/api/v1/providers/[provider]/embeddings/route.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { handleLunaRouteImageEdit } =
  await import("../../open-sse/handlers/imageGeneration/providers/lunaroute.ts");
const { OMNIROUTE_RESPONSE_HEADERS } = await import("../../src/shared/constants/headers.ts");
const { getProviderAlias } = await import("../../src/shared/constants/providers.ts");

const originalFetch = globalThis.fetch;

async function resetStorage() {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

function seedLunaRouteConnection() {
  return providersDb.createProviderConnection({
    provider: "lunaroute",
    authType: "apikey",
    name: "lunaroute-test",
    apiKey: "lr_test_modal_routes",
    isActive: true,
    testStatus: "active",
  });
}

function dataUrlPng(bytes: number[]): string {
  return `data:image/png;base64,${Buffer.from(bytes).toString("base64")}`;
}

const SOURCE_BYTES = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3];
const SOURCE_IMAGE = dataUrlPng(SOURCE_BYTES);

test.beforeEach(async () => {
  await resetStorage();
  await seedLunaRouteConnection();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function installImageEditFetchMock() {
  const calls: Array<{
    url: string;
    auth: string;
    contentType: string;
    body: Uint8Array | string;
  }> = [];
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    const raw = init.body;
    const body =
      typeof raw === "string"
        ? raw
        : raw instanceof Uint8Array
          ? raw
          : raw instanceof ArrayBuffer
            ? new Uint8Array(raw)
            : new Uint8Array();
    calls.push({
      url: String(url),
      auth: headers.get("authorization") || "",
      contentType: headers.get("content-type") || "",
      body,
    });

    if (String(url).endsWith("/v1/images/uploads")) {
      return Response.json({ id: "img_source_1" });
    }
    if (String(url).endsWith("/v1/images/edits")) {
      return Response.json({ data: [{ url: "https://images.example/edited.png" }] });
    }
    throw new Error(`Unexpected URL: ${String(url)}`);
  };
  return calls;
}

function assertUploadThenEdit(calls: ReturnType<typeof installImageEditFetchMock>) {
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, "https://gw.lunaroute.com/v1/images/uploads");
  assert.equal(calls[0].auth, "Bearer lr_test_modal_routes");
  assert.equal(calls[0].contentType, "image/png");
  assert.deepEqual(Array.from(calls[0].body as Uint8Array), SOURCE_BYTES);

  assert.equal(calls[1].url, "https://gw.lunaroute.com/v1/images/edits");
  const editBody = JSON.parse(calls[1].body as string) as {
    model?: string;
    prompt?: string;
    image_ids?: string[];
  };
  assert.equal(editBody.model, "qwen-image-edit-2511");
  assert.equal(editBody.prompt, "make the background blue");
  assert.deepEqual(editBody.image_ids, ["img_source_1"]);
}

test("LunaRoute /v1/images/edits uploads source bytes before editing by image id", async () => {
  const calls = installImageEditFetchMock();
  const response = await imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "lunaroute/qwen-image-edit-2511",
        prompt: "make the background blue",
        images: [SOURCE_IMAGE],
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get(OMNIROUTE_RESPONSE_HEADERS.provider),
    getProviderAlias("lunaroute")
  );
  assert.equal(response.headers.get(OMNIROUTE_RESPONSE_HEADERS.model), "qwen-image-edit-2511");
  assert.ok(response.headers.get(OMNIROUTE_RESPONSE_HEADERS.requestId));
  assert.equal(response.headers.get("X-OmniRoute-Cost-Status"), "unknown");
  assert.equal((await response.json()).data[0].url, "https://images.example/edited.png");
  assertUploadThenEdit(calls);
});

test("LunaRoute edit model on /v1/images/generations uses the same upload/edit workflow", async () => {
  const calls = installImageEditFetchMock();
  const response = await imageGenerationRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "lunaroute/qwen-image-edit-2511",
        prompt: "make the background blue",
        image_url: SOURCE_IMAGE,
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data[0].url, "https://images.example/edited.png");
  assertUploadThenEdit(calls);
});

test("a synced LunaRoute GLM 5.3 Flash row still requires an explicit prefix", async () => {
  const [connection] = await providersDb.getProviderConnections({ provider: "lunaroute" });
  assert.ok(connection);
  const model = "glm-5.3-flash";
  await modelsDb.replaceSyncedAvailableModelsForConnection("lunaroute", connection.id, [
    { id: model },
  ]);
  assert.ok((await modelsDb.getActiveProvidersWithSyncedModel(model)).includes("lunaroute"));

  const bare = await getModelInfoCore(model, null);
  assert.notEqual(bare.provider, "lunaroute");
  assert.ok(!("candidateProviders" in bare) || !bare.candidateProviders?.includes("lunaroute"));
  const explicit = await getModelInfoCore(`lr/${model}`, null);
  assert.equal(explicit.provider, "lunaroute");
  assert.equal(explicit.model, model);
});

test("LunaRoute generation edits accept four unique references and reject five before uploading", async () => {
  const calls = installImageEditFetchMock();
  const sources = Array.from({ length: 5 }, (_, index) => dataUrlPng([...SOURCE_BYTES, index]));
  const edit = (imageUrls: string[]) =>
    imageGenerationRoute.POST(
      new Request("http://localhost/api/v1/images/generations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "lunaroute/qwen-image-edit-2511",
          prompt: "make the background blue",
          image_urls: imageUrls,
        }),
      })
    );

  const rejected = await edit(sources);
  assert.equal(rejected.status, 400);
  assert.match(JSON.stringify(await rejected.json()), /at most 4 reference images/);
  assert.equal(calls.length, 0);

  const accepted = await edit([...sources.slice(0, 4), sources[0]]);
  assert.equal(accepted.status, 200);
  assert.equal(calls.filter(({ url }) => url.endsWith("/uploads")).length, 4);
  assert.equal(JSON.parse(calls.at(-1)?.body as string).image_ids.length, 4);
});

test("provider-scoped LunaRoute embeddings canonicalize lr to lunaroute before dispatch", async () => {
  let upstreamBody: { model?: string; input?: unknown } | null = null;
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    assert.equal(String(url), "https://gw.lunaroute.com/v1/embeddings");
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer lr_test_modal_routes");
    upstreamBody = JSON.parse(String(init.body));
    return Response.json({
      object: "list",
      data: [{ object: "embedding", embedding: [0.1, 0.2], index: 0 }],
      model: "emb-qwen3",
      usage: { prompt_tokens: 1, total_tokens: 1 },
    });
  };

  const response = await providerEmbeddingsRoute.POST(
    new Request("http://localhost/api/v1/providers/lunaroute/embeddings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "emb-qwen3", input: "hello" }),
    }),
    { params: Promise.resolve({ provider: "lunaroute" }) }
  );

  assert.equal(response.status, 200);
  assert.deepEqual(upstreamBody, { model: "emb-qwen3", input: "hello" });
});

test("synced LunaRoute decision models are retyped under every catalog identity", async () => {
  const connections = await providersDb.getProviderConnections({ provider: "lunaroute" });
  const connection = connections[0];
  assert.ok(connection?.id, "seeded LunaRoute connection");
  await modelsDb.replaceSyncedAvailableModelsForConnection("lunaroute", connection.id, [
    { id: "clef-flash", name: "Clef Flash" },
    { id: "djev", name: "djev" },
  ]);
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();

  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as {
    data: Array<{ id: string; type?: string; supported_endpoints?: string[] }>;
  };
  const decisionRows = body.data.filter((model) =>
    /^(lr|lunaroute)\/(clef-flash|djev)$/.test(model.id)
  );
  assert.ok(decisionRows.length >= 2, "both decision models are listed");
  for (const row of decisionRows) {
    assert.equal(row.type, "decisions", `${row.id} must not be classified as a chat model`);
    assert.deepEqual(row.supported_endpoints, ["decisions"]);
  }
});

test("LunaRoute image edit returns a classified failure when a fetch rejects", async () => {
  const editInput = {
    model: "qwen-image-edit-2511",
    prompt: "make the background blue",
    images: [{ bytes: Buffer.from(SOURCE_BYTES), mime: "image/png" }],
    credentials: { apiKey: "lr_test_modal_routes" },
  };

  globalThis.fetch = async () => {
    throw new TypeError("fetch failed");
  };
  const uploadFailure = await handleLunaRouteImageEdit(editInput);
  assert.equal(uploadFailure.success, false);
  assert.equal((uploadFailure as { status: number }).status, 502);

  globalThis.fetch = async (url) => {
    if (String(url).endsWith("/v1/images/uploads")) return Response.json({ id: "img_source_1" });
    throw new TypeError("socket hang up");
  };
  const editFailure = await handleLunaRouteImageEdit(editInput);
  assert.equal(editFailure.success, false);
  assert.equal((editFailure as { status: number }).status, 502);

  const controller = new AbortController();
  controller.abort();
  globalThis.fetch = async () => {
    throw new DOMException("aborted", "AbortError");
  };
  const cancelled = await handleLunaRouteImageEdit({ ...editInput, signal: controller.signal });
  assert.equal(cancelled.success, false);
  assert.equal((cancelled as { status: number }).status, 499);
});

test("LunaRoute edit target inside an image combo uses the upload/edit workflow", async () => {
  await combosDb.createCombo({
    name: "lunaroute-edit-combo",
    models: ["lunaroute/qwen-image-edit-2511"],
    strategy: "priority",
  });
  const calls = installImageEditFetchMock();
  const response = await imageGenerationRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "lunaroute-edit-combo",
        prompt: "make the background blue",
        image_url: SOURCE_IMAGE,
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data[0].url, "https://images.example/edited.png");
  assertUploadThenEdit(calls);
});
