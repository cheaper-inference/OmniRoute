import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-upapi-web-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS, resolveSearchProviderId } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { buildUpapiSearchRequest, normalizeUpapiSearchResponse } =
  await import("../../open-sse/handlers/search/upapiSearch.ts");
const { SEARCH_VALIDATOR_CONFIGS, validateSearchProvider } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");

const provider = "upapi-search";
const query = "R&D + AI";
const key = "<UPAPI_API_KEY>";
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

test.before(async () => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "upAPI unit test",
    apiKey: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection.example.invalid" },
  });
});

test("registers upAPI for web search and checks keys with a one-result search", () => {
  assert.equal(resolveSearchProviderId("upapi"), provider);
  assert.deepEqual(SEARCH_PROVIDERS[provider].searchTypes, ["web"]);
  assert.equal(SEARCH_PROVIDERS[provider].baseUrl, "https://api.upapi.io/web-search.post");
  assert.equal(SEARCH_PROVIDERS[provider].fixedBaseUrl, true);
  assert.deepEqual(AI_PROVIDERS[provider].serviceKinds, ["webSearch"]);

  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key, { baseUrl: "https://example.invalid" });
  assert.equal(probe.url, "https://api.upapi.io/web-search.post");
  assert.equal(probe.init.method, "POST");
  assert.equal(probe.init.redirect, "error");
  assert.equal(new Headers(probe.init.headers).get("X-Api-Key"), key);
  assert.deepEqual(JSON.parse(String(probe.init.body)), { query: "test", maxResults: 1 });
});

test("key validation rejects a 404 from the fixed endpoint and keeps an exhausted quota valid", async (t) => {
  let status = 404;
  t.mock.method(globalThis, "fetch", async () => new Response("{}", { status }));
  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key);
  const run = () => validateSearchProvider(probe.url, probe.init, {}, false, provider);

  const missing = await run();
  assert.equal(missing.valid, false);
  assert.equal(missing.error, "upAPI validation failed. The search endpoint was not found.");

  status = 429;
  assert.equal((await run()).valid, true);
});

test("the search route sends POST /web-search.post and normalizes ranked results", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      success: true,
      results: [
        { position: 1, title: "First result", url: validUrl, snippet: "An excerpt" },
        { position: 2, title: "Invalid scheme", url: "javascript:alert(1)", snippet: "" },
        { position: 3, title: "", url: "https://example.com/second", snippet: "" },
        { position: 4, title: "Third result", url: "https://example.com/third", snippet: "Cut" },
      ],
      totalResults: 4,
    })
  );
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, provider: "upapi", max_results: 2, time_range: "week" }),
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
  assert.equal(upstream.mock.callCount(), 1);
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(String(input), "https://api.upapi.io/web-search.post");
  assert.equal(init?.method, "POST");
  assert.equal(init?.redirect, "error");
  assert.equal(new Headers(init?.headers).get("X-Api-Key"), key);
  assert.deepEqual(JSON.parse(String(init?.body)), { query, maxResults: 2, timeLimit: "w" });
});

test("the request builder sends only the query, the result limit and a mapped time limit", () => {
  const config = SEARCH_PROVIDERS[provider];
  const body = (maxResults: number, timeRange?: string) =>
    JSON.parse(
      String(
        buildUpapiSearchRequest(config, { query, maxResults, token: key, timeRange }).init.body
      )
    );

  assert.deepEqual(body(5), { query, maxResults: 5 });
  assert.deepEqual(body(5, "any"), { query, maxResults: 5 });
  assert.deepEqual(body(5, "month"), { query, maxResults: 5, timeLimit: "m" });
  assert.equal(body(500).maxResults, 100);
  assert.equal(body(0).maxResults, 1);

  const keyless = buildUpapiSearchRequest(config, { query, maxResults: 5 });
  assert.equal(new Headers(keyless.init.headers).has("X-Api-Key"), false);
});

test("the search route applies strict upAPI URL domain filters before limiting results", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      results: [
        { url: "https://ads.example.com/excluded" },
        { url: "https://other.example.net/outside" },
        { url: "https://notexample.com/lookalike" },
        { url: "https://docs.example.com/allowed" },
        { url: "https://example.com/allowed" },
        { url: "https://support.example.com/over-limit" },
      ],
    })
  );

  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        provider: "upapi",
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

test("the search route leaves upAPI out of the automatic choice and uses it when named", async (t) => {
  const hosts: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: Parameters<typeof fetch>[0]) => {
    hosts.push(new URL(String(input)).hostname);
    return Response.json({ results: [{ url: validUrl, title: "First result" }] });
  });
  const search = (extra: Record<string, unknown>) =>
    POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "no provider named", ...extra }),
      })
    );

  // A key is saved for upAPI (test.before), yet a search that names no provider skips it.
  await search({}).then((response) => response.text());
  assert.equal(
    hosts.some((host) => host === "api.upapi.io"),
    false,
    hosts.join(", ")
  );

  const named = await search({ provider: "upapi" });
  assert.equal(named.status, 200);
  assert.equal((await named.json()).provider, provider);
  assert.deepEqual(
    hosts.filter((host) => host === "api.upapi.io"),
    ["api.upapi.io"]
  );
});

test("an empty or malformed upstream result list produces an empty page", () => {
  for (const payload of [
    { results: [] },
    { results: null },
    { results: [null, { url: "/relative" }] },
    null,
  ]) {
    assert.deepEqual(normalizeUpapiSearchResponse(payload, assert.fail), {
      results: [],
      totalResults: null,
    });
  }
});

test("requires credentials before calling upstream", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected upstream call");
  });
  const missing = await handleSearch({ ...searchOptions, credentials: {} });
  assert.equal(missing.success, false);
  if (!missing.success) assert.equal(missing.status, 401);
  assert.equal(upstream.mock.callCount(), 0);
});

test("rejects an invalid key with a public error that omits upstream details", async (t) => {
  const canary = "upapi-unit-invalid-canary";
  const logs: string[] = [];
  const logger = (_tag: string, message: string) => logs.push(message);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: "Invalid API key" }, { status: 401 })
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
    error: "Search provider upapi-search returned 401",
  });
  assert.ok(!JSON.stringify({ result, logs }).includes(canary));
});
