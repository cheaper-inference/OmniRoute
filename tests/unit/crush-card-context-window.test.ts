/**
 * The Crush card writes the model's real context window from the catalog, so Crush compacts
 * a long session at the right size. A model with no known window keeps the 128000 default.
 * Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-crush-ctx-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "crush-ctx-api-secret",
  JWT_SECRET: "crush-ctx-jwt-secret",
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

test("a 1M-window catalog model gets its real context_window", async () => {
  const entry = await writeModel("glm/glm-5.3-flash");
  assert.equal(entry.id, "glm/glm-5.3-flash");
  assert.equal(entry.context_window, 1_000_000);
});

test("a 200k-window catalog model gets its real context_window", async () => {
  const entry = await writeModel("anthropic/claude-sonnet-4-5");
  assert.equal(entry.context_window, 200_000);
});

test("a model with no known window keeps the 128000 default", async () => {
  const entry = await writeModel("ai21/jamba-large-1.7");
  assert.equal(entry.context_window, 128_000);
});

test("a combo name keeps the 128000 default", async () => {
  const entry = await writeModel("my-daily-combo");
  assert.equal(entry.context_window, 128_000);
});
