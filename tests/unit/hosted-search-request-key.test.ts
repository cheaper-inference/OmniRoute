// The chat `web_search` builtin searches for the API key that sent the request. The skills
// context's apiKeyId is the memory owner, which is "local" when the request opts out of memory
// (x-omniroute-no-memory), so the request's own key travels separately as requestApiKeyId.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setImmediate as nextTurn } from "node:timers/promises";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hosted-search-request-key-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "hosted-search-request-key-test";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const costLedger = await import("../../src/lib/db/costLedger.ts");
const batchWriter = await import("../../src/lib/spend/batchWriter.ts");
const { interceptToolCalls, executeServerOwned } =
  await import("../../src/lib/skills/interception.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");

const originalFetch = globalThis.fetch;
const ADAPTER_BASE = "http://127.0.0.1:9091/adapter";
let sequence = 0;

async function seed(provider: string, apiKey: string | null, extra: Record<string, unknown> = {}) {
  return providers.createProviderConnection({
    provider,
    apiKey,
    name: provider + "-" + ++sequence,
    authType: apiKey ? "apikey" : "none",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
    ...extra,
  });
}

/** Records each upstream call as host + Authorization header and answers with `body`. */
function recordFetch(body: unknown) {
  const calls: Array<{ host: string; key: string | null }> = [];
  globalThis.fetch = async (url, init) => {
    calls.push({
      host: new URL(String(url)).hostname,
      key: new Headers(init?.headers).get("Authorization"),
    });
    return Response.json(body);
  };
  return calls;
}

/** A search call as the chat pipeline sees it when the request opted out of memory. */
function noMemoryContext(requestApiKeyId: string | null) {
  return {
    apiKeyId: "local",
    requestApiKeyId,
    sessionId: "session-" + ++sequence,
    requestId: "request-" + sequence,
    builtinToolNames: ["web_search"],
  };
}

function searchCall(args: Record<string, unknown>) {
  return {
    id: "call-" + ++sequence,
    name: "web_search",
    arguments: { query: "q" + sequence, ...args },
  };
}

/** Two Ollama search keys; the API key's scope admits only the second one. */
async function seedScopedKey() {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const own = await seed("ollama-cloud", "allowed-key", { priority: 2 });
  return keys.createApiKey("scoped chat key", "test-machine", [], {
    allowedConnections: [String(own.id)],
  });
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  batchWriter.resetSpendBatchWriterForTests();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  batchWriter.resetSpendBatchWriterForTests();
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("a request that opts out of memory still searches inside its API key's scope", async () => {
  const key = await seedScopedKey();
  const calls = recordFetch({
    results: [{ title: "Docs", url: "https://example.com", snippet: "s" }],
  });

  const [result] = await interceptToolCalls(
    [searchCall({ provider: "ollama-search" })],
    noMemoryContext(key.id)
  );

  assert.equal((result.result as Record<string, unknown>).success, true, JSON.stringify(result));
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer allowed-key" }]);
});

test("the server-owned tool loop also searches inside the request's API key scope", async () => {
  const key = await seedScopedKey();
  const calls = recordFetch({
    results: [{ title: "Docs", url: "https://example.com", snippet: "s" }],
  });

  const [result] = await executeServerOwned(
    [searchCall({ provider: "ollama-search" })],
    noMemoryContext(key.id)
  );

  assert.equal((result.result as Record<string, unknown>).success, true, JSON.stringify(result));
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer allowed-key" }]);
});

test("a request that opts out of memory pays for its search with its own API key", async () => {
  await seed("searxng-search", null, {
    providerSpecificData: { baseUrl: ADAPTER_BASE, trustReportedCost: true },
  });
  const key = await keys.createApiKey("paying chat key", "test-machine");
  recordFetch({
    results: [{ title: "Result", url: "https://example.com/r", content: "snippet" }],
    usage: { search_cost_usd: 0.25, request_id: "req-no-memory" },
  });

  const [result] = await interceptToolCalls(
    [searchCall({ provider: "searxng-search" })],
    noMemoryContext(key.id)
  );
  assert.equal((result.result as Record<string, unknown>).success, true, JSON.stringify(result));

  let rows = costLedger.listLedgerEntries(key.id);
  for (let i = 0; i < 500 && rows.length === 0; i++) {
    await nextTurn();
    rows = costLedger.listLedgerEntries(key.id);
  }
  assert.equal(rows.length, 1);
  assert.equal(rows[0].amountUsd, 0.25);
  assert.equal(rows[0].requestId, "req-no-memory");
});

test("a request authenticated by the environment key searches unscoped, as with memory on", async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const calls = recordFetch({
    results: [{ title: "Docs", url: "https://example.com", snippet: "s" }],
  });

  const [result] = await interceptToolCalls(
    [searchCall({ provider: "ollama-search" })],
    noMemoryContext("env-key")
  );

  assert.equal((result.result as Record<string, unknown>).success, true, JSON.stringify(result));
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer outside-key" }]);
});

test("a keyless request still searches unscoped", async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const calls = recordFetch({
    results: [{ title: "Docs", url: "https://example.com", snippet: "s" }],
  });

  const [result] = await interceptToolCalls(
    [searchCall({ provider: "ollama-search" })],
    noMemoryContext(null)
  );

  assert.equal((result.result as Record<string, unknown>).success, true, JSON.stringify(result));
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer outside-key" }]);
});
