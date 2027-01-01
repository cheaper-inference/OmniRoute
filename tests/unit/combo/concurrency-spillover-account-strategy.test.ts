/**
 * #22421 / #23360: an ordered combo reserves an account slot before it dispatches a step that
 * names no account. The reservation scans the pool in priority order, so it must follow the
 * provider's account strategy instead of deciding the account by itself.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-spillover-strategy-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_API_KEY_SECRET = process.env.API_KEY_SECRET;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "spillover-strategy-test-secret";

const core = await import("../../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../../src/lib/db/providers.ts");
const { createApiKey } = await import("../../../src/lib/db/apiKeys.ts");
const leaseDb = await import("../../../src/lib/db/exclusiveConnectionLeases.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { getSessionAccountAffinity } = await import("../../../src/lib/db/sessionAccountAffinity.ts");
const { invalidateDbCache } = await import("../../../src/lib/db/readCache.ts");
const { __clearForTests: clearQuotaCacheForTests, setQuotaCache } =
  await import("../../../src/domain/quotaCache.ts");
const auth = await import("../../../src/sse/services/auth.ts");
const { canReusePreselectedChatCredentials } =
  await import("../../../src/sse/handlers/chatCredentialSelection.ts");
const { createComboCredentialPreflight } =
  await import("../../../src/sse/handlers/chat/comboCredentialPreflight.ts");
const semaphore = await import("../../../open-sse/services/accountSemaphore.ts");
const { acquireAccountQueueGates, dispatchWithAccountQueueTurn, getActiveAccountQueueTurn } =
  await import("../../../open-sse/services/combo/accountQueueTurn.ts");
const { resolveAndAcquireConcurrencyTurn } =
  await import("../../../open-sse/services/combo/concurrencySpillover.ts");
const { handleComboChat } = await import("../../../open-sse/services/combo.ts");

type SelectionOptions = NonNullable<Parameters<typeof auth.getProviderCredentials>[4]>;

const HOUR = 60 * 60 * 1000;
const silentLog = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };
const keyOf = (provider: string, accountKey: string) =>
  semaphore.buildAccountSemaphoreKey({ provider, accountKey });
const running = (provider: string, id: string) =>
  semaphore.getStats()[keyOf(provider, id)]?.running ?? 0;

/** Accounts in priority order: the first cap belongs to priority 1. */
async function seedAccounts(
  provider: string,
  maxConcurrent: number[],
  authType: "apikey" | "oauth" = "apikey"
): Promise<string[]> {
  const ids: string[] = [];
  for (const [index, cap] of maxConcurrent.entries()) {
    const conn = await createProviderConnection({
      provider,
      authType,
      name: `${provider}-${index}`,
      ...(authType === "oauth"
        ? { accessToken: `token-${index}`, refreshToken: `refresh-${index}` }
        : { apiKey: `sk-${provider}-${index}` }),
      isActive: true,
      testStatus: "active",
      priority: index + 1,
      maxConcurrent: cap,
      providerSpecificData: {},
    });
    ids.push(String(conn.id));
  }
  invalidateDbCache();
  return ids;
}

const useStrategy = (provider: string, override: Record<string, unknown>, ttlMs = 0) =>
  updateSettings({
    fallbackStrategy: "fill-first",
    sessionAffinityTtlMs: ttlMs,
    providerStrategies: { [provider]: override },
  });

const roundRobin = { fallbackStrategy: "round-robin", stickyRoundRobinLimit: 1 };

/** One combo request that picks its account and takes the slot the way the chat handler does. */
async function send(
  provider: string,
  { until, onServed }: { until?: Promise<void>; onServed?: (id: string) => void } = {}
): Promise<string> {
  let served = "";
  const combo = {
    name: `combo-${provider}`,
    strategy: "priority",
    models: [`${provider}/m1`],
    config: { maxRetries: 0 },
  };
  const res = await handleComboChat({
    body: { messages: [{ role: "user", content: "hi" }] },
    combo,
    log: silentLog,
    settings: null,
    allCombos: [combo],
    handleSingleModel: async () => {
      const picked = await auth.getProviderCredentials(provider, null, null, "m1");
      served = String(picked?.connectionId);
      const key = keyOf(provider, served);
      // The reservation is on the chosen account, so nothing has to wait here.
      assert.equal(getActiveAccountQueueTurn()?.key, key);
      const release = await acquireAccountQueueGates(
        [{ key, maxConcurrency: semaphore.getStats()[key].maxConcurrency }],
        { timeoutMs: 200, maxQueueSize: 20 },
        key
      );
      try {
        onServed?.(served);
        await until;
      } finally {
        release();
      }
      return new Response(
        JSON.stringify({
          choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    },
  });
  assert.equal(res.status, 200);
  await sleep(5); // the next request must see a later lastUsedAt
  return served;
}

/** Reserve a slot like the combo loop does, then run `fn` as the dispatched request. */
async function withReservation<T>(
  args: {
    provider: string;
    model?: string;
    preferredConnectionId?: string;
    apiKeyAllowedConnections?: string[];
  },
  fn: (reservedId: string) => Promise<T>
): Promise<T> {
  const acquired = await resolveAndAcquireConcurrencyTurn({
    model: "m1",
    ...args,
    targetExecutionKey: "step",
    queueDepth: 0,
    queueTimeoutMs: 500,
    deadline: Date.now() + 5_000,
  });
  if (acquired.kind !== "acquired") assert.fail(`expected a reservation, got ${acquired.kind}`);
  return dispatchWithAccountQueueTurn(acquired.turn, "step", () => fn(acquired.connectionId), true);
}

async function pick(provider: string, options: SelectionOptions = {}): Promise<string> {
  const picked = await auth.getProviderCredentials(provider, null, null, null, options);
  picked?.releaseOAuthSession?.();
  return String(picked?.connectionId);
}

async function occupy<T>(provider: string, id: string, cap: number, fn: () => Promise<T>) {
  const release = await semaphore.acquire(keyOf(provider, id), {
    maxConcurrency: cap,
    failFast: true,
  });
  try {
    return await fn();
  } finally {
    release();
  }
}

test.beforeEach(() => {
  semaphore.resetAll();
  clearQuotaCacheForTests();
});

test.after(() => {
  semaphore.resetAll();
  clearQuotaCacheForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
});

test("round-robin alternates between capped accounts", async () => {
  const provider = "strategy-rr";
  const [a, b] = await seedAccounts(provider, [3, 3]);
  await useStrategy(provider, roundRobin);

  const served: string[] = [];
  for (let i = 0; i < 4; i++) served.push(await send(provider));
  assert.deepEqual(served, [a, b, a, b]);
  assert.equal(running(provider, a) + running(provider, b), 0, "every slot is given back");
});

test("round-robin skips a full account and keeps rotating over the others", async () => {
  const provider = "strategy-rr-full";
  const [a, b, c] = await seedAccounts(provider, [1, 1, 1]);
  await useStrategy(provider, roundRobin);

  assert.equal(await send(provider), a);
  // It is b's turn, but b is full. a was just used, so the turn goes to c.
  await occupy(provider, b, 1, async () => assert.equal(await send(provider), c));
  assert.equal(await send(provider), b);
});

test("fill-first keeps the first account until it is full", async () => {
  const provider = "strategy-fill";
  const [a, b] = await seedAccounts(provider, [1, 1]);
  await useStrategy(provider, { fallbackStrategy: "fill-first" });

  assert.equal(await send(provider), a);
  assert.equal(await send(provider), a);
  await occupy(provider, a, 1, async () => assert.equal(await send(provider), b));
  assert.equal(await send(provider), a);
});

test("expiry-first uses and pins the account with the nearest deadline", async () => {
  const provider = "claude";
  const [late, soon] = await seedAccounts(provider, [2, 2], "oauth");
  const weekly = (resetInMs: number) => ({
    "weekly (7d)": {
      remainingPercentage: 50,
      resetAt: new Date(Date.now() + resetInMs).toISOString(),
    },
  });
  setQuotaCache(late, provider, weekly(87 * HOUR));
  setQuotaCache(soon, provider, weekly(38 * HOUR));
  const deadline = { fallbackStrategy: "expiry-first", expiryFirstOrder: "deadline" };
  const model = "claude-opus-5-5";

  await useStrategy(provider, deadline);
  await withReservation({ provider, model }, async (reserved) => {
    assert.equal(reserved, late, "the reservation itself follows priority");
    assert.equal(await pick(provider, { sessionKey: "unpinned", reserveOAuthSession: true }), soon);
    assert.equal(running(provider, late), 0);
    assert.equal(running(provider, soon), 1);
  });

  await useStrategy(provider, deadline, HOUR);
  await withReservation({ provider, model }, async () => {
    assert.equal(await pick(provider, { sessionKey: "new", reserveOAuthSession: true }), soon);
    assert.equal(running(provider, soon), 1);
  });
  assert.equal(getSessionAccountAffinity("new", provider, HOUR)?.connectionId, soon);
});

test("two requests that want the same last slot never share it", async () => {
  const provider = "strategy-last-slot";
  const [a, b] = await seedAccounts(provider, [2, 1]);
  await useStrategy(provider, roundRobin);
  assert.equal(await send(provider), a);

  // Through the combo: it is b's turn for both, and b has one slot.
  const gate = Promise.withResolvers<void>();
  const served: string[] = [];
  const onServed = (id: string) => {
    served.push(id);
    if (served.length === 2) {
      assert.equal(running(provider, a), 1);
      assert.equal(running(provider, b), 1);
      gate.resolve();
    }
  };
  const guard = setTimeout(() => gate.resolve(), 2_000);
  await Promise.all([
    send(provider, { until: gate.promise, onServed }),
    send(provider, { until: gate.promise, onServed }),
  ]);
  clearTimeout(guard);
  assert.deepEqual([...served].sort(), [a, b].sort());

  // On the reservation itself: one moves, the other keeps the slot it already holds.
  await withReservation({ provider }, async () => {
    const first = getActiveAccountQueueTurn();
    await withReservation({ provider }, async () => {
      const second = getActiveAccountQueueTurn();
      assert.deepEqual(await Promise.all([first?.moveTo(b), second?.moveTo(b)]), [true, false]);
      assert.equal(first?.key, keyOf(provider, b));
      assert.equal(second?.key, keyOf(provider, a));
      assert.equal(running(provider, a), 1);
      assert.equal(running(provider, b), 1);
    });
  });
  assert.equal(running(provider, a) + running(provider, b), 0);
});

test("a cancelled move gives both slots back, and crossed moves never wait for each other", async () => {
  const provider = "strategy-move";
  const [a, b] = await seedAccounts(provider, [1, 1]);
  const inUse = () => running(provider, a) + running(provider, b);

  // Cancelled after the new slot is taken and before the old one is given back.
  await withReservation({ provider }, async () => {
    const turn = getActiveAccountQueueTurn();
    const moving = turn?.moveTo(b);
    assert.equal(inUse(), 2);
    turn?.dispose();
    assert.equal(await moving, false);
    assert.equal(inUse(), 0);
  });

  // Cancelled after the move.
  await withReservation({ provider }, async () => {
    assert.equal(await getActiveAccountQueueTurn()?.moveTo(b), true);
    assert.equal(inUse(), 1);
  });
  assert.equal(inUse(), 0);

  // Each one holds the only slot the other wants: both are refused at once and keep their own.
  await withReservation({ provider }, async (heldByFirst) => {
    const first = getActiveAccountQueueTurn();
    await withReservation({ provider }, async (heldBySecond) => {
      const second = getActiveAccountQueueTurn();
      assert.deepEqual([heldByFirst, heldBySecond], [a, b]);
      assert.deepEqual(await Promise.all([first?.moveTo(b), second?.moveTo(a)]), [false, false]);
      assert.equal(semaphore.getStats()[keyOf(provider, a)].queued, 0);
      assert.equal(semaphore.getStats()[keyOf(provider, b)].queued, 0);
      assert.equal(inUse(), 2);
    });
  });
  assert.equal(inUse(), 0);
});

test("a request that loses the chosen slot chooses again among the free accounts", async () => {
  const provider = "strategy-lost-slot";
  const [a, b, c] = await seedAccounts(provider, [2, 2, 2]);
  await useStrategy(provider, roundRobin);
  assert.equal(await send(provider), a);

  // b looks free by its own cap of 2, but its gate is running under a stricter limit of 1, so
  // the slot is refused only when the request tries to take it.
  await occupy(provider, b, 1, async () => {
    assert.equal(await send(provider), c);
    assert.equal(running(provider, b), 1);
  });
});

test("an account that loses its last slot to another request counts no use", async () => {
  const provider = "strategy-lost-use";
  const [a, b, c] = await seedAccounts(provider, [2, 2, 2]);
  await useStrategy(provider, roundRobin);
  assert.equal(await send(provider), a);
  await occupy(provider, b, 1, async () => assert.equal(await send(provider), c));
  assert.equal(Boolean((await getProviderConnectionById(b))?.lastUsedAt), false);
  assert.equal(await send(provider), b, "it is still b's turn");
});

test("strict-random keeps the card of an account that loses its last slot", async () => {
  const provider = "strategy-lost-card";
  const [a, b] = await seedAccounts(provider, [2, 2]);
  await useStrategy(provider, { fallbackStrategy: "strict-random" });
  // Over two accounts the deck always alternates, so after a the next card is b.
  if ((await send(provider)) !== a) assert.equal(await send(provider), a);
  await occupy(provider, b, 1, async () => assert.equal(await send(provider), a));
  assert.equal(await send(provider), b, "b's card is still the next one");
});

test("a managed lease keeps its fence and its allowed accounts when it has to choose again", async () => {
  const provider = "strategy-lease";
  const [outside, a, leased, b, c] = await seedAccounts(provider, [2, 2, 2, 2, 2]);
  await useStrategy(provider, roundRobin);
  const allowed = [a, leased, b, c];
  const key = await createApiKey("managed-key", "test", ["lease:exclusive"], {
    allowedConnections: allowed,
  });
  const leaseOwnerId = `vlo_${"A".repeat(43)}`;
  const acquired = leaseDb.acquireExclusiveConnectionLease({
    leaseOwnerId,
    apiKeyId: key.id,
    provider,
    connectionId: leased,
  });
  if (acquired.kind !== "ACQUIRED") assert.fail(`expected a lease, got ${acquired.kind}`);
  // The leased account cools down, so the lease moves to the account the strategy chooses. a was
  // used last, so that is b.
  await updateProviderConnection(leased, {
    testStatus: "unavailable",
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  await updateProviderConnection(a, {
    lastUsedAt: new Date().toISOString(),
    consecutiveUseCount: 1,
  });
  invalidateDbCache();

  const choose = (generation: number) =>
    auth.getProviderCredentials(provider, null, allowed, "m1", {
      lease: {
        apiKeyId: key.id,
        context: {
          leaseOwnerId,
          leaseOwnerHash: leaseDb.hashLeaseOwnerId(leaseOwnerId),
          ownerDiagnostic: "test-owner",
          generation,
        },
        mode: "request",
      },
    });

  // As above, b's slot is refused only when the request tries to take it.
  await occupy(provider, b, 1, () =>
    withReservation({ provider, apiKeyAllowedConnections: allowed }, async (reserved) => {
      assert.equal(reserved, a);
      const stale = await choose(acquired.lease.generation + 1);
      assert.equal(stale?.leaseFenceStale, true);
      assert.equal(running(provider, a), 1, "a stale lease moves no slot");

      const picked = await choose(acquired.lease.generation);
      assert.equal(picked?.connectionId, c);
      assert.deepEqual(
        [a, b, c].map((id) => running(provider, id)),
        [0, 1, 1]
      );
    })
  );

  const current = leaseDb.getActiveExclusiveConnectionLease(leaseOwnerId);
  assert.equal(current?.connectionId, c);
  assert.equal(current?.generation, acquired.lease.generation);
  const wasUsed = async (id: string) => Boolean((await getProviderConnectionById(id))?.lastUsedAt);
  assert.deepEqual(
    await Promise.all([outside, b, c].map(wasUsed)),
    [false, false, true],
    "only the account the lease moved to records a use"
  );
});

test("a conversation stays on its account, and the strategy chooses when that one is full", async () => {
  const provider = "strategy-conversation";
  const [a, b, c] = await seedAccounts(provider, [1, 1, 1]);
  await useStrategy(provider, roundRobin);
  assert.equal(await send(provider), a);
  const options = { stickyPreferredConnectionId: b };

  await withReservation({ provider, preferredConnectionId: b }, async (reserved) => {
    assert.equal(reserved, b);
    assert.equal(getActiveAccountQueueTurn()?.canMoveTo(c), false);
    assert.equal(await pick(provider, options), b);
    assert.equal(running(provider, b), 1);
  });
  await occupy(provider, b, 1, () =>
    withReservation({ provider, preferredConnectionId: b }, async (reserved) => {
      assert.equal(reserved, a);
      assert.equal(await pick(provider, options), c);
      assert.equal(running(provider, a), 0);
      assert.equal(running(provider, c), 1);
    })
  );
});

test("credentials chosen before the reservation are kept while their account has room", async () => {
  const provider = "strategy-preselected";
  const [a, b] = await seedAccounts(provider, [1, 1]);
  const chosen = { connectionId: b, provider };
  const target = { executionKey: "step" };
  const model = `${provider}/m1`;
  const take = () =>
    createComboCredentialPreflight(
      new Map([[`step:${model}`, chosen]]),
      false,
      () => {}
    ).takeComboPreselectedCredentials(model, target);
  const canReuse = () => canReusePreselectedChatCredentials(chosen, "m1", {});

  await withReservation({ provider }, async (reserved) => {
    assert.equal(reserved, a);
    assert.equal(take(), chosen);
    assert.equal(await canReuse(), true);
    assert.equal(running(provider, a), 0);
    assert.equal(running(provider, b), 1);
  });

  await occupy(provider, b, 1, () =>
    withReservation({ provider }, async () => {
      assert.equal(await canReuse(), false);
      assert.equal(running(provider, a), 1);
    })
  );

  // A conversation on its own account does not follow credentials for another one.
  await withReservation({ provider, preferredConnectionId: a }, async () => {
    assert.equal(take(), undefined);
    assert.equal(await canReuse(), false);
    assert.equal(running(provider, a), 1);
  });
});
