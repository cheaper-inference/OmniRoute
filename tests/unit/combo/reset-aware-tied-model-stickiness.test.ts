/**
 * `reset-aware` rotates the targets that score within `resetAwareTieBandPercent` (5% by default)
 * of the leader on every request, so new conversations spread across them. A conversation already
 * in progress must not follow that rotation: each change of model loses its prompt cache. It stays
 * on the model that served it while that model is tied with the leader, and moves once the model
 * ranks below the tie band.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-aware-tied-model-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");
const { resolveComboTargetPipeline } =
  await import("../../../open-sse/services/combo/targetResolution.ts");
const { registerQuotaFetcher } = await import("../../../open-sse/services/quotaPreflight.ts");
const { clearAllStickyBindings, recordSuccessfulComboStickyBinding, stepKeyOf } =
  await import("../../../open-sse/services/combo/sessionStickiness.ts");

const FIRST = { provider: "openai", model: "openai/gpt-4o" };
const SECOND = { provider: "anthropic", model: "anthropic/claude-3" };
const SAME_ACCOUNT = { provider: "openai", model: "openai/gpt-4o-mini" };
const TURNS = 8;

const noopLog = { info() {}, warn() {}, error() {}, debug() {} } as never;

/** Quota used per provider, as a 0..1 fraction. A provider that is not listed reports no quota. */
const usedByProvider = new Map<string, number>();
/** Far enough that the most used quota ranks last: the score favours a quota about to reset. */
const RESET_IN_MS = 6 * 24 * 60 * 60 * 1000;

for (const provider of [FIRST.provider, SECOND.provider]) {
  await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `sk-tied-${provider}`,
    name: `tied-${provider}`,
    isActive: true,
    testStatus: "active",
  });
  registerQuotaFetcher(provider, async () => {
    const percentUsed = usedByProvider.get(provider);
    if (percentUsed === undefined) return null;
    return {
      used: percentUsed * 100,
      total: 100,
      percentUsed,
      resetAt: new Date(Date.now() + RESET_IN_MS).toISOString(),
    };
  });
}

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.afterEach(() => {
  clearAllStickyBindings();
  usedByProvider.clear();
});

type Step = { provider: string; model: string };
type Combo = { name: string; steps: Step[]; config?: Record<string, unknown> };

/** One turn: order the targets, serve the first one and pin it, as the attempt loop does. */
async function serveTurn({ name, steps, config = {} }: Combo, opening = "summarise the notes") {
  const result = await resolveComboTargetPipeline({
    body: { messages: [{ role: "user", content: opening }] },
    combo: {
      id: name,
      name,
      strategy: "reset-aware",
      models: steps.map((step, index) => ({
        kind: "model",
        id: `step-${index}`,
        model: step.model,
        providerId: step.provider,
      })),
      config,
    },
    strategy: "reset-aware",
    config,
    settings: {},
    allCombos: null,
    relayOptions: null,
    signal: null,
    apiKeyAllowedConnections: null,
    log: noopLog,
    resilienceSettings: { providerCooldown: { enabled: false } },
    isModelAvailable: undefined,
    handleSingleModelWithTimeout: async () => new Response("{}"),
    buildAutoCandidates: async () => [],
  } as never);
  if ("earlyResponse" in result) assert.fail("the pipeline answered early");
  assert.equal(result.orderedTargets.length, steps.length, "every model stays in the pool");
  const served = result.orderedTargets[0];
  recordSuccessfulComboStickyBinding(
    { sticky: result.sticky, combo: { name } },
    served.connectionId,
    served.connectionId!,
    served.modelStr,
    stepKeyOf(served.executionKey, served.connectionId)
  );
  return served.modelStr;
}

async function serveTurns(combo: Combo, turns = TURNS): Promise<string[]> {
  const served: string[] = [];
  for (let turn = 0; turn < turns; turn++) served.push(await serveTurn(combo));
  return served;
}

test("a conversation stays on its model while two models with close quotas are tied", async () => {
  usedByProvider.set(FIRST.provider, 0.3).set(SECOND.provider, 0.33);
  const served = await serveTurns({ name: "tied-quotas", steps: [FIRST, SECOND] });
  assert.deepEqual(served, Array(TURNS).fill(served[0]));
});

test("a conversation stays on its model when no provider reports a quota", async () => {
  const served = await serveTurns({ name: "tied-no-quota", steps: [FIRST, SECOND] });
  assert.deepEqual(served, Array(TURNS).fill(served[0]));
});

test("a conversation stays on its model when one account serves both models", async () => {
  usedByProvider.set(FIRST.provider, 0.3);
  const served = await serveTurns({ name: "tied-one-account", steps: [FIRST, SAME_ACCOUNT] });
  assert.deepEqual(served, Array(TURNS).fill(served[0]));
});

test("a conversation leaves its model once the model ranks below the tie band", async () => {
  usedByProvider.set(FIRST.provider, 0.3).set(SECOND.provider, 0.33);
  const combo = { name: "below-the-band", steps: [FIRST, SECOND] };
  const [before] = await serveTurns(combo, 2);
  const [lagging, leading] = before === FIRST.model ? [FIRST, SECOND] : [SECOND, FIRST];

  usedByProvider.set(lagging.provider, 0.8).set(leading.provider, 0.1);
  assert.deepEqual(await serveTurns(combo, 3), Array(3).fill(leading.model));
});

test("new conversations still rotate across the tied models", async () => {
  usedByProvider.set(FIRST.provider, 0.3).set(SECOND.provider, 0.33);
  const combo = { name: "tied-new-conversations", steps: [FIRST, SECOND] };
  const openings: string[] = [];
  for (let index = 0; index < 4; index++) {
    openings.push(await serveTurn(combo, `conversation ${index}`));
  }
  assert.equal(new Set(openings.slice(0, 2)).size, 2);
  assert.deepEqual(openings.slice(2), openings.slice(0, 2));
});

test("tied models keep rotating when session stickiness is turned off", async () => {
  usedByProvider.set(FIRST.provider, 0.3).set(SECOND.provider, 0.33);
  const served = await serveTurns({
    name: "tied-stickiness-off",
    steps: [FIRST, SECOND],
    config: { disableSessionStickiness: true },
  });
  assert.equal(new Set(served).size, 2);
});
