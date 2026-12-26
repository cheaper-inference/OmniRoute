/**
 * /api/cli/connect accepts the management password, so it follows the sign-in policy of
 * /api/auth/login: no password while OIDC is the only sign-in path, and no remote password
 * in passkey-only mode.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import bcrypt from "bcryptjs";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-connect-policy-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-cli-connect-policy";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
const ORIGINAL_STAMP_TOKEN = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
process.env.OMNIROUTE_PEER_STAMP_TOKEN = "test-peer-stamp-cli-connect-policy";
delete process.env.PASSKEY_MODE_OVERRIDE;
delete process.env.INITIAL_PASSWORD;
delete process.env.OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN;
delete process.env.OIDC_DISABLE_PASSWORD_LOGIN;

const PASSWORD = "correct-horse-battery";
const PASSWORD_HASH = await bcrypt.hash(PASSWORD, 4);

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const passkeys = await import("../../src/lib/db/passkeys.ts");
const accessTokens = await import("../../src/lib/db/accessTokens.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const connectRoute = await import("../../src/app/api/cli/connect/route.ts");
const { resetLoginGuardForTests } = await import("../../src/server/auth/loginGuard.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");

const originalCompare = bcrypt.compare;

async function resetStorage() {
  core.resetDbInstance();
  invalidateDbCache("settings");
  resetLoginGuardForTests();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  bcrypt.compare = originalCompare;
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  bcrypt.compare = originalCompare;
  if (ORIGINAL_STAMP_TOKEN === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = ORIGINAL_STAMP_TOKEN;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function configure(extra: Record<string, unknown>) {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: true,
    setupComplete: true,
    ...extra,
  });
}

function addRemotePasskey() {
  passkeys.createPasskey({
    id: "remote-key",
    name: "Passkey",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
}

// The authz pipeline stamps the socket peer's locality. The host operator is a loopback peer
// that also addresses the server by a loopback name.
function postConnect(peer: "loopback" | "remote") {
  const ip = peer === "loopback" ? "127.0.0.1" : "203.0.113.77";
  const origin = peer === "loopback" ? "http://localhost" : "http://dashboard.example";
  return connectRoute.POST(
    new Request(`${origin}/api/cli/connect`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-peer-locality": peer,
        "x-omniroute-trusted-peer-ip": ip,
      },
      body: JSON.stringify({ password: PASSWORD, name: "test-cli" }),
    })
  );
}

function countPasswordChecks() {
  let compares = 0;
  bcrypt.compare = ((data: string, hash: string) => {
    compares += 1;
    return originalCompare(data, hash);
  }) as typeof bcrypt.compare;
  return () => compares;
}

test("OIDC-only sign-in: the correct password mints no token, from any peer", async () => {
  await configure({ oidcEnabled: true, oidcDisablePasswordLogin: true });
  const passwordChecks = countPasswordChecks();

  for (const peer of ["remote", "loopback"] as const) {
    const response = await postConnect(peer);
    const body = (await response.json()) as { token?: string; error?: string };
    assert.equal(response.status, 403, peer);
    assert.equal(body.token, undefined, peer);
    assert.match(String(body.error), /disabled when OIDC is active/);
  }

  assert.equal(passwordChecks(), 0);
  assert.equal(accessTokens.listAccessTokens().length, 0);
  const [entry] = compliance.getAuditLog({
    action: "cli.connect.password_disabled_by_oidc",
    limit: 1,
  });
  assert.ok(entry);
});

test("passkey-only: a remote password mints no token and is refused before bcrypt", async () => {
  await configure({ passkeyMode: "only" });
  addRemotePasskey();
  const passwordChecks = countPasswordChecks();

  const response = await postConnect("remote");
  const body = (await response.json()) as { token?: string; passkeyOnly?: boolean };

  assert.equal(response.status, 403);
  assert.equal(body.passkeyOnly, true);
  assert.equal(body.token, undefined);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(passwordChecks(), 0);
  assert.equal(accessTokens.listAccessTokens().length, 0);
});

test("passkey-only: refusals do not use up the caller's login attempts", async () => {
  await configure({ passkeyMode: "only" });
  addRemotePasskey();

  for (let attempt = 0; attempt < 8; attempt += 1) {
    assert.equal((await postConnect("remote")).status, 403);
  }
});

test("passkey-only: the host operator can still pair with the password", async () => {
  await configure({ passkeyMode: "only" });
  addRemotePasskey();

  const response = await postConnect("loopback");
  const body = (await response.json()) as { token?: string };
  assert.equal(response.status, 200);
  assert.ok(body.token);
});

test("passkey mode on and OIDC without the password switch keep remote pairing", async () => {
  await configure({ passkeyMode: "on", oidcEnabled: true, oidcDisablePasswordLogin: false });
  addRemotePasskey();

  const response = await postConnect("remote");
  const body = (await response.json()) as { token?: string };
  assert.equal(response.status, 200);
  assert.ok(body.token);
});
