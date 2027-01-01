/**
 * Issue #22421 — Concurrency-cap spillover across ordered combo strategies
 * in handleComboChat (respecting context_cache_protection).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-spillover-22421-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_API_KEY_SECRET = process.env.API_KEY_SECRET;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "spillover-22421-test-secret";

const core = await import("../../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../../src/lib/db/providers.ts");
const { invalidateDbCache } = await import("../../../src/lib/db/readCache.ts");
const { getLastSessionModel } = await import("../../../src/lib/db/contextHandoffs.ts");
const { scopeHandoffSessionId } =
  await import("../../../open-sse/services/combo/handoffSessionScope.ts");
const auth = await import("../../../src/sse/services/auth.ts");
const { filterFreshSessionAdmission } =
  await import("../../../src/sse/services/freshSessionAdmission.ts");
const { clearAllModelLockouts, lockModel } =
  await import("../../../open-sse/services/accountFallback.ts");
const { __clearForTests: clearQuotaCacheForTests, setQuotaCache } =
  await import("../../../src/domain/quotaCache.ts");
const { __setAccountQueuePoliciesForTests } =
  await import("../../../open-sse/services/accountQueuePolicy.ts");
const semaphore = await import("../../../open-sse/services/accountSemaphore.ts");
const { acquireAccountQueueGates, dispatchWithAccountQueueTurn } =
  await import("../../../open-sse/services/combo/accountQueueTurn.ts");
const { acquireTargetConcurrencyTurn, resolveTargetConcurrencyCandidates } =
  await import("../../../open-sse/services/combo/concurrencySpillover.ts");
const { handleComboChat } = await import("../../../open-sse/services/combo.ts");
const { tryPinnedModelDispatch } =
  await import("../../../open-sse/services/combo/dispatchPrelude.ts");
const {
  DEFAULT_COMBO_QUEUE_DEPTH,
  DEFAULT_ORDERED_QUEUE_TIMEOUT_MS,
  resolveComboConfig,
  resolveComboSetupConfig,
  resolveOrderedComboQueueDepth,
  resolveOrderedComboQueueTimeoutMs,
  resolvePinnedComboQueueDepth,
} = await import("../../../open-sse/services/comboConfig.ts");

const silentLog = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };
const bodyMsg = { messages: [{ role: "user", content: "hi" }] };

const okResponse = (content = "ok") =>
  new Response(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );

const contentOf = async (res: Response) =>
  ((await res.json()) as { choices: Array<{ message: { content: string } }> }).choices[0].message
    .content;

async function waitUntil(pred: () => boolean, timeoutMs = 2000) {
  const deadline = Date.now() + timeoutMs;
  while (!pred()) {
    if (Date.now() > deadline) throw new Error("waitUntil timed out");
    await new Promise((r) => setTimeout(r, 5));
  }
}

async function seedConn(
  provider: string,
  name: string,
  maxConcurrent: number | null,
  extra: Record<string, unknown> = {}
) {
  const conn = await createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-${provider}-${name}`,
    isActive: true,
    testStatus: "active",
    maxConcurrent,
    providerSpecificData: {},
    ...extra,
  });
  invalidateDbCache();
  return String(conn.id);
}

async function withOccupied<T>(
  provider: string,
  accountKey: string,
  cap: number,
  fn: (key: string) => Promise<T>
) {
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey });
  const release = await semaphore.acquire(key, { maxConcurrency: cap, failFast: true });
  try {
    return await fn(key);
  } finally {
    release();
  }
}

const runCombo = (
  combo: Record<string, unknown>,
  opts: Partial<Parameters<typeof handleComboChat>[0]> & { sessionId?: string } = {}
) => {
  const { sessionId, ...rest } = opts;
  return handleComboChat({
    body: bodyMsg,
    combo,
    log: silentLog,
    settings: null,
    allCombos: [combo],
    ...(sessionId ? { relayOptions: { sessionId } } : {}),
    handleSingleModel: async (_b, m) => okResponse(`via:${m}`),
    ...rest,
  });
};

const isGated = async (args: Parameters<typeof resolveTargetConcurrencyCandidates>[0]) =>
  (await resolveTargetConcurrencyCandidates(args)).gated;

const patchConn = async (id: string, patch: Record<string, unknown>) => {
  await updateProviderConnection(id, patch);
  invalidateDbCache();
};

const tryExpiredPin = (combo: Record<string, unknown>, pinnedModel: string) =>
  tryPinnedModelDispatch({
    body: bodyMsg,
    combo,
    pinnedModel,
    pinnedModelUsedAtMs: Date.now() - 60 * 60_000,
    allCombos: [combo],
    config: resolveComboSetupConfig(combo, null),
    clientRequestedStream: false,
    handleSingleModelWithTimeout: async (_b, m) => okResponse(`via:${m}`),
    log: silentLog,
  });

test.beforeEach(() => {
  semaphore.resetAll();
  clearAllModelLockouts();
  clearQuotaCacheForTests();
  __setAccountQueuePoliciesForTests(null);
});

test.after(() => {
  semaphore.resetAll();
  clearAllModelLockouts();
  clearQuotaCacheForTests();
  __setAccountQueuePoliciesForTests(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
});

test("comboConfig resolvers distinguish unset defaults from explicit overrides", () => {
  const def = resolveComboSetupConfig({ config: {} }, null);
  assert.equal(resolveOrderedComboQueueDepth(def), 0);
  assert.equal(resolvePinnedComboQueueDepth(def), DEFAULT_COMBO_QUEUE_DEPTH);
  assert.equal(resolveOrderedComboQueueTimeoutMs(def), DEFAULT_ORDERED_QUEUE_TIMEOUT_MS);

  const zero = resolveComboSetupConfig({ config: { queueDepth: 0, queueTimeoutMs: 15_000 } }, null);
  assert.equal(resolveOrderedComboQueueDepth(zero), 0);
  assert.equal(resolvePinnedComboQueueDepth(zero), DEFAULT_COMBO_QUEUE_DEPTH);
  assert.equal(resolveOrderedComboQueueTimeoutMs(zero), 15_000);

  const pos = resolveComboConfig(
    { config: { queueDepth: 3, queueTimeoutMs: 20_000 } },
    { comboDefaults: { queueTimeoutMs: 45_000 } }
  );
  assert.equal(resolveOrderedComboQueueDepth(pos), 3);
  assert.equal(resolvePinnedComboQueueDepth(pos), 3);
  assert.equal(resolveOrderedComboQueueTimeoutMs(pos), 20_000);

  // The global combo defaults configure the round-robin queue; ordered strategies ignore them.
  const roundRobinDefaults = resolveComboConfig(
    { config: {} },
    { comboDefaults: { queueDepth: 7, queueTimeoutMs: 45_000 } }
  );
  assert.equal(resolveOrderedComboQueueDepth(roundRobinDefaults), 0);
  assert.equal(resolvePinnedComboQueueDepth(roundRobinDefaults), DEFAULT_COMBO_QUEUE_DEPTH);
  assert.equal(
    resolveOrderedComboQueueTimeoutMs(roundRobinDefaults),
    DEFAULT_ORDERED_QUEUE_TIMEOUT_MS
  );
});

test("unpinned burst honors max_concurrent, fills multi-connection pools, and spills across ordered strategies", async () => {
  const local = "omlx-burst";
  const cloud = "cloud-burst";
  await seedConn(local, "gpu", 2);
  await seedConn(cloud, "cloud", null);

  const gate = Promise.withResolvers<void>();
  let inFlight = 0;
  let peak = 0;
  const combo = {
    name: "hybrid-burst",
    strategy: "priority",
    models: [`${local}/m1`, `${cloud}/m1`],
    config: { maxRetries: 0, queueDepth: 0 },
  };
  const send = () =>
    runCombo(combo, {
      handleSingleModel: async (_b, m) => {
        if (m.startsWith(`${local}/`)) {
          peak = Math.max(peak, ++inFlight);
          await gate.promise;
          inFlight--;
        }
        return okResponse(`via:${m}`);
      },
    });

  const [p1, p2] = [send(), send()];
  await waitUntil(() => inFlight === 2);
  const [r3, r4] = await Promise.all([send(), send()]);
  assert.equal(await contentOf(r3), `via:${cloud}/m1`);
  assert.equal(await contentOf(r4), `via:${cloud}/m1`);
  assert.equal(peak, 2);
  gate.resolve();
  assert.equal(await contentOf(await p1), `via:${local}/m1`);
  assert.equal(await contentOf(await p2), `via:${local}/m1`);

  // Multi-connection provider fills all capped siblings before spilling.
  const mA = "multi-a";
  const mB = "multi-b";
  const [a1, a2] = [await seedConn(mA, "a1", 1), await seedConn(mA, "a2", 1)];
  await seedConn(mB, "b1", null);
  const multiCombo = {
    name: "multi",
    strategy: "priority",
    models: [`${mA}/m1`, `${mB}/m2`],
    config: { maxRetries: 0 },
  };
  await withOccupied(mA, a1, 1, async () => {
    assert.equal(await contentOf(await runCombo(multiCombo)), `via:${mA}/m1`);
    await withOccupied(mA, a2, 1, async () => {
      assert.equal(await contentOf(await runCombo(multiCombo)), `via:${mB}/m2`);
    });
  });

  // All ordered strategies spill when primary is saturated.
  for (const strategy of [
    "priority",
    "fill-first",
    "cost-optimized",
    "lkgp",
    "least-used",
    "p2c",
    "context-optimized",
  ]) {
    const pA = `s-${strategy}-a`;
    const pB = `s-${strategy}-b`;
    const cA = await seedConn(pA, "a", 1);
    await seedConn(pB, "b", null);
    await withOccupied(pA, cA, 1, async () => {
      const res = await runCombo({
        name: `c-${strategy}`,
        strategy,
        models: [`${pA}/m1`, `${pB}/m2`],
        config: { maxRetries: 0 },
      });
      assert.equal(res.status, 200);
      assert.equal(await contentOf(res), `via:${pB}/m2`);
    });
  }
});

test("explicit queueDepth > 0 queues bounded waiters and spills overflow; all-saturated returns 429 concurrency_limited", async () => {
  const pA = "qd-a";
  const pB = "qd-b";
  const cA = await seedConn(pA, "a", 1);
  const cB = await seedConn(pB, "b", 1);

  const gate = Promise.withResolvers<void>();
  let aStarted = 0;
  let aInFlight = 0;
  const combo = {
    name: "qd-combo",
    strategy: "priority",
    models: [`${pA}/m1`, `${pB}/m2`],
    config: { maxRetries: 0, queueDepth: 1, queueTimeoutMs: 2_000 },
  };
  const send = () =>
    runCombo(combo, {
      handleSingleModel: async (_b, m) => {
        if (m === `${pA}/m1`) {
          aStarted++;
          aInFlight++;
          if (aStarted === 1) await gate.promise;
          aInFlight--;
        }
        return okResponse(`via:${m}`);
      },
    });

  const p1 = send();
  await waitUntil(() => aInFlight === 1);
  const p2 = send();
  await waitUntil(() => Object.values(semaphore.getStats()).some((s) => s.queued === 1));
  assert.equal(await contentOf(await send()), `via:${pB}/m2`);
  gate.resolve();
  assert.equal(await contentOf(await p1), `via:${pA}/m1`);
  assert.equal(await contentOf(await p2), `via:${pA}/m1`);

  // All targets saturated -> 429 concurrency_limited (not 503), once the configured queue has
  // been waited out. This used `queueDepth: 0`; without a queue the request now waits in the
  // executor, as it did before spillover, instead of failing at once (next test).
  await withOccupied(pA, cA, 1, () =>
    withOccupied(pB, cB, 1, async () => {
      const res = await runCombo({
        ...combo,
        config: { maxRetries: 0, queueDepth: 1, queueTimeoutMs: 60 },
      });
      assert.equal(res.status, 429);
      assert.equal(
        ((await res.json()) as { error?: { code?: string } }).error?.code,
        "concurrency_limited"
      );
    })
  );
});

test("without a combo queue, a full target is passed over only while another one can serve", async () => {
  const pA = "nq-a";
  const pB = "nq-b";
  const cA = await seedConn(pA, "a", 1);
  const cB = await seedConn(pB, "b", 1);
  const A = `${pA}/m1`;
  const B = `${pB}/m2`;
  const keys: Record<string, string> = {
    [A]: semaphore.buildAccountSemaphoreKey({ provider: pA, accountKey: cA }),
    [B]: semaphore.buildAccountSemaphoreKey({ provider: pB, accountKey: cB }),
  };
  const queued = (key: string) => semaphore.getStats()[key]?.queued ?? 0;
  // Stands in for the executor, which waits for the account slot before it sends.
  const run = async (
    combo: Record<string, unknown>,
    opts: Parameters<typeof runCombo>[1] = {},
    failing: string[] = []
  ) => {
    const sent: string[] = [];
    const res = await runCombo(
      { name: "nq", strategy: "priority", config: { maxRetries: 0 }, ...combo },
      {
        ...opts,
        handleSingleModel: async (_b, m) => {
          sent.push(m);
          const release = await acquireAccountQueueGates(
            [{ key: keys[m], maxConcurrency: 1 }],
            { timeoutMs: 2_000, maxQueueSize: 20 },
            keys[m]
          );
          release();
          return failing.includes(m) ? new Response("{}", { status: 500 }) : okResponse(`via:${m}`);
        },
      }
    );
    return { res, sent };
  };
  const occupy = (key: string) => semaphore.acquire(key, { maxConcurrency: 1, failFast: true });

  // Only one target, or one that may not be passed over: wait for the slot, no 429.
  for (const combo of [
    { models: [A] },
    { models: [A], config: { maxRetries: 0, queueDepth: 0 } },
    { models: [{ kind: "model", model: A, fallbackOnlyOnQuotaExhaustion: true }, B] },
  ]) {
    const release = await occupy(keys[A]);
    const pending = run(combo);
    try {
      await waitUntil(() => queued(keys[A]) === 1);
    } finally {
      release();
    }
    const { res, sent } = await pending;
    assert.equal(await contentOf(res), `via:${A}`);
    assert.deepEqual(sent, [A]);
  }

  // Every target full: wait for the first one.
  const [releaseA, releaseB] = [await occupy(keys[A]), await occupy(keys[B])];
  const allFull = run({ models: [A, B] });
  try {
    await waitUntil(() => queued(keys[A]) === 1);
  } finally {
    releaseA();
  }
  const waited = await allFull;
  releaseB();
  assert.equal(await contentOf(waited.res), `via:${A}`);
  assert.deepEqual(waited.sent, [A]);

  // The round-robin queue from the global defaults does not hold the request on a full target.
  await withOccupied(pA, cA, 1, async () => {
    const { res, sent } = await run(
      { models: [A, B] },
      { settings: { comboDefaults: { queueDepth: 5, queueTimeoutMs: 1_000 } } }
    );
    assert.equal(await contentOf(res), `via:${B}`);
    assert.deepEqual(sent, [B]);
  });

  // The free target fails: go back to the full one and wait for it.
  const releaseBusy = await occupy(keys[A]);
  const fallbackFails = run({ models: [A, B] }, {}, [B]);
  try {
    await waitUntil(() => queued(keys[A]) === 1);
  } finally {
    releaseBusy();
  }
  const returned = await fallbackFails;
  assert.equal(await contentOf(returned.res), `via:${A}`);
  assert.deepEqual(returned.sent, [B, A]);

  // A pinned session goes straight to its model and waits there, keeping the pin.
  const pinned = { id: "nq-pin", name: "nq-pin", context_cache_protection: true, models: [A, B] };
  assert.deepEqual((await run(pinned, { sessionId: "s-nq" })).sent, [A]);
  const releasePin = await occupy(keys[A]);
  const pinnedTurn = run(pinned, { sessionId: "s-nq" });
  try {
    await waitUntil(() => queued(keys[A]) === 1);
  } finally {
    releasePin();
  }
  assert.deepEqual((await pinnedTurn).sent, [A]);
  assert.equal(getLastSessionModel(scopeHandoffSessionId("s-nq", null), "nq-pin"), A);
});

test("context_cache_protection: unpinned spillover pins fallback; pinned session waits, times out to re-pin, or aborts with 499", async () => {
  const pA = "ccp-a";
  const pB = "ccp-b";
  const cA = await seedConn(pA, "a", 1);
  await seedConn(pB, "b", null);
  const baseCombo = {
    id: "combo-ccp",
    name: "combo-ccp",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${pA}/m1`, `${pB}/m2`],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 1_500 },
  };

  // Unpinned spillover pins session to fallback.
  await withOccupied(pA, cA, 1, async () => {
    assert.equal(
      await contentOf(await runCombo(baseCombo, { sessionId: "s-unpin" })),
      `via:${pB}/m2`
    );
  });
  assert.equal(
    await contentOf(await runCombo(baseCombo, { sessionId: "s-unpin" })),
    `via:${pB}/m2`
  );
  assert.equal(
    getLastSessionModel(scopeHandoffSessionId("s-unpin", null), baseCombo.name),
    `${pB}/m2`
  );

  // Already-pinned session waits despite queueDepth=0 while unpinned burst spills immediately.
  assert.equal(await contentOf(await runCombo(baseCombo, { sessionId: "s-wait" })), `via:${pA}/m1`);
  const keyA = semaphore.buildAccountSemaphoreKey({ provider: pA, accountKey: cA });
  const releaseA = await semaphore.acquire(keyA, { maxConcurrency: 1, failFast: true });
  try {
    const pinnedTurn = runCombo(baseCombo, { sessionId: "s-wait" });
    await waitUntil(() => (semaphore.getStats()[keyA]?.queued ?? 0) === 1);
    assert.equal(
      await contentOf(await runCombo(baseCombo, { sessionId: "s-burst" })),
      `via:${pB}/m2`
    );
    releaseA();
    assert.equal(await contentOf(await pinnedTurn), `via:${pA}/m1`);
  } finally {
    releaseA();
  }

  // Timeout releases pin and re-pins to fallback.
  const shortCombo = { ...baseCombo, config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 60 } };
  assert.equal(
    await contentOf(await runCombo(shortCombo, { sessionId: "s-tout" })),
    `via:${pA}/m1`
  );
  await withOccupied(pA, cA, 1, async () => {
    assert.equal(
      await contentOf(await runCombo(shortCombo, { sessionId: "s-tout" })),
      `via:${pB}/m2`
    );
  });
  assert.equal(
    await contentOf(await runCombo(shortCombo, { sessionId: "s-tout" })),
    `via:${pB}/m2`
  );

  // Client abort during pinned wait returns 499 without spilling.
  assert.equal((await runCombo(baseCombo, { sessionId: "s-abort" })).status, 200);
  await withOccupied(pA, cA, 1, async () => {
    const ac = new AbortController();
    const dispatched: string[] = [];
    const pending = runCombo(baseCombo, {
      sessionId: "s-abort",
      signal: ac.signal,
      handleSingleModel: async (_b, m) => (dispatched.push(m), okResponse(`via:${m}`)),
    });
    await waitUntil(() => (semaphore.getStats()[keyA]?.queued ?? 0) === 1);
    ac.abort();
    assert.equal((await pending).status, 499);
    assert.deepEqual(dispatched, []);
  });
});

test("expired fallback pin is not released while primary is saturated or its only free sibling is model-locked", async () => {
  const pA = "exp-a";
  const pB = "exp-b";
  const a1 = await seedConn(pA, "a1", 1);
  const a2 = await seedConn(pA, "a2", 1);
  await seedConn(pB, "b1", null);
  const combo = {
    name: "combo-exp",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${pA}/m1`, `${pB}/m2`],
    config: { maxRetries: 0, queueDepth: 0 },
  };

  // Both saturated -> pin kept.
  await withOccupied(pA, a1, 1, () =>
    withOccupied(pA, a2, 1, async () => {
      const res = await tryExpiredPin(combo, `${pB}/m2`);
      assert.ok(res);
      assert.equal(await contentOf(res), `via:${pB}/m2`);
    })
  );

  // a1 occupied, a2 free but model-locked -> pin still kept.
  lockModel(pA, a2, "m1", "model_locked_429", 60_000);
  await withOccupied(pA, a1, 1, async () => {
    const res = await tryExpiredPin(combo, `${pB}/m2`);
    assert.ok(res);
    assert.equal(await contentOf(res), `via:${pB}/m2`);
  });
});

test("permit lifecycle: adoption, credential alignment, mismatch release, stricter gate clamping, and fresh-session admission", async () => {
  // 1. Adoption transfers permit without double-counting.
  const pAdopt = "adopt-prov";
  const cAdopt = await seedConn(pAdopt, "c1", 1);
  const kAdopt = semaphore.buildAccountSemaphoreKey({ provider: pAdopt, accountKey: cAdopt });
  const rAdopt = await runCombo(
    { name: "adopt", strategy: "priority", models: [`${pAdopt}/m1`], config: { maxRetries: 0 } },
    {
      handleSingleModel: async () => {
        assert.equal(semaphore.getStats()[kAdopt]?.running, 1);
        const rel = await acquireAccountQueueGates(
          [{ key: kAdopt, maxConcurrency: 1 }],
          { timeoutMs: 200, maxQueueSize: 0 },
          kAdopt
        );
        assert.equal(semaphore.getStats()[kAdopt]?.running, 1);
        rel();
        return okResponse("ok");
      },
    }
  );
  assert.equal(rAdopt.status, 200);
  assert.equal(semaphore.getStats()[kAdopt]?.running ?? 0, 0);

  // 2. Fast acquisition clamps to a stricter active gate limit instead of raising it.
  await withOccupied("clamp-prov", "c1", 1, async (key) => {
    const sat = await acquireTargetConcurrencyTurn({
      targetExecutionKey: "ek-clamp",
      candidates: [{ connectionId: "c1", provider: "clamp-prov", key, cap: 5 }],
      queueDepth: 0,
      queueTimeoutMs: 500,
      deadline: Date.now() + 500,
    });
    assert.equal(sat.kind, "saturated");
    assert.equal(semaphore.getStats()[key]?.maxConcurrency, 1);
  });

  // 3. Auth credential selection aligns with active held turn; mismatch releases unused turn immediately.
  const pAlign = "align-prov";
  const cA = await seedConn(pAlign, "a", 1, { priority: 1 });
  const cB = await seedConn(pAlign, "b", 1, { priority: 2 });
  const kA = semaphore.buildAccountSemaphoreKey({ provider: pAlign, accountKey: cA });
  const kB = semaphore.buildAccountSemaphoreKey({ provider: pAlign, accountKey: cB });
  await withOccupied(pAlign, cA, 1, async () => {
    const acq = await acquireTargetConcurrencyTurn({
      targetExecutionKey: "ek-align",
      candidates: [
        { connectionId: cA, provider: pAlign, key: kA, cap: 1 },
        { connectionId: cB, provider: pAlign, key: kB, cap: 1 },
      ],
      queueDepth: 0,
      queueTimeoutMs: 500,
      deadline: Date.now() + 500,
    });
    assert.equal(acq.kind, "acquired");
    if (acq.kind !== "acquired") return;
    await dispatchWithAccountQueueTurn(
      acq.turn,
      "ek-align",
      async () => {
        const picked = await auth.getProviderCredentials(pAlign);
        assert.equal(picked?.connectionId, cB);
        const rel = await acquireAccountQueueGates(
          [{ key: kB, maxConcurrency: 1 }],
          { timeoutMs: 200, maxQueueSize: 0 },
          kB
        );
        assert.equal(semaphore.getStats()[kB]?.running, 1);
        rel();
      },
      true
    );
  });

  const kOther = semaphore.buildAccountSemaphoreKey({ provider: "mismatch-p", accountKey: "a" });
  const kRes = semaphore.buildAccountSemaphoreKey({ provider: "mismatch-p", accountKey: "b" });
  const mis = await acquireTargetConcurrencyTurn({
    targetExecutionKey: "ek-mis",
    candidates: [{ connectionId: "b", provider: "mismatch-p", key: kRes, cap: 1 }],
    queueDepth: 0,
    queueTimeoutMs: 500,
    deadline: Date.now() + 500,
  });
  assert.equal(mis.kind, "acquired");
  if (mis.kind === "acquired") {
    await dispatchWithAccountQueueTurn(
      mis.turn,
      "ek-mis",
      async () => {
        const rel = await acquireAccountQueueGates(
          [{ key: kOther, maxConcurrency: 1 }],
          { timeoutMs: 200, maxQueueSize: 0 },
          kOther
        );
        assert.equal(semaphore.getStats()[kRes]?.running ?? 0, 0);
        assert.equal(semaphore.getStats()[kOther]?.running, 1);
        rel();
      },
      true
    );
  }

  // 4. Fresh-session admission excludes the request's own held AccountQueueTurn permit.
  const pFresh = "fresh-turn-prov";
  const cFresh = await seedConn(pFresh, "c1", 3);
  const kFresh = semaphore.buildAccountSemaphoreKey({ provider: pFresh, accountKey: cFresh });
  const connView = {
    id: cFresh,
    provider: pFresh,
    maxConcurrent: 3,
    rateLimitOverrides: { maxConcurrent: 3, newSessionMaxConcurrent: 1 },
  } as unknown as Parameters<typeof filterFreshSessionAdmission>[0][number];
  const freshAcq = await acquireTargetConcurrencyTurn({
    targetExecutionKey: "ek-fresh",
    candidates: [{ connectionId: cFresh, provider: pFresh, key: kFresh, cap: 3 }],
    queueDepth: 0,
    queueTimeoutMs: 500,
    deadline: Date.now() + 500,
  });
  assert.equal(freshAcq.kind, "acquired");
  if (freshAcq.kind === "acquired") {
    await dispatchWithAccountQueueTurn(
      freshAcq.turn,
      "ek-fresh",
      async () => {
        const opts = { forcedConnectionId: cFresh, comboExpandedConnection: true };
        assert.equal((await filterFreshSessionAdmission([connView], pFresh, opts, 0)).length, 1);
        await withOccupied(pFresh, cFresh, 3, async () => {
          assert.equal((await filterFreshSessionAdmission([connView], pFresh, opts, 0)).length, 0);
        });
      },
      true
    );
  }
});

test("pool eligibility excludes cooling, cached-quota-exhausted, model-locked, terminal, inactive, and disallowed connections", async () => {
  const pA = "elig-dyn-a";
  const pB = "elig-dyn-b";
  const capped = await seedConn(pA, "capped", 1);
  const uncapped = await seedConn(pA, "uncapped", null);
  await seedConn(pB, "b1", null);
  const futureIso = () => new Date(Date.now() + 60_000).toISOString();

  // Dynamic pool: cooling uncapped sibling does not disable spillover unless transient-allowed.
  await patchConn(uncapped, { rateLimitedUntil: futureIso() });
  assert.equal(
    await isGated({ provider: pA, model: "m1", allowRateLimitedConnection: false }),
    true
  );
  assert.equal(
    await isGated({ provider: pA, model: "m1", allowRateLimitedConnection: true }),
    false
  );
  await withOccupied(pA, capped, 1, async () => {
    const res = await runCombo({
      name: "c-cool",
      strategy: "priority",
      models: [`${pA}/m1`, `${pB}/m2`],
      config: { maxRetries: 0 },
    });
    assert.equal(await contentOf(res), `via:${pB}/m2`);
  });

  // Dynamic pool: cached-quota-exhausted uncapped sibling does not disable spillover (except recovery).
  await patchConn(uncapped, { rateLimitedUntil: null });
  setQuotaCache(
    uncapped,
    pA,
    { daily: { used: 100, total: 100, remainingPercentage: 0, resetAt: futureIso() } },
    {},
    { complete: true }
  );
  const qPool = await resolveTargetConcurrencyCandidates({ provider: pA, model: "m1" });
  assert.equal(qPool.gated, true);
  if (qPool.gated)
    assert.deepEqual(
      qPool.candidates.map((c) => c.connectionId),
      [capped]
    );
  assert.equal(
    await isGated({ provider: pA, model: "m1", ignoreCachedQuotaExhaustion: true }),
    false
  );
  await withOccupied(pA, capped, 1, async () => {
    const res = await runCombo({
      name: "c-qexh",
      strategy: "priority",
      models: [`${pA}/m1`, `${pB}/m2`],
      config: { maxRetries: 0 },
    });
    assert.equal(await contentOf(res), `via:${pB}/m2`);
  });

  // Explicit connection eligibility + pinned model-locked immediate fallback.
  const pE = "elig-exp-a";
  const cE = await seedConn(pE, "e1", 1);
  const expBase = { provider: pE, connectionId: cE, model: "m1" };
  const expCombo = {
    id: "combo-exp-lock",
    name: "combo-exp-lock",
    strategy: "priority",
    context_cache_protection: true,
    config: { queueDepth: 0, queueTimeoutMs: 2_000 },
    models: [
      { id: "s1", model: `${pE}/m1`, connectionId: cE },
      { id: "s2", model: `${pB}/m2` },
    ],
  };
  assert.equal((await runCombo(expCombo, { sessionId: "s-explock" })).status, 200);
  assert.equal(await isGated(expBase), true);
  assert.equal(await isGated({ ...expBase, apiKeyAllowedConnections: ["other"] }), false);

  lockModel(pE, cE, "m1", "model_locked_429", 60_000);
  assert.equal(await isGated(expBase), false);
  await withOccupied(pE, cE, 1, async () => {
    const started = Date.now();
    const res = await runCombo(expCombo, {
      sessionId: "s-explock",
      isModelAvailable: async (m) => m !== `${pE}/m1`,
      handleSingleModel: async (_b, m) =>
        m === `${pE}/m1` ? new Response("{}", { status: 429 }) : okResponse(`via:${m}`),
    });
    assert.equal(res.status, 200);
    assert.equal(await contentOf(res), `via:${pB}/m2`);
    assert.ok(Date.now() - started < 800, "model-locked explicit pin must not wait queueTimeoutMs");
  });
  clearAllModelLockouts();

  await patchConn(cE, { rateLimitedUntil: futureIso() });
  assert.equal(await isGated({ ...expBase, allowRateLimitedConnection: false }), false);
  assert.equal(await isGated({ ...expBase, allowRateLimitedConnection: true }), true);
  await patchConn(cE, { rateLimitedUntil: null, testStatus: "credits_exhausted" });
  assert.equal(await isGated({ ...expBase, allowRateLimitedConnection: true }), false);
  await patchConn(cE, { testStatus: "active", isActive: false });
  assert.equal(await isGated({ ...expBase, allowRateLimitedConnection: true }), false);
});

test("account-queue providers keep executor queue on dynamic targets and avoid double-wait after saturated pin", async () => {
  const provider = "aq-combo-prov";
  const connId = await seedConn(provider, "aq1", 1);
  __setAccountQueuePoliciesForTests({
    [provider]: { maxConcurrent: 1, maxQueueSize: 5, maxWaitMs: 3_000 },
  });

  // Dynamic account-queue target reaches dispatch instead of pre-skipping to 429.
  await withOccupied(provider, connId, 1, async () => {
    const res = await runCombo({
      name: "dyn-aq",
      strategy: "priority",
      config: { queueDepth: 0, queueTimeoutMs: 200 },
      models: [`${provider}/m1`],
    });
    assert.equal(res.status, 200);
    assert.equal(await contentOf(res), `via:${provider}/m1`);
  });

  // Saturated pinned explicit account-queue target does not enter a second post-loop wait.
  const pinnedCombo = {
    id: "pin-aq",
    name: "pin-aq",
    strategy: "priority",
    context_cache_protection: true,
    models: [{ id: "s1", model: `${provider}/m1`, connectionId: connId }],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 60 },
  };
  assert.equal((await runCombo(pinnedCombo, { sessionId: "s-aq" })).status, 200);
  await withOccupied(provider, connId, 1, async () => {
    const started = Date.now();
    const res = await runCombo(pinnedCombo, { sessionId: "s-aq" });
    assert.equal(res.status, 429);
    assert.ok(
      Date.now() - started < 800,
      "saturated pinned account-queue target must not double-wait"
    );
  });
});
