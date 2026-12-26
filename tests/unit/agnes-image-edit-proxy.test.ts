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
  "other inactive",
  "other inactive direct",
  "account override",
  "inactive with legacy",
  "legacy only",
] as const) {
  const name = `agnes-combo-proxy-scope-${mode.replace(" ", "-")}`;
  test(`${name}: requested and provider-wide combo egress are honored`, async (t) => {
    const otherCombo = await createCombo({
      name: `${name}-other`,
      strategy: "priority",
      models: [AGNES_MODEL],
    });
    assert.ok(otherCombo.id);
    const otherPort = await proxyListener(t);
    const other = await createProxyAndAssign(
      { name: `${name}-other-proxy`, type: "http", host: "127.0.0.1", port: otherPort },
      { scope: "combo", scopeId: otherCombo.id }
    );
    t.after(async () => {
      await deleteProxyById(other.proxy.id, { force: true });
    });
    if (mode.startsWith("other inactive"))
      await updateProxy(other.proxy.id, { status: "inactive" });
    const model =
      mode === "direct" || mode === "other inactive direct" ? AGNES_MODEL : `${name}-requested`;
    const { connection, request } = await scopedAgnesCaller(name, model);
    let expectedProxyUrl: string | null = `http://127.0.0.1:${otherPort}`;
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
      t.after(async () => {
        await deleteProxyById(proxy.id, { force: true });
      });
      if (mode !== "active") await updateProxy(proxy.id, { status: "inactive" });
    }
    if (mode === "inactive with legacy" || mode === "legacy only") {
      const requested = await getComboByName(model);
      assert.ok(requested?.id);
      const port = await proxyListener(t);
      await setProxyForLevel("combo", requested.id, { type: "http", host: "127.0.0.1", port });
      t.after(async () => {
        await setProxyForLevel("combo", requested.id, null);
      });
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
    if (
      mode === "inactive" ||
      mode === "inactive with legacy" ||
      mode.startsWith("other inactive")
    ) {
      assert.equal(response.status, 503);
      assert.equal(fetch.mock.callCount(), 0);
      return;
    }
    assert.equal(response.status, 200);
    assert.equal(fetch.mock.callCount(), 1);
    assert.deepEqual(calls, [{ source: "context", proxyUrl: expectedProxyUrl }]);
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

for (const combo of [false, true]) {
  const name = `agnes-${combo ? "combo" : "direct"}-guard-query-fail`;
  test(`${name}: unavailable final guard fails closed`, async (t) => {
    const { request } = await scopedAgnesCaller(name, combo ? `${name}-model` : AGNES_MODEL);
    const db = getDbInstance();
    const prepare = db.prepare.bind(db);
    t.mock.method(db, "prepare", (sql: string) => {
      if (
        sql.includes("SELECT 1 FROM proxy_assignments a") &&
        sql.includes("OR (a.scope = 'combo'")
      )
        throw new Error("synthetic guard lookup failure");
      return prepare(sql);
    });
    const fetch = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
    );
    const response = await POST(request);
    assert.equal(response.status, 503);
    assert.equal(fetch.mock.callCount(), 0);
    assert.ok(!(await response.text()).includes("synthetic guard lookup failure"));
  });
}

for (const combo of [false, true]) {
  for (const env of ["NO_PROXY", "OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS"] as const) {
    const name = `agnes-${combo ? "combo" : "direct"}-${env}`;
    test(`${name}: required proxy cannot be bypassed by ${env}`, async (t) => {
      const { connection, request } = await scopedAgnesCaller(
        name,
        combo ? `${name}-model` : AGNES_MODEL
      );
      const port = await proxyListener(t);
      await createProxyAndAssign(
        { name: `${name}-proxy`, type: "http", host: "127.0.0.1", port },
        { scope: "account", scopeId: connection.id }
      );
      const previous = process.env[env];
      process.env[env] = env === "NO_PROXY" ? "apihub.agnes-ai.com" : "agnes-sidecar";
      t.after(() => {
        if (previous === undefined) delete process.env[env];
        else process.env[env] = previous;
      });
      const routes: unknown[] = [];
      const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
        routes.push(resolveProxyForRequest(String(input)));
        return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
      });
      const { runWithProxyContext } = await import("../../open-sse/utils/proxyFetch.ts");
      await runWithProxyContext(
        `http://127.0.0.1:${port}`,
        () => {
          assert.deepEqual(
            resolveProxyForRequest(
              env === "NO_PROXY"
                ? "https://apihub.agnes-ai.com/v1/images/generations"
                : "http://agnes-sidecar"
            ),
            { source: "direct", proxyUrl: null }
          );
        },
        { noFastFail: true }
      );
      await runWithProxyContext(
        `http://127.0.0.1:${port}`,
        () => {
          if (env === "NO_PROXY") {
            assert.throws(
              () => resolveProxyForRequest("https://apihub.agnes-ai.com/v1/images/generations"),
              /required proxy.*NO_PROXY/i
            );
          } else {
            assert.throws(
              () => resolveProxyForRequest("http://agnes-sidecar"),
              /cannot route local targets/
            );
            assert.throws(
              () => resolveProxyForRequest("http://127.0.0.1"),
              /cannot route local targets/
            );
          }
        },
        { noFastFail: true, requireAssignedProxy: true }
      );
      const response = await POST(request);
      assert.equal(fetch.mock.callCount(), 1);
      if (env === "NO_PROXY") {
        assert.ok(!response.ok, "conflicting required proxy and NO_PROXY must refuse the edit");
        assert.deepEqual(routes, [], "neither direct nor assigned upstream is contacted");
      } else {
        assert.equal(response.status, 200);
        assert.deepEqual(routes, [{ source: "context", proxyUrl: `http://127.0.0.1:${port}` }]);
      }
    });
  }
}

for (const assigned of [false, true]) {
  for (const combo of [false, true]) {
    const name = `agnes-${assigned ? "proxy" : "unassigned"}-${combo ? "combo" : "direct"}-no-replay`;
    test(`${name}: committed JSON POST is not replayed after ambiguous socket failure`, async (t) => {
      const { connection, request } = await scopedAgnesCaller(
        name,
        combo ? `${name}-model` : AGNES_MODEL
      );
      if (assigned) {
        const port = await proxyListener(t);
        await createProxyAndAssign(
          { name: `${name}-proxy`, type: "http", host: "127.0.0.1", port },
          { scope: "account", scopeId: connection.id }
        );
      }
      const previous = process.env.PROXY_STRICT_POST_REPLAY_ENABLED;
      process.env.PROXY_STRICT_POST_REPLAY_ENABLED = "false";
      t.after(() => {
        if (previous === undefined) delete process.env.PROXY_STRICT_POST_REPLAY_ENABLED;
        else process.env.PROXY_STRICT_POST_REPLAY_ENABLED = previous;
      });
      const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
      let attempts = 0;
      let nativeAttempts = 0;
      t.mock.method(globalThis, "fetch", (input: RequestInfo | URL, init?: RequestInit) =>
        proxyFetch(input, init, {
          undiciFetch: async () => {
            attempts++;
            throw Object.assign(new TypeError("fetch failed"), {
              cause: Object.assign(new Error("socket closed"), { code: "UND_ERR_SOCKET" }),
            });
          },
          nativeFetch: async () => {
            nativeAttempts++;
            return Response.json({ created: 123, data: [{ b64_json: "unexpected-replay" }] });
          },
        })
      );
      const response = await POST(request);
      assert.equal(response.status, 502);
      assert.equal(attempts, 1);
      assert.equal(nativeAttempts, 0);
    });
  }
}

for (const combo of [false, true]) {
  const name = `agnes-${combo ? "combo" : "direct"}-dangling-proxy`;
  test(`${name}: missing registry row cannot turn assignment into direct egress`, async (t) => {
    const { connection, request } = await scopedAgnesCaller(
      name,
      combo ? `${name}-model` : AGNES_MODEL
    );
    const db = getDbInstance();
    // Simulate historical DB inconsistency, not the normal force-delete API.
    const foreignKeys = db.pragma("foreign_keys", { simple: true });
    db.pragma("foreign_keys = OFF");
    try {
      db.prepare(
        `INSERT INTO proxy_assignments (proxy_id, scope, scope_id, position, created_at, updated_at)
        VALUES (?, 'account', ?, 0, datetime('now'), datetime('now'))`
      ).run(`${name}-missing`, connection.id);
    } finally {
      db.pragma(`foreign_keys = ${foreignKeys ? "ON" : "OFF"}`);
    }
    t.after(() =>
      db.prepare("DELETE FROM proxy_assignments WHERE proxy_id = ?").run(`${name}-missing`)
    );
    const fetch = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
    );
    const response = await POST(request);
    assert.equal(response.status, 503);
    assert.equal(fetch.mock.callCount(), 0);
  });
}

test("strict guard policy reads refuse errors but legacy guard behavior is unchanged", async (t) => {
  const connection = await createProviderConnection({
    provider: "anthropic",
    authType: "apikey",
    name: "strict-guard-read-error",
    apiKey: "synthetic-guard-key",
    isActive: true,
    testStatus: "active",
  });
  const { hasBlockingProxyAssignment } = await import("../../src/lib/db/proxies/guards.ts");
  const db = getDbInstance();
  const prepare = db.prepare.bind(db);
  t.mock.method(db, "prepare", (sql: string) => {
    if (sql.includes("namespace = 'settings' AND key = 'proxyEnabled'")) {
      throw new Error("synthetic guard policy unavailable");
    }
    return prepare(sql);
  });
  assert.throws(
    () => hasBlockingProxyAssignment(connection.id, undefined, null, true),
    /synthetic guard policy unavailable/
  );
  assert.equal(hasBlockingProxyAssignment(connection.id, undefined, null), false);
  const { resolveAssignedConnectionProxy } = await import("../../src/lib/db/settings.ts");
  assert.equal(await resolveAssignedConnectionProxy(connection.id), null);
  await assert.rejects(
    () => resolveAssignedConnectionProxy(connection.id, undefined, null),
    /global proxy policy is unavailable/
  );
});

for (const scope of ["account", "provider", "global"] as const) {
  for (const combo of [false, true]) {
    const name = `agnes-${scope}-pool-${combo ? "combo" : "direct"}`;
    test(`${name}: unusable assigned pool cannot fall through to a different proxy`, async (t) => {
      const { connection, request } = await scopedAgnesCaller(
        name,
        combo ? `${name}-model` : AGNES_MODEL
      );
      const pool = await createProxyAndAssign(
        { name: `${name}-dead`, type: "http", host: "127.0.0.1", port: await proxyListener(t) },
        {
          scope,
          scopeId: scope === "account" ? connection.id : scope === "provider" ? "agnes" : null,
        }
      );
      await updateProxy(pool.proxy.id, { status: "inactive" });
      const port = await proxyListener(t);
      let cleanup: () => Promise<unknown>;
      if (scope === "global") {
        await setProxyForLevel("global", null, { type: "http", host: "127.0.0.1", port });
        cleanup = async () => setProxyForLevel("global", null, null);
      } else {
        const lower = await createProxyAndAssign(
          { name: `${name}-global`, type: "http", host: "127.0.0.1", port },
          { scope: "global", scopeId: null }
        );
        cleanup = async () => deleteProxyById(lower.proxy.id, { force: true });
      }
      t.after(async () => {
        await cleanup();
        await deleteProxyById(pool.proxy.id, { force: true });
      });
      const { resolveAssignedConnectionProxy } = await import("../../src/lib/db/settings.ts");
      const legacy = await resolveAssignedConnectionProxy(connection.id);
      assert.ok(legacy, "legacy resolver continues looking for a proxy");
      const fetch = t.mock.method(globalThis, "fetch", async () =>
        Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
      );
      const response = await POST(request);
      assert.equal(response.status, 503);
      assert.equal(fetch.mock.callCount(), 0);
    });
  }
}

test("required proxy transport rejects direct contexts and explicit dispatcher, preserving ordinary proxy callers", async (t) => {
  const { proxyFetch, runWithProxyContext, runWithDirectFetchContext } =
    await import("../../open-sse/utils/proxyFetch.ts");
  const port = await proxyListener(t);
  const proxy = `http://127.0.0.1:${port}`;
  const target = "https://apihub.agnes-ai.com/v1/images/generations";
  const deps = { undiciFetch: t.mock.fn(async () => new Response("mock")) };
  // Explicit dispatchers must be refused before the injected transport is invoked.
  await assert.rejects(
    () =>
      runWithProxyContext(
        proxy,
        () => proxyFetch(target, { dispatcher: {} } as RequestInit, deps),
        { noFastFail: true, requireAssignedProxy: true }
      ),
    /required proxy/i
  );
  assert.equal(deps.undiciFetch.mock.callCount(), 0);
  // Direct context must be refused before its callback runs, preventing a native fetch.
  await assert.rejects(
    () =>
      runWithProxyContext(
        proxy,
        () =>
          runWithDirectFetchContext(() => {
            throw new Error("direct callback unexpectedly ran");
          }),
        { noFastFail: true, requireAssignedProxy: true }
      ),
    /required proxy/i
  );
  const legacy = await runWithProxyContext(
    proxy,
    () => proxyFetch(target, { dispatcher: {} } as RequestInit, deps),
    { noFastFail: true }
  );
  assert.equal(await legacy.text(), "mock");
  assert.equal(deps.undiciFetch.mock.callCount(), 1);
  assert.equal(
    runWithDirectFetchContext(() => "legacy direct"),
    "legacy direct"
  );
});

for (const provider of ["codex", "openai"] as const) {
  for (const mode of ["family-refusal", "provider-503", "successful-paid-edit"] as const) {
    const name = `${provider}-proxy-${mode}`;
    test(`${name}: non-Agnes fallback remains available without reaching Agnes`, async (t) => {
      const primaryModel =
        provider === "codex" ? "codex/gpt-image-2.5-flare" : "openai/gpt-image-2";
      const primary = await createProviderConnection({
        provider,
        authType: "apikey",
        name,
        apiKey: `${name}-key`,
        isActive: true,
        testStatus: "active",
        providerSpecificData: {},
      });
      const backup = await createProviderConnection({
        provider: "openrouter",
        authType: "apikey",
        name: `${name}-backup`,
        apiKey: `${name}-backup-key`,
        isActive: true,
        testStatus: "active",
      });
      const agnes = await createProviderConnection({
        provider: "agnes",
        authType: "apikey",
        name: `${name}-agnes`,
        apiKey: `${name}-agnes-key`,
        isActive: true,
        testStatus: "active",
      });
      const model = `${name}-combo`;
      await createCombo({
        name: model,
        strategy: "priority",
        models: [
          { model: primaryModel, connectionId: primary.id },
          { model: "openrouter/google/gemini-3.1-flash-image-preview", connectionId: backup.id },
          { model: AGNES_MODEL, connectionId: agnes.id },
        ],
      });
      const caller = await createApiKey(name, "test-machine", [], {
        allowedConnections: [primary.id, backup.id, agnes.id],
      });
      const hostname = `${name}.test`;
      let proxyUrl: string;
      if (mode === "family-refusal") {
        await createProxyAndAssign(
          { name: hostname, type: "http", host: hostname, port: 8080, family: "ipv6" },
          { scope: "account", scopeId: primary.id }
        );
        t.mock.method(dns, "lookup", async (host: string) => {
          assert.equal(host, hostname);
          return [{ address: "192.0.2.1", family: 4 }];
        });
        proxyUrl = `http://${hostname}:8080?family=ipv6`;
      } else {
        const port = await proxyListener(t);
        await createProxyAndAssign(
          { name: hostname, type: "http", host: "127.0.0.1", port },
          { scope: "account", scopeId: primary.id }
        );
        proxyUrl = `http://127.0.0.1:${port}`;
      }
      let probes = 0;
      invalidateProxyHealth(proxyUrl);
      __setProxyHealthTcpCheckForTesting(async () => {
        probes++;
        return false;
      });
      t.after(() => {
        __setProxyHealthTcpCheckForTesting(null);
        invalidateProxyHealth(proxyUrl);
      });
      const calls: string[] = [];
      const upstreamFinished = Promise.withResolvers<void>();
      const primaryUrl =
        provider === "codex"
          ? "https://chatgpt.com/backend-api/codex/images/edits"
          : "https://api.openai.com/v1/images/edits";
      const backupUrl = "https://openrouter.ai/api/v1/images";
      const fetch = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
        const url = String(input);
        calls.push(url);
        if (url === primaryUrl) {
          try {
            if (mode === "provider-503")
              return Response.json(
                { error: { message: "ambiguous upstream error" } },
                { status: 503 }
              );
            await new Promise<void>((resolve) => setTimeout(resolve, 50));
            return Response.json({ created: 123, data: [{ b64_json: "paid-result" }] });
          } finally {
            upstreamFinished.resolve();
          }
        }
        assert.equal(url, backupUrl);
        return Response.json({ created: 123, data: [{ b64_json: "backup-result" }] });
      });
      const response = await POST(
        new Request("http://localhost/v1/images/edits", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${caller.key}` },
          body: JSON.stringify({ model, prompt: PRIVATE_PROMPT, images: [REF] }),
        })
      );
      if (calls.includes(primaryUrl)) await upstreamFinished.promise;
      if (mode === "family-refusal") {
        assert.equal(response.status, 200);
        assert.deepEqual(calls, [backupUrl]);
        assert.equal((await response.json()).data[0].b64_json, "backup-result");
      } else if (mode === "provider-503") {
        assert.equal(response.status, 200);
        assert.deepEqual(calls, [primaryUrl, backupUrl]);
        assert.equal((await response.json()).data[0].b64_json, "backup-result");
      } else {
        assert.equal(response.status, 200);
        assert.deepEqual(calls, [primaryUrl]);
        assert.equal((await response.json()).data[0].b64_json, "paid-result");
      }
      assert.equal(probes, 0, "paid dispatch avoids false-negative probe race");
      assert.equal(fetch.mock.callCount(), mode === "provider-503" ? 2 : 1);
    });
  }
}

test("edit proxy wrapper never marks exceptions after callback entry as not-submitted", async () => {
  const { runImageEditWithProxy } = await import("../../src/app/api/v1/images/edits/editProxy.ts");
  let entered = 0;
  const result = await runImageEditWithProxy(null, async () => {
    entered++;
    throw new Error("synthetic execution error after callback entry");
  });
  assert.equal(entered, 1);
  assert.equal(result.status, 503);
  assert.equal(result.submissionState, undefined);
  assert.equal(result.error, "Image edit execution error");
});

for (const explicitDirect of [false, true]) {
  test(`strict=${!explicitDirect}: thrown edit error is not mislabeled or replayable`, async () => {
    const { runImageEditWithProxy } =
      await import("../../src/app/api/v1/images/edits/editProxy.ts");
    let entered = 0;
    const result = await runImageEditWithProxy(
      null,
      async () => {
        entered++;
        throw new Error("synthetic execution error; api_key=synthetic-secret");
      },
      !explicitDirect,
      explicitDirect
    );
    assert.deepEqual(result, { success: false, status: 503, error: "Image edit execution error" });
    assert.equal(entered, 1);
  });
}

test("actual Agnes edit body failure after callback entry remains an edit error and never submits backup", async (t) => {
  const name = "agnes-edit-exception-label";
  const backup = await createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: `${name}-backup`,
    apiKey: `${name}-key`,
    isActive: true,
    testStatus: "active",
  });
  const { request } = await scopedAgnesCaller(name, `${name}-combo`, {
    model: "openrouter/google/gemini-3.1-flash-image-preview",
    connectionId: backup.id,
  });
  const bytes = Buffer.from(REF.split(",")[1], "base64");
  const original = Buffer.prototype.toString;
  let encodes = 0;
  t.mock.method(
    Buffer.prototype,
    "toString",
    function (this: Buffer, ...args: Parameters<Buffer["toString"]>) {
      if (
        args[0] === "base64" &&
        this.length === bytes.length &&
        this.equals(bytes) &&
        new Error().stack?.includes("agnesEditBody")
      ) {
        // Only the real dispatch adapter's encoding fails, not request parsing.
        encodes++;
        throw new Error("synthetic edit processing failure; api_key=synthetic-secret");
      }
      return original.apply(this, args);
    }
  );
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] })
  );
  const result = await POST(request);
  assert.equal(encodes, 1);
  assert.equal(result.status, 503);
  assert.equal(fetch.mock.callCount(), 0);
  const text = await result.text();
  assert.match(text, /Agnes image edit execution error/);
  assert.ok(!text.includes("synthetic-secret"));
});

for (const provider of ["codex", "openai"] as const) {
  for (const mode of [
    "strict-lookup",
    "strict-dead-pool",
    "legacy-combo-lookup",
    "direct-lookup",
    "strict-assigned",
  ] as const) {
    if (provider === "codex" && mode === "direct-lookup") continue; // Direct Codex is unchanged.
    const name = `${provider}-edit-assignment-${mode}`;
    test(`${name}: failed proxy policy never authorizes egress`, async (t) => {
      const primaryModel =
        provider === "codex" ? "codex/gpt-image-2.5-flare" : "openai/gpt-image-2";
      const primary = await createProviderConnection({
        provider,
        authType: "apikey",
        name,
        apiKey: `${name}-key`,
        isActive: true,
        testStatus: "active",
        providerSpecificData: {},
      });
      const backup = await createProviderConnection({
        provider: "openrouter",
        authType: "apikey",
        name: `${name}-backup`,
        apiKey: `${name}-backup-key`,
        isActive: true,
        testStatus: "active",
      });
      const agnes = await createProviderConnection({
        provider: "agnes",
        authType: "apikey",
        name: `${name}-agnes`,
        apiKey: `${name}-agnes-key`,
        isActive: true,
        testStatus: "active",
      });
      const strict = mode.startsWith("strict");
      const direct = mode === "direct-lookup";
      const combo = `${name}-combo`;
      const created = await createCombo({
        name: combo,
        strategy: "priority",
        models: [
          { model: primaryModel, connectionId: primary.id },
          { model: "openrouter/google/gemini-3.1-flash-image-preview", connectionId: backup.id },
          ...(strict ? [{ model: AGNES_MODEL, connectionId: agnes.id }] : []),
        ],
      });
      const caller = await createApiKey(name, "test-machine", [], {
        allowedConnections: [primary.id, backup.id, agnes.id],
      });
      let expected: string | null = null;
      if (mode === "strict-dead-pool" || mode === "strict-assigned") {
        const port = await proxyListener(t);
        const pool = await createProxyAndAssign(
          { name: `${name}-pool`, type: "http", host: "127.0.0.1", port },
          { scope: "combo", scopeId: created.id }
        );
        expected = `http://127.0.0.1:${port}`;
        t.after(async () => {
          await deleteProxyById(pool.proxy.id, { force: true });
        });
        if (mode === "strict-dead-pool") {
          // A dead requested combo assignment must not use a valid lower-tier global proxy.
          // Assign account scope instead to isolate rejection from the independently eligible backup.
          await deleteProxyById(pool.proxy.id, { force: true });
          const dead = await createProxyAndAssign(
            { name: `${name}-dead`, type: "http", host: "127.0.0.1", port },
            { scope: "account", scopeId: primary.id }
          );
          await updateProxy(dead.proxy.id, { status: "inactive" });
          const lower = await createProxyAndAssign(
            {
              name: `${name}-global`,
              type: "http",
              host: "127.0.0.1",
              port: await proxyListener(t),
            },
            { scope: "global", scopeId: null }
          );
          t.after(async () => {
            await deleteProxyById(dead.proxy.id, { force: true });
            await deleteProxyById(lower.proxy.id, { force: true });
          });
        }
      } else {
        const db = getDbInstance();
        const prepare = db.prepare.bind(db);
        t.mock.method(db, "prepare", (sql: string) => {
          const statement = prepare(sql);
          if (
            !sql.includes(
              "SELECT provider, proxy_enabled, per_key_proxy_enabled FROM provider_connections"
            )
          )
            return statement;
          const original = statement.get.bind(statement);
          return {
            ...statement,
            get(...args: unknown[]) {
              if (args[0] === primary.id)
                throw new Error("synthetic assigned proxy policy lookup failure");
              return original(...args);
            },
          };
        });
      }
      if (direct) {
        const previous = process.env.HTTPS_PROXY;
        process.env.HTTPS_PROXY = `http://127.0.0.1:${await proxyListener(t)}`;
        t.after(() => {
          if (previous === undefined) delete process.env.HTTPS_PROXY;
          else process.env.HTTPS_PROXY = previous;
        });
      }
      const primaryUrl =
        provider === "codex"
          ? "https://chatgpt.com/backend-api/codex/images/edits"
          : "https://api.openai.com/v1/images/edits";
      const backupUrl = "https://openrouter.ai/api/v1/images";
      const calls: string[] = [];
      const routes: unknown[] = [];
      t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
        calls.push(String(input));
        routes.push(resolveProxyForRequest(String(input)));
        return Response.json({ created: 123, data: [{ b64_json: "result" }] });
      });
      const response = await POST(
        new Request("http://localhost/v1/images/edits", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${caller.key}` },
          body: JSON.stringify({
            model: direct ? primaryModel : combo,
            prompt: PRIVATE_PROMPT,
            images: [REF],
          }),
        })
      );
      if (direct) {
        assert.equal(response.status, 503);
        assert.deepEqual(calls, []);
      } else if (mode === "strict-assigned") {
        assert.equal(response.status, 200);
        assert.deepEqual(calls, [primaryUrl]);
        assert.deepEqual(routes, [{ source: "context", proxyUrl: expected }]);
      } else {
        assert.equal(response.status, 200);
        assert.deepEqual(calls, [backupUrl]);
      }
    });
  }
}

for (const provider of ["codex", "openai"] as const) {
  for (const mode of ["active", "unavailable", "excluded"] as const) {
    test(`${provider} edit inside Agnes combo respects another covering combo proxy (${mode})`, async (t) => {
      const name = `cross-combo-${provider}-${mode}`;
      const primaryModel =
        provider === "codex" ? "codex/gpt-image-2.5-flare" : "openai/gpt-image-2";
      const primary = await createProviderConnection({
        provider,
        authType: "apikey",
        name,
        apiKey: `${name}-key`,
        isActive: true,
        testStatus: "active",
        providerSpecificData: {},
      });
      const agnes = await createProviderConnection({
        provider: "agnes",
        authType: "apikey",
        name: `${name}-agnes`,
        apiKey: `${name}-agnes-key`,
        isActive: true,
        testStatus: "active",
      });
      const other = await createCombo({
        name: `${name}-other`,
        strategy: "priority",
        models: [primaryModel],
      });
      const requested = `${name}-requested`;
      await createCombo({
        name: requested,
        strategy: "priority",
        models: [
          { model: primaryModel, connectionId: primary.id },
          { model: AGNES_MODEL, connectionId: agnes.id },
        ],
      });
      const { proxy } = await createProxyAndAssign(
        { name, type: "http", host: "127.0.0.1", port: await proxyListener(t) },
        { scope: "combo", scopeId: other.id }
      );
      t.after(async () => {
        await deleteProxyById(proxy.id, { force: true });
      });
      if (mode === "unavailable") await updateProxy(proxy.id, { status: "inactive" });
      if (mode === "excluded") {
        const previous = process.env.NO_PROXY;
        process.env.NO_PROXY = provider === "codex" ? "chatgpt.com" : "api.openai.com";
        t.after(() => {
          if (previous === undefined) delete process.env.NO_PROXY;
          else process.env.NO_PROXY = previous;
        });
      }
      const caller = await createApiKey(name, "test-machine", [], {
        allowedConnections: [primary.id, agnes.id],
      });
      const calls: Array<{ url: string; proxyUrl: string | null }> = [];
      t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
        const url = String(input);
        calls.push({ url, proxyUrl: resolveProxyForRequest(url).proxyUrl });
        return Response.json({ created: 123, data: [{ b64_json: "mock-image" }] });
      });
      const response = await POST(
        new Request("http://localhost/v1/images/edits", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${caller.key}` },
          body: JSON.stringify({ model: requested, prompt: PRIVATE_PROMPT, images: [REF] }),
        })
      );
      const primaryUrl =
        provider === "codex"
          ? "https://chatgpt.com/backend-api/codex/images/edits"
          : "https://api.openai.com/v1/images/edits";
      if (mode === "excluded") {
        assert.ok(!response.ok, "conflicting proxy policies must refuse this edit");
        assert.deepEqual(calls, []);
        return;
      }
      assert.equal(response.status, 200);
      if (mode === "unavailable") {
        assert.deepEqual(
          calls.map((c) => c.url),
          ["https://apihub.agnes-ai.com/v1/images/generations"]
        );
      } else {
        assert.deepEqual(calls, [{ url: primaryUrl, proxyUrl: `http://127.0.0.1:${proxy.port}` }]);
      }
    });
  }
}

for (const mode of ["connection-off", "global-off", "ordinary-null"] as const) {
  test(`Agnes proxy decision: ${mode} respects policy over ambient and environment proxy`, async (t) => {
    const { connection, request } = await scopedAgnesCaller(
      `agnes-direct-decision-${mode}`,
      AGNES_MODEL
    );
    const copy = request.clone();
    const previous = process.env.HTTPS_PROXY;
    const previousLower = process.env.https_proxy;
    const proxyUrl = `http://127.0.0.1:${await proxyListener(t)}`;
    const ambientUrl = `http://127.0.0.1:${await proxyListener(t)}`;
    process.env.HTTPS_PROXY = proxyUrl;
    delete process.env.https_proxy;
    t.after(() => {
      if (previous === undefined) delete process.env.HTTPS_PROXY;
      else process.env.HTTPS_PROXY = previous;
      if (previousLower === undefined) delete process.env.https_proxy;
      else process.env.https_proxy = previousLower;
    });
    if (mode === "connection-off")
      await updateProviderConnection(connection.id, { proxyEnabled: false });
    if (mode === "global-off") {
      const db = getDbInstance();
      db.prepare(
        "INSERT OR REPLACE INTO key_value(namespace,key,value) VALUES ('settings','proxyEnabled','false')"
      ).run();
      t.after(() =>
        db.prepare("DELETE FROM key_value WHERE namespace='settings' AND key='proxyEnabled'").run()
      );
    }
    const routes: unknown[] = [];
    t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
      routes.push(resolveProxyForRequest(String(input)));
      return Response.json({ created: 123, data: [{ b64_json: "result" }] });
    });
    assert.equal((await POST(request)).status, 200);
    const { runWithProxyContext } = await import("../../open-sse/utils/proxyFetch.ts");
    assert.equal(
      (await runWithProxyContext(ambientUrl, () => POST(copy), { noFastFail: true })).status,
      200
    );
    const route = { source: "env", proxyUrl };
    assert.deepEqual(routes, [route, route]);
  });
}

test("strict unassigned Agnes never uses global automatic proxy selection", async (t) => {
  const name = "agnes-no-unassigned-auto-selector";
  const { request } = await scopedAgnesCaller(name, AGNES_MODEL);
  const port = await proxyListener(t);
  const proxyUrl = `http://127.0.0.1:${port}`;
  const proxy = await createProxy({ name, type: "http", host: "127.0.0.1", port });
  t.after(async () => {
    await deleteProxyById(proxy.id, { force: true });
  });
  const { __setProxyFallbackTestHooks, clearProxyFallbackCache } =
    await import("../../open-sse/utils/proxyFallback.ts");
  let probes = 0;
  clearProxyFallbackCache();
  __setProxyFallbackTestHooks({
    getProxyCandidates: async () => [proxyUrl],
    testSingleProxy: async () => {
      probes++;
      return { ok: true, latencyMs: 1 };
    },
  });
  const old = process.env.PROXY_AUTO_SELECT_ENABLED;
  process.env.PROXY_AUTO_SELECT_ENABLED = "true";
  t.after(() => {
    __setProxyFallbackTestHooks(null);
    clearProxyFallbackCache();
    if (old === undefined) delete process.env.PROXY_AUTO_SELECT_ENABLED;
    else process.env.PROXY_AUTO_SELECT_ENABLED = old;
  });
  const routes: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    routes.push(resolveProxyForRequest(String(input)));
    return Response.json({ created: 123, data: [{ b64_json: "result" }] });
  });
  assert.equal((await POST(request)).status, 200);
  assert.equal(probes, 0);
  assert.notEqual((routes[0] as { source: string }).source, "context");
});

test("strict unassigned edit transport suppresses automatic proxy fallback even after a pre-send failure", async (t) => {
  const { runImageEditWithProxy } = await import("../../src/app/api/v1/images/edits/editProxy.ts");
  const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
  const { PROXY_FETCH_NO_REPLAY } =
    await import("../../open-sse/utils/proxyFetchTransportSupport.ts");
  const env = [
    "HTTPS_PROXY",
    "https_proxy",
    "HTTP_PROXY",
    "http_proxy",
    "ALL_PROXY",
    "all_proxy",
    "ENABLE_TLS_FINGERPRINT",
    "PROXY_AUTO_SELECT_ENABLED",
  ] as const;
  const old = Object.fromEntries(env.map((key) => [key, process.env[key]]));
  for (const key of env) delete process.env[key];
  process.env.PROXY_AUTO_SELECT_ENABLED = "true";
  process.env.ENABLE_TLS_FINGERPRINT = "false";
  t.after(() => {
    for (const key of env) {
      if (old[key] === undefined) delete process.env[key];
      else process.env[key] = old[key];
    }
  });
  let looked = 0,
    attempts = 0;
  const result = await runImageEditWithProxy(
    null,
    () =>
      proxyFetch(
        "https://apihub.agnes-ai.com/v1/images/generations",
        {
          method: "POST",
          body: "test",
          [PROXY_FETCH_NO_REPLAY]: true,
        } as RequestInit,
        {
          undiciFetch: async () => {
            attempts++;
            if (attempts <= 2)
              throw Object.assign(new TypeError("fetch failed"), {
                cause: Object.assign(new Error("ENOTFOUND"), { code: "ENOTFOUND" }),
              });
            return new Response("unexpected automatic proxy");
          },
          nativeFetch: async () => new Response("native"),
          findWorkingProxy: async () => {
            looked++;
            return "http://127.0.0.1:9";
          },
        }
      ),
    true
  );
  assert.ok(result instanceof Response);
  assert.equal(await result.text(), "native");
  assert.equal(looked, 0);
  assert.equal(attempts, 2);
});

for (const provider of ["codex", "openai"] as const) {
  for (const strict of [false, true]) {
    const name = `${provider}-explicit-off-${strict ? "strict" : "legacy"}`;
    test(`${name}: shared adapter preserves environment proxy when configured proxy is disabled`, async (t) => {
      const primaryModel =
        provider === "codex" ? "codex/gpt-image-2.5-flare" : "openai/gpt-image-2";
      const conn = await createProviderConnection({
        provider,
        authType: "apikey",
        name,
        apiKey: `${name}-key`,
        isActive: true,
        testStatus: "active",
        providerSpecificData: {},
      });
      await updateProviderConnection(conn.id, { proxyEnabled: false });
      const agnes = await createProviderConnection({
        provider: "agnes",
        authType: "apikey",
        name: `${name}-agnes`,
        apiKey: `${name}-agnes-key`,
        isActive: true,
        testStatus: "active",
      });
      const combo = `${name}-combo`;
      await createCombo({
        name: combo,
        strategy: "priority",
        models: [
          { model: primaryModel, connectionId: conn.id },
          ...(strict ? [{ model: AGNES_MODEL, connectionId: agnes.id }] : []),
        ],
      });
      const caller = await createApiKey(name, "test-machine", [], {
        allowedConnections: [conn.id, agnes.id],
      });
      const proxyUrl = `http://127.0.0.1:${await proxyListener(t)}`;
      const envUrl = `http://127.0.0.1:${await proxyListener(t)}`;
      const previous = process.env.HTTPS_PROXY;
      const previousLower = process.env.https_proxy;
      process.env.HTTPS_PROXY = envUrl;
      delete process.env.https_proxy;
      t.after(() => {
        if (previous === undefined) delete process.env.HTTPS_PROXY;
        else process.env.HTTPS_PROXY = previous;
        if (previousLower === undefined) delete process.env.https_proxy;
        else process.env.https_proxy = previousLower;
      });
      const routes: unknown[] = [];
      const primaryUrl =
        provider === "codex"
          ? "https://chatgpt.com/backend-api/codex/images/edits"
          : "https://api.openai.com/v1/images/edits";
      t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
        assert.equal(String(input), primaryUrl);
        routes.push(resolveProxyForRequest(String(input)));
        return Response.json({ created: 123, data: [{ b64_json: "result" }] });
      });
      const send = (model: string) =>
        POST(
          new Request("http://localhost/v1/images/edits", {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${caller.key}` },
            body: JSON.stringify({ model, prompt: PRIVATE_PROMPT, images: [REF] }),
          })
        );
      const { runWithProxyContext } = await import("../../open-sse/utils/proxyFetch.ts");
      const res = await runWithProxyContext(proxyUrl, () => send(combo), { noFastFail: true });
      assert.equal(res.status, 200);
      assert.deepEqual(routes, [{ source: "env", proxyUrl: envUrl }]);
      if (provider === "openai" && !strict) {
        routes.length = 0;
        const direct = await runWithProxyContext(proxyUrl, () => send(primaryModel), {
          noFastFail: true,
        });
        assert.equal(direct.status, 200);
        assert.deepEqual(routes, [{ source: "env", proxyUrl: envUrl }]);
      }
    });
  }
}

for (const combo of [false, true]) {
  const route = combo ? "combo" : "direct";

  test(`Agnes ${route} delivers completed edits despite recovery write failure`, async (t) => {
    const name = `agnes-recovery-write-failure-${route}`;
    const { connection, request } = await scopedAgnesCaller(name, combo ? name : AGNES_MODEL);
    await updateProviderConnection(connection.id, {
      lastError: "previous transient failure",
      lastErrorAt: "2020-01-01T00:00:00.000Z",
    });
    const db = getDbInstance();
    const trigger = `test_recovery_failure_${route}`;
    db.exec(`CREATE TRIGGER ${trigger} BEFORE UPDATE OF last_error ON provider_connections
      WHEN OLD.id = '${connection.id}' AND OLD.last_error IS NOT NULL AND NEW.last_error IS NULL
      BEGIN SELECT RAISE(ABORT, 'synthetic recovery write failure'); END;`);
    t.after(() => db.exec(`DROP TRIGGER IF EXISTS ${trigger}`));
    const fetch = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ created: 123, data: [{ b64_json: "completed-edit" }] })
    );
    const response = await POST(request);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).data[0].b64_json, "completed-edit");
    assert.equal(fetch.mock.callCount(), 1);
  });

  for (const concurrent of [false, true]) {
    test(`Agnes ${route} recovery ${concurrent ? "preserves newer errors" : "clears the observed error"}`, async (t) => {
      const name = `agnes-recovery-state-${route}-${concurrent}`;
      const { connection, request } = await scopedAgnesCaller(name, combo ? name : AGNES_MODEL);
      await updateProviderConnection(connection.id, {
        lastError: "previous transient failure",
        lastErrorAt: "2020-01-01T00:00:00.000Z",
      });
      const db = getDbInstance();
      t.mock.method(globalThis, "fetch", async () => {
        if (concurrent) {
          db.prepare(
            "UPDATE provider_connections SET last_error = ?, last_error_at = ?, rate_limited_until = ? WHERE id = ?"
          ).run(
            "newer failure",
            "2026-01-01T00:00:00.000Z",
            "2099-01-01T00:00:00.000Z",
            connection.id
          );
        }
        return Response.json({ created: 123, data: [{ b64_json: "completed-edit" }] });
      });
      const response = await POST(request);
      assert.equal(response.status, 200);
      assert.equal((await response.json()).data[0].b64_json, "completed-edit");
      const current = db
        .prepare(
          "SELECT last_error, last_error_at, rate_limited_until FROM provider_connections WHERE id = ?"
        )
        .get(connection.id) as Record<string, unknown>;
      assert.equal(current.last_error, concurrent ? "newer failure" : null);
      assert.equal(current.rate_limited_until, concurrent ? "2099-01-01T00:00:00.000Z" : null);
    });
  }

  test(`Agnes ${route} preserves both identical reference slots`, async (t) => {
    const name = `agnes-repeated-reference-${route}`;
    const model = combo ? name : AGNES_MODEL;
    const { request } = await scopedAgnesCaller(name, model);
    const duplicateRequest = new Request(request.url, {
      method: "POST",
      headers: request.headers,
      body: JSON.stringify({ model, prompt: PRIVATE_PROMPT, images: [REF, REF] }),
    });
    let refs: unknown;
    const fetch = t.mock.method(
      globalThis,
      "fetch",
      async (_input: RequestInfo | URL, init?: RequestInit) => {
        refs = JSON.parse(String(init?.body)).extra_body.image;
        return Response.json({ created: 123, data: [{ b64_json: "completed-edit" }] });
      }
    );
    const response = await POST(duplicateRequest);
    assert.equal(response.status, 200);
    assert.deepEqual(refs, [REF, REF]);
    assert.equal(fetch.mock.callCount(), 1);
  });
}
