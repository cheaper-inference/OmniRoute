import assert from "node:assert/strict";
import { createServer } from "node:net";
import test, { type TestContext } from "node:test";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to an isolated temp directory");
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET ||= "stored-response-proxy-test";
process.env.NO_PROXY = "";
process.env.no_proxy = "";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
const { recordPersistentResponse } = await import("../../src/lib/db/persistentResponses.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getSsoIdentity, provisionSsoIdentity } = await import("../../src/lib/db/ssoIdentities.ts");
const { cancelPersistentResponse, retrievePersistentResponse } =
  await import("../../src/lib/responses/persistentLifecycle.ts");
const { getSyntheticApiKeyIds } = await import("../../src/shared/constants/apiKeyIdentities.ts");
const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
const { GET, POST } = await import("../../src/app/api/v1/responses/[...path]/route.ts");

test.after(() => {
  resetDbInstance();
});

let sequence = 0;

async function keptByProvider(ownerKeyId = "anonymous:local") {
  const responseId = `resp_proxy_${++sequence}`;
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: responseId,
    // The same key would return the connection of the previous test, with its proxy.
    apiKey: `test-${responseId}`,
    providerSpecificData: { baseUrl: "https://kept.example.test/v1" },
  });
  recordPersistentResponse({
    responseId,
    ownerKeyId,
    provider: "openai",
    connectionId: String(connection.id),
    model: "gpt-4.1",
    transport: "openai-responses",
    persistentMode: false,
    status: "in_progress",
  });
  return { responseId, connectionId: String(connection.id) };
}

async function assignProxy(t: TestContext, connectionId: string) {
  const server = createServer((socket) => socket.end());
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  const { proxy } = await createProxyAndAssign(
    { name: `proxy-${address.port}`, type: "http", host: "127.0.0.1", port: address.port },
    { scope: "account", scopeId: connectionId }
  );
  return { id: proxy.id, url: `http://127.0.0.1:${address.port}` };
}

function watchFetch(t: TestContext) {
  const used: Array<string | null> = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    used.push(resolveProxyForRequest(String(input)).proxyUrl ?? null);
    return Response.json({ object: "response", status: "completed", output: [] });
  });
  return used;
}

const ACTIONS = {
  retrieve: (id: string, headers = {}) =>
    GET(new Request(`http://localhost/v1/responses/${id}`, { headers })),
  cancel: (id: string, headers = {}) =>
    POST(new Request(`http://localhost/v1/responses/${id}/cancel`, { method: "POST", headers })),
};

/** Turn on the proxy of each API key, for the whole server and for one connection. */
async function enableKeyProxies(t: TestContext, connectionId: string) {
  await updateProviderConnection(connectionId, { perKeyProxyEnabled: true });
  await updateSettings({ perKeyProxyEnabled: true });
  t.after(() => updateSettings({ perKeyProxyEnabled: false }));
}

const OWNERS_WITHOUT_STORED_KEY = [
  "anonymous:local",
  "dashboard:session",
  "sso:unknown-user",
  ...getSyntheticApiKeyIds(),
];

const BY_OWNER = { retrieve: retrievePersistentResponse, cancel: cancelPersistentResponse };

for (const [action, call] of Object.entries(BY_OWNER)) {
  for (const owner of OWNERS_WITHOUT_STORED_KEY) {
    test(`${action} works for ${owner}, which has no stored API key, when keys have proxies`, async (t) => {
      const { responseId, connectionId } = await keptByProvider(owner);
      await enableKeyProxies(t, connectionId);
      const used = watchFetch(t);
      assert.equal((await call(responseId, owner)).status, 200);
      const proxy = await assignProxy(t, connectionId);
      assert.equal((await call(responseId, owner)).status, 200);
      assert.deepEqual(used, [null, proxy.url]);
    });
  }

  test(`${action} uses the proxy of the API key behind a single sign-on user`, async (t) => {
    const oid = `user-${action}`;
    await provisionSsoIdentity({ oid, tenantId: "t", upn: oid, displayName: oid, keyGroupIds: [] });
    const keyId = getSsoIdentity(oid)?.apiKeyId;
    assert.ok(keyId);
    const { responseId, connectionId } = await keptByProvider(`sso:${oid}`);
    await enableKeyProxies(t, connectionId);
    const keyProxy = await assignProxy(t, (await keptByProvider()).connectionId);
    await updateApiKeyPermissions(keyId, { proxyId: keyProxy.id });
    const used = watchFetch(t);
    assert.equal((await call(responseId, `sso:${oid}`)).status, 200);
    assert.deepEqual(used, [keyProxy.url]);
  });
}

for (const [action, call] of Object.entries(ACTIONS)) {
  test(`${action} uses the proxy assigned to the connection of the response`, async (t) => {
    const { responseId, connectionId } = await keptByProvider();
    const proxy = await assignProxy(t, connectionId);
    const used = watchFetch(t);
    assert.equal((await call(responseId)).status, 200);
    assert.deepEqual(used, [proxy.url]);
  });

  test(`${action} stops when the assigned proxy is inactive`, async (t) => {
    const { responseId, connectionId } = await keptByProvider();
    const proxy = await assignProxy(t, connectionId);
    await updateProxy(proxy.id, { status: "inactive" });
    const used = watchFetch(t);
    assert.equal((await call(responseId)).status, 503);
    assert.deepEqual(used, []);
  });

  test(`${action} uses the proxy of the API key that created the response`, async (t) => {
    const key = await createApiKey(`key-${action}`, "machine-1");
    const { responseId, connectionId } = await keptByProvider(key.id);
    const proxy = await assignProxy(t, connectionId);
    const keyProxy = await assignProxy(t, (await keptByProvider()).connectionId);
    await updateApiKeyPermissions(key.id, { proxyId: keyProxy.id });
    await updateProviderConnection(connectionId, { perKeyProxyEnabled: true });
    t.after(() => updateSettings({ perKeyProxyEnabled: false }));

    const used = watchFetch(t);
    const headers = { authorization: `Bearer ${key.key}` };
    for (const [enabled, expected] of [
      [false, proxy.url],
      [true, keyProxy.url],
    ] as const) {
      await updateSettings({ perKeyProxyEnabled: enabled });
      assert.equal((await call(responseId, headers)).status, 200);
      assert.equal(used.at(-1), expected);
    }
  });

  test(`${action} works with the key of the environment when keys have proxies`, async (t) => {
    process.env.OMNIROUTE_API_KEY = "test-environment-key";
    t.after(() => delete process.env.OMNIROUTE_API_KEY);
    const { responseId, connectionId } = await keptByProvider("env-key");
    await enableKeyProxies(t, connectionId);
    const used = watchFetch(t);
    const headers = { authorization: "Bearer test-environment-key" };
    assert.equal((await call(responseId, headers)).status, 200);
    assert.deepEqual(used, [null]);
  });

  test(`${action} goes direct when the connection has no proxy`, async (t) => {
    const { responseId } = await keptByProvider();
    const used = watchFetch(t);
    assert.equal((await call(responseId)).status, 200);
    assert.deepEqual(used, [null]);
  });
}
