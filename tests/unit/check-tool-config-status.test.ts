/**
 * Unit tests for src/lib/cliTools/checkToolConfigStatus.ts
 *
 * Uses real temp files (DI via _configPathOverride) — no mock.module required.
 * Tests cover all 8 tool branches + edge cases.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

// Set DATA_DIR before importing modules that read it. A fresh directory per run keeps the
// Claude gateway URLs the tests below record from carrying over to the next run (#22815).
const DATA_DIR = await fs.mkdtemp(path.join(os.tmpdir(), "omniroute-check-tool-test-"));
process.env.DATA_DIR = DATA_DIR;
test.after(() => fs.rm(DATA_DIR, { recursive: true, force: true }));

const { checkToolConfigStatus } = await import("../../src/lib/cliTools/checkToolConfigStatus.ts");

// Helper: create a temp file with given content and return its path
async function writeTempFile(filename: string, content: string): Promise<string> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "omniroute-clicheck-"));
  const filePath = path.join(tmpDir, filename);
  await fs.writeFile(filePath, content, "utf-8");
  return filePath;
}

// Helper: create a temp TOML config for codex with optional auth.json alongside
async function writeCodexConfig(opts: {
  hasOmniRoute: boolean;
  authApiKey?: string;
}): Promise<string> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "omniroute-codex-"));
  const configPath = path.join(tmpDir, "config.toml");

  const tomlContent = opts.hasOmniRoute
    ? `[openai]\nbase_url = "http://localhost:20128/v1"\napi_key_env = "OPENAI_API_KEY"\n`
    : `[openai]\nbase_url = "https://api.openai.com/v1"\n`;

  await fs.writeFile(configPath, tomlContent, "utf-8");

  if (opts.authApiKey !== undefined) {
    const authPath = path.join(tmpDir, "auth.json");
    await fs.writeFile(authPath, JSON.stringify({ OPENAI_API_KEY: opts.authApiKey }), "utf-8");
  }

  return configPath;
}

// ── Claude tests ──────────────────────────────────────────────────────────────

test("claude: returns 'configured' when ANTHROPIC_BASE_URL is set", async () => {
  const configPath = await writeTempFile(
    "settings.json",
    JSON.stringify({ env: { ANTHROPIC_BASE_URL: "http://localhost:20128" } })
  );
  const result = await checkToolConfigStatus("claude", configPath);
  assert.equal(result, "configured");
});

test("claude: returns 'not_configured' when ANTHROPIC_BASE_URL is absent", async () => {
  const configPath = await writeTempFile("settings.json", JSON.stringify({ env: {} }));
  const result = await checkToolConfigStatus("claude", configPath);
  assert.equal(result, "not_configured");
});

test("claude: returns 'other' for the user's own provider URL", async () => {
  const configPath = await writeTempFile(
    "settings.json",
    JSON.stringify({ env: { ANTHROPIC_BASE_URL: "https://provider.example" } })
  );
  assert.equal(await checkToolConfigStatus("claude", configPath), "other");
});

test("claude: returns 'configured' for a remote URL OmniRoute recorded writing", async () => {
  const { recordClaudeGatewayUrl } = await import("../../src/shared/services/claudeGatewayUrls.ts");
  const remote = "https://gateway.example";
  recordClaudeGatewayUrl(remote);
  const configPath = await writeTempFile(
    "settings.json",
    JSON.stringify({ env: { ANTHROPIC_BASE_URL: `${remote}/` } })
  );
  assert.equal(await checkToolConfigStatus("claude", configPath), "configured");
});

// ── Codex tests ───────────────────────────────────────────────────────────────

test("codex: returns 'configured' when TOML has OmniRoute URL + valid auth key", async () => {
  const configPath = await writeCodexConfig({
    hasOmniRoute: true,
    authApiKey: "sk_omniroute_testkey_1234567890abcdef",
  });
  const result = await checkToolConfigStatus("codex", configPath);
  assert.equal(result, "configured");
});

test("codex: returns 'not_configured' when TOML has OmniRoute URL but auth key is masked", async () => {
  const configPath = await writeCodexConfig({
    hasOmniRoute: true,
    authApiKey: "sk_****",
  });
  const result = await checkToolConfigStatus("codex", configPath);
  assert.equal(result, "not_configured");
});

test("codex: the key in OmniRoute's provider entry counts, without auth.json", async () => {
  const entry = (value: string) =>
    `[model_providers.omniroute]\nbase_url = "http://localhost:20128/v1"\nexperimental_bearer_token = "${value}"\n`;
  const real = await writeTempFile("config.toml", entry("placeholder-gateway-value-0123"));
  assert.equal(await checkToolConfigStatus("codex", real), "configured");
  const masked = await writeTempFile("config.toml", entry("placehol****0123"));
  assert.equal(await checkToolConfigStatus("codex", masked), "not_configured");
});

test("codex: returns 'not_configured' when TOML does not mention OmniRoute", async () => {
  const configPath = await writeCodexConfig({ hasOmniRoute: false });
  const result = await checkToolConfigStatus("codex", configPath);
  assert.equal(result, "not_configured");
});

// ── Hermes tests ──────────────────────────────────────────────────────────────

test("hermes: returns 'configured' when config contains OmniRoute", async () => {
  const configPath = await writeTempFile(
    "hermes.toml",
    `[openai]\nbase_url = "http://localhost:20128/v1"\n`
  );
  const result = await checkToolConfigStatus("hermes", configPath);
  assert.equal(result, "configured");
});

test("hermes: returns 'not_configured' when config points elsewhere", async () => {
  const configPath = await writeTempFile(
    "hermes.toml",
    `[openai]\nbase_url = "https://api.openai.com"\n`
  );
  const result = await checkToolConfigStatus("hermes", configPath);
  assert.equal(result, "not_configured");
});

test("whycodes: returns 'configured' when providers.omniroute has a base_url", async () => {
  const configPath = await writeTempFile(
    "whycodes.toml",
    `[providers.omniroute]\nname = "omniroute"\nbase_url = "http://localhost:20128/v1"\napi_key = "sk-x"\n`
  );
  const result = await checkToolConfigStatus("whycodes", configPath);
  assert.equal(result, "configured");
});

test("whycodes: returns 'not_configured' without an omniroute provider", async () => {
  const configPath = await writeTempFile(
    "whycodes.toml",
    `[providers.openai]\nbase_url = "https://api.openai.com/v1"\n`
  );
  const result = await checkToolConfigStatus("whycodes", configPath);
  assert.equal(result, "not_configured");
});

// ── AtomCode tests ────────────────────────────────────────────────────────

const atomcodeAccount = (baseUrl: string) =>
  `[provider_accounts.omniroute]\nprovider = "openai-compatible"\nbase_url = "${baseUrl}"\n`;

test("atomcode: returns 'configured' for an omniroute account on this OmniRoute", async () => {
  const configPath = await writeTempFile(
    "atomcode.toml",
    atomcodeAccount("http://localhost:20128/v1")
  );
  assert.equal(await checkToolConfigStatus("atomcode", configPath), "configured");
});

test("atomcode: also reads the older [providers.omniroute] table", async () => {
  const configPath = await writeTempFile(
    "atomcode.toml",
    `[providers.omniroute]\ntype = "openai"\nmodel = "m"\nbase_url = "http://127.0.0.1:20128/v1"\n`
  );
  assert.equal(await checkToolConfigStatus("atomcode", configPath), "configured");
});

test("atomcode: returns 'other' when the omniroute account points elsewhere", async () => {
  const configPath = await writeTempFile(
    "atomcode.toml",
    atomcodeAccount("https://gateway.example.com/v1")
  );
  assert.equal(await checkToolConfigStatus("atomcode", configPath), "other");
});

test("atomcode: returns 'not_configured' without an omniroute entry or with invalid TOML", async () => {
  const other = await writeTempFile(
    "atomcode.toml",
    `# omniroute at http://localhost:20128/v1\n[provider_accounts.work]\nprovider = "openai-compatible"\nbase_url = "https://api.example.com/v1"\n`
  );
  assert.equal(await checkToolConfigStatus("atomcode", other), "not_configured");

  const broken = await writeTempFile(
    "atomcode-broken.toml",
    `[provider_accounts.omniroute\nbase_url = "http://localhost:20128/v1"\n`
  );
  assert.equal(await checkToolConfigStatus("atomcode", broken), "not_configured");
});

// ── Oh My Pi (omp) tests ──────────────────────────────────────────────────

test("omp: returns 'configured' when models.yml contains OmniRoute provider", async () => {
  const configPath = await writeTempFile(
    "models.yml",
    `providers:\n  omniroute:\n    baseUrl: http://localhost:20128/v1\n    api: openai-completions\n`
  );
  const result = await checkToolConfigStatus("omp", configPath);
  assert.equal(result, "configured");
});

test("omp: returns 'not_configured' when models.yml points elsewhere", async () => {
  const configPath = await writeTempFile(
    "models.yml",
    `providers:\n  openai:\n    baseUrl: https://api.openai.com/v1\n`
  );
  const result = await checkToolConfigStatus("omp", configPath);
  assert.equal(result, "not_configured");
});

test("grok-build: requires the managed default and chat completions backend", async () => {
  const configured = await writeTempFile(
    "config.toml",
    [
      "[models]",
      'default = "omniroute"',
      "",
      "[model.omniroute]",
      'model = "openai/gpt-5.5"',
      'base_url = "https://gateway.example/v1"',
      'api_backend = "chat_completions"',
      "",
    ].join("\n")
  );
  assert.equal(await checkToolConfigStatus("grok-build", configured), "configured");

  const inactive = await writeTempFile(
    "config.toml",
    '[models]\ndefault = "custom"\n\n[model.omniroute]\nbase_url = "https://gateway.example/v1"\n'
  );
  assert.equal(await checkToolConfigStatus("grok-build", inactive), "not_configured");
});

// ── Droid / Openclaw / Kilo ───────────────────────────────────────────────────

test("droid: returns 'configured' when customModels has an OmniRoute entry on this port", async () => {
  const configPath = await writeTempFile(
    "droid.json",
    JSON.stringify({
      customModels: [{ id: "custom:OmniRoute-0", baseUrl: "http://localhost:20128/v1" }],
    })
  );
  const result = await checkToolConfigStatus("droid", configPath);
  assert.equal(result, "configured");
});

test("openclaw: returns 'configured' when models.providers.omniroute is on this port", async () => {
  const configPath = await writeTempFile(
    "openclaw.json",
    JSON.stringify({
      models: { providers: { omniroute: { baseUrl: "http://localhost:20128/v1" } } },
    })
  );
  const result = await checkToolConfigStatus("openclaw", configPath);
  assert.equal(result, "configured");
});

test("cline: returns 'configured' when openAiBaseUrl is set with openai provider", async () => {
  const configPath = await writeTempFile(
    "cline.json",
    JSON.stringify({
      actModeApiProvider: "openai",
      openAiBaseUrl: "http://localhost:20128/v1",
    })
  );
  const result = await checkToolConfigStatus("cline", configPath);
  assert.equal(result, "configured");
});

test("kilo: returns 'not_configured' when no OmniRoute markers present", async () => {
  const configPath = await writeTempFile(
    "kilo.json",
    JSON.stringify({ apiProvider: "anthropic", model: "claude-3-sonnet" })
  );
  const result = await checkToolConfigStatus("kilo", configPath);
  assert.equal(result, "not_configured");
});

test("kilo: returns 'configured' when kilo.jsonc has the omniroute provider on this port", async () => {
  const configPath = await writeTempFile(
    "kilo.jsonc",
    '{\n  // written by the kilo settings route\n  "provider": { "omniroute": { "options": { "baseURL": "http://localhost:20128/v1" } } },\n}\n'
  );
  const result = await checkToolConfigStatus("kilo", configPath);
  assert.equal(result, "configured");
});

test("kilo: returns 'configured' from kilo.jsonc alone, with no auth.json", async () => {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), "omniroute-kilo-home-"));
  await fs.mkdir(path.join(home, ".config", "kilo"), { recursive: true });
  await fs.writeFile(
    path.join(home, ".config", "kilo", "kilo.jsonc"),
    '{ "provider": { "omniroute": { "options": { "baseURL": "http://localhost:20128/v1" } } } }'
  );
  const originalHomedir = os.homedir;
  const savedConfigHome = process.env.CLI_CONFIG_HOME;
  os.homedir = () => home;
  delete process.env.CLI_CONFIG_HOME;
  try {
    assert.equal(await checkToolConfigStatus("kilo"), "configured");
  } finally {
    os.homedir = originalHomedir;
    if (savedConfigHome !== undefined) process.env.CLI_CONFIG_HOME = savedConfigHome;
    await fs.rm(home, { recursive: true, force: true });
  }
});

// ── Qwen Code ────────────────────────────────────────────────────────────────

test("qwen: returns 'configured' only for an OmniRoute-managed model entry", async () => {
  const configPath = await writeTempFile(
    "settings.json",
    JSON.stringify({
      modelProviders: {
        openai: [
          {
            id: "model-id",
            envKey: "OMNIROUTE_API_KEY",
            baseUrl: "http://localhost:20128/v1",
          },
        ],
      },
    })
  );
  assert.equal(await checkToolConfigStatus("qwen", configPath), "configured");
});

test("qwen: does not misclassify an unrelated custom OpenAI endpoint", async () => {
  const configPath = await writeTempFile(
    "settings.json",
    JSON.stringify({
      modelProviders: {
        openai: [
          {
            id: "custom-model",
            envKey: "CUSTOM_API_KEY",
            baseUrl: "https://custom.example/v1",
          },
        ],
      },
    })
  );
  assert.equal(await checkToolConfigStatus("qwen", configPath), "not_configured");
});

// ── Pi tests ─────────────────────────────────────────────────────────────────

/** Fresh temp agent dir; checkToolConfigStatus reads PI_CODING_AGENT_DIR. */
async function makePiAgentDir(): Promise<string> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "omniroute-pi-check-"));
  process.env.PI_CODING_AGENT_DIR = tmpDir;
  return tmpDir;
}

test("pi: returns 'not_configured' when models.json has no omniroute provider", async () => {
  const dir = await makePiAgentDir();
  assert.equal(await checkToolConfigStatus("pi", path.join(dir, "models.json")), "not_configured");
});

test("pi: returns 'configured' when an OmniRoute-owned provider exists", async () => {
  const dir = await makePiAgentDir();
  await fs.writeFile(
    path.join(dir, "models.json"),
    JSON.stringify({
      providers: {
        omniroute: {
          baseUrl: "http://127.0.0.1:20128/v1",
          api: "openai-completions",
          apiKey: "sk",
          omnirouteManaged: true,
          models: [{ id: "auto/best-coding" }],
        },
      },
    }),
    "utf-8"
  );
  assert.equal(await checkToolConfigStatus("pi", path.join(dir, "models.json")), "configured");
});

test("pi: reports a hand-edited local omniroute entry as configured", async () => {
  const dir = await makePiAgentDir();
  await fs.writeFile(
    path.join(dir, "models.json"),
    JSON.stringify({
      providers: {
        omniroute: {
          baseUrl: "http://localhost:20128/v1",
          api: "openai-completions",
          piGuiCustomEndpoint: true,
          models: [{ id: "direct-model-combo" }],
        },
      },
    }),
    "utf-8"
  );
  assert.equal(await checkToolConfigStatus("pi", path.join(dir, "models.json")), "configured");
});

test("pi: a remote omniroute-named endpoint on another port is not ours", async () => {
  const dir = await makePiAgentDir();
  await fs.writeFile(
    path.join(dir, "models.json"),
    JSON.stringify({
      providers: {
        omniroute: {
          baseUrl: "https://omniroute.example.com:9443/v1",
          api: "openai-completions",
          models: [{ id: "auto/best-coding" }],
        },
      },
    }),
    "utf-8"
  );
  assert.equal(await checkToolConfigStatus("pi", path.join(dir, "models.json")), "not_configured");
});

// ── Edge cases ────────────────────────────────────────────────────────────────

test("error path: non-existent file returns 'not_configured' (no throw)", async () => {
  const result = await checkToolConfigStatus("claude", "/nonexistent/path/settings.json");
  assert.equal(result, "not_configured");
});

test("unknown toolId: returns 'unknown' (no configPath for unknown tool)", async () => {
  // unknown tool has no config path via getCliPrimaryConfigPath — configPathOverride not needed
  // but we can also test via override with a valid JSON file to hit the default branch
  const configPath = await writeTempFile("unknown.json", JSON.stringify({ foo: "bar" }));
  const result = await checkToolConfigStatus("totally-unknown-tool-id", configPath);
  assert.equal(result, "unknown");
});

test("invalid JSON: returns 'not_configured' (no throw)", async () => {
  const configPath = await writeTempFile("bad.json", "{ invalid json ]]]");
  const result = await checkToolConfigStatus("claude", configPath);
  assert.equal(result, "not_configured");
});
