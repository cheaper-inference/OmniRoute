import test from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import {
  clearDispatcherCache,
  getResponseTimeoutDispatcher,
  getResponseTimeoutProxyDispatcher,
  proxyConfigToUrl,
} from "../../open-sse/utils/proxyDispatcher.ts";
import {
  PROXY_FETCH_RESPONSE_TIMEOUT_MS,
  relayTransport,
  type FetchWithDispatcherOptions,
} from "../../open-sse/utils/proxyFetchTransportSupport.ts";
import { useDirectMockHosts } from "../helpers/directMockHosts.ts";

test.after(() => clearDispatcherCache());

function withEnv(t: { after(fn: () => void): void }, overrides: Record<string, string>) {
  const previous = new Map<string, string | undefined>();
  for (const [key, value] of Object.entries(overrides)) {
    previous.set(key, process.env[key]);
    process.env[key] = value;
  }
  t.after(() => {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
}

test("direct requests honor a per-request response timeout override over the fast default", async (t) => {
  useDirectMockHosts(t, "example.test");
  withEnv(t, {
    OMNIROUTE_DIRECT_HEADERS_TIMEOUT_MS: "25",
    OMNIROUTE_DIRECT_RESPONSE_RETRY_TIMEOUT_MS: "25",
  });
  const seenDispatchers: unknown[] = [];
  const slowUndici = async (_input: RequestInfo | URL, init: RequestInit = {}) => {
    seenDispatchers.push((init as { dispatcher?: unknown }).dispatcher);
    await new Promise((resolve) => setTimeout(resolve, 70));
    return new Response("slow-ok");
  };
  const response = await proxyFetch(
    "https://example.test/v1/videos/generations",
    {
      method: "POST",
      body: "{}",
      [PROXY_FETCH_RESPONSE_TIMEOUT_MS]: 500,
    } as FetchWithDispatcherOptions,
    { undiciFetch: slowUndici }
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "slow-ok");
  assert.deepEqual(seenDispatchers, [getResponseTimeoutDispatcher(500, "example.test")]);

  const hangingUndici = (_input: RequestInfo | URL, init: RequestInit = {}) =>
    new Promise<Response>((_resolve, reject) => {
      const signal = init.signal;
      const abort = () => reject(signal?.reason ?? new Error("aborted"));
      if (signal?.aborted) abort();
      else signal?.addEventListener("abort", abort, { once: true });
    });
  await assert.rejects(
    proxyFetch(
      "https://example.test/v1/videos/generations",
      { method: "POST", body: "{}" },
      { undiciFetch: hangingUndici }
    ),
    (error: unknown) => {
      assert.equal((error as { code?: string }).code, "DIRECT_RESPONSE_START_TIMEOUT");
      return true;
    }
  );
});

test("proxied requests honor a per-request response timeout override", async () => {
  const proxyListener = net.createServer((socket) => socket.destroy());
  await new Promise<void>((resolve) => proxyListener.listen(0, "127.0.0.1", resolve));
  const port = (proxyListener.address() as net.AddressInfo).port;
  const proxyConfig = { type: "http", host: "127.0.0.1", port };
  const proxyUrl = proxyConfigToUrl(proxyConfig);
  assert.ok(proxyUrl);
  try {
    let seenDispatcher: unknown;
    const response = await runWithProxyContext(proxyConfig, () =>
      proxyFetch(
        "https://slow-proxy-target.invalid/v1/videos/generations",
        {
          method: "POST",
          body: "{}",
          [PROXY_FETCH_RESPONSE_TIMEOUT_MS]: 500,
        } as FetchWithDispatcherOptions,
        {
          undiciFetch: async (_input: RequestInfo | URL, init: RequestInit = {}) => {
            seenDispatcher = (init as { dispatcher?: unknown }).dispatcher;
            return new Response("proxy-slow-ok");
          },
        }
      )
    );
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "proxy-slow-ok");
    assert.equal(seenDispatcher, getResponseTimeoutProxyDispatcher(proxyUrl, 500));
  } finally {
    clearDispatcherCache();
    await new Promise<void>((resolve) => proxyListener.close(() => resolve()));
  }
});

test("relayTransport honors an explicit per-request timeout override above its short defaults", () => {
  const sse = new Headers({ accept: "text/event-stream" });
  for (const type of ["deno", "cloudflare"]) {
    assert.equal(relayTransport(type, "POST", sse, undefined, 860_000).timeoutMs, 860_000);
  }
  assert.equal(
    relayTransport("vercel", "POST", new Headers(), undefined, 860_000).timeoutMs,
    800_000
  );
  // Existing operator-override behavior is unchanged when no request override is supplied.
  assert.equal(relayTransport("deno", "POST", sse, 99_000).timeoutMs, 29_000);
});

test("relayed requests honor a per-request response timeout override past the 29s default", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let observedSignal: AbortSignal | undefined;
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  try {
    const pending = runWithProxyContext(
      { type: "deno", host: "relay.example.test", relayAuth: "synthetic-test-only-relay-auth" },
      () =>
        proxyFetch(
          "https://slow-relay-target.invalid/v1/videos/generations",
          {
            method: "POST",
            body: "{}",
            [PROXY_FETCH_RESPONSE_TIMEOUT_MS]: 60_000,
          } as FetchWithDispatcherOptions,
          {
            undiciFetch: async (_input: RequestInfo | URL, init: RequestInit = {}) => {
              observedSignal = init.signal ?? undefined;
              await gate;
              return new Response("relay-ok");
            },
          }
        )
    );
    for (let i = 0; i < 20 && !observedSignal; i++) await Promise.resolve();
    assert.ok(observedSignal, "relay fetch should have been dispatched");
    t.mock.timers.tick(30_000);
    assert.equal(
      observedSignal.aborted,
      false,
      "a 60s per-request override must not be cut at the 29s relay default"
    );
    release();
    const response = await pending;
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "relay-ok");
  } finally {
    release();
    t.mock.timers.reset();
  }
});
