/**
 * Passkey table access: the public list omits credential material, a backwards
 * counter is rejected, and a session that names a deleted passkey dies.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-passkeys-db-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-passkeys-db";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const passkeys = await import("../../src/lib/db/passkeys.ts");
const {
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  mintMfaPendingToken,
  verifyDashboardSessionToken,
  verifyMfaPendingToken,
} = await import("../../src/shared/utils/dashboardSessionToken.ts");

const SECRET_BYTES = new Uint8Array([9, 8, 7, 6, 5, 4]);

function sample(
  id: string,
  rpId: string,
  extra: { counter?: number; publicKey?: Uint8Array } = {}
) {
  return {
    id,
    name: "Laptop",
    publicKey: extra.publicKey ?? new Uint8Array([1, 2, 3, 4]),
    counter: extra.counter ?? 0,
    transports: ["internal"],
    rpId,
    deviceType: "singleDevice" as const,
    backedUp: false,
  };
}

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the public list omits the public key, counter, and transports", () => {
  assert.equal(passkeys.createPasskey(sample("listed", "example.com")), "ok");
  const listed = passkeys.getPasskeys();
  assert.equal(listed.length, 1);
  assert.equal(listed[0]?.name, "Laptop");
  assert.equal("publicKey" in listed[0]!, false);
  assert.equal("counter" in listed[0]!, false);
  assert.equal("transports" in listed[0]!, false);
  const stored = passkeys.getPasskeyById("listed");
  assert.equal(stored?.counter, 0);
  assert.deepEqual(stored?.transports, ["internal"]);
});

test("localhost passkeys do not count as remote", () => {
  passkeys.createPasskey(sample("local", "localhost"));
  passkeys.createPasskey(sample("nested", "app.localhost"));
  passkeys.createPasskey(sample("remote", "example.com"));
  assert.equal(passkeys.countPasskeys(), 3);
  assert.equal(passkeys.countRemotePasskeys(), 1);
  assert.equal(passkeys.isRemotePasskeyRp("localhost"), false);
  assert.equal(passkeys.isRemotePasskeyRp("app.localhost"), false);
  assert.equal(passkeys.isRemotePasskeyRp("example.com"), true);
});

test("a backwards signature counter is rejected", () => {
  assert.equal(passkeys.createPasskey(sample("counter", "localhost", { counter: 5 })), "ok");
  assert.equal(passkeys.updatePasskeyUsage("counter", 4), false);
  assert.equal(passkeys.getPasskeyById("counter")?.counter, 5);
  assert.equal(passkeys.updatePasskeyUsage("counter", 5), true);
  assert.equal(passkeys.updatePasskeyUsage("counter", 6), true);
  assert.equal(passkeys.getPasskeyById("counter")?.counter, 6);
});

test("the twenty-first passkey is refused", () => {
  for (let i = 0; i < passkeys.PASSKEY_MAX; i += 1) {
    assert.equal(passkeys.createPasskey(sample(`k${i}`, "example.com")), "ok");
  }
  assert.equal(passkeys.createPasskey(sample("overflow", "example.com")), "limit");
  assert.equal(passkeys.countPasskeys(), 20);
});

test("rename and delete round-trip, and a duplicate id is exists", () => {
  assert.equal(passkeys.createPasskey(sample("edit-me", "localhost")), "ok");
  assert.equal(passkeys.renamePasskey("edit-me", "Desk"), true);
  assert.equal(passkeys.getPasskeyById("edit-me")?.name, "Desk");
  assert.equal(passkeys.createPasskey(sample("edit-me", "localhost")), "exists");
  assert.equal(passkeys.deletePasskey("edit-me"), true);
  assert.equal(passkeys.getPasskeyById("edit-me"), null);
});

test("credential bytes are absent from getSettings", async () => {
  passkeys.createPasskey(sample("hidden", "example.com", { publicKey: SECRET_BYTES }));
  const settings = await settingsDb.getSettings();
  const text = JSON.stringify(settings);
  assert.equal(text.includes(Buffer.from(SECRET_BYTES).toString("base64url")), false);
  assert.equal(text.includes("public_key"), false);
  assert.equal(settings.passkeyMode, "off");
});

test("deleting a passkey ends sessions and MFA-pending tokens that name it", async () => {
  const secret = getDashboardJwtSecret();
  assert.ok(secret);
  assert.equal(passkeys.createPasskey(sample("session-key", "localhost")), "ok");
  const session = await mintDashboardSessionToken(secret, { passkeyId: "session-key" });
  const pending = await mintMfaPendingToken(secret, { passkeyId: "session-key" });
  const passwordSession = await mintDashboardSessionToken(secret);
  assert.equal((await verifyDashboardSessionToken(session, secret))?.passkeyId, "session-key");
  assert.equal((await verifyMfaPendingToken(pending, secret))?.passkeyId, "session-key");

  assert.equal(passkeys.deletePasskey("session-key"), true);
  assert.equal(await verifyDashboardSessionToken(session, secret), null);
  assert.equal(await verifyMfaPendingToken(pending, secret), null);
  assert.equal((await verifyDashboardSessionToken(passwordSession, secret))?.authenticated, true);
});
