/**
 * What the daily request cap (`rateLimitOverrides.rpd`) leaves on the connection: the pause
 * it writes, when that pause is lifted, what counts against the cap, and what a restart keeps.
 */

import assert from "node:assert/strict";
import test from "node:test";

const providersDb = await import("../../src/lib/db/providers.ts");
const { readConnectionCooldownUntil } = await import("../../src/lib/db/providers/rateLimit.ts");
const { rpdCounterStore } = await import("../../src/lib/db/rpdCounters.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const core = await import("../../src/lib/db/core.ts");
const manager = await import("../../open-sse/services/rateLimitManager.ts");
const { saveRpdCounters } = await import("../../open-sse/services/rateLimitManager/rpdGate.ts");
const {
  getTrustedLocalRateLimitError,
  LEGACY_RATE_LIMIT_QUEUE_TIMEOUT_CODE,
  RATE_LIMIT_RPD_EXCEEDED_CODE,
} = await import("../../open-sse/services/rateLimitManager/errors.ts");

const HOUR_MS = 60 * 60 * 1000;

test.afterEach(async () => {
  await manager.__resetRateLimitManagerForTests();
});

test.after(async () => {
  await manager.__resetRateLimitManagerForTests();
  core.resetDbInstance();
});

async function seedCapped(rpd: number): Promise<string> {
  const rateLimitOverrides = { rpd };
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `daily cap ${crypto.randomUUID()}`,
    apiKey: `sk-rpd-${crypto.randomUUID()}`,
    isActive: true,
    rateLimitOverrides,
  });
  const id = String(connection.id);
  manager.refreshConnectionRateLimits(id, rateLimitOverrides);
  return id;
}

const send = (id: string) => manager.withRateLimit("openai", id, null, async () => "ok");

function localRefusal(code: string) {
  return (err: unknown) => {
    assert.equal(getTrustedLocalRateLimitError(err)?.code, code);
    return true;
  };
}
const dailyCapRefusal = localRefusal(RATE_LIMIT_RPD_EXCEEDED_CODE);

async function restart(): Promise<void> {
  saveRpdCounters();
  await manager.__resetRateLimitManagerForTests();
  invalidateDbCache("connections");
  await manager.initializeRateLimits();
}

test("a used-up cap pauses the connection, and a higher cap lifts that pause", async () => {
  const id = await seedCapped(1);
  assert.equal(await send(id), "ok");
  assert.equal(readConnectionCooldownUntil(id), null);

  await assert.rejects(() => send(id), dailyCapRefusal);
  const until = readConnectionCooldownUntil(id);
  assert.ok(until !== null && until > Date.now() + 23 * HOUR_MS);

  manager.refreshConnectionRateLimits(id, { rpd: 2 });
  assert.equal(readConnectionCooldownUntil(id), null);
  assert.equal(await send(id), "ok");
  await assert.rejects(() => send(id), dailyCapRefusal);
});

test("a longer cooldown from the provider is neither shortened nor lifted", async () => {
  const id = await seedCapped(1);
  await send(id);
  const upstreamUntil = Date.now() + 72 * HOUR_MS;
  providersDb.setConnectionRateLimitUntil(id, upstreamUntil);

  await assert.rejects(() => send(id), dailyCapRefusal);
  assert.equal(readConnectionCooldownUntil(id), upstreamUntil);

  manager.refreshConnectionRateLimits(id, null);
  assert.equal(readConnectionCooldownUntil(id), upstreamUntil);
});

test("a restart keeps the count and still knows which pause is its own", async () => {
  const id = await seedCapped(2);
  await send(id);

  await restart();
  assert.equal(await send(id), "ok");
  await assert.rejects(() => send(id), dailyCapRefusal);
  assert.notEqual(readConnectionCooldownUntil(id), null);

  await restart();
  manager.refreshConnectionRateLimits(id, null);
  assert.equal(readConnectionCooldownUntil(id), null);
  saveRpdCounters();
  assert.equal(rpdCounterStore.load()[id], undefined, "without a cap nothing stays stored");
});

test("stored counts older than a day are removed on startup", async () => {
  rpdCounterStore.save("rpd-stale-connection", { minutes: [[Date.now() - 25 * HOUR_MS, 3]] });
  await restart();
  assert.equal(rpdCounterStore.load()["rpd-stale-connection"], undefined);
});

test("a request the local queue refuses does not use the day's allowance", async () => {
  const id = await seedCapped(1);
  manager.enableRateLimitProtection(id);

  let calls = 0;
  const run = (remainingBudgetMs?: number) =>
    manager.withRateLimit(
      "openai",
      id,
      null,
      async () => {
        calls += 1;
        return "ok";
      },
      null,
      remainingBudgetMs
    );

  await assert.rejects(() => run(0), localRefusal(LEGACY_RATE_LIMIT_QUEUE_TIMEOUT_CODE));
  assert.equal(calls, 0);
  assert.equal(await run(), "ok");
  await assert.rejects(() => run(), dailyCapRefusal);
  assert.equal(calls, 1);
});

test("a request the provider fails still counts", async () => {
  const id = await seedCapped(1);
  await assert.rejects(
    () =>
      manager.withRateLimit("openai", id, null, async () => {
        throw new Error("upstream failed");
      }),
    /upstream failed/
  );
  await assert.rejects(() => send(id), dailyCapRefusal);
});
