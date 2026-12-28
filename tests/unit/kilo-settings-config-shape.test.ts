/**
 * Kilo reads its provider list from `~/.config/kilo/kilo.jsonc` and binds a stored credential
 * to the provider id; an auth.json entry must have type oauth | api | wellknown or Kilo drops it.
 * Everything runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import { parse } from "jsonc-parser";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-kilo-shape-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

// A stand-in `kilocode` binary so GET sees the CLI as installed and runnable.
const FAKE_BIN = path.join(TEST_ROOT, "kilocode");
fs.writeFileSync(FAKE_BIN, "#!/bin/sh\necho 1.0.0\n# PADDING_PADDING_PADDING\nexit 0\n");
fs.chmodSync(FAKE_BIN, 0o755);

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "kilo-shape-api-secret",
  JWT_SECRET: "kilo-shape-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_KILO_BIN: FAKE_BIN,
  CLI_CONFIG_HOME: undefined,
  XDG_CONFIG_HOME: undefined,
  APPDATA: undefined,
  INITIAL_PASSWORD: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;

const core = await import("../../src/lib/db/core.ts");
const kiloRoute = await import("../../src/app/api/cli-tools/kilo-settings/route.ts");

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
  fs.rmSync(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_HOME, { recursive: true });
});

const AUTH_PATH = path.join(TEST_HOME, ".local", "share", "kilo", "auth.json");
const CONFIG_PATH = path.join(TEST_HOME, ".config", "kilo", "kilo.jsonc");
const KEY = "synthetic-kilo-test-key";
const BODY = { baseUrl: "http://localhost:20128", apiKey: KEY, model: "gpt-5.6-sol" };

const authCookie = async () => {
  const token = await new SignJWT({ authenticated: true, sub: "kilo-shape-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};
const call = async (handler: (r: Request) => Promise<Response>, method: string, body?: object) =>
  handler(
    new Request("http://localhost/api/cli-tools/kilo-settings", {
      method,
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  );
const write = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};
const readConfig = () =>
  parse(fs.readFileSync(CONFIG_PATH, "utf8"), [], { allowTrailingComma: true });
const readAuth = () => JSON.parse(fs.readFileSync(AUTH_PATH, "utf8"));
const hasOmniRoute = async () => (await (await call(kiloRoute.GET, "GET")).json()).hasOmniRoute;

test("POST writes the omniroute provider into kilo.jsonc", async () => {
  const res = await call(kiloRoute.POST, "POST", BODY);
  assert.equal(res.status, 200);
  const provider = readConfig().provider.omniroute;
  assert.equal(provider.npm, "@ai-sdk/openai-compatible");
  assert.equal(provider.options.baseURL, "http://localhost:20128/v1");
  assert.ok(provider.models["gpt-5.6-sol"], "the chosen model is listed");
});

test("POST keeps the API key out of kilo.jsonc", async () => {
  await call(kiloRoute.POST, "POST", BODY);
  assert.ok(!fs.readFileSync(CONFIG_PATH, "utf8").includes(KEY));
  assert.equal(readConfig().provider.omniroute.options.apiKey, undefined);
});

test("POST stores the key as an auth entry Kilo decodes, under the provider id", async () => {
  await call(kiloRoute.POST, "POST", BODY);
  assert.deepEqual(readAuth().omniroute, { type: "api", key: KEY });
  assert.equal(readAuth()["openai-compatible"], undefined);
});

test("POST keeps the comments, keys and extra models already in kilo.jsonc", async () => {
  write(
    CONFIG_PATH,
    `{
  // my theme
  "theme": "dark",
  "provider": {
    "other": { "npm": "x" },
    "omniroute": { "models": { "my-model": { "name": "Mine" } } },
  },
}
`
  );
  const res = await call(kiloRoute.POST, "POST", BODY);
  assert.equal(res.status, 200);
  assert.match(fs.readFileSync(CONFIG_PATH, "utf8"), /\/\/ my theme/);
  const config = readConfig();
  assert.equal(config.theme, "dark");
  assert.equal(config.provider.other.npm, "x");
  assert.equal(config.provider.omniroute.models["my-model"].name, "Mine");
  assert.ok(config.provider.omniroute.models["gpt-5.6-sol"]);
});

test("POST replaces the undecodable entry an earlier version wrote", async () => {
  write(
    AUTH_PATH,
    JSON.stringify({
      "openai-compatible": { type: "api-key", apiKey: KEY, baseUrl: "http://localhost:20128/v1" },
      other: { type: "api", key: "keep" },
    })
  );
  await call(kiloRoute.POST, "POST", BODY);
  assert.equal(readAuth()["openai-compatible"], undefined);
  assert.deepEqual(readAuth().omniroute, { type: "api", key: KEY });
  assert.deepEqual(readAuth().other, { type: "api", key: "keep" });
});

test("POST keeps the other entries of auth.json", async () => {
  write(AUTH_PATH, JSON.stringify({ anthropic: { type: "oauth", refresh: "keep" } }));
  await call(kiloRoute.POST, "POST", BODY);
  assert.equal(readAuth().anthropic.refresh, "keep");
});

test("POST refuses an unparseable kilo.jsonc and writes nothing", async () => {
  const bytes = '{ "provider": { "omniroute": ';
  write(CONFIG_PATH, bytes);
  const res = await call(kiloRoute.POST, "POST", BODY);
  assert.equal(res.status, 409);
  assert.equal((await res.json()).error?.code, "config_unparseable");
  assert.equal(fs.readFileSync(CONFIG_PATH, "utf8"), bytes);
  assert.equal(fs.existsSync(AUTH_PATH), false, "auth.json must not be written either");
});

test("POST refuses a kilo.jsonc whose provider is not an object", async () => {
  const bytes = '{ "provider": [] }';
  write(CONFIG_PATH, bytes);
  const res = await call(kiloRoute.POST, "POST", BODY);
  assert.equal(res.status, 409);
  assert.equal(fs.readFileSync(CONFIG_PATH, "utf8"), bytes);
});

test("GET reports hasOmniRoute from kilo.jsonc", async () => {
  assert.equal(await hasOmniRoute(), false);
  write(
    CONFIG_PATH,
    '{\n  // set by hand\n  "provider": { "omniroute": { "options": { "baseURL": "https://gw.example/v1" } } }\n}\n'
  );
  assert.equal(await hasOmniRoute(), true);
});

test("GET ignores a stale auth.json entry without a kilo.jsonc provider", async () => {
  write(
    AUTH_PATH,
    JSON.stringify({
      "openai-compatible": { type: "api-key", apiKey: KEY, baseUrl: "http://localhost:20128/v1" },
    })
  );
  assert.equal(await hasOmniRoute(), false);
});

test("DELETE removes the provider from kilo.jsonc and the credential from auth.json", async () => {
  await call(kiloRoute.POST, "POST", BODY);
  const config = fs.readFileSync(CONFIG_PATH, "utf8").replace("{", '{\n  "theme": "dark",');
  fs.writeFileSync(CONFIG_PATH, config);
  assert.equal(await hasOmniRoute(), true);
  const res = await call(kiloRoute.DELETE, "DELETE");
  assert.equal(res.status, 200);
  assert.equal(await hasOmniRoute(), false);
  assert.equal(readConfig().provider.omniroute, undefined);
  assert.equal(readConfig().theme, "dark");
  assert.equal(readAuth().omniroute, undefined);
});

test("DELETE with a malformed auth.json leaves kilo.jsonc as it was", async () => {
  await call(kiloRoute.POST, "POST", BODY);
  const configBytes = fs.readFileSync(CONFIG_PATH, "utf8");
  fs.writeFileSync(AUTH_PATH, "{ not json");
  const res = await call(kiloRoute.DELETE, "DELETE");
  assert.equal(res.status, 500);
  assert.equal(fs.readFileSync(CONFIG_PATH, "utf8"), configBytes, "kilo.jsonc must not be edited");
  assert.equal(fs.readFileSync(AUTH_PATH, "utf8"), "{ not json");
});
