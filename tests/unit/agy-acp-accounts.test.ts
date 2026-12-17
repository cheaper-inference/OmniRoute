/**
 * agyAcpAccounts.ts — the row a finished `agy acp --login` leaves behind.
 *
 * An ACP connection is a pointer, not a credential: the transport marker and
 * the account home, and no token anywhere in the database. These tests pin that
 * shape and the two refusals that keep one account from ending up with two rows
 * that route to different places.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-acp-accounts-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.AGY_CLI_ACCOUNTS_DIR = path.join(TEST_DATA_DIR, "agy-homes");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { persistAgyAcpConnection, persistAgyAcpOAuthConnection, syncAgyAccountTier } =
  await import("../../src/lib/oauth/utils/agyAcpAccounts.ts");
const { canServeAgyAcpModel } = await import("../../open-sse/services/agyAcpEligibility.ts");
const { resolvePlanValue, normalizePlanTier } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");
const { AgyAuthFileError } = await import("../../src/lib/oauth/utils/agyAuthImport.ts");
const { homeIdOfAuth, homeOf } = await import("../../open-sse/services/agyCliPlatform.ts");

const HOME_ID = "abcdef0123456789";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function isAgyError(code: string, status: number) {
  return (error: unknown) =>
    error instanceof AgyAuthFileError && error.code === code && error.status === status;
}

test("creates a connection that points at the account home and holds no token", async () => {
  const connection = await persistAgyAcpConnection({
    homeId: HOME_ID,
    email: "second@example.test",
  });

  assert.equal(connection.provider, "agy-acp");
  assert.equal(connection.email, "second@example.test");
  // No credential of any kind: the CLI keeps the sign-in in the account home.
  assert.ok(!connection.accessToken);
  assert.ok(!connection.refreshToken);
  const specific = connection.providerSpecificData as Record<string, unknown>;
  assert.equal(specific.transport, "acp");
  assert.equal(specific.agyHome, HOME_ID);
  assert.equal(specific.authMethod, "acp-login");
  assert.equal(specific.agyStorage, "file");

  // The row reads back from the database with the transport intact: the resolver
  // chooses ACP from this field, so losing it would silently route over HTTP.
  const stored = await providersDb.getProviderConnectionById(connection.id as string);
  const storedSpecific = stored?.providerSpecificData as Record<string, unknown>;
  assert.equal(storedSpecific.transport, "acp");
  assert.equal(storedSpecific.agyHome, HOME_ID);
});

test("local onboarding reads the signed-in tier without sending a model prompt", async () => {
  const { withTransport } = await import("./agy-acp-fake.ts");
  await withTransport("account-tier", async ({ fake, log }) => {
    const row = await persistAgyAcpOAuthConnection({
      tokenData: { email: "onboarding@example.test" },
      binary: fake.path,
    });
    const data = row.providerSpecificData as Record<string, unknown>;
    assert.equal(data.agyTier, "Paid Pro");
    assert.equal(data.agyTierId, "pro");
    assert.equal(
      log().some((entry) => entry.event === "prompt-parts"),
      false
    );
  });
});

test("a CLI tier read updates only the home that supplied it", async () => {
  const row = await persistAgyAcpConnection({ homeId: "bbbbaaaa", email: "tier@example.test" });
  const id = String(row.id);
  await syncAgyAccountTier(id, "bbbbaaaa", "Google AI Pro · Trial");
  await syncAgyAccountTier(id, "aaaabbbb", "Google AI Ultra");
  await syncAgyAccountTier(id, "bbbbaaaa", "Unknown");
  const saved = await providersDb.getProviderConnectionById(id);
  const data = saved?.providerSpecificData as Record<string, unknown>;
  assert.equal(data.agyTier, "Google AI Pro · Trial");
  assert.equal(data.autoSync, true);
});

test("a name-only quota refresh keeps the profile's trial ID until a paid upgrade", async () => {
  const home = "acacacac";
  const row = await persistAgyAcpConnection({ homeId: home, email: "trial@example.test" });
  const id = String(row.id);
  await providersDb.mergeConnectionProviderSpecificData(id, {
    agyTier: "Pro",
    agyTierId: "pro-trial",
    agyModels: ["gemini-4-hydrogen"],
  });
  const read = async () => {
    const saved = await providersDb.getProviderConnectionById(id);
    return saved?.providerSpecificData as Record<string, unknown>;
  };
  await syncAgyAccountTier(id, home, "Google AI Pro");
  const trial = await read();
  assert.equal(trial.agyTier, "Google AI Pro");
  assert.equal(trial.agyTierId, "pro-trial");
  assert.equal(canServeAgyAcpModel("gemini-4-carbon", trial), false);
  assert.equal(resolvePlanValue(null, { agyTierId: "pro-trial" }, "agy-acp"), "Pro Trial");
  assert.equal(resolvePlanValue(null, { agyTierId: "free-tier" }, "agy-acp"), "Free");
  for (const reported of [null, "Unknown", "Google AI Pro"]) {
    const plan = resolvePlanValue(reported, trial, "agy-acp");
    assert.equal(normalizePlanTier(plan, "agy-acp").label, "Pro Trial");
  }

  await syncAgyAccountTier(id, home, "Paid Pro");
  await syncAgyAccountTier(id, home, "Google AI Pro");
  await syncAgyAccountTier(id, home, "Google AI Pro · Trial");
  const paid = await read();
  assert.equal(paid.agyTier, "Paid Pro");
  assert.equal(paid.agyTierId, undefined);
  assert.deepEqual(paid.agyModels, ["gemini-4-hydrogen"]);
  assert.equal(canServeAgyAcpModel("gemini-4-carbon", paid), true);

  await syncAgyAccountTier(id, home, "Google AI Ultra");
  await syncAgyAccountTier(id, home, "Paid Pro");
  assert.equal((await read()).agyTier, "Google AI Ultra");
  await providersDb.mergeConnectionProviderSpecificData(id, { agyTierId: "pro-trial" });
  await syncAgyAccountTier(id, home, "Google AI Ultra");
  assert.equal((await read()).agyTierId, undefined);
});

test("a compatible Pro ID survives an explicit paid label", async () => {
  const home = "cececece";
  const row = await persistAgyAcpConnection({ homeId: home, email: "paid@example.test" });
  const id = String(row.id);
  await providersDb.mergeConnectionProviderSpecificData(id, {
    agyTier: "Google AI Pro",
    agyTierId: "g1-pro-tier",
    agyIsTrial: true,
    agyPlanType: "trial",
  });
  await syncAgyAccountTier(id, home, "Paid Pro");
  const data = (await providersDb.getProviderConnectionById(id))?.providerSpecificData;
  assert.ok(data && typeof data === "object" && "agyTierId" in data);
  assert.equal(data.agyTierId, "g1-pro-tier");
  assert.equal("agyIsTrial" in data, false);
  assert.equal("agyPlanType" in data, false);
  assert.equal(canServeAgyAcpModel("gemini-4-neon", data), true);
});

test("a bundled refresh keeps the trial ID without restricting the bundle", async () => {
  const home = "bcbcbcbc";
  const row = await persistAgyAcpConnection({ homeId: home, email: "bundle@example.test" });
  const id = String(row.id);
  await providersDb.mergeConnectionProviderSpecificData(id, {
    agyTier: "Google AI Pro",
    agyTierId: "pro-trial",
  });
  await syncAgyAccountTier(id, home, "Bundled Trial");
  await syncAgyAccountTier(id, home, "Google AI Pro");
  const data = (await providersDb.getProviderConnectionById(id))?.providerSpecificData;
  assert.ok(data && typeof data === "object" && "agyTierId" in data);
  assert.equal(data.agyTierId, "pro-trial");
  assert.equal(canServeAgyAcpModel("gemini-4-neon", data), true);
  const plan = resolvePlanValue("Google AI Pro", data, "agy-acp");
  assert.equal(normalizePlanTier(plan, "agy-acp").label, "Pro Trial");
});

test("ACP tier badges and eligibility agree on explicit evidence, without pooling offers", () => {
  const trial = { agyTier: "Google AI Pro", agyTierId: "pro-trial" };
  for (const [data, expected, eligible] of [
    [trial, "trial", false],
    [{ agyIsTrial: true }, "trial", false],
    [{ agyIsTrial: "false" }, "pro", true],
    [{ agyTierLabel: "Pro Trial" }, "trial", false],
    [{ agyTier: "Paid Pro Trial" }, "trial", false],
    [{ ...trial, agyIsTrial: false }, "pro", true],
    [{ ...trial, agyPlanType: "paid" }, "pro", true],
    [{ ...trial, agyTier: "Paid Pro" }, "pro", true],
    [{ ...trial, agyTier: "Google AI Ultra" }, "ultra", true],
    [{ agyTier: "Google AI Pro", agyTierId: "pro-bundled" }, "pro", true],
    [{ agyTier: "Bundled Trial" }, "trial", true],
    [{ ...trial, agyPlanType: "bundled" }, "trial", true],
    [{ ...trial, agyTierId: "pro-paid", agyIsTrial: true }, "pro", true],
    [{ agyTier: "Google AI Pro", agyTierId: "pro-unpaid-trial" }, "trial", false],
  ] as const) {
    const plan = resolvePlanValue("Google AI Pro", data, "agy-acp");
    assert.equal(normalizePlanTier(plan, "agy-acp").key, expected);
    assert.equal(canServeAgyAcpModel("gemini-4-neon", data), eligible);
    assert.equal(canServeAgyAcpModel("gemini-4-neon", data, new Set(["gemini-4-hydrogen"])), false);
  }
  for (const [live, expected] of [
    ["Paid Pro", "pro"],
    ["Google AI Ultra", "ultra"],
  ]) {
    const plan = resolvePlanValue(live, trial, "agy-acp");
    assert.equal(normalizePlanTier(plan, "agy-acp").key, expected);
  }
});

test("refuses a second ACP connection for the same account", async () => {
  await assert.rejects(
    () =>
      persistAgyAcpConnection({
        homeId: HOME_ID,
        email: "second@example.test",
      }),
    isAgyError("duplicate_account", 409)
  );
});

test("a fresh CLI sign-in repairs an unisolated home without creating a second row", async () => {
  const email = "repair@example.test";
  const old = await providersDb.createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    email,
    name: "Work",
    isActive: false,
    priority: 7,
    testStatus: "error",
    lastError: "Old CLI error",
    providerSpecificData: {
      transport: "acp",
      agyHome: "1111222233334444",
      authMethod: "acp-login",
      agyTier: "Previous plan",
      agyTierId: "pro-trial",
      agyIsTrial: true,
      agyTierLabel: "Pro Trial",
      agyPlanType: "trial",
      agyModels: ["gemini-4-hydrogen"],
      autoSync: false,
    },
  });
  const homeId = "aaaabbbb12345678";
  await assert.rejects(
    () => persistAgyAcpConnection({ email, homeId: "bbbbcccc12345678" }, "linux"),
    isAgyError("duplicate_account", 409)
  );
  const health = await import("../../src/lib/credentialHealth/cache.ts");
  health.setCredentialHealth(
    String(old.id),
    "agy-acp",
    "error",
    "Previous sign-in",
    "reauth_required"
  );
  const limits = await import("../../src/lib/db/providerLimits.ts");
  const models = await import("../../src/lib/db/models.ts");
  const id = String(old.id);
  const before = await providersDb.getProviderConnectionById(id);
  const snapshots = await import("../../src/lib/db/quotaSnapshots.ts");
  snapshots.saveQuotaSnapshot({
    connection_id: id,
    provider: "agy-acp",
    window_key: "gemini_weekly",
    remaining_percentage: 0,
    is_exhausted: 1,
    next_reset_at: null,
    window_duration_ms: null,
    raw_data: null,
  });
  assert.equal(snapshots.getLatestQuotaSnapshotsForConnection(id).length, 1);
  limits.setProviderLimitsCache(id, {
    plan: "Trial",
    quotas: { gemini_weekly: { remainingPercentage: 1 } },
    message: null,
    fetchedAt: new Date(0).toISOString(),
  });
  await models.replaceSyncedAvailableModelsForConnection("agy-acp", id, [
    { id: "old", name: "Old profile", source: "imported" },
  ]);
  const repaired = await persistAgyAcpConnection({ email: email.toUpperCase(), homeId }, "win32");
  assert.equal(repaired.id, old.id);
  assert.equal(repaired.reconnected, true);
  assert.equal(repaired.name, "Work");
  assert.equal(repaired.priority, before?.priority);
  assert.equal(repaired.isActive, false);
  assert.ok(!repaired.lastError);
  assert.equal(health.getCredentialHealth(id), undefined);
  assert.equal(limits.getProviderLimitsCache(id), null);
  assert.deepEqual(snapshots.getLatestQuotaSnapshotsForConnection(id), []);
  assert.ok(snapshots.getQuotaSnapshots({ connectionId: id, since: "1970-01-01" }).length >= 2);
  assert.deepEqual(await models.getSyncedAvailableModelsForConnection("agy-acp", id), []);
  assert.equal((await providersDb.getProviderConnectionById(id))?.syncedModelsAt ?? null, null);
  const data = repaired.providerSpecificData as Record<string, unknown>;
  assert.equal(data.agyHome, homeId);
  assert.equal(data.agyStorage, "file");
  assert.equal(data.autoSync, false);
  assert.equal(data.agyTier, undefined);
  assert.equal(data.agyTierId, undefined);
  assert.equal(data.agyIsTrial, undefined);
  assert.equal(data.agyTierLabel, undefined);
  assert.equal(data.agyPlanType, undefined);
  assert.equal(data.agyModels, undefined);
  await assert.rejects(
    () => persistAgyAcpConnection({ email, homeId: "aaaabbbb87654321" }, "win32"),
    isAgyError("duplicate_account", 409)
  );
});

test("a fresh sign-in repairs a CLI-owned row with an invalid home", async () => {
  const email = "repair-home@example.test";
  const row = await providersDb.createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    email,
    name: "Broken profile",
    providerSpecificData: { transport: "acp", agyHome: "invalid!", agyStorage: "file" },
  });
  const repaired = await persistAgyAcpConnection({ email, homeId: "abcdef89" });
  assert.equal(repaired.id, row.id);
  assert.equal(homeIdOfAuth(repaired), "abcdef89");
});

test("a CLI-owned row missing its home can sign back in without losing its id", async () => {
  const email = "missing-home@example.test";
  const row = await providersDb.createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    email,
    name: "Missing profile",
  });
  const repaired = await persistAgyAcpConnection({ email, homeId: "abcdef90" });
  assert.equal(repaired.id, row.id);
  assert.equal(repaired.reconnected, true);
  assert.equal(homeIdOfAuth(repaired), "abcdef90");
});

test("a failed catalog reset rolls back the ACP home change", async () => {
  const row = await persistAgyAcpConnection({ homeId: "abababab", email: "rollback@example.test" });
  const id = String(row.id);
  const models = await import("../../src/lib/db/models.ts");
  await models.replaceSyncedAvailableModelsForConnection("agy-acp", id, [
    { id: "old", name: "Old" },
  ]);
  const db = core.getDbInstance();
  db.exec(`CREATE TEMP TRIGGER fail_acp_reset BEFORE DELETE ON key_value
    WHEN OLD.namespace = 'syncedAvailableModels' BEGIN SELECT RAISE(ABORT, 'synthetic catalog failure'); END;`);
  try {
    await assert.rejects(
      persistAgyAcpOAuthConnection({
        existing: row,
        tokenData: { email: row.email, accessToken: "fixture" },
      }),
      /synthetic catalog failure/
    );
  } finally {
    db.exec("DROP TRIGGER fail_acp_reset");
  }
  assert.equal(homeIdOfAuth(await providersDb.getProviderConnectionById(id)), "abababab");
  const saved = await models.getSyncedAvailableModelsForConnection("agy-acp", id);
  assert.equal(saved[0]?.id, "old");
});

test("refuses to shadow a connection that imports a token", async () => {
  await providersDb.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    email: "imported@example.test",
    accessToken: "agy-access-token-fixture",
    refreshToken: "agy-refresh-token-fixture",
    isActive: true,
    providerSpecificData: { clientProfile: "cli" },
  });

  await assert.rejects(
    () =>
      persistAgyAcpConnection({
        homeId: HOME_ID,
        email: "imported@example.test",
      }),
    isAgyError("existing_token_connection", 409)
  );
});

test("refuses a home id that is not one OmniRoute made", async () => {
  await assert.rejects(
    () => persistAgyAcpConnection({ homeId: "../../etc", email: "x@example.test" }),
    isAgyError("invalid_home", 400)
  );
});

test("refuses a sign-in whose token named no account", async () => {
  await assert.rejects(
    () => persistAgyAcpConnection({ homeId: "fedcba9876543210", email: "  " }),
    isAgyError("identity_unverified", 422)
  );
});

// ── A refused row must not leave a live sign-in behind ──────────────────────
//
// `finishAgyLogin` has already let the CLI store a renewable token in the home
// by the time the row is written. A row that cannot be created leaves that
// token unreachable — nothing in the dashboard can use or revoke it — so it must
// go. A row that was written must keep it: deleting it there would break the
// account the operator just added.

test("a refused create removes the home the CLI signed in to", async () => {
  const homes = fs.mkdtempSync(path.join(os.tmpdir(), "agy-acp-refused-"));
  const previous = process.env.AGY_CLI_ACCOUNTS_DIR;
  process.env.AGY_CLI_ACCOUNTS_DIR = homes;
  const homeId = "aaaabbbbccccdddd";
  fs.mkdirSync(path.join(homes, homeId), { recursive: true });
  fs.writeFileSync(path.join(homes, homeId, "antigravity-oauth-token"), '{"refresh_token":"r"}');
  try {
    await assert.rejects(
      () => persistAgyAcpConnection({ homeId, email: "second@example.test" }),
      isAgyError("duplicate_account", 409)
    );
    assert.equal(fs.existsSync(path.join(homes, homeId)), false, "the unreachable sign-in is gone");
  } finally {
    if (previous === undefined) delete process.env.AGY_CLI_ACCOUNTS_DIR;
    else process.env.AGY_CLI_ACCOUNTS_DIR = previous;
    fs.rmSync(homes, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("an error after the connection commits preserves the registered home", async (t) => {
  const homeId = "abcdeabcde12345";
  const home = homeOf(homeId);
  assert.ok(home);
  fs.mkdirSync(home, { recursive: true });

  const db = core.getDbInstance();
  const transaction = db.transaction.bind(db);
  const writeError = new Error("test connection write confirmation failed");
  const transactionMock = t.mock.method(db, "transaction", (callback: () => unknown) => {
    const write = transaction(callback);
    return () => {
      write();
      throw writeError;
    };
  });
  try {
    await assert.rejects(
      persistAgyAcpConnection({ homeId, email: "partial-storage@example.test" }),
      writeError
    );
  } finally {
    transactionMock.mock.restore();
  }

  const rows = await providersDb.getRawProviderConnections({ provider: "agy-acp" });
  assert.ok(rows.some((row) => homeIdOfAuth(row) === homeId));
  assert.ok(fs.existsSync(home));
});

test("a rolled-back connection write removes its unreferenced home", async (t) => {
  const homeId = "fffaaa12345beef";
  const home = homeOf(homeId);
  assert.ok(home);
  fs.mkdirSync(home, { recursive: true });

  const db = core.getDbInstance();
  const transaction = db.transaction.bind(db);
  const writeError = new Error("test connection transaction failed");
  const transactionMock = t.mock.method(db, "transaction", (callback: () => unknown) =>
    transaction(() => {
      callback();
      throw writeError;
    })
  );
  try {
    await assert.rejects(
      persistAgyAcpConnection({ homeId, email: "rolled-back-storage@example.test" }),
      writeError
    );
  } finally {
    transactionMock.mock.restore();
  }

  const rows = await providersDb.getRawProviderConnections({ provider: "agy-acp" });
  assert.equal(
    rows.some((row) => homeIdOfAuth(row) === homeId),
    false
  );
  assert.equal(fs.existsSync(home), false);
});

test("a skipped ACP probe cannot activate an unverified connection", async () => {
  const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
  const row = await providersDb.createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    isActive: false,
    name: "Unverified",
    providerSpecificData: { transport: "acp", agyHome: "abcdef80" },
  });
  const id = String(row.id);
  const result = await testSingleConnection(id, undefined, {
    allowLocalSpawn: false,
    allowLocalRuntimeProbe: false,
  });
  assert.equal("skipped" in result && result.skipped, true);
  assert.equal((await providersDb.getProviderConnectionById(id))?.isActive, false);
});

test("native quota refresh requires trusted local access", async () => {
  const { GET } = await import("../../src/app/api/usage/[connectionId]/route.ts");
  const connection = await persistAgyAcpConnection({
    homeId: "abcd0abcd0123",
    email: "quota@example.test",
  });
  const connectionId = connection.id as string;
  // A local-looking URL is no substitute for the stamped socket locality.
  const response = await GET(new Request(`http://localhost/api/usage/${connectionId}`), {
    params: Promise.resolve({ connectionId }),
  });
  assert.equal(response.status, 403);
});

test("a saved row keeps the home its sign-in lives in", async () => {
  const homes = fs.mkdtempSync(path.join(os.tmpdir(), "agy-acp-kept-"));
  const previous = process.env.AGY_CLI_ACCOUNTS_DIR;
  process.env.AGY_CLI_ACCOUNTS_DIR = homes;
  const homeId = "eeeeffff00001111";
  fs.mkdirSync(path.join(homes, homeId), { recursive: true });
  fs.writeFileSync(path.join(homes, homeId, "antigravity-oauth-token"), '{"refresh_token":"r"}');
  try {
    const connection = await persistAgyAcpConnection({
      homeId,
      email: "kept@example.test",
    });
    assert.equal(fs.existsSync(path.join(homes, homeId)), true);
    const stored = await providersDb.getProviderConnectionById(connection.id as string);
    const specific = stored?.providerSpecificData as Record<string, unknown>;
    assert.equal(specific.agyHome, homeId, "the row points at the home that was kept");
  } finally {
    if (previous === undefined) delete process.env.AGY_CLI_ACCOUNTS_DIR;
    else process.env.AGY_CLI_ACCOUNTS_DIR = previous;
    fs.rmSync(homes, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// ── Browser OAuth is the other way into an ACP row ──────────────────────────
//
// The ACP executor always spawns `agy` in the connection's home and the CLI
// reads its token from that home. A browser exchange therefore has to leave the
// token where the CLI looks and record the home on the row; a row that stored
// the token only in the database used to fail every turn.

test("a browser exchange writes the token into a home and stores no credential", async () => {
  const homes = fs.mkdtempSync(path.join(os.tmpdir(), "agy-acp-oauth-"));
  const previous = process.env.AGY_CLI_ACCOUNTS_DIR;
  process.env.AGY_CLI_ACCOUNTS_DIR = homes;
  try {
    const connection = await persistAgyAcpOAuthConnection({
      tokenData: {
        accessToken: "browser-access",
        refreshToken: "browser-refresh",
        expiresIn: 3600,
        email: "browser@example.test",
      },
    });

    const specific = connection.providerSpecificData as Record<string, unknown>;
    assert.equal(specific.transport, "acp");
    const homeId = specific.agyHome as string;
    assert.equal(specific.agyStorage, "file");
    assert.equal(specific.authMethod, "oauth");
    assert.match(homeId, /^[a-z0-9]{16}$/);
    assert.equal(connection.authType, "none");
    assert.ok(!connection.accessToken, "the row holds no token; the CLI file does");

    const tokenFile = path.join(
      homes,
      homeId,
      ".gemini",
      "antigravity-cli",
      "antigravity-oauth-token"
    );
    const written = JSON.parse(fs.readFileSync(tokenFile, "utf8"));
    assert.equal(written.token.access_token, "browser-access");
    assert.equal(written.token.refresh_token, "browser-refresh");
    assert.equal(written.id_token_email, "browser@example.test");
    assert.ok(written.token.expiry);
  } finally {
    if (previous === undefined) delete process.env.AGY_CLI_ACCOUNTS_DIR;
    else process.env.AGY_CLI_ACCOUNTS_DIR = previous;
    fs.rmSync(homes, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("browser sign-in matches a CLI-owned row by email and leaves its previous home intact", async () => {
  const homeId = "beef1234";
  const previous = homeOf(homeId);
  assert.ok(previous);
  fs.mkdirSync(previous, { recursive: true });
  const row = await persistAgyAcpConnection({ homeId, email: "same@example.test" });
  const reconnected = await persistAgyAcpOAuthConnection({
    tokenData: { email: "SAME@example.test", accessToken: "fixture", refreshToken: "fixture" },
  });
  assert.equal(reconnected.id, row.id);
  assert.notEqual(homeIdOfAuth(reconnected), homeId);
  assert.equal(fs.existsSync(previous), true);
  assert.deepEqual(fs.readdirSync(previous), []);
});

test("a delayed legacy adoption cannot run in a second home after sign-in", async () => {
  const row = await persistAgyAcpConnection({ homeId: "deadbeef", email: "adoption@example.test" });
  const { adoptOAuthTokenHome } = await import("../../open-sse/executors/agyCliExecutor.ts");
  const homes = process.env.AGY_CLI_ACCOUNTS_DIR!;
  fs.mkdirSync(homes, { recursive: true });
  const before = fs.readdirSync(homes);
  const adopted = await adoptOAuthTokenHome({
    connectionId: String(row.id),
    accessToken: "fixture",
  });
  assert.equal(adopted, null);
  assert.deepEqual(fs.readdirSync(homes), before);
  assert.equal(
    homeIdOfAuth(await providersDb.getProviderConnectionById(String(row.id))),
    "deadbeef"
  );
});

test("an explicit browser re-auth cannot replace a different account", async () => {
  const row = await persistAgyAcpConnection({ homeId: "abcd1234", email: "owner@example.test" });
  await assert.rejects(
    () =>
      persistAgyAcpOAuthConnection({
        existing: row,
        tokenData: { email: "other@example.test", accessToken: "fixture" },
      }),
    isAgyError("account_mismatch", 409)
  );
  const stored = await providersDb.getProviderConnectionById(String(row.id));
  assert.equal(homeIdOfAuth(stored), "abcd1234");
  assert.equal(stored?.email, "owner@example.test");
});

test("a re-auth converts the existing row in place instead of forking it", async () => {
  const homes = fs.mkdtempSync(path.join(os.tmpdir(), "agy-acp-oauth-convert-"));
  const previous = process.env.AGY_CLI_ACCOUNTS_DIR;
  process.env.AGY_CLI_ACCOUNTS_DIR = homes;
  try {
    // The shape the OAuth route used to leave behind: tokens, no home.
    const broken = await providersDb.createProviderConnection({
      provider: "agy-acp",
      authType: "oauth",
      email: "convert@example.test",
      accessToken: "old-access",
      refreshToken: "old-refresh",
      isActive: true,
      providerSpecificData: { clientProfile: "cli" },
    });

    const connection = await persistAgyAcpOAuthConnection({
      tokenData: {
        accessToken: "new-access",
        refreshToken: "new-refresh",
        expiresIn: 3600,
        email: "convert@example.test",
      },
      existing: broken,
    });

    assert.equal(connection.id, broken.id, "same row, not a duplicate");
    const stored = await providersDb.getProviderConnectionById(broken.id as string);
    const specific = stored?.providerSpecificData as Record<string, unknown>;
    assert.equal(specific.transport, "acp");
    assert.equal(stored?.authType, "none");
    assert.ok(!stored?.accessToken);
    const tokenFile = path.join(
      homes,
      specific.agyHome as string,
      ".gemini",
      "antigravity-cli",
      "antigravity-oauth-token"
    );
    assert.equal(JSON.parse(fs.readFileSync(tokenFile, "utf8")).token.access_token, "new-access");
    const rows = await providersDb.getRawProviderConnections({ provider: "agy-acp" });
    assert.equal(rows.filter((row) => row.email === "convert@example.test").length, 1);
  } finally {
    if (previous === undefined) delete process.env.AGY_CLI_ACCOUNTS_DIR;
    else process.env.AGY_CLI_ACCOUNTS_DIR = previous;
    fs.rmSync(homes, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
