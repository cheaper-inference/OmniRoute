import test from "node:test";
import assert from "node:assert/strict";

// #2743 (gap c — deferred test debt): the Vercel-relay dispatch path had no direct
// coverage. `tests/unit/proxy-fetch.test.ts` exercises the HTTP/SOCKS/TLS-context
// branches but never the relay short-circuit, and `proxy-registry.test.ts` only
// asserts the DB schema for `type:vercel`. This file covers:
//   1. `buildVercelRelayHeaders` as a pure function (header shape + values).
//   2. The relay short-circuit in `proxyFetch` — that a `vercel`-type proxy context
//      rewrites the request to the relay endpoint with the relay headers and never
//      touches the TCP/proxy-dispatcher path.
//
// IMPORTANT: the relay branch fires `originalFetch(...)`, which is captured from
// `globalThis.fetch` at module-load time (proxyFetch.ts line ~54/63). To intercept it
// deterministically we install a fetch spy on `globalThis.fetch` BEFORE the first
// import of the proxyFetch module, then dynamically import it so `originalFetch`
// resolves to our spy. The module also reassigns `globalThis.fetch = patchedFetch`
// during init; we capture `proxyFetch` (the named export) which calls `patchedFetch`
// directly, so the spy stays the relay-branch sink and is not shadowed.

// --- Install the relay sink BEFORE importing the module under test. ---
type FetchCall = { input: unknown; init: RequestInit & { headers?: HeadersInit } };
const relayCalls: FetchCall[] = [];
const realGlobalFetch = globalThis.fetch;

// The spy stands in for the native (pre-patch) fetch that the relay branch calls.
// It records the call and returns a canned Response so no network I/O happens.
const relaySink = (async (input: unknown, init: RequestInit = {}) => {
  relayCalls.push({ input, init });
  return Response.json({ via: "vercel-relay" });
}) as unknown as typeof globalThis.fetch;

globalThis.fetch = relaySink;

// Dynamic import AFTER the stub so `originalFetch` (captured at module init) === relaySink.
const proxyDispatcher = await import("../../open-sse/utils/proxyDispatcher.ts");
const { buildVercelRelayHeaders } = proxyDispatcher;
const proxyFetchMod = await import("../../open-sse/utils/proxyFetch.ts");
const { proxyFetch, runWithProxyContext } = proxyFetchMod;
// Registers the redirect hop guard, as the executors do when they load.
await import("../../open-sse/executors/dispatchPin.ts");

test.after(() => {
  // Restore whatever the module installed (or the real native fetch) so we never
  // leave a global spy behind for sibling tests sharing the process.
  globalThis.fetch = realGlobalFetch;
});

test.beforeEach(() => {
  relayCalls.length = 0;
});

// --------------------------------------------------------------------------
// 1. buildVercelRelayHeaders — pure function
// --------------------------------------------------------------------------

test("buildVercelRelayHeaders splits target into origin + path/query and forwards auth", () => {
  const headers = buildVercelRelayHeaders(
    "https://api.anthropic.com/v1/messages?beta=true",
    "secret-relay-token"
  );

  assert.deepEqual(headers, {
    "x-relay-target": "https://api.anthropic.com",
    "x-relay-path": "/v1/messages?beta=true",
    "x-relay-auth": "secret-relay-token",
  });
});

test("buildVercelRelayHeaders preserves a non-default port in the target origin", () => {
  const headers = buildVercelRelayHeaders("https://upstream.example.com:8443/v1/chat", "tok");

  // URL.host includes the port (URL.hostname would drop it), so the relay edge
  // function reconstructs the exact origin including the explicit port.
  assert.equal(headers["x-relay-target"], "https://upstream.example.com:8443");
  assert.equal(headers["x-relay-path"], "/v1/chat");
  assert.equal(headers["x-relay-auth"], "tok");
});

test("buildVercelRelayHeaders yields a bare '/' path when the target has no path", () => {
  const headers = buildVercelRelayHeaders("https://api.openai.com", "tok2");

  // new URL("https://host").pathname === "/" and .search === "".
  assert.equal(headers["x-relay-target"], "https://api.openai.com");
  assert.equal(headers["x-relay-path"], "/");
  assert.equal(headers["x-relay-auth"], "tok2");
});

test("buildVercelRelayHeaders carries the relayAuth verbatim (empty string allowed at this layer)", () => {
  // The helper itself does not validate relayAuth — it copies it verbatim.
  // The missing-relayAuth GUARD lives in proxyFetch's relay branch (tested below),
  // which throws before this helper is ever called. This asserts the helper's
  // actual contract rather than a behavior it does not own.
  const headers = buildVercelRelayHeaders("https://api.example.com/x", "");
  assert.equal(headers["x-relay-auth"], "");
  assert.equal(headers["x-relay-target"], "https://api.example.com");
  assert.equal(headers["x-relay-path"], "/x");
});

test("buildVercelRelayHeaders throws on an unparsable target URL", () => {
  // It delegates to `new URL(targetUrl)`, which throws on garbage input.
  assert.throws(() => buildVercelRelayHeaders("not-a-url", "tok"), /Invalid URL/);
});

// --------------------------------------------------------------------------
// 2. proxyFetch relay short-circuit (dispatch decision + header rewrite)
// --------------------------------------------------------------------------

const VERCEL_CTX = {
  type: "vercel" as const,
  host: "omniroute-relay-abc123.vercel.app",
  relayAuth: "live-relay-secret",
};

test("proxyFetch routes a vercel-type context through the relay endpoint with relay headers", async () => {
  // #9100: the relay branch now egresses through the pooled undici Agent
  // (deps.undiciFetch) instead of `originalFetch`, so the test injects the
  // relay sink via deps to keep the dispatch hermetic.
  const response = await runWithProxyContext(VERCEL_CTX, () =>
    proxyFetch(
      "https://api.anthropic.com/v1/messages?x=1",
      {
        method: "POST",
        headers: { "x-existing": "keep-me" },
      },
      { undiciFetch: relaySink as never }
    )
  );

  // The canned relay response proves the relay sink (originalFetch) was hit and the
  // TCP/proxy-dispatcher path was skipped (a real dispatcher would have failed to
  // connect to the fake host).
  assert.deepEqual(await response.json(), { via: "vercel-relay" });

  assert.equal(relayCalls.length, 1, "exactly one relay dispatch");
  const call = relayCalls[0];

  // The request is rewritten to the relay edge endpoint, NOT the upstream target.
  assert.equal(call.input, "https://omniroute-relay-abc123.vercel.app");

  const sentHeaders = new Headers(call.init.headers);
  // Relay headers carry the real upstream routing.
  assert.equal(sentHeaders.get("x-relay-target"), "https://api.anthropic.com");
  assert.equal(sentHeaders.get("x-relay-path"), "/v1/messages?x=1#relay-redirect=manual");
  assert.equal(sentHeaders.get("x-relay-auth"), "live-relay-secret");
  // Pre-existing caller headers are preserved (merged, not dropped).
  assert.equal(sentHeaders.get("x-existing"), "keep-me");
  // The original request method survives the rewrite.
  assert.equal(call.init.method, "POST");
  // duplex:"half" is set so a streamed request body is allowed by undici/native fetch.
  assert.equal((call.init as { duplex?: string }).duplex, "half");
});

test("proxyFetch throws (without dispatching) when a vercel context is missing relayAuth", async () => {
  await assert.rejects(
    runWithProxyContext({ type: "vercel", host: "relay.vercel.app" }, () =>
      proxyFetch("https://api.anthropic.com/v1/messages", { method: "POST" })
    ),
    /Vercel relay configuration error: missing relayAuth/
  );

  // Fail-closed: no request was sent to the relay endpoint.
  assert.equal(relayCalls.length, 0, "no relay dispatch when relayAuth is missing");
});

test("the missing-relayAuth error message does not leak internal [ProxyFetch] diagnostics", async () => {
  // Guards the comment at proxyFetch.ts: the throw can bubble into response bodies,
  // so it must stay free of internal labels and stack-trace markers.
  await runWithProxyContext({ type: "vercel", host: "relay.vercel.app" }, async () => {
    try {
      await proxyFetch("https://api.anthropic.com/v1/messages", { method: "POST" });
      assert.fail("expected the relay branch to throw on missing relayAuth");
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      assert.ok(!message.includes("[ProxyFetch]"), "no internal [ProxyFetch] label");
      assert.ok(!message.includes("at /"), "no stack-trace path leaked");
    }
  });
});

test("a non-vercel proxy context never takes the relay branch", async () => {
  // Sanity guard on the dispatch decision: a plain http proxy context must NOT be
  // routed through the relay sink. runWithProxyContext fast-fails the unreachable
  // bogus proxy (PROXY_UNREACHABLE) before fn() runs — that throw is expected and
  // swallowed here; the point is that the relay sink stays untouched either way.
  await runWithProxyContext({ type: "http", host: "127.0.0.1", port: "9" }, async () => {
    await proxyFetch("https://api.anthropic.com/v1/messages", { method: "POST" });
  }).catch(() => undefined);

  assert.equal(relayCalls.length, 0, "http proxy context must not hit the vercel relay sink");
});

// --------------------------------------------------------------------------
// 3. Redirects: the relay hands a 3xx back; undici must never follow it itself,
//    and every hop gets the same checks as the direct dispatch loop.
// --------------------------------------------------------------------------

function redirectingSink(status: number, location: string) {
  const calls: FetchCall[] = [];
  const sink = (async (input: unknown, init: RequestInit = {}) => {
    calls.push({ input, init });
    if (calls.length === 1) return new Response(null, { status, headers: { location } });
    return Response.json({ via: "relay-after-redirect" });
  }) as unknown as typeof globalThis.fetch;
  return { calls, sink };
}

function relayPost(sink: typeof globalThis.fetch, init: RequestInit = {}) {
  return runWithProxyContext(VERCEL_CTX, () =>
    proxyFetch(
      "https://api.anthropic.com/v1/messages",
      { method: "POST", body: "{}", headers: { authorization: "Bearer k" }, ...init },
      { undiciFetch: sink as never }
    )
  );
}

test("relay redirects are followed through the relay, never directly to the Location", async () => {
  const { calls, sink } = redirectingSink(302, "https://other.example/v2?y=1");
  const response = await relayPost(sink);

  assert.deepEqual(await response.json(), { via: "relay-after-redirect" });
  assert.equal(calls.length, 2);
  for (const call of calls) {
    assert.equal(call.input, "https://omniroute-relay-abc123.vercel.app");
    assert.equal(call.init.redirect, "manual", "undici must not follow the relay's 3xx");
  }
  const hop = new Headers(calls[1].init.headers);
  assert.equal(hop.get("x-relay-target"), "https://other.example");
  assert.equal(hop.get("x-relay-path"), "/v2?y=1#relay-redirect=manual");
  assert.equal(hop.get("authorization"), null, "credentials dropped across origins");
  assert.equal(calls[1].init.method, "GET", "302 on POST becomes GET");
});

test("a same-origin relay redirect keeps an email address in the query", async () => {
  const { calls, sink } = redirectingSink(302, "/v2?email=user@example.com");
  await relayPost(sink);
  assert.equal(calls.length, 2);
  const hop = new Headers(calls[1].init.headers);
  assert.equal(hop.get("x-relay-target"), "https://api.anthropic.com");
  assert.equal(hop.get("x-relay-path"), "/v2?email=user@example.com#relay-redirect=manual");
});

test("every relay hop announces that OmniRoute follows redirects itself", async () => {
  const { calls, sink } = redirectingSink(302, "/v2");
  await relayPost(sink, { headers: { "x-relay-path": "/other" } });
  assert.deepEqual(
    calls.map((call) => new Headers(call.init.headers).get("x-relay-path")),
    ["/v1/messages#relay-redirect=manual", "/v2#relay-redirect=manual"],
    "a header of the caller must not switch it off"
  );
});

test("a same-origin relay 307 keeps the method and the body", async () => {
  const { calls, sink } = redirectingSink(307, "/v2");
  await relayPost(sink);
  assert.equal(calls.length, 2);
  assert.equal(new Headers(calls[1].init.headers).get("x-relay-path"), "/v2#relay-redirect=manual");
  assert.equal(calls[1].init.method, "POST");
  assert.equal(calls[1].init.body, "{}");
});

test("a relay hop to cloud metadata is refused by the dispatch URL guard", async () => {
  const { calls, sink } = redirectingSink(302, "http://169.254.169.254/latest/meta-data/");
  await assert.rejects(relayPost(sink, { body: undefined, method: "GET" }), {
    name: "OutboundUrlGuardError",
  });
  assert.equal(calls.length, 1, "the metadata hop must never be sent");
});

test("a relay hop from https to http is refused", async () => {
  const { calls, sink } = redirectingSink(302, "http://api.anthropic.com/v1/messages");
  await assert.rejects(relayPost(sink, { body: undefined, method: "GET" }), /https to http/);
  assert.equal(calls.length, 1);
});

for (const status of [307, 308]) {
  test(`a cross-origin relay ${status} does not re-send the body`, async () => {
    const { calls, sink } = redirectingSink(status, "https://other.example/v1/messages");
    await assert.rejects(relayPost(sink), /re-send the body/);
    assert.equal(calls.length, 1);
  });
}

test("a relay redirect fails a redirect: error caller without a second dispatch", async () => {
  const { calls, sink } = redirectingSink(307, "https://api.anthropic.com/v2");
  await assert.rejects(relayPost(sink, { redirect: "error" }), /redirect refused via relay/);
  assert.equal(calls.length, 1);
});

test("a redirect: manual caller gets the relay's 3xx as is", async () => {
  const { calls, sink } = redirectingSink(307, "https://other.example/v2");
  const response = await relayPost(sink, { redirect: "manual" });
  assert.equal(response.status, 307);
  assert.equal(calls.length, 1);
});
