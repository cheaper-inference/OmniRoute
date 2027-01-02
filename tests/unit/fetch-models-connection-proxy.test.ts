/**
 * "Fetch models" of a connection goes through the proxy of that connection, as its chat calls do.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-models-proxy-"));
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
delete process.env.JWT_SECRET;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
const models = await import("../../src/app/api/providers/[id]/models/route.ts");
const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(process.env.DATA_DIR as string, { recursive: true, force: true });
});

async function assign(scope: "account" | "provider", scopeId: string, port: number) {
  const row = await proxiesDb.createProxy({
    name: `proxy-${port}`,
    type: "http",
    host: "127.0.0.1",
    port,
  });
  await proxiesDb.assignProxyToScope(scope, scopeId, String(row?.id));
}

async function connection(name: string, provider = "openai") {
  const row = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-test-${name}`, // the same key again would reuse the first connection
    isActive: true,
  });
  return String(row.id);
}

/** The proxy that applies to each upstream call of "fetch models". */
async function proxiesUsed(id: string) {
  const used: string[] = [];
  globalThis.fetch = (async (input: unknown) => {
    const url = String(input instanceof Request ? input.url : input);
    const { source, proxyUrl } = resolveProxyForRequest(url);
    used.push(source === "direct" ? "direct" : String(proxyUrl));
    return Response.json({ data: [{ id: "gpt-test" }] });
  }) as typeof fetch;
  const res = await models.GET(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: Promise.resolve({ id }) }
  );
  assert.equal(res.status, 200);
  assert.ok(used.length > 0, "the provider was called");
  return used;
}

test("fetch models uses the proxy of the connection", async () => {
  const id = await connection("own-proxy");
  await assign("account", id, 9);
  for (const proxy of await proxiesUsed(id)) assert.match(proxy, /127\.0\.0\.1:9\b/);
});

test("control: a connection without its own proxy uses the provider proxy", async () => {
  await assign("provider", "openai", 8);
  const id = await connection("provider-proxy");
  for (const proxy of await proxiesUsed(id)) assert.match(proxy, /127\.0\.0\.1:8\b/);
});

async function assignSwitchedOffProxy(id: string) {
  const row = await proxiesDb.createProxy({
    name: "proxy-off",
    type: "http",
    host: "127.0.0.1",
    port: 7,
    status: "inactive",
  });
  await proxiesDb.assignProxyToScope("provider", "openai", null);
  await proxiesDb.assignProxyToScope("account", id, String(row?.id));
}

async function fetchModels(id: string) {
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return Response.json({ data: [{ id: "gpt-test" }] });
  }) as typeof fetch;
  const res = await models.GET(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: Promise.resolve({ id }) }
  );
  const body = (await res.json()) as { source?: string; warning?: string; intentional?: boolean };
  return { calls, status: res.status, body };
}

test("an assigned proxy that is switched off: no provider call, the known list and a warning", async () => {
  const id = await connection("proxy-off");
  await assignSwitchedOffProxy(id);
  const { calls, status, body } = await fetchModels(id);
  assert.equal(calls, 0);
  assert.equal(status, 200);
  assert.notEqual(body.source, "api");
  assert.match(String(body.warning), /assigned proxy unavailable/i);
});

test("PROXY_FAIL_OPEN=true: with its proxy switched off the provider is called, as for chat", async () => {
  process.env.PROXY_FAIL_OPEN = "true";
  try {
    const id = await connection("proxy-off-fail-open");
    await assignSwitchedOffProxy(id);
    const { calls, status, body } = await fetchModels(id);
    assert.ok(calls > 0, "the provider was called");
    assert.equal(status, 200);
    assert.equal(body.source, "api");
  } finally {
    delete process.env.PROXY_FAIL_OPEN;
  }
});

// The model sync refuses a failed discovery. It must not import a built-in list as a fresh one.
for (const provider of ["bedrock", "kiro", "reka"]) {
  test(`${provider}: with its proxy switched off the built-in list is marked as a fallback`, async () => {
    const id = await connection(`fallback-${provider}`, provider);
    await assignSwitchedOffProxy(id);
    const { calls, status, body } = await fetchModels(id);
    assert.equal(calls, 0);
    assert.equal(status, 200);
    assert.equal(body.source, "local_catalog");
    assert.equal(body.intentional, undefined);
  });
}
