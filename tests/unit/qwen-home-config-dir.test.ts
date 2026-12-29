/**
 * Qwen Code reads its global dir from $QWEN_HOME (tilde-expanded) and falls back to ~/.qwen.
 * The Qwen Code card must write settings.json and .env where the client reads them.
 * Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-qwen-home-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
const QWEN_DIR = path.join(TEST_ROOT, "custom-qwen");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "qwen-home-api-secret",
  JWT_SECRET: "qwen-home-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_CONFIG_HOME: undefined,
  QWEN_HOME: undefined,
  INITIAL_PASSWORD: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;

const core = await import("../../src/lib/db/core.ts");
const { getCliConfigPaths } = await import("../../src/shared/services/cliRuntime.ts");
const { checkToolConfigStatus } = await import("../../src/lib/cliTools/checkToolConfigStatus.ts");
const qwenRoute = await import("../../src/app/api/cli-tools/qwen-settings/route.ts");
const { SignJWT } = await import("jose");

test.afterEach(() => {
  delete process.env.QWEN_HOME;
});

test.after(() => {
  core.resetDbInstance();
  os.homedir = originalHomedir;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const request = async (method: string, body?: unknown): Promise<Request> => {
  const token = await new SignJWT({ authenticated: true, sub: "qwen-home-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return new Request("http://localhost/api/cli-tools/qwen-settings", {
    method,
    headers: {
      cookie: `auth_token=${token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
};

test("QWEN_HOME is the Qwen Code config directory", () => {
  process.env.QWEN_HOME = QWEN_DIR;
  assert.deepEqual(getCliConfigPaths("qwen"), {
    settings: path.join(QWEN_DIR, "settings.json"),
    env: path.join(QWEN_DIR, ".env"),
  });
});

test("QWEN_HOME expands a leading ~ the way Qwen Code does", () => {
  process.env.QWEN_HOME = "~/qwen-elsewhere";
  assert.equal(
    getCliConfigPaths("qwen")?.settings,
    path.join(TEST_HOME, "qwen-elsewhere", "settings.json")
  );
});

test("without QWEN_HOME the paths stay under ~/.qwen", () => {
  assert.deepEqual(getCliConfigPaths("qwen"), {
    settings: path.join(TEST_HOME, ".qwen", "settings.json"),
    env: path.join(TEST_HOME, ".qwen", ".env"),
  });
});

test("a blank or relative QWEN_HOME falls back to ~/.qwen", () => {
  for (const value of ["", "   ", "relative/qwen"]) {
    process.env.QWEN_HOME = value;
    assert.equal(
      getCliConfigPaths("qwen")?.settings,
      path.join(TEST_HOME, ".qwen", "settings.json"),
      `QWEN_HOME=${JSON.stringify(value)}`
    );
  }
});

test("the card writes settings.json and .env under QWEN_HOME and reads them back", async () => {
  process.env.QWEN_HOME = QWEN_DIR;
  const response = await qwenRoute.POST(
    await request("POST", {
      baseUrl: "http://localhost:20128",
      apiKey: "sk_omniroute",
      model: "qwen/qwen3.8-max-preview",
    })
  );
  assert.equal(response.status, 200);

  const settingsPath = path.join(QWEN_DIR, "settings.json");
  assert.ok(fs.existsSync(settingsPath), "settings.json lands in QWEN_HOME");
  assert.match(fs.readFileSync(path.join(QWEN_DIR, ".env"), "utf8"), /^OMNIROUTE_API_KEY=/m);
  assert.equal(fs.existsSync(path.join(TEST_HOME, ".qwen")), false, "nothing under ~/.qwen");
  assert.equal(await checkToolConfigStatus("qwen"), "configured");
});
