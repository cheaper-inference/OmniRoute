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
const { createAgyAcpConnection } = await import("../../src/lib/oauth/utils/agyAcpAccounts.ts");
const { AgyAuthFileError } = await import("../../src/lib/oauth/utils/agyAuthImport.ts");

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
  const connection = await createAgyAcpConnection({
    homeId: HOME_ID,
    email: "second@example.test",
  });

  assert.equal(connection.provider, "agy");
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
      createAgyAcpConnection({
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
      createAgyAcpConnection({
        homeId: HOME_ID,
        email: "imported@example.test",
      }),
    isAgyError("existing_token_connection", 409)
  );
});

test("refuses a home id that is not one OmniRoute made", async () => {
  await assert.rejects(
    () => createAgyAcpConnection({ homeId: "../../etc", email: "x@example.test" }),
    isAgyError("invalid_home", 400)
  );
});

test("refuses a sign-in whose token named no account", async () => {
  await assert.rejects(
    () => createAgyAcpConnection({ homeId: "fedcba9876543210", email: "  " }),
    isAgyError("identity_unverified", 422)
  );
});
