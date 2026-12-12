import assert from "node:assert/strict";
import test from "node:test";

import { PROVIDERS } from "../../open-sse/config/constants.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import {
  runWithCapture,
  type ProviderRequestPrepared,
} from "../../open-sse/utils/providerRequestLogging.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";

const endpoint = "https://relay.example/custom/v1/messages";
const model = "claude-sonnet-4-6";
const executor = new DefaultExecutor("anthropic");
const credentials = (baseUrl: unknown) => ({ providerSpecificData: { baseUrl } });
const query = "?routing_hint=fixture-query-secret";
const request = {
  model,
  body: { model, max_tokens: 1, messages: [{ role: "user", content: "test" }] },
  stream: false,
  credentials: { apiKey: "fixture-key", ...credentials(endpoint + query) },
};

for (const [query, expected] of [
  ["", "?beta=true"],
  ["?mode=one%20two&mode=three~", "?mode=one%20two&mode=three~&beta=true"],
  ["?mode=one&beta=false", "?mode=one&beta=false"],
  ["?b%65ta=&mode=one", "?b%65ta=&mode=one"],
  ["?mode=one#client-only", "?mode=one&beta=true"],
]) {
  test(`built-in Anthropic uses the configured endpoint with ${query || "no query"}`, () => {
    assert.equal(
      executor.buildUrl(model, true, 0, credentials(endpoint + query)),
      endpoint + expected
    );
  });
}

test("the configured Messages endpoint also supplies the count_tokens path and query", () => {
  const query = "?mode=one?two&beta=false";
  assert.equal(
    executor.buildCountTokensUrl(model, credentials(endpoint + query)),
    `${endpoint}/count_tokens${query}`
  );
});

test("built-in Anthropic rejects invalid configured endpoints rather than using its default", () => {
  for (const baseUrl of [
    "",
    "   ",
    "/v1/messages",
    "https:relay.example/v1/messages",
    "ftp://relay.example/v1/messages",
    "https://user@relay.example/v1/messages",
    7,
    null,
  ]) {
    assert.throws(() => executor.buildUrl(model, false, 0, credentials(baseUrl)), {
      message: "Invalid configured Anthropic Messages endpoint",
    });
  }
});

test("the Anthropic default and Claude OAuth and compatible-node URL semantics are unchanged", () => {
  assert.equal(executor.buildUrl(model, true), `${PROVIDERS.anthropic.baseUrl}?beta=true`);
  assert.equal(
    new DefaultExecutor("claude").buildUrl(model, true, 0, credentials(endpoint)),
    `${PROVIDERS.claude.baseUrl}?beta=true`
  );
  assert.equal(
    new DefaultExecutor("anthropic-compatible-test").buildUrl(
      model,
      true,
      0,
      credentials("https://relay.example/custom/v1/")
    ),
    endpoint
  );
});

test("dispatch and same-origin redirects keep the wire query out of capture and diagnostics", async (t) => {
  const calls: { url: string; headers: Headers }[] = [];
  const captures: ProviderRequestPrepared[] = [];
  const warnings: string[] = [];
  const redirected = new URL("/messages", endpoint).href;
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), headers: new Headers(init?.headers) });
    return calls.length === 1
      ? new Response(null, { status: 307, headers: { location: redirected + query } })
      : new Response("{}", { status: 401 });
  });

  const { response, url } = await runWithCapture(
    {
      capture: (prepared) => void captures.push(prepared),
      body: (fallback) => fallback,
    },
    () =>
      executor.execute({
        ...request,
        credentials: { ...request.credentials, connectionId: "fixture" },
        log: { warn: (_tag, message) => warnings.push(message) },
      })
  );

  assert.equal(response.status, 401);
  assert.deepEqual(
    calls.map(({ url }) => url),
    [`${endpoint}${query}&beta=true`, redirected + query]
  );
  assert.equal(calls[0].headers.get("x-api-key"), "fixture-key");
  assert.equal(calls[1].headers.get("authorization"), "Bearer fixture-key");
  assert.deepEqual(
    captures.map((prepared) => prepared.url),
    [endpoint, redirected]
  );
  assert.equal(url, endpoint);
  assert.deepEqual(warnings, [`401 on ${endpoint} - API key may be invalid`]);
});

for (const status of [307, 308]) {
  test(`a configured Anthropic endpoint cannot replay a Messages body across origins on ${status}`, async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", async (url: string) =>
      url === `${endpoint}${query}&beta=true`
        ? new Response(null, { status, headers: { location: "https://redirect.example/messages" } })
        : new Response("{}", { status: 200 })
    );

    await assert.rejects(executor.execute(request), /Cross-origin redirect blocked/);
    assert.equal(fetchMock.mock.callCount(), 1);
  });
}

test("a same-origin hop does not disclose its query in a URL-bearing transport error", async (t) => {
  const redirected = new URL("/messages", endpoint).href;
  t.mock.method(globalThis, "fetch", async (url: string) => {
    if (url === redirected + query) throw new TypeError(`Fetch failed for ${url}`);
    return new Response(null, { status: 307, headers: { location: redirected + query } });
  });

  await assert.rejects(executor.execute(request), {
    name: "TypeError",
    message: `Fetch failed for ${redirected}`,
  });
});

test("the fetch-start timeout error omits the configured query without changing the fetch URL", async (t) => {
  t.mock.method(executor, "getTimeoutMs", () => 5);
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", (url: string, init: RequestInit) => {
    urls.push(url);
    return new Promise((_resolve, reject) => {
      init.signal!.addEventListener("abort", () => reject(init.signal!.reason), { once: true });
    });
  });

  await assert.rejects(executor.execute(request), {
    name: "TimeoutError",
    message: `Fetch timeout after 5ms on ${endpoint}`,
  });
  assert.deepEqual(urls, [`${endpoint}${query}&beta=true`]);
});

test("configured key validation sends Bearer for the Messages POST, without changing discovery auth", async (t) => {
  const calls: { url: string; method?: string; headers: Headers }[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    calls.push({ url, method: init?.method, headers });
    const accepted =
      init?.method !== "POST" || headers.get("authorization") === "Bearer fixture-key";
    return new Response("{}", { status: accepted ? 200 : 401 });
  });

  const result = await validateProviderApiKey({ provider: "anthropic", ...request.credentials });
  assert.equal(result.valid, true);
  const [discovery, messages] = calls;
  assert.equal(discovery.method, "GET");
  assert.equal(discovery.headers.get("authorization"), null);
  assert.equal(discovery.headers.get("x-api-key"), "fixture-key");
  assert.equal(messages.method, "POST");
  assert.equal(messages.url, `${endpoint}${query}&beta=true`);
  assert.equal(messages.headers.get("x-api-key"), "fixture-key");
  assert.equal(calls.length, 2);
});

test("a blocked validation redirect does not disclose its configured query", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: string, init?: RequestInit) =>
    init?.method === "POST"
      ? new Response(null, {
          status: 307,
          headers: { location: "https://redirect.example/messages" },
        })
      : new Response("{}", { status: 200 })
  );

  const result = await validateProviderApiKey({ provider: "anthropic", ...request.credentials });
  assert.equal(result.valid, false);
  assert.match(result.error ?? "", /Redirect blocked/);
  assert.doesNotMatch(result.error ?? "", /routing_hint|fixture-query-secret/);
  assert.equal(fetchMock.mock.callCount(), 2);
});

test("Anthropic key validation probes the same configured endpoint and beta policy", async (t) => {
  const urls: string[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    if (init?.method === "POST") urls.push(String(url));
    return new Response("{}", { status: 200 });
  });

  const config = {
    provider: "anthropic",
    apiKey: "fixture-key",
  };
  const valid = await validateProviderApiKey({
    ...config,
    ...credentials(`${endpoint}?mode=one&beta=false`),
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(urls, [`${endpoint}?mode=one&beta=false`]);

  const tokenLikeKey = await validateProviderApiKey({
    ...config,
    apiKey: "sk-ant-oat-fixture",
    ...credentials(endpoint),
  });
  assert.equal(tokenLikeKey.valid, true);
  assert.deepEqual(urls, [`${endpoint}?mode=one&beta=false`, `${endpoint}?beta=true`]);

  fetchMock.mock.resetCalls();
  const invalid = await validateProviderApiKey({ ...config, ...credentials("") });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.error, "Invalid configured Anthropic Messages endpoint");
  assert.equal(fetchMock.mock.callCount(), 0);
});
