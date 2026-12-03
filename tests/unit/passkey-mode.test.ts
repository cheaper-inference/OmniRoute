/**
 * Effective passkey mode: default off, loosen-only override, OIDC suspension,
 * the no-remote-passkey downgrade, and the CLI reset that steps "only" down to "on".
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-passkey-mode-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-passkey-mode";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
delete process.env.PASSKEY_MODE_OVERRIDE;
delete process.env.OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN;
delete process.env.OIDC_DISABLE_PASSWORD_LOGIN;
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const passkeys = await import("../../src/lib/db/passkeys.ts");
const { getPasskeyLoginState } = await import("../../src/lib/auth/passkeyMode.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { resetManagementPassword } = await import("../../bin/cli/sqlite.mjs");

function sample(id: string, rpId: string) {
  return {
    id,
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId,
    deviceType: "singleDevice" as const,
    backedUp: false,
  };
}

async function resetStorage() {
  core.resetDbInstance();
  invalidateDbCache("settings");
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.PASSKEY_MODE_OVERRIDE;
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  delete process.env.PASSKEY_MODE_OVERRIDE;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the default mode is off and sign-in is unchanged", async () => {
  const state = await getPasskeyLoginState();
  assert.equal(state.mode, "off");
  assert.equal(state.effectiveMode, "off");
  assert.equal(state.available, false);
  assert.equal(state.reason, null);
  assert.equal(state.count, 0);
});

test("PASSKEY_MODE_OVERRIDE cannot tighten off and ignores only", async () => {
  process.env.PASSKEY_MODE_OVERRIDE = "on";
  assert.equal((await getPasskeyLoginState()).effectiveMode, "off");

  process.env.PASSKEY_MODE_OVERRIDE = "only";
  assert.equal((await getPasskeyLoginState()).effectiveMode, "off");
  assert.equal((await getPasskeyLoginState()).reason, null);
});

test("PASSKEY_MODE_OVERRIDE=on loosens a saved only, and off loosens on", async () => {
  passkeys.createPasskey(sample("remote-mode", "example.com"));
  await settingsDb.updateSettings({ passkeyMode: "only" });
  process.env.PASSKEY_MODE_OVERRIDE = "on";
  const loosened = await getPasskeyLoginState();
  assert.equal(loosened.mode, "only");
  assert.equal(loosened.effectiveMode, "on");
  assert.equal(loosened.reason, "override");

  delete process.env.PASSKEY_MODE_OVERRIDE;
  await settingsDb.updateSettings({ passkeyMode: "on" });
  process.env.PASSKEY_MODE_OVERRIDE = "off";
  const off = await getPasskeyLoginState();
  assert.equal(off.effectiveMode, "off");
  assert.equal(off.reason, "override");
  assert.equal(off.available, false);
});

test("OIDC-only password login suspends passkeys", async () => {
  passkeys.createPasskey(sample("oidc-key", "example.com"));
  await settingsDb.updateSettings({
    passkeyMode: "only",
    oidcEnabled: true,
    oidcDisablePasswordLogin: true,
  });
  const state = await getPasskeyLoginState();
  assert.equal(state.mode, "only");
  assert.equal(state.effectiveMode, "off");
  assert.equal(state.available, false);
  assert.equal(state.reason, "oidc");
});

test("saved only with no remote passkey downgrades to on", async () => {
  passkeys.createPasskey(sample("local-only", "localhost"));
  passkeys.createPasskey(sample("nested-local", "app.localhost"));
  await settingsDb.updateSettings({ passkeyMode: "only" });
  const state = await getPasskeyLoginState();
  assert.equal(state.remoteCount, 0);
  assert.equal(state.count, 2);
  assert.equal(state.effectiveMode, "on");
  assert.equal(state.reason, "no-remote-passkey");
  assert.equal(state.available, true);
});

test("a remote passkey keeps saved only in force", async () => {
  passkeys.createPasskey(sample("remote-keep", "example.com"));
  await settingsDb.updateSettings({ passkeyMode: "only" });
  const state = await getPasskeyLoginState();
  assert.equal(state.effectiveMode, "only");
  assert.equal(state.reason, null);
  assert.equal(state.available, true);
});

test("an unrecognized stored mode reads as off", async () => {
  await settingsDb.updateSettings({ passkeyMode: "sometimes" });
  const state = await getPasskeyLoginState();
  assert.equal(state.mode, "off");
  assert.equal(state.effectiveMode, "off");
});

test("CLI password reset steps passkey-only down to on and keeps the passkey", async () => {
  assert.equal(passkeys.createPasskey(sample("kept", "example.com")), "ok");
  await settingsDb.updateSettings({ passkeyMode: "only" });
  core.resetDbInstance();
  await resetManagementPassword("replacement-secret");
  const settings = await settingsDb.getSettings();
  assert.equal(settings.passkeyMode, "on");
  assert.equal(passkeys.countPasskeys(), 1);
  assert.equal(passkeys.getPasskeyById("kept")?.rpId, "example.com");
});
