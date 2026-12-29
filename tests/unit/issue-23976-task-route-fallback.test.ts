/**
 * #23976: with task routing on, a request for a model that works is moved to another route. When
 * that is an `auto` route with nobody to serve it, the request stays on the model it asked for.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("task-route-fallback");
// After the harness: the router loads the database module, which reads DATA_DIR on import.
const { getDefaultTaskModelMap, setTaskRoutingConfig } =
  await import("../../open-sse/services/taskAwareRouter.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getComboTrace } = await import("../../open-sse/services/combo/decisionTrace.ts");

let openaiId = "";

/** Asks an OpenAI model for code, with every coding request mapped to `target`. */
async function askForCode(target: string, authKey?: string) {
  setTaskRoutingConfig({
    enabled: true,
    taskModelMap: { ...getDefaultTaskModelMap(), coding: target },
  });
  h.installRecordingFetch();
  const response = await h.handleChat(
    h.buildRequest({
      authKey,
      body: {
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: "implement a binary search" }],
      },
    })
  );
  const traceId = response.headers.get("X-OmniRoute-Combo-Trace") ?? "";
  return {
    status: response.status,
    text: await response.text(),
    autoRoute: getComboTrace(traceId)?.comboName,
    models: h.calls.map((call) => call.model),
  };
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  // Keyless providers join these routes on their own; keep the pool to the account below.
  await h.settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  openaiId = String((await h.seedConnection("openai")).id);
});

test.after(async () => {
  setTaskRoutingConfig({ enabled: false, taskModelMap: getDefaultTaskModelMap() });
  await h.cleanup();
});

test("an empty task route keeps the requested model", async () => {
  const { status, text, models } = await askForCode("auto/claude-opus");
  assert.equal(status, 200, text);
  assert.deepEqual(models, ["gpt-4o-mini"]);
});

test("an alias of an empty route, as the task route, keeps the requested model", async () => {
  await h.settingsDb.updateSettings({ modelAliases: { "my-opus": "auto/claude-opus" } });
  const { status, text, models } = await askForCode("my-opus");
  assert.equal(status, 200, text);
  assert.deepEqual(models, ["gpt-4o-mini"]);
});

test("an alias of a route that can serve, as the task route, still wins", async () => {
  await h.settingsDb.updateSettings({ modelAliases: { "my-coding": "auto/coding" } });
  const { status, text, autoRoute } = await askForCode("my-coding");
  assert.equal(status, 200, text);
  assert.match(String(autoRoute), /^auto\//);
});

test("with auto routing switched off, an alias as the task route still wins if it can serve", async () => {
  await h.settingsDb.updateSettings({
    autoRoutingEnabled: false,
    modelAliases: { "my-coding": "auto/coding", "my-opus": "auto/claude-opus" },
  });
  const served = await askForCode("my-coding");
  assert.equal(served.status, 200, served.text);
  assert.equal(served.autoRoute, "my-coding");

  const empty = await askForCode("my-opus");
  assert.equal(empty.status, 200, empty.text);
  assert.deepEqual(empty.models, ["gpt-4o-mini"]);
});

test("the check does not renew a plan the key cannot use", async () => {
  await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "plan",
    accessToken: "expired",
    refreshToken: "refresh",
    tokenExpiresAt: new Date(Date.now() - 60_000).toISOString(),
    isActive: true,
    testStatus: "active",
  });
  const key = await h.seedApiKey({ allowedConnections: [openaiId] });
  const { status, text, models } = await askForCode("auto/subscription", key.key);
  assert.equal(status, 200, text);
  assert.deepEqual(models, ["gpt-4o-mini"], "a renewal would be one more call");
});

test("a task route that can serve still wins", async () => {
  const { status, text, autoRoute } = await askForCode("auto/coding");
  assert.equal(status, 200, text);
  assert.equal(autoRoute, "auto/coding");
});

test("a task route to a fixed model is not checked", async () => {
  const { status, text, models } = await askForCode("openai/gpt-4.1-nano");
  assert.equal(status, 200, text);
  assert.deepEqual(models, ["gpt-4.1-nano"]);
});

test("auto routing switched off keeps the requested model", async () => {
  await h.settingsDb.updateSettings({ autoRoutingEnabled: false });
  const { status, text, models } = await askForCode("auto/coding");
  assert.equal(status, 200, text);
  assert.deepEqual(models, ["gpt-4o-mini"]);
});
