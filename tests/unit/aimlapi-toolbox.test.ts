import assert from "node:assert/strict";
import { createServer } from "node:http";
import test, { type TestContext } from "node:test";

import {
  autoSearchCandidates,
  resolveSearchProvider,
} from "../../open-sse/config/searchRegistry.ts";
import { handleSearch } from "../../open-sse/handlers/search.ts";
import {
  EXPLICIT_ONLY_WEB_FETCH_PROVIDERS,
  handleWebFetch,
} from "../../open-sse/handlers/webFetch.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { closeCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import {
  SEARCH_VALIDATOR_CONFIGS,
  validateSearchProvider,
} from "../../src/lib/providers/validation/searchProviders.ts";
import { v1WebFetchSchema } from "../../src/shared/validation/schemas/apiV1.ts";

const KEY = "toolbox-test-key";
const PAGE_URL = "https://example.com/article";
const TOOLBOX_URL = "https://tools.aimlapi.com/v1/tools/run";
const OVERRIDE_URL = "https://override.example";

test.after(async () => {
  await closeCallLogSaves();
  resetDbInstance();
});

function stubToolbox(t: TestContext, response: () => Response) {
  return t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(String(url), TOOLBOX_URL);
    assert.equal(init.method, "POST");
    assert.equal(init.redirect, "error");
    assert.equal(new Headers(init.headers).get("authorization"), `Bearer ${KEY}`);
    return response();
  });
}

function search(
  credentials: { apiKey?: string; providerSpecificData?: Record<string, unknown> },
  providerOptions?: Record<string, unknown>
) {
  return handleSearch({
    query: "example topic",
    provider: "aimlapi-search",
    maxResults: 3,
    searchType: "web",
    country: "US",
    timeRange: "week",
    domainFilter: ["example.com", "-excluded.example"],
    providerOptions,
    credentials,
  });
}

function fetchPage(credentials: Parameters<typeof handleWebFetch>[1], format = "markdown") {
  const body = v1WebFetchSchema.parse({
    url: PAGE_URL,
    provider: "aimlapi",
    format,
    include_metadata: true,
  });
  return handleWebFetch(body, credentials);
}

test("Toolbox search sends bounded requests to its fixed endpoint and normalizes Markdown results", async (t) => {
  const fetch = stubToolbox(t, () =>
    Response.json({
      status: "completed",
      is_error: false,
      output: {
        results: [
          {
            url: PAGE_URL,
            title: "Example",
            description: "Matched topic",
            markdown: { markdown: "# Example" },
          },
        ],
      },
    })
  );

  const result = await search({
    apiKey: KEY,
    providerSpecificData: { baseUrl: OVERRIDE_URL },
  });
  assert.equal(result.success, true, result.error);
  assert.deepEqual(JSON.parse(String(fetch.mock.calls[0]?.arguments[1].body)), {
    tool: "context_dev__web_search",
    input: {
      query: "example topic",
      numResults: 3,
      includeDomains: ["example.com"],
      excludeDomains: ["excluded.example"],
      country: "us",
      freshness: "last_week",
    },
    max_cost_usd: 0.05,
  });
  const hit = result.data?.results[0];
  assert.equal(hit?.url, PAGE_URL);
  assert.equal(hit?.title, "Example");
  assert.equal(hit?.snippet, "Matched topic");
  assert.deepEqual(hit?.content, { format: "markdown", text: "# Example", length: 9 });
  assert.equal(hit?.citation.provider, "aimlapi-search");
});

test("Toolbox fetch accepts the API request and returns bounded Markdown with metadata", async (t) => {
  const fetch = stubToolbox(t, () =>
    Response.json({
      status: "completed",
      output: { markdown: "# Example", metadata: { title: "Example", description: "A page" } },
    })
  );
  const result = await fetchPage({
    apiKey: KEY,
    baseUrl: OVERRIDE_URL,
    providerSpecificData: { baseUrl: OVERRIDE_URL },
  });
  assert.deepEqual(result, {
    success: true,
    data: {
      provider: "aimlapi",
      url: PAGE_URL,
      content: "# Example",
      links: [],
      metadata: { title: "Example", description: "A page" },
      screenshot_url: null,
    },
  });
  assert.deepEqual(JSON.parse(String(fetch.mock.calls[0]?.arguments[1].body)), {
    tool: "context_dev__web_scrape_markdown",
    input: { url: PAGE_URL },
    max_cost_usd: 0.05,
  });
});

test("Toolbox validation checks the bearer key without running a paid tool", async (t) => {
  const createProbe = SEARCH_VALIDATOR_CONFIGS.aimlapi;
  assert.ok(createProbe, "expected an AI/ML API key validator");
  const { url, init } = createProbe(KEY, { baseUrl: OVERRIDE_URL });
  assert.equal(url, "https://api.aimlapi.com/v1/key");
  assert.equal(init.method, "GET");
  assert.equal(new Headers(init.headers).get("authorization"), `Bearer ${KEY}`);

  const probe = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ message: KEY }, { status: 401 })
  );
  assert.deepEqual(await validateSearchProvider(url, init, {}, true, "aimlapi"), {
    valid: false,
    error: "Invalid API key",
    unsupported: false,
  });
  assert.equal(probe.mock.callCount(), 1);
});

test("Toolbox is available to explicit callers without entering either automatic pool", () => {
  assert.equal(resolveSearchProvider("aimlapi")?.id, "aimlapi-search");
  assert.ok(!autoSearchCandidates("web").some((provider) => provider.id === "aimlapi-search"));
  assert.ok(EXPLICIT_ONLY_WEB_FETCH_PROVIDERS.has("aimlapi"));
});

test("Toolbox preserves upstream auth failures without returning the response body", async (t) => {
  const fetch = stubToolbox(t, () => Response.json({ error: KEY }, { status: 403 }));
  for (const run of [search, fetchPage]) {
    const result = await run({ apiKey: KEY });
    assert.equal(result.success, false);
    assert.equal(result.status, 403);
    assert.ok(result.error);
    assert.ok(!result.error.includes(KEY));
  }
  assert.equal(fetch.mock.callCount(), 2);
});

test("Toolbox rejects missing keys and unsupported fetch formats before sending a request", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  assert.equal((await search({})).status, 401);
  assert.equal((await fetchPage({})).status, 401);
  assert.equal((await fetchPage({ apiKey: KEY }, "html")).status, 400);
  assert.equal(fetch.mock.callCount(), 0);
});

test("Toolbox refuses a caller-supplied search endpoint before sending the bearer key", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  await assert.rejects(search({ apiKey: KEY }, { baseUrl: OVERRIDE_URL }), {
    name: "SearchBaseUrlOverrideError",
  });
  assert.equal(fetch.mock.callCount(), 0);
});

test("Toolbox reports failed and incomplete tool runs as upstream failures", async (t) => {
  stubToolbox(t, () => Response.json({ status: "queued", output: { results: [], markdown: "x" } }));
  assert.equal((await search({ apiKey: KEY })).status, 502);
  assert.equal((await fetchPage({ apiKey: KEY })).status, 502);
});

test("Toolbox refuses redirects in both handlers before sending a second request", async (t) => {
  const observed: Array<{ path?: string; auth?: string }> = [];
  const server = createServer((req, res) => {
    observed.push({ path: req.url, auth: req.headers.authorization });
    res.writeHead(307, { Location: "/redirected" }).end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(
    () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      })
  );

  const address = server.address();
  assert.ok(address && typeof address === "object");
  const nativeFetch = globalThis.fetch;
  t.mock.method(globalThis, "fetch", (url: string, init: RequestInit) => {
    assert.equal(url, TOOLBOX_URL);
    return nativeFetch(`http://127.0.0.1:${address.port}/tools`, init);
  });

  assert.equal((await search({ apiKey: KEY })).status, 502);
  assert.equal((await fetchPage({ apiKey: KEY })).status, 502);
  assert.deepEqual(observed, [
    { path: "/tools", auth: `Bearer ${KEY}` },
    { path: "/tools", auth: `Bearer ${KEY}` },
  ]);
});
