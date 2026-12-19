// A fresh source install runs `npm run setup:dev`, which copies `.env.example` and so sets
// INITIAL_PASSWORD=CHANGEME. That placeholder is not a headless deploy's chosen password: it
// must NOT mark onboarding complete, or the first-run wizard and the Home readiness card are
// skipped and the operator is left on a login screen with the public default password.
// A real (non-placeholder) INITIAL_PASSWORD keeps the headless auto-complete.
// GET /api/settings/require-login reports `passwordIsDefault` so the wizard can ask the
// operator to replace the placeholder instead of saying "password already set".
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

test("require-login GET reports passwordIsDefault for the placeholder", async () => {
  const hash = await managementPassword.hashManagementPassword("CHANGEME");
  await settingsDb.updateSettings({ password: hash, requireLogin: true });
  const res = await route.GET(new Request("http://localhost:20128/api/settings/require-login"));
  const body = await res.json();
  assert.equal(body.hasPassword, true);
  assert.equal(body.passwordIsDefault, true);
});

test("require-login GET reports passwordIsDefault=false for a chosen password", async () => {
  const hash = await managementPassword.hashManagementPassword("operator-chosen-secret");
  await settingsDb.updateSettings({ password: hash, requireLogin: true });
  const res = await route.GET(new Request("http://localhost:20128/api/settings/require-login"));
  const body = await res.json();
  assert.equal(body.hasPassword, true);
  assert.equal(body.passwordIsDefault, false);
});
