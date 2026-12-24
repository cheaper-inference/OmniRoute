/**
 * /api/cli-tools/cline-settings must set the model key Cline reads in act mode.
 *
 * Cline's legacy-settings migration reads `<mode>ModeOpenAiModelId` for the active mode
 * (act unless `mode` is "plan"). The route used to write `openAiModelId` and
 * `planModeOpenAiModelId` only, so an act-mode run fell back to the catalog default.
 *
 * Runs against a throwaway HOME and DATA_DIR, never the real `~/.cline`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "cline-act-model-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "cline-act-model-api-secret",
  JWT_SECRET: "cline-act-model-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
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
const route = await import("../../src/app/api/cli-tools/cline-settings/route.ts");

const statePath = path.join(TEST_HOME, ".cline", "data", "globalState.json");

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

const call = async (
  handler: (request: Request) => Promise<Response>,
  method: string,
  body?: unknown
) => {
  const token = await new SignJWT({ authenticated: true, sub: "cline-act-model-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return handler(
    new Request("http://localhost/api/cli-tools/cline-settings", {
      method,
      headers: { cookie: `auth_token=${token}`, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  );
};

const readState = () => JSON.parse(fs.readFileSync(statePath, "utf8")) as Record<string, unknown>;
const MODEL = "provider/example-model";
const POST_BODY = { baseUrl: "http://localhost:20128/v1", apiKey: "test-key", model: MODEL };

test("POST sets the act-mode model key that Cline reads", async () => {
  const res = await call(route.POST, "POST", POST_BODY);
  assert.equal(res.status, 200);
  assert.equal(readState().actModeOpenAiModelId, MODEL);
});

test("POST keeps the plan-mode key and the key the dashboard reads", async () => {
  await call(route.POST, "POST", POST_BODY);
  const state = readState();
  assert.equal(state.planModeOpenAiModelId, MODEL);
  assert.equal(state.openAiModelId, MODEL);
  assert.equal(state.actModeApiProvider, "openai");
  assert.equal(state.planModeApiProvider, "openai");
});

test("DELETE removes the act-mode model key it wrote", async () => {
  await call(route.POST, "POST", POST_BODY);
  const res = await call(route.DELETE, "DELETE");
  assert.equal(res.status, 200);
  const state = readState();
  assert.equal("actModeOpenAiModelId" in state, false);
  assert.equal("planModeOpenAiModelId" in state, false);
  assert.equal("openAiModelId" in state, false);
});
