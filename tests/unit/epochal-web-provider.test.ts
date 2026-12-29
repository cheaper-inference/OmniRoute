import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-epochal-web-"));
process.env.DATA_DIR = dataDir;

const { SEARCH_PROVIDERS, resolveSearchProviderId } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { buildEpochalSearchRequest, normalizeEpochalSearchResponse } =
  await import("../../open-sse/handlers/search/epochalSearch.ts");
const { epochalFetch, EPOCHAL_FETCH_MAX_CHARACTERS } =
  await import("../../open-sse/executors/epochal-fetch.ts");
const { handleWebFetch, WEB_FETCH_PROVIDERS } = await import("../../open-sse/handlers/webFetch.ts");
const { SEARCH_VALIDATOR_CONFIGS } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { v1WebFetchSchema } = await import("../../src/shared/validation/schemas/apiV1.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");
const webFetchRoute = await import("../../src/app/api/v1/web/fetch/route.ts");

const provider = "epochal-search";
const query = "NVDA 8-K material agreement";
const key = "epochal-unit-test-key-0001";
const pageUrl = "https://example.com/filing";
const searchUrl = "https://api.epochal.com/v1/search";
const fetchUrl = "https://api.epochal.com/v1/fetch";
const searchOptions = { query, provider, searchType: "web", maxResults: 3 };

function bodyOf(init: RequestInit | undefined): Record<string, unknown> {
  return JSON.parse(String(init?.body));
}

function fetchPage(extra: Partial<Parameters<typeof epochalFetch>[0]> = {}) {
  return epochalFetch({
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
    name: "Epochal unit test",
    apiKey: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://connection-override.example.invalid" },
  });
});

test.after(async () => {
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ── Registry / catalog / key validation ──────────────────────────────────────

test("registers Epochal for web search and fetch with x-api-key auth and fixed host", () => {
  assert.equal(resolveSearchProviderId("epochal"), provider);
  assert.equal(resolveSearchProviderId("epochal-search"), provider);
  assert.equal(SEARCH_PROVIDERS[provider].authType, "apikey");
  assert.equal(SEARCH_PROVIDERS[provider].authHeader, "x-api-key");
  assert.equal(SEARCH_PROVIDERS[provider].maxMaxResults, 20);
  assert.equal(SEARCH_PROVIDERS[provider].baseUrl, searchUrl);
  assert.equal(SEARCH_PROVIDERS[provider].fixedBaseUrl, true);
  assert.equal(SEARCH_PROVIDERS[provider].costPerQuery, 0.005);
  assert.deepEqual(AI_PROVIDERS[provider].serviceKinds, ["webSearch", "webFetch"]);
  assert.ok(WEB_FETCH_PROVIDERS.includes(provider));
  assert.ok(v1WebFetchSchema.safeParse({ url: pageUrl, provider }).success);
  // Alias works for search; fetch schema only takes the canonical id.
  assert.equal(v1WebFetchSchema.safeParse({ url: pageUrl, provider: "epochal" }).success, false);

  const probe = SEARCH_VALIDATOR_CONFIGS[provider](key, { baseUrl: "https://evil.example" });
  assert.equal(probe.url, searchUrl);
  assert.equal(probe.init.method, "POST");
  assert.equal(probe.init.redirect, "error");
  const headers = new Headers(probe.init.headers);
  assert.equal(headers.get("x-api-key"), key);
  assert.equal(headers.get("Authorization"), null);
  assert.deepEqual(bodyOf(probe.init), { query: "Epochal", num_results: 1 });
});

test("key check tells a refused location apart from a rejected key", async (t) => {
  let reply = () => new Response(null, { status: 500 });
  t.mock.method(globalThis, "fetch", async () => reply());
  const check = async (status: number, body: string) => {
    reply = () => new Response(body, { status, headers: { "Content-Type": "application/json" } });
    const { valid, error } = await validateProviderApiKey({ provider, apiKey: key });
    assert.equal(valid, false);
    return String(error);
  };
  const refusal = (type: string) => JSON.stringify({ error: { type, message: `Upstream ${key}` } });

  // Search has no page to block, so there this type can only mean the caller's location.
  assert.equal(
    await check(403, refusal("url_not_allowed")),
    "Epochal only serves requests from the United States for now, so it refused this request without checking the key."
  );
  for (const [status, body] of [
    [401, refusal("invalid_api_key")],
    [401, refusal("url_not_allowed")],
    [403, refusal("organization_suspended")],
    [403, "plain"],
  ] as const) {
    assert.match(await check(status, body), /^Invalid API key/);
  }
});

test("the provider page says where Epochal works, who may use it and what a key check costs", () => {
  const { freeNote } = AI_PROVIDERS[provider];
  assert.match(freeNote, /only works from the United States/);
  assert.match(freeNote, /for your own use/);
  assert.match(freeNote, /Checking the key runs one search\./);
});

// ── Search ───────────────────────────────────────────────────────────────────

test("Epochal results are never kept for another caller", async (t) => {
  let served = 0;
  t.mock.method(globalThis, "fetch", async () => {
    served += 1;
    return Response.json({ results: [{ title: `Page ${served}`, url: pageUrl, snippet: "x" }] });
  });
  const search = async () => {
    const response = await POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: t.name, provider }),
      })
    );
    const data = await response.json();
    return [data.cached, data.results[0].title];
  };
  assert.deepEqual(
    [await search(), await search()],
    [
      [false, "Page 1"],
      [false, "Page 2"],
    ]
  );
});

test("builds a capped search request with bare-host domain lists on the fixed URL", () => {
  const config = { ...SEARCH_PROVIDERS[provider], baseUrl: "https://attacker.example" };
  const { url, init } = buildEpochalSearchRequest(config, {
    query,
    maxResults: 100,
    token: key,
    domainFilter: ["https://sec.gov/Archives", "-ads.example.com", "not a domain"],
  });
  assert.equal(url, searchUrl);
  assert.equal(init.method, "POST");
  assert.equal(init.redirect, "error");
  assert.deepEqual(bodyOf(init), {
    query,
    num_results: 20,
    domains: ["sec.gov"],
    exclude_domains: ["ads.example.com"],
  });
  const headers = new Headers(init.headers);
  assert.equal(headers.get("x-api-key"), key);
  assert.equal(headers.get("Authorization"), null);
  assert.deepEqual(
    bodyOf(buildEpochalSearchRequest(config, { query, maxResults: 0, token: key }).init),
    {
      query,
      num_results: 1,
    }
  );
  assert.throws(() => buildEpochalSearchRequest(config, { query, maxResults: 5 }), /API key/);
});

test("search route calls /v1/search with x-api-key and preserves published_at", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      request_id: "req_1",
      results: [
        {
          title: "First filing",
          url: "https://example.com/first",
          snippet: "8-K Item 1.01",
          published_at: "2026-12-28T20:00:00Z",
          domain: "example.com",
          language: "en",
        },
        {
          title: "No date",
          url: "https://example.com/second",
          snippet: "Snippet",
          published_at: null,
        },
        { title: "Bad scheme", url: "javascript:alert(1)", snippet: "x", published_at: null },
      ],
    })
  );
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, provider: "epochal", max_results: 5 }),
    })
  );

  const data = await response.json();
  assert.equal(response.status, 200, JSON.stringify(data));
  assert.equal(data.provider, provider);
  assert.equal(data.results.length, 2);
  assert.equal(data.results[0].published_at, "2026-12-28T20:00:00Z");
  assert.equal(data.results[0].metadata.source_type, "web");
  assert.equal(data.results[0].snippet, "8-K Item 1.01");
  assert.equal(data.results[1].published_at, null);
  assert.equal(data.results[1].citation.provider, provider);
  assert.equal(data.results[1].citation.rank, 2);
  assert.equal(upstream.mock.callCount(), 1);
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(String(input), searchUrl);
  assert.equal(new Headers(init?.headers).get("x-api-key"), key);
  assert.equal(new Headers(init?.headers).get("Authorization"), null);
  assert.deepEqual(bodyOf(init), { query, num_results: 5 });
});

test("normalizer applies domain filters and rejects malformed envelopes", () => {
  const data = {
    results: [
      { url: "https://ads.example.com/a", title: "Ad" },
      { url: "https://notexample.com/b", title: "Lookalike" },
      { url: "https://docs.example.com/c", title: "Allowed" },
    ],
  };
  const out = normalizeEpochalSearchResponse(data, (_provider, item) => item as never, [
    "example.com",
    "-ads.example.com",
  ]);
  assert.deepEqual(
    out.results.map((r: { url: string }) => r.url),
    ["https://docs.example.com/c"]
  );
  // Epochal bills every returned row, including rows the domain filter drops here.
  assert.equal(out.billedResults, 3);

  for (const bad of [{}, { results: null }, { results: "nope" }, null]) {
    assert.throws(() => normalizeEpochalSearchResponse(bad, assert.fail), /invalid response/);
  }
});

test("search requires credentials and keeps upstream error statuses without leaking keys", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected upstream call");
  });
  const missing = await handleSearch({ ...searchOptions, credentials: {} });
  assert.equal(missing.success, false);
  if (!missing.success) assert.equal(missing.status, 401);
  assert.equal(upstream.mock.callCount(), 0);

  let currentStatus = 401;
  upstream.mock.mockImplementation(
    async () =>
      new Response(`{"error":{"type":"invalid_api_key","message":"Rejected ${key}"}}`, {
        status: currentStatus,
        headers: { "Content-Type": "application/json" },
      })
  );
  for (const status of [401, 402, 429, 500]) {
    currentStatus = status;
    const result = await handleSearch({
      ...searchOptions,
      query: `status ${status} test`,
      credentials: { apiKey: key },
    });
    assert.equal(result.success, false);
    assert.equal(result.status, status);
    assert.ok(!JSON.stringify(result).includes(key));
  }
});

// ── Web fetch ────────────────────────────────────────────────────────────────

test("fetches markdown through /v1/fetch and returns content plus final URL", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      request_id: "req_2",
      status: "success",
      source: "live",
      url: pageUrl,
      final_url: `${pageUrl}/canonical`,
      title: "Filing",
      description: "An 8-K filing",
      published_at: "2026-12-28T20:00:00Z",
      content: "# Filing\n\nBody",
      truncated: false,
    })
  );
  const result = await fetchPage();
  const [input, init] = upstream.mock.calls[0].arguments as Parameters<typeof fetch>;
  assert.equal(String(input), fetchUrl);
  assert.equal(init?.method, "POST");
  assert.equal(init?.redirect, "error");
  const headers = new Headers(init?.headers);
  assert.equal(headers.get("x-api-key"), key);
  assert.equal(headers.get("Authorization"), null);
  assert.equal(headers.get("Cache-Control"), "max-age=0, stale-if-error=0");
  assert.deepEqual(bodyOf(init), { url: pageUrl, max_characters: EPOCHAL_FETCH_MAX_CHARACTERS });
  assert.deepEqual(result, {
    success: true,
    data: {
      provider,
      url: `${pageUrl}/canonical`,
      content: "# Filing\n\nBody",
      links: [],
      metadata: { title: "Filing", description: "An 8-K filing" },
      screenshot_url: null,
    },
  });
});

test("fetch maps status:error to 502 and rejects bad format or missing key before calling", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      status: "error",
      page_error: { http_status_code: 404, message: "Not found" },
      final_url: pageUrl,
      content: "",
      truncated: false,
    })
  );
  const failed = await fetchPage();
  assert.equal(failed.success, false);
  assert.equal(failed.status, 502);

  const links = await fetchPage({ format: "links" });
  assert.equal(links.status, 400);
  const keyless = await fetchPage({ credentials: {} });
  assert.equal(keyless.status, 401);
  assert.equal(upstream.mock.callCount(), 1);
});

test("fetch caps content, preserves upstream statuses, and maps aborts to 504", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      status: "success",
      final_url: pageUrl,
      title: "Long",
      content: "x".repeat(EPOCHAL_FETCH_MAX_CHARACTERS + 50),
      truncated: true,
    })
  );
  const longResult = await fetchPage();
  assert.equal(longResult.data?.content.length, EPOCHAL_FETCH_MAX_CHARACTERS);
  assert.equal(longResult.data?.metadata?.truncated, true);
  assert.equal(longResult.data?.metadata?.title, "Long");

  for (const status of [401, 402, 429, 500]) {
    upstream.mock.mockImplementation(
      async () => new Response(`{"error":{"message":"${key}"}}`, { status })
    );
    const failed = await fetchPage();
    assert.equal(failed.status, status);
    assert.ok(!String(failed.error).includes(key));
  }

  upstream.mock.mockImplementation(async () => {
    throw Object.assign(new Error("aborted"), { name: "AbortError" });
  });
  assert.equal((await fetchPage()).status, 504);
});

test("handleWebFetch and POST /v1/web/fetch dispatch epochal-search and reject depth", async (t) => {
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    calls.push(String(input));
    return Response.json({ status: "success", content: "page body", final_url: `${pageUrl}/out` });
  });
  const direct = await handleWebFetch({ url: pageUrl, provider }, { apiKey: key }, provider);
  assert.equal(direct.success, true);
  assert.equal(direct.data?.content, "page body");
  assert.equal(direct.data?.url, `${pageUrl}/out`);

  const badDepth = await handleWebFetch(
    { url: pageUrl, provider, depth: 1 },
    { apiKey: key },
    provider
  );
  assert.equal(badDepth.status, 400);

  const response = await webFetchRoute.POST(
    new Request("http://localhost/api/v1/web/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: pageUrl, provider }),
    })
  );
  const body = (await response.json()) as { provider?: string; url?: string; content?: string };
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.provider, provider);
  assert.equal(body.url, `${pageUrl}/out`);
  assert.equal(body.content, "page body");
  assert.deepEqual(calls, [fetchUrl, fetchUrl]);
});

test("computeSearchCostUsd charges base for <=10 returned rows, 0, and flat cost per extra row", async () => {
  const { computeSearchCostUsd } = await import("../../open-sse/handlers/search/reportedCost.ts");
  const config = SEARCH_PROVIDERS[provider];
  for (const count of [0, 1, 5, 10]) {
    assert.equal(computeSearchCostUsd(config, "{}", count), 0.005);
  }
  assert.equal(computeSearchCostUsd(config, "{}", 11), 0.006);
  assert.equal(computeSearchCostUsd(config, "{}", 15), 0.01);
  assert.equal(computeSearchCostUsd(config, "{}", 20), 0.015);
  // Sentinel: a provider without extraResultCost still bills flat costPerQuery.
  const serper = SEARCH_PROVIDERS["serper-search"];
  assert.equal(computeSearchCostUsd(serper, "{}", 50), serper.costPerQuery);
});

test("fetch maps account-level 403 to retryable 402 but leaves url_not_allowed as 403", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { error: { type: "spend_limit_reached", message: "Spend limit reached" } },
      { status: 403 }
    )
  );
  const limit = await fetchPage();
  assert.equal(limit.success, false);
  assert.equal(limit.status, 402);

  // Auto-select walk: a spend-limit 403 on Epochal is retried for pool fallback;
  // when it is the only provider, the pool reports exhaustion (429 + Retry-After).
  const body = await await webFetchRoute
    .POST(
      new Request("http://localhost/api/v1/web/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: pageUrl }), // auto-select: Epochal is the only seeded provider
      })
    )
    .then(async (r) => ({ status: r.status, body: await r.json() }));
  assert.equal(body.status, 429, JSON.stringify(body.body));

  upstream.mock.mockImplementation(async () =>
    Response.json({ error: { type: "url_not_allowed", message: "Blocked" } }, { status: 403 })
  );
  const blocked = await fetchPage();
  assert.equal(blocked.status, 403);

  const explicitBlocked = await webFetchRoute.POST(
    new Request("http://localhost/api/v1/web/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: pageUrl, provider: "epochal-search" }),
    })
  );
  assert.equal(explicitBlocked.status, 403);

  upstream.mock.mockImplementation(async () => new Response("plain", { status: 403 }));
  assert.equal((await fetchPage()).status, 403);
});
