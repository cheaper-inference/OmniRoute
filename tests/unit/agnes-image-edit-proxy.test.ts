import assert from "node:assert/strict";
import { createServer } from "node:net";
import test, { type TestContext } from "node:test";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to an isolated temp directory");
process.env.NO_PROXY = "";
process.env.no_proxy = "";
process.env.API_KEY_SECRET = "agnes-image-edit-proxy-test-secret";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
const { __setProxyHealthTcpCheckForTesting, invalidateProxyHealth } =
  await import("../../src/lib/proxyHealth.ts");
const { POST } = await import("../../src/app/api/v1/images/edits/route.ts");

const AGNES_MODEL = "agnes/agnes-image-2.5-flash";
const PRIVATE_PROMPT = "synthetic private edit prompt";
const REF = `data:image/png;base64,${Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 7]).toString("base64")}`;

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
});

async function proxyListener(t: TestContext) {
  // Only the reachability probe touches the loopback listener. Upstream HTTP is mocked.
  const server = createServer((socket) => socket.end());
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  assert.ok(address && typeof address === "object");
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  return address.port;
}

async function scopedAgnesCaller(name: string, model: string) {
  const connection = await createProviderConnection({
    provider: "agnes",
    authType: "apikey",
    name,
    apiKey: `${name}-upstream-key`,
    isActive: true,
    testStatus: "active",
  });
  if (model !== AGNES_MODEL) {
    await createCombo({ name: model, strategy: "priority", models: [AGNES_MODEL] });
  }
  const caller = await createApiKey(name, "test-machine", [], {
    allowedConnections: [connection.id],
  });
  const request = new Request("http://localhost/v1/images/edits", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${caller.key}`,
    },
    body: JSON.stringify({ model, prompt: PRIVATE_PROMPT, images: [REF] }),
  });
  return { connection, caller, request };
}

for (const combo of [false, true]) {
  for (const proxyStatus of ["active", "inactive", "none"] as const) {
    const name = `agnes-${combo ? "combo" : "direct"}-${proxyStatus}`;
    test(`${name}: selected connection enforces assigned proxy`, async (t) => {
      const model = combo ? `${name}-model` : AGNES_MODEL;
      const { connection, request } = await scopedAgnesCaller(name, model);
      let proxyUrl: string | null = null;
      if (proxyStatus !== "none") {
        const port = await proxyListener(t);
        proxyUrl = `http://127.0.0.1:${port}`;
        const { proxy } = await createProxyAndAssign(
          { name: `${name}-proxy`, type: "http", host: "127.0.0.1", port },
          { scope: "account", scopeId: connection.id }
        );
        if (proxyStatus === "inactive") {
          await updateProxy(proxy.id, { status: "inactive" });
        }
      }
      const calls: Array<{ source: string; proxyUrl: string | null }> = [];
      const fetch = t.mock.method(
        globalThis,
        "fetch",
        async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          assert.equal(url, "https://apihub.agnes-ai.com/v1/images/generations");
          assert.equal(
            new Headers(init?.headers).get("authorization"),
            `Bearer ${name}-upstream-key`
          );
          calls.push(resolveProxyForRequest(url));
          return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
        }
      );
      const response = await POST(request);
      if (proxyStatus === "inactive") {
        assert.equal(response.status, 503);
        assert.equal(
          fetch.mock.callCount(),
          0,
          "unavailable assigned proxy must block before any provider request"
        );
        const payload = await response.text();
        assert.ok(!payload.includes(PRIVATE_PROMPT));
        assert.ok(!payload.includes(REF));
        assert.ok(!payload.includes(`${name}-upstream-key`));
        return;
      }
      assert.equal(response.status, 200);
      assert.equal(fetch.mock.callCount(), 1);
      assert.equal(calls.length, 1);
      if (proxyStatus === "active") {
        assert.deepEqual(calls[0], { source: "context", proxyUrl });
      } else {
        assert.notEqual(
          calls[0].source,
          "context",
          "no assignment must not create a context proxy"
        );
      }
    });
  }
}

for (const combo of [false, true]) {
  const name = `agnes-${combo ? "combo" : "direct"}-committed`;
  test(`${name}: a false-negative proxy probe cannot discard a successful image edit`, async (t) => {
    const model = combo ? `${name}-model` : AGNES_MODEL;
    const { connection, caller, request } = await scopedAgnesCaller(name, model);
    const port = await proxyListener(t);
    const proxyUrl = `http://127.0.0.1:${port}`;
    await createProxyAndAssign(
      { name: `${name}-proxy`, type: "http", host: "127.0.0.1", port },
      { scope: "account", scopeId: connection.id }
    );
    // The health probe is an independent TCP connection. Simulate a false-negative
    // probe while the already-dispatched, potentially paid upstream edit succeeds.
    invalidateProxyHealth(proxyUrl);
    let probeCalls = 0;
    __setProxyHealthTcpCheckForTesting(async () => {
      probeCalls += 1;
      return false;
    });
    t.after(() => {
      __setProxyHealthTcpCheckForTesting(null);
      invalidateProxyHealth(proxyUrl);
    });
    const upstreamFinished = Promise.withResolvers<void>();
    const calls: Array<{ source: string; proxyUrl: string | null }> = [];
    const fetch = t.mock.method(
      globalThis,
      "fetch",
      async (input: RequestInfo | URL, init?: RequestInit) => {
        try {
          const url = String(input);
          assert.equal(url, "https://apihub.agnes-ai.com/v1/images/generations");
          assert.equal(
            new Headers(init?.headers).get("authorization"),
            `Bearer ${name}-upstream-key`
          );
          calls.push(resolveProxyForRequest(url));
          // Allow the false-negative probe to settle before the mocked HTTP response.
          await new Promise<void>((resolve) => setTimeout(resolve, 50));
          return Response.json({ created: 123, data: [{ b64_json: "paid-edit-result" }] });
        } finally {
          upstreamFinished.resolve();
        }
      }
    );
    const response = await POST(request);
    // On the pre-fix failure path the HTTP callback may still be in flight.
    if (fetch.mock.callCount() > 0) await upstreamFinished.promise;
    assert.equal(response.status, 200);
    assert.equal((await response.json()).data[0].b64_json, "paid-edit-result");
    assert.equal(fetch.mock.callCount(), 1, "never retry a committed edit");
    assert.deepEqual(calls, [{ source: "context", proxyUrl }]);
    assert.equal(probeCalls, 0, "skip the independent probe race for a committed edit");
    const usage = getDbInstance()
      .prepare(
        `SELECT endpoint, success FROM usage_history WHERE api_key_id = ? AND connection_id = ?`
      )
      .all(caller.id, connection.id);
    assert.deepEqual(usage, [{ endpoint: "/v1/images/edits", success: 1 }]);
  });
}
