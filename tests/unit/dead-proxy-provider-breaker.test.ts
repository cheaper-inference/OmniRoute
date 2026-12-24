/**
 * A proxy that refuses TCP is a fault of the path, not of the provider: nothing reached the
 * provider. It must not count toward the provider breaker, which closes every account of the
 * provider, also the accounts that do not use this proxy.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("dead-proxy-breaker");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const { getCircuitBreaker, STATE } = await import("../../src/shared/utils/circuitBreaker.ts");
const { isProxyPathFailure } = await import("../../src/sse/handlers/chatPredicates.ts");

function ask(content: string) {
  return POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "openai/gpt-4o-mini", messages: [{ role: "user", content }] }),
    })
  );
}

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => await harness.cleanup());

test("requests through a dead connection proxy leave the provider breaker closed", async () => {
  const behindProxy = await harness.seedConnection("openai", {
    name: "behind-proxy",
    apiKey: "sk-test-0000",
  });
  // Port 9 (discard) has no listener: the proxy refuses the connection.
  const proxy = await proxiesDb.createProxy({
    name: "dead",
    type: "http",
    host: "127.0.0.1",
    port: 9,
  });
  await proxiesDb.assignProxyToScope("account", String(behindProxy.id), String(proxy.id));

  const first = await ask("hi");
  assert.equal(first.status, 503);
  await first.text();
  const status = getCircuitBreaker("openai").getStatus();
  assert.equal(status.failureCount, 0);
  assert.equal(status.state, STATE.CLOSED);

  // A second account without the proxy is still served.
  await harness.seedConnection("openai", { name: "direct", apiKey: "sk-test-0001" });
  globalThis.fetch = (async () => harness.buildOpenAIResponse()) as typeof fetch;
  assert.equal((await ask("hi direct")).status, 200);
});

test("a direct connection error with the same code still counts as before", () => {
  const code = "PROXY_UNREACHABLE";
  const direct = Object.assign(new Error("connect ECONNREFUSED 192.0.2.1:443"), { code });
  const viaProxy = Object.assign(new Error("Proxy request failed: connect ECONNREFUSED"), { code });
  assert.equal(isProxyPathFailure(direct), false);
  assert.equal(isProxyPathFailure(viaProxy), true);
});
