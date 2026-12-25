import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-olostep-web-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS, resolveSearchProviderId } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { buildOlostepSearchRequest, normalizeOlostepSearchResponse } =
  await import("../../open-sse/handlers/search/olostepSearch.ts");
const { olostepFetch, OLOSTEP_FETCH_MAX_CHARACTERS } =
  await import("../../open-sse/executors/olostep-fetch.ts");
const { handleWebFetch, WEB_FETCH_PROVIDERS } = await import("../../open-sse/handlers/webFetch.ts");
const { SEARCH_VALIDATOR_CONFIGS } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");
const webFetchRoute = await import("../../src/app/api/v1/web/fetch/route.ts");

const provider = "olostep-search";
const query = "R&D + AI";
const key = "<OLOSTEP_API_KEY>";
const pageUrl = "https://example.com/page";
const searchUrl = "https://api.olostep.com/v1/searches";
const scrapeUrl = "https://api.olostep.com/v1/scrapes";
const searchOptions = { query, provider, searchType: "web", maxResults: 3 };

function bodyOf(init: RequestInit | undefined): Record<string, unknown> {
  return JSON.parse(String(init?.body));
}

function fetchPage(extra: Partial<Parameters<typeof olostepFetch>[0]> = {}) {
  return olostepFetch({
    url: pageUrl,
    format: "markdown",
    includeMetadata: true,
    credentials: { apiKey: key },
    ...extra,
  });
}

test.before(async () => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Olostep unit test",
    apiKey: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection.example.invalid" },
  });
});

test.after(async () => {
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ── Registry / catalog / key validation ──────────────────────────────────────

test("registers Olostep for web search and fetch, and validates keys without running a search", () => {
  assert.equal(resolveSearchProviderId("olostep"), provider);
  assert.deepEqual(SEARCH_PROVIDERS[provider].searchTypes, ["web"]);
  assert.equal(SEARCH_PROVIDERS[provider].maxMaxResults, 25);
  assert.equal(SEARCH_PROVIDERS[provider].baseUrl, searchUrl);
  assert.equal(SEARCH_PROVIDERS[provider].fixedBaseUrl, true);
  assert.deepEqual(AI_PROVIDERS[provider].serviceKinds, ["webSearch", "webFetch"]);
  assert.ok(WEB_FETCH_PROVIDERS.includes(provider));

  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key, { baseUrl: "https://example.invalid" });
  assert.equal(probe.url, searchUrl);
  assert.equal(probe.init.method, "POST");
  assert.equal(new Headers(probe.init.headers).get("Authorization"), `Bearer ${key}`);
  // No query: a valid key answers 400 (not billed), an invalid key 401.
  assert.deepEqual(bodyOf(probe.init), {});
});

// ── Search ───────────────────────────────────────────────────────────────────

test("builds the request with a capped limit and bare-host domain lists", () => {
  const config = SEARCH_PROVIDERS[provider];
  const { url, init } = buildOlostepSearchRequest(config, {
    query,
    maxResults: 100,
    token: key,
    domainFilter: ["https://docs.example.com:443/guide", "-ads.example.com", "not a domain"],
  });
  assert.equal(url, searchUrl);
  assert.equal(init.method, "POST");
  assert.equal(init.redirect, "error");
  assert.deepEqual(bodyOf(init), {
    query,
    limit: 25,
    include_domains: ["docs.example.com"],
    exclude_domains: ["ads.example.com"],
  });
  assert.deepEqual(bodyOf(buildOlostepSearchRequest(config, { query, maxResults: 0 }).init), {
    query,
    limit: 1,
  });
});

test("the search route posts to /v1/searches and normalizes ranked results", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      id: "search_test",
      object: "search",
      result: {
        links: [
          { url: "https://example.com/first", title: "First result", description: "An excerpt" },
          { url: "javascript:alert(1)", title: "Invalid scheme", description: "" },
          { url: "https://example.com/second", title: "", description: null },
        ],
      },
    })
  );
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, provider: "olostep", max_results: 2 }),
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
      ["First result", "https://example.com/first", "An excerpt", provider, 1],
      ["https://example.com/second", "https://example.com/second", "", provider, 2],
    ]
  );
  assert.equal(data.metrics.total_results_available, null);
  assert.equal(upstream.mock.callCount(), 1);
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(String(input), searchUrl);
  assert.equal(init?.method, "POST");
  assert.equal(init?.redirect, "error");
  assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${key}`);
  assert.deepEqual(bodyOf(init), { query, limit: 2 });
});

test("applies the caller's domain filter to the returned links", () => {
  const data = {
    result: {
      links: [
        { url: "https://ads.example.com/excluded" },
        { url: "https://notexample.com/lookalike" },
        { url: "https://docs.example.com/allowed" },
      ],
    },
  };
  const urls = normalizeOlostepSearchResponse(data, (_provider, item) => item as never, [
    "example.com",
    "-ads.example.com",
  ]).results.map((r) => r.url);
  assert.deepEqual(urls, ["https://docs.example.com/allowed"]);
});

test("an empty or malformed upstream result produces an empty page", () => {
  for (const payload of [
    {},
    { result: null },
    { result: { links: [] } },
    { result: { links: null } },
    { result: { links: [null, { url: "/relative" }, { title: "no url" }] } },
  ]) {
    assert.deepEqual(normalizeOlostepSearchResponse(payload, assert.fail), {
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
  const canary = "unit-example-value-0000";
  const logs: string[] = [];
  const logger = (_tag: string, message: string) => logs.push(message);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { object: "error", code: "invalid_api_key", detail: `Rejected Bearer ${canary}` },
      { status: 401 }
    )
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
    error: "Search provider olostep-search returned 401",
  });
  assert.ok(logs.some((line) => line.includes("Bearer [REDACTED]")));
  assert.ok(!JSON.stringify({ result, logs }).includes(canary));
});

// ── Web fetch ────────────────────────────────────────────────────────────────

test("scrapes markdown through /v1/scrapes with the page title", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      id: "scrape_test",
      object: "scrape",
      result: {
        markdown_content: "# Page\n\nBody",
        page_metadata: { status_code: 200, title: "Page" },
      },
    })
  );
  const result = await fetchPage();
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(String(input), scrapeUrl);
  assert.equal(init?.method, "POST");
  assert.equal(init?.redirect, "error");
  assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${key}`);
  assert.deepEqual(bodyOf(init), { url_to_scrape: pageUrl, formats: ["markdown"] });
  assert.deepEqual(result, {
    success: true,
    data: {
      provider,
      url: pageUrl,
      content: "# Page\n\nBody",
      links: [],
      metadata: { title: "Page", description: null },
      screenshot_url: null,
    },
  });
});

test("html reads html_content; other formats and a missing key fail before any call", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ result: { html_content: "<p>Body</p>", page_metadata: {} } })
  );
  const html = await fetchPage({ format: "html", includeMetadata: false });
  assert.equal(html.success, true);
  assert.equal(html.data?.content, "<p>Body</p>");
  assert.equal(html.data?.metadata, null);
  assert.deepEqual(bodyOf(upstream.mock.calls[0].arguments[1]).formats, ["html"]);

  const links = await fetchPage({ format: "links" });
  assert.equal(links.status, 400);
  assert.match(String(links.error), /only supports formats 'markdown' and 'html'/);
  const keyless = await fetchPage({ credentials: {} });
  assert.equal(keyless.status, 401);
  assert.equal(upstream.mock.callCount(), 1);
});

test("caps fetched content at 100,000 characters and flags truncation", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      result: { markdown_content: "x".repeat(OLOSTEP_FETCH_MAX_CHARACTERS + 10) },
    })
  );
  const result = await fetchPage();
  assert.equal(result.success, true);
  assert.equal(result.data?.content.length, OLOSTEP_FETCH_MAX_CHARACTERS);
  assert.equal(result.data?.metadata?.truncated, true);
});

test("keeps the upstream status and sanitizes the message", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { object: "error", code: "insufficient_credits", title: "Out of credits", detail: "" },
      { status: 402 }
    )
  );
  const result = await fetchPage();
  assert.equal(result.success, false);
  assert.equal(result.status, 402);
  assert.match(String(result.error), /Olostep error 402: Out of credits/);
});

test("redacts a key that the upstream echoes back in its error", async (t) => {
  const echoed = "unit-example-value-0000";
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { object: "error", code: "invalid_api_key", detail: `Rejected Bearer ${echoed}` },
      { status: 401 }
    )
  );
  const result = await fetchPage({ credentials: { apiKey: echoed } });
  assert.equal(result.success, false);
  assert.equal(result.status, 401);
  assert.match(String(result.error), /Bearer \[REDACTED\]/);
  assert.ok(!String(result.error).includes(echoed));
});

test("a target page that answered 4xx is a 422, not content", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      result: {
        markdown_content: "# Not Found",
        page_metadata: { status_code: 404, title: "Not Found" },
      },
    })
  );
  const result = await fetchPage();
  assert.equal(result.success, false);
  assert.equal(result.status, 422);
  assert.match(String(result.error), /target status: 404/);
});

test("empty content is a 502 and a timeout is a 504", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ result: { markdown_content: "  " } })
  );
  assert.equal((await fetchPage()).status, 502);

  upstream.mock.mockImplementation(async () => {
    const err = new Error("aborted");
    err.name = "AbortError";
    throw err;
  });
  assert.equal((await fetchPage()).status, 504);
});

test("an error response whose body stalls until the timeout is a 504, not its own status", async (t) => {
  const failure = (name: string) => {
    const response = new Response(null, { status: 500 });
    response.text = async () => {
      throw Object.assign(new Error("body read failed"), { name });
    };
    return response;
  };
  const upstream = t.mock.method(globalThis, "fetch", async () => failure("TimeoutError"));
  assert.equal((await fetchPage()).status, 504);

  // Any other body-read failure keeps the upstream status.
  upstream.mock.mockImplementation(async () => failure("TypeError"));
  assert.equal((await fetchPage()).status, 500);
});

test("handleWebFetch and POST /v1/web/fetch dispatch olostep-search to the scraper", async (t) => {
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    calls.push(String(input));
    return Response.json({ result: { markdown_content: "body" } });
  });
  const direct = await handleWebFetch({ url: pageUrl, provider }, { apiKey: key }, provider);
  assert.equal(direct.success, true);
  assert.equal(direct.data?.content, "body");

  const response = await webFetchRoute.POST(
    new Request("http://localhost/api/v1/web/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: pageUrl, provider }),
    })
  );
  const body = (await response.json()) as { provider?: string };
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.provider, provider);
  assert.deepEqual(calls, [scrapeUrl, scrapeUrl]);
});
