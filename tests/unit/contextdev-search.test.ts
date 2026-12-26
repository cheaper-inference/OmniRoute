import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "omniroute-contextdev-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/search/route.ts");
const { SEARCH_VALIDATOR_CONFIGS } =
  await import("../../src/lib/providers/validation/searchProviders.ts");
const { SEARCH_PROVIDERS, autoSearchCandidates } =
  await import("../../open-sse/config/searchRegistry.ts");
const { buildContextdevSearchRequest: build } =
  await import("../../open-sse/handlers/search/contextdevSearch.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");

const { providerAllowsOptionalApiKey } = await import("../../src/shared/constants/providers.ts");
const { createProviderSchema } = await import("../../src/shared/validation/schemas/provider.ts");

const provider = "contextdev-search";
const config = SEARCH_PROVIDERS[provider];
const base = { query: "browser support", maxResults: 25, searchType: "web" };
const endpoint = "https://api.context.dev/v1/search";

test.after(async () => {
  assert.equal(await waitForCallLogSaves(5000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

test("dashboard and connection validation allow Context.dev with or without a key", () => {
  assert.equal(providerAllowsOptionalApiKey(provider), true);
  const connection = { provider, name: "Context.dev" };
  for (const settings of [{}, { apiKey: "", allowNoCredential: true }, { apiKey: "test-key" }]) {
    assert.equal(createProviderSchema.safeParse({ ...connection, ...settings }).success, true);
  }
});

test("explicit Context.dev web search maps filters and clamps anonymous requests", () => {
  assert.ok(!autoSearchCandidates("web").some((p) => p.id === provider));
  const { url, init } = build(config, {
    ...base,
    language: "fr-FR",
    domainFilter: ["example.org", "-shop.example.org"],
    timeRange: "week",
  });
  assert.equal(url, endpoint);
  assert.equal(init.redirect, "error");
  assert.equal(new Headers(init.headers).has("authorization"), false);
  const body = JSON.parse(init.body);
  assert.match(body.index.date.from, /^\d{4}-\d{2}-\d{2}/);
  assert.deepEqual(body, {
    query: base.query,
    limit: 10,
    index: {
      id: "web",
      includeDomains: ["example.org"],
      excludeDomains: ["shop.example.org"],
      languages: ["fr"],
      date: body.index.date,
    },
  });
});

test("Context.dev rejects unsupported inputs before dispatch", () => {
  for (const extra of [
    { query: "x".repeat(501) },
    { offset: 1 },
    { country: "US" },
    { contentOptions: { full_page: true } },
    { searchType: "x" },
    { searchType: "news" },
    { domainFilter: ["!"] },
  ])
    assert.throws(() => build(config, { ...base, ...extra }), /Context.dev/);
});

test("Context.dev news sends one filter and refuses the combinations the service rejects", () => {
  const news = { ...base, searchType: "news", token: "example-key" };
  const domains = ["a.example", "b.example", "c.example"];
  const accepted: [object, object][] = [
    [{ country: "BR" }, { countries: ["br"] }],
    [{ language: "pt-BR" }, { languages: ["pt"] }],
    [{ domainFilter: domains }, { includeDomains: domains }],
    [{ country: "BR", domainFilter: ["-shop.example.org"] }, { countries: ["br"] }],
  ];
  for (const [filter, sent] of accepted) {
    const { init } = build(config, { ...news, ...filter });
    assert.deepEqual(JSON.parse(init.body).index, { id: "news", ...sent });
  }
  for (const filter of [
    { country: "BR", language: "pt" },
    { country: "BR", domainFilter: ["a.example"] },
    { language: "pt", domainFilter: ["a.example"] },
  ])
    assert.throws(() => build(config, { ...news, ...filter }), /news accepts only one of/);
  assert.throws(
    () => build(config, { ...news, domainFilter: [...domains, "d.example"] }),
    /news accepts at most 3 included domains/
  );
  // The web index takes the same filters together.
  const web = build(config, { ...base, language: "pt", domainFilter: [...domains, "d.example"] });
  assert.equal(JSON.parse(web.init.body).index.includeDomains.length, 4);
});

test("search key validator uses the native endpoint", () => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS[provider]("example-key");
  assert.equal(url, endpoint);
  assert.equal(new Headers(init.headers).get("authorization"), "Bearer example-key");
  assert.equal(JSON.parse(String(init.body)).limit, 1);
});

test("anonymous route accepts the short alias and preserves source metadata", async (t) => {
  const published_at = "2026-01-01T00:00:00Z";
  const stub = t.mock.method(globalThis, "fetch", async (input: string, init: RequestInit) => {
    assert.equal(input, endpoint);
    assert.equal(new Headers(init.headers).has("authorization"), false);
    return Response.json({
      results: [
        null,
        { url: "javascript:bad" },
        { url: "https://a:b@example.org/" },
        { url: "https://example.net/" },
        { url: "https://example.org/", title: "Reference", description: "Details", published_at },
        { url: "https://docs.example.org/", highlights: ["Useful", "source"] },
      ],
    });
  });
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        provider: "contextdev",
        query: base.query,
        filters: { include_domains: ["example.org"] },
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.equal(stub.mock.callCount(), 1);
  const data = await response.json();
  assert.equal(data.provider, provider);
  assert.equal(data.results.length, 2);
  assert.equal(data.results[0].published_at, published_at);
  assert.equal(data.results[0].snippet, "Details");
  assert.equal(data.results[1].position, 2);
  assert.equal(data.results[1].snippet, "Useful source");
});

test("keyed news uses the stored key, ignores connection overrides and rejects caller overrides", async (t) => {
  await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: "operator-key",
    name: "Context.dev test",
    isActive: true,
    providerSpecificData: { baseUrl: "https://example.org" },
  });
  const stub = t.mock.method(globalThis, "fetch", async (input: string, init: RequestInit) => {
    assert.equal(input, endpoint);
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer operator-key");
    assert.deepEqual(JSON.parse(String(init.body)), {
      query: "new releases",
      limit: 25,
      index: { id: "news", countries: ["fr"] },
    });
    return Response.json({ results: [] });
  });
  const post = (provider_options?: Record<string, string>) =>
    POST(
      new Request("http://localhost/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          query: "new releases",
          country: "FR",
          search_type: "news",
          max_results: 25,
          provider_options,
        }),
      })
    );
  assert.equal((await post()).status, 200);
  assert.equal((await post({ baseUrl: "https://example.org" })).status, 400);
  assert.equal(stub.mock.callCount(), 1);
});

test("malformed responses are not successful empty searches", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ error: "upstream detail" }));
  const result = await handleSearch({ ...base, provider, credentials: {}, log: null });
  assert.equal(result.success, false);
  assert.doesNotMatch(result.error ?? "", /upstream detail/);
});

test("a spent daily quota stops keyless searches until 00:00 UTC and never holds a key", async (t) => {
  // A past day, so the wait this test leaves is over for any other test.
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 1, 18) });
  const limited = { error_code: "KEYLESS_LIMIT_REACHED", should_retry: false };
  const stub = t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) =>
    new Headers(init.headers).has("authorization")
      ? Response.json({ results: [] })
      : Response.json(limited, { status: 429 })
  );
  const search = (credentials: { apiKey?: string } = {}) =>
    handleSearch({ ...base, provider, credentials, log: null });

  assert.equal((await search()).status, 429);
  const held = await search();
  assert.equal(held.status, 429);
  assert.match(held.error ?? "", /retry in 21600 s/);
  assert.equal(stub.mock.callCount(), 1);
  assert.equal((await search({ apiKey: "example-key" })).success, true);
  assert.equal(stub.mock.callCount(), 2);

  t.mock.timers.setTime(Date.UTC(2026, 0, 2));
  await search();
  assert.equal(stub.mock.callCount(), 3);
});

test("a refused key does not hold keyless searches", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 3, 18) });
  const stub = t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) =>
    new Headers(init.headers).has("authorization")
      ? new Response("slow down", { status: 429, headers: { "Retry-After": "60" } })
      : Response.json({ results: [] })
  );
  const search = (credentials: { apiKey?: string }) =>
    handleSearch({ ...base, provider, credentials, log: null });
  assert.equal((await search({ apiKey: "example-key" })).status, 429);
  assert.equal((await search({})).success, true);
  assert.equal(stub.mock.callCount(), 2);
});

test("a keyed search costs the credits the answer reports and a keyless one costs nothing", async (t) => {
  const cost = async (answer: object, credentials: { apiKey?: string }) => {
    const stub = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ results: [], ...answer })
    );
    const result = await handleSearch({ ...base, provider, credentials, log: null });
    stub.mock.restore();
    return result.data?.usage.search_cost_usd;
  };
  const key = { apiKey: "example-key" };
  const credits = (credits_consumed: unknown) => ({ key_metadata: { credits_consumed } });
  assert.equal(await cost(credits(3), key), 0.006);
  assert.equal(await cost(credits(10), key), 0.02);
  assert.equal(await cost(credits(0), key), 0);
  assert.equal(await cost(credits("3"), key), 0);
  assert.equal(await cost({}, {}), 0);
});
