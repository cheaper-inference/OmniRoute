// When every OpenCode account has its own proxy and all of them fail, the request fails too.
// It must not be sent once more without a proxy.
import test from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import { OpencodeExecutor } from "../../open-sse/executors/opencode.ts";
import { resolveProxyForRequest } from "../../open-sse/utils/proxyFetch.ts";
import { __resetProxyRefusalMemoryForTesting } from "../../open-sse/utils/proxyRefusalMemory.ts";

const log = { debug() {}, info() {}, warn() {}, error() {} };
const A = "a".repeat(32);
const B = "b".repeat(32);
const realFetch = globalThis.fetch;
const servers: net.Server[] = [];
let ports: number[] = [];

test.before(async () => {
  for (let i = 0; i < 2; i += 1) {
    const server = net.createServer((socket) => socket.destroy());
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    servers.push(server);
  }
  ports = servers.map((server) => (server.address() as net.AddressInfo).port);
});
test.beforeEach(() => __resetProxyRefusalMemoryForTesting());
test.afterEach(() => {
  globalThis.fetch = realFetch;
});
test.after(() => servers.forEach((server) => server.close()));

/** Runs one request; every call through a proxy fails, a call without one is answered. */
async function run(proxied: string[], fingerprints = [A, B]) {
  const sources: string[] = [];
  globalThis.fetch = (async (input: unknown) => {
    const url = String(input instanceof Request ? input.url : input);
    const { source } = resolveProxyForRequest(url);
    sources.push(source);
    if (source === "context") {
      throw Object.assign(new TypeError("fetch failed"), { code: "ECONNREFUSED" });
    }
    return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
  }) as typeof fetch;
  const proxyOf = (index: number) => ({ type: "http", host: "127.0.0.1", port: ports[index] });
  const outcome = await new OpencodeExecutor("opencode-zen")
    .execute({
      model: "deepseek-v4-flash-free",
      body: { messages: [{ role: "user", content: "hi" }], stream: false },
      stream: false,
      signal: null,
      credentials: {
        connectionId: "noauth",
        providerSpecificData: {
          fingerprints,
          accountProxies: proxied.map((fingerprint, index) => ({
            fingerprint,
            proxy: proxyOf(index),
          })),
        },
      } as never,
      log,
    })
    .then(
      (result) => `status ${(result as { response: Response }).response.status}`,
      (error: Error) => `error ${error.message}`
    );
  return { sources, outcome };
}

test("both proxies fail: the request fails and is never sent without a proxy", async () => {
  const { sources, outcome } = await run([A, B]);
  assert.deepEqual(new Set(sources), new Set(["context"]));
  assert.match(outcome, /^error /);
});

test("one account whose proxy fails: the request is never sent without the proxy", async () => {
  const { sources, outcome } = await run([A], [A]);
  assert.deepEqual(new Set(sources), new Set(["context"]));
  assert.match(outcome, /^error /);
});

test("control: an account without a proxy of its own is still used", async () => {
  const { sources, outcome } = await run([A]);
  assert.equal(sources.at(-1), "direct");
  assert.equal(outcome, "status 200");
});
