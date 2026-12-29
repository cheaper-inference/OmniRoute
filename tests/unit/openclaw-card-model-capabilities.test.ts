/**
 * The OpenClaw card writes `reasoning` and `input` next to a model's `id` and
 * `name`, but only where the model declares the capability. A model without the
 * capability keeps the plain `{ id, name }` entry. Runs against a throwaway HOME
 * and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-openclaw-caps-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "openclaw-caps-api-secret",
  JWT_SECRET: "openclaw-caps-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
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
  fs.rmSync(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_HOME, { recursive: true });
});

async function writeModel(model: string) {
  const token = await new SignJWT({ authenticated: true, sub: "openclaw-caps-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  const res = await openclawRoute.POST(
    new Request("http://localhost/api/cli-tools/openclaw-settings", {
      method: "POST",
      headers: { cookie: `auth_token=${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl: "http://localhost:20128", apiKey: "sk-test", model }),
    })
  );
  assert.equal(res.status, 200);
  const config = JSON.parse(fs.readFileSync(getCliPrimaryConfigPath("openclaw") as string, "utf8"));
  return config.models.providers.omniroute.models[0];
}

test("a reasoning and vision model gets reasoning:true and input text+image", async () => {
  const entry = await writeModel("glm/glm-5.3-flash");
  assert.equal(entry.id, "glm/glm-5.3-flash");
  assert.equal(entry.reasoning, true);
  assert.deepEqual(entry.input, ["text", "image"]);
});

test("a vision model that declares no reasoning gets input but no reasoning key", async () => {
  const entry = await writeModel("openai/gpt-4o");
  assert.deepEqual(entry.input, ["text", "image"]);
  assert.equal("reasoning" in entry, false);
});

test("a model that declares neither capability keeps the plain id and name", async () => {
  const entry = await writeModel("ai21/jamba-large-1.7");
  assert.deepEqual(entry, { id: "ai21/jamba-large-1.7", name: "Jamba Large 1.7" });
});

test("a combo name keeps the plain id and name", async () => {
  const entry = await writeModel("my-daily-combo");
  assert.deepEqual(Object.keys(entry).sort(), ["id", "name"]);
});
