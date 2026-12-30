import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PREVIOUS_DATA_DIR = process.env.DATA_DIR;
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tinyfish-search-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const searchRoute = await import("../../src/app/api/v1/search/route.ts");
const { SEARCH_PROVIDERS, getSearchProvider, selectProvider } =
  await import("../../open-sse/config/searchRegistry.ts");
const { TINYFISH_SEARCH_PROVIDER_ID, buildTinyFishSearchRequest, normalizeTinyFishSearchResponse } =
  await import("../../open-sse/handlers/search/tinyfishSearch.ts");

const config = SEARCH_PROVIDERS["tinyfish"];

test.after(() => {
  core.resetDbInstance();
  if (PREVIOUS_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = PREVIOUS_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("tinyfish search is an explicit-only provider that shares the fetch key id", () => {
  assert.ok(getSearchProvider("tinyfish"), "tinyfish must be a search provider");
  assert.equal(config.id, "tinyfish");
  assert.equal(config.explicitOnly, true);
  assert.equal(config.fallbackOnly, undefined, "never the automatic last resort");
  assert.equal(config.fixedBaseUrl, true);
  assert.equal(config.authHeader, "x-api-key");
  assert.deepEqual(config.searchTypes, ["web", "news"]);
  assert.notEqual(selectProvider(undefined, "web")?.id, "tinyfish", "never an auto pick");
  assert.equal(TINYFISH_SEARCH_PROVIDER_ID, "tinyfish");
});

test("buildTinyFishSearchRequest sends news, domain lists and after_date, never the key in the URL", () => {
  const { url, init } = buildTinyFishSearchRequest(config, {
    query: "fusion reactor",
    searchType: "news",
    maxResults: 5,
    token: "tf-secret-key",
    timeRange: "week",
    domainFilter: ["reuters.com", "-spam.example"],
  });
  const parsed = new URL(url);

  assert.equal(parsed.hostname, "api.search.tinyfish.ai");
  assert.equal(parsed.searchParams.get("query"), "fusion reactor");
  assert.equal(parsed.searchParams.get("domain_type"), "news");
  assert.equal(parsed.searchParams.get("include_domains"), "reuters.com");
  assert.equal(parsed.searchParams.get("exclude_domains"), "spam.example");
  assert.match(parsed.searchParams.get("after_date") ?? "", /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(url.includes("tf-secret-key"), false, "the key must not appear in the URL");
  assert.equal(JSON.stringify(init.body ?? null).includes("tf-secret-key"), false);
  assert.equal((init.headers as Record<string, string>)["x-api-key"], "tf-secret-key");
  assert.equal(init.redirect, "error");
});

test("normalizeTinyFishSearchResponse keeps the date and publisher of each result", () => {
  const makeResult = (providerId: string, item: Record<string, unknown>, idx: number) => ({
    provider: providerId,
    index: idx,
    ...item,
  });
  const data = {
    results: [
      {
        title: "Reactor milestone",
        url: "https://reuters.com/a",
        snippet: "A short snippet.",
        date: "2026-11-18",
        publisher: "Reuters",
      },
    ],
  };
  const out = normalizeTinyFishSearchResponse(data, makeResult as never);
  assert.equal(out.results.length, 1);
  const row = out.results[0] as unknown as Record<string, unknown>;
  assert.equal(row.published_at, "2026-11-18");
  assert.equal(row.author, "Reuters");
  assert.equal(row.url, "https://reuters.com/a");
});

test("a stored fetch key reaches the search host only when the request names tinyfish", async (t) => {
  await providersDb.createProviderConnection({
    provider: "tinyfish",
    authType: "apikey",
    name: "tinyfish-fetch-key",
    apiKey: "tf-fetch-key",
    isActive: true,
    testStatus: "active",
    // Ignored: the key goes to the fixed TinyFish host only.
    providerSpecificData: { baseUrl: "https://override.example" },
  });
  const hosts: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    hosts.push(new URL(input instanceof Request ? input.url : input).hostname);
    return Response.json({ results: [{ title: "A", url: "https://example.com/a", snippet: "s" }] });
  });
  const search = (body: Record<string, unknown>) =>
    searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: "fusion reactor", search_type: "news", ...body }),
      })
    );

  assert.equal((await search({})).status, 400, "no search provider was chosen or configured");
  assert.deepEqual(hosts, []);

  // The page size is not published, so an offset cannot be honored: refuse it before the call.
  const offset = await search({ provider: "tinyfish", offset: 10 });
  assert.equal(offset.status, 400);
  assert.match(JSON.stringify(await offset.json()), /TinyFish Search does not support offset/);
  assert.deepEqual(hosts, []);

  const named = await search({ provider: "tinyfish" });
  assert.equal(named.status, 200);
  assert.equal((await named.json()).results[0].url, "https://example.com/a");
  assert.deepEqual(hosts, ["api.search.tinyfish.ai"]);
});

test("buildTinyFishSearchRequest sends country and language as location and language codes", () => {
  const read = (params: { country?: string; language?: string }) => {
    const { url } = buildTinyFishSearchRequest(config, { query: "q", maxResults: 5, ...params });
    const { searchParams } = new URL(url);
    return [searchParams.get("location"), searchParams.get("language")];
  };
  assert.deepEqual(read({ country: "BR", language: "pt-BR" }), ["BR", "pt"]);
  assert.deepEqual(read({}), [null, null]);
});
