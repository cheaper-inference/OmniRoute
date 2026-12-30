import test from "node:test";
import assert from "node:assert/strict";
import {
  getAccessToken,
  runWithCasGuard,
  getCasGuardStats,
  _resetCasGuardStats,
  _clearTokenRotationMap,
} from "../../open-sse/services/tokenRefresh.ts";

// #4038: the per-connection mutex makes [refresh + persist] atomic for ONE connection,
// but a THIRD writer (sibling request / HealthCheck / replica) can land a fresher
// refresh_token rotation between our staleness read and our persist. Overwriting it
// reverts the sibling's rotation → the next caller loads a now-consumed token → Auth0
// revokes the whole family (the 1352× claude invalidation storm). The CAS guard
// re-reads the row right before persisting and SKIPS the write when the row's
// refresh_token has rotated past the one we presented.

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { checkConnection } = await import("../../src/lib/tokenHealthCheck.ts");
const { buildOAuthTokenUpdate, OAUTH_RELOGIN_UPDATE_OPTS } =
  await import("../../src/lib/oauth/connectionPersistence.ts");
test.after(() => core.resetDbInstance());

const silentLog = { info() {}, warn() {}, error() {} };

// Mock the Anthropic token endpoint so claude's refresh succeeds without a network call.
function withMockedRefresh<T>(newRefreshToken: string, fn: () => Promise<T>): Promise<T> {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        access_token: "NEW_ACCESS_TOKEN",
        refresh_token: newRefreshToken,
        expires_in: 3600,
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    )) as never;
  return fn().finally(() => {
    globalThis.fetch = realFetch;
  });
}

test("#4038 CAS guard SKIPS the persist when a concurrent writer rotated the refresh_token", async () => {
  _resetCasGuardStats();
  _clearTokenRotationMap();
  let persisted = false;
  const onPersist = async () => {
    persisted = true;
  };

  const result = await withMockedRefresh("ROTATED_BY_US", () =>
    runWithCasGuard(
      // The row's CURRENT refresh_token is NOT the one we presented (R0): a sibling
      // already rotated it to R_CONCURRENT while our network refresh was in flight.
      { expectedRefreshToken: "R0", reread: async () => "R_CONCURRENT" },
      () =>
        getAccessToken(
          "claude",
          { refreshToken: "R0", connectionId: "conn-cas-skip" },
          silentLog,
          null,
          onPersist
        )
    )
  );

  assert.equal(persisted, false, "persist MUST be skipped when the row was rotated concurrently");
  assert.equal(getCasGuardStats().skipped, 1, "the skip must be counted");
  assert.ok(result?.accessToken, "caller still receives the freshly-issued access token");
});

test("#4038 CAS guard PERSISTS when the row is unchanged (no concurrent rotation)", async () => {
  _resetCasGuardStats();
  _clearTokenRotationMap();
  let persisted = false;
  const onPersist = async () => {
    persisted = true;
  };

  await withMockedRefresh("NEW_REFRESH_TOKEN", () =>
    runWithCasGuard(
      // The row still holds R0 — the exact token we presented — so our persist is safe.
      { expectedRefreshToken: "R0", reread: async () => "R0" },
      () =>
        getAccessToken(
          "claude",
          { refreshToken: "R0", connectionId: "conn-cas-pass" },
          silentLog,
          null,
          onPersist
        )
    )
  );

  assert.equal(persisted, true, "persist MUST run when the row still holds the presented token");
  assert.equal(getCasGuardStats().persisted, 1, "the pass must be counted");
});

test("#4038 no CAS guard ⇒ persist always runs (opt-in; zero behavior change)", async () => {
  _resetCasGuardStats();
  _clearTokenRotationMap();
  let persisted = false;
  const onPersist = async () => {
    persisted = true;
  };

  await withMockedRefresh("NEW_REFRESH_TOKEN", () =>
    getAccessToken(
      "claude",
      { refreshToken: "R0", connectionId: "conn-no-guard" },
      silentLog,
      null,
      onPersist
    )
  );

  assert.equal(persisted, true, "without a guard the persist always runs (unchanged behavior)");
  assert.equal(getCasGuardStats().skipped, 0, "no guard ⇒ nothing skipped");
});

test("a failed refresh in one process does not erase the login another process is saving", async () => {
  const connection = (await providersDb.createProviderConnection({
    provider: "cline",
    authType: "oauth",
    email: "two-processes@example.test",
    accessToken: "old-access",
    refreshToken: "refresh-old",
  })) as { id: string };
  // The other process lost the race for the single-use token: its health check clears the field.
  await providersDb.updateProviderConnection(connection.id, {
    refreshToken: null,
    testStatus: "expired",
    lastErrorType: "invalid_grant",
    lastErrorSource: "oauth",
  });

  const saved = await providersDb.updateProviderConnection(
    connection.id,
    { accessToken: "new-access", refreshToken: "refresh-new", testStatus: "active" },
    { expectedRefreshToken: "refresh-old" }
  );

  assert.equal(saved?.refreshToken, "refresh-new");
  const stored = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(stored?.refreshToken, "refresh-new");
  assert.equal(stored?.accessToken, "new-access");
});

test("a login that was replaced by one without a refresh token is still kept", async () => {
  const connection = (await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    email: "new-sign-in@example.test",
    accessToken: "old-access",
    refreshToken: "refresh-old",
  })) as { id: string };
  await providersDb.updateProviderConnection(connection.id, {
    accessToken: "setup-token-access",
    refreshToken: null,
    testStatus: "active",
  });

  const late = await providersDb.updateProviderConnection(
    connection.id,
    { accessToken: "late-access", refreshToken: "refresh-late" },
    { expectedRefreshToken: "refresh-old" }
  );

  assert.equal(late, null);
  const stored = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(stored?.accessToken, "setup-token-access");
});

test("the login is saved after a real health check lost the race and cleared the token", async () => {
  const expired = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const connection = (await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    email: "real-health-check@example.test",
    accessToken: "old-access",
    refreshToken: "refresh-old",
    expiresAt: expired,
    tokenExpiresAt: expired,
    healthCheckInterval: 60,
    isActive: true,
    testStatus: "active",
  })) as { id: string };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ error: "invalid_grant" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  try {
    await checkConnection({ ...connection, lastHealthCheckAt: expired });
  } finally {
    globalThis.fetch = originalFetch;
  }
  const cleared = await providersDb.getProviderConnectionById(connection.id);
  assert.ok(!cleared?.refreshToken, "the health check cleared the token");
  assert.equal(cleared?.testStatus, "expired");
  assert.equal(cleared?.lastErrorSource, "oauth");

  await providersDb.updateProviderConnection(
    connection.id,
    { accessToken: "new-access", refreshToken: "refresh-new", testStatus: "active" },
    { expectedRefreshToken: "refresh-old" }
  );

  const stored = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(stored?.refreshToken, "refresh-new");
  assert.equal(stored?.accessToken, "new-access");
});

/** Sign in again without a refresh token, mark it expired, then save a late refresh of the old login. */
async function saveLateRefreshOver(provider: string, expiredFields: Record<string, unknown>) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "oauth",
    email: `${provider}-${Object.keys(expiredFields).length}@example.test`,
    accessToken: "old-access",
    refreshToken: "refresh-old",
  })) as { id: string };
  await providersDb.updateProviderConnection(
    connection.id,
    buildOAuthTokenUpdate({ accessToken: "new-sign-in-access", refreshToken: null }, null),
    OAUTH_RELOGIN_UPDATE_OPTS
  );
  await providersDb.updateProviderConnection(connection.id, {
    testStatus: "expired",
    ...expiredFields,
  });

  const late = await providersDb.updateProviderConnection(
    connection.id,
    { accessToken: "late-access", refreshToken: "refresh-late", testStatus: "active" },
    { expectedRefreshToken: "refresh-old" }
  );
  return { late, stored: await providersDb.getProviderConnectionById(connection.id) };
}

// A request that still held the old refresh token failed: it writes only these two fields.
for (const provider of ["claude", "grok-cli", "cline"]) {
  test(`a new ${provider} sign-in without a refresh token survives a failed request of the old login`, async () => {
    const { late, stored } = await saveLateRefreshOver(provider, { isActive: false });
    assert.equal(late, null);
    assert.equal(stored?.accessToken, "new-sign-in-access");
  });
}

// The health check also writes source "oauth" when a sign-in without a refresh token expires.
for (const provider of ["claude", "grok-cli"]) {
  test(`a new ${provider} sign-in without a refresh token survives the health check marking it expired`, async () => {
    const { late, stored } = await saveLateRefreshOver(provider, {
      lastErrorType: "no_refresh_token",
      lastErrorSource: "oauth",
      errorCode: "no_refresh_token",
    });
    assert.equal(late, null);
    assert.equal(stored?.accessToken, "new-sign-in-access");
  });
}
