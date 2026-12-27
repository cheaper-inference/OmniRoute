/**
 * #23108 — a `quota-weighted` child whose every account is quota-exhausted drops
 * all targets in its orderer and answers a generic 404 `no_executable_targets`.
 * A `priority` parent that protects that child with `fallbackOnlyOnQuotaExhaustion`
 * cannot read the 404 as quota exhaustion, so it stops before its paid fallback.
 *
 * Controls: a child with one eligible account still serves it, and a child emptied
 * by quota plus a non-quota gate (open circuit) must still stop the parent.
 */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-qw-exhausted-child-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { registerQuotaFetcher } = await import("../../open-sse/services/quotaPreflight.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { getCircuitBreaker, resetAllCircuitBreakers } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { resolveProviderId } = await import("../../src/shared/constants/providers.ts");
const { _clearInflightForTest } =
  await import("../../open-sse/services/combo/quotaShareInflight.ts");

const noopLog = { warn: () => {}, info: () => {}, debug: () => {}, error: () => {} };
const PAID_FALLBACK = "anthropic/paid-backup";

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

/** One subscription account: `remaining` is its quota left in percent; `circuitOpen` trips its provider breaker. */
async function createAccount(options: { remaining: number; circuitOpen?: boolean }) {
  const provider = `qw-23108-${randomUUID()}`;
  const quotaProvider = resolveProviderId(provider);
  const percentUsed = 1 - options.remaining / 100;
  registerQuotaFetcher(quotaProvider, async () => ({
    used: percentUsed * 100,
    total: 100,
    percentUsed,
    limitReached: options.remaining <= 0,
  }));
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `synthetic-${randomUUID()}`,
    apiKey: `synthetic-test-key-${randomUUID()}`,
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(connection.id);
  quotaCache.setQuotaCache(connectionId, quotaProvider, {
    "model-x": {
      remainingPercentage: options.remaining,
      resetAt: new Date(Date.now() + 3600_000).toISOString(),
    },
  });
  if (options.circuitOpen) {
    getCircuitBreaker(provider, { failureThreshold: 1, resetTimeout: 60_000 })._onFailure();
  }
  return { model: `${provider}/model-x`, connectionId };
}

async function runParent(accounts: Array<Awaited<ReturnType<typeof createAccount>>>) {
  const child = {
    name: `subscription-pool-${randomUUID()}`,
    strategy: "quota-weighted",
    models: accounts.map((account) => ({
      model: account.model,
      allowedConnectionIds: [account.connectionId],
    })),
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
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: `ok from ${modelStr}` } }] });
    },
  });
  return { response, calls };
}

test("#23108: a fully quota-exhausted quota-weighted child lets the protected parent reach its paid fallback", async () => {
  const accounts = [await createAccount({ remaining: 0 }), await createAccount({ remaining: 0 })];
  const { response, calls } = await runParent(accounts);
  assert.deepEqual(calls, [PAID_FALLBACK], await response.clone().text());
  assert.equal(response.status, 200);
});

test("#23108 control: a child with one eligible account serves it and never touches the paid fallback", async () => {
  const eligible = await createAccount({ remaining: 90 });
  const accounts = [eligible, await createAccount({ remaining: 0 })];
  const { response, calls } = await runParent(accounts);
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [eligible.model]);
});

test("#23108 control: quota exhaustion mixed with an open circuit still stops the protected parent", async () => {
  const accounts = [
    await createAccount({ remaining: 0 }),
    await createAccount({ remaining: 90, circuitOpen: true }),
  ];
  const { response, calls } = await runParent(accounts);
  assert.deepEqual(calls, [], await response.clone().text());
  assert.equal(response.status, 503);
  const payload = (await response.json()) as { error: { code: string } };
  assert.equal(payload.error.code, "all_targets_cooling_down");
});
