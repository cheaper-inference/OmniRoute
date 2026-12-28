import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {
  Headers as UndiciHeaders,
  MockAgent,
  getGlobalDispatcher,
  setGlobalDispatcher,
} from "undici";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { encrypt } from "../../src/lib/db/encryption.ts";
import {
  createProxy,
  assignProxyToScope,
  resolveProxyForScopeFromRegistry,
  updateProxy,
} from "../../src/lib/db/proxies.ts";
import { buildCloudflareWorkerScript } from "../../src/lib/proxyRelay/cloudflareWorkerScript.ts";
import { POST as probe } from "../../src/app/api/settings/proxy/test/route.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";

const original = process.env.STORAGE_ENCRYPTION_KEY;
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-check-only";
const token = "synthetic.endpoint-value";
const marker = "x-omniroute-relay-check";
const host = "selected.example";
const proxy = { type: "cloudflare", host, port: 443 };
const url = "http://localhost/api/settings/proxy/test";
const probeId = async (proxyId: string) => {
  const response = await probe(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { proxyId, proxy: { ...proxy, host: "unused.example" } },
    })
  );
  const raw = await response.text();
  assert.ok(!raw.includes(token) && !raw.includes("enc:v1:"));
  return JSON.parse(raw);
};
test.after(() => {
  resetDbInstance();
  if (original === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = original;
});

function network(t: TestContext) {
  const old = getGlobalDispatcher();
  const agent = new MockAgent();
  agent.disableNetConnect();
  setGlobalDispatcher(agent);
  t.after(async () => {
    setGlobalDispatcher(old);
    await agent.close();
  });
  return agent.get("https://" + host);
}

for (const [expected, status, reply] of [
  ["accepted", 403, 204],
  ["rejected", 401, 401],
  ["unknown", 403, 403],
] as const) {
  test("probe reports " + expected + " only from the selected target-free check", async (t) => {
    const pool = network(t);
    const entry = await createProxy({
      ...proxy,
      name: expected,
      notes: JSON.stringify({ relayAuthEnc: encrypt(token) }),
    });
    let calls = 0;
    pool
      .intercept({ path: "/", method: "GET" })
      .reply(({ headers }) => {
        const h = new UndiciHeaders(headers);
        calls++;
        assert.equal(h.get("x-relay-auth"), token);
        if (calls === 1) {
          assert.ok(h.get("x-relay-target"));
          return {
            statusCode: status,
            data: JSON.stringify({ ip: "203.0.113.22" }),
            responseOptions: { headers: { [marker]: "fake-target-marker" } },
          };
        }
        assert.equal(h.get("x-relay-target"), null);
        const nonce = h.get(marker);
        assert.ok(nonce);
        return {
          statusCode: reply,
          data: "",
          responseOptions: { headers: expected === "unknown" ? {} : { [marker]: nonce } },
        };
      })
      .persist();
    const result = await probeId(entry!.id);
    assert.equal(result.success, false);
    assert.equal(result.publicIp, null);
    assert.equal(result.authStatus, expected);
    assert.ok(!result.error.includes("STORAGE_ENCRYPTION_KEY"));
    assert.equal(calls, 2);
  });
}

test("unreadable, masked and missing local credentials never reach the network", async (t) => {
  const pool = network(t);
  let calls = 0;
  pool
    .intercept({ path: "/" })
    .reply(() => {
      calls++;
      return { statusCode: 200, data: "{}" };
    })
    .persist();
  const encrypted = encrypt(token)!;
  const corrupt = encrypted.slice(0, -1) + (encrypted.endsWith("a") ? "b" : "a");
  const { id } = (await createProxy({ ...proxy, name: "unreadable" }))!;
  for (const [fields, state] of [
    [{ relayAuthEnc: corrupt }, "undecryptable"],
    [{ relayAuth: "***" }, "missing"],
    [{}, "missing"],
  ] as const) {
    getDbInstance()
      .prepare("UPDATE proxy_registry SET notes=? WHERE id=?")
      .run(JSON.stringify(fields), id);
    const result = await probeId(id);
    assert.equal(result.authStatus, state);
    assert.equal(result.success, false);
    assert.equal(result.publicIp, null);
  }
  assert.equal(calls, 0);
});

test("the generated Worker authenticates both the challenge and ordinary routed streams", async () => {
  const entry = await createProxy({
    ...proxy,
    name: "routed",
    notes: JSON.stringify({ relayAuth: token }),
  });
  const id = entry!.id;
  await assignProxyToScope("provider", "streaming", id);
  await updateProxy(id, { host: "custom.example" });
  const resolved = await resolveProxyForScopeFromRegistry("provider", "streaming");
  assert.equal(resolved?.proxy?.relayAuth, token);
  assert.equal(resolved?.proxy?.host, "custom.example");
  const queue = new TransformStream<Uint8Array, Uint8Array>();
  const writer = queue.writable.getWriter();
  let signal: AbortSignal | undefined;
  let forwarded = 0;
  const context = {
    Headers,
    Request,
    Response,
    URL,
    OMNIROUTE_RELAY_AUTH: token,
    addEventListener: () => {},
    fetch: async (target: string, init: RequestInit) => {
      forwarded++;
      assert.equal(String(target), "https://provider.example/v1/chat");
      signal = init.signal ?? undefined;
      assert.equal(new Headers(init.headers).has("x-relay-auth"), false);
      assert.equal(new Headers(init.headers).has(marker), false);
      return new Response(queue.readable, {
        status: 200,
        headers: { [marker]: "forged", "content-type": "text/event-stream" },
      });
    },
  };
  const script = buildCloudflareWorkerScript();
  assert.ok(!script.includes(token));
  const handle = vm.runInNewContext(script + "\nhandleRelay", context) as (
    req: Request
  ) => Promise<Response>;
  const nonce = "b".repeat(36);
  for (const credential of [token, "wrong"]) {
    const res = await handle(
      new Request("https://custom.example", {
        headers: { [marker]: nonce, "x-relay-auth": credential },
      })
    );
    assert.equal(res.status, credential === token ? 204 : 401);
    assert.equal(res.headers.get(marker), nonce);
  }
  assert.equal(forwarded, 0);
  const cancel = new AbortController();
  const result = await runWithProxyContext(resolved!.proxy, () =>
    proxyFetch(
      "https://provider.example/v1/chat",
      { method: "POST", body: "{}", headers: { [marker]: "test" }, signal: cancel.signal },
      {
        recordTraffic: () => {},
        undiciFetch: async (input, init) => {
          assert.equal(String(input), "https://custom.example");
          return handle(new Request(String(input), init as RequestInit));
        },
      }
    )
  );
  assert.equal(result.status, 200);
  assert.equal(forwarded, 1);
  assert.equal(result.headers.get(marker), null);
  const reader = result.body!.getReader();
  const frame = new TextEncoder().encode("data: example\n\n");
  const written = writer.write(frame);
  assert.deepEqual((await reader.read()).value, frame);
  await written;
  assert.equal(signal?.aborted, false);
  await reader.cancel();
  await assert.rejects(writer.closed);
});
