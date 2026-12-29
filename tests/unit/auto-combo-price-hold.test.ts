import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// In a new `auto` combo, conversations open on models of different prices. A lower price may
// decide where a new conversation opens, but on its own it must not move a conversation in
// progress: every move costs the upstream prompt cache.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auto-price-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat, resetAutoLatencyStatsCache } =
  await import("../../open-sse/services/combo.ts");
const { recordComboRequest, resetAllComboMetrics } =
  await import("../../open-sse/services/comboMetrics.ts");
const { selectProvider } = await import("../../open-sse/services/autoCombo/engine.ts");
const { DEFAULT_WEIGHTS } = await import("../../open-sse/services/autoCombo/scoring.ts");
const { MODE_PACKS } = await import("../../open-sse/services/autoCombo/modePacks.ts");
const stickiness = await import("../../open-sse/services/combo/sessionStickiness.ts");
const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { getSelfHealingManager } = await import("../../open-sse/services/autoCombo/selfHealing.ts");
const { generateRoutingHints } = await import("../../open-sse/services/manifestAdapter.ts");
const { clearTierCache, setTierPricingSnapshot } =
  await import("../../open-sse/services/tierResolver.ts");

const CHEAP = "openai/gpt-4o";
const DEAR = "claude/sonnet";
const MIDDLE = "gemini/gemini-2.5-pro";
const PRICES: Record<string, number> = { [CHEAP]: 0.1, [DEAR]: 10, [MIDDLE]: 5 };
const MODELS = Object.keys(PRICES);
const log = { info() {}, warn() {}, error() {}, debug() {} };
const accounts: Record<string, string> = {};
const providerOf = (modelStr: string) => modelStr.split("/", 1)[0];
const accountOf = (modelStr: string) => accounts[providerOf(modelStr)];

test.before(async () => {
  const pricing: Parameters<typeof updatePricing>[0] = {};
  for (const modelStr of MODELS) {
    const [provider, model] = modelStr.split("/");
    const connection = await createProviderConnection({
      provider,
      authType: "apikey",
      name: `price-${provider}`,
      apiKey: `test-${provider}-account`,
      isActive: true,
      testStatus: "active",
    });
    accounts[provider] = String(connection.id);
    pricing[provider] = { [model]: { input: PRICES[modelStr], output: PRICES[modelStr] } };
  }
  await updatePricing(pricing);
});

test.beforeEach(() => {
  // Latency comes from the clock, so the tests move it by hand.
  mock.timers.enable({ apis: ["Date"], now: Date.now() });
  resetAllComboMetrics();
  resetAutoLatencyStatsCache();
  stickiness.clearAllStickyBindings();
  stickiness.__setStickinessConnectionFetcherForTests(async () => undefined);
  stickiness.__setStickinessQuotaCheckerForTests(() => false);
  resetAllCircuitBreakers();
});

test.afterEach(() => {
  // Self-healing exclusions live in memory for up to 30 minutes; end them between tests.
  mock.timers.tick(31 * 60_000);
  for (const modelStr of MODELS) {
    getSelfHealingManager().evaluate(providerOf(modelStr), 1, "CLOSED");
  }
  mock.timers.reset();
});

test.after(() => {
  resetAllComboMetrics();
  stickiness.clearAllStickyBindings();
  stickiness.__setStickinessConnectionFetcherForTests(null);
  stickiness.__setStickinessQuotaCheckerForTests(null);
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

type RunOptions = {
  routerStrategy?: string;
  modePack?: string;
  weights?: Record<string, number>;
  seconds?: number;
  /** The only models whose account accepts the request; all of them when absent. */
  available?: string[];
};

/** One turn of a conversation; returns the model that answered. */
async function turn(session: string, name: string, options: RunOptions = {}): Promise<string> {
  let served = "";
  const open = (options.available ?? MODELS).map(accountOf);
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: `opening of ${session}` }], stream: false },
    combo: {
      name,
      strategy: "auto",
      models: MODELS.map((model) => ({ id: model, model, connectionId: accountOf(model) })),
      autoConfig: {
        routerStrategy: options.routerStrategy ?? "rules",
        explorationRate: 0,
        ...(options.modePack ? { modePack: options.modePack } : {}),
        ...(options.weights ? { weights: options.weights } : {}),
      },
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    allCombos: null,
    isModelAvailable: async (_model: string, target?: { connectionId?: string | null }) =>
      open.includes(String(target?.connectionId)),
    apiKeyAllowedConnections: null,
    log,
    settings: {},
    relayOptions: { occupancySessionKey: `header:${session}`, apiKeyId: null },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      served = modelStr;
      mock.timers.tick((options.seconds ?? 10) * 1000);
      return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
    },
  });
  assert.equal(response.status, 200);
  return served;
}

async function conversation(session: string, name: string, options?: RunOptions) {
  const served: string[] = [];
  for (let i = 0; i < 10; i += 1) served.push(await turn(session, name, options));
  return served;
}

function measure(name: string, modelStr: string, seconds: number): void {
  recordComboRequest(name, modelStr, {
    success: true,
    latencyMs: seconds * 1000,
    strategy: "auto",
  });
}

for (const routerStrategy of ["rules", "score"]) {
  for (const modePack of [undefined, "cost-saver"]) {
    const weights = modePack ?? "default weights";
    test(`auto (${routerStrategy}, ${weights}): a lower price does not move a conversation in progress`, async () => {
      const name = `price-${routerStrategy}-${weights}`;
      for (const modelStr of MODELS) measure(name, modelStr, 10);
      const options = { routerStrategy, modePack };
      assert.equal(await turn("dear", name, { ...options, available: [DEAR] }), DEAR);
      const served = await conversation("dear", name, options);
      assert.deepEqual([...new Set(served)], [DEAR]);
    });
  }

  test(`auto (${routerStrategy}): a new conversation still opens on the cheaper model`, async () => {
    const name = `open-${routerStrategy}`;
    for (const modelStr of MODELS) measure(name, modelStr, 10);
    const opened = await turn("new", name, { routerStrategy, modePack: "cost-saver" });
    assert.equal(opened, CHEAP);
  });

  test(`auto (${routerStrategy}): a conversation still leaves a model that is measurably slower`, async () => {
    const name = `slower-${routerStrategy}`;
    measure(name, DEAR, 60);
    for (const modelStr of [CHEAP, MIDDLE]) measure(name, modelStr, 3);
    const options = { routerStrategy, seconds: 60 };
    assert.equal(await turn("slower", name, { ...options, available: [DEAR] }), DEAR);
    const served = await conversation("slower", name, { routerStrategy, seconds: 3 });
    assert.ok(!served.includes(DEAR), "it leaves on the next turn");
    assert.equal(new Set(served).size, 1, "and it settles on the next model");
  });
}

test("auto: a conversation on a dear model leaves at once when its account refuses the request", async () => {
  const name = "refused";
  for (const modelStr of MODELS) measure(name, modelStr, 10);
  assert.equal(await turn("refused", name, { available: [DEAR] }), DEAR);
  const served = await conversation("refused", name, { available: [CHEAP, MIDDLE] });
  assert.ok(!served.includes(DEAR));
  assert.equal(new Set(served).size, 1, "the conversation settles on the next model");
});

function openBreaker(modelStr: string) {
  const breaker = getCircuitBreaker(providerOf(modelStr));
  for (let i = 0; i < breaker.failureThreshold; i += 1) breaker._onFailure();
  assert.equal(breaker.getStatus().state, "OPEN");
  return breaker;
}

/** What the engine does when it scores a provider whose breaker is open: five minutes out. */
const exclude = (modelStr: string) =>
  getSelfHealingManager().evaluate(providerOf(modelStr), 0.5, "OPEN");
const isExcluded = (modelStr: string) => getSelfHealingManager().isExcluded(providerOf(modelStr));

/** The model in use loses its measured latency; of the other two, the dearer one is faster. */
function measureOnlyTheOthers(name: string): void {
  resetAllComboMetrics();
  measure(name, CHEAP, 1.4);
  measure(name, MIDDLE, 0.1);
}

for (const recovery of ["probing", "recovered"]) {
  test(`auto: self-healing takes the model in use out (provider ${recovery}) and the faster model takes over`, async (t) => {
    const name = `dropped-${recovery}`;
    const options = { modePack: "ship-fast" };
    // Close scores are drawn; this draw always lands on the best one.
    t.mock.method(Math, "random", () => 0);
    assert.equal(await turn("away", name, { ...options, available: [DEAR] }), DEAR);

    const breaker = openBreaker(DEAR);
    // A request that finds the breaker open excludes the provider.
    assert.notEqual(await turn("other", name, options), DEAR);
    mock.timers.tick(60_000);
    if (recovery === "recovered") breaker.reset();
    assert.notEqual(breaker.getStatus().state, "OPEN");
    assert.ok(isExcluded(DEAR));

    measureOnlyTheOthers(name);
    assert.equal(await turn("away", name, options), MIDDLE);
  });
}

test("auto: every provider is excluded, only the others are probing, and the faster one takes over", async (t) => {
  const name = "dropped-others-probing";
  const options = { modePack: "ship-fast" };
  t.mock.method(Math, "random", () => 0);
  assert.equal(await turn("away", name, { ...options, available: [DEAR] }), DEAR);

  const breakers = [CHEAP, MIDDLE].map(openBreaker);
  MODELS.forEach(exclude);
  mock.timers.tick(60_000);
  for (const breaker of breakers) assert.equal(breaker.getStatus().state, "HALF_OPEN");
  assert.ok(MODELS.every(isExcluded));

  measureOnlyTheOthers(name);
  assert.equal(await turn("away", name, options), MIDDLE);
});

test("auto: a conversation that leaves a probing provider goes to the model measured as faster", async (t) => {
  const name = "probing";
  const options = { modePack: "ship-fast" };
  t.mock.method(Math, "random", () => 0);
  assert.equal(await turn("away", name, { ...options, available: [DEAR] }), DEAR);

  const breaker = openBreaker(DEAR);
  mock.timers.tick(60_000);
  assert.equal(breaker.getStatus().state, "HALF_OPEN");
  assert.ok(!isExcluded(DEAR));

  measureOnlyTheOthers(name);
  assert.equal(await turn("away", name, options), MIDDLE);
});

for (const state of ["CLOSED", "HALF_OPEN"]) {
  test(`auto: every provider is excluded with its breaker ${state} and the conversation stays`, async (t) => {
    const name = `all-excluded-${state}`;
    const options = { modePack: "ship-fast" };
    t.mock.method(Math, "random", () => 0);
    assert.equal(await turn("away", name, { ...options, available: [DEAR] }), DEAR);

    if (state === "HALF_OPEN") MODELS.forEach(openBreaker);
    MODELS.forEach(exclude);
    mock.timers.tick(60_000);
    for (const modelStr of MODELS) {
      assert.equal(getCircuitBreaker(providerOf(modelStr)).getStatus().state, state);
    }
    assert.ok(MODELS.every(isExcluded));

    measureOnlyTheOthers(name);
    assert.equal(await turn("away", name, options), DEAR);
  });
}

for (const routerStrategy of ["rules", "score"]) {
  test(`auto (${routerStrategy}, hand-written weights): an assumed latency neither moves a conversation nor excludes a provider`, async () => {
    const name = `hand-written-${routerStrategy}`;
    const weights = { latencyInv: 0.6, costInv: 0.3, health: 0.1 };
    const options = { routerStrategy, weights, seconds: 60 };
    measure(name, MIDDLE, 60);
    assert.equal(await turn("hand", name, { ...options, available: [MIDDLE] }), MIDDLE);
    assert.equal(await turn("hand", name, options), MIDDLE);
    assert.deepEqual(MODELS.filter(isExcluded), []);
  });
}

const candidate = (provider: string, overrides: Record<string, unknown> = {}) => ({
  provider,
  model: `${provider}-model`,
  connectionId: `${provider}-account`,
  quotaRemaining: 100,
  quotaTotal: 100,
  circuitBreakerState: "CLOSED" as const,
  costPer1MTokens: 10,
  p95LatencyMs: 10_000,
  latencyStdDev: 1000,
  errorRate: 0.01,
  ...overrides,
});
const pickedFrom = (
  pool: Parameters<typeof selectProvider>[1],
  config: Partial<Parameters<typeof selectProvider>[0]>
) => {
  const full = {
    id: "price",
    name: "price",
    type: "auto" as const,
    candidatePool: [],
    weights: { ...DEFAULT_WEIGHTS },
    explorationRate: 0,
    ...config,
  };
  const picks = Array.from({ length: 50 }, () => selectProvider(full, pool, "coding").provider);
  return [...new Set(picks)].sort();
};

test("a conversation that leaves a slow model goes to the faster one, not to a cheap slow one", () => {
  const held = candidate("held", { p95LatencyMs: 60_000, latencyStdDev: 6000 });
  const faster = candidate("faster", { p95LatencyMs: 2000, latencyStdDev: 200 });
  const cheap = candidate("cheap", {
    costPer1MTokens: 0.01,
    p95LatencyMs: 50_000,
    latencyStdDev: 5000,
  });
  assert.deepEqual(pickedFrom([held, faster, cheap], { heldCandidate: held }), ["faster"]);
});

test("a request that suits a cheaper price tier does not move a conversation on its own", async (t) => {
  t.after(() => {
    setTierPricingSnapshot(null);
    clearTierCache();
  });
  const held = candidate("held", { costPer1MTokens: 10 });
  const cheap = candidate("cheap", { costPer1MTokens: 0.5 });
  setTierPricingSnapshot({
    held: { "held-model": { input: 10, output: 10 } },
    cheap: { "cheap-model": { input: 0.5, output: 0.5 } },
  });
  clearTierCache();
  const hint = await generateRoutingHints([], { messages: [] });
  const manifestHint = {
    ...hint,
    recommendedMinTier: "cheap" as const,
    specificity: { ...hint.specificity, score: 30 },
  };
  const config = { heldCandidate: held, manifestHint };
  assert.deepEqual(pickedFrom([held, cheap], config), ["held"]);
});

test("a conversation that leaves its model goes to the best one, without a draw", () => {
  const held = candidate("held", { p95LatencyMs: 60_000, latencyStdDev: 6000 });
  const best = candidate("best", { p95LatencyMs: 2000, latencyStdDev: 200 });
  const close = candidate("close", { p95LatencyMs: 4000, latencyStdDev: 400 });
  assert.deepEqual(pickedFrom([held, close, best], { heldCandidate: held }), ["best"]);
});

test("a conversation that has to move does not choose by an assumed latency", () => {
  const held = candidate("held", { quotaRemaining: 0, p95LatencyMs: 60_000, latencyStdDev: 6000 });
  const guess = { p95LatencyMs: 100, latencyStdDev: 10 };
  const other = candidate("other", guess);
  const measured = candidate("measured", {
    quotaRemaining: 90,
    p95LatencyMs: 2000,
    latencyStdDev: 200,
  });
  const config = { heldCandidate: held };
  assert.deepEqual(pickedFrom([held, other, measured], config), ["other"]);
  const guessed = candidate("other", { ...guess, latencyAssumed: true });
  assert.deepEqual(pickedFrom([held, guessed, measured], config), ["measured"]);
});

test("a conversation that has to move takes the cheaper of two fast models", () => {
  const held = candidate("held", { p95LatencyMs: 60_000, latencyStdDev: 6000 });
  const faster = candidate("faster", { p95LatencyMs: 2000, latencyStdDev: 200 });
  const cheaper = candidate("cheaper", {
    costPer1MTokens: 0.1,
    p95LatencyMs: 3000,
    latencyStdDev: 300,
  });
  assert.deepEqual(pickedFrom([held, faster, cheaper], { heldCandidate: held }), ["cheaper"]);
});

test("with the cost-saver weights, speed alone does not move a conversation", () => {
  const held = candidate("held", { p95LatencyMs: 60_000, latencyStdDev: 6000 });
  const faster = candidate("faster", { p95LatencyMs: 100, latencyStdDev: 10 });
  const weights = { ...MODE_PACKS["cost-saver"] };
  assert.deepEqual(pickedFrom([held, faster], { heldCandidate: held, weights }), ["held"]);
  assert.deepEqual(pickedFrom([held, faster], { heldCandidate: held }), ["faster"]);
});

test("a higher price still counts against the model that would take over", () => {
  const held = candidate("held", { costPer1MTokens: 0.1, p95LatencyMs: 60_000 });
  const faster = candidate("faster", { p95LatencyMs: 5000, latencyStdDev: 500 });
  assert.deepEqual(pickedFrom([held, faster], { heldCandidate: held }), ["held"]);
});

for (const budgetFallback of ["cheapest", "strict"] as const) {
  test(`a request budget (${budgetFallback}) still moves a conversation off a model above it`, () => {
    const held = candidate("held");
    const cheap = candidate("cheap", { costPer1MTokens: 0.1 });
    const config = {
      heldCandidate: held,
      weights: { ...MODE_PACKS["ship-fast"] },
      estimatedInputTokens: 1000,
      budgetCap: 0.001,
      budgetFallback,
    };
    assert.deepEqual(pickedFrom([held, cheap], config), ["cheap"]);
  });
}
