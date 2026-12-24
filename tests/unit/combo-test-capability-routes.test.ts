import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23977: a combo may serve only capability routes (search, web-fetch) and hold no chat
// models. The test route must probe those targets through their native endpoints instead
// of answering "Combo has no models", and the 400s must say what is actually wrong.

type ComboTestResult = {
  model?: string;
  provider?: string;
  status?: string;
  statusCode?: number;
  responseText?: string;
  error?: string;
};
type ComboTestBody = {
  comboName?: string;
  testMode?: string;
  model?: string;
  resolvedBy?: string | null;
  results: ComboTestResult[];
};

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-capability-probe-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-capability-probe-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const createRoute = await import("../../src/app/api/combos/route.ts");
const runtimePorts = await import("../../src/lib/runtime/ports.ts");
const route = await import("../../src/app/api/combos/test/route.ts");

const originalFetch = globalThis.fetch;

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function createComboViaApi(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const response = await createRoute.POST(
    new Request("http://localhost/api/combos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  const payload = (await response.json()) as Record<string, unknown> & {
    error?: unknown;
    id?: string;
  };
  assert.equal(response.status, 201, `create failed: ${JSON.stringify(payload)}`);
  return payload;
}

async function createRoutesOnlyCombo(routes: Record<string, unknown>): Promise<string> {
  const created = await createComboViaApi({ name: "routes-only", routes });
  return String(created.id);
}

function makeRequest(comboName = "routes-only") {
  return new Request("http://localhost/api/combos/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ comboName }),
  });
}

function expectedInternalUrl(pathname: string): string {
  return `http://127.0.0.1:${runtimePorts.getRuntimePorts().apiPort}${pathname}`;
}

/** Search answers with results, web-fetch answers with content — one handler for both. */
function mockCapabilityFetch(calls: Array<{ url: string; init: RequestInit }>) {
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).endsWith("/v1/search")) {
      return Response.json({ provider: "tavily-search", results: [{ title: "only hit" }] });
    }
    return Response.json({ provider: "firecrawl", content: "fetched page body" });
  }) as typeof fetch;
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await resetStorage();
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a routes-only combo probes search and web-fetch targets through their native endpoints", async () => {
  await createRoutesOnlyCombo({
    search: { models: [{ providerId: "tavily-search", model: "web" }], strategy: "priority" },
    "web-fetch": { models: [{ providerId: "firecrawl", model: "fetch" }], strategy: "priority" },
  });

  const calls: Array<{ url: string; init: RequestInit }> = [];
  mockCapabilityFetch(calls);

  const response = await route.POST(makeRequest());
  const body = (await response.json()) as ComboTestBody;

  assert.equal(response.status, 200);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, expectedInternalUrl("/v1/search"));
  const searchBody = JSON.parse(String(calls[0].init.body));
  assert.equal(searchBody.provider, "tavily-search");
  assert.equal(searchBody.max_results, 1);
  assert.match(searchBody.query, /^OmniRoute combo test /);
  assert.equal(calls[1].url, expectedInternalUrl("/v1/web/fetch"));
  const fetchBody = JSON.parse(String(calls[1].init.body));
  assert.equal(fetchBody.provider, "firecrawl");
  assert.equal(fetchBody.format, "markdown");
  assert.match(fetchBody.url, /^https:\/\/example\.com\/\?omniroute-probe=[0-9a-f]+$/);
  for (const call of calls) {
    const headers = call.init.headers as Record<string, string>;
    assert.equal(headers["X-Internal-Test"], "combo-health-check");
    assert.equal(headers["X-OmniRoute-No-Cache"], "true");
    assert.equal(headers["X-OmniRoute-Compression"], "off");
    assert.match(headers["X-Request-Id"], /^combo-test-/);
    assert.equal("X-OmniRoute-Connection" in headers, false);
  }
  assert.equal(body.results[0].provider, "tavily-search");
  assert.equal(body.results[0].status, "ok");
  assert.equal(body.results[0].responseText, "1 result");
  assert.equal(body.results[1].provider, "firecrawl");
  assert.equal(body.results[1].status, "ok");
  assert.equal(body.results[1].responseText, "17 chars");
  // resolvedBy names the step that answered first (its model string), like the chat probe.
  assert.equal(body.resolvedBy, "tavily-search/web");
});

test("the capability probe bodies are unique per test so a cache cannot answer twice", async () => {
  await createRoutesOnlyCombo({
    search: { models: [{ providerId: "tavily-search", model: "web" }], strategy: "priority" },
  });

  const queries: string[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const body = JSON.parse(String(init.body));
    queries.push(body.query);
    return Response.json({ provider: "tavily-search", results: [] });
  }) as typeof fetch;

  await route.POST(makeRequest());
  await route.POST(makeRequest());

  assert.equal(queries.length, 2);
  assert.notEqual(queries[0], queries[1]);
});

test("a probe answered under another provider is reported as a mismatch", async () => {
  await createRoutesOnlyCombo({
    search: { models: [{ providerId: "tavily-search", model: "web" }], strategy: "priority" },
  });

  globalThis.fetch = (async () =>
    Response.json({
      provider: "brave-search",
      results: [{ title: "wrong provider" }],
    })) as typeof fetch;

  const mismatchResponse = await route.POST(makeRequest());
  const mismatchBody = (await mismatchResponse.json()) as ComboTestBody;
  assert.equal(mismatchBody.results[0].status, "error");
  assert.match(mismatchBody.results[0].error ?? "", /answered by brave-search, not tavily-search/);
});

test("an HTTP 200 body without a usable answer is a failure, not a green probe", async () => {
  await createRoutesOnlyCombo({
    search: { models: [{ providerId: "tavily-search", model: "web" }], strategy: "priority" },
    "web-fetch": { models: [{ providerId: "firecrawl", model: "fetch" }], strategy: "priority" },
  });

  globalThis.fetch = (async (url: unknown) => {
    if (String(url).endsWith("/v1/search")) {
      return Response.json({ provider: "tavily-search" });
    }
    return Response.json({ provider: "firecrawl", content: "   " });
  }) as typeof fetch;

  const response = await route.POST(makeRequest());
  const body = (await response.json()) as ComboTestBody;

  assert.equal(response.status, 200);
  assert.equal(body.results[0].status, "error");
  assert.match(body.results[0].error ?? "", /no search answer/);
  assert.equal(body.results[1].status, "error");
  assert.match(body.results[1].error ?? "", /no web-fetch answer/);
});

test("a route target kept out by its schedule answers 503 inactive, not no models", async (t) => {
  await createRoutesOnlyCombo({
    search: {
      models: [
        {
          providerId: "tavily-search",
          model: "web",
          schedule: { timezone: "UTC", windows: [{ days: ["Sun"], start: "03:00", end: "04:00" }] },
        },
      ],
    },
  });
  // A Wednesday noon: the Sunday-only window keeps the only target out.
  t.mock.method(Date, "now", () => Date.parse("2026-01-07T12:00:00Z"));

  const response = await route.POST(makeRequest());
  const body = (await response.json()) as { error?: string; code?: string };

  assert.equal(response.status, 503);
  assert.equal(body.error, "Combo has no active targets at this time");
  assert.equal(body.code, "combo_schedule_inactive");
});

test("a combo whose routes have no probe endpoint says so instead of claiming no models", async () => {
  await createRoutesOnlyCombo({
    embeddings: { models: ["openai/text-embedding-3-small"], strategy: "priority" },
  });

  const response = await route.POST(makeRequest());
  const body = (await response.json()) as { error?: string };

  assert.equal(response.status, 400);
  assert.match(body.error ?? "", /no probe endpoint yet/);
});

test("a combo with no models and no routes still answers Combo has no models", async () => {
  await combosDb.createCombo({ name: "empty-combo", models: [], strategy: "priority" });

  const response = await route.POST(makeRequest("empty-combo"));
  const body = (await response.json()) as { error?: string };

  assert.equal(response.status, 400);
  assert.equal(body.error, "Combo has no models");
});
