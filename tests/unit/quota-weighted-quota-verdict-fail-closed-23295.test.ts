/**
 * #23295 — #23152 lets a `priority` parent reach its paid fallback when its
 * `fallbackOnlyOnQuotaExhaustion` `quota-weighted` child empties and every exclusion
 * the child RECORDED is a quota cutoff. Some accounts leave the child's pool without
 * any record (a terminal status, a failed connection lookup, an open circuit over an
 * ineligible account), so "no non-quota exclusion recorded" was read as "every account
 * was spent" and the paid fallback ran.
 *
 * The verdict must fail closed: quota exhaustion only when every account that entered
 * the pool is accounted for, and accounted for by quota. The blocking tests pair one
 * spent account with one that leaves for another reason; the parent must stop, as it
 * did before #23152. The controls keep the fallback where every exit is quota (spent
 * behind an open circuit, credits_exhausted, quota-parked) or where an account never
 * belonged to the pool (banned or disabled, pinned or not). A stored 0% from a window
 * that already reset must not hide a renewed account.
 */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-qw-verdict-23295-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { registerQuotaFetcher } = await import("../../open-sse/services/quotaPreflight.ts");
const { getCachedProviderPoolConnections } =
  await import("../../open-sse/services/providerConnectionPool.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { resolveProviderId } = await import("../../src/shared/constants/providers.ts");
const { _clearInflightForTest } =
  await import("../../open-sse/services/combo/quotaShareInflight.ts");
const { registerSyncedAvailableModelsReader } =
  await import("../../open-sse/services/combo/quotaStrategies.ts");

const noopLog = { warn: () => {}, info: () => {}, debug: () => {}, error: () => {} };
const PAID_FALLBACK = "anthropic/paid-backup";
const IN_ONE_HOUR = () => new Date(Date.now() + 3600_000).toISOString();

test.afterEach(() => {
  resetAllCircuitBreakers();
  quotaCache.__clearForTests();
  _clearInflightForTest();
});

test.after(async () => {
  await new Promise<void>((resolve) => setImmediate(resolve));
  coreDb.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

type AccountOptions = {
  /** Quota left in percent, as both the fetcher and the stored snapshot report it. */
  remaining: number;
  testStatus?: string;
  isActive?: boolean;
  rateLimitedUntil?: string;
  circuitOpen?: boolean;
  /** Fixed provider (shared pool); defaults to a fresh synthetic one per account. */
  provider?: string;
  storedProvider?: string;
  projectId?: string;
  /** false: the provider has no quota fetcher. */
  fetcher?: boolean;
};

async function createAccount(options: AccountOptions) {
  const provider = options.provider ?? `qw-23295-${randomUUID()}`;
  const quotaProvider = resolveProviderId(provider);
  const percentUsed = 1 - options.remaining / 100;
  if (options.fetcher !== false) {
    registerQuotaFetcher(quotaProvider, async () => ({
      used: percentUsed * 100,
      total: 100,
      percentUsed,
      limitReached: options.remaining <= 0,
    }));
  }
  const connection = await providersDb.createProviderConnection({
    provider: options.storedProvider ?? provider,
    authType: "apikey",
    name: `synthetic-${randomUUID()}`,
    apiKey: `synthetic-test-key-${randomUUID()}`,
    isActive: options.isActive ?? true,
    testStatus: options.testStatus ?? "active",
    rateLimitedUntil: options.rateLimitedUntil ?? null,
    ...(options.projectId ? { projectId: options.projectId } : {}),
  });
  const connectionId = String(connection.id);
  quotaCache.setQuotaCache(connectionId, quotaProvider, {
    "model-x": { remainingPercentage: options.remaining, resetAt: IN_ONE_HOUR() },
  });
  if (options.circuitOpen) {
    getCircuitBreaker(provider, { failureThreshold: 1, resetTimeout: 60_000 })._onFailure();
  }
  return { provider, model: `${provider}/model-x`, connectionId };
}

type Account = Awaited<ReturnType<typeof createAccount>>;

async function runParent(
  accounts: Account[],
  options: {
    unpinned?: Account[];
    /** One step that allowlists all of these accounts. */
    shared?: Account[];
    apiKeyAllowedConnections?: string[];
  } = {}
) {
  const sharedStep = options.shared?.length
    ? [
        {
          model: options.shared[0].model,
          allowedConnectionIds: options.shared.map((account) => account.connectionId),
        },
      ]
    : [];
  const child = {
    name: `subscription-pool-${randomUUID()}`,
    strategy: "quota-weighted",
    models: [
      ...accounts.map((account) => ({
        model: account.model,
        allowedConnectionIds: [account.connectionId],
      })),
      ...(options.unpinned ?? []).map((account) => ({ model: account.model })),
      ...sharedStep,
    ],
    config: {
      maxRetries: 0,
      maxSetRetries: 0,
      disableSessionStickiness: true,
      connectionAwareExpansion: true,
    },
  };
  const parent = {
    name: `quota-only-parent-${randomUUID()}`,
    strategy: "priority",
    models: [
      { kind: "combo-ref" as const, comboName: child.name, fallbackOnlyOnQuotaExhaustion: true },
      { kind: "model" as const, model: PAID_FALLBACK, providerId: "anthropic" },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const calls: string[] = [];
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: "hello" }] },
    combo: parent,
    allCombos: [parent, child],
    settings: null,
    log: noopLog,
    apiKeyAllowedConnections: options.apiKeyAllowedConnections ?? null,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: `ok from ${modelStr}` } }] });
    },
  });
  return { response, calls };
}

async function assertParentStops(accounts: Account[]) {
  const { response, calls } = await runParent(accounts);
  assert.deepEqual(calls, [], await response.clone().text());
  assert.notEqual(response.status, 200);
}

test("#23295: an expired account parked by a cooldown is not quota exhaustion", async () => {
  await assertParentStops([
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 90, testStatus: "expired", rateLimitedUntil: IN_ONE_HOUR() }),
  ]);
});

test("#23295: an expired account with a stale 0% reading is still not quota exhaustion", async () => {
  await assertParentStops([
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 0, testStatus: "expired", rateLimitedUntil: IN_ONE_HOUR() }),
  ]);
});

test("#23295: an open circuit over an ineligible account is not quota exhaustion", async () => {
  await assertParentStops([
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 90, testStatus: "expired", circuitOpen: true }),
  ]);
});

async function assertParentFallsBack(
  accounts: Account[],
  options: Parameters<typeof runParent>[1] = {}
) {
  const { response, calls } = await runParent(accounts, options);
  assert.deepEqual(calls, [PAID_FALLBACK], await response.clone().text());
  assert.equal(response.status, 200);
}

test("#23295 control: banned and disabled accounts are outside the pool, pinned or not", async () => {
  // The pool loader already leaves them out of an unpinned step; pinning them must
  // not turn a spent pool into an unexplained one.
  await assertParentFallsBack([
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 90, testStatus: "banned" }),
    await createAccount({ remaining: 90, isActive: false }),
  ]);
});

test("#23295 control: a spent account behind an open circuit still counts as quota", async () => {
  await assertParentFallsBack([
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 0, circuitOpen: true }),
  ]);
});

test("#23295 control: a credits_exhausted account parked by a cooldown counts as quota", async () => {
  // The stored 40% predates the balance running out; the status is the newer signal.
  await assertParentFallsBack([
    await createAccount({ remaining: 0 }),
    await createAccount({
      remaining: 40,
      testStatus: "credits_exhausted",
      rateLimitedUntil: IN_ONE_HOUR(),
    }),
  ]);
});

test("#23295: an account a routing preference left out of the pool is not quota exhaustion", async () => {
  // Antigravity keeps only accounts with a stored project when one exists, so B leaves
  // the read pool for a non-quota reason while A is out of credits.
  const antigravity = { provider: "antigravity", storedProvider: "agy" };
  await assertParentStops([
    await createAccount({
      ...antigravity,
      remaining: 0,
      projectId: "fixture-project",
      testStatus: "credits_exhausted",
      rateLimitedUntil: IN_ONE_HOUR(),
    }),
    await createAccount({ ...antigravity, remaining: 90 }),
  ]);
});

test("#23295 control: an omitted account that does not serve the model stays out of scope", async () => {
  // Same omission, but B's synced models exclude model-x: it never entered the pool.
  // The API-key scope keeps the accounts of the previous test out of this pool.
  const antigravity = { provider: "antigravity", storedProvider: "agy" };
  const spent = await createAccount({
    ...antigravity,
    remaining: 0,
    projectId: "fixture-project",
    testStatus: "credits_exhausted",
    rateLimitedUntil: IN_ONE_HOUR(),
  });
  const omitted = await createAccount({ ...antigravity, remaining: 90 });
  const scope = { apiKeyAllowedConnections: [spent.connectionId, omitted.connectionId] };
  registerSyncedAvailableModelsReader(async () => ({
    [spent.connectionId]: ["model-x"],
    [omitted.connectionId]: ["other-model"],
  }));
  try {
    await assertParentFallsBack([], { ...scope, unpinned: [spent] });
    await assertParentFallsBack([], { ...scope, shared: [spent, omitted] });
  } finally {
    registerSyncedAvailableModelsReader(null);
  }
});

test("#23295 control: an OPEN target whose accounts the API key cannot use stays out of scope", async () => {
  const spent = await createAccount({ remaining: 0 });
  const denied = await createAccount({ remaining: 90, fetcher: false, circuitOpen: true });
  await assertParentFallsBack([spent], {
    unpinned: [denied],
    apiKeyAllowedConnections: [spent.connectionId],
  });
});

test("#23295: a failed connection lookup is not quota exhaustion", async () => {
  const spent = await createAccount({ remaining: 0 });
  const unreadable = await createAccount({ remaining: 90 });
  // Warm the spent account's pool cache, then make the other provider's lookup throw.
  await getCachedProviderPoolConnections({ provider: spent.provider, isActive: true });
  const db = coreDb.getDbInstance();
  db.exec("ALTER TABLE provider_connections RENAME TO provider_connections_23295");
  try {
    await assertParentStops([spent, unreadable]);
  } finally {
    db.exec("ALTER TABLE provider_connections_23295 RENAME TO provider_connections");
  }
});

test("#23295: a stored 0% whose window already reset does not hide a renewed account", async () => {
  const renewed = await createAccount({ remaining: 90 });
  // The stored reading is from before the reset; the fetcher reports the renewed 90%.
  quotaCache.setQuotaCache(renewed.connectionId, resolveProviderId(renewed.provider), {
    "model-x": { remainingPercentage: 0, resetAt: new Date(Date.now() - 60_000).toISOString() },
  });
  const { response, calls } = await runParent([renewed]);
  assert.deepEqual(calls, [renewed.model], await response.clone().text());
  assert.equal(response.status, 200);
});

test("#23295 inverse: accounts spent and parked by a quota cooldown let the parent fall back", async () => {
  await assertParentFallsBack([
    await createAccount({ remaining: 0, rateLimitedUntil: IN_ONE_HOUR() }),
    await createAccount({ remaining: 0, rateLimitedUntil: IN_ONE_HOUR() }),
  ]);
});
