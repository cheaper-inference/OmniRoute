import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-cloudflare-embeddings-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";
process.env.APP_LOG_TO_FILE = "false";
process.env.CLOUDFLARE_ACCOUNT_ID = "fallback-account";
process.env.CATALOG_BUILD_TIMEOUT_MS ??= "180000";

const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { GET, POST } = await import("../../src/app/api/v1/embeddings/route.ts");

const provider = "cloudflare-ai";
const accountId = "connection-account";
const token = "cf-test-token";
const model = "@cf/baai/bge-base-en-v1.5";
const width = 768;
const credentials = { apiKey: token, providerSpecificData: { accountId } };
const usage = { prompt_tokens: 3, total_tokens: 3 };

test.before(async () => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Workers AI",
    ...credentials,
    isActive: true,
    testStatus: "active",
  });
});

test.after(async () => {
  try {
    assert.ok(await waitForCallLogSaves(10_000), "call log saves must finish before DB cleanup");
  } finally {
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true });
  }
});

function embedding(index: number, value: number, dimensions = width) {
  return { object: "embedding", index, embedding: Array<number>(dimensions).fill(value) };
}

test("lists the Cloudflare BGE models and widths on GET /v1/embeddings", async (t) => {
  t.mock.method(aiHordeImageCatalog, "ensureFresh", async () => {});
  const response = await GET(new Request("http://localhost/v1/embeddings"));
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as {
    data: Array<{ id: string; type: string; dimensions?: number }>;
  };
  for (const [id, dimensions] of [
    [model, width],
    ["@cf/baai/bge-large-en-v1.5", 1024],
    ["@cf/baai/bge-m3", 1024],
  ]) {
    const entry = data.find((item) => item.id === `${provider}/${id}`);
    assert.ok(entry, `missing embedding model ${id}`);
    assert.equal(entry.type, "embedding");
    assert.equal(entry.dimensions, dimensions);
  }
});

test("routes one string through the selected Cloudflare connection using the cf alias", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ object: "list", data: [embedding(0, 0.5)], model, usage })
  );
  const response = await POST(
    new Request("http://localhost/v1/embeddings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: `cf/${model}`, input: "hello", dimensions: width }),
    })
  );
  const result: unknown = await response.json();
  assert.equal(response.status, 200, JSON.stringify(result));
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(
    String(url),
    "https://api.cloudflare.com/client/v4/accounts/connection-account/ai/v1/embeddings"
  );
  assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${token}`);
  assert.equal(init?.method, "POST");
  assert.deepEqual(JSON.parse(String(init?.body)), { model, input: "hello" });
  assert.deepEqual(result, {
    object: "list",
    data: [embedding(0, 0.5)],
    model: `${provider}/${model}`,
    usage,
  });
});

test("sends a batch in one request and returns base64 vectors in input order", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: [embedding(1, -1.25), embedding(0, 0.5)] })
  );
  const input = ["first", "second"];
  const result = await handleEmbedding({
    body: { model: `${provider}/${model}`, input, encoding_format: "base64" },
    credentials,
  });
  assert.equal(result.success, true, result.error);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [, init] = fetchMock.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.deepEqual(JSON.parse(String(init?.body)), { model, input });
  const rows = result.data?.data as Array<{ index: number; embedding: string }>;
  assert.deepEqual(
    rows.map((row) => row.index),
    [0, 1]
  );
  for (const [index, value] of [0.5, -1.25].entries()) {
    const bytes = Buffer.from(rows[index].embedding, "base64");
    assert.equal(bytes.length, width * 4);
    assert.equal(bytes.readFloatLE(0), value);
  }
});

test("accepts the unprefixed BGE model ID from the provider model catalog", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: [embedding(0, 0.5)], usage })
  );
  const result = await handleEmbedding({ body: { model, input: "hello" }, credentials });
  assert.equal(result.success, true, result.error);
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(result.data?.model, `${provider}/${model}`);
});

test("rejects a missing batch row, duplicate index or incorrect vector width", async (t) => {
  let data = [embedding(0, 0.5)];
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ data }));
  const body = { model: `${provider}/${model}`, input: ["first", "second"] };
  for (const rows of [
    [embedding(0, 0.5)],
    [embedding(0, 0.5), embedding(0, 0.25)],
    [embedding(0, 0.5), embedding(1, 0.25, width - 1)],
  ]) {
    data = rows;
    const result = await handleEmbedding({ body, credentials });
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
  }
  assert.equal(fetchMock.mock.callCount(), 3);
});

test("rejects invalid account IDs, token input and incompatible dimensions before fetching", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const request = { model: `${provider}/${model}`, input: "hello" };
  for (const params of [
    { body: request, credentials: { apiKey: token, providerSpecificData: { accountId: ".." } } },
    { body: { ...request, input: [11, 22] }, credentials },
    { body: { ...request, dimensions: 1024 }, credentials },
  ]) {
    const result = await handleEmbedding(params);
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error ?? "", /account id|text input|768/i);
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});
