/**
 * Opt-in OpenClaw card API variant. With OPENCLAW_CARD_API_VARIANT_ENABLED on, a POST
 * that asks for api "anthropic-messages" and names a Claude model writes that api and a
 * baseUrl without /v1 (the Anthropic client appends /v1/messages itself). With the flag
 * off, or for any other request, the card writes "openai-completions" and a /v1 baseUrl
 * exactly as before. Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const FLAG = "OPENCLAW_CARD_API_VARIANT_ENABLED";
const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-openclaw-api-variant-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "openclaw-api-variant-api-secret",
  JWT_SECRET: "openclaw-api-variant-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_CONFIG_HOME: undefined,
  XDG_CONFIG_HOME: undefined,
  APPDATA: undefined,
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
const { getCliPrimaryConfigPath } = await import("../../src/shared/services/cliRuntime.ts");
const openclawRoute = await import("../../src/app/api/cli-tools/openclaw-settings/route.ts");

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

async function writeCard(extra: Record<string, unknown>, model: string, baseUrl: string) {
  const token = await new SignJWT({ authenticated: true, sub: "openclaw-api-variant-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  const res = await openclawRoute.POST(
    new Request("http://localhost/api/cli-tools/openclaw-settings", {
      method: "POST",
      headers: { cookie: `auth_token=${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl, apiKey: "sk-test", model, ...extra }),
    })
  );
  assert.equal(res.status, 200);
  const config = JSON.parse(fs.readFileSync(getCliPrimaryConfigPath("openclaw") as string, "utf8"));
  return config.models.providers.omniroute;
}

const CLAUDE = "cc/claude-sonnet-4-5-20250929";
const BASE = "http://localhost:20128";

test("flag on: a Claude model with api anthropic-messages writes that api and a baseUrl without /v1", async () => {
  process.env[FLAG] = "true";
  const provider = await writeCard({ api: "anthropic-messages" }, CLAUDE, `${BASE}/v1`);
  assert.equal(provider.api, "anthropic-messages");
  assert.equal(provider.baseUrl, BASE);
  assert.equal(provider.models[0].id, CLAUDE);
});

test("flag on: a baseUrl that has no /v1 stays as it is", async () => {
  process.env[FLAG] = "true";
  const provider = await writeCard({ api: "anthropic-messages" }, CLAUDE, BASE);
  assert.equal(provider.baseUrl, BASE);
});

test("flag on: a non-Claude model keeps openai-completions and the /v1 baseUrl", async () => {
  process.env[FLAG] = "true";
  const provider = await writeCard({ api: "anthropic-messages" }, "glm/glm-5.3-flash", BASE);
  assert.equal(provider.api, "openai-completions");
  assert.equal(provider.baseUrl, `${BASE}/v1`);
});

test("flag on: a request without api keeps openai-completions and the /v1 baseUrl", async () => {
  process.env[FLAG] = "true";
  const provider = await writeCard({}, CLAUDE, BASE);
  assert.equal(provider.api, "openai-completions");
  assert.equal(provider.baseUrl, `${BASE}/v1`);
});

test("flag on: an unknown api value is ignored", async () => {
  process.env[FLAG] = "true";
  const provider = await writeCard({ api: "something-else" }, CLAUDE, BASE);
  assert.equal(provider.api, "openai-completions");
  assert.equal(provider.baseUrl, `${BASE}/v1`);
});

test("flag off: api anthropic-messages is ignored and the written provider is unchanged", async () => {
  const plain = await writeCard({}, CLAUDE, BASE);
  fs.rmSync(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_HOME, { recursive: true });
  const asked = await writeCard({ api: "anthropic-messages" }, CLAUDE, BASE);
  assert.equal(asked.api, "openai-completions");
  assert.equal(asked.baseUrl, `${BASE}/v1`);
  assert.deepEqual(asked, plain);
});
