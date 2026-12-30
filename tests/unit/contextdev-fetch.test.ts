import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { contextdevFetch } from "../../open-sse/executors/contextdev-fetch.ts";
import { remainingWaitMs } from "../../open-sse/handlers/search/keylessBackoff.ts";
import { handleWebFetch } from "../../open-sse/handlers/webFetch.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../../open-sse/utils/proxyFetchTransportSupport.ts";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { closeCallLogSaves } from "../../src/lib/usage/callLogs.ts";

test.after(async () => {
  await closeCallLogSaves();
  resetDbInstance();
});

const PAGE = "https://example.com/guide";
const options = { url: PAGE, format: "markdown", includeMetadata: true, credentials: {} } as const;
const key = "contextdev-test-key";
const credentials = { apiKey: key, baseUrl: "https://override.example.com" };

function output(data: string) {
  return { requested: true, success: true, data };
}

function stub(t: TestContext, payload: unknown) {
  return t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, _init: FetchWithDispatcherOptions) => Response.json(payload)
  );
}

test("Context.dev anonymous markdown uses only the requested URL and format", async (t) => {
  const fetch = stub(t, {
    markdown: output("# Intro"),
    html: { requested: false, success: null, data: null },
    metadata: { title: "Guide", description: "Getting started", extra: "ignore" },
  });
  const result = await handleWebFetch(
    {
      url: PAGE,
      provider: "contextdev-search",
      include_metadata: true,
    },
    {}
  );
  assert.deepEqual(result, {
    success: true,
    data: {
      provider: "contextdev-search",
      url: PAGE,
      content: "# Intro",
      links: [],
      metadata: { title: "Guide", description: "Getting started" },
      screenshot_url: null,
    },
  });
  const [url, init] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.context.dev/v1/web/scrape");
  assert.equal(init.method, "POST");
  assert.equal(init.redirect, "error");
  assert.equal(init[PROXY_FETCH_NO_REPLAY], true);
  assert.ok(init.signal instanceof AbortSignal);
  assert.equal(new Headers(init.headers).has("authorization"), false);
  assert.deepEqual(JSON.parse(String(init.body)), { url: PAGE, formats: { markdown: true } });
});

test("Context.dev uses the fixed endpoint with a key and selector, suppressing unwanted metadata", async (t) => {
  const fetch = stub(t, { html: output("<main>Example</main>"), metadata: { title: "Title" } });
  const result = await contextdevFetch({
    ...options,
    credentials,
    format: "html",
    waitForSelector: "main",
    includeMetadata: false,
  });
  const [url, init] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.context.dev/v1/web/scrape");
  assert.equal(new Headers(init.headers).get("authorization"), `Bearer ${key}`);
  assert.deepEqual(JSON.parse(String(init.body)), {
    url: PAGE,
    formats: { html: true },
    sharedParams: { waitFor: "main" },
  });
  assert.equal(result.data?.content, "<main>Example</main>");
  assert.equal(result.data?.metadata, null);
});

test("Context.dev links resolve against the final URL and HTML base without visiting any links", async (t) => {
  const fetch = stub(t, {
    url: "https://example.org/docs/guide",
    html: output(`<base href="./v1/"><a href="next?x=1&amp;y=2">Next</a>
      <a href="/docs/v1/next?x=1&amp;y=2">Duplicate</a><a href="//example.net/page">External</a>
      <a href="#section">Local</a><a href="javascript:void(0)">Skip</a>
      <a href="http://localhost/">Local</a><a href="https://a:b@example.org/">Credentials</a>
      <script>const fake = '<a href="/ignored">';</script>`),
  });
  const result = await contextdevFetch({ ...options, format: "links" });
  const expected = ["https://example.org/docs/v1/next?x=1&y=2", "https://example.net/page"];
  assert.deepEqual(result.data?.links, expected);
  assert.equal(result.data?.content, JSON.stringify(expected));
  assert.equal(fetch.mock.callCount(), 1);
  assert.deepEqual(JSON.parse(String(fetch.mock.calls[0].arguments[1].body)), {
    url: PAGE,
    formats: { html: true },
  });
});

test("links use the first base even for earlier anchors and filter non-public destinations", async (t) => {
  stub(t, {
    html: output(`<a href="/admin">Local</a><base href="http://127.0.0.1/">
      <base href="https://ignored.example.org/"><a href="internal">Internal</a>
      <a href="https://example.org/public">Public</a>`),
  });
  const result = await contextdevFetch({ ...options, format: "links" });
  assert.deepEqual(result.data?.links, ["https://example.org/public"]);
});

test("a late relative base also applies to links that precede it", async (t) => {
  stub(t, { html: output('<a href="guide">Guide</a><base href="/docs/">') });
  const result = await contextdevFetch({ ...options, format: "links" });
  assert.deepEqual(result.data?.links, ["https://example.com/docs/guide"]);
});

test("Context.dev screenshots return image data URLs only", async (t) => {
  const image = "data:image/png;base64,iVBORw0KGgo=";
  const fetch = stub(t, { screenshot: output(image) });
  const result = await contextdevFetch({ ...options, format: "screenshot", credentials });
  assert.equal(result.data?.screenshot_url, image);
  assert.equal(result.data?.content, "");
  assert.deepEqual(JSON.parse(String(fetch.mock.calls[0].arguments[1].body)), {
    url: PAGE,
    formats: { screenshot: true },
  });
  for (const value of ["data:image/svg+xml;base64,YQ==", "data:image/png;base64,?", PAGE]) {
    fetch.mock.mockImplementation(async () => Response.json({ screenshot: output(value) }));
    assert.equal(
      (await contextdevFetch({ ...options, format: "screenshot", credentials })).status,
      502
    );
  }
});

test("Context.dev checks public URLs, key-only options and depth before sending a request", async (t) => {
  const fetch = stub(t, {});
  for (const item of [
    { url: "http://127.0.0.1/" },
    { url: "file:///tmp/private" },
    { url: "https://a:b@example.com/" },
    { depth: 1 },
    { waitForSelector: "main" },
    { format: "screenshot" as const },
  ]) {
    assert.equal((await contextdevFetch({ ...options, ...item })).status, 400);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("Context.dev caps long text and preserves valid JSON when truncating links", async (t) => {
  const fetch = stub(t, { markdown: output("a".repeat(100_001)) });
  const result = await contextdevFetch(options);
  assert.equal(result.data?.content.length, 100_000);
  assert.equal(result.data?.metadata?.truncated, true);
  fetch.mock.mockImplementation(async () =>
    Response.json({
      html: output(`<a href="/a">A</a><a href="/${"b".repeat(100_001)}">B</a>`),
    })
  );
  const links = await contextdevFetch({ ...options, format: "links" });
  assert.equal(links.data?.metadata?.truncated, true);
  assert.deepEqual(JSON.parse(links.data?.content ?? ""), ["https://example.com/a"]);
});

test("Context.dev does not retry auth or quota failures and never echoes upstream errors", async (t) => {
  for (const status of [302, 401, 402, 429, 503]) {
    const fetch = t.mock.method(globalThis, "fetch", async () => new Response(key, { status }));
    const result = await contextdevFetch({ ...options, credentials });
    assert.equal(result.status, status === 302 ? 502 : status);
    assert.ok(result.error && !result.error.includes(key));
    assert.equal(fetch.mock.callCount(), 1);
    fetch.mock.restore();
  }
});

test("Context.dev rejects malformed, failed, empty and oversized responses", async (t) => {
  const fetch = stub(t, {});
  for (const response of [
    Response.json(null),
    Response.json({ markdown: { success: false, data: key } }),
    Response.json({ markdown: output(" ") }),
    Response.json({ html: output("wrong output") }),
    new Response(key),
    new Response("{}", { headers: { "content-length": "99999999" } }),
  ]) {
    fetch.mock.mockImplementation(async () => response);
    const result = await contextdevFetch(options);
    assert.equal(result.status, 502);
    assert.ok(result.error && !result.error.includes(key));
  }
});

test("Context.dev maps timeouts to 504 and suppresses network error details", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error(key);
  });
  t.mock.method(AbortSignal, "timeout", () => AbortSignal.abort());
  const result = await contextdevFetch(options);
  assert.equal(result.status, 504);
  assert.ok(result.error && !result.error.includes(key));
});

test("keyless page reads stop for the time the daily limit states and keyed ones go on", async (t) => {
  // A past day, so the wait this test leaves is over for any other test.
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 1, 18) });
  const limited = { error_code: "KEYLESS_LIMIT_REACHED", retry_after_seconds: 7200, detail: key };
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) =>
    new Headers(init.headers).has("authorization")
      ? Response.json({ markdown: output("# Intro") })
      : Response.json(limited, { status: 429 })
  );
  const first = await contextdevFetch(options);
  assert.equal(first.status, 429);
  assert.ok(first.error && !first.error.includes(key));
  const held = await contextdevFetch(options);
  assert.equal(held.status, 429);
  assert.match(held.error ?? "", /retry in 7200 s/);
  assert.equal(fetch.mock.callCount(), 1);
  // The quota is the same one the search spends.
  assert.equal(remainingWaitMs("contextdev-search"), 7_200_000);

  assert.equal((await contextdevFetch({ ...options, credentials })).success, true);
  assert.equal(fetch.mock.callCount(), 2);

  t.mock.timers.setTime(Date.UTC(2026, 0, 1, 20));
  await contextdevFetch(options);
  assert.equal(fetch.mock.callCount(), 3);
});

test("a temporary keyless limit waits for Retry-After and a refused key starts no wait", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 3, 18) });
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error_code: "RATE_LIMITED" }, { status: 429, headers: { "Retry-After": "30" } })
  );
  assert.equal((await contextdevFetch({ ...options, credentials })).status, 429);
  assert.equal(remainingWaitMs("contextdev-search"), 0);
  assert.equal((await contextdevFetch(options)).status, 429);
  assert.equal(remainingWaitMs("contextdev-search"), 30_000);
});
