import assert from "node:assert/strict";
import { Socket } from "node:net";
import test from "node:test";
import { Agent, MockAgent, ProxyAgent, RetryAgent, interceptors, type Dispatcher } from "undici";
import "../_setup/isolateDataDir.ts";
import type { FetchWithDispatcherOptions } from "../../open-sse/utils/proxyFetchTransportSupport.ts";

const originalEnv = process.env;
process.env = { ...originalEnv };
for (const name of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY"]) {
  delete process.env[name];
  delete process.env[name.toLowerCase()];
}
Object.assign(process.env, {
  ENABLE_TLS_FINGERPRINT: "false",
  ENABLE_SOCKS5_PROXY: "true",
  PROXY_AUTO_SELECT_ENABLED: "true",
  PROXY_STRICT_POST_REPLAY_ENABLED: "false",
  OMNIROUTE_DIRECT_HEADERS_TIMEOUT_MS: "10",
  OMNIROUTE_DIRECT_IMAGE_HEADERS_TIMEOUT_MS: "10",
  OMNIROUTE_DIRECT_RESPONSE_RETRY_TIMEOUT_MS: "10",
  OMNIROUTE_CODEX_IMAGE_RESPONSE_START_TIMEOUT_MS: "10",
  OMNIROUTE_RELAY_FETCH_TIMEOUT_MS: "10",
  FETCH_HEADERS_TIMEOUT_MS: "1000",
  FETCH_BODY_TIMEOUT_MS: "1000",
});
const {
  proxyFetch,
  runCommittedWithProxyContext,
  runWithDirectFetchContext,
  runWithProxyContext,
  runWithTlsTracking,
  setTlsClientForTest,
} = await import("../../open-sse/utils/proxyFetch.ts");
const { clearDispatcherCache } = await import("../../open-sse/utils/proxyDispatcher.ts");
const { getGuardedDispatcher } = await import("../../open-sse/utils/connectGuardDispatcher.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

// Fail closed even if a regression reaches the original, unpatched native fetch.
test.beforeEach((t) => {
  assert.ok("mock" in t);
  t.mock.method(Socket.prototype, "connect", () => assert.fail("unexpected network connection"));
});
test.after(() => {
  clearDispatcherCache();
  resetDbInstance();
  process.env = originalEnv;
});

const cn = "https://api.minimax.cn";
const io = "https://api.minimax.io";
const generation = `${cn}/v1/images/generations`;
const edit = `${io}/v1/images/edits`;
const post = { method: "POST", body: "{}" };
const routes = [
  "direct",
  "forced-direct",
  "http",
  "https",
  "socks5",
  "vercel",
  "deno",
  "cloudflare",
] as const;
type Route = (typeof routes)[number];
const relay = { host: "relay.invalid", relayAuth: "fixture" };
function via(route: Route, send: () => Promise<Response>): Promise<Response> {
  if (route === "direct") return send();
  if (route === "forced-direct") {
    return runWithProxyContext({ ...relay, type: "deno" }, () => runWithDirectFetchContext(send));
  }
  if (route === "http" || route === "https" || route === "socks5") {
    return runCommittedWithProxyContext(`${route}://proxy.invalid:8080`, send);
  }
  return runWithProxyContext({ ...relay, type: route }, send);
}

for (const route of routes) {
  test(`H3 ${route}: no retry, native fallback or automatic proxy selection`, async () => {
    for (const code of ["ECONNREFUSED", "UND_ERR_SOCKET"]) {
      const attempts: string[] = [];
      await assert.rejects(
        via(route, () =>
          proxyFetch(generation, post, {
            undiciFetch: async () => {
              attempts.push("undici");
              throw Object.assign(new TypeError("fetch failed"), { code });
            },
            nativeFetch: async () => {
              attempts.push("native");
              return new Response();
            },
            findWorkingProxy: async () => {
              attempts.push("auto");
              return null;
            },
          })
        )
      );
      assert.deepEqual(attempts, ["undici"], code);
    }
  });

  test(`H3 ${route}: 610 s response-start window and caller cancellation after headers`, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const caller = new AbortController();
    let attempt: AbortSignal | undefined;
    const response = await via(route, () =>
      proxyFetch(
        new URL(generation),
        { ...post, signal: caller.signal },
        {
          undiciFetch: async (url, init) => {
            assert.equal(init?.redirect, "manual");
            const headers = new Headers(init?.headers);
            if (["vercel", "deno", "cloudflare"].includes(route)) {
              assert.equal(url, `https://${relay.host}`);
              assert.equal(headers.get("x-relay-target"), cn);
              assert.equal(
                headers.get("x-relay-path"),
                "/v1/images/generations#relay-redirect=manual"
              );
            } else {
              assert.equal(String(url), generation);
              assert.equal(headers.has("x-relay-auth"), false);
            }
            assert.ok(init?.signal);
            attempt = init.signal;
            t.mock.timers.tick(609_999);
            assert.equal(attempt.aborted, false);
            return new Response("ok");
          },
        }
      )
    );
    t.mock.timers.tick(1_000_000);
    assert.equal(attempt?.aborted, false, "the response-start timer was cleared");
    caller.abort(new Error("client disconnected"));
    assert.equal(attempt?.reason, caller.signal.reason);
    await response.body?.cancel();
  });

  test(`H3 ${route}: actual Undici dispatch receives long headers/body limits and multipart bytes`, async (t) => {
    const calls: Array<Dispatcher.DispatchOptions & { allowH2?: boolean }> = [];
    function capture(opts: Dispatcher.DispatchOptions) {
      calls.push(opts);
      throw new Error("intercepted before network");
    }
    t.mock.method(Agent.prototype, "dispatch", capture);
    const proxy = t.mock.method(ProxyAgent.prototype, "dispatch", capture);
    const body = new FormData();
    const bytes = Uint8Array.of(8, 0, 255);
    body.append("image", new Blob([bytes], { type: "image/png" }), "input.png");
    body.append("model", "H3");
    await assert.rejects(
      via(route, () => fetch(edit, { method: "POST", body, redirect: "manual" }))
    );
    assert.equal(calls.length, 1);
    assert.equal(proxy.mock.callCount(), route === "http" || route === "https" ? 1 : 0);
    const [call] = calls;
    assert.ok((call.headersTimeout ?? 0) >= 610_000);
    assert.ok((call.bodyTimeout ?? 0) >= 610_000);
    assert.equal(call.allowH2, false);
    assert.equal(call.idempotent, false);
    const headers = new Headers(call.headers as HeadersInit);
    assert.match(headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
    // Undici has serialized the multipart into its async upload iterator.
    const parts: Buffer[] = [];
    for await (const chunk of call.body as unknown as AsyncIterable<Uint8Array>) {
      parts.push(Buffer.from(chunk));
    }
    const fields = await new Response(Buffer.concat(parts), { headers }).formData();
    assert.equal(fields.get("model"), "H3");
    const image = fields.get("image");
    assert.ok(image instanceof File);
    assert.equal(image.name, "input.png");
    assert.deepEqual(new Uint8Array(await image.arrayBuffer()), bytes);
  });
}

for (const route of ["forced-direct", "http", "deno"] as const) {
  test(`H3 ${route}: expiry cancels one send and pre-abort sends nothing`, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const caller = new AbortController();
    const send = t.mock.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      assert.ok(init?.signal);
      t.mock.timers.tick(610_000);
      init.signal.throwIfAborted();
      assert.fail("missing transport deadline");
    });
    const execute = () =>
      via(route, () =>
        proxyFetch(generation, { ...post, signal: caller.signal }, { undiciFetch: send })
      );
    await assert.rejects(execute(), {
      code: route === "deno" ? "RELAY_TIMEOUT" : "DIRECT_RESPONSE_START_TIMEOUT",
    });
    assert.equal(caller.signal.aborted, false);
    caller.abort();
    await assert.rejects(execute(), { name: "AbortError" });
    assert.equal(send.mock.callCount(), 1);
  });
}

test("H3 honors HTTPS_PROXY and NO_PROXY without switching egress after a failure", async (t) => {
  process.env.HTTPS_PROXY = "http://proxy.invalid:8080";
  t.after(() => {
    delete process.env.HTTPS_PROXY;
    delete process.env.NO_PROXY;
  });
  const fail = () => {
    throw Object.assign(new Error("fetch failed"), { code: "ECONNREFUSED" });
  };
  const proxy = t.mock.method(ProxyAgent.prototype, "dispatch", fail);
  const direct = t.mock.method(Agent.prototype, "dispatch", fail);
  await assert.rejects(fetch(generation, post));
  assert.equal(proxy.mock.callCount(), 1);
  assert.equal(direct.mock.callCount(), 0);
  process.env.NO_PROXY = "api.minimax.cn";
  await assert.rejects(fetch(generation, post));
  assert.equal(proxy.mock.callCount(), 1);
  assert.equal(direct.mock.callCount(), 1);
});

test("H3 keeps the DNS guard and its own timeout in direct context despite HTTPS_PROXY", async (t) => {
  process.env.HTTPS_PROXY = "http://proxy.invalid:8080";
  t.after(() => {
    delete process.env.HTTPS_PROXY;
  });
  const guard = getGuardedDispatcher("public-only", "api.minimax.cn", true);
  const calls = t.mock.method(guard, "dispatch", () => {
    throw new Error("guarded");
  });
  const init: FetchWithDispatcherOptions = { ...post, connectGuard: "public-only" };
  await assert.rejects(runWithDirectFetchContext(() => proxyFetch(generation, init)));
  assert.equal(calls.mock.callCount(), 1);
  assert.ok((calls.mock.calls[0].arguments[0]?.headersTimeout ?? 0) >= 610_000);
});

test("only exact MiniMax image POST endpoints disable normal retries", async () => {
  async function attempts(url: string, method = "post") {
    let count = 0;
    await proxyFetch(
      url,
      { method },
      {
        undiciFetch: async () => {
          if (++count === 1) throw Object.assign(new Error("fetch failed"), { code: "ENOTFOUND" });
          return new Response();
        },
      }
    ).catch((error) => assert.match(String(error), /fetch failed/));
    return count;
  }
  for (const origin of [cn, io]) {
    for (const path of ["images/generations", "images/edits"]) {
      assert.equal(await attempts(`${origin}/v1/${path}?trace=1`), 1);
    }
  }
  for (const url of [
    "http://api.minimax.cn/v1/images/generations",
    "https://api.minimax.io:8443/v1/images/edits",
    "https://api.minimax.io.invalid/v1/images/edits",
    "https://unrelated.invalid/v1/images/generations",
    "https://user@api.minimax.cn/v1/images/generations",
    `${generation}/extra`,
    `${edit}/`,
    `${cn}/v1/images/variations`,
    `${io}/v1/chat/completions`,
  ]) {
    assert.equal(await attempts(url), 2, url);
  }
  assert.equal(await attempts(generation, "GET"), 2);
});

test("a Request carries POST, headers, upload and cancellation through a relay", async (t) => {
  const caller = new AbortController();
  const request = new Request(edit, {
    ...post,
    headers: { "x-fixture": "yes" },
    signal: caller.signal,
  });
  const send = t.mock.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init.headers).get("x-fixture"), "yes");
    assert.equal(await new Response(init.body).text(), "{}");
    assert.ok(init.signal);
    caller.abort(new Error("cancelled during upload"));
    init.signal.throwIfAborted();
    assert.fail("the request signal was lost");
  });
  await assert.rejects(
    via("deno", () => proxyFetch(request, {}, { undiciFetch: send })),
    (error) => error === caller.signal.reason
  );
  assert.equal(send.mock.callCount(), 1);
});

test("H3 does not use TLS fingerprinting even for an eligible scoped proxy", async (t) => {
  process.env.ENABLE_TLS_FINGERPRINT = "true";
  process.env.TLS_FINGERPRINT_PROVIDERS = "minimax";
  t.after(() => {
    setTlsClientForTest(null);
    process.env.ENABLE_TLS_FINGERPRINT = "false";
    delete process.env.TLS_FINGERPRINT_PROVIDERS;
  });
  const tls = t.mock.fn(async () => new Response("tls"));
  setTlsClientForTest({ available: true, fetch: tls });
  for (const route of ["direct", "http"] as const) {
    const { result } = await runWithTlsTracking({ provider: "minimax", sessionScope: "test" }, () =>
      via(route, () =>
        proxyFetch(generation, post, { undiciFetch: async () => new Response("undici") })
      )
    );
    assert.equal(await result.text(), "undici");
  }
  assert.equal(tls.mock.callCount(), 0);
});

test("H3 declines a 307 replay through a relay even when the caller requests follow", async () => {
  let sends = 0;
  const response = await via("cloudflare", () =>
    proxyFetch(
      generation,
      { ...post, redirect: "follow" },
      {
        undiciFetch: async () => {
          sends++;
          return new Response(null, { status: 307, headers: { location: generation } });
        },
      }
    )
  );
  assert.equal(response.status, 307);
  assert.equal(sends, 1);
});

test("an explicit dispatcher cannot send a second POST on Undici's internal 421 retry", async (t) => {
  const dispatcher = new MockAgent();
  dispatcher.disableNetConnect();
  t.after(() => dispatcher.close());
  const calls = t.mock.method(dispatcher, "dispatch");
  let sends = 0;
  dispatcher
    .get(cn)
    .intercept({ method: "POST", path: "/v1/images/generations" })
    .reply(() => ({ statusCode: ++sends === 1 ? 421 : 200, data: "fixture" }))
    .persist();
  const init: FetchWithDispatcherOptions = { ...post, dispatcher };
  await proxyFetch(generation, init).then(
    (res) => assert.equal(res.status, 421),
    (err) => assert.match(String(err), /fetch failed/)
  );
  assert.equal(sends, 1);
  const [options] = calls.mock.calls[0].arguments;
  assert.ok((options.headersTimeout ?? 0) >= 610_000);
  assert.ok((options.bodyTimeout ?? 0) >= 610_000);
});

test("H3 disables retry interceptors and refuses a RetryAgent with its own retry policy", async (t) => {
  const agent = new MockAgent();
  agent.disableNetConnect();
  t.after(() => agent.close());
  let sends = 0;
  agent
    .get(cn)
    .intercept({ method: "POST", path: "/v1/images/generations" })
    .reply(() => ({ statusCode: ++sends === 1 ? 503 : 200, data: "fixture" }))
    .persist();
  const retry = { methods: ["POST"], maxRetries: 1, minTimeout: 1, maxTimeout: 1 };
  const init: FetchWithDispatcherOptions = {
    ...post,
    dispatcher: agent.compose(interceptors.retry(retry)),
  };
  const response = await proxyFetch(generation, init);
  assert.equal(response.status, 503);
  await response.body?.cancel();
  init.dispatcher = new RetryAgent(agent, retry);
  await assert.rejects(proxyFetch(generation, init), /RetryAgent/);
  assert.equal(sends, 1);
});
