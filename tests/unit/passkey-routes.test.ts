/**
 * Passkey HTTP routes: session + password to register, single-use challenges,
 * empty login allowCredentials, and credentials kept out of GET /api/settings.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import bcrypt from "bcryptjs";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-passkey-routes-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-passkey-routes";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
delete process.env.PASSKEY_MODE_OVERRIDE;
delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
delete process.env.INITIAL_PASSWORD;
delete process.env.OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN;
delete process.env.OIDC_DISABLE_PASSWORD_LOGIN;

const PASSWORD = "correct-horse-battery";
const PASSWORD_HASH = await bcrypt.hash(PASSWORD, 4);
const CHANGEME_HASH = await bcrypt.hash("CHANGEME", 4);

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const passkeys = await import("../../src/lib/db/passkeys.ts");
const passkeyHttp = await import("../../src/lib/auth/passkeyHttp.ts");
const { passkeyCeremony, passkeyChallengeInternals, resetPasskeyChallengesForTests } =
  await import("../../src/lib/auth/passkey.ts");
const { resetLoginGuardForTests } = await import("../../src/server/auth/loginGuard.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  verifyDashboardSessionToken,
} = await import("../../src/shared/utils/dashboardSessionToken.ts");
const loginOptions = await import("../../src/app/api/auth/passkey/login/options/route.ts");
const loginVerify = await import("../../src/app/api/auth/passkey/login/verify/route.ts");
const registerOptions = await import("../../src/app/api/auth/passkey/register/options/route.ts");
const registerVerify = await import("../../src/app/api/auth/passkey/register/verify/route.ts");
const credentials = await import("../../src/app/api/auth/passkey/credentials/route.ts");
const credentialId = await import("../../src/app/api/auth/passkey/credentials/[id]/route.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");

const realGenerateRegistration = passkeyCeremony.generateRegistrationOptions;
const realVerifyRegistration = passkeyCeremony.verifyRegistrationResponse;
const realVerifyAuthentication = passkeyCeremony.verifyAuthenticationResponse;

const jar = new Map<string, string>();

function installCookieJar() {
  passkeyHttp.passkeyRouteInternals.getCookieStore = async () => ({
    get(name: string) {
      const value = jar.get(name);
      return value === undefined ? undefined : { value };
    },
    set(name: string, value: string) {
      if (!value) jar.delete(name);
      else jar.set(name, value);
    },
  });
}

async function resetStorage() {
  core.resetDbInstance();
  invalidateDbCache("settings");
  resetLoginGuardForTests();
  resetPasskeyChallengesForTests();
  jar.clear();
  passkeyCeremony.generateRegistrationOptions = realGenerateRegistration;
  passkeyCeremony.verifyRegistrationResponse = realVerifyRegistration;
  passkeyCeremony.verifyAuthenticationResponse = realVerifyAuthentication;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
  installCookieJar();
});

test.after(() => {
  passkeyCeremony.generateRegistrationOptions = realGenerateRegistration;
  passkeyCeremony.verifyRegistrationResponse = realVerifyRegistration;
  passkeyCeremony.verifyAuthenticationResponse = realVerifyAuthentication;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function sessionCookie(): Promise<string> {
  const secret = getDashboardJwtSecret();
  assert.ok(secret);
  const token = await mintDashboardSessionToken(secret);
  return `${DASHBOARD_SESSION_COOKIE}=${token}`;
}

function request(
  url: string,
  body: unknown | undefined,
  headers: Record<string, string> = {}
): Request {
  const initHeaders = new Headers(headers);
  let payload: string | undefined;
  if (body !== undefined) {
    initHeaders.set("content-type", "application/json");
    payload = JSON.stringify(body);
  }
  return new Request(url, { method: "POST", headers: initHeaders, body: payload });
}

function local(path: string, body?: unknown, headers: Record<string, string> = {}) {
  return request(`http://localhost${path}`, body, {
    origin: "http://localhost",
    host: "localhost",
    ...headers,
  });
}

async function errorMessage(response: Response): Promise<string> {
  const body = (await response.json()) as { error?: { message?: string } };
  return body.error?.message ?? "";
}

const assertionBody = {
  id: "bodyCred",
  rawId: "bodyCred",
  type: "public-key" as const,
  response: {
    clientDataJSON: "e30",
    attestationObject: "o2NmbXNr",
    authenticatorData: "e30",
    signature: "c2ln",
  },
};

test("register and credential routes require a session even when requireLogin is false", async () => {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: false,
    setupComplete: true,
  });
  const options = await registerOptions.POST(
    local("/api/auth/passkey/register/options", { currentPassword: PASSWORD })
  );
  assert.equal(options.status, 401);
  assert.equal(await errorMessage(options), "Sign in to manage passkeys.");

  const list = await credentials.GET(
    new Request("http://localhost/api/auth/passkey/credentials", {
      headers: { origin: "http://localhost", host: "localhost" },
    })
  );
  assert.equal(list.status, 401);
});

test("registration rejects a wrong password and does not call the ceremony", async () => {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: true,
    setupComplete: true,
  });
  let calls = 0;
  passkeyCeremony.generateRegistrationOptions = (async () => {
    calls += 1;
    return realGenerateRegistration({
      rpName: "OmniRoute",
      rpID: "localhost",
      userName: "admin",
    });
  }) as typeof passkeyCeremony.generateRegistrationOptions;
  const response = await registerOptions.POST(
    local(
      "/api/auth/passkey/register/options",
      { currentPassword: "wrong-password" },
      {
        cookie: await sessionCookie(),
      }
    )
  );
  assert.equal(response.status, 401);
  assert.equal(await errorMessage(response), "Invalid current password.");
  assert.equal(calls, 0);
  assert.equal(passkeys.countPasskeys(), 0);
});

test("a remote caller cannot enrol while the password is still CHANGEME", async () => {
  await settingsDb.updateSettings({
    password: CHANGEME_HASH,
    requireLogin: true,
    setupComplete: true,
  });
  let calls = 0;
  passkeyCeremony.generateRegistrationOptions = (async () => {
    calls += 1;
    throw new Error("ceremony should not start");
  }) as typeof passkeyCeremony.generateRegistrationOptions;
  const response = await registerOptions.POST(
    request(
      "https://dashboard.example/api/auth/passkey/register/options",
      { currentPassword: "CHANGEME" },
      {
        origin: "https://dashboard.example",
        host: "dashboard.example",
        cookie: await sessionCookie(),
      }
    )
  );
  assert.equal(response.status, 403);
  assert.match(await errorMessage(response), /well-known default/);
  assert.equal(calls, 0);
});

test("a session and the current password register a passkey", async () => {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: false,
    setupComplete: true,
    passkeyMode: "on",
  });
  const cookie = await sessionCookie();
  const optionsResponse = await registerOptions.POST(
    local(
      "/api/auth/passkey/register/options",
      { currentPassword: PASSWORD, name: "Laptop" },
      {
        cookie,
      }
    )
  );
  assert.equal(optionsResponse.status, 200);
  const options = (await optionsResponse.json()) as { challenge?: string };
  assert.equal(typeof options.challenge, "string");

  let seen: {
    expectedChallenge?: string;
    expectedOrigin?: string;
    expectedRPID?: string;
    supportedAlgorithmIDs?: number[];
  } | null = null;
  passkeyCeremony.verifyRegistrationResponse = (async (input) => {
    seen = input;
    return {
      verified: true,
      registrationInfo: {
        credential: {
          id: "credAbc",
          publicKey: new Uint8Array([4, 5, 6, 7]),
          counter: 0,
          transports: ["internal"],
        },
        credentialDeviceType: "singleDevice",
        credentialBackedUp: false,
        origin: "http://localhost",
        rpID: "localhost",
      },
    };
  }) as typeof passkeyCeremony.verifyRegistrationResponse;

  const verifyResponse = await registerVerify.POST(
    local(
      "/api/auth/passkey/register/verify",
      { ...assertionBody, currentPassword: PASSWORD, name: "Laptop" },
      { cookie }
    )
  );
  assert.equal(verifyResponse.status, 200);
  const created = (await verifyResponse.json()) as { passkey?: { id?: string; name?: string } };
  assert.equal(created.passkey?.id, "credAbc");
  assert.equal(created.passkey?.name, "Laptop");
  assert.equal(JSON.stringify(created).includes("publicKey"), false);
  assert.equal(seen?.expectedChallenge, options.challenge);
  assert.equal(seen?.expectedOrigin, "http://localhost");
  assert.equal(seen?.expectedRPID, "localhost");
  assert.deepEqual(seen?.supportedAlgorithmIDs, [-7, -257]);
  assert.equal(passkeys.getPasskeyById("credAbc")?.rpId, "localhost");
});

test("a replayed registration challenge is rejected and does not call verify again", async () => {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: true,
    setupComplete: true,
  });
  const cookie = await sessionCookie();
  const optionsResponse = await registerOptions.POST(
    local("/api/auth/passkey/register/options", { currentPassword: PASSWORD }, { cookie })
  );
  assert.equal(optionsResponse.status, 200);

  let calls = 0;
  passkeyCeremony.verifyRegistrationResponse = (async () => {
    calls += 1;
    return {
      verified: true,
      registrationInfo: {
        credential: {
          id: `cred-${calls}`,
          publicKey: new Uint8Array([1, 2, 3, 4]),
          counter: 0,
          transports: ["internal"],
        },
        credentialDeviceType: "singleDevice",
        credentialBackedUp: false,
        origin: "http://localhost",
        rpID: "localhost",
      },
    };
  }) as typeof passkeyCeremony.verifyRegistrationResponse;

  const body = { ...assertionBody, currentPassword: PASSWORD };
  const first = await registerVerify.POST(
    local("/api/auth/passkey/register/verify", body, { cookie })
  );
  assert.equal(first.status, 200);
  const second = await registerVerify.POST(
    local("/api/auth/passkey/register/verify", body, { cookie })
  );
  assert.equal(second.status, 400);
  assert.equal(await errorMessage(second), "This passkey challenge expired or was already used.");
  assert.equal(calls, 1);
});

test("an expired registration challenge is rejected before verify", async () => {
  await settingsDb.updateSettings({
    password: PASSWORD_HASH,
    requireLogin: true,
    setupComplete: true,
  });
  const cookie = await sessionCookie();
  passkeyChallengeInternals.now = () => 5_000_000;
  const optionsResponse = await registerOptions.POST(
    local("/api/auth/passkey/register/options", { currentPassword: PASSWORD }, { cookie })
  );
  assert.equal(optionsResponse.status, 200);
  passkeyChallengeInternals.now = () => 5_000_000 + 5 * 60 * 1000;

  let calls = 0;
  passkeyCeremony.verifyRegistrationResponse = (async () => {
    calls += 1;
    throw new Error("verify should not run");
  }) as typeof passkeyCeremony.verifyRegistrationResponse;

  const response = await registerVerify.POST(
    local(
      "/api/auth/passkey/register/verify",
      { ...assertionBody, currentPassword: PASSWORD },
      { cookie }
    )
  );
  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("login options list no credential ids, and login verify mints a session", async () => {
  await settingsDb.updateSettings({ passkeyMode: "on", setupComplete: true, requireLogin: true });
  passkeys.createPasskey({
    id: "credLogin1",
    name: "Phone",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "localhost",
    deviceType: "singleDevice",
    backedUp: false,
  });

  const optionsResponse = await loginOptions.POST(local("/api/auth/passkey/login/options", {}));
  assert.equal(optionsResponse.status, 200);
  const options = (await optionsResponse.json()) as {
    challenge?: string;
    allowCredentials?: unknown[];
    userVerification?: string;
  };
  assert.deepEqual(options.allowCredentials, []);
  assert.equal(options.userVerification, "required");

  let seenChallenge = "";
  passkeyCeremony.verifyAuthenticationResponse = (async (input) => {
    seenChallenge = input.expectedChallenge;
    return {
      verified: true,
      authenticationInfo: {
        origin: "http://localhost",
        rpID: "localhost",
        newCounter: 1,
      },
    };
  }) as typeof passkeyCeremony.verifyAuthenticationResponse;

  const verifyResponse = await loginVerify.POST(
    local("/api/auth/passkey/login/verify", {
      id: "credLogin1",
      rawId: "credLogin1",
      type: "public-key",
      response: {
        clientDataJSON: "e30",
        authenticatorData: "e30",
        signature: "c2ln",
      },
    })
  );
  assert.equal(verifyResponse.status, 200);
  assert.deepEqual(await verifyResponse.json(), { success: true });
  assert.equal(seenChallenge, options.challenge);
  const token = jar.get("auth_token");
  assert.equal(typeof token, "string");
  const secret = getDashboardJwtSecret();
  const payload = await verifyDashboardSessionToken(token, secret);
  assert.equal(payload?.passkeyId, "credLogin1");
});

test("a backwards counter does not mint a session", async () => {
  await settingsDb.updateSettings({ passkeyMode: "on", setupComplete: true });
  passkeys.createPasskey({
    id: "credOld",
    name: "Old",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 5,
    transports: ["internal"],
    rpId: "localhost",
    deviceType: "singleDevice",
    backedUp: false,
  });
  assert.equal((await loginOptions.POST(local("/api/auth/passkey/login/options", {}))).status, 200);
  passkeyCeremony.verifyAuthenticationResponse = (async () => {
    return {
      verified: true,
      authenticationInfo: { origin: "http://localhost", rpID: "localhost", newCounter: 4 },
    };
  }) as typeof passkeyCeremony.verifyAuthenticationResponse;
  const response = await loginVerify.POST(
    local("/api/auth/passkey/login/verify", {
      id: "credOld",
      rawId: "credOld",
      type: "public-key",
      response: { clientDataJSON: "e30", authenticatorData: "e30", signature: "c2ln" },
    })
  );
  assert.equal(response.status, 401);
  assert.equal(await errorMessage(response), "The passkey could not be verified.");
  assert.equal(jar.has("auth_token"), false);
  assert.equal(passkeys.getPasskeyById("credOld")?.counter, 5);
});

test("passkey sign-in is not offered while the mode is off", async () => {
  passkeys.createPasskey({
    id: "dormant",
    name: "Dormant",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: [],
    rpId: "localhost",
    deviceType: "singleDevice",
    backedUp: false,
  });
  const response = await loginOptions.POST(local("/api/auth/passkey/login/options", {}));
  assert.equal(response.status, 404);
  assert.equal(await errorMessage(response), "Passkey sign-in is not available.");
});

test("GET /api/settings does not contain passkey credential material", async () => {
  const publicKey = new Uint8Array([9, 9, 9, 9, 8, 7]);
  passkeys.createPasskey({
    id: "hiddenKey",
    name: "Hidden",
    publicKey,
    counter: 3,
    transports: ["usb"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
  const response = await settingsRoute.GET(
    new Request("http://localhost/api/settings", { headers: { cookie: await sessionCookie() } })
  );
  assert.equal(response.status, 200);
  const text = JSON.stringify(await response.json());
  assert.equal(text.includes(Buffer.from(publicKey).toString("base64url")), false);
  assert.equal(text.includes('"passkeys"'), false);
  assert.equal(text.includes("public_key"), false);
  assert.equal(text.includes('"passkeyMode":"off"'), true);
});

test("the last remote passkey cannot be deleted while stored mode is only", async () => {
  passkeys.createPasskey({
    id: "remoteDel",
    name: "Remote",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "example.com",
    deviceType: "singleDevice",
    backedUp: false,
  });
  passkeys.createPasskey({
    id: "localDel",
    name: "Local",
    publicKey: new Uint8Array([1, 2, 3, 4]),
    counter: 0,
    transports: ["internal"],
    rpId: "localhost",
    deviceType: "singleDevice",
    backedUp: false,
  });
  await settingsDb.updateSettings({ passkeyMode: "only" });
  const cookie = await sessionCookie();
  const denied = await credentialId.DELETE(
    new Request("http://localhost/api/auth/passkey/credentials/remoteDel", {
      method: "DELETE",
      headers: { cookie, origin: "http://localhost", host: "localhost" },
    }),
    { params: Promise.resolve({ id: "remoteDel" }) }
  );
  assert.equal(denied.status, 409);
  assert.match(await errorMessage(denied), /non-localhost domain/);
  assert.ok(passkeys.getPasskeyById("remoteDel"));

  const allowed = await credentialId.DELETE(
    new Request("http://localhost/api/auth/passkey/credentials/localDel", {
      method: "DELETE",
      headers: { cookie, origin: "http://localhost", host: "localhost" },
    }),
    { params: Promise.resolve({ id: "localDel" }) }
  );
  assert.equal(allowed.status, 200);
  assert.equal(passkeys.getPasskeyById("localDel"), null);
});
