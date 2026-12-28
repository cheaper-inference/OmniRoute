// AssetFeed (https://assetfeed.com/models) — embeddings and rerank behind one API key.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Isolated DATA_DIR before any module that may open the SQLite singleton
// (open-sse/handlers/rerank.ts pulls in @/lib/usageDb).
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-assetfeed-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { APIKEY_PROVIDERS, EMBEDDING_RERANK_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { getEmbeddingProvider, getEmbeddingDimension, parseEmbeddingModel } =
  await import("../../open-sse/config/embeddingRegistry.ts");
const { getRerankProvider, parseRerankModel, getAllRerankModels } =
  await import("../../open-sse/config/rerankRegistry.ts");
const { handleRerank } = await import("../../open-sse/handlers/rerank.ts");

const API = "https://api.assetfeed.com/api/v1/models";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("assetfeed is registered as an API-key provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS.assetfeed;
  assert.ok(entry, "APIKEY_PROVIDERS.assetfeed must be defined");
  assert.equal(entry.name, "AssetFeed");
  assert.equal(entry.alias, "assetfeed");
  assert.equal(EMBEDDING_RERANK_PROVIDER_IDS.has("assetfeed"), true);
});

test("assetfeed embeddings resolve with the vendor-prefixed upstream model id", () => {
  const provider = getEmbeddingProvider("assetfeed");
  assert.equal(provider?.baseUrl, `${API}/embeddings`);
  assert.equal(provider?.authHeader, "bearer");
  assert.deepEqual(parseEmbeddingModel("assetfeed/assetfeed-embed-v1.3"), {
    provider: "assetfeed",
    model: "assetfeed/assetfeed-embed-v1.3",
  });
  assert.equal(getEmbeddingDimension("assetfeed/assetfeed-embed-v1.3"), 768);
});

test("assetfeed rerank resolves with the vendor-prefixed upstream model id", () => {
  assert.equal(getRerankProvider("assetfeed")?.baseUrl, `${API}/rerank`);
  assert.deepEqual(parseRerankModel("assetfeed/assetfeed-rerank-v1"), {
    provider: "assetfeed",
    model: "assetfeed/assetfeed-rerank-v1",
  });
  assert.ok(getAllRerankModels().some((m) => m.id === "assetfeed/assetfeed-rerank-v1"));
});

test("handleRerank posts a Cohere-style body to AssetFeed and returns its results (mocked HTTP)", async () => {
  const realFetch = globalThis.fetch;
  const calls: Array<{ url: string; init: RequestInit }> = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), init });
    return new Response(
      JSON.stringify({
        results: [
          { index: 1, relevance_score: 0.9 },
          { index: 0, relevance_score: 0.1 },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  try {
    const res = await handleRerank({
      model: "assetfeed/assetfeed-rerank-v1",
      query: "q",
      documents: ["a", "b"],
      top_n: 2,
      credentials: { apiKey: "af-test-key" },
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(
      body.results.map((r: { index: number }) => r.index),
      [1, 0]
    );
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, `${API}/rerank`);
    assert.equal(
      (calls[0].init.headers as Record<string, string>).Authorization,
      "Bearer af-test-key"
    );
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), {
      model: "assetfeed/assetfeed-rerank-v1",
      query: "q",
      documents: ["a", "b"],
      top_n: 2,
      return_documents: true,
    });
  } finally {
    globalThis.fetch = realFetch;
  }
});

for (const [status, upstream, expected] of [
  [401, { error: { message: "Invalid API key" } }, "Invalid API key"],
  [400, { message: "documents must not be empty" }, "documents must not be empty"],
  [400, "not json", "Provider returned HTTP 400"],
] as const) {
  test(`handleRerank returns AssetFeed's HTTP ${status} as an error response (${expected})`, async () => {
    const realFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response(typeof upstream === "string" ? upstream : JSON.stringify(upstream), {
        status,
        headers: { "Content-Type": "application/json" },
      })) as typeof fetch;
    try {
      const res = await handleRerank({
        model: "assetfeed/assetfeed-rerank-v1",
        query: "q",
        documents: ["a", "b"],
        credentials: { apiKey: "af-bad-key" },
      });
      assert.equal(res.status, status);
      const body = await res.json();
      assert.equal(body.error.message, expected);
      assert.equal(body.results, undefined);
    } finally {
      globalThis.fetch = realFetch;
    }
  });
}
