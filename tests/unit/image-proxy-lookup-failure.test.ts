/**
 * An image call fails, like a chat call, when the proxy of the connection cannot be resolved. It
 * must not go out without the proxy.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// An unreadable window makes the latency pool lookup throw.
process.env.PROXY_LATENCY_WINDOW_HOURS = "x";

const harness = await createChatPipelineHarness("image-proxy-lookup");
const generations = await import("../../src/app/api/v1/images/generations/route.ts");
const upscale = await import("../../src/app/api/v1/images/upscale/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

async function connection(provider: string) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-account`,
    apiKey: "sk-test-" + "0000",
    isActive: true,
    testStatus: "active",
  });
}

async function proxy(port: number, status = "active") {
  return proxiesDb.createProxy({
    name: `proxy-${port}`,
    type: "http",
    host: "127.0.0.1",
    port,
    status,
  });
}

async function latencyPool(provider: string) {
  for (const port of [1, 2]) {
    const row = await proxy(port);
    await proxiesDb.addProxyToScopePool("provider", provider, String(row?.id));
  }
  await proxiesDb.setScopeRotationStrategy("provider", provider, "latency");
}

async function post(route: { POST: (req: Request) => Promise<Response> }, body: unknown) {
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return Response.json({ created: 1, data: [{ b64_json: "AAAA" }] });
  }) as typeof fetch;
  const res = await route.POST(
    new Request("http://localhost/v1/images", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  await res.text();
  return { status: res.status, calls };
}

const generate = { model: "openai/gpt-image-1", prompt: "a red square" };
const enlarge = {
  model: "stability-ai/fast",
  image: "data:image/png;base64,iVBORw0KGgo=",
};

test("generation: a proxy lookup that throws fails the call, nothing is sent", async () => {
  await connection("openai");
  await latencyPool("openai");
  const out = await post(generations, generate);
  assert.equal(out.calls, 0);
  assert.equal(out.status, 500);
});

test("upscale: a proxy lookup that throws fails the call, nothing is sent", async () => {
  await connection("stability-ai");
  await latencyPool("stability-ai");
  const out = await post(upscale, enlarge);
  assert.equal(out.calls, 0);
  assert.equal(out.status, 500);
});

test("generation: an assigned proxy that is switched off fails the call, as for chat", async () => {
  await connection("openai");
  const row = await proxy(3, "inactive");
  await proxiesDb.assignProxyToScope("provider", "openai", String(row?.id));
  const out = await post(generations, generate);
  assert.equal(out.calls, 0);
  assert.equal(out.status, 500);
});

test("control: without a proxy the image call is sent", async () => {
  await connection("openai");
  const out = await post(generations, generate);
  assert.equal(out.calls, 1);
  assert.equal(out.status, 200);
});
