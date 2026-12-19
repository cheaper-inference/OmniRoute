import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { setImmediate } from "node:timers/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { inspect } from "node:util";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { dir, cleanup } = createTempDataDir("omniroute-stencil-refresh-");
test.after(cleanup);

// Static imports would let the gateway capture the caller's DATA_DIR before test isolation.
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { requestStencilGrant } = await import("../../open-sse/services/stencilOAuth.ts");
const { proxyFetch, runCommittedWithProxyContext } =
  await import("../../open-sse/utils/proxyFetch.ts");
const { getAccessToken, supportsTokenRefresh } =
  await import("../../open-sse/services/tokenRefresh.ts");
const { STENCIL_CONFIG } = await import("../../src/lib/oauth/constants/oauth.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");
const { testOAuthConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");

const TOKEN_URL = "https://auth.stencil.so/oauth/token";
const MODELS_URL = "https://cloud.stencil.so/v1/models";
const FIXTURE_TOKEN_PREFIX = "fixture-stencil-";
const OLD_ACCESS = `${FIXTURE_TOKEN_PREFIX}old-access`;
const OLD_REFRESH = `${FIXTURE_TOKEN_PREFIX}old-refresh:+/=&`;
const ACCESS = `${FIXTURE_TOKEN_PREFIX}new-access`;
const ROTATED_REFRESH = `${FIXTURE_TOKEN_PREFIX}rotated-refresh`;
const TOKEN_RESPONSE = { access_token: ACCESS, expires_in: 600, token_type: "Bearer" };

function mockFetch(t: TestContext, respond: () => Response | Promise<Response>): Request[] {
  const requests: Request[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    requests.push(new Request(input, init));
    return respond();
  });
  return requests;
}

function captureLogs() {
  const entries: unknown[][] = [];
  const record = (...args: unknown[]) => {
    entries.push(args);
  };
  return {
    log: { debug: record, info: record, warn: record, error: record },
    assertNoTokens() {
      const output = inspect(entries, {
        depth: null,
        maxArrayLength: null,
        maxStringLength: null,
      });
      assert.ok(!output.includes(FIXTURE_TOKEN_PREFIX), "refresh logs exposed a credential");
    },
  };
}

test("Stencil refresh uses a form-encoded public-client grant and retains an omitted refresh token", async (t) => {
  const requests = mockFetch(t, () => Response.json(TOKEN_RESPONSE));
  const { log, assertNoTokens } = captureLogs();
  assert.equal(supportsTokenRefresh("stencil"), true);
  assert.equal(supportsTokenRefresh("omp-pass"), true);

  const result = await getAccessToken(
    "stencil",
    { accessToken: OLD_ACCESS, refreshToken: OLD_REFRESH },
    log
  );

  assert.partialDeepStrictEqual(result, {
    accessToken: ACCESS,
    refreshToken: OLD_REFRESH,
    expiresIn: 600,
  });
  assert.equal(requests.length, 1);
  const [request] = requests;
  assert.equal(request.url, TOKEN_URL);
  assert.equal(request.method, "POST");
  assert.equal(request.redirect, "error", "never resend the grant to a redirected endpoint");
  assert.match(
    request.headers.get("content-type") ?? "",
    /^application\/x-www-form-urlencoded(?:;|$)/i
  );
  assert.equal(request.headers.get("authorization"), null);
  assert.ok(STENCIL_CONFIG.clientId, "Stencil OAuth requires a public client ID");
  const form = new URLSearchParams(await request.text());
  assert.deepEqual([...form].sort(), [
    ["client_id", STENCIL_CONFIG.clientId],
    ["grant_type", "refresh_token"],
    ["refresh_token", OLD_REFRESH],
  ]);
  assertNoTokens();
});

for (const grant of [
  {
    grant_type: "authorization_code",
    code: "fixture-code",
    code_verifier: "v".repeat(43),
    redirect_uri: "http://127.0.0.1:54547/callback",
  },
  { grant_type: "refresh_token", refresh_token: OLD_REFRESH },
] as const) {
  test(`Stencil does not replay ${grant.grant_type} after a lost relay response`, async (t) => {
    const flag = "PROXY_STRICT_POST_REPLAY_ENABLED";
    const previous = process.env[flag];
    process.env[flag] = "false";
    t.after(() => {
      if (previous === undefined) delete process.env[flag];
      else process.env[flag] = previous;
    });
    let sends = 0;
    const send = async () => {
      sends++;
      throw Object.assign(new Error("fetch failed"), { code: "UND_ERR_SOCKET" });
    };
    t.mock.method(globalThis, "fetch", (url: string, init: RequestInit) =>
      proxyFetch(url, init, { undiciFetch: send, nativeFetch: send })
    );
    const result = await runCommittedWithProxyContext(
      { type: "vercel", host: "relay.example.invalid", relayAuth: "synthetic-relay" },
      () => requestStencilGrant(grant)
    );
    assert.equal(result, null);
    assert.equal(sends, 1, "the issuer may already have consumed the grant");
  });
}

test("the OMP Pass executor returns the rotated Stencil credentials", async (t) => {
  const executor = await getExecutor("omp-pass");
  const requests = mockFetch(t, () =>
    Response.json({ ...TOKEN_RESPONSE, refresh_token: ROTATED_REFRESH })
  );
  const { log, assertNoTokens } = captureLogs();

  const result = await executor.refreshCredentials(
    { refreshToken: `${OLD_REFRESH}-executor` },
    log
  );

  assert.partialDeepStrictEqual(result, {
    accessToken: ACCESS,
    refreshToken: ROTATED_REFRESH,
    expiresIn: 600,
  });
  assert.deepEqual(
    requests.map(({ url, method }) => [url, method]),
    [[TOKEN_URL, "POST"]]
  );
  assertNoTokens();
});

test("the Stencil executor does not submit API-key credentials to the OAuth token endpoint", async (t) => {
  const executor = await getExecutor("stencil");
  const requests = mockFetch(t, () => Response.json(TOKEN_RESPONSE));
  const { log, assertNoTokens } = captureLogs();

  await executor.refreshCredentials({ apiKey: `${FIXTURE_TOKEN_PREFIX}api-key` }, log);

  assert.equal(requests.length, 0);
  assertNoTokens();
});

test("Stencil treats invalid_grant as terminal without logging reflected credentials", async (t) => {
  const refreshToken = `${OLD_REFRESH}-rejected`;
  const requests = mockFetch(t, () =>
    Response.json(
      { error: "invalid_grant", error_description: `Rejected ${refreshToken}` },
      { status: 400 }
    )
  );
  const { log, assertNoTokens } = captureLogs();

  assert.deepEqual(await getAccessToken("stencil", { refreshToken }, log), {
    error: "unrecoverable_refresh_error",
    code: "invalid_grant",
  });
  assert.equal(requests.length, 1);
  assertNoTokens();
});

test("Stencil treats an explicit 401 token revocation as terminal", async (t) => {
  mockFetch(t, () => Response.json({ error: "token_revoked" }, { status: 401 }));
  const result = await getAccessToken("omp-pass", { refreshToken: `${OLD_REFRESH}-revoked` }, null);
  assert.deepEqual(result, {
    error: "unrecoverable_refresh_error",
    code: "invalid_grant",
  });
});

const unusableResponses: [string, (refreshToken: string) => Response][] = [
  [
    "a transport error",
    (refreshToken) => {
      throw new Error(`Upstream failed for ${refreshToken}`);
    },
  ],
  ["a rejected client ID", () => Response.json({ error: "invalid_client" }, { status: 401 })],
  ["an unclassified HTTP 401", () => new Response(null, { status: 401 })],
  ["a malformed client request", () => Response.json({ error: "invalid_request" }, { status: 401 })],
  ["HTTP 503 even with a token-shaped body", () => Response.json(TOKEN_RESPONSE, { status: 503 })],
  [
    "an OAuth temporarily_unavailable error",
    () => Response.json({ error: "temporarily_unavailable" }, { status: 400 }),
  ],
  [
    "a non-JSON failure echoing credentials",
    (refreshToken) => new Response(`Upstream failed for ${refreshToken}`, { status: 502 }),
  ],
  ["plain text invalid_grant", () => new Response("invalid_grant", { status: 400 })],
  ["non-JSON success", () => new Response("<html>unavailable</html>")],
  ["an absent access token", () => Response.json({ expires_in: 600, token_type: "Bearer" })],
  ["a blank access token", () => Response.json({ ...TOKEN_RESPONSE, access_token: " " })],
  ["a non-string access token", () => Response.json({ ...TOKEN_RESPONSE, access_token: 42 })],
  ["an empty refresh token", () => Response.json({ ...TOKEN_RESPONSE, refresh_token: "" })],
  ["a null refresh token", () => Response.json({ ...TOKEN_RESPONSE, refresh_token: null })],
  ["an absent expiry", () => Response.json({ access_token: ACCESS, token_type: "Bearer" })],
  ["a zero expiry", () => Response.json({ ...TOKEN_RESPONSE, expires_in: 0 })],
  ["a negative expiry", () => Response.json({ ...TOKEN_RESPONSE, expires_in: -1 })],
  ["a fractional expiry", () => Response.json({ ...TOKEN_RESPONSE, expires_in: 0.5 })],
  ["a numeric string expiry", () => Response.json({ ...TOKEN_RESPONSE, expires_in: "600" })],
  ["an absent token type", () => Response.json({ access_token: ACCESS, expires_in: 600 })],
  ["a non-Bearer token type", () => Response.json({ ...TOKEN_RESPONSE, token_type: "Basic" })],
];

for (const [index, [scenario, respond]] of unusableResponses.entries()) {
  test(`Stencil returns no refreshed credentials for ${scenario}`, async (t) => {
    const refreshToken = `${OLD_REFRESH}-failure-${index}`;
    const requests = mockFetch(t, () => respond(refreshToken));
    const { log, assertNoTokens } = captureLogs();

    assert.equal(await getAccessToken("stencil", { refreshToken }, log), null);
    assert.equal(requests.length, 1);
    assertNoTokens();
  });
}

for (const status of [200, 401]) {
  test(`Stencil OAuth connection check uses the non-inference models endpoint (HTTP ${status})`, async (t) => {
    const requests = mockFetch(t, () =>
      Response.json(status === 200 ? { data: [] } : { error: "unauthorized" }, { status })
    );

    const result = await testOAuthConnection(
      {
        provider: "stencil",
        authType: "oauth",
        accessToken: OLD_ACCESS,
        refreshToken: OLD_REFRESH,
        expiresAt: new Date(Date.now() + 60 * 60_000).toISOString(),
      },
      5000
    );

    assert.equal(result.valid, status === 200);
    assert.equal(result.refreshed, false);
    assert.equal(requests.length, 1, "the probe must not call inference or rotate a current token");
    const [request] = requests;
    assert.equal(request.url, MODELS_URL);
    assert.equal(request.method, "GET");
    assert.equal(request.headers.get("authorization"), `Bearer ${OLD_ACCESS}`);
    assert.equal(request.body, null);
  });
}

test("without storage encryption a pending rotation survives cache expiry only in memory", async (t) => {
  const original = process.env.STORAGE_ENCRYPTION_KEY;
  delete process.env.STORAGE_ENCRYPTION_KEY;
  t.after(() => {
    if (original !== undefined) process.env.STORAGE_ENCRYPTION_KEY = original;
  });
  const credentials = { accessToken: OLD_ACCESS, refreshToken: `${OLD_REFRESH}-memory` };
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    providerSpecificData: { accountId: "memory-recovery" },
    ...credentials,
  });
  const connectionId = String(row.id);
  const calls = mockFetch(t, () => Response.json({ ...TOKEN_RESPONSE, refresh_token: ROTATED_REFRESH }));
  const { log, assertNoTokens } = captureLogs();
  await assert.rejects(
    getAccessToken("stencil", { ...credentials, connectionId }, log, null, async () => {
      throw new Error("credential store unavailable");
    })
  );
  assert.equal(existsSync(join(dir, "stencil-rotations")), false);
  const later = Date.now() + 120_000;
  t.mock.method(Date, "now", () => later);
  await getAccessToken("omp-pass", { ...credentials, connectionId }, log, null, async (tokens) => {
    await updateProviderCredentials(connectionId, tokens);
  });
  assert.equal(calls.length, 1);
  assert.equal((await getProviderConnectionById(connectionId)).refreshToken, ROTATED_REFRESH);
  assertNoTokens();
});

test("a non-discovery refresh leader cannot write through a newer Stencil sign-in", async (t) => {
  const credentials = { accessToken: OLD_ACCESS, refreshToken: `${OLD_REFRESH}-old-leader` };
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    name: "Shared refresh",
    providerSpecificData: { accountId: "shared-leader" },
    ...credentials,
  });
  const id = String(row.id);
  const reconnected = { accessToken: "login-access", refreshToken: "login-refresh" };
  mockFetch(t, async () => {
    await updateProviderConnection(id, reconnected, { relogin: true });
    return Response.json({ ...TOKEN_RESPONSE, refresh_token: ROTATED_REFRESH });
  });

  await assert.rejects(
    getAccessToken("stencil", { ...credentials, connectionId: id }, null, null, async (tokens) => {
      await updateProviderConnection(id, tokens);
    })
  );
  assert.partialDeepStrictEqual(await getProviderConnectionById(id), reconnected);
});

test("concurrent Stencil refreshes of one connection use one grant and persist one rotation", async (t) => {
  const credentials = {
    accessToken: OLD_ACCESS,
    refreshToken: `${OLD_REFRESH}-concurrent`,
    expiresAt: new Date(0).toISOString(),
  };
  const connection = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    name: "Stencil OAuth refresh test",
    email: "refresh-test@example.test",
    ...credentials,
  });
  const requests = mockFetch(t, async () => {
    await setImmediate();
    return Response.json({ ...TOKEN_RESPONSE, refresh_token: ROTATED_REFRESH });
  });
  const { log, assertNoTokens } = captureLogs();
  let persistenceCalls = 0;
  const refresh = async () => {
    const result = await getAccessToken(
      "stencil",
      { ...credentials, connectionId: connection.id },
      log,
      null,
      async (tokens) => {
        persistenceCalls++;
        await setImmediate();
        assert.equal(await updateProviderCredentials(connection.id, tokens), true);
      }
    );
    // Every waiter must see the committed credentials as soon as its refresh completes.
    const stored = await getProviderConnectionById(connection.id);
    assert.partialDeepStrictEqual(stored, { accessToken: ACCESS, refreshToken: ROTATED_REFRESH });
    return result;
  };

  const results = await Promise.all([refresh(), refresh()]);

  assert.equal(requests.length, 1);
  assert.equal(persistenceCalls, 1);
  for (const result of results) {
    assert.partialDeepStrictEqual(result, { accessToken: ACCESS, refreshToken: ROTATED_REFRESH });
  }
  assertNoTokens();
});
