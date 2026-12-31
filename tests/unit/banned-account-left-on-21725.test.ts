import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ban-left-on-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
delete process.env.JWT_SECRET;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { isBanDisabled } = await import("../../src/lib/providers/operatorDisable.ts");
const { writeRefusedAccountStatus } = await import("../../src/shared/utils/terminalStatus.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");
const { clearAccountError } = await import("../../src/sse/services/auth.ts");
const { persistOAuthConnection } = await import("../../src/lib/oauth/connectionPersistence.ts");
const { persistCursorConnection } =
  await import("../../src/lib/oauth/services/persistCursorConnection.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const providerByIdRoute = await import("../../src/app/api/providers/[id]/route.ts");
const dailyCheckIn = await import("../../src/lib/db/dailyCheckIn.ts");

type Row = Record<string, unknown>;

const originalFetch = globalThis.fetch;
const REASON = "Your account has been deactivated.";
const RENEWED = { accessToken: "token-new", refreshToken: "refresh-new", expiresIn: 3600 };

const read = async (id: string) => (await providersDb.getProviderConnectionById(id)) as Row;

/** An account the upstream refused. By default the setting is off, so it stays switched on. */
async function refused(
  provider: string,
  {
    autoDisable = false,
    backoffLevel = 0,
    ...extra
  }: Row & { autoDisable?: boolean; backoffLevel?: number } = {}
): Promise<string> {
  await settingsDb.updateSettings({ autoDisableBannedAccounts: autoDisable });
  const later = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const row = (await providersDb.createProviderConnection({
    provider,
    authType: "oauth",
    name: "refused",
    email: "refused@example.invalid",
    accessToken: "token-old",
    refreshToken: "refresh-old",
    expiresAt: later,
    tokenExpiresAt: later,
    isActive: true,
    testStatus: "active",
    ...extra,
  })) as { id: string };
  if (backoffLevel > 0) await providersDb.updateProviderConnection(row.id, { backoffLevel });
  await writeRefusedAccountStatus(
    row.id,
    {
      testStatus: "banned",
      lastError: REASON,
      errorCode: "401",
      lastErrorType: "account_deactivated",
    },
    "production"
  );
  return row.id;
}

async function assertStillRefused(id: string, after: string) {
  const row = await read(id);
  assert.equal(row.testStatus, "banned", after);
  assert.equal(row.isActive, true, after);
  assert.equal(row.lastError, REASON, after);
  assert.equal(row.rateLimitedUntil ?? null, null, after);
  assert.equal(isBanDisabled(row), true, after);
}

async function assertBackInRouting(id: string) {
  const row = await read(id);
  assert.equal(row.testStatus, "active");
  assert.equal(row.isActive, true);
  assert.equal(row.lastError ?? null, null);
  assert.equal(isBanDisabled(row), false);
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

test("a renewed token is saved and the account stays out of routing", async () => {
  const id = await refused("claude");
  assert.equal(await updateProviderCredentials(id, RENEWED), true);
  await assertStillRefused(id, "token renewal");
  const row = await read(id);
  assert.equal(row.accessToken, "token-new");
  assert.equal(row.refreshToken, "refresh-new");
});

test("no automatic status write brings the account back", async () => {
  const id = await refused("claude");
  await clearAccountError(id, { testStatus: "unavailable" });
  await assertStillRefused(id, "late success");
  for (const testStatus of ["active", "error", "unavailable", "expired", "credits_exhausted"]) {
    await providersDb.updateProviderConnection(id, {
      testStatus,
      lastError: "something else",
      rateLimitedUntil: new Date(Date.now() + 30_000).toISOString(),
    });
    await assertStillRefused(id, testStatus);
  }
});

test("a backoff reset decided before the refusal does not bring the account back", async () => {
  const id = await refused("claude", { backoffLevel: 3 });
  await providersDb.resetConnectionBackoff(id);
  await assertStillRefused(id, "backoff reset");
});

test("metadata read before the refusal does not remove its mark", async () => {
  const id = await refused("claude");
  await providersDb.updateProviderConnection(id, { providerSpecificData: { tag: "kept" } });
  await assertStillRefused(id, "metadata write");
  assert.equal(((await read(id)).providerSpecificData as Row).tag, "kept");
});

test("a connection test that fails keeps the refusal and one that passes lifts it", async () => {
  const id = await refused("openai", { authType: "apikey", apiKey: "sk-test", email: null });
  globalThis.fetch = (async () =>
    Response.json({ error: { message: "try again later" } }, { status: 500 })) as typeof fetch;
  assert.equal((await testSingleConnection(id)).valid, false);
  await assertStillRefused(id, "failed connection test");

  globalThis.fetch = (async () => Response.json({ data: [{ id: "gpt-4o" }] })) as typeof fetch;
  assert.equal((await testSingleConnection(id)).valid, true);
  await assertBackInRouting(id);
});

for (const provider of ["openai", "kimi-coding-apikey"]) {
  test(`${provider}: a new key saved in the dashboard lifts the refusal`, async () => {
    const id = await refused(provider, { authType: "apikey", apiKey: "sk-old", email: null });
    const response = await providerByIdRoute.PUT(
      new Request(`http://localhost/api/providers/${id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ apiKey: "sk-new", testStatus: "active", lastError: null }),
      }),
      { params: Promise.resolve({ id }) }
    );
    assert.equal(response.status, 200);
    await assertBackInRouting(id);
  });
}

test("a new sign-in lifts the refusal", async () => {
  const claude = await refused("claude");
  await persistOAuthConnection("claude", { email: "refused@example.invalid", ...RENEWED });
  await assertBackInRouting(claude);

  const cursor = await refused("cursor", { providerSpecificData: { accountId: "user-1" } });
  await persistCursorConnection({
    accessToken: "token-new",
    refreshToken: "refresh-new",
    expiresAt: new Date(Date.now() + 3_600_000),
    accountId: "user-1",
    authMethod: "deep_control",
  } as Parameters<typeof persistCursorConnection>[0]);
  await assertBackInRouting(cursor);
});

test("an account the setting switched off is renewed as before", async () => {
  const id = await refused("claude", { autoDisable: true });
  assert.equal((await read(id)).isActive, false);
  await updateProviderCredentials(id, RENEWED);
  const row = await read(id);
  assert.equal(row.testStatus, "active");
  assert.equal(row.isActive, false);
});

test("a refusal that lands during the daily check-in stops the claim", async () => {
  const id = await refused("codebuddy-cn");
  dailyCheckIn.setDailyCheckInEnabled("codebuddy-cn", true);
  const day = dailyCheckIn.dailyCheckInDay();
  assert.equal(dailyCheckIn.maySendDailyCheckIn(id, "codebuddy-cn", day), false);
  assert.equal(dailyCheckIn.reserveDailyCheckIn(id, "codebuddy-cn", day), false);
});
