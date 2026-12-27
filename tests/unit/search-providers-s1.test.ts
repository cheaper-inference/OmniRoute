import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

import type { ExecuteWebSearchInput } from "../../src/lib/search/executeWebSearch.ts";
import { assertMediaWave, type MediaWaveExpectation } from "./_helpers/mediaProviderWave.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-search-s1-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS: SEARCH_REGISTRY, summarizeSearchFreeQuotas } =
  await import("../../open-sse/config/searchRegistry.ts");
const { buildWikipediaSearchRequest } =
  await import("../../open-sse/handlers/search/wikipediaSearch.ts");
const { noteRateLimit, remainingWaitMs } =
  await import("../../open-sse/handlers/search/keylessBackoff.ts");
const { handleWebSearch } = await import("../../open-sse/mcp-server/tools/webTools.ts");
const { executeWebSearch } = await import("../../src/lib/search/executeWebSearch.ts");
const { providerAllowsOptionalApiKey } = await import("../../src/shared/constants/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { serpbaseEnvelopeStatus } = await import("../../open-sse/handlers/search/serpbaseSearch.ts");
const { dataforseoAuthorization, dataforseoEnvelopeStatus } =
  await import("../../open-sse/handlers/search/dataforseoSearch.ts");
const { SEARCH_VALIDATOR_CONFIGS, validateSearchProvider } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { SAFE_OUTBOUND_FETCH_PRESETS } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection, getProviderConnections } =
  await import("../../src/lib/db/providers.ts");
const { deleteProviderConnectionsByProvider } =
  await import("../../src/lib/db/providers/deletion.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");

const WAVE: MediaWaveExpectation[] = [
  {
    id: "serpsearch-search",
    alias: "serpsearch-search",
    collection: "SEARCH_PROVIDERS",
    endpoints: {
      webSearch: { url: "https://api.serpsearch.com/api/v1/search", authHeader: "bearer" },
    },
    hasFree: true,
    quota: { amount: 1_000, unit: "queries", period: "month" },
    keyless: false,
  },
  {
    id: "outcrawl",
    alias: "outcrawl",
    collection: "SEARCH_PROVIDERS",
    endpoints: { webSearch: { url: "https://api.outcrawl.ai/v1/search", authHeader: "bearer" } },
    hasFree: true,
    quota: { amount: 200, unit: "queries", period: "month" },
    keyless: false,
  },
  {
    id: "wikipedia-search",
    alias: "wikipedia-search",
    collection: "SEARCH_PROVIDERS",
    endpoints: { webSearch: { url: "https://en.wikipedia.org/w/api.php", authHeader: "none" } },
    hasFree: true,
    // The no-quota sentinel, which the monthly total leaves out.
    quota: { amount: 999_999, unit: "queries", period: "month" },
    keyless: true,
  },
  {
    id: "serpbase-search",
    alias: "serpbase-search",
    collection: "SEARCH_PROVIDERS",
    endpoints: {
      webSearch: { url: "https://api.serpbase.dev/google/search", authHeader: "x-api-key" },
    },
    hasFree: true,
    quota: { amount: 0, unit: "queries", period: "month" },
    keyless: false,
  },
  {
    id: "fastcrw",
    alias: "fastcrw",
    collection: "SEARCH_PROVIDERS",
    endpoints: { webSearch: { url: "https://api.fastcrw.com/v1/search", authHeader: "bearer" } },
    hasFree: true,
    quota: { amount: 0, unit: "queries", period: "month" },
    keyless: false,
  },
  {
    id: "apiserpent-search",
    alias: "apiserpent-search",
    collection: "SEARCH_PROVIDERS",
    endpoints: {
      webSearch: { url: "https://apiserpent.com/api/search/quick", authHeader: "x-api-key" },
    },
    hasFree: false,
    quota: { amount: 0, unit: "queries", period: "month" },
    keyless: false,
  },
  {
    id: "dataforseo-search",
    alias: "dataforseo-search",
    collection: "SEARCH_PROVIDERS",
    endpoints: {
      webSearch: {
        url: "https://api.dataforseo.com/v3/serp/google/organic/live/advanced",
        authHeader: "basic",
      },
    },
    hasFree: true,
    quota: { amount: 0, unit: "queries", period: "month" },
    keyless: false,
  },
];
const WAVE_MONTHLY_QUERIES = 1_000 + 200;

test.after(async () => {
  // Call logs are saved in the background; one landing after the reset reopens the database.
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

// login:password is the form DataForSEO needs.
const keyFor = (provider: string) => `${provider}-login:key`;

/** Leaves the provider with one fresh connection, so an earlier failure never cools a test. */
async function connect(provider: string) {
  await deleteProviderConnectionsByProvider(provider);
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider} unit test`,
    apiKey: keyFor(provider),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection.example.invalid" },
  });
}

/** Runs one /v1/search call against a mocked upstream. The test name keeps the cache out. */
async function search(
  t: TestContext,
  provider: string | undefined,
  upstream: () => Response,
  body: Record<string, unknown> = {}
) {
  if (WAVE.some(({ id, keyless }) => id === provider && !keyless)) await connect(provider);
  const fetchMock = t.mock.method(globalThis, "fetch", async () => upstream());
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: t.name, provider, ...body }),
    })
  );
  const calls = fetchMock.mock.calls.map((call) => call.arguments as Parameters<typeof fetch>);
  const [input, init] = calls[0] ?? [];
  return {
    status: response.status,
    data: await response.json(),
    calls: calls.length,
    hosts: calls.map(([target]) => URL.parse(String(target))?.host ?? ""),
    url: URL.parse(String(input)),
    init: init ?? {},
    headers: new Headers(init?.headers),
  };
}

type Found = {
  title: string;
  url: string;
  snippet: string;
  position: number;
  citation: { rank: number };
};
const found = ({ results }: { results: Found[] }) =>
  results.map(({ title, url, snippet }) => [title, url, snippet]);

test("S1 search providers match the expectations", () => assertMediaWave(WAVE));

test("the wave adds only its recurring queries to the monthly total", () => {
  const all = Object.values(SEARCH_REGISTRY);
  const others = all.filter(({ id }) => !WAVE.some((provider) => provider.id === id));
  assert.equal(
    summarizeSearchFreeQuotas(all).total - summarizeSearchFreeQuotas(others).total,
    WAVE_MONTHLY_QUERIES
  );
});

test("serpsearch sends a bearer GET and maps organic results", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "serpsearch-search",
    () =>
      Response.json({
        organic_results: [
          { title: "First", url: "https://example.com/1", description: "One", position: 1 },
          { title: "Bad link", url: "javascript:alert(1)", description: "" },
          { title: "Excluded", url: "https://ads.example.com/2", description: "" },
          { url: "https://example.com/3" },
        ],
      }),
    { country: "br", language: "pt", filters: { exclude_domains: ["ads.example.com"] } }
  );

  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [
    ["First", "https://example.com/1", "One"],
    ["https://example.com/3", "https://example.com/3", ""],
  ]);
  assert.equal(data.usage.search_cost_usd, 0.0005);
  assert.equal(url.origin + url.pathname, "https://api.serpsearch.com/api/v1/search");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    query: t.name,
    page: "1",
    gl: "br",
    hl: "pt",
  });
  assert.equal(init.method, "GET");
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("Authorization"), `Bearer ${keyFor("serpsearch-search")}`);
});

test("serpsearch reads the fixed ten-result page that holds the offset", async (t) => {
  const { url } = await search(t, "serpsearch-search", () => Response.json({}), {
    offset: 25,
    max_results: 5,
  });
  assert.equal(url.searchParams.get("page"), "3");
});

test("an offset inside a fixed ten-result page reads the rest of that page", async (t) => {
  const organic = Array.from({ length: 10 }, (_, index) => ({
    url: `https://example.com/${index}`,
    link: `https://example.com/${index}`,
  }));
  const pages = {
    "serpsearch-search": { organic_results: organic },
    "serpbase-search": { status: 0, organic },
  };
  for (const [provider, page] of Object.entries(pages)) {
    const read = async (offset: number, max_results: number) => {
      const { calls, data } = await search(t, provider, () => Response.json(page), {
        offset,
        max_results,
      });
      // Every answer numbers its own results from one.
      const places = data.results.map(({ position, citation }: Found) => [position, citation.rank]);
      assert.deepEqual(
        places,
        [
          [1, 1],
          [2, 2],
          [3, 3],
        ],
        provider
      );
      return [calls, ...data.results.map(({ url }: Found) => url.at(-1))];
    };
    assert.deepEqual(await read(15, 3), [1, "5", "6", "7"], provider);
    // This window crosses the page. The next page would be a second paid call.
    assert.deepEqual(await read(17, 5), [1, "7", "8", "9"], provider);
  }
});

test("a serpsearch answer without organic results is an empty page", async (t) => {
  const { status, data } = await search(t, "serpsearch-search", () =>
    Response.json({ search_info: { total_results: "0" } })
  );
  assert.equal(status, 200);
  assert.deepEqual(data.results, []);
});

test("the serpsearch key check calls the search endpoint with the key", () => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS["serpsearch-search"]("probe-key");
  assert.equal(url, "https://api.serpsearch.com/api/v1/search?query=test");
  assert.equal(new Headers(init.headers).get("Authorization"), "Bearer probe-key");
});

test("outcrawl posts the query and bills started blocks of ten hits", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "outcrawl",
    () =>
      Response.json({
        hits: [
          { rank: 1, title: "First", url: "https://example.com/1", snippet: "One" },
          { rank: 2, title: "Excluded", url: "https://ads.example.com/2", snippet: "" },
          ...Array.from({ length: 10 }, (_, index) => ({
            url: `https://example.com/more/${index}`,
          })),
        ],
        usage: { credits: "6" },
      }),
    {
      max_results: 20,
      country: "br",
      language: "pt-BR",
      filters: { exclude_domains: ["ads.example.com"] },
    }
  );

  assert.equal(status, 200, JSON.stringify(data));
  assert.equal(data.results.length, 11);
  assert.deepEqual(found(data)[0], ["First", "https://example.com/1", "One"]);
  assert.equal(data.usage.search_cost_usd, 0.049);
  assert.equal(url.href, "https://api.outcrawl.ai/v1/search");
  assert.equal(init.method, "POST");
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("Authorization"), `Bearer ${keyFor("outcrawl")}`);
  assert.deepEqual(JSON.parse(String(init.body)), {
    query: t.name,
    limit: 20,
    country: "BR",
    lang: "pt",
  });
});

test("an outcrawl search without hits costs nothing", async (t) => {
  const { status, data } = await search(t, "outcrawl", () => Response.json({ hits: [] }));
  assert.equal(status, 200);
  assert.deepEqual(data.results, []);
  assert.equal(data.usage.search_cost_usd, 0);
});

test("outcrawl bills the hits it returned, before the domain filter", async (t) => {
  const hits = Array.from({ length: 11 }, (_, index) => ({ url: `https://example.com/${index}` }));
  const { data } = await search(t, "outcrawl", () => Response.json({ hits }), {
    max_results: 20,
    filters: { exclude_domains: ["example.com"] },
  });
  assert.deepEqual(data.results, []);
  assert.equal(data.usage.search_cost_usd, 0.049);
});

test("the outcrawl key check reads the credit balance", () => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS.outcrawl("probe-key");
  assert.equal(url, "https://api.outcrawl.ai/v1/credits");
  assert.equal(init.method, "GET");
  assert.equal(new Headers(init.headers).get("Authorization"), "Bearer probe-key");
});

const wikipedia = SEARCH_REGISTRY["wikipedia-search"];
const wikipediaSite = { server: "https://en.wikipedia.org", articlepath: "/wiki/$1" };

test("wikipedia answers an explicit call without a connection and links its articles", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "wikipedia-search",
    () =>
      Response.json({
        query: {
          general: wikipediaSite,
          search: [
            {
              title: "AC/DC às vezes?",
              snippet: 'The <span class="searchmatch">band</span> &amp; its &quot;tour&quot;',
            },
            { title: "Web search engine", snippet: "" },
            { snippet: "no title" },
          ],
        },
      }),
    { offset: 5, max_results: 3 }
  );

  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [
    [
      "AC/DC às vezes?",
      "https://en.wikipedia.org/wiki/AC/DC_%C3%A0s_vezes%3F",
      'The band & its "tour"',
    ],
    ["Web search engine", "https://en.wikipedia.org/wiki/Web_search_engine", ""],
  ]);
  assert.equal(data.usage.search_cost_usd, 0);
  assert.equal(url.origin + url.pathname, "https://en.wikipedia.org/w/api.php");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    action: "query",
    format: "json",
    list: "search",
    srsearch: t.name,
    srlimit: "3",
    sroffset: "5",
    srprop: "snippet",
    meta: "siteinfo",
    siprop: "general",
  });
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("Authorization"), null);
  // Wikimedia's policy: client name and version, then a contact address in parentheses.
  assert.match(
    String(headers.get("User-Agent")),
    /^OmniRoute\/\d+\.\d+\.\d+\S* \(https:\/\/github\.com\/cheaper-inference\/OmniRoute\)$/
  );
});

test("wikipedia language never reaches the host unvalidated", () => {
  const hostFor = (language?: string) =>
    new URL(buildWikipediaSearchRequest(wikipedia, { query: "q", maxResults: 5, language }).url)
      .host;
  for (const language of [undefined, "", "EN", "../", "evil.com/", "en.attacker", "en-.."]) {
    assert.equal(hostFor(language), "en.wikipedia.org", String(language));
  }
  assert.equal(hostFor("pt"), "pt.wikipedia.org");
  assert.equal(hostFor("pt-BR"), "pt.wikipedia.org");
});

test("wikipedia drops results when siteinfo names another host", async (t) => {
  const { status, data } = await search(t, "wikipedia-search", () =>
    Response.json({
      query: {
        general: { ...wikipediaSite, server: "https://en.wikipedia.org.example.com" },
        search: [{ title: "Anything", snippet: "" }],
      },
    })
  );
  assert.equal(status, 200);
  assert.deepEqual(data.results, []);
});

/** Automatic search with one saved connection and the keyless last resorts blocked. */
async function searchWithOnly(t: TestContext, provider: string) {
  for (const { id } of WAVE) await deleteProviderConnectionsByProvider(id);
  await connect(provider);
  await updateSettings({ blockedProviders: ["context7", "duckduckgo-free", "keenable-search"] });
  t.after(async () => {
    await updateSettings({ blockedProviders: [] });
    await deleteProviderConnectionsByProvider(provider);
  });
  return search(t, undefined, () => new Response("down", { status: 500 }));
}

test("a wikipedia error in a 200 body is a failure, not an empty page", async (t) => {
  const { status, data } = await search(t, "wikipedia-search", () =>
    Response.json({ error: { code: "search-error", info: "upstream detail" } })
  );
  assert.equal(status, 502);
  assert.doesNotMatch(JSON.stringify(data), /upstream detail/);
});

test("wikipedia refusing a long query is a 400 that leaves the connection active", async (t) => {
  t.after(() => deleteProviderConnectionsByProvider("wikipedia-search"));
  const refuse = async (code: string) => {
    await connect("wikipedia-search");
    const { status, data } = await search(t, "wikipedia-search", () =>
      Response.json({ error: { code, info: "upstream detail" } })
    );
    const [{ testStatus }] = await getProviderConnections({ provider: "wikipedia-search" });
    return { status, active: testStatus === "active", message: data.error.message };
  };

  const message = "Search provider wikipedia-search: the search query is too long for Wikipedia";
  for (const code of [
    "cirrussearch-query-too-long",
    "cirrussearch-query-too-long-with-exemptions",
  ]) {
    assert.deepEqual(await refuse(code), { status: 400, active: true, message }, code);
  }
  const { status, active } = await refuse("cirrussearch-backend-error");
  assert.deepEqual({ status, active }, { status: 502, active: false });
});

test("a failed provider never fails over to wikipedia", async (t) => {
  const { hosts } = await searchWithOnly(t, "serper-search");
  assert.deepEqual([...new Set(hosts)], ["google.serper.dev"]);
});

test("a saved wikipedia connection never answers an unnamed search", async (t) => {
  const { status, hosts } = await searchWithOnly(t, "wikipedia-search");
  assert.deepEqual([status, hosts], [400, []]);
  await assert.rejects(
    executeWebSearch({ query: "the built-in tool agrees" }),
    /^Error: No credentials configured for any search provider/
  );
});

test("the MCP search tool reaches wikipedia by name without a connection", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) =>
    url.endsWith("/v1/search")
      ? POST(new Request(url, init))
      : Response.json({ query: { general: wikipediaSite, search: [] } })
  );
  const { content } = await handleWebSearch({ query: t.name, provider: "wikipedia-search" });
  assert.equal(JSON.parse(content[0].text).provider, "wikipedia-search", content[0].text);
});

test("the built-in search tool needs a saved wikipedia connection", async () => {
  await assert.rejects(
    executeWebSearch({ query: "no saved connection", provider: "wikipedia-search" }),
    /not configured/
  );
  // The dashboard can store that connection without a key.
  assert.equal(providerAllowsOptionalApiKey("wikipedia-search"), true);
});

test("a 429 with Retry-After stops further wikipedia calls until it expires", async (t) => {
  // One hour back, so the wait this test leaves is over for the tests that follow.
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() - 3_600_000 });
  const limited = () =>
    new Response("slow down", { status: 429, headers: { "Retry-After": "30" } });
  const page = () => Response.json({ query: { general: wikipediaSite, search: [] } });

  assert.equal((await search(t, "wikipedia-search", limited)).status, 429);
  const waiting = await search(t, "wikipedia-search", page);
  assert.equal(waiting.status, 429);
  assert.equal(waiting.calls, 0);

  t.mock.timers.setTime(Date.now() + 30_000);
  const resumed = await search(t, "wikipedia-search", page);
  assert.equal(resumed.status, 200, JSON.stringify(resumed.data));
  assert.equal(resumed.calls, 1);
});

test("the keyless wait defaults to one minute and is capped at ten", () => {
  noteRateLimit("wait-default", null, 1_000);
  assert.equal(remainingWaitMs("wait-default", 1_000), 60_000);
  assert.equal(remainingWaitMs("wait-default", 61_000), 0);
  noteRateLimit("wait-long", "86400", 1_000);
  assert.equal(remainingWaitMs("wait-long", 1_000), 600_000);
  assert.equal(remainingWaitMs("never-limited"), 0);
});

test("a later answer never shortens a longer keyless wait", () => {
  noteRateLimit("wait-race", "600", 1_000);
  noteRateLimit("wait-race", "60", 2_000);
  assert.equal(remainingWaitMs("wait-race", 2_000), 599_000);
});

const serpbasePage = {
  status: 0,
  organic: [{ title: "First", link: "https://example.com/1", snippet: "One" }],
};

test("serpbase posts the page, the locale and Google's time filter", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "serpbase-search",
    () => Response.json(serpbasePage),
    { offset: 10, country: "br", language: "pt-BR", time_range: "week" }
  );
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [["First", "https://example.com/1", "One"]]);
  assert.equal(data.usage.search_cost_usd, 0.0003);
  assert.equal(url.href, "https://api.serpbase.dev/google/search");
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("X-API-Key"), keyFor("serpbase-search"));
  assert.deepEqual(JSON.parse(String(init.body)), {
    q: t.name,
    page: 2,
    gl: "br",
    hl: "pt-BR",
    tbs: "qdr:w",
  });
});

test("serpbase body codes stand for HTTP statuses", () => {
  const codes = [0, 1000, 1001, 1003, 1020, 1029, 1502, undefined];
  assert.deepEqual(
    codes.map((status) => serpbaseEnvelopeStatus({ status })),
    [200, 400, 401, 401, 402, 429, 502, 502]
  );
});

test("an invalid key in a 200 body is a 401, not an empty result", async (t) => {
  const { status, data } = await search(t, "serpbase-search", () =>
    Response.json({ status: 1001, error: "unauthorized sk-live-SECRET" })
  );
  assert.equal(status, 401, JSON.stringify(data));
  assert.doesNotMatch(JSON.stringify(data), /unauthorized|sk-live/);
  // Same rule as a plain HTTP 401: search does not cool the connection down.
  const [connection] = await getProviderConnections({ provider: "serpbase-search" });
  assert.equal(connection.testStatus, "active");
});

test("an exhausted balance in a 200 body is a 402, cools the connection and records no cost", async (t) => {
  const { status, data } = await search(t, "serpbase-search", () =>
    Response.json({ status: 1020, error: "insufficient credits" })
  );
  assert.equal(status, 402, JSON.stringify(data));
  assert.equal(data.usage, undefined);
  const [connection] = await getProviderConnections({ provider: "serpbase-search" });
  assert.notEqual(connection.testStatus, "active");
});

test("the serpbase key check reads the balance and rejects a 200 body that reports a bad key", async (t) => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS["serpbase-search"]("probe-key");
  assert.equal(url, "https://api.serpbase.dev/account/credits");
  assert.equal(new Headers(init.headers).get("X-API-Key"), "probe-key");

  const check = async (body: object) => {
    t.mock.method(globalThis, "fetch", async () => Response.json(body));
    return (await validateSearchProvider(url, init, {}, false, "serpbase-search")).valid;
  };
  assert.equal(await check({ status: 0, credits: 12 }), true);
  assert.equal(await check({ status: 1001 }), false);
  // No balance or too many requests still proves the key.
  assert.equal(await check({ status: 1020 }), true);
});

test("fastcrw sends the domain filters and checks them again on the answer", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "fastcrw",
    () =>
      Response.json({
        success: true,
        data: [
          { title: "First", url: "https://example.com/1", snippet: "One" },
          { title: "Excluded", url: "https://ads.example.com/2", snippet: "" },
        ],
      }),
    {
      language: "pt",
      time_range: "month",
      filters: { include_domains: ["example.com"], exclude_domains: ["ads.example.com"] },
    }
  );
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [["First", "https://example.com/1", "One"]]);
  assert.equal(data.usage.search_cost_usd, 0.0052);
  assert.equal(url.href, "https://api.fastcrw.com/v1/search");
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("Authorization"), `Bearer ${keyFor("fastcrw")}`);
  assert.deepEqual(JSON.parse(String(init.body)), {
    query: t.name,
    limit: 5,
    lang: "pt",
    tbs: "qdr:m",
    includeDomains: ["example.com"],
    excludeDomains: ["ads.example.com"],
  });
});

test("fastcrw gets at most ten domains of each kind", async (t) => {
  const domains = Array.from({ length: 12 }, (_, index) => `site${index}.example`);
  const { init, data } = await search(
    t,
    "fastcrw",
    () =>
      Response.json({
        success: true,
        data: [{ title: "Twelfth", url: "https://site11.example/", snippet: "" }],
      }),
    { filters: { exclude_domains: domains } }
  );
  assert.deepEqual(JSON.parse(String(init.body)).excludeDomains, domains.slice(0, 10));
  assert.deepEqual(data.results, []);

  const included = await search(t, "fastcrw", () => Response.json({ success: true, data: [] }), {
    query: `${t.name} included`,
    filters: { include_domains: domains },
  });
  assert.deepEqual(JSON.parse(String(included.init.body)).includeDomains, domains.slice(0, 10));
});

test("a fastcrw body without success is an error, not an empty page", async (t) => {
  const { status } = await search(t, "fastcrw", () =>
    Response.json({ success: false, error: "blocked" })
  );
  assert.equal(status, 502);
});

test("apiserpent asks its standard search for the locale and freshness", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "apiserpent-search",
    () =>
      Response.json({
        success: true,
        results: { organic: [{ title: "First", url: "https://example.com/1", snippet: "One" }] },
      }),
    { max_results: 30, country: "br", language: "pt-BR", time_range: "day" }
  );
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [["First", "https://example.com/1", "One"]]);
  assert.equal(data.usage.search_cost_usd, 0.0006);
  assert.equal(url.origin + url.pathname, "https://apiserpent.com/api/search/quick");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    q: t.name,
    num: "30",
    country: "br",
    language: "pt",
    freshness: "d",
  });
  assert.equal(init.redirect, "error");
  assert.equal(headers.get("X-API-Key"), keyFor("apiserpent-search"));
});

test("a provider that takes two-letter languages never gets another one", async (t) => {
  const sent = async (provider: string, language: string) => {
    const { url, init } = await search(t, provider, () => Response.json({}), {
      query: `${t.name} ${language}`,
      language,
    });
    const body = init.body ? [JSON.parse(String(init.body))].flat()[0] : {};
    return body.lang ?? body.language_code ?? url.searchParams.get("language");
  };
  for (const provider of ["outcrawl", "apiserpent-search", "dataforseo-search"]) {
    assert.equal(await sent(provider, "pt-BR"), "pt", provider);
  }
  // Filipino has only a three-letter code, and its first two letters mean Finnish.
  assert.equal(await sent("outcrawl", "fil"), null);
  assert.equal(await sent("apiserpent-search", "fil"), null);
  assert.equal(await sent("dataforseo-search", "fil"), "en");
  assert.equal(await sent("dataforseo-search", "zh-TW"), "zh-TW");
});

test("an empty apiserpent answer is a page only when the engine confirms there is nothing", async (t) => {
  const empty = (reason?: string) => () =>
    Response.json({
      success: true,
      results: { organic: [] },
      ...(reason ? { delivery: { reason } } : {}),
    });

  const unfinished = await search(t, "apiserpent-search", empty("deadline_reached"));
  assert.equal(unfinished.status, 502, JSON.stringify(unfinished.data));
  assert.equal(unfinished.data.usage, undefined);

  for (const [index, reason] of ["engine_exhausted", undefined].entries()) {
    const { status, data } = await search(t, "apiserpent-search", empty(reason), {
      query: `${t.name} ${index}`,
    });
    assert.equal(status, 200, JSON.stringify(data));
    assert.deepEqual(found(data), []);
    assert.equal(data.usage.search_cost_usd, 0.0006);
  }
});

test("the apiserpent key check reads the account status", () => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS["apiserpent-search"]("probe-key");
  assert.equal(url, "https://apiserpent.com/api/status");
  assert.equal(new Headers(init.headers).get("X-API-Key"), "probe-key");
});

const dataforseoAnswer = (task: object) => ({ status_code: 20000, tasks: [task] });

test("dataforseo builds HTTP Basic from login and password and keeps only organic items", async (t) => {
  const { status, data, url, init, headers } = await search(
    t,
    "dataforseo-search",
    () =>
      Response.json(
        dataforseoAnswer({
          status_code: 20000,
          result: [
            {
              items: [
                { type: "paid", title: "Ad", url: "https://ads.example.com" },
                {
                  type: "organic",
                  title: "First",
                  url: "https://example.com/1",
                  description: "One",
                },
              ],
            },
          ],
        })
      ),
    {
      query: "100% C++ dataforseo",
      country: "br",
      language: "pt-BR",
      time_range: "week",
      max_results: 40,
    }
  );
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(found(data), [["First", "https://example.com/1", "One"]]);
  assert.equal(data.usage.search_cost_usd, 0.004);
  assert.equal(url.href, "https://api.dataforseo.com/v3/serp/google/organic/live/advanced");
  assert.equal(init.redirect, "error");
  assert.equal(
    headers.get("Authorization"),
    `Basic ${Buffer.from(keyFor("dataforseo-search")).toString("base64")}`
  );
  assert.deepEqual(JSON.parse(String(init.body)), [
    // The API URL-decodes the keyword.
    {
      keyword: "100%25 C%2B%2B dataforseo",
      language_code: "pt",
      location_name: "Brazil",
      depth: 10,
      search_param: "&tbs=qdr:w",
    },
  ]);
});

test("dataforseo defaults to English in the United States", async (t) => {
  const { init } = await search(t, "dataforseo-search", () => Response.json({}));
  const [task] = JSON.parse(String(init.body));
  assert.equal(task.language_code, "en");
  assert.equal(task.location_code, 2840);
  assert.equal("search_param" in task, false);
});

test("dataforseo keeps the region of a Chinese language code", async (t) => {
  const { init } = await search(t, "dataforseo-search", () => Response.json({}), {
    language: "zh-CN",
  });
  assert.equal(JSON.parse(String(init.body))[0].language_code, "zh-CN");
});

test("dataforseo refuses a key that is not login:password", () => {
  for (const key of ["", "only-a-password", ":password", "login:"]) {
    assert.throws(() => dataforseoAuthorization(key), /login:password/);
  }
});

test("a dataforseo search with no results is an empty page, not an error", async (t) => {
  const { status, data } = await search(t, "dataforseo-search", () =>
    Response.json(dataforseoAnswer({ status_code: 40102, result: null }))
  );
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(data.results, []);
});

test("dataforseo body codes stand for HTTP statuses, at the top and in the task", () => {
  const top = (status_code: number) => dataforseoEnvelopeStatus({ status_code, tasks: null });
  assert.deepEqual([40100, 40200, 40202, 50000].map(top), [401, 402, 429, 502]);
  const inTask = (status_code: number) =>
    dataforseoEnvelopeStatus(dataforseoAnswer({ status_code }));
  assert.deepEqual([20000, 40102, 40210, 40209, 40501].map(inTask), [200, 200, 402, 429, 400]);
  // 40106 delivers the results it has; 40505 is the caller's location.
  assert.deepEqual([40106, 40505].map(inTask), [200, 400]);
  assert.equal(dataforseoEnvelopeStatus(null), 502);
});

test("dataforseo refuses a country that is not two letters before calling", async (t) => {
  const { status, data, calls } = await search(t, "dataforseo-search", () => Response.json({}), {
    country: "b",
  });
  assert.deepEqual([status, calls], [400, 0]);
  assert.match(JSON.stringify(data), /two-letter country code/);
});

test("dataforseo names a lower-case country, as the built-in search tool sends it", async (t) => {
  await connect("dataforseo-search");
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json(dataforseoAnswer({ status_code: 20000, result: [] }))
  );
  await executeWebSearch({ query: t.name, provider: "dataforseo-search", country: "br" });
  const [task] = JSON.parse(String(fetchMock.mock.calls[0].arguments[1].body));
  assert.equal(task.location_name, "Brazil");
});

test("the built-in search tool reads an unusable offset as the start", async (t) => {
  await connect("serpbase-search");
  const organic = Array.from({ length: 10 }, (_, index) => ({
    link: `https://example.com/${index}`,
  }));
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ status: 0, organic })
  );
  const first = async (offset: unknown) => {
    const input = { query: `${t.name} ${offset}`, provider: "serpbase-search", offset };
    return (await executeWebSearch(input as ExecuteWebSearchInput)).data.results[0]?.url;
  };
  assert.deepEqual([await first(-5), await first("next")], [organic[0].link, organic[0].link]);
  const pages = fetchMock.mock.calls.map((call) => JSON.parse(String(call.arguments[1].body)).page);
  assert.deepEqual(pages, [1, 1]);
});

test("a key check answered with a page that is not JSON fails with a fixed message", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("<html>sk-live-SECRET</html>"));
  for (const id of ["serpbase-search", "dataforseo-search"]) {
    const { url, init } = SEARCH_VALIDATOR_CONFIGS[id]("login:password");
    const { valid, error } = await validateSearchProvider(url, init, {}, false, id);
    assert.deepEqual([valid, error], [false, "Validation failed: 502"], id);
  }
});

test("a key check gives up on a body that never ends", async (t) => {
  const preset = SAFE_OUTBOUND_FETCH_PRESETS.validationWrite;
  const { timeoutMs } = preset;
  const keepAlive = setTimeout(() => {}, 5_000);
  t.after(() => {
    preset.timeoutMs = timeoutMs;
    clearTimeout(keepAlive);
  });
  preset.timeoutMs = 50;
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, { signal }: RequestInit) =>
      new Response(
        new ReadableStream({
          start: (body) => signal.addEventListener("abort", () => body.error(signal.reason)),
        })
      )
  );
  const { url, init } = SEARCH_VALIDATOR_CONFIGS["serpbase-search"]("probe-key");
  // A local check skips the host lookup, which could outlast this short deadline.
  const { valid, error } = await validateSearchProvider(url, init, {}, true, "serpbase-search");
  assert.deepEqual([valid, error], [false, `Request to ${url} timed out after 50ms`]);
});

test("dataforseo bills the cost its answer reports", async (t) => {
  const usageFor = async (cost: unknown) => {
    const answer = { ...dataforseoAnswer({ status_code: 20000, result: [] }), cost };
    const { data } = await search(t, "dataforseo-search", () => Response.json(answer), {
      query: `${t.name} ${cost}`,
    });
    return data.usage;
  };
  // An operator such as site: multiplies the price of a search.
  assert.deepEqual(await usageFor(0.02), {
    queries_used: 1,
    search_cost_usd: 0.02,
    cost_source: "provider_reported",
  });
  for (const cost of [undefined, "0.5", -1, 101]) {
    assert.deepEqual(await usageFor(cost), { queries_used: 1, search_cost_usd: 0.004 }, `${cost}`);
  }
});

test("a cost in the answer of another provider changes nothing", async (t) => {
  const { data } = await search(t, "serpsearch-search", () =>
    Response.json({ results: [], cost: 5 })
  );
  assert.deepEqual(data.usage, { queries_used: 1, search_cost_usd: 0.0005 });
});

test("the dataforseo key check reads the account data", async (t) => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS["dataforseo-search"]("login:password");
  assert.equal(url, "https://api.dataforseo.com/v3/appendix/user_data");
  t.mock.method(globalThis, "fetch", async () => Response.json({ status_code: 40100 }));
  const { valid } = await validateSearchProvider(url, init, {}, false, "dataforseo-search");
  assert.equal(valid, false);
});

for (const { id } of WAVE) {
  test(`${id}: upstream errors never leak bodies or stacks`, async (t) => {
    const { status, data } = await search(
      t,
      id,
      () =>
        new Response("Error: boom\n    at Object.<anonymous> (/srv/a.js:1:1) sk-live-SECRET", {
          status: 500,
        })
    );
    assert.ok(status >= 500, String(status));
    assert.doesNotMatch(JSON.stringify(data), /at Object|a\.js|sk-live|boom/);
  });
}
