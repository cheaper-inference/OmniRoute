/**
 * Quota-scored combos (`reset-aware` and siblings) rank whole models by remaining
 * quota. That rank is the operator's fallback ladder: a single-account pay-as-you-go
 * model declared last must stay last while the quota-backed model has accounts left.
 *
 * Prompt-cache affinity used to reorder the fully expanded, model-blind target list
 * with one global rendezvous hash. A request whose prefix hashed to the fallback
 * account was therefore dispatched to the fallback first — deterministically, for
 * every request sharing that prefix, regardless of how much quota the other model
 * had. The pipeline now reads the affinity scope from the strategy registry, so
 * these strategies keep affinity inside each model.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-aware-affinity-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");
const { resolveComboTargetPipeline } =
  await import("../../../open-sse/services/combo/targetResolution.ts");
const { applyPromptCacheAffinity } =
  await import("../../../open-sse/services/combo/promptCacheAffinity.ts");
const { getStrategyTraits } = await import("../../../open-sse/services/combo/strategyRegistry.ts");
const { registerQuotaFetcher } = await import("../../../open-sse/services/quotaPreflight.ts");
type ResolvedComboTarget = import("../../../open-sse/services/combo/types.ts").ResolvedComboTarget;

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const noopLog = { info() {}, warn() {}, error() {}, debug() {} } as never;

const PRIMARY_PROVIDER = "openai";
const FALLBACK_PROVIDER = "anthropic";
const PRIMARY_MODEL = "openai/gpt-4o";
const FALLBACK_MODEL = "anthropic/claude-3";
const PRIMARY_ACCOUNTS = 5;

/**
 * Rendezvous hashing is deterministic: search for a prefix whose global affinity
 * order puts the fallback account first. Without that, the regression could pass
 * simply because the hash happened to favour the quota-backed model.
 */
function findPrefixRoutingToFallbackFirst(targets: ResolvedComboTarget[]): string {
  for (let i = 0; i < 2000; i++) {
    const promptCacheKey = `reset-aware-affinity-probe-${i}`;
    const ranked = applyPromptCacheAffinity(
      targets,
      { prompt_cache_key: promptCacheKey },
      true,
      "global"
    );
    if (ranked.targets[0]?.provider === FALLBACK_PROVIDER) return promptCacheKey;
  }
  throw new Error("no prefix found whose global affinity order starts with the fallback");
}

function isFallback(target: ResolvedComboTarget | undefined): boolean {
  return target?.provider === FALLBACK_PROVIDER;
}

async function createAccounts(): Promise<void> {
  for (let i = 0; i < PRIMARY_ACCOUNTS; i++) {
    await providersDb.createProviderConnection({
      provider: PRIMARY_PROVIDER,
      authType: "apikey",
      apiKey: `sk-reset-aware-primary-${i}`,
      name: `reset-aware-primary-${i}`,
      isActive: true,
      testStatus: "active",
    });
  }
  await providersDb.createProviderConnection({
    provider: FALLBACK_PROVIDER,
    authType: "apikey",
    apiKey: "sk-reset-aware-fallback",
    name: "reset-aware-fallback",
    isActive: true,
    testStatus: "active",
  });
}

function pipelineDeps(promptCacheKey: string, promptCacheAffinityEnabled: boolean): never {
  return {
    body: {
      prompt_cache_key: promptCacheKey,
      messages: [{ role: "user", content: "summarise the release notes" }],
    },
    combo: {
      id: "reset-aware-affinity",
      name: "reset-aware-affinity",
      strategy: "reset-aware",
      models: [
        { kind: "model", id: "primary", model: PRIMARY_MODEL, providerId: PRIMARY_PROVIDER },
        { kind: "model", id: "fallback", model: FALLBACK_MODEL, providerId: FALLBACK_PROVIDER },
      ],
      config: { disableSessionStickiness: true, resetAwareNoQuotaFloor: 0.05 },
    },
    strategy: "reset-aware",
    config: { disableSessionStickiness: true, resetAwareNoQuotaFloor: 0.05 },
    settings: { promptCacheAffinityEnabled },
    allCombos: null,
    relayOptions: null,
    signal: null,
    apiKeyAllowedConnections: null,
    log: noopLog,
    resilienceSettings: { providerCooldown: { enabled: false } },
    isModelAvailable: undefined,
    handleSingleModelWithTimeout: async () => new Response("{}"),
    buildAutoCandidates: async () => [],
  } as never;
}

test("reset-aware keeps a quota-backed model ahead of its fallback under prompt-cache affinity", async () => {
  // Only the primary model reports quota. The fallback has no fetcher and scores
  // the no-quota floor, mirroring a pay-as-you-go seat declared after quota accounts.
  registerQuotaFetcher(PRIMARY_PROVIDER, async () => ({
    used: 10,
    total: 100,
    // `percentUsed` is a 0..1 fraction, not a percentage.
    percentUsed: 0.1,
    resetAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
  }));
  await createAccounts();

  // Quota ordering with affinity switched off: every primary account, fallback last.
  const quotaOrdered = await resolveComboTargetPipeline(pipelineDeps("quota-order", false));
  assert.ok(!("earlyResponse" in quotaOrdered));
  if ("earlyResponse" in quotaOrdered) return;
  assert.equal(quotaOrdered.orderedTargets.length, PRIMARY_ACCOUNTS + 1);
  assert.equal(
    quotaOrdered.orderedTargets.filter((target) => !isFallback(target)).length,
    PRIMARY_ACCOUNTS,
    "every primary account stays in the pool"
  );
  assert.ok(isFallback(quotaOrdered.orderedTargets.at(-1)), "fallback ranks last on quota");

  const promptCacheKey = findPrefixRoutingToFallbackFirst(quotaOrdered.orderedTargets);

  const routed = await resolveComboTargetPipeline(pipelineDeps(promptCacheKey, true));
  assert.ok(!("earlyResponse" in routed));
  if ("earlyResponse" in routed) return;
  assert.equal(
    isFallback(routed.orderedTargets[0]),
    false,
    "a prefix that hashes to the fallback must not dispatch to the fallback first"
  );
  assert.ok(
    routed.orderedTargets.slice(0, PRIMARY_ACCOUNTS).every((target) => !isFallback(target)),
    "affinity may only reorder the primary model's accounts"
  );
  assert.ok(isFallback(routed.orderedTargets.at(-1)), "fallback keeps its declared last rank");

  // Affinity is still at work inside the primary model: the accounts follow the
  // prefix hash, not the quota ordering.
  const expectedPrimaryOrder = applyPromptCacheAffinity(
    quotaOrdered.orderedTargets,
    { prompt_cache_key: promptCacheKey },
    true,
    "model"
  ).targets.slice(0, PRIMARY_ACCOUNTS);
  assert.deepEqual(
    routed.orderedTargets.slice(0, PRIMARY_ACCOUNTS).map((target) => target.connectionId),
    expectedPrimaryOrder.map((target) => target.connectionId)
  );
});

test("every quota-scored strategy confines prompt-cache affinity to a single model", () => {
  const strategies = ["reset-aware", "reset-window", "expiry-first", "headroom", "quota-weighted"];
  const targets: ResolvedComboTarget[] = [
    ...Array.from({ length: PRIMARY_ACCOUNTS }, (_, i) => ({
      kind: "model" as const,
      stepId: "primary",
      executionKey: `primary@account-${i}`,
      modelStr: PRIMARY_MODEL,
      provider: PRIMARY_PROVIDER,
      providerId: PRIMARY_PROVIDER,
      connectionId: `account-${i}`,
      weight: 1,
      label: null,
    })),
    {
      kind: "model" as const,
      stepId: "fallback",
      executionKey: "fallback@account-fallback",
      modelStr: FALLBACK_MODEL,
      provider: FALLBACK_PROVIDER,
      providerId: FALLBACK_PROVIDER,
      connectionId: "account-fallback",
      weight: 1,
      label: null,
    },
  ];
  const promptCacheKey = findPrefixRoutingToFallbackFirst(targets);

  for (const strategy of strategies) {
    const scope = getStrategyTraits(strategy).promptCacheAffinityScope;
    const ranked = applyPromptCacheAffinity(
      targets,
      { prompt_cache_key: promptCacheKey },
      true,
      scope
    );
    assert.equal(
      isFallback(ranked.targets[0]),
      false,
      `${strategy} must not lead with the fallback`
    );
    assert.ok(isFallback(ranked.targets.at(-1)), `${strategy} must keep the fallback last`);
  }
});
