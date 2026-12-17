import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-install-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "agy-install-route-api-key-secret";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("@/lib/db/settings");
const { isAlwaysProtectedPath, isLocalOnlyPath, SPAWN_CAPABLE_PATTERNS } =
  await import("../../src/server/authz/routeGuard.ts");
const routeModule = await import("../../src/app/api/providers/agy-auth/install-cli/route.ts");

const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;
const ORIGINAL_JWT_SECRET = process.env.JWT_SECRET;
const ORIGINAL_ALLOW_INSTALL = process.env.OMNIROUTE_AGY_ALLOW_INSTALL;

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.INITIAL_PASSWORD;
  delete process.env.JWT_SECRET;
  delete process.env.OMNIROUTE_AGY_ALLOW_INSTALL;
}

async function createSessionToken() {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  return new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(secret);
}

function makeRequest(method: string, body?: unknown, token?: string) {
  return new Request("http://localhost/api/providers/agy-auth/install-cli", {
    method,
    headers: {
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
      ...(token ? { cookie: `auth_token=${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

test.beforeEach(() => {
  resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });

  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;

  if (ORIGINAL_JWT_SECRET === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT_SECRET;

  if (ORIGINAL_ALLOW_INSTALL === undefined) delete process.env.OMNIROUTE_AGY_ALLOW_INSTALL;
  else process.env.OMNIROUTE_AGY_ALLOW_INSTALL = ORIGINAL_ALLOW_INSTALL;
});

test("/api/providers/agy-auth/install-cli is classified LOCAL_ONLY, always-protected, and spawn-capable", () => {
  const routePath = "/api/providers/agy-auth/install-cli";
  assert.equal(isLocalOnlyPath(routePath), true);
  assert.equal(isAlwaysProtectedPath(routePath), true);
  assert.equal(
    SPAWN_CAPABLE_PATTERNS.some((pattern) => pattern.test(routePath)),
    true
  );
});

test("GET /api/providers/agy-auth/install-cli reports command and opt-in flag (disabled by default)", async () => {
  process.env.JWT_SECRET = "agy-install-jwt-secret";
  await updateSettings({ requireLogin: true, password: "hashed-password" });
  const token = await createSessionToken();

  const response = await routeModule.GET(makeRequest("GET", undefined, token));
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 200);
  assert.equal(body.installEnabled, false);
  assert.equal(typeof body.installed, "boolean");
  assert.match(String(body.installCommand), /antigravity\.google\/cli\/install/);
});

test("POST /api/providers/agy-auth/install-cli rejects unauthenticated and invalid payloads", async () => {
  process.env.INITIAL_PASSWORD = "route-auth-required";
  const unauth = await routeModule.POST(makeRequest("POST", { confirm: true }));
  assert.equal(unauth.status, 401);

  delete process.env.INITIAL_PASSWORD;
  process.env.JWT_SECRET = "agy-install-jwt-secret";
  await updateSettings({ requireLogin: true, password: "hashed-password" });
  const token = await createSessionToken();

  const invalid = await routeModule.POST(makeRequest("POST", { confirm: false }, token));
  assert.equal(invalid.status, 400);
});

test("POST /api/providers/agy-auth/install-cli returns 403 when OMNIROUTE_AGY_ALLOW_INSTALL is disabled", async () => {
  process.env.JWT_SECRET = "agy-install-jwt-secret";
  await updateSettings({ requireLogin: true, password: "hashed-password" });
  const token = await createSessionToken();

  const response = await routeModule.POST(makeRequest("POST", { confirm: true }, token));
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 403);
  assert.equal(body.code, "agy_install_disabled");
  assert.equal(body.installEnabled, false);
  assert.match(String(body.installCommand), /antigravity\.google\/cli\/install/);
});
