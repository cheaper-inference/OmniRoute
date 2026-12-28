/**
 * `reset-aware` ranks whole models by remaining quota, and that rank is the operator's
 * fallback ladder: a pay-as-you-go model declared last must stay last while the
 * quota-backed model still has accounts to serve.
 *
 * Session stickiness used to promote the account that last served a conversation to the
 * head of the list, whatever the strategy had ranked first. A conversation that landed on
 * the fallback while every quota-backed account was exhausted therefore stayed on the
 * fallback after those accounts recovered: until the sliding pin expired, every turn went
 * to the paid model with no failed attempt and no reorder in the log.
 *
 * The pipeline reads `stickinessRespectsModelDeck` from the strategy registry, so for this
 * strategy the pin may only reorder accounts inside the model the strategy ranked first.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-aware-sticky-deck-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");
const quotaCache = await import("../../../src/domain/quotaCache.ts");
const { resolveComboTargetPipeline } =
  await import("../../../open-sse/services/combo/targetResolution.ts");
const { registerQuotaFetcher } = await import("../../../open-sse/services/quotaPreflight.ts");
const { clearAllStickyBindings, recordSuccessfulComboStickyBinding, stepKeyOf } =
  await import("../../../open-sse/services/combo/sessionStickiness.ts");
type ResolvedComboTarget = import("../../../open-sse/services/combo/types.ts").ResolvedComboTarget;

const noopLog = { info() {}, warn() {}, error() {}, debug() {} } as never;

const PRIMARY_PROVIDER = "openai";
const FALLBACK_PROVIDER = "anthropic";
const PRIMARY_MODEL = "openai/gpt-4o";
const FALLBACK_MODEL = "anthropic/claude-3";
const PRIMARY_ACCOUNTS = 5;
const FALLBACK_ACCOUNTS = 2;
const COMBO_NAME = "reset-aware-sticky-deck";
/** The fallback scores a floor below every quota account; near-ties do not rotate. */
const COMBO_CONFIG = { resetAwareNoQuotaFloor: 0.05, resetAwareTieBandPercent: 0 };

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
  quotaCache.__clearForTests();
});

/**
 * Distinct usage per quota account and no tie band: the quota rank is stable across
 * calls (tied leaders rotate between requests).
 */
const percentUsedByAccount = new Map<string, number>();

async function createAccount(
  provider: string,
  name: string,
  percentUsed?: number
): Promise<string> {
  const row = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `sk-${name}`,
    name,
    isActive: true,
    testStatus: "active",
  });
  if (percentUsed !== undefined) percentUsedByAccount.set(row.id, percentUsed);
  return row.id;
}

/** Quota accounts report to the fetcher; the fallback is pay-as-you-go, with no telemetry. */
async function createAccounts(): Promise<{ primary: string[]; fallback: string[] }> {
  const primary: string[] = [];
  for (let i = 0; i < PRIMARY_ACCOUNTS; i++) {
    primary.push(
      await createAccount(PRIMARY_PROVIDER, `reset-aware-sticky-primary-${i}`, 0.1 + 0.1 * i)
    );
  }
  const fallback: string[] = [];
  for (let i = 0; i < FALLBACK_ACCOUNTS; i++) {
    fallback.push(await createAccount(FALLBACK_PROVIDER, `reset-aware-sticky-fallback-${i}`));
  }
  return { primary, fallback };
}

/**
 * Only the primary model reports quota; the fallback scores the no-quota floor. Its
 * fetcher resolves to nothing, which keeps the fallback accounts expanded into one target
 * per account (the shape of the quota accounts) instead of one provider-level target.
 */
function registerQuotaFetchers(): void {
  registerQuotaFetcher(PRIMARY_PROVIDER, async (connectionId) => ({
    used: 10,
    total: 100,
    // `percentUsed` is a 0..1 fraction, not a percentage.
    percentUsed: percentUsedByAccount.get(connectionId) ?? 0.5,
    resetAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
  }));
  registerQuotaFetcher(FALLBACK_PROVIDER, async () => null);
}

function isFallback(target: ResolvedComboTarget | undefined): boolean {
  return target?.provider === FALLBACK_PROVIDER;
}

function connectionIds(targets: ResolvedComboTarget[]): (string | null | undefined)[] {
  return targets.map((target) => target.connectionId);
}

function pipelineDeps(): never {
  return {
    body: { messages: [{ role: "user", content: "summarise the release notes" }] },
    combo: {
      id: COMBO_NAME,
      name: COMBO_NAME,
      strategy: "reset-aware",
      models: [
        { kind: "model", id: "primary", model: PRIMARY_MODEL, providerId: PRIMARY_PROVIDER },
        { kind: "model", id: "fallback", model: FALLBACK_MODEL, providerId: FALLBACK_PROVIDER },
      ],
      config: COMBO_CONFIG,
    },
    strategy: "reset-aware",
    config: COMBO_CONFIG,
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
  } as never;
}

async function routed() {
  const result = await resolveComboTargetPipeline(pipelineDeps());
  assert.ok(!("earlyResponse" in result), "the pipeline must order targets, not answer early");
  if ("earlyResponse" in result) assert.fail("the pipeline answered early");
  return result;
}

/**
 * What the attempt loop does once a target served the turn (executeTargetAttempt.ts):
 * the account that answered becomes the conversation's pin.
 */
function recordServedTurn(
  sticky: { messageHash: string | null },
  served: ResolvedComboTarget,
  effectiveConnectionId: string
): void {
  recordSuccessfulComboStickyBinding(
    { sticky, combo: { name: COMBO_NAME } },
    served.connectionId,
    effectiveConnectionId,
    served.modelStr,
    stepKeyOf(served.executionKey, served.connectionId)
  );
}

test("a conversation that rode out a quota exhaustion on the fallback returns to the quota model", async () => {
  registerQuotaFetchers();
  const { primary } = await createAccounts();

  // The quota model is exhausted the way a real 429 records it. Its accounts leave the
  // pool before ordering, so the turn is dispatched to the fallback with no attempt on
  // the quota model.
  for (const connectionId of primary) {
    quotaCache.markAccountExhaustedFrom429(connectionId, PRIMARY_PROVIDER);
  }
  const firstTurn = await routed();
  assert.equal(firstTurn.orderedTargets.length, FALLBACK_ACCOUNTS);
  assert.ok(
    firstTurn.orderedTargets.every(isFallback),
    "only fallback accounts remain in the pool"
  );
  assert.ok(firstTurn.sticky.messageHash, "the conversation has a pin key");
  const servedByFallback = firstTurn.orderedTargets[0];
  recordServedTurn(firstTurn.sticky, servedByFallback, servedByFallback.connectionId!);

  // The quota accounts recover: the strategy ranks them ahead of the fallback again.
  quotaCache.__clearForTests();
  const afterRecovery = await routed();
  assert.equal(
    isFallback(afterRecovery.orderedTargets[0]),
    false,
    "the pin recorded on the fallback must not keep the conversation on the fallback"
  );
  assert.deepEqual(afterRecovery.orderedTargets.map(isFallback), [
    ...Array(PRIMARY_ACCOUNTS).fill(false),
    ...Array(FALLBACK_ACCOUNTS).fill(true),
  ]);
  assert.equal(afterRecovery.sticky.stuck, false);
});

test("the pin still chooses the account inside the model the strategy ranked first", async () => {
  registerQuotaFetchers();
  const { primary } = await createAccounts();

  // A stable quota rank, so the pinned account below is known not to be the strategy's
  // own first pick.
  const baseline = await routed();
  assert.deepEqual(
    [...connectionIds(baseline.orderedTargets.slice(0, PRIMARY_ACCOUNTS))].sort(),
    [...primary].sort(),
    "every quota account is in the pool"
  );
  assert.ok(baseline.sticky.messageHash, "the conversation has a pin key");
  const repeated = await routed();
  assert.deepEqual(connectionIds(repeated.orderedTargets), connectionIds(baseline.orderedTargets));

  const served = baseline.orderedTargets[PRIMARY_ACCOUNTS - 1];
  recordServedTurn(baseline.sticky, served, served.connectionId!);

  const nextTurn = await routed();
  assert.equal(
    nextTurn.orderedTargets[0].connectionId,
    served.connectionId,
    "the account that served the conversation stays ahead inside the ranked model"
  );
  assert.equal(nextTurn.sticky.stuck, true);
  assert.ok(
    nextTurn.orderedTargets.slice(0, PRIMARY_ACCOUNTS).every((target) => !isFallback(target)),
    "account stickiness never lifts the fallback"
  );
});
