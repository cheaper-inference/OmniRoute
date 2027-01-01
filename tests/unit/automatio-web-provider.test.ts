import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-automatio-web-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS, autoSearchCandidates, resolveSearchProviderId } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { buildAutomatioSearchRequest, normalizeAutomatioSearchResponse } =
  await import("../../open-sse/handlers/search/automatioSearch.ts");
const { SearchEnvelopeError } = await import("../../open-sse/handlers/search/envelopeError.ts");
const { SEARCH_VALIDATOR_CONFIGS, validateSearchProvider } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");

const provider = "automatio-search";
const endpoint = "https://automatio.ai/api/v1/tools/web_search";
const key = "<AUTOMATIO_API_KEY>";
const validUrl = "https://example.com/first";

const search = (body: Record<string, unknown>) =>
  POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );

test.after(async () => {
  // The search route saves call logs in the background; a save that lands after the
  // reset reopens the database and writes call_logs/ while rmSync walks the directory.
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test.before(async () => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Automatio unit test",
    apiKey: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection.example.invalid" },
  });
});

test("registers Automatio for web search and checks keys with one search", () => {
  assert.equal(resolveSearchProviderId("automatio"), provider);
  assert.deepEqual(SEARCH_PROVIDERS[provider].searchTypes, ["web"]);
  assert.equal(SEARCH_PROVIDERS[provider].baseUrl, endpoint);
  assert.equal(SEARCH_PROVIDERS[provider].fixedBaseUrl, true);
  assert.deepEqual(AI_PROVIDERS[provider].serviceKinds, ["webSearch"]);

  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key, { baseUrl: "https://example.invalid" });
  assert.equal(probe.url, endpoint);
  assert.equal(probe.init.method, "POST");
  assert.equal(probe.init.redirect, "error");
  assert.equal(new Headers(probe.init.headers).get("Authorization"), `Bearer ${key}`);
  assert.deepEqual(JSON.parse(String(probe.init.body)), { query: "test" });
});

test("key validation rejects a 404 from the fixed endpoint and an invalid key", async (t) => {
  let status = 404;
  t.mock.method(globalThis, "fetch", async () => new Response("{}", { status }));
  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key);
  const run = () => validateSearchProvider(probe.url, probe.init, {}, false, provider);

  const missing = await run();
  assert.equal(missing.valid, false);
  assert.equal(missing.error, "Automatio validation failed. The search endpoint was not found.");

  status = 401;
  assert.equal((await run()).valid, false);

  status = 200;
  assert.equal((await run()).valid, true);
});

test("the search route sends the query with the key and normalizes ranked results", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      success: true,
      data: {
        query_used: "R&D + AI",
        total_results: 4,
        results: [
          { title: "First result", url: validUrl, description: "An excerpt", content: "" },
          { title: "Invalid scheme", url: "javascript:alert(1)", description: "" },
          { title: "", url: "https://example.com/second" },
          { title: "Third result", url: "https://example.com/third", description: "Cut" },
        ],
      },
    })
  );
  const response = await search({
    query: "R&D + AI",
    provider: "automatio",
    max_results: 2,
    country: "DE",
    language: "de",
  });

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
  assert.equal(String(input), endpoint);
  assert.equal(init?.method, "POST");
  assert.equal(init?.redirect, "error");
  assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${key}`);
  assert.deepEqual(JSON.parse(String(init?.body)), {
    query: "R&D + AI",
    country: "de",
    language: "de",
  });
});

test("the request builder sends two-letter codes only", () => {
  const config = SEARCH_PROVIDERS[provider];
  const body = (params: { country?: string; language?: string }) =>
    JSON.parse(
      String(buildAutomatioSearchRequest(config, { query: "q", token: key, ...params }).init.body)
    );

  assert.deepEqual(body({}), { query: "q" });
  assert.deepEqual(body({ language: "en-US" }), { query: "q", language: "en" });
  assert.deepEqual(body({ country: "Germany", language: "" }), { query: "q" });
});

test("an offset is refused before the paid request", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const response = await search({ query: "second page", provider: "automatio", offset: 2 });
  assert.equal(response.status, 400);
  assert.match(JSON.stringify(await response.json()), /Automatio Search does not support offset/);
  assert.equal(upstream.mock.callCount(), 0);
});

test("domain filters are applied to the returned results", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      success: true,
      data: {
        results: [
          { url: "https://other.example.org/a", title: "Other" },
          { url: "https://docs.example.com/allowed", title: "Docs" },
          { url: "https://blog.example.com/blocked", title: "Blog" },
        ],
      },
    })
  );
  const response = await search({
    query: "domain filter",
    provider: "automatio",
    filters: { include_domains: ["example.com"], exclude_domains: ["blog.example.com"] },
  });
  const data = await response.json();
  assert.equal(response.status, 200, JSON.stringify(data));
  assert.deepEqual(
    data.results.map(({ url }: { url: string }) => url),
    ["https://docs.example.com/allowed"]
  );
});

test("the automatic choice skips Automatio even with a saved key", () => {
  assert.equal(
    autoSearchCandidates("web").some((candidate) => candidate.id === provider),
    false
  );
});

test("an empty or malformed list gives an empty page and a failed search an error", () => {
  for (const payload of [
    { success: true, data: { results: [] } },
    { success: true, data: null },
    { success: true, data: { results: [null, { url: "/relative" }] } },
    null,
  ]) {
    assert.deepEqual(normalizeAutomatioSearchResponse(payload, assert.fail), {
      results: [],
      totalResults: null,
    });
  }
  assert.throws(
    () => normalizeAutomatioSearchResponse({ success: false, error: "no" }, assert.fail),
    SearchEnvelopeError
  );
});

test("rejects an invalid key with a public error that omits the key", async (t) => {
  const canary = "automatio-unit-invalid-canary";
  const logs: string[] = [];
  const logger = (_tag: string, message: string) => logs.push(message);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: "Missing or invalid API key" }, { status: 401 })
  );
  const result = await handleSearch({
    query: "invalid key test",
    provider,
    searchType: "web",
    maxResults: 3,
    credentials: { apiKey: canary },
    log: { info: logger, error: logger, warn: logger },
  });

  assert.deepEqual(result, {
    success: false,
    status: 401,
    error: "Search provider automatio-search returned 401",
  });
  assert.ok(!JSON.stringify({ result, logs }).includes(canary));
});
