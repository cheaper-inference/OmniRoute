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

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { persistAgyAcpConnection, persistAgyAcpOAuthConnection } =
  await import("../../src/lib/oauth/utils/agyAcpAccounts.ts");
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

  // The row reads back from the database with the transport intact: the resolver
  // chooses ACP from this field, so losing it would silently route over HTTP.
  const stored = await providersDb.getProviderConnectionById(connection.id as string);
  const storedSpecific = stored?.providerSpecificData as Record<string, unknown>;
  assert.equal(storedSpecific.transport, "acp");
  assert.equal(storedSpecific.agyHome, HOME_ID);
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
