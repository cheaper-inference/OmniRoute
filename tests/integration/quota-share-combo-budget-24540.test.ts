/**
 * #24540: Quota Share refuses a connection for one API key before any provider call. Auto then
 * tried more models of that connection, and the refusals used up the attempts of the request.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("quota-share-combo-budget-24540");
const providers = await import("../../src/lib/db/providers.ts");
const pools = await import("../../src/lib/db/quotaPools.ts");
const plans = await import("../../src/lib/db/providerPlans.ts");
const { setModelCap } = await import("../../src/lib/db/quotaModelCaps.ts");
const { markQuotaShareRefusal, noteQuotaShareRefusal } =
  await import("../../open-sse/services/combo/quotaShareRefusal.ts");
const { getQuotaStore } = await import("../../src/lib/quota/QuotaStore.ts");

const BLOCKED_MODELS = [
  "claude-haiku-5-5",
  "claude-sonnet-5-5",
  "claude-opus-5-6",
  "claude-sonnet-5-6",
];
let dispatched: string[] = [];

test.beforeEach(async () => {
  await harness.resetStorage();
  dispatched = [];
  globalThis.fetch = async (url, init) => {
    const { model } = JSON.parse(String(init?.body ?? "{}"));
    if (!model) return Response.json({}); // a background account check
    dispatched.push(model);
    return String(url).includes("anthropic")
      ? harness.buildClaudeResponse("served by claude", model)
      : harness.buildOpenAIResponse("served by the fallback", model);
  };
});
test.after(() => harness.cleanup());

/** A Claude connection whose share the key has used up, and a free one of another provider. */
async function fixture(t: TestContext, { spent = true } = {}) {
  const blocked = await providers.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: `blocked-${crypto.randomUUID()}`,
    accessToken: "synthetic-claude-access-token",
    refreshToken: "synthetic-claude-refresh-token",
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    isActive: true,
    testStatus: "active",
  });
  const fallback = await harness.seedConnection("groq", { apiKey: "synthetic-groq-key" });
  const key = await harness.seedApiKey({ allowedConnections: [blocked.id, fallback.id] });
  plans.upsertPlan(
    blocked.id,
    "claude",
    [{ unit: "tokens", window: "monthly", limit: 10000 }],
    "manual"
  );
  const pool = pools.createPool({
    connectionId: blocked.id,
    name: `pool-${blocked.id}`,
    allocations: [
      {
        apiKeyId: key.id,
        weight: 100,
        policy: "hard",
        capValue: 50_000,
        capUnit: "tokens" as const,
      },
    ],
  });
  const store = await getQuotaStore();
  const spend = () =>
    store.consume(key.id, { poolId: pool.id, unit: "tokens", window: "monthly" }, 100_000);
  if (spent) await spend();
  /** How often Quota Share was asked about the connection. */
  let asked = 0;
  t.mock.method(store, "poolConsumedTotal", async () => {
    asked++;
    return 0;
  });
  return { blocked, fallback, key, pool, store, spend, timesAsked: () => asked };
}
type Fixture = Awaited<ReturnType<typeof fixture>>;

const send = (key: Fixture["key"], model: string) =>
  harness.handleChat(
    harness.buildRequest({
      authKey: key.key,
      body: { model, stream: false, messages: [{ role: "user", content: crypto.randomUUID() }] },
    })
  );

const target = (provider: string, model: string, connectionId?: string) => ({
  kind: "model",
  providerId: provider,
  model: `${provider}/${model}`,
  weight: 1,
  ...(connectionId ? { connectionId } : {}),
});

for (const strategy of ["priority", "round-robin"]) {
  // How many targets name the connection. For the others the chat handler selects it.
  for (const [pinned, asked] of [
    [4, 1],
    [3, 1],
    [0, 4],
  ]) {
    test(`${strategy}, ${pinned} of 4 targets pinned: the fallback is reached`, async (t) => {
      const { blocked, fallback, key, timesAsked } = await fixture(t);
      const name = `budget-${strategy}-${blocked.id}`;
      await harness.combosDb.createCombo({
        name,
        strategy,
        config: { maxGlobalAttempts: 2 },
        models: [
          ...BLOCKED_MODELS.map((model, index) =>
            target("claude", model, index >= 4 - pinned ? blocked.id : undefined)
          ),
          target("groq", "llama-3.3-70b-versatile", fallback.id),
        ],
      });
      const response = await send(key, name);
      assert.equal(response.status, 200, await response.clone().text());
      assert.deepEqual(dispatched, ["llama-3.3-70b-versatile"]);
      assert.equal(timesAsked(), asked);
    });
  }
}

test("auto: the fallback is reached, and the connection returns with its capacity", async (t) => {
  await harness.settingsDb.updateSettings({ comboDefaults: { maxGlobalAttempts: 1 } });
  const { fallback, key, pool, spend } = await fixture(t, { spent: false });
  const servedByClaude = () => dispatched.splice(0).every((model) => model.startsWith("claude-"));

  // Claude serves the first request, so Auto prefers it for the next ones.
  await providers.updateProviderConnection(fallback.id, { isActive: false });
  assert.equal((await send(key, "auto")).status, 200);
  assert.ok(servedByClaude());
  await providers.updateProviderConnection(fallback.id, { isActive: true });

  await spend();
  const response = await send(key, "auto");
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(dispatched.length, 1);
  assert.ok(!servedByClaude());

  pools.deletePool(pool.id);
  await providers.updateProviderConnection(fallback.id, { isActive: false });
  assert.equal((await send(key, "auto")).status, 200);
  assert.ok(servedByClaude());
});

test("a model cap gives the attempt back and leaves the other models of the connection", async (t) => {
  const { blocked, key, pool, store } = await fixture(t, { spent: false });
  const [capped, next] = BLOCKED_MODELS;
  setModelCap({
    poolId: pool.id,
    apiKeyId: key.id,
    model: capped,
    capValue: 1,
    capUnit: "requests",
  });
  await store.consume(
    key.id,
    { poolId: `${pool.id}:model:${capped}`, unit: "requests", window: "hourly" },
    1
  );
  const name = `model-cap-${blocked.id}`;
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    config: { maxGlobalAttempts: 1 },
    models: [capped, next].map((model) => target("claude", model, blocked.id)),
  });
  const response = await send(key, name);
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(dispatched, [next]);
});

test("a target that falls back only on spent quota still gives its own answer", async (t) => {
  const { blocked, fallback, key } = await fixture(t);
  const [first, second] = BLOCKED_MODELS;
  const name = `protected-${blocked.id}`;
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    models: [
      target("claude", first, blocked.id),
      { ...target("claude", second, blocked.id), fallbackOnlyOnQuotaExhaustion: true },
      target("groq", "llama-3.3-70b-versatile", fallback.id),
    ],
  });
  const response = await send(key, name);
  assert.equal(response.status, 429);
  assert.match(await response.text(), /Absolute quota cap reached/);
  assert.deepEqual(dispatched, []);
});

test("a refused connection is asked again after the combo waited for a cooldown", async (t) => {
  await harness.settingsDb.updateSettings({
    modelLockout: { enabled: true, errorCodes: [429], baseCooldownMs: 1000 },
    resilienceSettings: {
      comboCooldownWait: { enabled: true, maxWaitMs: 5000, maxAttempts: 2, budgetMs: 20_000 },
    },
  });
  const { blocked, fallback, key, timesAsked } = await fixture(t);
  const serve = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const response = await serve(url, init);
    if (dispatched.length !== 1) return response;
    const error = { message: "Rate limit reached", type: "rate_limit_error" };
    return Response.json({ error }, { status: 429, headers: { "retry-after": "1" } });
  };
  const name = `wait-${blocked.id}`;
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    config: { maxRetries: 0 },
    models: [
      target("claude", BLOCKED_MODELS[0], blocked.id),
      target("groq", "llama-3.3-70b-versatile", fallback.id),
    ],
  });
  const response = await send(key, name);
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(timesAsked(), 2);
});

for (const strategy of ["priority", "round-robin"]) {
  test(`${strategy}: a failure that comes from the provider still uses up the attempts`, async (t) => {
    const { blocked, key } = await fixture(t, { spent: false });
    // Not even the code of our own refusal in a provider answer gives an attempt back.
    globalThis.fetch = async (_url, init) => {
      const { model } = JSON.parse(String(init?.body ?? "{}"));
      if (model) dispatched.push(model);
      const error = { message: "Try later", type: "rate_limit_error", code: "quota_share_blocked" };
      return Response.json({ error }, { status: 429 });
    };
    const name = `provider-failure-${strategy}-${blocked.id}`;
    await harness.combosDb.createCombo({
      name,
      strategy,
      config: { maxGlobalAttempts: 2, maxRetries: 0 },
      models: BLOCKED_MODELS.map((model) => target("claude", model, blocked.id)),
    });
    const response = await send(key, name);
    assert.equal(response.status, 503);
    assert.match(await response.text(), /Maximum combo retry limit reached/);
    assert.equal(dispatched.length, 2);
  });
}

for (const strategy of ["priority", "round-robin"]) {
  test(`${strategy}: an account that failed before the refusal still uses up the attempt`, async (t) => {
    const { blocked, fallback, key } = await fixture(t);
    const failing = await providers.createProviderConnection({
      provider: "claude",
      authType: "oauth",
      name: `failing-${crypto.randomUUID()}`,
      accessToken: "synthetic-failing-access-token",
      refreshToken: "synthetic-failing-refresh-token",
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
      isActive: true,
      testStatus: "active",
    });
    // The failing account is selected first, and Quota Share refuses the one after it.
    await providers.updateProviderConnection(failing.id, { priority: 1 });
    await providers.updateProviderConnection(blocked.id, { priority: 2 });
    await harness.apiKeysDb.updateApiKeyPermissions(key.id, {
      allowedConnections: [failing.id, blocked.id, fallback.id],
    });
    const serve = globalThis.fetch;
    globalThis.fetch = async (url, init) => {
      const calls = dispatched.length;
      const response = await serve(url, init);
      if (dispatched.length === calls || !String(url).includes("anthropic")) return response;
      const error = { type: "rate_limit_error", message: "Rate limit reached" };
      return Response.json({ type: "error", error }, { status: 429 });
    };
    const name = `failed-first-${strategy}-${blocked.id}`;
    await harness.combosDb.createCombo({
      name,
      strategy,
      config: { maxGlobalAttempts: 1, maxRetries: 0 },
      models: [
        target("claude", BLOCKED_MODELS[0]),
        target("groq", "llama-3.3-70b-versatile", fallback.id),
      ],
    });
    const response = await send(key, name);
    assert.equal(response.status, 503);
    assert.match(await response.text(), /Maximum combo retry limit reached/);
    assert.deepEqual(dispatched, [BLOCKED_MODELS[0]]);
  });
}

test("a retry on the same account before the refusal also uses up the attempt", () => {
  const giveBack = (headers: HeadersInit) => {
    const response = new Response(null, { status: 429, headers });
    markQuotaShareRefusal(response, "connection");
    const refused = new Set<string>();
    const result = noteQuotaShareRefusal(
      response,
      { provider: "claude", connectionId: "c1" },
      refused
    );
    assert.deepEqual([...refused], ["claude:c1"], "the connection is skipped in both cases");
    return result;
  };
  assert.equal(giveBack({}), true);
  assert.equal(giveBack({ "X-OmniRoute-Same-Account-Retries": "1" }), false);
});
