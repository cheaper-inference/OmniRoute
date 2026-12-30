/**
 * Saving a role through /api/cli-tools/omp-settings must touch ONLY the
 * `modelRoles` entries asked for. Against a realistic ~/.omp/agent pair it pins:
 *   (a) the models.yml `providers` block is not replaced,
 *   (b) credentials / apiKey are not cleared,
 *   (c) per-model metadata is not discarded,
 *   (d) other roles are not rewritten,
 *   (e) unrelated config.yml keys and comments survive byte-for-byte.
 *
 * Runs against a throwaway HOME + DATA_DIR — never the real `~/.omp`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { load as yamlLoad } from "js-yaml";
import { SignJWT } from "jose";
import Database from "better-sqlite3";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-omp-settings-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
const TEST_DATA_DIR = path.join(TEST_ROOT, "data");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  LOCALAPPDATA: path.join(TEST_HOME, "AppData", "Local"),
  DATA_DIR: TEST_DATA_DIR,
  API_KEY_SECRET: "omp-settings-api-secret",
  JWT_SECRET: "omp-settings-jwt-secret",
  INITIAL_PASSWORD: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;

const core = await import("../../src/lib/db/core.ts");
const route = await import("../../src/app/api/cli-tools/omp-settings/route.ts");

const ompDir = () => path.join(TEST_HOME, ".omp", "agent");
const modelsPath = () => path.join(ompDir(), "models.yml");
const configPath = () => path.join(ompDir(), "config.yml");
const backupDir = () => path.join(TEST_DATA_DIR, "backups", "omp");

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
  fs.rmSync(backupDir(), { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(ompDir(), { recursive: true });
  // The omp CLI owns agent.db; simulate it so the credential write succeeds.
  const db = new Database(path.join(ompDir(), "agent.db"));
  db.exec(
    "CREATE TABLE IF NOT EXISTS auth_credentials (provider TEXT NOT NULL, credential_type TEXT NOT NULL, data TEXT, disabled_cause TEXT, identity_key TEXT, created_at INTEGER, updated_at INTEGER)"
  );
  db.close();
});

const authCookie = async (): Promise<string> => {
  const token = await new SignJWT({ authenticated: true, sub: "omp-settings-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

const request = async (method: string, body?: Record<string, unknown>) =>
  new Request("http://localhost/api/cli-tools/omp-settings", {
    method,
    headers: { cookie: await authCookie(), "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

const post = async (body: Record<string, unknown>) =>
  route.POST(await request("POST", { baseUrl: "http://localhost:20128", ...body }));

type YamlDoc = Record<string, Record<string, Record<string, unknown>>>;
const readYaml = (file: string) => yamlLoad(fs.readFileSync(file, "utf8")) as YamlDoc;

const MODELS_YML = `# omp providers
providers:
  ollama:
    baseUrl: http://127.0.0.1:11434/v1
    api: openai-completions
  omniroute:
    baseUrl: http://127.0.0.1:20128/v1
    apiKey: sk-user-literal-key
    api: openai-completions
    models:
      - id: cc/claude-opus-5-5
        name: Opus
        reasoning: true
        input: [text, image]
        contextWindow: 1000000
      - id: cc/claude-sonnet-5
`;

const CONFIG_YML = `symbolPreset: nerd
theme:
  dark: red-line
modelRoles:
  slow: omniroute/cc/claude-opus-5-5
  plan: openai/gpt-x
  my-custom: anthropic/claude-x
# keep this comment
disabledExtensions:
    - remote
    - handoff
retry:
  fallbackChains:
    {}
bash:
  allowCompoundCommands: true
`;

test("role save keeps providers, credentials, model metadata, other roles and unrelated keys", async () => {
  fs.writeFileSync(modelsPath(), MODELS_YML);
  fs.writeFileSync(configPath(), CONFIG_YML);

  const res = await post({
    baseUrl: "http://127.0.0.1:20128",
    roles: { default: "cc/claude-sonnet-5" },
  });
  assert.equal(res.status, 200);

  // (a)(b)(c) models.yml is not rewritten at all: providers, literal apiKey and
  // per-model metadata are all still there, byte-identical.
  assert.equal(fs.readFileSync(modelsPath(), "utf8"), MODELS_YML);

  // (d)(e) config.yml differs from the original by exactly the one new role line.
  const next = fs.readFileSync(configPath(), "utf8");
  const before = CONFIG_YML.split("\n");
  const after = next.split("\n");
  assert.deepEqual(
    after.filter((line) => !before.includes(line)),
    ["  default: omniroute/cc/claude-sonnet-5"]
  );
  assert.deepEqual(
    before.filter((line) => !after.includes(line)),
    []
  );
  assert.ok(next.includes("# keep this comment\n"));
  assert.ok(next.includes("    - remote\n"));
  const config = yamlLoad(next) as { modelRoles: Record<string, string>; theme: { dark: string } };
  assert.deepEqual(config.modelRoles, {
    slow: "omniroute/cc/claude-opus-5-5",
    plan: "openai/gpt-x",
    "my-custom": "anthropic/claude-x",
    default: "omniroute/cc/claude-sonnet-5",
  });
  assert.equal(config.theme.dark, "red-line");
});

test("role save on a machine with no provider yet still creates it", async () => {
  fs.writeFileSync(configPath(), CONFIG_YML);
  const res = await post({
    baseUrl: "http://localhost:20128",
    roles: { smol: "cc/claude-sonnet-5" },
  });
  assert.equal(res.status, 200);
  assert.equal(readYaml(modelsPath()).providers.omniroute.baseUrl, "http://localhost:20128/v1");
});

test("provider apply keeps per-model metadata and never writes a key literal", async () => {
  fs.writeFileSync(modelsPath(), MODELS_YML);

  const res = await post({ baseUrl: "http://localhost:20128", apiKey: "sk-new-secret" });
  assert.equal(res.status, 200);

  const text = fs.readFileSync(modelsPath(), "utf8");
  assert.ok(!text.includes("sk-new-secret") && !text.includes("sk-user-literal-key"));
  const doc = yamlLoad(text) as {
    providers: Record<
      string,
      { baseUrl: string; apiKey?: string; models?: Array<{ id: string; contextWindow?: number }> }
    >;
  };
  assert.equal(doc.providers.ollama.baseUrl, "http://127.0.0.1:11434/v1");
  assert.equal(doc.providers.omniroute.apiKey, "OMNIROUTE_API_KEY");
  assert.equal(doc.providers.omniroute.models?.[0].contextWindow, 1000000);
  assert.equal(doc.providers.omniroute.models?.[1].id, "cc/claude-sonnet-5");
});

test("clearing a role removes only its line and keeps every comment", async () => {
  fs.writeFileSync(modelsPath(), MODELS_YML);
  fs.writeFileSync(configPath(), CONFIG_YML);

  const res = await post({ baseUrl: "http://127.0.0.1:20128", roles: { slow: null, plan: null } });
  assert.equal(res.status, 200);

  const next = fs.readFileSync(configPath(), "utf8");
  assert.equal(next, CONFIG_YML.replace("  slow: omniroute/cc/claude-opus-5-5\n", ""));
});
