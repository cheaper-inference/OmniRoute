// INITIAL_PASSWORD set to the well-known default password (CHANGEME) is not a headless deploy's
// chosen password: it must NOT mark onboarding complete, or the first-run wizard and the Home
// readiness card are skipped and the operator is left on a login screen with the public default
// password. A real (non-placeholder) INITIAL_PASSWORD keeps the headless auto-complete.
// GET /api/settings/require-login reports `passwordIsDefault` so the wizard can ask the
// operator to replace the placeholder instead of saying "password already set". The route is
// public, so only a signed-in dashboard session gets that answer; anyone else reads false.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-first-run-default-pw-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  INITIAL_PASSWORD: process.env.INITIAL_PASSWORD,
  JWT_SECRET: process.env.JWT_SECRET,
};
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "first-run-default-password-jwt-secret";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const managementPassword = await import("../../src/lib/auth/managementPassword.ts");
const route = await import("../../src/app/api/settings/require-login/route.ts");
const sessionToken = await import("../../src/shared/utils/dashboardSessionToken.ts");

const ROUTE_URL = "http://localhost:20128/api/settings/require-login";
const originalGetCookieStore = route.requireLoginRouteInternals.getCookieStore;

async function getRequireLogin(session: "signed-in" | "anonymous") {
  if (session === "signed-in") {
    const token = await sessionToken.mintDashboardSessionToken(
      sessionToken.getDashboardJwtSecret()
    );
    route.requireLoginRouteInternals.getCookieStore = (async () => ({
      get: (name: string) =>
        name === sessionToken.DASHBOARD_SESSION_COOKIE ? { name, value: token } : undefined,
    })) as unknown as typeof originalGetCookieStore;
  }
  try {
    const res = await route.GET(new Request(ROUTE_URL));
    return await res.json();
  } finally {
    route.requireLoginRouteInternals.getCookieStore = originalGetCookieStore;
  }
}

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.INITIAL_PASSWORD;
}

test.beforeEach(() => resetStorage());

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test("INITIAL_PASSWORD=CHANGEME does not mark onboarding complete", async () => {
  process.env.INITIAL_PASSWORD = "CHANGEME";
  const settings = await settingsDb.getSettings();
  assert.notEqual(settings.setupComplete, true);
  // Login stays required: the placeholder is still a password that guards the dashboard.
  assert.equal(settings.requireLogin, true);
});

test("a real INITIAL_PASSWORD still auto-completes onboarding (headless deploy)", async () => {
  process.env.INITIAL_PASSWORD = "an-operator-chosen-secret";
  const settings = await settingsDb.getSettings();
  assert.equal(settings.setupComplete, true);
  assert.equal(settings.requireLogin, true);
});

test("bootstrapping the hash from CHANGEME leaves setupComplete false", async () => {
  process.env.INITIAL_PASSWORD = "CHANGEME";
  const result = await managementPassword.ensurePersistentManagementPasswordHash({
    initialPassword: "CHANGEME",
  });
  assert.ok(result.hash, "the placeholder is still hashed so login works");
  const settings = await settingsDb.getSettings();
  assert.notEqual(settings.setupComplete, true);
});

test("require-login GET reports passwordIsDefault for the placeholder to a signed-in session", async () => {
  const hash = await managementPassword.hashManagementPassword("CHANGEME");
  await settingsDb.updateSettings({ password: hash, requireLogin: true });
  const body = await getRequireLogin("signed-in");
  assert.equal(body.authenticated, true);
  assert.equal(body.hasPassword, true);
  assert.equal(body.passwordIsDefault, true);
});

test("require-login GET without a dashboard session never reports passwordIsDefault", async () => {
  // Public route with relaxed CORS: an anonymous peer must not learn that the install still
  // uses the well-known default password, stored or only in INITIAL_PASSWORD.
  const hash = await managementPassword.hashManagementPassword("CHANGEME");
  await settingsDb.updateSettings({ password: hash, requireLogin: true });
  const stored = await getRequireLogin("anonymous");
  assert.equal(stored.authenticated, false);
  assert.equal(stored.hasPassword, true);
  assert.equal(stored.passwordIsDefault, false);

  resetStorage();
  process.env.INITIAL_PASSWORD = "CHANGEME";
  const fromEnv = await getRequireLogin("anonymous");
  assert.equal(fromEnv.authenticated, false);
  assert.equal(fromEnv.hasPassword, true);
  assert.equal(fromEnv.passwordIsDefault, false);
});

test("require-login GET reports passwordIsDefault=false for a chosen password", async () => {
  const hash = await managementPassword.hashManagementPassword("operator-chosen-secret");
  await settingsDb.updateSettings({ password: hash, requireLogin: true });
  const body = await getRequireLogin("signed-in");
  assert.equal(body.authenticated, true);
  assert.equal(body.hasPassword, true);
  assert.equal(body.passwordIsDefault, false);
});
