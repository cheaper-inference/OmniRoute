/**
 * GET handlers of the CLI tool settings routes return the parsed client config.
 * Key values in that config must come back masked (the repo's `maskStoredApiKey`
 * shape, the same one `/api/keys` lists), while the fields the dashboard needs
 * (base URL, model, `hasOmniRoute`) stay readable.
 *
 * Runs against a throwaway HOME and DATA_DIR with fake CLI binaries.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import Database from "better-sqlite3";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-cli-get-redact-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
const BIN_DIR = path.join(TEST_ROOT, "bin");
fs.mkdirSync(TEST_HOME, { recursive: true });
fs.mkdirSync(BIN_DIR, { recursive: true });

const fakeBinary = (name: string) => {
  const file = path.join(BIN_DIR, name);
  fs.writeFileSync(file, "#!/bin/sh\necho 1.0.0\n# padding padding padding padding\nexit 0\n");
  fs.chmodSync(file, 0o755);
  return file;
};

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
fakeBinary("omp");
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "cli-get-redact-api-secret",
  JWT_SECRET: "cli-get-redact-jwt-secret",
  CLI_CLAUDE_BIN: fakeBinary("claude"),
  CLI_CODEX_BIN: fakeBinary("codex"),
  CLI_CRUSH_BIN: fakeBinary("crush"),
  CLI_JCODE_BIN: fakeBinary("jcode"),
  CLI_OPENCLAW_BIN: fakeBinary("openclaw"),
  // omp-settings detects the CLI with `which omp`: a stub on PATH keeps the test independent of the host
  PATH: [BIN_DIR, process.env.PATH].filter(Boolean).join(path.delimiter),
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
const { maskStoredApiKey } = await import("../../src/shared/utils/apiKeyMask.ts");
// Loaded inside the helper tests, so the route tests above them still run on a tree without it.
const loadMask = () => import("../../src/app/api/cli-tools/_lib/maskCliConfig.ts");
const claude = await import("../../src/app/api/cli-tools/claude-settings/route.ts");
const codex = await import("../../src/app/api/cli-tools/codex-settings/route.ts");
const crush = await import("../../src/app/api/cli-tools/crush-settings/route.ts");
const jcode = await import("../../src/app/api/cli-tools/jcode-settings/route.ts");
const omp = await import("../../src/app/api/cli-tools/omp-settings/route.ts");
const openclaw = await import("../../src/app/api/cli-tools/openclaw-settings/route.ts");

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

const RAW = "key-for-redact-test-0123456789";
const OTHER_RAW = "other-provider-secret-9876543210";
const home = (...parts: string[]) => path.join(TEST_HOME, ...parts);
const write = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const authCookie = async (): Promise<string> => {
  const token = await new SignJWT({ authenticated: true, sub: "cli-get-redact-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

const get = async (handler: (request: Request) => Promise<Response>, name: string) => {
  const res = await handler(
    new Request(`http://localhost/api/cli-tools/${name}`, {
      headers: { cookie: await authCookie() },
    })
  );
  assert.equal(res.status, 200);
  const text = await res.text();
  return { text, body: JSON.parse(text) };
};

test("claude-settings GET: token values are masked, base URL and model mappings are not", async () => {
  write(
    home(".claude", "settings.json"),
    JSON.stringify({
      env: {
        ANTHROPIC_BASE_URL: "http://localhost:20128",
        ANTHROPIC_AUTH_TOKEN: RAW,
        ANTHROPIC_DEFAULT_SONNET_MODEL: "m-1",
        GITHUB_TOKEN: OTHER_RAW,
      },
      model: "m-1",
    })
  );

  const { text, body } = await get(claude.GET, "claude-settings");

  assert.equal(body.hasOmniRoute, true);
  assert.equal(body.settings.env.ANTHROPIC_BASE_URL, "http://localhost:20128");
  assert.equal(body.settings.env.ANTHROPIC_DEFAULT_SONNET_MODEL, "m-1");
  assert.equal(body.settings.model, "m-1");
  assert.equal(body.settings.env.ANTHROPIC_AUTH_TOKEN, maskStoredApiKey(RAW));
  assert.equal(body.settings.env.GITHUB_TOKEN, maskStoredApiKey(OTHER_RAW));
  assert.ok(!text.includes(RAW) && !text.includes(OTHER_RAW), "no raw key in the response");
});

test("crush-settings GET: api_key is masked, base_url and models are not", async () => {
  write(
    home(".config", "crush", "crush.json"),
    JSON.stringify({
      providers: {
        omniroute: {
          type: "openai-compat",
          base_url: "http://localhost:20128/v1",
          api_key: RAW,
          models: [{ id: "m-1", name: "OmniRoute: m-1", context_window: 128000 }],
        },
      },
    })
  );

  const { text, body } = await get(crush.GET, "crush-settings");

  const provider = body.config.providers.omniroute;
  assert.equal(body.hasOmniRoute, true);
  assert.equal(provider.base_url, "http://localhost:20128/v1");
  assert.deepEqual(provider.models, [
    { id: "m-1", name: "OmniRoute: m-1", context_window: 128000 },
  ]);
  assert.equal(provider.api_key, maskStoredApiKey(RAW));
  assert.ok(!text.includes(RAW), "no raw key in the response");
});

test("jcode-settings GET: the api_key line of the TOML text is masked, the rest is not", async () => {
  const toml = [
    "# >>> managed by OmniRoute (jcode provider profile) >>>",
    "[providers.omniroute]",
    'type = "openai-compatible"',
    'base_url = "http://localhost:20128/v1"',
    `api_key = "${RAW}"`,
    'default_model = "m-1"',
    "# <<< managed by OmniRoute <<<",
    "",
  ].join("\n");
  write(home(".jcode", "config.toml"), toml);

  const { text, body } = await get(jcode.GET, "jcode-settings");

  assert.equal(body.hasOmniRoute, true);
  assert.equal(body.config, toml.replace(RAW, maskStoredApiKey(RAW) as string));
  assert.ok(!text.includes(RAW), "no raw key in the response");
});

test("codex-settings GET: the stored key is masked, model and base_url are not", async () => {
  write(
    home(".codex", "config.toml"),
    [
      'model = "gpt-5.6-sol"',
      'model_provider = "omniroute"',
      "[model_providers.omniroute]",
      'base_url = "http://localhost:20128/v1"',
      `experimental_bearer_token = "${RAW}"`,
      "[shell_environment_policy.set]",
      `OPENAI_API_KEY = "${OTHER_RAW}"`,
      "",
    ].join("\n")
  );

  const { text, body } = await get(codex.GET, "codex-settings");
  assert.equal(text.includes(RAW), false);
  assert.equal(text.includes(OTHER_RAW), false);
  assert.match(body.config, /^model = "gpt-5\.6-sol"$/m);
  assert.match(body.config, /^base_url = "http:\/\/localhost:20128\/v1"$/m);
  assert.equal(body.hasOmniRoute, true);
});

test("codex-settings GET: the stored key is masked in every TOML form", async () => {
  for (const toml of [
    `[model_providers.omniroute]\n"experimental_bearer_token" = "${RAW}"\n`,
    `model_providers = { omniroute = { experimental_bearer_token = "${RAW}" } }\n`,
    `model_providers."omniroute".experimental_bearer_token = "${RAW}"\n`,
    `[model_providers.omniroute]\nexperimental_bearer_token = """${RAW}"""\n`,
  ]) {
    write(home(".codex", "config.toml"), `model = "gpt-5.6-sol"\n${toml}`);
    const { text, body } = await get(codex.GET, "codex-settings");
    assert.equal(text.includes(RAW), false, toml.replace(RAW, "<key>"));
    assert.match(body.config, /^model = "gpt-5\.6-sol"$/m);
  }
});

test("omp-settings GET: the provider apiKey is masked, base URL and discovery are not", async () => {
  fs.mkdirSync(home(".omp", "agent"), { recursive: true });
  write(
    home(".omp", "agent", "models.yml"),
    [
      "providers:",
      "  omniroute:",
      "    baseUrl: http://localhost:20128/v1",
      `    apiKey: ${RAW}`,
      "    discovery:",
      "      type: openai-models-list",
      "",
    ].join("\n")
  );

  const { text, body } = await get(omp.GET, "omp-settings");

  const provider = body.config.providers.omniroute;
  assert.equal(body.hasOmniRoute, true);
  assert.equal(provider.baseUrl, "http://localhost:20128/v1");
  assert.equal(provider.discovery, "openai-models-list");
  assert.equal(provider.apiKey, maskStoredApiKey(RAW));
  assert.ok(!text.includes(RAW), "no raw key in the response");
});

test("omp-settings GET: a key read from an older agent.db row is masked too", async () => {
  fs.mkdirSync(home(".omp", "agent"), { recursive: true });
  const db = new Database(home(".omp", "agent", "agent.db"));
  db.exec(
    "CREATE TABLE auth_credentials (provider TEXT NOT NULL, credential_type TEXT NOT NULL, data TEXT, disabled_cause TEXT, identity_key TEXT, created_at INTEGER, updated_at INTEGER)"
  );
  db.prepare(
    "INSERT INTO auth_credentials (provider, credential_type, data) VALUES ('omniroute', 'api_key', ?)"
  ).run(JSON.stringify({ apiKey: RAW, baseUrl: "http://localhost:20128/v1" }));
  db.close();

  const { text, body } = await get(omp.GET, "omp-settings");

  const provider = body.config.providers.omniroute;
  assert.equal(body.hasOmniRoute, true);
  assert.equal(provider.baseUrl, "http://localhost:20128/v1");
  assert.equal(provider.apiKey, maskStoredApiKey(RAW));
  assert.ok(!text.includes(RAW), "no raw key in the response");
});

test("openclaw-settings GET: every provider apiKey is masked, secret references and URLs are kept", async () => {
  const secretRef = { source: "env", provider: "default", id: "MY_PROVIDER_KEY" };
  write(
    home(".openclaw", "openclaw.json"),
    JSON.stringify({
      agents: { defaults: { model: { primary: "omniroute/m-1" } } },
      models: {
        providers: {
          omniroute: {
            baseUrl: "http://localhost:20128/v1",
            apiKey: RAW,
            api: "openai-completions",
            models: [{ id: "m-1", name: "m-1" }],
          },
          other: { baseUrl: "https://example.invalid/v1", apiKey: OTHER_RAW },
          referenced: { baseUrl: "https://example.invalid/v2", apiKey: secretRef },
        },
      },
    })
  );

  const { text, body } = await get(openclaw.GET, "openclaw-settings");

  const providers = body.settings.models.providers;
  assert.equal(body.hasOmniRoute, true);
  assert.equal(body.settings.agents.defaults.model.primary, "omniroute/m-1");
  assert.equal(providers.omniroute.baseUrl, "http://localhost:20128/v1");
  assert.deepEqual(providers.omniroute.models, [{ id: "m-1", name: "m-1" }]);
  assert.equal(providers.omniroute.apiKey, maskStoredApiKey(RAW));
  assert.equal(providers.other.apiKey, maskStoredApiKey(OTHER_RAW));
  assert.deepEqual(providers.referenced.apiKey, secretRef);
  assert.ok(!text.includes(RAW) && !text.includes(OTHER_RAW), "no raw key in the response");
});

// The dashboard cards pick the saved key out of the /api/keys list, which holds
// `maskStoredApiKey(key)`. The Claude card masks the token it reads from the file
// the same way and compares for equality; the OpenClaw card compares the first 8
// and the last 4 characters. Both must still find the key.
test("dashboard key matching still works on the masked values", async () => {
  const { maskCliConfigSecrets } = await loadMask();
  const listed = maskStoredApiKey(RAW) as string;
  const fromFile = maskCliConfigSecrets({ env: { ANTHROPIC_AUTH_TOKEN: RAW } }).env
    .ANTHROPIC_AUTH_TOKEN;

  // ClaudeToolCard: `token.slice(0, 8) + "****" + token.slice(-4) === listed`
  assert.equal(fromFile.slice(0, 8) + "****" + fromFile.slice(-4), listed);
  // OpenClawToolCard: prefix(8) and suffix(4) of the file value against the listed key
  assert.ok(listed.startsWith(fromFile.slice(0, 8)) && listed.endsWith(fromFile.slice(-4)));
});

test("maskCliConfigSecrets: masks api key, token and secret fields at any depth, leaves the rest", async () => {
  const { maskCliConfigSecrets } = await loadMask();
  const input = {
    apiKey: RAW,
    api_key: RAW,
    "x-api-key": RAW,
    nested: { list: [{ clientSecret: RAW }, { accessToken: RAW }] },
    ANTHROPIC_API_KEY: RAW,
    baseUrl: "http://localhost:20128",
    model: "m-1",
    maxTokens: 4096,
    empty_token: "",
    flag: true,
    nothing: null,
  };
  const out = maskCliConfigSecrets(input);

  const masked = maskStoredApiKey(RAW);
  assert.equal(out.apiKey, masked);
  assert.equal(out.api_key, masked);
  assert.equal(out["x-api-key"], masked);
  assert.equal(out.nested.list[0].clientSecret, masked);
  assert.equal(out.nested.list[1].accessToken, masked);
  assert.equal(out.ANTHROPIC_API_KEY, masked);
  assert.equal(out.baseUrl, "http://localhost:20128");
  assert.equal(out.model, "m-1");
  assert.equal(out.maxTokens, 4096);
  assert.equal(out.empty_token, "");
  assert.equal(out.flag, true);
  assert.equal(out.nothing, null);
  assert.equal(input.apiKey, RAW, "the input is not changed");
  assert.deepEqual(maskCliConfigSecrets(out), out, "masking twice gives the same result");
});

test("maskCliConfigSecrets: a short value is hidden completely", async () => {
  const { maskCliConfigSecrets } = await loadMask();
  assert.equal(maskCliConfigSecrets({ apiKey: "abc123" }).apiKey, "****");
});

test("maskCliConfigText: masks quoted key, token and secret assignments only", async () => {
  const { maskCliConfigText } = await loadMask();
  const input = [
    `api_key = "${RAW}"`,
    `  access_token = '${RAW}'`,
    `client-secret = "a \\"quoted\\" ${RAW}"`,
    'base_url = "http://localhost:20128/v1"',
    "max_tokens = 4096",
    `# api_key = "${RAW}" in a comment is masked too`,
    "",
  ].join("\n");
  const out = maskCliConfigText(input) as string;

  assert.ok(!out.includes(RAW));
  assert.ok(out.includes(`api_key = "${maskStoredApiKey(RAW)}"`));
  assert.ok(out.includes('base_url = "http://localhost:20128/v1"'));
  assert.ok(out.includes("max_tokens = 4096"));
  assert.equal(maskCliConfigText(null), null);
});
