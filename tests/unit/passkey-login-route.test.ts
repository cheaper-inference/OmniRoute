/**
 * Password login beside passkey mode. Mode off and on keep the current password
 * path. Mode only refuses a remote password before bcrypt and still accepts loopback.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import bcrypt from "bcryptjs";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-passkey-login-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-passkey-login-route";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
delete process.env.PASSKEY_MODE_OVERRIDE;
delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
delete process.env.INITIAL_PASSWORD;
delete process.env.OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN;
delete process.env.OIDC_DISABLE_PASSWORD_LOGIN;

const PASSWORD = "correct-horse-battery";
const PASSWORD_HASH = await bcrypt.hash(PASSWORD, 4);

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const passkeys = await import("../../src/lib/db/passkeys.ts");
const loginRoute = await import("../../src/app/api/auth/login/route.ts");
const { resetLoginGuardForTests } = await import("../../src/server/auth/loginGuard.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");

const originalCompare = bcrypt.compare;
const originalHash = bcrypt.hash;

async function resetStorage() {
  core.resetDbInstance();
  invalidateDbCache("settings");
  resetLoginGuardForTests();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.PASSKEY_MODE_OVERRIDE;
  delete process.env.INITIAL_PASSWORD;
  delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  bcrypt.compare = originalCompare;
  bcrypt.hash = originalHash;
}

test.beforeEach(async () => {
  await resetStorage();
  loginRoute.authRouteInternals.getCookieStore = async () => ({
    set() {},
  });
});

test.after(() => {
  bcrypt.compare = originalCompare;
  bcrypt.hash = originalHash;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function setPassword(mode: "off" | "on" | "only") {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: true,
    setupComplete: true,
    passkeyMode: mode,
  });
}

function loginRequest(url: string) {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: PASSWORD }),
  });
}

test("mode off: a remote password login still succeeds", async () => {
  await setPassword("off");
  const response = await loginRoute.POST(loginRequest("http://dashboard.example/api/auth/login"));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
});

test("mode on: a remote password login still succeeds", async () => {
  await setPassword("on");
  passkeys.createPasskey({
    id: "on-mode-key",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
  const response = await loginRoute.POST(loginRequest("http://dashboard.example/api/auth/login"));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
});

test("mode only: a remote password is refused before bcrypt", async () => {
  await setPassword("only");
  passkeys.createPasskey({
    id: "only-remote",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });

  let compares = 0;
  let hashes = 0;
  bcrypt.compare = ((data: string, hash: string) => {
    compares += 1;
    return originalCompare(data, hash);
  }) as typeof bcrypt.compare;
  bcrypt.hash = ((data: string, salt: string | number) => {
    hashes += 1;
    return originalHash(data, salt);
  }) as typeof bcrypt.hash;

  const response = await loginRoute.POST(loginRequest("http://dashboard.example/api/auth/login"));
  const body = (await response.json()) as { error?: string; passkeyOnly?: boolean };
  assert.equal(response.status, 403);
  assert.equal(body.passkeyOnly, true);
  assert.equal(body.error, "Password login is disabled. Sign in with a passkey.");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(compares, 0);
  assert.equal(hashes, 0);
});

test("mode only: a LAN host is not the recovery path", async () => {
  await setPassword("only");
  passkeys.createPasskey({
    id: "only-lan",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
  const response = await loginRoute.POST(loginRequest("http://192.168.1.20/api/auth/login"));
  assert.equal(response.status, 403);
  assert.equal(((await response.json()) as { passkeyOnly?: boolean }).passkeyOnly, true);
});

test("mode only: loopback password login still succeeds", async () => {
  await setPassword("only");
  passkeys.createPasskey({
    id: "only-loop",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
  let compares = 0;
  bcrypt.compare = ((data: string, hash: string) => {
    compares += 1;
    return originalCompare(data, hash);
  }) as typeof bcrypt.compare;
  const response = await loginRoute.POST(loginRequest("http://localhost/api/auth/login"));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.ok(compares > 0);
});

test("saved only with no remote passkey still accepts a remote password", async () => {
  await setPassword("only");
  passkeys.createPasskey({
    id: "only-local",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "localhost",
    deviceType: "singleDevice",
    backedUp: false,
  });
  const response = await loginRoute.POST(loginRequest("http://dashboard.example/api/auth/login"));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
});
