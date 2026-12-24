import assert from "node:assert/strict";
import { createServer } from "node:net";
import dns from "node:dns/promises";
import test, { type TestContext } from "node:test";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to an isolated temp directory");
process.env.NO_PROXY = "";
process.env.no_proxy = "";
process.env.API_KEY_SECRET = "agnes-image-edit-proxy-test-secret";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { createProxy, createProxyAndAssign, deleteProxyById, updateProxy } =
  await import("../../src/lib/db/proxies.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createCombo, getComboByName } = await import("../../src/lib/db/combos.ts");
const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
const { __setProxyHealthTcpCheckForTesting, invalidateProxyHealth } =
  await import("../../src/lib/proxyHealth.ts");
const { POST } = await import("../../src/app/api/v1/images/edits/route.ts");
const { setProxyForLevel } = await import("../../src/lib/db/settings.ts");
const { dispatchAgnesEdit } = await import("../../src/app/api/v1/images/edits/agnesEdit.ts");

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

async function scopedAgnesCaller(
  name: string,
  model: string,
  backup?: { model: string; connectionId: string }
) {
  const connection = await createProviderConnection({
    provider: "agnes",
    authType: "apikey",
    name,
    apiKey: `${name}-upstream-key`,
    isActive: true,
    testStatus: "active",
  });
  if (model !== AGNES_MODEL) {
    await createCombo({
      name: model,
      strategy: "priority",
      models: backup ? [AGNES_MODEL, backup.model] : [AGNES_MODEL],
    });
  }
  const caller = await createApiKey(name, "test-machine", [], {
    allowedConnections: backup ? [connection.id, backup.connectionId] : [connection.id],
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

for (const combo of [false, true]) {
  const name = `agnes-${combo ? "combo" : "direct"}-per-key`;
  test(`${name}: caller's enabled per-key proxy takes precedence over account proxy`, async (t) => {
    const model = combo ? `${name}-model` : AGNES_MODEL;
    const { connection, caller, request } = await scopedAgnesCaller(name, model);
    getDbInstance()
      .prepare(
        "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'perKeyProxyEnabled', 'true')"
      )
      .run();
    await updateProviderConnection(connection.id, { perKeyProxyEnabled: true });
    const accountPort = await proxyListener(t);
    await createProxyAndAssign(
      { name: `${name}-account`, type: "http", host: "127.0.0.1", port: accountPort },
      { scope: "account", scopeId: connection.id }
    );
    const keyPort = await proxyListener(t);
    const keyProxy = await createProxy({
      name: `${name}-key`,
      type: "http",
      host: "127.0.0.1",
      port: keyPort,
    });
    await updateApiKeyPermissions(caller.id, { proxyId: keyProxy.id });
    const calls: Array<{ source: string; proxyUrl: string | null }> = [];
    const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
      const url = String(input);
      assert.equal(url, "https://apihub.agnes-ai.com/v1/images/generations");
      calls.push(resolveProxyForRequest(url));
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    });
    const response = await POST(request);
    assert.equal(response.status, 200);
    assert.equal(fetch.mock.callCount(), 1);
    assert.deepEqual(calls, [{ source: "context", proxyUrl: `http://127.0.0.1:${keyPort}` }]);
  });
}

for (const preDispatchFailure of [true, false]) {
  const name = `agnes-proxy-${preDispatchFailure ? "lookup" : "execution"}-failure`;
  test(`${name}: only proven local proxy lookup rejection allows an independent backup`, async (t) => {
    const backup = await createProviderConnection({
      provider: "openrouter",
      authType: "apikey",
      name: `${name}-backup`,
      apiKey: `${name}-backup-key`,
      isActive: true,
      testStatus: "active",
    });
    const { connection, request } = await scopedAgnesCaller(name, `${name}-model`, {
      model: "openrouter/google/gemini-3.1-flash-image-preview",
      connectionId: backup.id,
    });
    const port = await proxyListener(t);
    const { proxy } = await createProxyAndAssign(
      { name: `${name}-proxy`, type: "http", host: "127.0.0.1", port },
      { scope: "account", scopeId: connection.id }
    );
    if (preDispatchFailure) await updateProxy(proxy.id, { status: "inactive" });
    const calls: string[] = [];
    const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
      const url = String(input);
      calls.push(url);
      if (url === "https://apihub.agnes-ai.com/v1/images/generations") {
        return Response.json({ error: "Provider execution unavailable" }, { status: 503 });
      }
      assert.equal(url, "https://openrouter.ai/api/v1/images");
      return Response.json({ created: 123, data: [{ b64_json: "backup-image" }] });
    });
    const response = await POST(request);
    assert.equal(response.status, preDispatchFailure ? 200 : 503);
    assert.equal(fetch.mock.callCount(), 1);
    assert.deepEqual(calls, [
      preDispatchFailure
        ? "https://openrouter.ai/api/v1/images"
        : "https://apihub.agnes-ai.com/v1/images/generations",
    ]);
    if (preDispatchFailure) assert.equal((await response.json()).data[0].b64_json, "backup-image");
  });
}

for (const combo of [false, true]) {
  for (const failure of [
    "deleted",
    "inactive",
    "key lookup",
    "registry lookup",
    "connection missing",
    "global policy lookup",
    "per-key policy lookup",
  ] as const) {
    const name = `agnes-${combo ? "combo" : "direct"}-key-proxy-${failure.replace(" ", "-")}`;
    test(`${name}: enabled but unavailable key proxy never uses lower-priority egress`, async (t) => {
      const model = combo ? `${name}-model` : AGNES_MODEL;
      const { connection, caller, request } = await scopedAgnesCaller(name, model);
      getDbInstance()
        .prepare(
          "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'perKeyProxyEnabled', 'true')"
        )
        .run();
      await updateProviderConnection(connection.id, { perKeyProxyEnabled: true });
      const accountPort = await proxyListener(t);
      await createProxyAndAssign(
        { name: `${name}-account`, type: "http", host: "127.0.0.1", port: accountPort },
        { scope: "account", scopeId: connection.id }
      );
      const keyProxy = await createProxy({
        name: `${name}-key`,
        type: "http",
        host: "127.0.0.1",
        port: await proxyListener(t),
      });
      await updateApiKeyPermissions(caller.id, { proxyId: keyProxy.id });
      if (failure === "deleted") {
        await deleteProxyById(keyProxy.id, { force: true });
        const binding = getDbInstance()
          .prepare("SELECT proxy_id FROM api_keys WHERE id = ?")
          .get(caller.id) as { proxy_id: string };
        assert.equal(binding.proxy_id, keyProxy.id, "deleted proxy leaves a required binding");
      } else if (failure === "inactive") {
        await updateProxy(keyProxy.id, { status: "inactive" });
      } else {
        const db = getDbInstance();
        const prepare = db.prepare.bind(db);
        t.mock.method(db, "prepare", (sql: string) => {
          if (
            failure === "connection missing" &&
            sql.includes(
              "SELECT provider, proxy_enabled, per_key_proxy_enabled FROM provider_connections WHERE id = ?"
            )
          )
            return { get: () => undefined };
          if (
            (failure === "key lookup" &&
              sql.includes("SELECT proxy_id FROM api_keys WHERE id = ?")) ||
            (failure === "registry lookup" &&
              sql.includes("FROM proxy_registry p WHERE p.id = ?")) ||
            (failure === "global policy lookup" &&
              sql.includes("namespace = 'settings' AND key = 'proxyEnabled'")) ||
            (failure === "per-key policy lookup" &&
              sql.includes("namespace = 'settings' AND key = 'perKeyProxyEnabled'"))
          ) {
            throw new Error("synthetic key-proxy database lookup failure");
          }
          return prepare(sql);
        });
      }
      const fetch = t.mock.method(globalThis, "fetch", async () =>
        Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
      );
      const response = await POST(request);
      assert.equal(response.status, 503);
      assert.equal(fetch.mock.callCount(), 0);
      const text = await response.text();
      assert.ok(!text.includes(PRIVATE_PROMPT));
      assert.ok(!text.includes(REF));
      assert.ok(!text.includes("synthetic key-proxy database lookup failure"));
    });
  }
}

for (const enabled of [false, true]) {
  const name = `agnes-key-proxy-${enabled ? "unassigned" : "disabled"}`;
  test(`${name}: account proxy remains eligible without an enforced key assignment`, async (t) => {
    const { connection, caller, request } = await scopedAgnesCaller(name, AGNES_MODEL);
    getDbInstance()
      .prepare(
        "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'perKeyProxyEnabled', ?)"
      )
      .run(JSON.stringify(enabled));
    await updateProviderConnection(connection.id, { perKeyProxyEnabled: true });
    const accountPort = await proxyListener(t);
    await createProxyAndAssign(
      { name: `${name}-account`, type: "http", host: "127.0.0.1", port: accountPort },
      { scope: "account", scopeId: connection.id }
    );
    if (!enabled) {
      const keyProxy = await createProxy({
        name: `${name}-key`,
        type: "http",
        host: "127.0.0.1",
        port: await proxyListener(t),
      });
      await updateApiKeyPermissions(caller.id, { proxyId: keyProxy.id });
      await deleteProxyById(keyProxy.id, { force: true });
    }
    const calls: Array<{ source: string; proxyUrl: string | null }> = [];
    const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
      calls.push(resolveProxyForRequest(String(input)));
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    });
    const response = await POST(request);
    assert.equal(response.status, 200);
    assert.equal(fetch.mock.callCount(), 1);
    assert.deepEqual(calls, [{ source: "context", proxyUrl: `http://127.0.0.1:${accountPort}` }]);
  });
}

test("a warm keyed-proxy cache cannot bypass a newly assigned missing proxy", async (t) => {
  const name = "agnes-key-proxy-cache-reassignment";
  const { connection, caller, request } = await scopedAgnesCaller(name, AGNES_MODEL);
  const nextRequest = request.clone();
  getDbInstance()
    .prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'perKeyProxyEnabled', 'true')"
    )
    .run();
  await updateProviderConnection(connection.id, { perKeyProxyEnabled: true });
  const oldPort = await proxyListener(t);
  const oldProxy = await createProxy({
    name: `${name}-old`,
    type: "http",
    host: "127.0.0.1",
    port: oldPort,
  });
  const missingProxy = await createProxy({
    name: `${name}-missing`,
    type: "http",
    host: "127.0.0.1",
    port: await proxyListener(t),
  });
  await deleteProxyById(missingProxy.id, { force: true });
  await updateApiKeyPermissions(caller.id, { proxyId: oldProxy.id });
  const calls: Array<{ source: string; proxyUrl: string | null }> = [];
  const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    calls.push(resolveProxyForRequest(String(input)));
    return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
  });
  const first = await POST(request);
  assert.equal(first.status, 200);
  assert.deepEqual(calls, [{ source: "context", proxyUrl: `http://127.0.0.1:${oldPort}` }]);
  // No registry deletion/update after warming the cache; only the key binding changes.
  await updateApiKeyPermissions(caller.id, { proxyId: missingProxy.id });
  const next = await POST(nextRequest);
  assert.equal(next.status, 503);
  assert.equal(fetch.mock.callCount(), 1, "stale prior egress must not dispatch again");
});

for (const mode of [
  "active",
  "inactive",
  "unassigned",
  "direct",
  "account override",
  "inactive with legacy",
  "legacy only",
] as const) {
  const name = `agnes-combo-proxy-scope-${mode.replace(" ", "-")}`;
  test(`${name}: only the requested combo's egress may be selected`, async (t) => {
    const otherCombo = await createCombo({
      name: `${name}-other`,
      strategy: "priority",
      models: [AGNES_MODEL],
    });
    assert.ok(otherCombo.id);
    const otherPort = await proxyListener(t);
    await createProxyAndAssign(
      { name: `${name}-other-proxy`, type: "http", host: "127.0.0.1", port: otherPort },
      { scope: "combo", scopeId: otherCombo.id }
    );
    const model = mode === "direct" ? AGNES_MODEL : `${name}-requested`;
    const { connection, request } = await scopedAgnesCaller(name, model);
    let expectedProxyUrl: string | null = null;
    if (
      mode === "active" ||
      mode === "inactive" ||
      mode === "account override" ||
      mode === "inactive with legacy"
    ) {
      const requested = await getComboByName(model);
      assert.ok(requested?.id);
      const port = await proxyListener(t);
      expectedProxyUrl = `http://127.0.0.1:${port}`;
      const { proxy } = await createProxyAndAssign(
        { name: `${name}-requested-proxy`, type: "http", host: "127.0.0.1", port },
        { scope: "combo", scopeId: requested.id }
      );
      if (mode !== "active") await updateProxy(proxy.id, { status: "inactive" });
    }
    if (mode === "inactive with legacy" || mode === "legacy only") {
      const requested = await getComboByName(model);
      assert.ok(requested?.id);
      const port = await proxyListener(t);
      await setProxyForLevel("combo", requested.id, { type: "http", host: "127.0.0.1", port });
      expectedProxyUrl = `http://127.0.0.1:${port}`;
    }
    if (mode === "account override") {
      const accountPort = await proxyListener(t);
      await createProxyAndAssign(
        { name: `${name}-account-proxy`, type: "http", host: "127.0.0.1", port: accountPort },
        { scope: "account", scopeId: connection.id }
      );
      expectedProxyUrl = `http://127.0.0.1:${accountPort}`;
    }
    const calls: Array<{ source: string; proxyUrl: string | null }> = [];
    const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
      const url = String(input);
      assert.equal(url, "https://apihub.agnes-ai.com/v1/images/generations");
      calls.push(resolveProxyForRequest(url));
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    });
    const response = await POST(request);
    if (mode === "inactive" || mode === "inactive with legacy") {
      assert.equal(response.status, 503);
      assert.equal(fetch.mock.callCount(), 0);
      return;
    }
    assert.equal(response.status, 200);
    assert.equal(fetch.mock.callCount(), 1);
    if (expectedProxyUrl) {
      assert.deepEqual(calls, [{ source: "context", proxyUrl: expectedProxyUrl }]);
    } else {
      assert.notEqual(calls[0]?.source, "context", "must not use a different combo's proxy");
    }
  });
}

test("known proxy family mismatch before callback permits one independent backup", async (t) => {
  const name = "agnes-proxy-family-fail";
  const backup = await createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: `${name}-backup`,
    apiKey: `${name}-key`,
    isActive: true,
    testStatus: "active",
  });
  const { connection, request } = await scopedAgnesCaller(name, `${name}-combo`, {
    model: "openrouter/google/gemini-3.1-flash-image-preview",
    connectionId: backup.id,
  });
  const hostname = "agnes-family-mismatch.test";
  await createProxyAndAssign(
    { name: `${name}-proxy`, type: "http", host: hostname, port: 8080, family: "ipv6" },
    { scope: "account", scopeId: connection.id }
  );
  const lookup = t.mock.method(dns, "lookup", async (host: string) => {
    assert.equal(host, hostname);
    return [{ address: "192.0.2.1", family: 4 }];
  });
  const calls: string[] = [];
  const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    calls.push(url);
    assert.equal(url, "https://openrouter.ai/api/v1/images");
    return Response.json({ created: 123, data: [{ b64_json: "backup-image" }] });
  });
  const response = await POST(request);
  assert.equal(lookup.mock.callCount(), 1);
  assert.equal(response.status, 200);
  assert.equal(fetch.mock.callCount(), 1);
  assert.deepEqual(calls, ["https://openrouter.ai/api/v1/images"]);
  assert.equal((await response.json()).data[0].b64_json, "backup-image");
});

test("Agnes edit without a selected connection ID cannot bypass proxy validation", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
  );
  const result = await dispatchAgnesEdit(
    AGNES_MODEL,
    { apiKey: "fixture-without-connection" },
    {
      prompt: PRIVATE_PROMPT,
      size: "1024x1024",
      responseFormat: null,
      images: [{ bytes: Buffer.from(REF.split(",")[1], "base64"), mime: "image/png" }],
      hasMask: false,
      request: new Request("http://localhost/v1/images/edits", { method: "POST" }),
    }
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 503);
  assert.equal(result.submissionState, "not-submitted");
  assert.equal(fetch.mock.callCount(), 0);
});
