/**
 * The jcode card writes the model's real context window from the catalog, so jcode does not
 * fall back to its default budget and compact a 1M-window alias early. A model with no known
 * window keeps the id-only entry. Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parse } from "smol-toml";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-jcode-ctx-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "jcode-ctx-api-secret",
  JWT_SECRET: "jcode-ctx-jwt-secret",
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
const jcodeRoute = await import("../../src/app/api/cli-tools/jcode-settings/route.ts");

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

async function writeModels(models: string[]) {
  const res = await jcodeRoute.POST(
    new Request("http://localhost/api/cli-tools/jcode-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl: "http://localhost:20128", apiKey: "sk-test", models }),
    })
  );
  assert.equal(res.status, 200, await res.clone().text());
  const toml = fs.readFileSync(getCliPrimaryConfigPath("jcode") as string, "utf8");
  const parsed = parse(toml) as {
    providers: { omniroute: { models: Array<Record<string, unknown>> } };
  };
  return JSON.parse(JSON.stringify(parsed.providers.omniroute.models)) as Array<
    Record<string, unknown>
  >;
}

test("a 1M-window catalog model gets its real context_window", async () => {
  const [entry] = await writeModels(["glm/glm-5.3-flash"]);
  assert.equal(entry.id, "glm/glm-5.3-flash");
  assert.equal(entry.context_window, 1_000_000);
});

test("a 200k-window catalog model gets its real context_window", async () => {
  const [entry] = await writeModels(["anthropic/claude-sonnet-4-5"]);
  assert.equal(entry.context_window, 200_000);
});

test("every selected model carries its own window, in order", async () => {
  const entries = await writeModels(["glm/glm-5.3-flash", "anthropic/claude-sonnet-4-5"]);
  assert.deepEqual(
    entries.map((e) => [e.id, e.context_window]),
    [
      ["glm/glm-5.3-flash", 1_000_000],
      ["anthropic/claude-sonnet-4-5", 200_000],
    ]
  );
});

test("a model with no known window keeps the id-only entry", async () => {
  const [entry] = await writeModels(["ai21/jamba-large-1.7"]);
  assert.deepEqual(entry, { id: "ai21/jamba-large-1.7" });
});

test("a combo name keeps the id-only entry", async () => {
  const [entry] = await writeModels(["my-daily-combo"]);
  assert.deepEqual(entry, { id: "my-daily-combo" });
});
