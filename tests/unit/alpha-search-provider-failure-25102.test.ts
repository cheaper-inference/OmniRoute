// #25102: the provider picked for POST /v1/alpha/search (Codex standalone search) can fail. The search
// then goes to DuckDuckGo, which answered these searches before configured providers were used.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isUrlHost } from "../../open-sse/utils/urlHost.ts";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-alpha-search-failure-25102-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "alpha-search-failure-25102-api-key-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const alphaSearchRoute = await import("../../src/app/api/v1/alpha/search/route.ts");

const SEARXNG_URL = "http://127.0.0.1:9090";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const UPSTREAMS: [string, (url: string) => boolean, () => Response][] = [
  [
    "searxng-search",
    (url) => url.startsWith(SEARXNG_URL),
    () => json({ results: [{ title: "SearXNG hit", url: "https://example.com/s", content: "s" }] }),
  ],
  [
    "tavily-search",
    (url) => isUrlHost(url, "api.tavily.com"),
    () => json({ results: [{ title: "Tavily hit", url: "https://example.com/t", content: "t" }] }),
  ],
  [
    "duckduckgo-free",
    (url) => isUrlHost(url, "lite.duckduckgo.com"),
    () => new Response("<html></html>", { headers: { "content-type": "text/html" } }),
  ],
];

const originalFetch = globalThis.fetch;
/** Providers that were called, in order. Those in `failing` answer with that status. */
let called: string[] = [];
let failing: Record<string, number> = {};

test.beforeEach(async () => {
  for (const { id } of await providersDb.getProviderConnections()) {
    await providersDb.deleteProviderConnection(id as string);
  }
  called = [];
  failing = {};
  globalThis.fetch = async (input) => {
    const url = input instanceof Request ? input.url : String(input);
    const upstream = UPSTREAMS.find(([, matches]) => matches(url));
    if (!upstream) throw new Error(`unexpected fetch ${url}`);
    called.push(upstream[0]);
    const status = failing[upstream[0]];
    return status ? json({ error: "failed" }, status) : upstream[2]();
  };
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(5_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function connect(provider: string, extra: Record<string, unknown> = {}): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
    ...extra,
  });
  return connection.id as string;
}
const connectSearxng = () =>
  connect("searxng-search", {
    authType: "none",
    apiKey: null,
    providerSpecificData: { baseUrl: SEARXNG_URL },
  });

function request(endpoint: string, body: unknown, key?: string): Request {
  return new Request(`http://localhost${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

const alphaSearch = (queries: string[], key?: string) =>
  alphaSearchRoute.POST(
    request("/v1/alpha/search", { commands: { search_query: queries.map((q) => ({ q })) } }, key),
    {}
  );

/** The providers called for one search that must answer. */
async function answeredBy(query: string, key?: string): Promise<string[]> {
  const response = await alphaSearch([query], key);
  assert.equal(response.status, 200, await response.clone().text());
  return called;
}

for (const status of [401, 402, 429, 500]) {
  test(`when the connected provider answers ${status}, DuckDuckGo answers`, async () => {
    await connect("tavily-search");
    failing = { "tavily-search": status };
    assert.deepEqual(await answeredBy(`tavily ${status}`), ["tavily-search", "duckduckgo-free"]);
  });
}

test("when a configured SearXNG is down, DuckDuckGo answers and gets the usage row", async () => {
  await connectSearxng();
  const key = await apiKeysDb.createApiKey("fallback", "test");
  failing = { "searxng-search": 503 };
  assert.deepEqual(await answeredBy("searxng down", key.key), [
    "searxng-search",
    "duckduckgo-free",
  ]);
  assert.deepEqual(
    core
      .getDbInstance()
      .prepare(
        "SELECT provider, connection_id FROM usage_history WHERE api_key_id = ? AND endpoint = '/v1/alpha/search'"
      )
      .all(key.id),
    [{ provider: "duckduckgo-free", connection_id: null }]
  );
});

test("the rest of the batch stays with DuckDuckGo", async () => {
  await connect("tavily-search");
  failing = { "tavily-search": 401 };
  const response = await alphaSearch(["first", "second"]);
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(called, ["tavily-search", "duckduckgo-free", "duckduckgo-free"]);
});

test("when DuckDuckGo fails too, the answer is the first failure", async () => {
  await connect("tavily-search");
  failing = { "tavily-search": 401, "duckduckgo-free": 503 };
  const response = await alphaSearch(["both down"]);
  assert.equal(response.status, 401);
  assert.match(await response.text(), /tavily-search/);
  assert.deepEqual(called, ["tavily-search", "duckduckgo-free"]);
});

test("without any connection a DuckDuckGo failure is not tried twice", async () => {
  failing = { "duckduckgo-free": 503 };
  const response = await alphaSearch(["only DuckDuckGo"]);
  assert.notEqual(response.status, 200);
  assert.deepEqual(called, ["duckduckgo-free"]);
});

test("a key with an allowlist does not reach DuckDuckGo when its provider fails", async () => {
  const allowed = await connect("tavily-search");
  const key = await apiKeysDb.createApiKey("scoped", "test", [], { allowedConnections: [allowed] });
  failing = { "tavily-search": 401 };
  const response = await alphaSearch(["scoped"], key.key);
  assert.equal(response.status, 401);
  assert.deepEqual(called, ["tavily-search"]);
});
