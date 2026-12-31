import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-issue-25102-alpha-search-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "issue-25102-alpha-search-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const batchWriter = await import("../../src/lib/spend/batchWriter.ts");
const alphaSearchRoute = await import("../../src/app/api/v1/alpha/search/route.ts");

const originalFetch = globalThis.fetch;
const originalCodexAutoFlag = process.env.CODEX_SEARCH_AUTO_FALLBACK_ENABLED;
const DEAD_CONNECTION = "00000000-0000-4000-8000-00000000dead";

interface AlphaSearchResponseBody {
  encrypted_output: null;
  output: string;
  results: Array<{ title: string; url: string; snippet: string }>;
  usage: { queries_used: number; search_cost_usd: number };
}

interface RecordedCall {
  url: URL;
  headers: Record<string, string>;
  method: string;
}

async function seedConnection(provider: string, extra: Record<string, unknown> = {}) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-conn`,
    apiKey: `test-${provider}-test-key`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
    ...extra,
  });
}

function buildAlphaRequest(query: string, bearer?: string): Request {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  }
  return new Request("http://localhost/v1/alpha/search", {
    method: "POST",
    headers,
    body: JSON.stringify({
      commands: {
        search_query: [{ q: query }],
      },
      response_length: "short",
    }),
  });
}

function installFetchStub(
  responder: (call: RecordedCall) => Response | Promise<Response>
): RecordedCall[] {
  const calls: RecordedCall[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const rawUrl =
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const headers: Record<string, string> = {};
    new Headers(init.headers).forEach((value, name) => {
      headers[name.toLowerCase()] = value;
    });
    const call: RecordedCall = {
      url: new URL(rawUrl),
      headers,
      method: (init.method || "GET").toUpperCase(),
    };
    calls.push(call);
    return responder(call);
  }) as typeof fetch;
  return calls;
}

function ddgHtml(title: string, href: string, snippet: string): Response {
  const html = `
    <html><body>
      <table>
        <tr><td><a class="result-link" href="${href}">${title}</a></td></tr>
        <tr><td class="result-snippet">${snippet}</td></tr>
      </table>
    </body></html>
  `;
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
}

async function resetTestState(recreateDir: boolean) {
  globalThis.fetch = originalFetch;
  if (originalCodexAutoFlag === undefined) {
    delete process.env.CODEX_SEARCH_AUTO_FALLBACK_ENABLED;
  } else {
    process.env.CODEX_SEARCH_AUTO_FALLBACK_ENABLED = originalCodexAutoFlag;
  }
  await closeCallLogSaves(500);
  batchWriter.resetSpendBatchWriterForTests();
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (recreateDir) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

test.beforeEach(async () => {
  await resetTestState(true);
});

test.after(async () => {
  await resetTestState(false);
});

test("issue-25102: operator-configured SearXNG (http://127.0.0.1:8888/search) is selected as primary over paid providers and duckduckgo-free", async () => {
  await seedConnection("searxng-search", {
    authType: "none",
    apiKey: null,
    providerSpecificData: { baseUrl: "http://127.0.0.1:8888/search" },
  });
  await seedConnection("serper-search");
  await seedConnection("tavily-search");

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "127.0.0.1");
    assert.equal(call.url.port, "8888");
    assert.equal(call.url.pathname, "/search");
    return Response.json({
      results: [
        {
          title: "SearXNG Hit",
          url: "https://example.com/searxng",
          content: "Self-hosted result",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("omniroute searxng"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.origin, "http://127.0.0.1:8888");
  assert.equal(body.results.length, 1);
  assert.equal(body.results[0].url, "https://example.com/searxng");
  assert.equal(body.usage.search_cost_usd, 0);
});

test("issue-25102: unconfigured default SearXNG (http://localhost:8888/search) is skipped in favor of configured paid search providers", async () => {
  await seedConnection("searxng-search", {
    authType: "none",
    apiKey: null,
    providerSpecificData: { baseUrl: "http://localhost:8888/search" },
  });
  await seedConnection("tavily-search", { apiKey: "test-tavily-active" });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [
        {
          title: "Tavily Hit",
          url: "https://example.com/tavily",
          content: "Paid search result",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("skip default searxng"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "api.tavily.com");
  assert.equal(calls[0].headers.authorization, "Bearer test-tavily-active");
  assert.equal(body.results[0].url, "https://example.com/tavily");
});

test("issue-25102: configured paid search provider (not cheapest catalog entry) is selected instead of falling through to duckduckgo-free", async () => {
  await seedConnection("parallel-search", { apiKey: "test-parallel-active" });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.parallel.ai");
    return Response.json({
      results: [
        {
          title: "Parallel Hit",
          url: "https://example.com/parallel",
          excerpts: ["Parallel excerpt"],
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("configured paid provider"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "api.parallel.ai");
  assert.equal(calls[0].headers["x-api-key"], "test-parallel-active");
  assert.equal(body.results[0].url, "https://example.com/parallel");
});

test("issue-25102: blocked higher-priority candidate is skipped in favor of next configured candidate", async () => {
  await seedConnection("serper-search", { apiKey: "test-serper-blocked" });
  await seedConnection("tavily-search", { apiKey: "test-tavily-next" });
  await settingsDb.updateSettings({ blockedProviders: ["serper"] });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [
        {
          title: "Next Candidate",
          url: "https://example.com/next-after-block",
          content: "Selected after blocked serper",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("blocked serper"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "api.tavily.com");
  assert.equal(body.results[0].url, "https://example.com/next-after-block");
});

test("issue-25102: rate-limited higher-priority candidate is skipped in favor of next configured candidate", async () => {
  await seedConnection("serper-search", {
    apiKey: "test-serper-limited",
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  await seedConnection("tavily-search", { apiKey: "test-tavily-healthy" });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [
        {
          title: "Healthy Candidate",
          url: "https://example.com/next-after-ratelimit",
          content: "Selected after rate-limited serper",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("rate-limited serper"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "api.tavily.com");
  assert.equal(body.results[0].url, "https://example.com/next-after-ratelimit");
});

test("issue-25102: settings.searchProviderOrder is respected over default cost ranking", async () => {
  await seedConnection("serper-search", { apiKey: "test-serper-cheaper" });
  await seedConnection("tavily-search", { apiKey: "test-tavily-preferred" });
  await settingsDb.updateSettings({ searchProviderOrder: ["tavily-search", "serper-search"] });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [
        {
          title: "Preferred Tavily",
          url: "https://example.com/preferred-tavily",
          content: "Ordered first by settings.searchProviderOrder",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("preferred order"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "api.tavily.com");
  assert.equal(body.results[0].url, "https://example.com/preferred-tavily");
});

test("issue-25102: settings.searchProviderOrder supports borrowed credential fallbacks (ollama-cloud -> ollama-search)", async () => {
  await seedConnection("ollama-cloud", { apiKey: "test-ollama-borrowed" });
  await seedConnection("tavily-search", { apiKey: "test-tavily-secondary" });
  await settingsDb.updateSettings({ searchProviderOrder: ["ollama-search", "tavily-search"] });

  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "ollama.com");
    return Response.json({
      results: [
        {
          title: "Ollama Borrowed",
          url: "https://example.com/ollama-borrowed",
          content: "Served via borrowed ollama-cloud credential",
        },
      ],
    });
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("borrowed ollama"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "ollama.com");
  assert.equal(calls[0].headers.authorization, "Bearer test-ollama-borrowed");
  assert.equal(body.results[0].url, "https://example.com/ollama-borrowed");
});

test("issue-25102: codex-search in searchProviderOrder respects auto-fallback flag and web_search model lock", async () => {
  const codexConn = await seedConnection("codex", { apiKey: "test-codex-borrowed" });
  await seedConnection("tavily-search", { apiKey: "test-tavily-fallback" });
  await settingsDb.updateSettings({ searchProviderOrder: ["codex-search", "tavily-search"] });

  // Default (flag off): codex-search is excluded from preferredOrder, so tavily-search wins.
  delete process.env.CODEX_SEARCH_AUTO_FALLBACK_ENABLED;
  const callsFlagOff = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [{ title: "Tavily Flag Off", url: "https://example.com/flag-off", content: "ok" }],
    });
  });

  const resFlagOff = await alphaSearchRoute.POST(buildAlphaRequest("codex flag off"));
  assert.equal(resFlagOff.status, 200, await resFlagOff.clone().text());
  assert.equal(callsFlagOff.length, 1);
  assert.equal(callsFlagOff[0].url.hostname, "api.tavily.com");

  // Flag on, but codex-search web_search model-locked on this connection: skipped to tavily-search.
  process.env.CODEX_SEARCH_AUTO_FALLBACK_ENABLED = "true";
  locks.lockModel(
    "codex-search",
    String(codexConn.id),
    "web_search",
    "rate_limit_exceeded",
    60_000
  );

  const callsLocked = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [{ title: "Tavily Locked", url: "https://example.com/locked", content: "ok" }],
    });
  });

  const resLocked = await alphaSearchRoute.POST(buildAlphaRequest("codex locked"));
  assert.equal(resLocked.status, 200, await resLocked.clone().text());
  assert.equal(callsLocked.length, 1);
  assert.equal(callsLocked[0].url.hostname, "api.tavily.com");
});

test("issue-25102: connection-scoped API key (GHSA-3w2r) only uses in-scope connections and refuses duckduckgo-free without noauth", async () => {
  await seedConnection("serper-search", { apiKey: "test-serper-out-of-scope" });
  const tavilyConn = await seedConnection("tavily-search", { apiKey: "test-tavily-in-scope" });

  const scopedKey = await apiKeysDb.createApiKey("alpha-scoped-tavily", "machine-25102", [], {
    allowedConnections: [String(tavilyConn.id)],
  });
  const disjointKey = await apiKeysDb.createApiKey("alpha-disjoint", "machine-25102", [], {
    allowedConnections: [DEAD_CONNECTION],
  });
  const noauthKey = await apiKeysDb.createApiKey("alpha-noauth", "machine-25102", [], {
    allowedConnections: ["noauth"],
  });

  // In-scope connection wins over cheaper out-of-scope serper-search.
  const scopedCalls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [{ title: "Scoped", url: "https://example.com/scoped", content: "ok" }],
    });
  });
  const scopedRes = await alphaSearchRoute.POST(buildAlphaRequest("scoped query", scopedKey.key));
  assert.equal(scopedRes.status, 200, await scopedRes.clone().text());
  assert.equal(scopedCalls.length, 1);
  assert.equal(scopedCalls[0].headers.authorization, "Bearer test-tavily-in-scope");

  // Disjoint scope without noauth makes zero outbound requests (no duckduckgo-free fallback).
  const disjointCalls = installFetchStub(() => {
    throw new Error("disjoint key must not reach any upstream provider");
  });
  const disjointRes = await alphaSearchRoute.POST(
    buildAlphaRequest("disjoint query", disjointKey.key)
  );
  assert.equal(disjointRes.status, 400);
  assert.equal(disjointCalls.length, 0);

  // Scope explicitly naming `noauth` admits the duckduckgo-free fallback.
  const noauthCalls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "lite.duckduckgo.com");
    return ddgHtml("Noauth DDG", "https://example.com/noauth-ddg", "Keyless allowed");
  });
  const noauthRes = await alphaSearchRoute.POST(buildAlphaRequest("noauth query", noauthKey.key));
  assert.equal(noauthRes.status, 200, await noauthRes.clone().text());
  assert.equal(noauthCalls.length, 1);
  assert.equal(noauthCalls[0].url.hostname, "lite.duckduckgo.com");
});

test("issue-25102: falls back to duckduckgo-free when no configured candidate is available, unless duckduckgo-free is blocked", async () => {
  const calls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "lite.duckduckgo.com");
    return ddgHtml("DDG Fallback", "https://example.com/ddg", "Last resort");
  });

  const response = await alphaSearchRoute.POST(buildAlphaRequest("no configured providers"));
  assert.equal(response.status, 200, await response.clone().text());
  const body = (await response.json()) as AlphaSearchResponseBody;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.hostname, "lite.duckduckgo.com");
  assert.equal(body.results[0].url, "https://example.com/ddg");

  // Blocking duckduckgo-free with no configured candidates returns 400 without outbound calls.
  await settingsDb.updateSettings({ blockedProviders: ["duckduckgo-free"] });
  const blockedCalls = installFetchStub(() => {
    throw new Error("blocked duckduckgo-free must not be contacted");
  });
  const blockedRes = await alphaSearchRoute.POST(buildAlphaRequest("ddg blocked"));
  assert.equal(blockedRes.status, 400);
  assert.equal(blockedCalls.length, 0);
});

test("issue-25102: expired-only candidate is skipped in favor of a later usable candidate and falls back to duckduckgo-free when none remain", async () => {
  await seedConnection("serper-search", {
    isActive: true,
    testStatus: "expired",
    apiKey: "test-serper-expired",
  });
  await seedConnection("tavily-search", {
    isActive: true,
    testStatus: "active",
    apiKey: "test-tavily-usable",
  });

  const usableCalls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "api.tavily.com");
    return Response.json({
      results: [{ title: "Tavily Usable", url: "https://example.com/usable", content: "ok" }],
    });
  });

  const usableRes = await alphaSearchRoute.POST(buildAlphaRequest("skip expired to usable"));
  assert.equal(usableRes.status, 200, await usableRes.clone().text());
  assert.equal(usableCalls.length, 1);
  assert.equal(usableCalls[0].headers.authorization, "Bearer test-tavily-usable");

  // When only expired connections exist, skip the diagnostic sentinel and reach duckduckgo-free.
  await resetTestState(true);
  await seedConnection("tavily-search", {
    isActive: true,
    testStatus: "expired",
    apiKey: "test-tavily-expired",
  });

  const ddgCalls = installFetchStub((call) => {
    assert.equal(call.url.hostname, "lite.duckduckgo.com");
    return ddgHtml("DDG After Expired", "https://example.com/ddg-expired", "Free fallback");
  });

  const ddgRes = await alphaSearchRoute.POST(buildAlphaRequest("only expired configured"));
  assert.equal(ddgRes.status, 200, await ddgRes.clone().text());
  const ddgBody = (await ddgRes.json()) as AlphaSearchResponseBody;
  assert.equal(ddgCalls.length, 1);
  assert.equal(ddgCalls[0].url.hostname, "lite.duckduckgo.com");
  assert.equal(ddgBody.results[0].url, "https://example.com/ddg-expired");
});
