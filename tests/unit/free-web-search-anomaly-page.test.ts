import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ddg-anomaly-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { freeWebSearch, parseDuckDuckGoLite } =
  await import("../../open-sse/services/freeWebSearch.ts");

const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  setSafeOutboundPinnedFetchTestOverride(undefined);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// The anti-bot interstitial DuckDuckGo lite serves instead of results, with HTTP 200.
const ANOMALY_PAGE = `<html><body><div class="anomaly-modal__modal"><p>Unfortunately, bots use DuckDuckGo too.</p><p>Please complete the following challenge</p></div></body></html>`;
const RESULT_PAGE = `<table><tr><td><a rel="nofollow" href="https://example.com/a" class='result-link'>Title A</a></td></tr><tr><td class='result-snippet'>Snippet A</td></tr></table>`;

let calls: string[] = [];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

const isDuckDuckGo = (url: string) => hostOf(url) === "lite.duckduckgo.com";
const isBraveSearch = (url: string) => hostOf(url) === "api.search.brave.com";

function stubFetch(duckDuckGoBody: string) {
  calls = [];
  setSafeOutboundPinnedFetchTestOverride(
    () => (input: unknown, init?: unknown) => globalThis.fetch(input as string, init as never)
  );
  globalThis.fetch = (async (input: unknown) => {
    const url = String(input);
    calls.push(url);
    if (isDuckDuckGo(url)) {
      return new Response(duckDuckGoBody, {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    }
    if (isBraveSearch(url)) {
      return Response.json({
        web: { results: [{ title: "T", url: "https://example.com/", description: "d" }] },
      });
    }
    return new Response("unexpected " + url, { status: 500 });
  }) as typeof fetch;
}

test("freeWebSearch throws on the anti-bot page instead of returning no results", async () => {
  stubFetch(ANOMALY_PAGE);
  await assert.rejects(() => freeWebSearch("hello world"), /anti-bot|challenge|blocked/i);
});

test("handleSearch fails over to the alternate provider when DuckDuckGo serves the anti-bot page", async () => {
  stubFetch(ANOMALY_PAGE);
  const result = (await handleSearch({
    query: "hello world",
    provider: "duckduckgo-free",
    maxResults: 5,
    searchType: "web",
    credentials: {},
    alternateProvider: "brave-search",
    alternateCredentials: { apiKey: "test-key", connectionId: "c1" },
  } as never)) as { success: boolean; data?: { provider: string; results: unknown[] } };
  assert.ok(calls.some(isDuckDuckGo), "DuckDuckGo was contacted");
  assert.ok(calls.some(isBraveSearch), "the alternate was tried");
  assert.equal(result.success, true);
  assert.equal(result.data?.provider, "brave-search");
  assert.equal(result.data?.results.length, 1);
});

test("a normal results page still returns its results", async () => {
  stubFetch(RESULT_PAGE);
  const results = await freeWebSearch("hello world");
  assert.equal(results.length, 1);
  assert.equal(results[0].url, "https://example.com/a");
});

test("a page with no results and no anti-bot marker is still an empty result", async () => {
  stubFetch("<html><body>No results.</body></html>");
  assert.deepEqual(await freeWebSearch("hello world"), []);
  assert.deepEqual(parseDuckDuckGoLite("<html></html>"), []);
});
