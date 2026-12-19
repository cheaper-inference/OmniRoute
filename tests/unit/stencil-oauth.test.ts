import assert from "node:assert/strict";
import dns from "node:dns";
import test, { type TestContext } from "node:test";
import { setImmediate as nextTurn } from "node:timers/promises";
import { createTempDataDir } from "../_setup/tempDataDir.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { generateCodeChallenge } from "../../src/lib/oauth/utils/pkce.ts";

const { cleanup } = createTempDataDir("omniroute-stencil-oauth-");
process.env.JWT_SECRET = "synthetic-stencil-session";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-stencil-storage";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
// OAuth, DB and management auth capture the test profile at module load.
const route = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");
const { setProxyForLevel, updateSettings } = await import("../../src/lib/db/settings.ts");
const { __setProxyHealthTcpCheckForTesting, invalidateProxyHealth } =
  await import("../../src/lib/proxyHealth.ts");
const { hasAmbientProxyContext, resolveProxyForRequest } =
  await import("../../open-sse/utils/proxyFetch.ts");
const {
  getProviderConnectionById,
  getProviderConnections,
  createProviderConnection,
  deleteProviderConnection,
  updateProviderConnection,
} = await import("../../src/lib/db/providers.ts");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { persistOAuthConnection } = await import("../../src/lib/oauth/connectionPersistence.ts");
const { GET: discover } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { STENCIL_CONFIG } = await import("../../src/lib/oauth/constants/oauth.ts");
const { connectionMatchesProviderCard } =
  await import("../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts");
const { isManagedProviderConnectionId } = await import("../../src/lib/providers/catalog.ts");
await updateSettings({ requireLogin: true, password: "synthetic-configured-password-hash" });
test.after(cleanup);

const base = "http://localhost/api/oauth/stencil";
const redirectUri = "http://127.0.0.1:24561/callback";
const params = (action: string) => ({ params: Promise.resolve({ action, provider: "stencil" }) });
async function authorize(query: Record<string, string> = {}) {
  return route.GET(
    await makeManagementSessionRequest(`${base}/authorize?${new URLSearchParams(query)}`),
    params("authorize")
  );
}
async function attempt(connectionId?: string) {
  const response = await authorize({
    redirect_uri: redirectUri,
    ...(connectionId && { connectionId }),
  });
  assert.equal(response.status, 200);
  const { codeVerifier, state } = await response.json();
  return { code: "fixture-code", codeVerifier, state, redirectUri, connectionId };
}
async function exchange(body: Record<string, unknown>) {
  return route.POST(
    await makeManagementSessionRequest(`${base}/exchange`, { method: "POST", body }),
    params("exchange")
  );
}

const grant = {
  access_token: "fixture-access",
  refresh_token: "fixture-refresh",
  token_type: "Bearer",
  expires_in: 3600,
  id_token: "unused-private-token",
};
function mockIssuer(t: TestContext, sub: string, beforeGrant?: () => Promise<void>) {
  const calls: Request[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push(new Request(url, init));
    switch (String(url)) {
      case "https://auth.stencil.so/oauth/token":
        if (beforeGrant) await beforeGrant();
        return Response.json(grant);
      case "https://auth.stencil.so/oauth/userinfo":
        return Response.json({
          sub,
          email: "same@example.invalid",
          name: "Test account",
          privateClaim: "private-profile",
        });
      case "https://cloud.stencil.so/v1/models":
        return Response.json({
          data: [{ id: "openai/new-pass-model", capabilities: ["streaming"] }],
        });
      default:
        throw new Error("Unexpected provider request");
    }
  });
  return calls;
}

test("the OAuth provider card keeps existing key rows visible and admits new ones", () => {
  assert.ok(isManagedProviderConnectionId("stencil"));
  for (const authType of ["apikey", "api_key", "oauth"]) {
    assert.ok(connectionMatchesProviderCard({ provider: "stencil", authType }, "stencil", "oauth"));
  }
});

test("only management sessions can start Stencil sign-in and only IPv4 loopback callbacks are issued", async () => {
  assert.equal(
    (await route.GET(new Request(`${base}/authorize`), params("authorize"))).status,
    401
  );
  for (const url of [
    "https://example.invalid/callback",
    "http://127.0.0.1:123/callback?x=1",
    "http://127.0.0.1:8080/other",
    "http://127.0.0.1:65536/callback",
  ]) {
    assert.equal((await authorize({ redirect_uri: url })).status, 400);
  }
  const response = await authorize();
  assert.equal(response.headers.get("cache-control"), "no-store");
  const data = await response.json();
  const url = new URL(data.authUrl);
  assert.equal(url.origin + url.pathname, "https://auth.stencil.so/oauth/authorize");
  assert.equal(url.searchParams.get("client_id"), STENCIL_CONFIG.clientId);
  assert.equal(url.searchParams.get("response_type"), "code");
  assert.equal(url.searchParams.get("scope"), "openid profile email offline_access");
  assert.equal(url.searchParams.get("redirect_uri"), "http://127.0.0.1:54547/callback");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(url.searchParams.get("code_challenge"), generateCodeChallenge(data.codeVerifier));
  assert.ok(data.state && data.state === url.searchParams.get("state"));
  assert.ok(!data.authUrl.includes(data.codeVerifier));
});

test("rejects swapped verifier, state, callback, reauth target and expired attempts before any request", async (t) => {
  const calls = mockIssuer(t, "not-used");
  const first = await attempt();
  const second = await attempt();
  for (const change of [
    { state: undefined },
    { state: second.state },
    { codeVerifier: second.codeVerifier },
    { redirectUri: "http://127.0.0.1:9999/callback" },
    { connectionId: "another-row" },
  ]) {
    assert.equal((await exchange({ ...first, ...change })).status, 400);
  }
  const now = Date.now();
  t.mock.method(Date, "now", () => now + 11 * 60_000);
  assert.equal((await exchange(first)).status, 400);
  assert.equal(calls.length, 0);
});

test("one authorized code creates one credential usable for discovery and all inference wires", async (t) => {
  const calls = mockIssuer(t, "primary");
  const body = await attempt();
  const responses = await Promise.all([exchange(body), exchange(body)]);
  assert.deepEqual(responses.map((r) => r.status).sort(), [200, 400]);
  const result = await responses.find((r) => r.ok)!.json();
  assert.equal(result.success, true);
  assert.doesNotMatch(JSON.stringify(result), /fixture-|private-|accessToken|refreshToken|idToken/);
  const stored = await getProviderConnectionById(result.connection.id);
  assert.equal(stored.authType, "oauth");
  assert.equal(stored.accessToken, grant.access_token);
  assert.equal(stored.refreshToken, grant.refresh_token);
  assert.equal(stored.tokenExpiresAt, stored.expiresAt);
  assert.ok(Date.parse(stored.expiresAt) > Date.now() + 3500_000);
  assert.equal(stored.providerSpecificData.accountId, "primary");
  assert.equal(stored.email, "same@example.invalid");
  assert.doesNotMatch(JSON.stringify(stored), /private-profile|unused-private-token/);
  assert.equal(calls.length, 2);
  const [token, userinfo] = calls;
  assert.equal(token.method, "POST");
  assert.equal(token.redirect, "error");
  assert.match(token.headers.get("content-type")!, /^application\/x-www-form-urlencoded/);
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await token.text())), {
    client_id: STENCIL_CONFIG.clientId,
    grant_type: "authorization_code",
    code: body.code,
    redirect_uri: redirectUri,
    code_verifier: body.codeVerifier,
  });
  assert.equal(userinfo.headers.get("authorization"), "Bearer fixture-access");
  assert.equal(userinfo.redirect, "error");
  const executor = await getExecutor("stencil");
  for (const model of [
    "anthropic/claude-sonnet-5-5",
    "openai/gpt-6.3-astra",
    "google/gemini-4-neon",
  ]) {
    assert.equal(
      executor.buildHeaders(stored, true, null, model).Authorization,
      "Bearer fixture-access"
    );
  }
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const models = await discover(
    new Request(`http://localhost/api/providers/${stored.id}/models?refresh=true`),
    { params: { id: stored.id } }
  );
  assert.equal((await models.json()).source, "api");
  assert.equal(calls.at(-1)?.headers.get("authorization"), "Bearer fixture-access");
});

test("a delayed Stencil code exchange keeps its grant despite a negative proxy health probe", async (t) => {
  const proxy = { type: "http", host: "127.0.0.1", port: 18081 };
  const fallbackFlag = "OMNIROUTE_CONTROL_PLANE_PROXY_DIRECT_FALLBACK";
  const previousFallback = process.env[fallbackFlag];
  process.env[fallbackFlag] = "false";
  __setProxyHealthTcpCheckForTesting(async () => false);
  t.after(async () => {
    __setProxyHealthTcpCheckForTesting(null);
    invalidateProxyHealth(`http://${proxy.host}:${proxy.port}`);
    if (previousFallback === undefined) delete process.env[fallbackFlag];
    else process.env[fallbackFlag] = previousFallback;
    await setProxyForLevel("provider", "stencil", null);
  });
  await setProxyForLevel("provider", "stencil", proxy);

  let proxied = false;
  const calls = mockIssuer(t, "slow-proxy", async () => {
    proxied = hasAmbientProxyContext();
    // Let a raced probe finish before the already-dispatched grant returns.
    await nextTurn();
  });
  const response = await exchange(await attempt());
  await nextTurn();
  assert.equal(response.status, 200);
  assert.equal(proxied, true);
  const { connection } = await response.json();
  const stored = await getProviderConnectionById(connection.id);
  assert.equal(stored?.refreshToken, grant.refresh_token);
  assert.deepEqual(
    calls.map((call) => call.url),
    ["https://auth.stencil.so/oauth/token", "https://auth.stencil.so/oauth/userinfo"]
  );
});

test("an expired sign-in rotates before importing models and stores the new pair", async (t) => {
  const expired = new Date(Date.now() - 60_000).toISOString();
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    providerSpecificData: { accountId: "expired" },
    accessToken: "expired-access",
    refreshToken: "old-to-rotate",
    expiresAt: expired,
    tokenExpiresAt: expired,
  });
  const calls = mockIssuer(t, "expired");
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const response = await discover(
    new Request(`http://localhost/api/providers/${row.id}/models?refresh=true`),
    { params: { id: row.id } }
  );
  assert.equal((await response.json()).source, "api");
  assert.deepEqual(
    calls.map((c) => c.url),
    ["https://auth.stencil.so/oauth/token", "https://cloud.stencil.so/v1/models"]
  );
  assert.equal(calls[1].headers.get("authorization"), "Bearer fixture-access");
  const saved = await getProviderConnectionById(String(row.id));
  assert.equal(saved.accessToken, grant.access_token);
  assert.equal(saved.refreshToken, grant.refresh_token);
  assert.ok(Date.parse(saved.expiresAt) > Date.now());
});

test("sign-in distinguishes subjects sharing an email and cannot replace an API key or another account", async (t) => {
  const key = await createProviderConnection({
    provider: "stencil",
    name: "Personal",
    authType: "apikey",
    apiKey: "fixture-key",
  });
  assert.equal((await authorize({ connectionId: String(key.id) })).status, 400);
  mockIssuer(t, "other");
  const first = await (await exchange(await attempt())).json();
  const second = await (await exchange(await attempt())).json();
  assert.equal(first.connection.id, second.connection.id);
  const stored = await getProviderConnectionById(first.connection.id);
  assert.equal(stored.providerSpecificData.accountId, "other");
  const relogin = await exchange(await attempt(first.connection.id));
  assert.equal(relogin.status, 200);
  assert.equal((await relogin.json()).connection.id, first.connection.id);
  const mismatch = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    email: "same@example.invalid",
    providerSpecificData: { accountId: "unrelated" },
    accessToken: "untouched",
  });
  assert.notEqual(first.connection.id, mismatch.id);
  assert.equal((await exchange(await attempt(String(mismatch.id)))).status, 400);
  assert.equal((await getProviderConnectionById(String(mismatch.id))).accessToken, "untouched");
  assert.equal((await getProviderConnectionById(String(key.id))).apiKey, "fixture-key");
});

test("targeted Stencil reconnect cannot recreate a connection deleted after lookup", async () => {
  const subject = { accountId: "deleted-on-reconnect" };
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    providerSpecificData: subject,
    accessToken: "before-delete",
  });
  const id = String(row.id);
  // Warm the list cache so reconnect takes a snapshot before deletion commits.
  await getProviderConnections({ provider: "stencil" });
  const reconnect = persistOAuthConnection(
    "stencil",
    { providerSpecificData: subject, accessToken: "after-delete", refreshToken: "new-grant" },
    id
  );
  await Promise.all([assert.rejects(reconnect), deleteProviderConnection(id)]);
  const remaining = await getProviderConnections({ provider: "stencil" });
  assert.ok(!remaining.some((r) => r.providerSpecificData?.accountId === subject.accountId));
});

async function expiredStencilConnection(accountId: string) {
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    providerSpecificData: { accountId },
    accessToken: `expired-${accountId}`,
    refreshToken: `refresh-${accountId}`,
    expiresAt: "2020-01-01T00:00:00.000Z",
  });
  return String(row.id);
}

async function syncModels(id: string) {
  const response = await discover(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: { id } }
  );
  assert.equal(response.status, 200);
  return response.json();
}

for (const authType of ["oauth", "apikey"]) {
  test(`Stencil ${authType} discovery uses the account proxy instead of the provider proxy`, async (t) => {
    const row = await createProviderConnection({
      provider: "stencil",
      authType,
      name: `Account proxy ${authType}`,
      proxyEnabled: true,
      ...(authType === "oauth"
        ? { accessToken: "current-access", providerSpecificData: { accountId: "account-proxy" } }
        : { apiKey: "account-key" }),
    });
    const id = String(row.id);
    const proxy = { type: "http", host: "127.0.0.1", port: 18082 };
    __setProxyHealthTcpCheckForTesting(async () => true);
    t.after(async () => {
      __setProxyHealthTcpCheckForTesting(null);
      await setProxyForLevel("key", id, null);
      await setProxyForLevel("provider", "stencil", null);
    });
    await setProxyForLevel("provider", "stencil", { ...proxy, port: 18083 });
    await setProxyForLevel("key", id, proxy);
    t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
    const routes: string[] = [];
    t.mock.method(globalThis, "fetch", async (url: string) => {
      const route = resolveProxyForRequest(String(url));
      routes.push(route.proxyUrl ? new URL(route.proxyUrl).port : route.source);
      if (String(url) === "https://auth.stencil.so/oauth/token") return Response.json(grant);
      return Response.json({ data: [{ id: "openai/test", capabilities: ["streaming"] }] });
    });
    assert.equal((await syncModels(id)).source, "api");
    assert.deepEqual(routes, ["18082"]);
    await updateProviderConnection(id, {
      proxyEnabled: false,
      ...(authType === "oauth"
        ? { expiresAt: "2020-01-01T00:00:00.000Z", refreshToken: "proxy-off-refresh" }
        : {}),
    });
    assert.equal((await syncModels(id)).source, "api");
    assert.deepEqual(
      routes,
      authType === "oauth" ? ["18082", "direct", "direct"] : ["18082", "direct"]
    );
  });
}

test("an older discovery refresh cannot overwrite a same-account Stencil reconnect", async (t) => {
  const accountId = "reconnected";
  const id = await expiredStencilConnection(accountId);
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const calls = mockIssuer(t, accountId, async () => {
    // Reconnect commits while the previous grant is still in flight.
    await persistOAuthConnection(
      "stencil",
      {
        providerSpecificData: { accountId },
        accessToken: "reconnected-access",
        refreshToken: "reconnected-refresh",
        expiresIn: 3600,
      },
      id
    );
  });

  const result = await syncModels(id);
  const stored = await getProviderConnectionById(id);
  assert.equal(stored.accessToken, "reconnected-access");
  assert.equal(stored.refreshToken, "reconnected-refresh");
  assert.equal(result.degraded, true);
  assert.deepEqual(
    calls.map((call) => call.url),
    ["https://auth.stencil.so/oauth/token"]
  );
});

for (const transient of [true, false]) {
  test(`Stencil discovery ${transient ? "recovers from a transient" : "degrades on persistent"} rotation write failure`, async (t) => {
    const id = await expiredStencilConnection(transient ? "transient" : "persistent");
    const calls = mockIssuer(t, "unused");
    t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
    const db = getDbInstance();
    const prepare = db.prepare.bind(db);
    let failures = 0;
    const fault = t.mock.method(db, "prepare", (sql: string) => {
      if (
        /UPDATE\s+provider_connections\s+SET/i.test(sql) &&
        sql.includes("access_token") &&
        (!transient || !failures)
      ) {
        failures++;
        throw new Error("fixture private write failure");
      }
      return prepare(sql);
    });
    const results = await Promise.all([syncModels(id), syncModels(id)]);
    fault.mock.restore();
    assert.ok(failures > 0);
    if (transient) {
      for (const result of results) assert.equal(result.source, "api");
    } else {
      for (const result of results) assert.equal(result.degraded, true);
      assert.doesNotMatch(JSON.stringify(results), /fixture private|fixture-access|fixture-refresh/);
      assert.equal(calls.length, 1, "do not send uncommitted credentials to the models endpoint");
      assert.equal((await syncModels(id)).source, "api", "recover from the cached rotation");
    }
    const stored = await getProviderConnectionById(id);
    assert.equal(stored.accessToken, grant.access_token);
    assert.equal(stored.refreshToken, grant.refresh_token);
    const grants = calls.filter((call) => call.url === "https://auth.stencil.so/oauth/token");
    assert.equal(grants.length, 1);
    for (const request of calls.slice(1)) {
      assert.equal(request.url, "https://cloud.stencil.so/v1/models");
      assert.equal(request.headers.get("authorization"), `Bearer ${grant.access_token}`);
    }
  });
}

test("invalid grants and missing account identities fail without reflecting token or upstream detail", async (t) => {
  const replies = [
    new Response("private-upstream-detail", { status: 400 }),
    Response.json({ ...grant, refresh_token: undefined }),
    Response.json(grant),
    Response.json({ email: "private-profile" }),
  ];
  t.mock.method(globalThis, "fetch", async () => replies.shift());
  for (let i = 0; i < 3; i++) {
    const response = await exchange(await attempt());
    assert.equal(response.status, 400);
    assert.doesNotMatch(await response.text(), /fixture-|private-/);
  }
  assert.equal(replies.length, 0);
});
