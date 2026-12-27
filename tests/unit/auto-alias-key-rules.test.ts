/**
 * The combo rules of an API key apply to a model alias of an `auto` route like to the route itself.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-alias-key-rules");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const OPUS = "auto/claude-opus";
const OTHER_MODEL = "fireworks/deepseek-v4-flash";
const FIREWORKS = "host:api.fireworks.ai";

type Rules = Parameters<typeof apiKeysDb.updateApiKeyPermissions>[1];

async function chat(model: string, rules: Rules = {}) {
  const key = await h.seedApiKey();
  if (Object.keys(rules).length > 0) await apiKeysDb.updateApiKeyPermissions(key.id, rules);
  h.installRecordingFetch(({ provider }) => (provider === FIREWORKS ? h.failure(503) : undefined));
  const body = { model, messages: [{ role: "user", content: "hi" }] };
  const url = "http://localhost/api/v1/chat/completions";
  const response = await chatRoute.POST(h.buildRequest({ url, body, authKey: key.key }));
  return { status: response.status, text: await response.text(), providers: h.providersSeen() };
}

const createCombo = (strategy: string, models: string[]) =>
  h.combosDb.createCombo({
    name: "stored",
    strategy,
    models,
    config: { maxRetries: 0, retryDelayMs: 0 },
  });

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  await h.settingsDb.updateSettings({
    // Keyless providers join these routes on their own; without them the account below decides.
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
    modelAliases: { "my-opus": OPUS, "my-best": "auto/best-coding" },
  });
  await h.seedConnection("claude");
});

test.after(() => h.cleanup());

for (const model of [OPUS, "my-opus", "my-best"]) {
  test(`a key without combo rules can use ${model}`, async () => {
    const { status, text } = await chat(model);
    assert.equal(status, 200, text);
  });

  for (const [who, rules] of [
    ["with auto routes switched off", { allowAutoCombos: false }],
    ["limited to another combo", { allowedCombos: ["another-combo"] }],
  ] as const) {
    test(`a key ${who} cannot use ${model}`, async () => {
      const { status, text, providers } = await chat(model, rules as Rules);
      assert.deepEqual(providers, []);
      assert.equal(status, 403, text);
    });
  }
}

/** `route` as the fallback model of a combo whose only step fails. */
async function asFallback(route: string, allowedCombos: string[]) {
  await h.settingsDb.updateSettings({ globalFallbackModel: route });
  await h.seedConnection("fireworks");
  await createCombo("priority", [OTHER_MODEL]);
  return chat("stored", { allowedCombos });
}

async function asStep(route: string, allowedCombos: string[]) {
  await createCombo("pipeline", [route]);
  return chat("stored", { allowedCombos });
}

for (const [model, allowed] of [
  ["my-opus", OPUS],
  ["my-opus", "my-opus"],
  ["my-opus(fast)", "my-opus"],
  ["my-opus[1m]", "my-opus"],
  ["my-best", "auto/best-coding"],
]) {
  test(`a key limited to ${allowed} can use ${model}`, async () => {
    const { status, text } = await chat(model, { allowedCombos: [allowed] });
    assert.equal(status, 200, text);
  });

  test(`a key that also allows ${allowed} reaches ${model} as a fallback model`, async () => {
    const { status, text } = await asFallback(model, ["stored", allowed]);
    assert.equal(status, 200, text);
  });

  test(`a key that also allows ${allowed} reaches ${model} as a step`, async () => {
    const { status, text } = await asStep(model, ["stored", allowed]);
    assert.equal(status, 200, text);
  });
}

for (const route of [OPUS, "my-opus"]) {
  test(`a key limited to a combo does not reach ${route} as its fallback model`, async () => {
    const { providers } = await asFallback(route, ["stored"]);
    assert.deepEqual([...new Set(providers)], [FIREWORKS]);
  });

  test(`a key limited to a combo does not reach ${route} as its step`, async () => {
    const { providers } = await asStep(route, ["stored"]);
    assert.deepEqual(providers, []);
  });
}
