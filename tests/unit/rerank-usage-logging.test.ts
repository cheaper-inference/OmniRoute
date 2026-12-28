import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-rerank-usage-228-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { createProviderNode, createProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { getCallLogs, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/rerank/route.ts");
const { handleRerank, extractRerankUsage } = await import("../../open-sse/handlers/rerank.ts");

interface RerankLogRow {
  id: string;
  model: string;
  provider: string;
  status: number;
  tokens: { in: number; out: number };
  usageProvenance: string | null;
}

// find-fn shared by the three cases below
async function findLog(model: string): Promise<RerankLogRow> {
  const logs = (await getCallLogs({ limit: 50 })) as unknown as RerankLogRow[];
  const row = logs.find((l) => l.model === model && l.status === 200);
  assert.ok(row, `Expected a 200 call log entry for ${model}`);
  return row;
}

test.describe("rerank upstream usage lands in call_logs", () => {
  const originalFetch = globalThis.fetch;

  test.after(() => {
    globalThis.fetch = originalFetch;
    core.resetDbInstance();
    try {
      fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // ignore
    }
  });

  test("dynamic provider_node path: usage.total_tokens maps to tokens_in, provenance reported", async () => {
    const now = new Date().toISOString();
    await createProviderNode({
      id: "reranknode",
      name: "reranknode",
      type: "openai",
      prefix: "reranknode",
      baseUrl: "http://127.0.0.1:8216/v1",
      createdAt: now,
      updatedAt: now,
    });
    await createProviderConnection({
      id: "conn-reranknode",
      provider: "reranknode",
      authType: "apikey",
      name: "reranknode",
      apiKey: "test-token",
      createdAt: now,
      updatedAt: now,
    });
    invalidateDbCache("nodes");
    invalidateDbCache("connections");

    globalThis.fetch = async (url: string | URL | Request) => {
      assert.equal(String(url), "http://127.0.0.1:8216/v1/rerank");
      return new Response(
        JSON.stringify({
          results: [
            { index: 0, relevance_score: 0.95 },
            { index: 1, relevance_score: 0.2 },
          ],
          usage: { total_tokens: 123 },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const req = new Request("http://localhost:20128/api/v1/rerank", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "reranknode/qwen3-rerank",
        query: "test query",
        documents: ["doc1", "doc2"],
      }),
    });

    const res = await POST(req, {} as Record<string, unknown>);
    assert.equal(res.status, 200);

    await waitForCallLogSaves(15000);
    const row = await findLog("reranknode/qwen3-rerank");
    assert.equal(row.tokens.in, 123);
    assert.equal(row.usageProvenance, "reported");
  });

  test("cloud registry path (alibaba-qwen3 format): usage.total_tokens maps to tokens_in", async () => {
    globalThis.fetch = async (url: string | URL | Request) => {
      assert.equal(String(url), "http://127.0.0.1:8217/v1/reranks");
      return new Response(
        JSON.stringify({
          results: [{ index: 0, relevance_score: 0.9 }],
          usage: { total_tokens: 77 },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const res = await handleRerank({
      model: "rerankcloud/qwen3-rerank",
      query: "test query",
      documents: ["doc1", "doc2"],
      top_n: 2,
      credentials: { apiKey: "test-token" },
      resolvedProvider: {
        id: "rerankcloud",
        baseUrl: "http://127.0.0.1:8217/v1/reranks",
        authType: "apikey",
        authHeader: "bearer",
        format: "alibaba-qwen3",
      },
      resolvedModel: "qwen3-rerank",
    });
    assert.equal(res.status, 200);

    await waitForCallLogSaves(15000);
    const row = await findLog("rerankcloud/qwen3-rerank");
    assert.equal(row.tokens.in, 77);
    assert.equal(row.usageProvenance, "reported");
  });

  test("no usage in the upstream body keeps tokens_in 0 and provenance absent", async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          results: [{ index: 0, relevance_score: 0.5 }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );

    const req = new Request("http://localhost:20128/api/v1/rerank", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "reranknode/qwen3-rerank",
        query: "second query",
        documents: ["doc1"],
      }),
    });

    const res = await POST(req, {} as Record<string, unknown>);
    assert.equal(res.status, 200);

    await waitForCallLogSaves(15000);
    const logs = (await getCallLogs({ limit: 50 })) as unknown as RerankLogRow[];
    const row = logs.find(
      (l) => l.model === "reranknode/qwen3-rerank" && l.status === 200 && l.tokens.in === 0
    );
    assert.ok(row, "Expected the usage-less rerank row (tokens_in 0)");
    assert.equal(row.usageProvenance, "absent");
  });
});

test.describe("extractRerankUsage", () => {
  test("reads a flat usage object and returns only finite numbers", () => {
    assert.deepEqual(extractRerankUsage({ usage: { total_tokens: 123 } }), {
      prompt_tokens: undefined,
      total_tokens: 123,
    });
    assert.deepEqual(extractRerankUsage({ usage: { prompt_tokens: 30, total_tokens: 50 } }), {
      prompt_tokens: 30,
      total_tokens: 50,
    });
  });

  test("non-numeric usage fields are dropped", () => {
    assert.deepEqual(extractRerankUsage({ usage: { total_tokens: NaN } }), {
      prompt_tokens: undefined,
      total_tokens: undefined,
    });
    assert.deepEqual(extractRerankUsage({ usage: { total_tokens: "123" } }), {
      prompt_tokens: undefined,
      total_tokens: undefined,
    });
    assert.deepEqual(extractRerankUsage({ usage: { total_tokens: Infinity } }), {
      prompt_tokens: undefined,
      total_tokens: undefined,
    });
  });

  test("missing or malformed usage shapes return null", () => {
    assert.equal(extractRerankUsage({ results: [] }), null);
    assert.equal(extractRerankUsage({ usage: null }), null);
    assert.equal(extractRerankUsage({ usage: "123" }), null);
    assert.equal(extractRerankUsage({ usage: [1, 2] }), null);
    assert.equal(extractRerankUsage(null), null);
    assert.equal(extractRerankUsage([1, 2]), null);
    assert.equal(extractRerankUsage("body"), null);
  });
});
