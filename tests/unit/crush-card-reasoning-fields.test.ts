/**
 * The Crush card writes `can_reason` for a model that declares reasoning, and the effort levels
 * the catalog declares for it, so Crush offers an effort picker and sends `reasoning_effort`.
 * A model without the capability keeps the plain entry. Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-crush-reasoning-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "crush-reasoning-api-secret",
  JWT_SECRET: "crush-reasoning-jwt-secret",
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
const crushRoute = await import("../../src/app/api/cli-tools/crush-settings/route.ts");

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
  const res = await crushRoute.POST(
    new Request("http://localhost/api/cli-tools/crush-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl: "http://localhost:20128", apiKey: "sk-test", model }),
    })
  );
  assert.equal(res.status, 200);
  const config = JSON.parse(fs.readFileSync(getCliPrimaryConfigPath("crush") as string, "utf8"));
  return config.providers.omniroute.models[0];
}

test("a reasoning model with declared efforts gets can_reason, the levels and a default", async () => {
  const entry = await writeModel("glm/glm-5.3-flash");
  assert.equal(entry.can_reason, true);
  assert.deepEqual(entry.reasoning_levels, ["low", "high", "max"]);
  assert.equal(entry.default_reasoning_effort, "high");
});

test("the default effort is medium when the model declares it", async () => {
  const entry = await writeModel("cc/claude-opus-4-7");
  assert.deepEqual(entry.reasoning_levels, ["low", "medium", "high", "xhigh", "max"]);
  assert.equal(entry.default_reasoning_effort, "medium");
});

test("a reasoning model with no declared efforts gets can_reason only", async () => {
  const entry = await writeModel("anthropic/claude-sonnet-4-5");
  assert.equal(entry.can_reason, true);
  assert.equal("reasoning_levels" in entry, false);
  assert.equal("default_reasoning_effort" in entry, false);
});

test("a model that declares no reasoning keeps the plain entry", async () => {
  const entry = await writeModel("openai/gpt-4o");
  assert.deepEqual(Object.keys(entry).sort(), ["context_window", "id", "name"]);
});

test("a model unknown to the catalog and a combo name keep the plain entry", async () => {
  for (const model of ["ai21/jamba-large-1.7", "my-daily-combo"]) {
    const entry = await writeModel(model);
    assert.deepEqual(Object.keys(entry).sort(), ["context_window", "id", "name"]);
  }
});
