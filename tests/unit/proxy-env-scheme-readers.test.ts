/**
 * HTTPS_PROXY written as host:port means an http proxy for every reader of the variable, not only
 * for the fetch path.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { TlsClient } from "../../open-sse/utils/tlsClient.ts";
import { getProxyCandidates } from "../../open-sse/utils/proxyFallback.ts";

const PROXY_KEYS = ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY"].flatMap((key) => [
  key,
  key.toLowerCase(),
]);
const saved = new Map(PROXY_KEYS.map((key) => [key, process.env[key]]));

test.beforeEach(() => {
  for (const key of PROXY_KEYS) delete process.env[key];
});

test.after(() => {
  for (const [key, value] of saved) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

/** The proxy that the browser-profile transport opens its session with. */
async function transportProxy(envValue: string, explicit?: string): Promise<unknown> {
  process.env.HTTPS_PROXY = envValue;
  let proxy: unknown;
  const client = new TlsClient(async (options) => {
    proxy = options.proxy;
    throw new Error("stop before the request");
  });
  await assert.rejects(client.fetch("https://api.example.com/v1", { proxy: explicit }));
  return proxy;
}

const CASES = [
  ["127.0.0.1:7890", "http://127.0.0.1:7890"],
  ["localhost:7890", "http://localhost:7890"],
] as const;

const KEPT = ["http://127.0.0.1:7890", "https://proxy.example.com:443", "socks5://127.0.0.1:1080"];

test("the browser-profile transport reads host:port as an http proxy", async () => {
  for (const [value, expected] of CASES) assert.equal(await transportProxy(value), expected);
  for (const value of KEPT) assert.equal(await transportProxy(value), value);
  assert.equal(await transportProxy("127.0.0.1:7890", "http://other:1"), "http://other:1");
});

test("the proxy fallback keeps an environment proxy written as host:port", async () => {
  for (const [value, expected] of CASES) {
    process.env.HTTPS_PROXY = value;
    assert.deepEqual(await getProxyCandidates("https://api.example.com/v1"), [expected]);
  }
  process.env.HTTPS_PROXY = "http://127.0.0.1:7890";
  assert.deepEqual(await getProxyCandidates("https://api.example.com/v1"), [
    "http://127.0.0.1:7890",
  ]);
});
