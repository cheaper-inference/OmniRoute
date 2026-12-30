import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import { parse as parseToml } from "smol-toml";

// Codex reads a custom provider's key from the variable named by `env_key`, never from auth.json.
// Apply cannot set a variable in the user's shell, so the key has to be in the provider entry.
const TEST_HOME = path.join(os.tmpdir(), `omniroute-codex-key-${process.pid}-${Date.now()}`);
const CONFIG_PATH = path.join(TEST_HOME, ".codex", "config.toml");
const PLACEHOLDER = "placeholder-gateway-value";
const originalHome = os.homedir;
const originalJwtSecret = process.env.JWT_SECRET;
const originalWriteFlag = process.env.CLI_ALLOW_CONFIG_WRITES;

os.homedir = () => TEST_HOME;
process.env.CLI_ALLOW_CONFIG_WRITES = "true";
process.env.JWT_SECRET = "codex-provider-key-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const route = await import("../../src/app/api/cli-tools/codex-settings/route.ts");
const { getCodexDesktopCatalogUrl } =
  await import("../../src/lib/cliTools/codexModelCatalogWriter.ts");

const call = async (method: "POST" | "DELETE", body?: Record<string, unknown>) => {
  const token = await new SignJWT({ authenticated: true, sub: "codex-provider-key-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return route[method](
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method,
      headers: { cookie: `auth_token=${token}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    })
  );
};

const apply = () =>
  call("POST", {
    baseUrl: "http://localhost:20128/v1",
    model: "gpt-5.6-sol",
    apiKey: PLACEHOLDER,
  });

const readProvider = async () => {
  const doc = parseToml(await fs.readFile(CONFIG_PATH, "utf8")) as {
    model_providers: { omniroute: Record<string, unknown> };
  };
  return doc.model_providers.omniroute;
};

test.beforeEach(() =>
  fs.rm(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
);

test.after(async () => {
  resetDbInstance();
  os.homedir = originalHome;
  await fs.rm(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  if (originalWriteFlag === undefined) delete process.env.CLI_ALLOW_CONFIG_WRITES;
  else process.env.CLI_ALLOW_CONFIG_WRITES = originalWriteFlag;
});

test("Apply stores the key in the provider entry and names no shell variable", async () => {
  assert.equal((await apply()).status, 200);
  const provider = await readProvider();
  assert.equal(provider.experimental_bearer_token, PLACEHOLDER);
  // Codex stops with "Missing environment variable" when env_key is set, even beside a token.
  assert.equal("env_key" in provider, false);
});

test("Apply repairs a provider entry that names OPENAI_API_KEY", async () => {
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
  await fs.writeFile(
    CONFIG_PATH,
    '[model_providers.omniroute]\nbase_url = "http://localhost:20128/v1"\nenv_key = "OPENAI_API_KEY"\n'
  );
  assert.equal((await apply()).status, 200);
  const provider = await readProvider();
  assert.equal("env_key" in provider, false);
  assert.equal(provider.experimental_bearer_token, PLACEHOLDER);
});

test("Apply gives the CLI its key when the entry was made for Codex Desktop", async () => {
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
  const baseUrl = "http://localhost:20128/v1";
  await fs.writeFile(
    CONFIG_PATH,
    `[model_providers.omniroute]
base_url = "${baseUrl}"
env_key = "OMNIROUTE_API_KEY"
model_catalog_url = "${getCodexDesktopCatalogUrl(baseUrl)}"
`
  );
  assert.equal((await apply()).status, 200);
  const provider = await readProvider();
  assert.equal("env_key" in provider, false);
  assert.equal(provider.experimental_bearer_token, PLACEHOLDER);
});

test("config.toml with the key is readable by its owner only", async (t) => {
  if (process.platform === "win32") return t.skip("no POSIX modes");
  assert.equal((await apply()).status, 200);
  assert.equal((await fs.stat(CONFIG_PATH)).mode & 0o777, 0o600);
});

test("Reset removes the key together with the provider entry", async () => {
  assert.equal((await apply()).status, 200);
  assert.equal((await call("DELETE")).status, 200);
  assert.equal((await fs.readFile(CONFIG_PATH, "utf8")).includes(PLACEHOLDER), false);
});
