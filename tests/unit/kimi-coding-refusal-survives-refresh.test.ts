import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kimi-refusal-refresh-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
delete process.env.JWT_SECRET;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");
const { getAccessToken, getConnectionRefreshMutexStatus } =
  await import("../../open-sse/services/tokenRefresh.ts");
const { clearAccountError } = await import("../../src/sse/services/auth.ts");
const { checkConnection } = await import("../../src/lib/tokenHealthCheck.ts");
const { persistOAuthConnection } = await import("../../src/lib/oauth/connectionPersistence.ts");
const refreshRoute = await import("../../src/app/api/providers/[id]/refresh/route.ts");
const testRoute = await import("../../src/app/api/providers/[id]/test/route.ts");

type Row = Record<string, unknown>;

const originalFetch = globalThis.fetch;
const REFUSAL = {
  testStatus: "banned",
  isActive: false,
  lastError: "Your account has been terminated.",
  lastErrorType: "forbidden",
  errorCode: "403",
};
const RENEWED = { accessToken: "token-new", refreshToken: "refresh-new", expiresIn: 3600 };

let logins = 0;

async function login(provider = "kimi-coding", expiresInMs = 60 * 60 * 1000): Promise<string> {
  const expiresAt = new Date(Date.now() + expiresInMs).toISOString();
  logins += 1;
  const row = (await providersDb.createProviderConnection({
    provider,
    authType: "oauth",
    name: "login",
    email: "login@example.invalid",
    accessToken: `token-old-${logins}`,
    // One token per login: a renewal already done for a token is reused.
    refreshToken: `refresh-old-${logins}`,
    expiresAt,
    tokenExpiresAt: expiresAt,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  return row.id;
}

const read = async (id: string) => (await providersDb.getProviderConnectionById(id)) as Row;

function assertRefused(row: Row, testStatus = "banned") {
  assert.equal(row.testStatus, testStatus);
  assert.equal(row.isActive, false);
  assert.equal(row.lastError, REFUSAL.lastError);
  assert.equal(row.lastErrorType, REFUSAL.lastErrorType);
  assert.equal(String(row.errorCode), REFUSAL.errorCode);
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("a renewed token is saved and the Kimi refusal stays", async () => {
  for (const testStatus of ["banned", "deactivated"]) {
    const id = await login();
    await providersDb.updateProviderConnection(id, { ...REFUSAL, testStatus });

    // The request path passes the status explicitly, the other callers leave it out.
    for (const extra of [{}, { testStatus: "active" }]) {
      assert.equal(await updateProviderCredentials(id, { ...RENEWED, ...extra }), true);
      const row = await read(id);
      assert.equal(row.accessToken, "token-new");
      assert.equal(row.refreshToken, "refresh-new");
      assertRefused(row, testStatus);
    }
    await providersDb.deleteProviderConnection(id);
  }
});

test("the refresh button and a passing connection test do not lift the refusal", async () => {
  const id = await login();
  await providersDb.updateProviderConnection(id, REFUSAL);
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = input instanceof Request ? input.url : String(input);
    return /oauth\/token/.test(url)
      ? Response.json({
          access_token: "token-new",
          refresh_token: "refresh-new",
          expires_in: 3600,
        })
      : Response.json({ data: [{ id: "k3" }] });
  }) as typeof fetch;

  const response = await refreshRoute.POST(
    new Request(`http://localhost/api/providers/${id}/refresh`, { method: "POST" }),
    { params: Promise.resolve({ id }) }
  );
  assert.equal(response.status, 200);
  assert.equal((await read(id)).accessToken, "token-new");
  assertRefused(await read(id));

  await testRoute.testSingleConnection(id, undefined, {
    allowLocalRuntimeProbe: false,
    allowLocalSpawn: false,
  });
  const row = await read(id);
  assert.equal(row.testStatus, "banned");
  assert.equal(row.isActive, false);
});

test("a refusal that lands during the background refresh stays", async () => {
  const id = await login("kimi-coding", 30_000);
  let renewals = 0;
  globalThis.fetch = (async () => {
    renewals += 1;
    await providersDb.updateProviderConnection(id, REFUSAL);
    return Response.json({
      access_token: "token-new",
      refresh_token: "refresh-new",
      expires_in: 3600,
    });
  }) as typeof fetch;

  await checkConnection(await read(id));
  assert.equal(renewals, 1);
  const row = await read(id);
  assert.equal(row.accessToken, "token-new");
  assertRefused(row);
});

test("a refusal that lands during a background refresh that fails stays", async () => {
  const failures: Record<string, () => Response> = {
    "token server error": () => new Response("unavailable", { status: 503 }),
    "network failure": () => {
      throw new TypeError("fetch failed");
    },
    "refresh token rejected": () => Response.json({ error: "invalid_grant" }, { status: 400 }),
  };
  for (const testStatus of ["active", "expired"]) {
    for (const [name, fail] of Object.entries(failures)) {
      const id = await login("kimi-coding", 30_000);
      await providersDb.updateProviderConnection(id, { testStatus });
      let renewals = 0;
      globalThis.fetch = (async () => {
        renewals += 1;
        await providersDb.updateProviderConnection(id, REFUSAL);
        return fail();
      }) as typeof fetch;

      await checkConnection(await read(id));
      assert.ok(renewals > 0, `${testStatus}, ${name}: the renewal ran`);
      const row = await read(id);
      assert.ok(row.lastHealthCheckAt, `${testStatus}, ${name}: the failure was recorded`);
      assertRefused(row);
      await providersDb.deleteProviderConnection(id);
    }
  }
});

test(
  "a background refresh that shares a renewal already in flight does not lift the refusal",
  { timeout: 60_000 },
  async () => {
    const id = await login("kimi-coding", 30_000);
    const before = await read(id);
    let release = () => {};
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });
    let renewals = 0;
    globalThis.fetch = (async () => {
      renewals += 1;
      await held;
      return Response.json({
        access_token: "token-new",
        refresh_token: "refresh-new",
        expires_in: 3600,
      });
    }) as typeof fetch;

    // The first caller does not save the token, so the write under test is the background one.
    const first = getAccessToken(
      "kimi-coding",
      { connectionId: id, refreshToken: before.refreshToken, accessToken: before.accessToken },
      null
    );
    const background = checkConnection(before);
    while (!getConnectionRefreshMutexStatus()[id]?.waiters) {
      await new Promise((resolve) => setImmediate(resolve));
    }
    await providersDb.updateProviderConnection(id, REFUSAL);
    release();
    await Promise.all([first, background]);

    assert.equal(renewals, 1);
    const row = await read(id);
    assert.equal(row.accessToken, "token-new");
    assertRefused(row);
  }
);

test("a late success with an older error does not lift the refusal", async () => {
  const id = await login();
  await providersDb.updateProviderConnection(id, REFUSAL);
  await clearAccountError(id, { testStatus: "active", lastError: "older error" });
  assertRefused(await read(id));
});

test("a new sign-in lifts the refusal", async () => {
  const id = await login();
  await providersDb.updateProviderConnection(id, REFUSAL);
  await persistOAuthConnection("kimi-coding", { email: "login@example.invalid", ...RENEWED });
  const row = await read(id);
  assert.equal(row.testStatus, "active");
  assert.equal(row.isActive, true);
  assert.equal(row.lastError ?? null, null);
});

test("other states and other providers are cleared by a refresh as before", async () => {
  for (const [provider, testStatus] of [
    ["kimi-coding", "expired"],
    ["kimi-coding", "unavailable"],
    ["claude", "banned"],
  ]) {
    const id = await login(provider);
    await providersDb.updateProviderConnection(id, { ...REFUSAL, testStatus });
    await updateProviderCredentials(id, RENEWED);
    const refreshed = await read(id);
    assert.equal(refreshed.testStatus, "active", `${provider} ${testStatus}`);
    assert.equal(refreshed.lastError ?? null, null);

    await providersDb.updateProviderConnection(id, { ...REFUSAL, testStatus });
    await clearAccountError(id, { testStatus });
    assert.equal((await read(id)).testStatus, "active", `${provider} ${testStatus}`);
    await providersDb.deleteProviderConnection(id);
  }
});
