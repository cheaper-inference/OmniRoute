// Hosted web search (the chat `web_search` builtin) runs for the chat caller's
// API key, so it must stay inside that key's connection scope the way
// /v1/search does. Scenarios adapted from #21408.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hosted-search-scope-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "hosted-search-scope-test";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const settings = await import("../../src/lib/db/settings.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const { executeWebSearch } = await import("../../src/lib/search/executeWebSearch.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");

const originalFetch = globalThis.fetch;
const hit = { title: "Docs", url: "https://example.com/docs", snippet: "Official documentation" };
let sequence = 0;
const query = (label: string) => label + " " + ++sequence;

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

/** An Ollama key outside any test scope, plus a configured SearXNG (also outside it). */
async function seedOutsideConnections() {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  await seed("searxng-search", null, {
    providerSpecificData: { baseUrl: "https://search.example.com" },
  });
}

async function scopedKey(name: string, allowedConnections: string[]) {
  return keys.createApiKey(name, "test-machine", [], { allowedConnections });
}

/** Records each upstream call as host + Authorization header; every call succeeds. */
function recordFetch(status = 200) {
  const calls: Array<{ host: string; key: string | null }> = [];
  globalThis.fetch = async (url, init) => {
    const host = new URL(String(url)).hostname;
    calls.push({ host, key: new Headers(init?.headers).get("Authorization") });
    return status === 200
      ? Response.json({ results: [hit] })
      : Response.json({ error: "unavailable" }, { status });
  };
  return calls;
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("auto-selected search keeps the primary, borrowed keys and alternates inside the caller scope", async () => {
  await seedOutsideConnections();
  const own = await seed("ollama-cloud", "allowed-key", { priority: 2 });
  const key = await scopedKey("scoped tool search", [String(own.id)]);
  const calls = recordFetch(503);

  const outcome = await executeWebSearch({
    query: query("scoped failure"),
    apiKeyId: key.id,
  }).catch((error: unknown) => error);

  assert.ok(outcome instanceof Error, "the in-scope provider failed and nothing else may run");
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer allowed-key" }]);
});

test("explicit search cannot borrow a key outside the caller scope", async () => {
  await seedOutsideConnections();
  const key = await scopedKey("explicit scoped search", ["unrelated-connection"]);
  const calls = recordFetch();

  await assert.rejects(
    executeWebSearch({
      query: query("explicit forbidden"),
      provider: "ollama-search",
      apiKeyId: key.id,
    }),
    /No credentials configured for search provider: ollama-search/
  );
  assert.deepEqual(calls, []);
});

test("scoped search does not reuse an unscoped cached result from another connection", async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const calls = recordFetch();
  const input = { query: query("cache partition"), provider: "ollama-search" };
  await executeWebSearch(input);

  const own = await seed("ollama-cloud", "allowed-key", { priority: 2 });
  const key = await scopedKey("cached scoped search", [String(own.id)]);
  const result = await executeWebSearch({ ...input, apiKeyId: key.id });

  assert.equal(result.cached, false);
  assert.deepEqual(
    calls.map((call) => call.key),
    ["Bearer outside-key", "Bearer allowed-key"]
  );
});

test("unknown and deleted API key ids fail closed before search or cache lookup", async () => {
  await seedOutsideConnections();
  const deleted = await keys.createApiKey("deleted tool caller", "test-machine");
  await keys.deleteApiKey(deleted.id);
  const calls = recordFetch();

  for (const apiKeyId of ["missing-key", deleted.id]) {
    await assert.rejects(
      executeWebSearch({ query: query("unknown caller"), provider: "ollama-search", apiKeyId }),
      (error: unknown) =>
        error instanceof Error &&
        /API key/.test(error.message) &&
        (error as { statusCode?: number }).statusCode === 403
    );
  }
  assert.deepEqual(calls, []);
});

test('the keyless chat sentinel apiKeyId "local" searches unscoped', async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const calls = recordFetch();

  const result = await executeWebSearch({
    query: query("local caller"),
    provider: "ollama-search",
    apiKeyId: "local",
  });

  assert.equal(result.data.provider, "ollama-search");
  assert.deepEqual(calls, [{ host: "ollama.com", key: "Bearer outside-key" }]);
});

test("the synthetic env-key and self-loop identities search unscoped", async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  const calls = recordFetch();

  for (const apiKeyId of ["env-key", "self-loop"]) {
    const result = await executeWebSearch({
      query: query("synthetic caller " + apiKeyId),
      provider: "ollama-search",
      apiKeyId,
    });
    assert.equal(result.data.provider, "ollama-search");
  }
  assert.deepEqual(
    calls.map((call) => call.key),
    ["Bearer outside-key", "Bearer outside-key"]
  );
});

test("an explicitly requested provider in blockedProviders is refused", async () => {
  await seed("ollama-cloud", "outside-key", { priority: 1 });
  await settings.updateSettings({ blockedProviders: ["ollama-search"] });
  const calls = recordFetch();

  await assert.rejects(
    executeWebSearch({ query: query("blocked explicit"), provider: "ollama-search" }),
    (error: unknown) =>
      error instanceof Error &&
      /blocked by security policy/.test(error.message) &&
      (error as { statusCode?: number }).statusCode === 403
  );
  assert.deepEqual(calls, []);
});

test("a connection-scoped key reaches a caller base URL only when its scope admits noauth", async () => {
  const input = {
    provider: "searxng-search",
    provider_options: { baseUrl: "https://public-search.example.com" },
  };
  const calls = recordFetch();

  const scoped = await scopedKey("scoped keyless search", ["unrelated-connection"]);
  await assert.rejects(
    executeWebSearch({ ...input, query: query("keyless refused"), apiKeyId: scoped.id }),
    /searxng-search is not configured/
  );
  assert.deepEqual(calls, []);

  const keyless = await scopedKey("noauth keyless search", ["noauth"]);
  const result = await executeWebSearch({
    ...input,
    query: query("keyless admitted"),
    apiKeyId: keyless.id,
  });
  assert.equal(result.data.provider, "searxng-search");
  assert.deepEqual(
    calls.map((call) => call.host),
    ["public-search.example.com"]
  );
});

test("a connection-scoped key does not fall back to keyless DuckDuckGo", async () => {
  const key = await scopedKey("scoped fallback", ["unrelated-connection"]);
  const calls = recordFetch();

  await assert.rejects(
    executeWebSearch({ query: query("no keyless fallback"), apiKeyId: key.id }),
    /No credentials configured for any search provider/
  );
  assert.deepEqual(calls, []);
});

test("an unscoped caller base URL stays available without a stored search connection", async () => {
  const calls = recordFetch();

  const result = await executeWebSearch({
    query: query("caller public URL"),
    provider: "searxng-search",
    provider_options: { baseUrl: "https://public-search.example.com" },
  });

  assert.equal(result.data.provider, "searxng-search");
  assert.deepEqual(
    calls.map((call) => call.host),
    ["public-search.example.com"]
  );
});
