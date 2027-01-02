import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-search-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const featureFlagsDb = await import("../../src/lib/db/featureFlags.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const searchRoute = await import("../../src/app/api/v1/search/route.ts");
const webFetchRoute = await import("../../src/app/api/v1/web/fetch/route.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(
  provider: string,
  overrides: {
    apiKey?: string | null;
    authType?: string;
    providerSpecificData?: Record<string, unknown>;
  } = {}
) {
  return providersDb.createProviderConnection({
    provider,
    authType: overrides.authType || "apikey",
    name: `${provider}-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: overrides.apiKey ?? "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: overrides.providerSpecificData || {},
  });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("v1 search GET lists all search providers", async () => {
  const response = await searchRoute.GET();
  const body = (await response.json()) as any;
  const ids = body.data.map((item: { id: string }) => item.id);

  assert.equal(response.status, 200);
  assert.equal(body.object, "list");
  assert.equal(body.data.length, 41);
  assert.deepEqual(ids, [
    "deepseek-search",
    "serper-search",
    "brave-search",
    "perplexity-search",
    "exa-search",
    "tavily-search",
    "nimble-search",
    "kimi-search",
    "firecrawl",
    "google-pse-search",
    "linkup-search",
    "searchapi-search",
    "youcom-search",
    "searxng-search",
    "ollama-search",
    "zai-search",
    "jina-search",
    "context7",
    "duckduckgo-free",
    "x-search",
    "xquik-search",
    "anysearch-search",
    "parallel-search",
    "contextdev-search",
    "keenable-search",
    "tinyfish",
    "desearch-search",
    "olostep-search",
    "upapi-search",
    "automatio-search",
    "aimlapi-search",
    "codex-search",
    "serpsearch-search",
    "outcrawl",
    "wikipedia-search",
    "serpbase-search",
    "fastcrw",
    "apiserpent-search",
    "dataforseo-search",
    "mojeek-search",
    "epochal-search",
  ]);
});

test("Context.dev cache follows key additions and removals for web and news", async (t) => {
  const provider = "contextdev-search";
  const fetch = t.mock.method(globalThis, "fetch", async (_input: string, init: RequestInit) => {
    const { limit } = JSON.parse(String(init.body));
    return Response.json({
      results: Array.from({ length: limit }, (_, i) => ({ url: `https://example.org/${i}` })),
    });
  });
  const post = (query: string, search_type = "web") =>
    searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, query, search_type, max_results: 20 }),
      })
    );
  async function checkWeb(query: string, count: number, cached: boolean) {
    const response = await post(query);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.results.length, count);
    assert.equal(body.cached, cached);
  }

  await checkWeb("before adding key", 10, false);
  await checkWeb("before adding key", 10, true);
  const connection = await seedConnection(provider);
  await checkWeb("before adding key", 20, false);
  await checkWeb("before removing key", 20, false);
  await checkWeb("before removing key", 20, true);
  assert.equal((await post("cached news", "news")).status, 200);

  await providersDb.deleteProviderConnection(connection.id);
  await checkWeb("before removing key", 10, false);
  assert.equal((await post("cached news", "news")).status, 400);
  assert.equal(fetch.mock.callCount(), 5);
  assert.equal(await waitForCallLogSaves(5000), true);
});

test("v1 search uses the existing AI/ML API connection and rejects caller endpoint overrides", async (t) => {
  await seedConnection("aimlapi", { apiKey: "aimlapi-test-key" });
  const fetch = t.mock.method(globalThis, "fetch", async (input: string, init: RequestInit) => {
    assert.equal(input, "https://tools.aimlapi.com/v1/tools/run");
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer aimlapi-test-key");
    return Response.json({ status: "completed", output: { results: [] } });
  });
  const request = (providerOptions?: Record<string, string>) =>
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "AI/ML API Toolbox test",
        provider: "aimlapi",
        provider_options: providerOptions,
      }),
    });

  const response = await searchRoute.POST(request());
  assert.equal(response.status, 200);
  assert.equal((await response.json()).provider, "aimlapi-search");
  assert.equal(fetch.mock.callCount(), 1);

  const blocked = await searchRoute.POST(request({ baseUrl: "https://override.example" }));
  assert.equal(blocked.status, 400);
  assert.equal(fetch.mock.callCount(), 1);
});

test("v1 search POST uses stored Linkup credentials and returns normalized results", async () => {
  await seedConnection("linkup-search", { apiKey: "linkup-key" });

  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedInit: RequestInit | undefined;

  globalThis.fetch = async (url, init = {}) => {
    capturedUrl = String(url);
    capturedInit = init;

    return new Response(
      JSON.stringify({
        results: [
          {
            name: "Linkup result",
            url: "https://example.com/article",
            content: "Linkup snippet",
            type: "web",
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "omniroute linkup",
          provider: "linkup-search",
          max_results: 1,
          search_type: "web",
        }),
      })
    );
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(capturedUrl, "https://api.linkup.so/v1/search");
    assert.equal(
      (capturedInit?.headers as Record<string, string>).Authorization,
      "Bearer linkup-key"
    );
    assert.equal(body.provider, "linkup-search");
    assert.equal(body.query, "omniroute linkup");
    assert.equal(body.results.length, 1);
    assert.equal(body.results[0].title, "Linkup result");
    assert.equal(body.results[0].snippet, "Linkup snippet");
    assert.equal(body.results[0].citation.provider, "linkup-search");
    assert.equal(body.cached, false);
    assert.equal(body.usage.queries_used, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST uses firecrawl credentials for unified firecrawl search", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-route-key" });

  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedInit: RequestInit | undefined;

  globalThis.fetch = async (url, init = {}) => {
    capturedUrl = String(url);
    capturedInit = init;
    return new Response(
      JSON.stringify({
        success: true,
        data: {
          web: [
            {
              title: "Firecrawl route hit",
              url: "https://example.com/fc",
              description: "From firecrawl via /v1/search",
            },
          ],
        },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "omniroute firecrawl",
          provider: "firecrawl",
          max_results: 3,
          search_type: "web",
        }),
      })
    );
    const body = (await response.json()) as {
      provider: string;
      results: Array<{ title: string; snippet: string }>;
      usage: { queries_used: number };
    };

    assert.equal(response.status, 200);
    assert.equal(capturedUrl, "https://api.firecrawl.dev/v2/search");
    assert.equal(
      (capturedInit?.headers as Record<string, string>).Authorization,
      "Bearer fc-route-key"
    );
    const requestBody = JSON.parse(String(capturedInit?.body || "{}"));
    assert.equal(requestBody.query, "omniroute firecrawl");
    assert.equal(requestBody.limit, 3);
    assert.deepEqual(requestBody.sources, ["web"]);
    assert.equal(body.provider, "firecrawl");
    assert.equal(body.results.length, 1);
    assert.equal(body.results[0].title, "Firecrawl route hit");
    assert.equal(body.results[0].snippet, "From firecrawl via /v1/search");
    assert.equal(body.usage.queries_used, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

const FIRECRAWL_URL_ENV_KEYS = [
  "FIRECRAWL_BASE_URL",
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
];

const firecrawlPolicyCases = [
  {
    name: "blocks stored Firecrawl loopback with flags unset",
    baseUrl: "http://localhost:3002",
    env: {},
    allowed: false,
  },
  {
    name: "blocks a stored private Firecrawl URL with opt-ins off",
    baseUrl: "http://10.0.0.5:3002",
    env: {
      OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "false",
      OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false",
      OUTBOUND_SSRF_GUARD_ENABLED: "true",
    },
    allowed: false,
  },
  {
    name: "honors the private URL opt-in",
    baseUrl: "http://10.0.0.5:3002",
    env: {
      OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "true",
      OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false",
    },
    allowed: true,
  },
  {
    name: "allows a stored Firecrawl loopback URL with only the local opt-in",
    baseUrl: "http://127.0.0.1:3002",
    env: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true" },
    allowed: true,
  },
  {
    name: "blocks a stored Firecrawl LAN URL with only the local opt-in",
    baseUrl: "http://firecrawl.test.internal:3002",
    env: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true" },
    allowed: false,
  },
  {
    name: "honors the legacy outbound guard opt-out",
    baseUrl: "http://localhost:3002",
    env: { OUTBOUND_SSRF_GUARD_ENABLED: "false", OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false" },
    allowed: true,
  },
  {
    name: "honors DB local opt-in override over env false",
    baseUrl: "http://127.0.0.1:3002",
    env: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false" },
    dbOverrides: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true" },
    allowed: true,
  },
  {
    name: "honors DB local opt-out override over env true",
    baseUrl: "http://127.0.0.1:3002",
    env: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true" },
    dbOverrides: { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false" },
    allowed: false,
  },
];

for (const { name, baseUrl, env, dbOverrides, allowed } of firecrawlPolicyCases) {
  test(`v1 search ${name}`, async (t) => {
    const previousEnv = FIRECRAWL_URL_ENV_KEYS.map((key) => [key, process.env[key]] as const);
    t.after(() => {
      for (const key of Object.keys(dbOverrides ?? {})) {
        featureFlagsDb.removeFeatureFlagOverride(key);
      }
      for (const [key, value] of previousEnv) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    });
    for (const key of FIRECRAWL_URL_ENV_KEYS) delete process.env[key];
    Object.assign(process.env, env);
    for (const [key, value] of Object.entries(dbOverrides ?? {})) {
      featureFlagsDb.setFeatureFlagOverride(key, value);
    }

    await seedConnection("firecrawl", { providerSpecificData: { baseUrl } });
    const fetch = t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
      const url = String(input);
      if (url === `${baseUrl}/v2/search`) {
        return Response.json({ data: { web: [{ title: "Result", url: "https://example.com" }] } });
      }
      assert.equal(url, `${baseUrl}/v2/scrape`);
      return Response.json({ data: { markdown: "Scraped content" } });
    });

    const searchResponse = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: name, provider: "firecrawl" }),
      })
    );
    const searchBody = await searchResponse.json();
    assert.equal(searchResponse.status, allowed ? 200 : 400, JSON.stringify(searchBody));

    if (allowed) {
      assert.equal(searchBody.results[0].title, "Result");
      const fetchResponse = await webFetchRoute.POST(
        new Request("http://localhost/api/v1/web/fetch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: "https://example.com", provider: "firecrawl" }),
        })
      );
      assert.equal(fetchResponse.status, 200);
      assert.equal((await fetchResponse.json()).content, "Scraped content");
      assert.deepEqual(
        fetch.mock.calls.map(({ arguments: [url] }) => String(url)),
        [`${baseUrl}/v2/search`, `${baseUrl}/v2/scrape`]
      );
    } else {
      assert.equal(searchBody.error.message, "Blocked private or local provider URL");
      assert.equal(fetch.mock.callCount(), 0);
    }
  });
}

test("v1 search POST uses stored You.com credentials and returns unified news results", async () => {
  await seedConnection("youcom-search", { apiKey: "you-key" });

  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedInit: RequestInit | undefined;

  globalThis.fetch = async (url, init = {}) => {
    capturedUrl = String(url);
    capturedInit = init;

    return new Response(
      JSON.stringify({
        results: {
          web: [],
          news: [
            {
              title: "You.com news result",
              description: "Breaking update",
              page_age: "2026-04-23T12:00:00Z",
              url: "https://news.example.com/you",
              thumbnail_url: "https://news.example.com/thumb.png",
            },
          ],
        },
        metadata: { search_uuid: "uuid-1", latency: 0.42 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "latest ai regulation",
          provider: "youcom-search",
          max_results: 1,
          search_type: "news",
          time_range: "week",
          content: { full_page: true, format: "markdown" },
        }),
      })
    );
    const body = (await response.json()) as any;
    const url = new URL(capturedUrl);

    assert.equal(response.status, 200);
    assert.equal(url.origin + url.pathname, "https://ydc-index.io/v1/search");
    assert.equal(url.searchParams.get("query"), "latest ai regulation");
    assert.equal(url.searchParams.get("count"), "1");
    assert.equal(url.searchParams.get("freshness"), "week");
    assert.equal(url.searchParams.get("livecrawl"), "news");
    assert.equal(url.searchParams.get("livecrawl_formats"), "markdown");
    assert.equal((capturedInit?.headers as Record<string, string>)["X-API-Key"], "you-key");
    assert.equal(body.provider, "youcom-search");
    assert.equal(body.results.length, 1);
    assert.equal(body.results[0].title, "You.com news result");
    assert.equal(body.results[0].snippet, "Breaking update");
    assert.equal(body.results[0].citation.provider, "youcom-search");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST accepts authless SearXNG with a public provider_options baseUrl", async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";

  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return new Response(
      JSON.stringify({
        results: [
          {
            title: "SearXNG result",
            url: "https://searx.example/result",
            content: "Self-hosted response",
            engines: ["duckduckgo"],
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "self hosted meta search",
          provider: "searxng-search",
          search_type: "news",
          provider_options: {
            baseUrl: "https://searx.example.org/custom-search",
          },
        }),
      })
    );
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(
      capturedUrl,
      "https://searx.example.org/custom-search/search?q=self+hosted+meta+search&format=json&categories=news"
    );
    assert.equal(body.provider, "searxng-search");
    assert.equal(body.results[0].title, "SearXNG result");
    assert.equal(body.results[0].citation.provider, "searxng-search");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST refuses a loopback provider_options baseUrl without fetching it", async () => {
  const originalFetch = globalThis.fetch;
  let fetched = 0;
  globalThis.fetch = async () => {
    fetched++;
    return new Response("{}", { status: 200 });
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "internal probe",
          provider: "searxng-search",
          provider_options: { baseUrl: "http://127.0.0.1:9090" },
        }),
      })
    );

    assert.notEqual(response.status, 200);
    assert.equal(fetched, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST rejects authless SearXNG on the unconfigured catalog default base URL (#10976)", async () => {
  // #10976/#10981 (already merged on this base): the catalog-default
  // localhost:8888 always fails in Docker/K8s, so it's now skipped unless a
  // request/connection baseUrl override resolves it to a real URL. This
  // replaces the older "default URL is attempted as-is" expectation.
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;

  globalThis.fetch = async (url) => {
    fetchCalled = true;
    return new Response(
      JSON.stringify({
        results: [
          {
            title: "Default SearXNG result",
            url: "https://searx.example/default",
            content: "Default self-hosted response",
            engines: ["duckduckgo"],
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "default self hosted meta search",
          provider: "searxng-search",
          search_type: "web",
        }),
      })
    );
    const body = (await response.json()) as any;

    assert.equal(response.status, 503);
    assert.equal(fetchCalled, false);
    assert.match(String(body.error?.message ?? body.error ?? ""), /catalog default/i);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST preserves stored SearXNG baseUrl for authless providers", async () => {
  await seedConnection("searxng-search", {
    apiKey: null,
    authType: "none",
    providerSpecificData: {
      baseUrl: "http://127.0.0.1:9090/custom-search",
    },
  });

  const originalFetch = globalThis.fetch;
  let capturedUrl = "";

  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return new Response(
      JSON.stringify({
        results: [
          {
            title: "Stored SearXNG result",
            url: "https://searx.example/stored",
            content: "Stored self-hosted response",
            engines: ["duckduckgo"],
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "stored self hosted meta search",
          provider: "searxng-search",
          search_type: "web",
        }),
      })
    );
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(
      capturedUrl,
      "http://127.0.0.1:9090/custom-search/search?q=stored+self+hosted+meta+search&format=json&categories=general"
    );
    assert.equal(body.provider, "searxng-search");
    assert.equal(body.results[0].title, "Stored SearXNG result");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("v1 search POST falls back to duckduckgo-free when no provider is configured (#11097)", async () => {
  // Contract changed by PR #11097 ("fix(search): fall back to duckduckgo-free when
  // no search provider is configured"): zero-credential /v1/search no longer returns
  // 400 — it promotes the fallback-only duckduckgo-free provider so out-of-the-box
  // search works. This test pins the NEW contract.
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";

  // DuckDuckGo lite HTML shape: result link + snippet cell (see
  // open-sse/services/freeWebSearch.ts parseDuckDuckGoLite).
  const liteHtml = `<html><body>
    <a href="https://example.com/auto-result" class='result-link'>Auto-selected DuckDuckGo result</a>
    <td class='result-snippet'>Fallback free search snippet</td>
  </body></html>`;

  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return new Response(liteHtml, { status: 200, headers: { "content-type": "text/html" } });
  };

  try {
    const response = await searchRoute.POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "auto select self hosted search",
          search_type: "web",
        }),
      })
    );
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(
      capturedUrl,
      "https://lite.duckduckgo.com/lite/",
      "the fallback must call the DuckDuckGo lite endpoint"
    );
    assert.equal(body.provider, "duckduckgo-free");
    assert.equal(body.results[0].title, "Auto-selected DuckDuckGo result");
    assert.equal(body.results[0].url, "https://example.com/auto-result");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
