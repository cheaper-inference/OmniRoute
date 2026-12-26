import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The auto scorer gives a model that has no measured latency an assumed one, often shorter than
// any real answer. That guess may decide where a new conversation opens, but it must not move a
// conversation in progress: every move costs the upstream prompt cache.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auto-assumed-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat, resetAutoLatencyStatsCache } =
  await import("../../open-sse/services/combo.ts");
const { recordComboRequest, resetAllComboMetrics } =
  await import("../../open-sse/services/comboMetrics.ts");
const stickiness = await import("../../open-sse/services/combo/sessionStickiness.ts");
const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const TURNS = 20;
const MODELS = ["openai/gpt-4o", "claude/sonnet", "gemini/gemini-2.5-pro"];
const log = { info() {}, warn() {}, error() {}, debug() {} };
const accounts: Record<string, string> = {};
const accountOf = (modelStr: string) => accounts[modelStr.split("/", 1)[0]];

test.before(async () => {
  const pricing: Parameters<typeof updatePricing>[0] = {};
  for (const modelStr of MODELS) {
    const [provider, model] = modelStr.split("/");
    const connection = await createProviderConnection({
      provider,
      authType: "apikey",
      name: `assumed-${provider}`,
      apiKey: `test-${provider}-account`,
      isActive: true,
      testStatus: "active",
    });
    accounts[provider] = String(connection.id);
    pricing[provider] = { [model]: { input: 1, output: 1 } };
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

test.afterEach(() => mock.timers.reset());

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
  /** How long each model takes to answer. */
  seconds?: (modelStr: string) => number;
  /** Account the availability check refuses, as it does for a paused or spent one. */
  refused?: string;
};

/** One turn of a conversation; returns the model that answered. */
async function turn(session: string, name: string, options: RunOptions = {}): Promise<string> {
  let served = "";
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: `opening of ${session}` }], stream: false },
    combo: {
      name,
      strategy: "auto",
      models: MODELS.map((model) => ({ id: model, model, connectionId: accountOf(model) })),
      autoConfig: {
        routerStrategy: options.routerStrategy ?? "rules",
        explorationRate: 0,
        modePack: "ship-fast",
      },
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    allCombos: null,
    isModelAvailable: async (_model: string, target?: { connectionId?: string | null }) =>
      !options.refused || target?.connectionId !== options.refused,
    apiKeyAllowedConnections: null,
    log,
    settings: {},
    relayOptions: { occupancySessionKey: `header:${session}`, apiKeyId: null },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      served = modelStr;
      mock.timers.tick((options.seconds?.(modelStr) ?? 20) * 1000);
      return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
    },
  });
  assert.equal(response.status, 200);
  return served;
}

async function conversation(session: string, name: string, options?: RunOptions) {
  const served: string[] = [];
  for (let i = 0; i < TURNS; i += 1) served.push(await turn(session, name, options));
  return served;
}

function measure(name: string, modelStr: string, latencyMs: number): void {
  recordComboRequest(name, modelStr, { success: true, latencyMs, strategy: "auto" });
}

for (const routerStrategy of ["rules", "score"]) {
  // Below the assumed latency nothing moved even before; above it, the model in use looked slow.
  for (const seconds of [1, 3, 5, 20]) {
    test(`auto (${routerStrategy}): a new combo keeps its first conversation on one model at ${seconds} s per answer`, async () => {
      const served = await conversation("first", `first-${routerStrategy}-${seconds}`, {
        routerStrategy,
        seconds: () => seconds,
      });
      assert.deepEqual([...new Set(served)], [served[0]]);
    });
  }

  test(`auto (${routerStrategy}): new conversations still try the models without a measurement`, async () => {
    const name = `untried-${routerStrategy}`;
    const opened: string[] = [];
    for (const session of ["one", "two", "three"]) {
      opened.push(await turn(session, name, { routerStrategy }));
    }
    assert.deepEqual([...opened].sort(), [...MODELS].sort());
    assert.equal(await turn("one", name, { routerStrategy }), opened[0], "the first one stayed");
  });

  test(`auto (${routerStrategy}): a conversation leaves a model that became slow once the others are measured`, async () => {
    const name = `slow-${routerStrategy}`;
    for (const modelStr of MODELS) measure(name, modelStr, 3000);
    const first = await turn("slow", name, { routerStrategy, seconds: () => 3 });
    const served = await conversation("slow", name, {
      routerStrategy,
      seconds: (modelStr) => (modelStr === first ? 30 : 3),
    });
    assert.equal(served[0], first, "one good answer is not a reason to leave");
    const left = served.findIndex((modelStr) => modelStr !== first);
    assert.ok(left > 0 && left <= 3, `left on turn ${left + 1}`);
    assert.equal(new Set(served.slice(left)).size, 1, "and it settles on the next model");
  });

  test(`auto (${routerStrategy}): losing every measurement midway keeps the conversation in place`, async () => {
    const name = `lost-${routerStrategy}`;
    const first = await turn("lost", name, { routerStrategy });
    resetAllComboMetrics();
    const served = await conversation("lost", name, { routerStrategy });
    assert.deepEqual([...new Set(served)], [first]);
  });

  test(`auto (${routerStrategy}): a model in use without a measurement is not outrun by measured ones`, async () => {
    const name = `reset-${routerStrategy}`;
    const first = await turn("reset", name, { routerStrategy });
    resetAllComboMetrics();
    for (const modelStr of MODELS) if (modelStr !== first) measure(name, modelStr, 500);
    assert.equal(
      await turn("reset", name, { routerStrategy }),
      first,
      "its assumed latency does not count against it either"
    );
  });
}

const leaving: Array<[string, (account: string) => void]> = [
  [
    "is paused",
    (account) =>
      stickiness.__setStickinessConnectionFetcherForTests(async (id) => ({
        testStatus: "active",
        rateLimitedUntil: id === account ? new Date(Date.now() + 3_600_000).toISOString() : null,
      })),
  ],
  [
    "runs out of quota",
    (account) => stickiness.__setStickinessQuotaCheckerForTests((id) => id === account),
  ],
];

for (const [reason, apply] of leaving) {
  test(`auto: in a new combo, a conversation leaves at once when its account ${reason}`, async () => {
    const name = `leaving-${reason}`;
    const first = await turn("leaving", name);
    assert.equal(await turn("leaving", name), first, "held while it can serve");
    apply(accountOf(first));
    const served = await conversation("leaving", name, { refused: accountOf(first) });
    assert.ok(!served.includes(first), "not one more turn on the account that stopped serving");
    assert.equal(new Set(served).size, 1, "the conversation settles on the next account");
  });
}
