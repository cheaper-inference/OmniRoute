/**
 * Jina Reader (r.jina.ai) keyless tier + blocked-page reporting at the route.
 *
 * An explicit `provider: "jina-reader"` request with no connection runs on
 * Jina's anonymous tier (no Authorization header). Auto-select never picks the
 * keyless tier, and a configured Jina key that is rate-limited still surfaces
 * its own 429 instead of quietly downgrading to the keyless tier. A page the TARGET site blocked comes back as a 422, not as a
 * successful fetch of the block page. Every upstream call is a stubbed fetch.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/web-fetch-jina-keyless.test.ts
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-jina-keyless-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.JINA_AI_API_KEY;
delete process.env.JINA_API_KEY;

const { ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS, EXPLICIT_ONLY_WEB_FETCH_PROVIDERS } =
  await import("../../open-sse/handlers/webFetch.ts");
const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const webFetchRoute = await import("../../src/app/api/v1/web/fetch/route.ts");
const { executeWebFetch, WebFetchExecutionError } =
  await import("../../src/lib/skills/webFetchExecution.ts");

const PAGE_URL = "https://example.com/page";

type FetchStub = (url: string | URL | Request, init?: RequestInit) => Promise<Response>;

async function withFetch<T>(stub: FetchStub, run: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = stub as typeof fetch;
  try {
    return await run();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function jsonResponse(data: unknown): Response {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function postFetch(body: unknown): Promise<Response> {
  return webFetchRoute.POST(
    new Request("http://localhost/api/v1/web/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

const FUTURE_ISO = new Date(Date.now() + 5 * 60 * 1000).toISOString();

function seedConnection(provider: string, rateLimitedUntil: string | null = null) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: `${provider}-key`,
    isActive: true,
    testStatus: "active",
    rateLimitedUntil,
    providerSpecificData: {},
  });
}

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("jina-reader is anonymous-capable and stays in the auto-select pool", () => {
  assert.ok(ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS.has("jina-reader"));
  assert.equal(EXPLICIT_ONLY_WEB_FETCH_PROVIDERS.has("jina-reader"), false);
});

test("POST /v1/web/fetch with provider jina-reader works without a connection", async () => {
  resetStorage();
  const calls: Array<{ url: string; headers: Record<string, string> }> = [];
  const response = await withFetch(
    async (url, init) => {
      calls.push({ url: String(url), headers: (init?.headers ?? {}) as Record<string, string> });
      return jsonResponse({ data: { content: "# Keyless body" } });
    },
    () => postFetch({ url: PAGE_URL, provider: "jina-reader" })
  );
  const body = (await response.json()) as { provider?: string; content?: string };

  assert.equal(response.status, 200);
  assert.equal(body.provider, "jina-reader");
  assert.equal(body.content, "# Keyless body");
  assert.equal(calls.length, 1);
  assert.ok(calls[0].url.startsWith("https://r.jina.ai/"));
  assert.equal("Authorization" in calls[0].headers, false);
});

test("POST /v1/web/fetch auto-select does not use keyless Jina Reader", async () => {
  resetStorage();
  const calls: string[] = [];
  const response = await withFetch(
    async (url) => {
      calls.push(String(url));
      return jsonResponse({ data: { content: "body" } });
    },
    () => postFetch({ url: PAGE_URL })
  );

  assert.equal(response.status, 400, "no configured fetch provider → 400, not a keyless call");
  assert.deepEqual(calls, []);
});

test("POST /v1/web/fetch surfaces a page the target site blocked as 422", async () => {
  resetStorage();
  const response = await withFetch(
    async () =>
      jsonResponse({
        code: 200,
        data: {
          content: "You've been blocked by network security.",
          httpStatus: 403,
          warning: "Target URL returned error 403: Forbidden",
        },
      }),
    () => postFetch({ url: PAGE_URL, provider: "jina-reader" })
  );
  const body = (await response.json()) as { error?: { message?: string } };

  assert.equal(response.status, 422);
  assert.match(body.error?.message ?? "", /target page returned HTTP 403/);
});

test("POST /v1/web/fetch keeps 429 when the configured Jina key is rate-limited", async () => {
  resetStorage();
  await seedConnection("jina-reader", FUTURE_ISO);
  const calls: string[] = [];
  const response = await withFetch(
    async (url) => {
      calls.push(String(url));
      return jsonResponse({ data: { content: "keyless body" } });
    },
    () => postFetch({ url: PAGE_URL, provider: "jina-reader" })
  );

  assert.equal(response.status, 429);
  assert.ok(response.headers.get("Retry-After"), "should include a Retry-After header");
  assert.deepEqual(calls, [], "a rate-limited key never downgrades to the keyless tier");
});

test("web_fetch skill pinned to jina-reader runs keyless when no Jina key exists", async () => {
  resetStorage();
  const calls: Array<{ url: string; headers: Record<string, string> }> = [];
  const result = await withFetch(
    async (url, init) => {
      calls.push({ url: String(url), headers: (init?.headers ?? {}) as Record<string, string> });
      return jsonResponse({ data: { content: "# Keyless body" } });
    },
    () => executeWebFetch({ url: PAGE_URL, provider: "jina-reader" })
  );

  assert.equal(result.provider, "jina-reader");
  assert.equal(calls.length, 1);
  assert.equal("Authorization" in calls[0].headers, false);
});

test("web_fetch skill pinned to jina-reader with a rate-limited key falls back, not keyless", async () => {
  resetStorage();
  await seedConnection("jina-reader", FUTURE_ISO);
  await seedConnection("firecrawl");
  const calls: string[] = [];
  const result = await withFetch(
    async (url) => {
      calls.push(String(url));
      return jsonResponse({ success: true, data: { markdown: "# Firecrawl body" } });
    },
    () => executeWebFetch({ url: PAGE_URL, provider: "jina-reader" })
  );

  assert.equal(result.provider, "firecrawl");
  assert.equal(
    calls.some((url) => url.startsWith("https://r.jina.ai/")),
    false,
    "the rate-limited Jina key is not bypassed by a keyless call"
  );
});

test("web_fetch skill pinned to jina-reader with a rate-limited key and no fallback fails", async () => {
  resetStorage();
  await seedConnection("jina-reader", FUTURE_ISO);
  const calls: string[] = [];
  await withFetch(
    async (url) => {
      calls.push(String(url));
      return jsonResponse({ data: { content: "keyless body" } });
    },
    () =>
      assert.rejects(
        () => executeWebFetch({ url: PAGE_URL, provider: "jina-reader" }),
        (err: unknown) => err instanceof WebFetchExecutionError && err.statusCode === 400
      )
  );
  assert.deepEqual(calls, []);
});
