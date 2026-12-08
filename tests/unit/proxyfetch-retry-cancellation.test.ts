import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { useDirectMockHosts } from "../helpers/directMockHosts.ts";

const backoffMs = 2000;
process.env.OMNIROUTE_RETRY_BACKOFF_MS = String(backoffMs);
const { proxyFetch, runCommittedWithProxyContext } =
  await import("../../open-sse/utils/proxyFetch.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const routes = [
  { name: "direct", proxy: null },
  { name: "proxy", proxy: "http://proxy.example.test:8888" },
  { name: "relay", proxy: { type: "vercel", host: "relay.example.test", relayAuth: "test" } },
];

for (const { name, proxy } of routes) {
  test(
    `${name} transport stops waiting and sends nothing after cancellation`,
    { timeout: 5000 },
    async (t) => {
      useDirectMockHosts(t, "provider.example.test");
      const client = new AbortController();
      const backoff = Promise.withResolvers<void>();
      const realSetTimeout = globalThis.setTimeout;
      t.mock.method(globalThis, "setTimeout", (...args: Parameters<typeof setTimeout>) => {
        const timer = realSetTimeout(...args);
        if (args[1] === backoffMs) backoff.resolve();
        return timer;
      });
      const undiciFetch = t.mock.fn(async () => new Response("unexpected retry"));
      undiciFetch.mock.mockImplementationOnce(async () => {
        throw Object.assign(new Error("fetch failed"), { code: "ECONNREFUSED" });
      });
      const nativeFetch = t.mock.fn(async () => new Response("unexpected fallback"));
      const request = new Request("https://provider.example.test/v1/models", {
        signal: client.signal,
      });
      const execution = runCommittedWithProxyContext(proxy, () =>
        proxyFetch(request, {}, { undiciFetch, nativeFetch })
      );
      const result = assert.rejects(execution, { name: "AbortError" });
      const watchdog = new AbortController();
      try {
        await Promise.race([backoff.promise, execution]);
        client.abort();
        await Promise.race([
          result,
          delay(500, undefined, { signal: watchdog.signal }).then(() => {
            assert.fail(`${name} transport was still waiting after the client aborted`);
          }),
        ]);
        assert.equal(undiciFetch.mock.callCount(), 1);
        assert.equal(nativeFetch.mock.callCount(), 0);
      } finally {
        watchdog.abort();
        await Promise.allSettled([result]);
      }
    }
  );
}
