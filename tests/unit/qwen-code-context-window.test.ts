/**
 * The Qwen Code card writes the model's real context window from the catalog as
 * generationConfig.contextWindowSize, so Qwen Code compacts at the real threshold instead of its
 * 200000 default. A model with no known window keeps the entry without generationConfig.
 * Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-qwen-ctx-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "qwen-ctx-api-secret",
  JWT_SECRET: "qwen-ctx-jwt-secret",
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
const { getCliConfigPaths } = await import("../../src/shared/services/cliRuntime.ts");
const qwenRoute = await import("../../src/app/api/cli-tools/qwen-settings/route.ts");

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

async function writeModel(model: string): Promise<Record<string, unknown>> {
  const res = await qwenRoute.POST(
    new Request("http://localhost/api/cli-tools/qwen-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl: "http://localhost:20128", apiKey: "sk-test", model }),
    })
  );
  assert.equal(res.status, 200, await res.clone().text());
  const settingsPath = getCliConfigPaths("qwen")?.settings as string;
  const settings = JSON.parse(fs.readFileSync(settingsPath, "utf8"));
  return settings.modelProviders.openai[0];
}

test("a 1M-window catalog model gets generationConfig.contextWindowSize", async () => {
  const entry = await writeModel("glm/glm-5.3-flash");
  assert.equal(entry.id, "glm/glm-5.3-flash");
  assert.deepEqual(entry.generationConfig, { contextWindowSize: 1_000_000 });
});

test("a 200k-window catalog model gets its real contextWindowSize", async () => {
  const entry = await writeModel("anthropic/claude-sonnet-4-5");
  assert.deepEqual(entry.generationConfig, { contextWindowSize: 200_000 });
});

test("a model with no known window keeps the entry without generationConfig", async () => {
  const entry = await writeModel("ai21/jamba-large-1.7");
  assert.equal(Object.hasOwn(entry, "generationConfig"), false);
});

test("a combo name keeps the entry without generationConfig", async () => {
  const entry = await writeModel("my-daily-combo");
  assert.equal(Object.hasOwn(entry, "generationConfig"), false);
});
