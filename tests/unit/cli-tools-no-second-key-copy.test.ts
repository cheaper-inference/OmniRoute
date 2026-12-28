/**
 * The Kilo and Oh My Pi settings routes must not copy the API key into a second
 * store that the client never reads:
 *
 * - Kilo reads its provider from `kilo.jsonc` and the key from its own
 *   `auth.json`, under the `omniroute` entry. The VS Code user `settings.json`
 *   is shared and often synced, and the Kilo extension has no
 *   `kilocode.customProvider` / `kilocode.defaultModel` setting.
 * - Oh My Pi takes the key from the `apiKey` of the provider in `models.yml`.
 *   Its credential store only accepts an `api_key` row whose data has a `key`
 *   field, so the `{ apiKey, baseUrl }` row OmniRoute wrote to `agent.db` was
 *   ignored.
 *
 * Reset (DELETE) keeps removing what older versions wrote. Everything runs in a
 * throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import Database from "better-sqlite3";
import { parse } from "jsonc-parser";
import { resolveVscodeSettingsPath } from "../../bin/cli/utils/vscodeSettings.mjs";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-cli-no-second-copy-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  APPDATA: path.join(TEST_HOME, "AppData", "Roaming"),
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "cli-no-second-copy-api-secret",
  JWT_SECRET: "cli-no-second-copy-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_CONFIG_HOME: undefined,
  XDG_CONFIG_HOME: undefined,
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
const ompRoute = await import("../../src/app/api/cli-tools/omp-settings/route.ts");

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

const authCookie = async (): Promise<string> => {
  const token = await new SignJWT({ authenticated: true, sub: "cli-no-second-copy-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

const send = async (
  handler: (request: Request) => Promise<Response>,
  name: string,
  method: string,
  body?: Record<string, unknown>
) =>
  handler(
    new Request(`http://localhost/api/cli-tools/${name}`, {
      method,
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  );

const BODY = { baseUrl: "http://localhost:20128", apiKey: "key-for-copy-test", model: "m-1" };
const vscodeSettingsPath = () => path.join(TEST_HOME, ".config", "Code", "User", "settings.json");
const kiloAuthPath = () => path.join(TEST_HOME, ".local", "share", "kilo", "auth.json");
const ompDbPath = () => path.join(TEST_HOME, ".omp", "agent", "agent.db");

function seedOmpDb(rows: Array<[string, string]> = []) {
  fs.mkdirSync(path.dirname(ompDbPath()), { recursive: true });
  const db = new Database(ompDbPath());
  db.exec(
    "CREATE TABLE IF NOT EXISTS auth_credentials (provider TEXT NOT NULL, credential_type TEXT NOT NULL, data TEXT, disabled_cause TEXT, identity_key TEXT, created_at INTEGER, updated_at INTEGER)"
  );
  for (const [provider, data] of rows) {
    db.prepare(
      "INSERT INTO auth_credentials (provider, credential_type, data) VALUES (?, 'api_key', ?)"
    ).run(provider, data);
  }
  db.close();
}

const ompCredentialRows = (provider: string) => {
  const db = new Database(ompDbPath(), { readonly: true });
  try {
    return db.prepare("SELECT data FROM auth_credentials WHERE provider = ?").all(provider);
  } finally {
    db.close();
  }
};

test("kilo POST: the key goes to auth.json and not into the VS Code settings.json", async () => {
  const vscodeBytes = JSON.stringify({ "editor.fontSize": 15 }, null, 2);
  fs.mkdirSync(path.dirname(vscodeSettingsPath()), { recursive: true });
  fs.writeFileSync(vscodeSettingsPath(), vscodeBytes);

  const res = await send(kiloRoute.POST, "kilo-settings", "POST", BODY);

  assert.equal(res.status, 200);
  const auth = JSON.parse(fs.readFileSync(kiloAuthPath(), "utf8"));
  assert.equal(auth.omniroute.key, "key-for-copy-test");
  assert.equal(fs.readFileSync(vscodeSettingsPath(), "utf8"), vscodeBytes);
});

test("kilo POST: does not create a VS Code settings.json", async () => {
  const res = await send(kiloRoute.POST, "kilo-settings", "POST", BODY);
  assert.equal(res.status, 200);
  assert.equal(fs.existsSync(vscodeSettingsPath()), false);
});

test("kilo DELETE: still removes the settings an older version wrote to VS Code", async () => {
  fs.mkdirSync(path.dirname(vscodeSettingsPath()), { recursive: true });
  fs.writeFileSync(
    vscodeSettingsPath(),
    JSON.stringify({
      "editor.fontSize": 15,
      "kilocode.customProvider": { name: "OmniRoute", apiKey: "key-for-copy-test" },
      "kilocode.defaultModel": "m-1",
    })
  );
  fs.mkdirSync(path.dirname(kiloAuthPath()), { recursive: true });
  fs.writeFileSync(kiloAuthPath(), JSON.stringify({ "openai-compatible": { apiKey: "k" } }));

  const res = await send(kiloRoute.DELETE, "kilo-settings", "DELETE");

  assert.equal(res.status, 200);
  const settings = JSON.parse(fs.readFileSync(vscodeSettingsPath(), "utf8"));
  assert.deepEqual(settings, { "editor.fontSize": 15 });
});

test("kilo DELETE: removes what setup-kilo wrote to VS Code, and keeps the comments", async () => {
  const settingsPath = resolveVscodeSettingsPath();
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  fs.writeFileSync(
    settingsPath,
    '{\n  // easier on the eyes\n  "editor.fontSize": 15,\n' +
      '  "kilocode.customProvider": { "apiKey": "key-for-copy-test" },\n' +
      '  "kilocode.defaultModel": "m-1",\n}\n'
  );
  fs.mkdirSync(path.dirname(kiloAuthPath()), { recursive: true });
  fs.writeFileSync(kiloAuthPath(), JSON.stringify({ omniroute: { key: "k" } }));

  const res = await send(kiloRoute.DELETE, "kilo-settings", "DELETE");

  assert.equal(res.status, 200);
  const after = fs.readFileSync(settingsPath, "utf8");
  assert.match(after, /\/\/ easier on the eyes/);
  assert.deepEqual(parse(after), { "editor.fontSize": 15 });
});

test("omp POST: the key goes to models.yml and not into agent.db", async () => {
  seedOmpDb();

  const res = await send(ompRoute.POST, "omp-settings", "POST", {
    baseUrl: BODY.baseUrl,
    apiKey: BODY.apiKey,
  });

  assert.equal(res.status, 200);
  const models = fs.readFileSync(path.join(TEST_HOME, ".omp", "agent", "models.yml"), "utf8");
  // models.yml names the environment variable; the key itself is never written to disk.
  assert.doesNotMatch(models, /key-for-copy-test/);
  assert.match(models, /apiKey: OMNIROUTE_API_KEY/);
  assert.deepEqual(ompCredentialRows("omniroute"), []);
});

test("omp POST: succeeds when omp has not created agent.db yet, and does not create it", async () => {
  const res = await send(ompRoute.POST, "omp-settings", "POST", {
    baseUrl: BODY.baseUrl,
    apiKey: BODY.apiKey,
  });

  assert.equal(res.status, 200, `status ${res.status}`);
  assert.equal(fs.existsSync(ompDbPath()), false);
});

test("omp DELETE: still removes a credentials row an older version wrote", async () => {
  seedOmpDb([
    ["omniroute", JSON.stringify({ apiKey: "key-for-copy-test", baseUrl: "http://x/v1" })],
    ["other", JSON.stringify({ key: "keep-me" })],
  ]);

  const res = await send(ompRoute.DELETE, "omp-settings", "DELETE");

  assert.equal(res.status, 200);
  assert.deepEqual(ompCredentialRows("omniroute"), []);
  assert.equal(ompCredentialRows("other").length, 1);
});
