// The login refuses a password longer than 200 characters. First-run setup, `omniroute setup` and
// `omniroute reset-password` used to save one anyway, and its owner could not sign in again.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("../../bin/omniroute.mjs", import.meta.url));
const home = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-password-length-"));
process.env.DATA_DIR = path.join(home, "data");
process.env.JWT_SECRET = "password-length-jwt-secret";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { getSettings, updateSettings } = await import("../../src/lib/db/settings.ts");
const { ensurePersistentManagementPasswordHash, hashManagementPassword } =
  await import("../../src/lib/auth/managementPassword.ts");
const requireLogin = await import("../../src/app/api/settings/require-login/route.ts");
const login = await import("../../src/app/api/auth/login/route.ts");
// The login sets its cookie through next/headers, which has no request scope here.
login.authRouteInternals.getCookieStore = (async () => ({ set() {} })) as never;

const LONGEST = "b".repeat(200);
const TOO_LONG = "a".repeat(201);

const post = (url: string, body: object) =>
  new Request(`http://localhost:20128${url}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }) as never;
const save = (password: string) =>
  requireLogin.POST(post("/api/settings/require-login", { requireLogin: true, password }));
const signIn = (password: string) => login.POST(post("/api/auth/login", { password }));

/** Runs the real command in its own process, as a person does while the server is stopped. */
function omniroute(args: string[], input = "") {
  core.resetDbInstance();
  const run = spawnSync(process.execPath, [CLI, ...args], {
    input,
    encoding: "utf8",
    timeout: 60_000,
    env: {
      ...process.env,
      HOME: home,
      CI: "1",
      NO_UPDATE_NOTIFIER: "1",
      OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
      OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
      STORAGE_ENCRYPTION_KEY: "0".repeat(64),
    },
  });
  invalidateDbCache("settings");
  return { status: run.status, output: run.stdout + run.stderr };
}

test.beforeEach(() => updateSettings({ password: "" }));

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("first-run setup saves 200 characters and the login accepts them", async () => {
  assert.equal((await save(LONGEST)).status, 200);
  assert.equal((await signIn(LONGEST)).status, 200);
});

test("first-run setup refuses 201 characters, says why and saves nothing", async () => {
  const response = await save(TOO_LONG);

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: {
      message: "Invalid request",
      details: [{ field: "password", message: "Password must be at most 200 characters" }],
    },
  });
  assert.equal((await getSettings()).password, "");
});

test("omniroute setup refuses 201 characters, says why and saves nothing", async () => {
  const { status, output } = omniroute(["setup", "--non-interactive", "--password", TOO_LONG]);

  assert.equal(status, 1, output);
  assert.match(output, /Password must be at most 200 characters/);
  assert.equal((await getSettings()).password, "");
});

test("omniroute reset-password refuses 201 characters and keeps the current password", async () => {
  await updateSettings({ password: await hashManagementPassword("the-current-one") });

  const { status, output } = omniroute(["reset-password"], `${TOO_LONG}\n`);

  assert.equal(status, 1, output);
  assert.match(output, /Password must be at most 200 characters/);
  assert.equal((await signIn("the-current-one")).status, 200);
});

test("omniroute reset-password lets in whoever a longer password had locked out", async () => {
  await updateSettings({ password: await hashManagementPassword(TOO_LONG) });
  assert.equal((await signIn(TOO_LONG)).status, 400);

  const { status, output } = omniroute(["reset-password"], `${LONGEST}\n`);

  assert.equal(status, 0, output);
  assert.equal((await signIn(LONGEST)).status, 200);
});

/** Starts from a data directory with no saved password, as the server does on its first run. */
async function startWith(initialPassword: string) {
  const warnings: string[] = [];
  const logger = { log() {}, warn: (line: string) => warnings.push(line) };
  const { source } = await ensurePersistentManagementPasswordHash({
    initialPassword,
    logger,
    source: "startup",
  });
  assert.equal(source, "env");
  return warnings;
}

test("the server warns at startup when INITIAL_PASSWORD is too long to sign in with", async () => {
  const warnings = await startWith(TOO_LONG);

  assert.equal((await signIn(TOO_LONG)).status, 400);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /longer than 200 characters/);
  assert.match(warnings[0], /omniroute reset-password/);
  assert.match(warnings[0], /node bin\/reset-password\.mjs/);
  assert.ok(!warnings[0].includes(TOO_LONG), "the log must not carry the password");
});

test("the server starts without a warning when INITIAL_PASSWORD has 200 characters", async () => {
  assert.deepEqual(await startWith(LONGEST), []);
  assert.equal((await signIn(LONGEST)).status, 200);
});
