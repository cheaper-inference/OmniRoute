import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-desearch-web-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS, resolveSearchProviderId } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { normalizeDesearchSearchResponse } =
  await import("../../open-sse/handlers/search/desearchSearch.ts");
const { SEARCH_VALIDATOR_CONFIGS } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");

const provider = "desearch-search";
const query = "R&D + AI";
const key = "<DESEARCH_API_KEY>";
const validUrl = "https://example.com/first";
const searchOptions = { query, provider, searchType: "web", maxResults: 3 };

test.after(async () => {
  // The search route saves call logs in the background; a save that lands after the
  // reset reopens the database and writes call_logs/ while rmSync walks the directory.
  // Each finished save also schedules a call-log rotation on the next immediate.
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("registers Desearch for web search and checks keys using the balance endpoint", () => {
  assert.equal(resolveSearchProviderId("desearch"), provider);
  assert.deepEqual(SEARCH_PROVIDERS[provider].searchTypes, ["web"]);
  assert.equal(SEARCH_PROVIDERS[provider].maxMaxResults, 20);
  assert.deepEqual(AI_PROVIDERS[provider].serviceKinds, ["webSearch"]);

  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key, { baseUrl: "https://example.invalid" });
  assert.equal(probe.url, "https://api.desearch.ai/desearch/balance");
  assert.equal(probe.init.method, "GET");
  assert.equal(new Headers(probe.init.headers).get("Authorization"), key);
});

test.before(async () => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Desearch unit test",
    apiKey: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection.example.invalid" },
  });
});

test("the search route sends GET /web with pagination and normalizes ranked results", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      data: [
        { title: "First result", link: validUrl, snippet: "An excerpt" },
        { title: "Invalid scheme", link: "javascript:alert(1)", snippet: "" },
        { title: "", link: "https://example.com/second", snippet: "" },
        { title: "Third result", link: "https://example.com/third", snippet: "Trimmed locally" },
      ],
    })
  );
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        provider: "desearch",
        max_results: 2,
        offset: 7,
      }),
    })
  );

  const data = await response.json();
  assert.equal(response.status, 200, JSON.stringify(data));
  assert.equal(data.provider, provider);
  assert.deepEqual(
    data.results.map(({ title, url, snippet, citation }: (typeof data.results)[number]) => [
      title,
      url,
      snippet,
      citation.provider,
      citation.rank,
    ]),
    [
      ["First result", validUrl, "An excerpt", provider, 1],
      ["https://example.com/second", "https://example.com/second", "", provider, 2],
    ]
  );
  assert.equal(data.metrics.total_results_available, null);
  assert.equal(data.usage.search_cost_usd, 0.001);
  assert.equal(upstream.mock.callCount(), 1);
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  const url = new URL(String(input));
  assert.equal(`${url.origin}${url.pathname}`, "https://api.desearch.ai/web");
  assert.deepEqual(
    [...url.searchParams],
    [
      ["query", query],
      ["start", "7"],
    ]
  );
  assert.equal(init?.method, "GET");
  assert.equal(init?.redirect, "error");
  assert.equal(new Headers(init?.headers).get("Authorization"), key);
  assert.equal(init?.body, undefined);
});

test("the search route applies strict Desearch URL domain filters before limiting results", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      data: [
        { link: "https://ads.example.com/excluded" },
        { link: "https://other.example.net/outside" },
        { link: "https://notexample.com/lookalike" },
        { link: "https://docs.example.com/allowed" },
        { link: "https://example.com/allowed" },
        { link: "https://support.example.com/over-limit" },
      ],
    })
  );

  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        provider: "desearch",
        max_results: 2,
        strict_filters: true,
        filters: {
          include_domains: ["https://example.com:443/path"],
          exclude_domains: ["https://ads.example.com:8443/path"],
        },
      }),
    })
  );

  const data = await response.json();
  assert.equal(response.status, 200, JSON.stringify(data));
  assert.equal(data.provider, provider);
  assert.deepEqual(
    data.results.map(({ url, citation }: (typeof data.results)[number]) => [url, citation.rank]),
    [
      ["https://docs.example.com/allowed", 1],
      ["https://example.com/allowed", 2],
    ]
  );
});

test("an empty or malformed upstream result list produces an empty page", () => {
  for (const payload of [{ data: [] }, { data: null }, { data: [null, { link: "/relative" }] }]) {
    assert.deepEqual(normalizeDesearchSearchResponse(payload, assert.fail), {
      results: [],
      totalResults: null,
    });
  }
});

test("requires credentials and validates the offset before calling upstream", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected upstream call");
  });
  const missing = await handleSearch({ ...searchOptions, credentials: {} });
  assert.equal(missing.success, false);
  if (!missing.success) assert.equal(missing.status, 401);

  const invalidOffset = await handleSearch({
    ...searchOptions,
    offset: 101,
    credentials: { apiKey: key },
  });
  assert.equal(invalidOffset.success, false);
  if (!invalidOffset.success) {
    assert.equal(invalidOffset.status, 400);
    assert.match(invalidOffset.error, /offset must be an integer between 0 and 100/);
  }
  assert.equal(upstream.mock.callCount(), 0);
});

test("rejects an invalid key with a public error that omits upstream details", async (t) => {
  const canary = "desearch-unit-invalid-canary";
  const logs: string[] = [];
  const logger = (_tag: string, message: string) => logs.push(message);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ detail: "Invalid API key" }, { status: 401 })
  );
  const result = await handleSearch({
    ...searchOptions,
    query: "invalid key test",
    credentials: { apiKey: canary },
    log: { info: logger, error: logger, warn: logger },
  });

  assert.deepEqual(result, {
    success: false,
    status: 401,
    error: "Search provider desearch-search returned 401",
  });
  assert.ok(!JSON.stringify({ result, logs }).includes(canary));
});
