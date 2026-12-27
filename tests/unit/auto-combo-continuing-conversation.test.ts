import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// An `auto` combo draws at random in two places: exploration, and the rotation between candidates
// whose scores are close. Neither draw may move a conversation that already has a usable account,
// because every move costs the upstream prompt cache. A new conversation still takes part in both.
// A clear score winner does move it, so the three models here cost the same and take the same time:
// on the real clock the stub answers in 0 or 1 ms, and that rounding alone decides the scores.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auto-continuing-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { bootstrapMs, handleComboChat } = await import("../../open-sse/services/combo.ts");
const { selectProvider } = await import("../../open-sse/services/autoCombo/engine.ts");
const { DEFAULT_WEIGHTS } = await import("../../open-sse/services/autoCombo/scoring.ts");
const stickiness = await import("../../open-sse/services/combo/sessionStickiness.ts");
const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const TURNS = 20;
const MODELS = ["openai/gpt-4o", "claude/sonnet", "gemini/gemini-2.5-pro"];
/** Every answer takes what the scorer assumes for a model it has not measured yet. */
const ANSWER_MS = bootstrapMs("sonnet", undefined);
const log = { info() {}, warn() {}, error() {}, debug() {} };
const accounts: Record<string, string> = {};

test.before(async () => {
  for (const provider of ["openai", "claude", "gemini"]) {
    const connection = await createProviderConnection({
      provider,
      authType: "apikey",
      name: `continuing-${provider}`,
      apiKey: `test-${provider}-account`,
      isActive: true,
      testStatus: "active",
    });
    accounts[provider] = String(connection.id);
  }
  const pricing: Parameters<typeof updatePricing>[0] = {};
  for (const [provider, model] of MODELS.map((id) => id.split("/"))) {
    assert.equal(bootstrapMs(model, undefined), ANSWER_MS, `${model} starts at the same latency`);
    pricing[provider] = { [model]: { input: 1, output: 1 } };
  }
  await updatePricing(pricing);
});

test.beforeEach(() => {
  mock.timers.enable({ apis: ["Date"], now: Date.now() });
  stickiness.clearAllStickyBindings();
  stickiness.__setStickinessConnectionFetcherForTests(async () => undefined);
  stickiness.__setStickinessQuotaCheckerForTests(() => false);
  resetAllCircuitBreakers();
});

test.afterEach(() => mock.timers.reset());

test.after(() => {
  stickiness.clearAllStickyBindings();
  stickiness.__setStickinessConnectionFetcherForTests(null);
  stickiness.__setStickinessQuotaCheckerForTests(null);
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

type RunOptions = {
  autoConfig?: Record<string, unknown>;
  config?: Record<string, unknown>;
  settings?: Record<string, unknown>;
  apiKeyId?: string | null;
  allowedConnections?: string[];
  /** Account the availability check refuses, as it does for a paused or spent one. */
  refused?: string;
  /** Leave the account out of the combo steps, so that any account of the provider may serve. */
  openSteps?: boolean;
};

/** One turn of a conversation; returns the model that answered. Every request explores by default. */
async function turn(session: string, name: string, options: RunOptions = {}): Promise<string> {
  let served = "";
  const step = (id: string, model: string) => {
    const provider = model.split("/", 1)[0];
    return options.openSteps ? { id, model } : { id, model, connectionId: accounts[provider] };
  };
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: `opening of ${session}` }], stream: false },
    combo: {
      name,
      strategy: "auto",
      models: MODELS.map((model) => step(model, model)),
      autoConfig: { explorationRate: 1, ...options.autoConfig },
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, ...options.config },
    },
    allCombos: null,
    isModelAvailable: async (_model: string, target?: { connectionId?: string | null }) =>
      !options.refused || target?.connectionId !== options.refused,
    apiKeyAllowedConnections: options.allowedConnections ?? null,
    log,
    settings: options.settings ?? {},
    relayOptions: {
      occupancySessionKey: `header:${session}`,
      apiKeyId: options.apiKeyId ?? null,
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      served = modelStr;
      mock.timers.tick(ANSWER_MS);
      return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
    },
  });
  assert.equal(response.status, 200);
  return served;
}

async function conversation(session: string, name: string, options?: RunOptions) {
  const served: string[] = [];
  for (let i = 0; i < TURNS; i += 1) served.push(await turn(session, name, options));
  return new Set(served);
}

for (const routerStrategy of ["rules", "score"]) {
  test(`auto (${routerStrategy}): a step without an account holds the conversation too`, async () => {
    const models = await conversation("open-step", `open-step-${routerStrategy}`, {
      autoConfig: { routerStrategy },
      openSteps: true,
    });
    assert.equal(models.size, 1, "the account that answered identifies the conversation");
  });

  test(`auto (${routerStrategy}): exploration does not move a conversation that has an account`, async () => {
    const models = await conversation("steady", `continuing-${routerStrategy}`, {
      autoConfig: { routerStrategy },
      apiKeyId: "caller-a",
    });
    assert.equal(models.size, 1, "one conversation stays on the model that served it");
  });

  test(`auto (${routerStrategy}): new conversations still explore`, async () => {
    const opened = new Set<string>();
    for (let i = 0; i < 40; i += 1) {
      opened.add(
        await turn(`fresh-${i}`, `fresh-${routerStrategy}`, { autoConfig: { routerStrategy } })
      );
    }
    assert.ok(opened.size > 1, "exploration still spreads conversations that are just starting");
  });
}

test("auto: turning session stickiness off keeps exploration on every turn", async () => {
  const byCombo = await conversation("opt-out-combo", "opt-out-combo", {
    config: { disableSessionStickiness: true },
  });
  assert.ok(byCombo.size > 1);
  const byDefault = await conversation("opt-out-global", "opt-out-global", {
    settings: { disableSessionStickiness: true },
  });
  assert.ok(byDefault.size > 1);
});

test("auto: a conversation whose account cannot serve goes back to the draw", async () => {
  stickiness.__setStickinessConnectionFetcherForTests(async () => ({ testStatus: "banned" }));
  const models = await conversation("unhealthy", "unhealthy");
  assert.ok(models.size > 1);
});

const accountOf = (modelStr: string) => accounts[modelStr.split("/", 1)[0]];
const leaving: Array<[string, (account: string) => RunOptions]> = [
  [
    "is paused",
    (account) => {
      stickiness.__setStickinessConnectionFetcherForTests(async (id) => ({
        testStatus: "active",
        rateLimitedUntil: id === account ? new Date(Date.now() + 60_000).toISOString() : null,
      }));
      return { refused: account };
    },
  ],
  [
    "runs out of quota",
    (account) => {
      stickiness.__setStickinessQuotaCheckerForTests((id) => id === account);
      return { refused: account };
    },
  ],
  [
    "leaves the API key's list",
    (account) => ({
      allowedConnections: Object.values(accounts).filter((id) => id !== account),
    }),
  ],
];

for (const openSteps of [false, true]) {
  for (const [reason, apply] of leaving) {
    const steps = openSteps ? "open steps" : "fixed accounts";
    test(`auto (${steps}): a conversation leaves at once when its account ${reason}, then settles`, async () => {
      const name = `leaving-${steps}-${reason}`;
      const before = await turn("leaving", name, { openSteps });
      assert.equal(await turn("leaving", name, { openSteps }), before, "held while it can serve");
      const options = { ...apply(accountOf(before)), openSteps };
      const after = await conversation("leaving", name, options);
      assert.ok(!after.has(before), "not one more turn on the account that stopped serving");
      assert.equal(after.size, 1, "the conversation settles on the next account");
    });
  }
}

test("a paused, spent or unknown account is not reported as held", async () => {
  const messages = [{ role: "user", content: "opening" }];
  const targets = [
    {
      kind: "model" as const,
      stepId: "one",
      executionKey: "one",
      modelStr: "openai/gpt-4o-mini",
      provider: "openai",
      providerId: null,
      connectionId: accounts.openai,
      weight: 0,
      label: null,
    },
    {
      kind: "model" as const,
      stepId: "two",
      executionKey: "two",
      modelStr: "claude/sonnet",
      provider: "claude",
      providerId: null,
      connectionId: accounts.claude,
      weight: 0,
      label: null,
    },
  ];
  const options = { sessionKey: "header:direct", callerScope: "caller-a" };
  const held = (scope = options) => stickiness.findHeldTarget(targets, messages, "direct", scope);

  assert.equal(await held(), null, "nothing is held before the first answer");
  const { messageHash } = await stickiness.applySessionStickiness(
    targets,
    messages,
    "direct",
    options
  );
  stickiness.recordStickyBinding(messageHash, accounts.openai, "direct");
  assert.equal((await held())?.connectionId, accounts.openai);
  assert.equal(await held({ ...options, callerScope: "caller-b" }), null, "pins never cross keys");

  stickiness.__setStickinessQuotaCheckerForTests(() => true);
  assert.equal(await held(), null);
  stickiness.__setStickinessQuotaCheckerForTests(() => false);
  stickiness.__setStickinessConnectionFetcherForTests(async () => ({
    testStatus: "active",
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  }));
  assert.equal(await held(), null);
});

const candidate = (provider: string, overrides: Record<string, unknown> = {}) => ({
  provider,
  model: `${provider}-model`,
  connectionId: `${provider}-account`,
  quotaRemaining: 100,
  quotaTotal: 100,
  circuitBreakerState: "CLOSED" as const,
  costPer1MTokens: 1,
  p95LatencyMs: 1000,
  latencyStdDev: 100,
  errorRate: 0.01,
  ...overrides,
});
const engineConfig = (name: string) => ({
  id: name,
  name,
  type: "auto" as const,
  candidatePool: [],
  weights: { ...DEFAULT_WEIGHTS },
  explorationRate: 0,
});
const picks = (
  config: Parameters<typeof selectProvider>[0],
  pool: Parameters<typeof selectProvider>[1]
) => new Set(Array.from({ length: 100 }, () => selectProvider(config, pool, "coding").provider));

test("the rotation between close scores leaves a held candidate in place", () => {
  const pool = [
    candidate("alpha"),
    candidate("beta", { p95LatencyMs: 1040 }),
    candidate("gamma", { p95LatencyMs: 1080 }),
  ];
  assert.ok(picks(engineConfig("close-open"), pool).size > 1, "close scores rotate without a hold");
  for (const held of pool) {
    assert.deepEqual(
      [...picks({ ...engineConfig("close-held"), heldCandidate: held }, pool)],
      [held.provider]
    );
  }
});

test("a clear score winner still takes over a held conversation", () => {
  const winner = candidate("winner", { costPer1MTokens: 0.01, p95LatencyMs: 100, errorRate: 0 });
  const loser = candidate("loser", {
    costPer1MTokens: 100,
    p95LatencyMs: 20_000,
    errorRate: 0.9,
    quotaRemaining: 1,
  });
  const config = { ...engineConfig("clear-winner"), explorationRate: 1, heldCandidate: loser };
  assert.deepEqual([...picks(config, [winner, loser])], ["winner"]);
});

test("a third weak candidate does not make a close runner-up lose its conversation", () => {
  const best = candidate("best");
  const close = candidate("close", { p95LatencyMs: 1040 });
  const weak = candidate("weak", {
    costPer1MTokens: 100,
    p95LatencyMs: 20_000,
    errorRate: 0.9,
    quotaRemaining: 1,
  });
  const config = { ...engineConfig("weak-third"), heldCandidate: close };
  assert.deepEqual([...picks(config, [best, close, weak])], ["close"]);
});

test("a held candidate that left the pool does not stop the draw", () => {
  const pool = [candidate("alpha"), candidate("beta"), candidate("gamma")];
  const config = {
    ...engineConfig("held-gone"),
    explorationRate: 1,
    heldCandidate: candidate("departed"),
  };
  assert.ok(picks(config, pool).size > 1);
});
