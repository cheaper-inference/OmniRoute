/**
 * CLAUDE_SETTINGS_EXTRA_ENV_ENABLED (opt-in, default off).
 *
 * The dashboard's Claude Code card writes the gateway env (base URL, token, model pins) into
 * ~/.claude/settings.json. `omniroute launch claude --private` also sets
 * CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1, which the card never wrote. With the flag on the
 * route adds that one key; Reset removes it again. With the flag off nothing changes.
 *
 * Runs against a throwaway HOME and DATA_DIR. The flag is read from the environment (no DB override).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const FLAG = "CLAUDE_SETTINGS_EXTRA_ENV_ENABLED";
const EXTRA_KEY = "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-claude-extra-env-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "claude-extra-env-api-secret",
  JWT_SECRET: "claude-extra-env-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_CONFIG_HOME: undefined,
  XDG_CONFIG_HOME: undefined,
  INITIAL_PASSWORD: undefined,
  [FLAG]: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;

const core = await import("../../src/lib/db/core.ts");
const { clearFeatureFlagOverrideCache } = await import("../../src/lib/db/featureFlags.ts");
const route = await import("../../src/app/api/cli-tools/claude-settings/route.ts");
const { getCliPrimaryConfigPath } = await import("../../src/shared/services/cliRuntime.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");

test.after(() => {
  core.resetDbInstance();
  os.homedir = originalHomedir;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  delete process.env[FLAG];
  fs.rmSync(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_HOME, { recursive: true });
});

const settingsPath = () => getCliPrimaryConfigPath("claude") as string;
const readSettings = () => JSON.parse(fs.readFileSync(settingsPath(), "utf8"));
const seed = (settings: unknown) => {
  fs.mkdirSync(path.dirname(settingsPath()), { recursive: true });
  fs.writeFileSync(settingsPath(), JSON.stringify(settings));
};

const authCookie = async (): Promise<string> => {
  const token = await new SignJWT({ authenticated: true, sub: "claude-extra-env-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

const call = async (handler: (request: Request) => Promise<Response>, body?: unknown) =>
  handler(
    new Request("http://localhost/api/cli-tools/claude-settings", {
      method: body === undefined ? "DELETE" : "POST",
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  );

const GATEWAY_ENV = {
  ANTHROPIC_BASE_URL: "http://localhost:20128",
  ANTHROPIC_AUTH_TOKEN: "extra-env-test-token",
  ANTHROPIC_DEFAULT_SONNET_MODEL: "m-1",
};

test("the flag is registered and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
  assert.ok(def, `${FLAG} must be a registered feature flag`);
  assert.equal(def.defaultValue, "false");
  assert.equal(def.type, "boolean");
});

for (const off of [undefined, "", "0", "false", "no"]) {
  test(`flag off (${JSON.stringify(off)}): POST writes exactly the posted env`, async () => {
    if (off !== undefined) process.env[FLAG] = off;
    const res = await call(route.POST, { env: GATEWAY_ENV });
    assert.equal(res.status, 200);
    assert.deepEqual(readSettings(), { env: GATEWAY_ENV });
  });
}

test("flag on: POST also writes CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 and keeps the rest", async () => {
  process.env[FLAG] = "true";
  seed({ model: "keep-me", env: { SOME_OTHER_KEY: "kept" } });
  const res = await call(route.POST, { env: GATEWAY_ENV });
  assert.equal(res.status, 200);
  assert.deepEqual(readSettings(), {
    model: "keep-me",
    env: { SOME_OTHER_KEY: "kept", [EXTRA_KEY]: "1", ...GATEWAY_ENV },
  });
});

test("flag on: a value the request sets itself wins, and the cache-cost key is never written", async () => {
  process.env[FLAG] = "true";
  const res = await call(route.POST, { env: { ...GATEWAY_ENV, [EXTRA_KEY]: "0" } });
  assert.equal(res.status, 200);
  const env = readSettings().env;
  assert.equal(env[EXTRA_KEY], "0");
  assert.equal("ENABLE_PROMPT_CACHING_1H" in env, false);
});

test("flag on: a value already in settings.json is kept by the write and by Reset", async () => {
  process.env[FLAG] = "true";
  seed({ env: { [EXTRA_KEY]: "0" } });
  assert.equal((await call(route.POST, { env: GATEWAY_ENV })).status, 200);
  assert.deepEqual(readSettings(), { env: { [EXTRA_KEY]: "0", ...GATEWAY_ENV } });
  assert.equal((await call(route.DELETE)).status, 200);
  assert.deepEqual(readSettings(), { env: { [EXTRA_KEY]: "0" } });
});

test("a flag that cannot be read counts as off and blocks neither the write nor Reset", async (t) => {
  process.env[FLAG] = "true";
  const db = core.getDbInstance();
  const prepare = db.prepare.bind(db);
  t.mock.method(db, "prepare", (sql: string) => {
    if (sql.includes("FROM key_value WHERE namespace = ? AND key = ?")) throw new Error("no store");
    return prepare(sql);
  });
  clearFeatureFlagOverrideCache();
  assert.equal((await call(route.POST, { env: GATEWAY_ENV })).status, 200);
  assert.deepEqual(readSettings(), { env: GATEWAY_ENV });
  assert.equal((await call(route.DELETE)).status, 200);
  assert.deepEqual(readSettings(), {});
});

test("flag on: Reset removes the key the flag wrote, with the gateway keys", async () => {
  process.env[FLAG] = "true";
  await call(route.POST, { env: { ...GATEWAY_ENV, KEEP_ME: "yes" } });
  assert.equal(readSettings().env[EXTRA_KEY], "1");
  const res = await call(route.DELETE);
  assert.equal(res.status, 200);
  assert.deepEqual(readSettings(), { env: { KEEP_ME: "yes" } });
});

test("flag off: Reset leaves a CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC the user set themselves", async () => {
  seed({ env: { ...GATEWAY_ENV, [EXTRA_KEY]: "1" } });
  const res = await call(route.DELETE);
  assert.equal(res.status, 200);
  assert.deepEqual(readSettings(), { env: { [EXTRA_KEY]: "1" } });
});
