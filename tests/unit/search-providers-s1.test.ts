import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

import { assertMediaWave, type MediaWaveExpectation } from "./_helpers/mediaProviderWave.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-search-s1-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS: SEARCH_REGISTRY, summarizeSearchFreeQuotas } =
  await import("../../open-sse/config/searchRegistry.ts");
const { SEARCH_VALIDATOR_CONFIGS } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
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
];
const WAVE_MONTHLY_QUERIES = 1_000 + 200;

test.after(async () => {
  // Call logs are saved in the background; one landing after the reset reopens the database.
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const keyFor = (provider: string) => `<${provider}-key>`;

for (const { id } of WAVE) {
  test.before(() =>
    createProviderConnection({
      provider: id,
      authType: "apikey",
      name: `${id} unit test`,
      apiKey: keyFor(id),
      isActive: true,
      testStatus: "active",
      providerSpecificData: { baseUrl: "https://connection.example.invalid" },
    })
  );
}

/** Runs one /v1/search call against a mocked upstream. The test name keeps the cache out. */
async function search(
  t: TestContext,
  provider: string,
  upstream: () => Response,
  body: Record<string, unknown> = {}
) {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => upstream());
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: t.name, provider, ...body }),
    })
  );
  const [input, init] = (fetchMock.mock.calls[0]?.arguments ?? []) as Parameters<typeof fetch>;
  return {
    status: response.status,
    data: await response.json(),
    calls: fetchMock.mock.callCount(),
    url: new URL(String(input)),
    init: init ?? {},
    headers: new Headers(init?.headers),
  };
}

type Found = { title: string; url: string; snippet: string };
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

// Last on purpose: a 500 cools the provider's connection down for the calls that follow.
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
