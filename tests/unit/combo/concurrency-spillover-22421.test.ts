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

function createLog() {
  const infos: string[] = [];
  const warns: string[] = [];
  return {
    infos,
    warns,
    log: {
      info: (_tag: string, msg: string) => infos.push(String(msg)),
      warn: (_tag: string, msg: string) => warns.push(String(msg)),
      error: () => {},
      debug: () => {},
    },
  };
}

function okResponse(content = "ok") {
  return new Response(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

async function waitUntil(predicate: () => boolean, timeoutMs = 2000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() > deadline) throw new Error("waitUntil timed out");
    await new Promise((r) => setTimeout(r, 5));
  }
}

async function seedConnection(
  provider: string,
  name: string,
  maxConcurrent: number | null
): Promise<string> {
  const conn = await createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-${provider}-${name}`,
    isActive: true,
    testStatus: "active",
    maxConcurrent,
    providerSpecificData: {},
  });
  invalidateDbCache();
  return String(conn.id);
}

test.beforeEach(() => {
  semaphore.resetAll();
  clearAllModelLockouts();
  __setAccountQueuePoliciesForTests(null);
});

test.after(() => {
  semaphore.resetAll();
  clearAllModelLockouts();
  __setAccountQueuePoliciesForTests(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
});

test("comboConfig ordered/pinned queue resolvers distinguish unset defaults from explicit overrides", () => {
  const defaults = resolveComboSetupConfig({ config: {} }, null);
  assert.equal(resolveOrderedComboQueueDepth(defaults), 0);
  assert.equal(resolvePinnedComboQueueDepth(defaults), DEFAULT_COMBO_QUEUE_DEPTH);
  assert.equal(resolveOrderedComboQueueTimeoutMs(defaults), DEFAULT_ORDERED_QUEUE_TIMEOUT_MS);

  const explicitZero = resolveComboSetupConfig(
    { config: { queueDepth: 0, queueTimeoutMs: 15000 } },
    null
  );
  assert.equal(resolveOrderedComboQueueDepth(explicitZero), 0);
  assert.equal(resolvePinnedComboQueueDepth(explicitZero), DEFAULT_COMBO_QUEUE_DEPTH);
  assert.equal(resolveOrderedComboQueueTimeoutMs(explicitZero), 15000);

  const explicitPositive = resolveComboConfig(
    { config: { queueDepth: 3 } },
    { comboDefaults: { queueTimeoutMs: 20000 } }
  );
  assert.equal(resolveOrderedComboQueueDepth(explicitPositive), 3);
  assert.equal(resolvePinnedComboQueueDepth(explicitPositive), 3);
  assert.equal(resolveOrderedComboQueueTimeoutMs(explicitPositive), 20000);
});

test("unpinned burst on dynamic priority target honors max_concurrent and spills excess immediately to fallback", async () => {
  const localProvider = "omlx-burst-test";
  const cloudProvider = "cloud-burst-test";
  await seedConnection(localProvider, "local-gpu", 2);
  await seedConnection(cloudProvider, "cloud-fallback", null);

  const localGate = Promise.withResolvers<void>();
  let localInFlight = 0;
  let localPeak = 0;
  const servedByModel: string[] = [];

  const combo = {
    name: "hybrid-local-cloud-burst",
    strategy: "priority",
    models: [`${localProvider}/qwen3-coder`, `${cloudProvider}/qwen3-coder`],
    config: { maxRetries: 0, queueDepth: 0 },
  };

  const dispatch = () =>
    handleComboChat({
      body: { messages: [{ role: "user", content: "hello" }] },
      combo,
      handleSingleModel: async (_body, modelStr) => {
        servedByModel.push(modelStr);
        if (modelStr.startsWith(`${localProvider}/`)) {
          localInFlight++;
          localPeak = Math.max(localPeak, localInFlight);
          await localGate.promise;
          localInFlight--;
        }
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });

  const requests = [dispatch(), dispatch(), dispatch(), dispatch(), dispatch()];

  // 2 requests occupy local GPU; 3 immediately spill over to cloud without waiting for localGate.
  await waitUntil(
    () =>
      localInFlight === 2 &&
      servedByModel.filter((m) => m.startsWith(`${cloudProvider}/`)).length === 3
  );
  assert.equal(localPeak, 2, "local target must never exceed max_concurrent=2");

  localGate.resolve();
  const responses = await Promise.all(requests);
  assert.ok(responses.every((r) => r.status === 200));
  assert.equal(servedByModel.filter((m) => m.startsWith(`${localProvider}/`)).length, 2);
  assert.equal(servedByModel.filter((m) => m.startsWith(`${cloudProvider}/`)).length, 3);

  // After local slots release, subsequent requests return to local GPU (no leaked permits).
  const followUp = await dispatch();
  assert.equal(followUp.status, 200);
  assert.equal(servedByModel.at(-1), `${localProvider}/qwen3-coder`);
});

for (const strategy of [
  "priority",
  "fill-first",
  "cost-optimized",
  "lkgp",
  "least-used",
  "p2c",
  "context-optimized",
]) {
  test(`${strategy}: spills over to next target when primary connection is at max_concurrent`, async () => {
    const primaryProvider = `strat-pri-${strategy}`;
    const backupProvider = `strat-bak-${strategy}`;
    const priConn = await seedConnection(primaryProvider, "primary", 1);
    const bakConn = await seedConnection(backupProvider, "backup", null);

    // Pre-occupy primary connection's single slot.
    const releasePrimary = await semaphore.acquire(
      semaphore.buildAccountSemaphoreKey({ provider: primaryProvider, accountKey: priConn }),
      { maxConcurrency: 1 }
    );

    const calls: string[] = [];
    const combo = {
      name: `spill-${strategy}`,
      strategy,
      models: [
        {
          id: "t1",
          kind: "model",
          providerId: primaryProvider,
          model: `${primaryProvider}/m1`,
          connectionId: priConn,
        },
        {
          id: "t2",
          kind: "model",
          providerId: backupProvider,
          model: `${backupProvider}/m2`,
          connectionId: bakConn,
        },
      ],
      config: { maxRetries: 0, queueDepth: 0 },
    };

    try {
      const res = await handleComboChat({
        body: { messages: [{ role: "user", content: "hi" }] },
        combo,
        handleSingleModel: async (_body, modelStr) => {
          calls.push(modelStr);
          return okResponse(modelStr);
        },
        isModelAvailable: async () => true,
        log: createLog().log,
        settings: null,
        allCombos: [combo],
      });
      assert.equal(res.status, 200);
      assert.deepEqual(calls, [`${backupProvider}/m2`]);
    } finally {
      releasePrimary();
    }
  });
}

test("explicit queueDepth > 0 queues bounded waiters up to queueTimeoutMs and spills overflow immediately", async () => {
  const localProvider = "omlx-bounded-queue";
  const cloudProvider = "cloud-bounded-queue";
  const localConn = await seedConnection(localProvider, "local", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });
  const releaseHolder = await semaphore.acquire(localKey, { maxConcurrency: 1 });

  const combo = {
    name: "bounded-queue-spillover",
    strategy: "priority",
    models: [`${localProvider}/m-local`, `${cloudProvider}/m-cloud`],
    config: { maxRetries: 0, queueDepth: 1, queueTimeoutMs: 120 },
  };

  const dispatch = (served: string[]) =>
    handleComboChat({
      body: { messages: [{ role: "user", content: "q" }] },
      combo,
      handleSingleModel: async (_body, modelStr) => {
        served.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });

  try {
    // Waiter #1 fits in queueDepth=1; Waiter #2 overflows queue and spills immediately to cloud.
    const waiter1Served: string[] = [];
    const waiter2Served: string[] = [];
    const waiter1Promise = dispatch(waiter1Served);
    await waitUntil(() => semaphore.getStats()[localKey]?.queued === 1);

    const waiter2Res = await dispatch(waiter2Served);
    assert.equal(waiter2Res.status, 200);
    assert.deepEqual(
      waiter2Served,
      [`${cloudProvider}/m-cloud`],
      "overflow beyond queueDepth=1 must spill immediately"
    );
    assert.deepEqual(waiter1Served, [], "waiter 1 should still be queued for local target");

    // Release the slot before queueTimeoutMs -> waiter 1 runs on local target!
    releaseHolder();
    const waiter1Res = await waiter1Promise;
    assert.equal(waiter1Res.status, 200);
    assert.deepEqual(waiter1Served, [`${localProvider}/m-local`]);

    // Now test SEMAPHORE_TIMEOUT spillover when holder stays occupied past queueTimeoutMs.
    const releaseLong = await semaphore.acquire(localKey, { maxConcurrency: 1 });
    try {
      const timeoutServed: string[] = [];
      const timeoutRes = await dispatch(timeoutServed);
      assert.equal(timeoutRes.status, 200);
      assert.deepEqual(
        timeoutServed,
        [`${cloudProvider}/m-cloud`],
        "waiter exceeding queueTimeoutMs must spill over to next target"
      );
    } finally {
      releaseLong();
    }
  } finally {
    releaseHolder();
  }
});

test("context_cache_protection: unpinned spillover pins the session to the fallback target for subsequent turns", async () => {
  const localProvider = "omlx-ccp-spill";
  const cloudProvider = "cloud-ccp-spill";
  const localConn = await seedConnection(localProvider, "local", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });
  const releasePrimary = await semaphore.acquire(localKey, { maxConcurrency: 1 });

  const combo = {
    name: "ccp-spill-pin-fallback",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${localProvider}/local-m`, `${cloudProvider}/cloud-m`],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 200 },
  };
  const sessionId = "sess-spill-to-fallback";
  const calls: string[] = [];

  try {
    // Turn 1: primary is full -> unpinned request spills to cloud and pins session to cloud.
    const turn1 = await handleComboChat({
      body: { messages: [{ role: "user", content: "turn 1" }] },
      combo,
      relayOptions: { sessionId },
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    assert.equal(turn1.status, 200);
    assert.deepEqual(calls, [`${cloudProvider}/cloud-m`]);
    assert.equal(
      getLastSessionModel(scopeHandoffSessionId(sessionId, null)!, combo.name),
      `${cloudProvider}/cloud-m`
    );
  } finally {
    releasePrimary();
  }

  // Turn 2: even though primary is now free, the warm pin keeps the session on cloud!
  const turn2 = await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 2" }] },
    combo,
    relayOptions: { sessionId },
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return okResponse(modelStr);
    },
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: null,
    allCombos: [combo],
  });
  assert.equal(turn2.status, 200);
  assert.deepEqual(calls, [`${cloudProvider}/cloud-m`, `${cloudProvider}/cloud-m`]);
});

test("context_cache_protection: already-pinned session waits in bounded queue despite queueDepth=0 while unpinned spills", async () => {
  const localProvider = "omlx-ccp-wait";
  const cloudProvider = "cloud-ccp-wait";
  const localConn = await seedConnection(localProvider, "local", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const combo = {
    name: "ccp-pinned-waits",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${localProvider}/local-m`, `${cloudProvider}/cloud-m`],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 400 },
  };
  const pinnedSession = "sess-warm-on-local";

  // Turn 1: establishes warm pin on local target.
  const turn1 = await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 1" }] },
    combo,
    relayOptions: { sessionId: pinnedSession },
    handleSingleModel: async (_body, modelStr) => okResponse(modelStr),
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: null,
    allCombos: [combo],
  });
  assert.equal(turn1.status, 200);
  assert.equal(
    getLastSessionModel(scopeHandoffSessionId(pinnedSession, null)!, combo.name),
    `${localProvider}/local-m`
  );

  // Occupy local's single slot.
  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });
  const releaseHolder = await semaphore.acquire(localKey, { maxConcurrency: 1 });

  try {
    const pinnedCalls: string[] = [];
    const unpinnedCalls: string[] = [];

    // Start pinned session Turn 2 — must wait in bounded queue for local, NOT spill immediately.
    const pinnedTurn2Promise = handleComboChat({
      body: { messages: [{ role: "user", content: "turn 2" }] },
      combo,
      relayOptions: { sessionId: pinnedSession },
      handleSingleModel: async (_body, modelStr) => {
        pinnedCalls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });

    await waitUntil(() => semaphore.getStats()[localKey]?.queued === 1);

    // Concurrently, a new unpinned session must spill immediately to cloud!
    const unpinnedRes = await handleComboChat({
      body: { messages: [{ role: "user", content: "fresh" }] },
      combo,
      relayOptions: { sessionId: "sess-brand-new" },
      handleSingleModel: async (_body, modelStr) => {
        unpinnedCalls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    assert.equal(unpinnedRes.status, 200);
    assert.deepEqual(unpinnedCalls, [`${cloudProvider}/cloud-m`]);
    assert.deepEqual(pinnedCalls, [], "pinned session should still be waiting on local target");

    // Release local slot before queueTimeoutMs -> pinned session executes on local target!
    releaseHolder();
    const pinnedTurn2 = await pinnedTurn2Promise;
    assert.equal(pinnedTurn2.status, 200);
    assert.deepEqual(pinnedCalls, [`${localProvider}/local-m`]);
    assert.equal(
      getLastSessionModel(scopeHandoffSessionId(pinnedSession, null)!, combo.name),
      `${localProvider}/local-m`
    );
  } finally {
    releaseHolder();
  }
});

test("context_cache_protection: pinned session releases pin and spills over when queueTimeoutMs expires", async () => {
  const localProvider = "omlx-ccp-timeout";
  const cloudProvider = "cloud-ccp-timeout";
  const localConn = await seedConnection(localProvider, "local", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const combo = {
    name: "ccp-pinned-timeout-spill",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${localProvider}/local-m`, `${cloudProvider}/cloud-m`],
    config: { maxRetries: 0, queueDepth: 2, queueTimeoutMs: 60 },
  };
  const sessionId = "sess-pinned-timeout";

  // Turn 1: pin to local target.
  const turn1 = await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 1" }] },
    combo,
    relayOptions: { sessionId },
    handleSingleModel: async (_body, modelStr) => okResponse(modelStr),
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: null,
    allCombos: [combo],
  });
  assert.equal(turn1.status, 200);
  assert.equal(
    getLastSessionModel(scopeHandoffSessionId(sessionId, null)!, combo.name),
    `${localProvider}/local-m`
  );

  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });
  const releaseHolder = await semaphore.acquire(localKey, { maxConcurrency: 1 });

  try {
    const calls: string[] = [];
    const startedAt = Date.now();
    const turn2 = await handleComboChat({
      body: { messages: [{ role: "user", content: "turn 2" }] },
      combo,
      relayOptions: { sessionId },
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    const elapsedMs = Date.now() - startedAt;

    assert.equal(turn2.status, 200);
    assert.deepEqual(calls, [`${cloudProvider}/cloud-m`]);
    assert.ok(elapsedMs >= 45, `should wait ~60ms before spilling (elapsed=${elapsedMs}ms)`);
    assert.ok(
      elapsedMs < 250,
      `must not wait a second time on saturated pinned target (elapsed=${elapsedMs}ms)`
    );
    assert.equal(
      getLastSessionModel(scopeHandoffSessionId(sessionId, null)!, combo.name),
      `${cloudProvider}/cloud-m`,
      "session must re-pin to fallback target after spillover"
    );
  } finally {
    releaseHolder();
  }
});

test("context_cache_protection: client abort while waiting in pinned queue returns 499 without spilling", async () => {
  const localProvider = "omlx-ccp-abort";
  const cloudProvider = "cloud-ccp-abort";
  const localConn = await seedConnection(localProvider, "local", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const combo = {
    name: "ccp-pinned-abort",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${localProvider}/local-m`, `${cloudProvider}/cloud-m`],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 5000 },
  };
  const sessionId = "sess-pinned-abort";

  await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 1" }] },
    combo,
    relayOptions: { sessionId },
    handleSingleModel: async (_body, modelStr) => okResponse(modelStr),
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: null,
    allCombos: [combo],
  });

  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });
  const releaseHolder = await semaphore.acquire(localKey, { maxConcurrency: 1 });
  const ac = new AbortController();
  const calls: string[] = [];

  try {
    const promise = handleComboChat({
      body: { messages: [{ role: "user", content: "turn 2" }] },
      combo,
      relayOptions: { sessionId },
      signal: ac.signal,
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    await waitUntil(() => semaphore.getStats()[localKey]?.queued === 1);
    ac.abort();
    const res = await promise;
    assert.equal(res.status, 499);
    assert.deepEqual(calls, [], "aborted client must not spill over to fallback");
  } finally {
    releaseHolder();
  }
});

test("all targets saturated returns 429 concurrency_limited instead of 503", async () => {
  const p1 = "omlx-all-full-1";
  const p2 = "omlx-all-full-2";
  const c1 = await seedConnection(p1, "c1", 1);
  const c2 = await seedConnection(p2, "c2", 1);
  const r1 = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: p1, accountKey: c1 }),
    { maxConcurrency: 1 }
  );
  const r2 = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: p2, accountKey: c2 }),
    { maxConcurrency: 1 }
  );

  try {
    const combo = {
      name: "all-saturated-combo",
      strategy: "priority",
      models: [`${p1}/m1`, `${p2}/m2`],
      config: { maxRetries: 0, queueDepth: 0 },
    };
    const res = await handleComboChat({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo,
      handleSingleModel: async () => okResponse(),
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    assert.equal(res.status, 429);
    const body = await res.json();
    assert.equal(body.error?.code, "concurrency_limited");
  } finally {
    r1();
    r2();
  }
});

test("adoptable permit transfers cleanly to acquireAccountQueueGates without double-counting", async () => {
  const localProvider = "omlx-adopt-test";
  const localConn = await seedConnection(localProvider, "local", 1);
  const localKey = semaphore.buildAccountSemaphoreKey({
    provider: localProvider,
    accountKey: localConn,
  });

  const combo = {
    name: "adopt-permit-combo",
    strategy: "priority",
    models: [`${localProvider}/m1`],
    config: { maxRetries: 0, queueDepth: 0 },
  };

  let runningInsidePipeline = 0;
  let adoptedRelease: (() => void) | null = null;

  const res = await handleComboChat({
    body: { messages: [{ role: "user", content: "hi" }] },
    combo,
    handleSingleModel: async () => {
      // Mimic executeProviderRequest calling acquireAccountQueueGates for the same account key.
      const release = await acquireAccountQueueGates(
        [{ key: localKey, maxConcurrency: 1 }],
        { timeoutMs: 500, maxQueueSize: 0 },
        localKey
      );
      runningInsidePipeline = semaphore.getStats()[localKey]?.running ?? 0;
      adoptedRelease = release;
      return okResponse();
    },
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: null,
    allCombos: [combo],
  });

  assert.equal(res.status, 200);
  assert.equal(runningInsidePipeline, 1, "adopted permit must not double-count running slots");
  // Simulate streaming response still holding the adopted permit after handleComboChat returns.
  assert.equal(
    semaphore.getStats()[localKey]?.running,
    1,
    "adopted permit stays held by executeProviderRequest until stream settles"
  );
  adoptedRelease!();
  assert.equal(
    semaphore.getStats()[localKey]?.running ?? 0,
    0,
    "slot cleanly released after finalize"
  );
});

test("multi-connection dynamic provider fills all capped accounts before spilling to next target", async () => {
  const localProvider = "omlx-multi-conn";
  const cloudProvider = "cloud-multi-conn";
  await seedConnection(localProvider, "gpu-1", 1);
  await seedConnection(localProvider, "gpu-2", 1);
  await seedConnection(cloudProvider, "cloud", null);

  const localGate = Promise.withResolvers<void>();
  let localInFlight = 0;
  const served: string[] = [];

  const combo = {
    name: "multi-conn-spill",
    strategy: "priority",
    models: [`${localProvider}/m-local`, `${cloudProvider}/m-cloud`],
    config: { maxRetries: 0, queueDepth: 0 },
  };

  const dispatch = () =>
    handleComboChat({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo,
      handleSingleModel: async (_body, modelStr) => {
        served.push(modelStr);
        if (modelStr.startsWith(`${localProvider}/`)) {
          localInFlight++;
          await localGate.promise;
          localInFlight--;
        }
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });

  const reqs = [dispatch(), dispatch(), dispatch()];
  await waitUntil(() => localInFlight === 2 && served.includes(`${cloudProvider}/m-cloud`));
  assert.equal(served.filter((m) => m.startsWith(`${localProvider}/`)).length, 2);
  assert.equal(served.filter((m) => m.startsWith(`${cloudProvider}/`)).length, 1);

  localGate.resolve();
  const responses = await Promise.all(reqs);
  assert.ok(responses.every((r) => r.status === 200));
});

test("expired fallback pin is not released prematurely while higher-priority primary is at max_concurrent", async () => {
  const primaryProvider = "omlx-pin-hold-pri";
  const fallbackProvider = "cloud-pin-hold-bak";
  const priConn = await seedConnection(primaryProvider, "primary", 1);
  await seedConnection(fallbackProvider, "fallback", null);

  const releasePrimary = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: primaryProvider, accountKey: priConn }),
    { maxConcurrency: 1 }
  );

  const combo = {
    name: "pin-hold-when-primary-saturated",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${primaryProvider}/m1`, `${fallbackProvider}/m2`],
    config: {},
  };

  try {
    const calls: string[] = [];
    const res = await tryPinnedModelDispatch({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo,
      pinnedModel: `${fallbackProvider}/m2`,
      pinnedModelUsedAtMs: Date.now() - 30 * 60_000, // expired cache
      allCombos: [combo],
      config: resolveComboSetupConfig(combo, {}),
      clientRequestedStream: false,
      handleSingleModelWithTimeout: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      log: createLog().log,
    });
    assert.ok(res, "must keep fallback pin while primary is concurrency-saturated");
    assert.deepEqual(calls, [`${fallbackProvider}/m2`]);
  } finally {
    releasePrimary();
  }
});

test("fast acquisition clamps to a stricter active gate limit instead of raising it", async () => {
  const key = semaphore.buildAccountSemaphoreKey({
    provider: "strict-clamp-prov",
    accountKey: "conn-strict",
  });
  const releaseHolder = await semaphore.acquire(key, { maxConcurrency: 1 });
  let queuedAdmitted = false;
  const queuedPromise = semaphore
    .acquire(key, { maxConcurrency: 1, timeoutMs: 2000 })
    .then((release) => {
      queuedAdmitted = true;
      return release;
    });

  try {
    await waitUntil(() => semaphore.getStats()[key]?.queued === 1);

    // Candidate reports cap=3, but active gate is stricter (maxConcurrency=1).
    const res = await acquireTargetConcurrencyTurn({
      targetExecutionKey: "ek-strict",
      candidates: [{ connectionId: "conn-strict", provider: "strict-clamp-prov", key, cap: 3 }],
      queueDepth: 0,
      queueTimeoutMs: 500,
      deadline: Date.now() + 500,
    });

    assert.equal(res.kind, "saturated");
    assert.equal(
      semaphore.getStats()[key]?.maxConcurrency,
      1,
      "must not raise stricter gate limit"
    );
    assert.equal(queuedAdmitted, false, "must not admit queued waiter above stricter limit");
  } finally {
    releaseHolder();
    const releaseQueued = await queuedPromise;
    releaseQueued();
  }
});

test("cooling uncapped connection does not disable spillover for a saturated capped sibling", async () => {
  const localProvider = "omlx-cooling-uncapped";
  const cloudProvider = "cloud-cooling-uncapped";
  const coolingUncapped = await seedConnection(localProvider, "uncapped-cooling", null);
  await updateProviderConnection(coolingUncapped, {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  const cappedConn = await seedConnection(localProvider, "capped-busy", 1);
  await seedConnection(cloudProvider, "cloud-fallback", null);

  // Without transient rate-limit allowance, only cappedConn is eligible -> gated.
  const gatedPool = await resolveTargetConcurrencyCandidates({
    provider: localProvider,
    model: "m1",
    allowRateLimitedConnection: false,
  });
  assert.equal(gatedPool.gated, true);
  if (gatedPool.gated) {
    assert.deepEqual(
      gatedPool.candidates.map((c) => c.connectionId),
      [cappedConn]
    );
  }

  // With transient rate-limit allowance, the cooling uncapped connection is selectable -> ungated.
  const ungatedPool = await resolveTargetConcurrencyCandidates({
    provider: localProvider,
    model: "m1",
    allowRateLimitedConnection: true,
  });
  assert.equal(ungatedPool.gated, false);

  // End-to-end: when cappedConn is occupied, request spills over to cloudProvider.
  const releaseCapped = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: localProvider, accountKey: cappedConn }),
    { maxConcurrency: 1 }
  );
  try {
    const calls: string[] = [];
    const combo = {
      name: "cooling-uncapped-spill",
      strategy: "priority",
      models: [`${localProvider}/m1`, `${cloudProvider}/m2`],
      config: { maxRetries: 0, queueDepth: 0 },
    };
    const res = await handleComboChat({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo,
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: null,
      allCombos: [combo],
    });
    assert.equal(res.status, 200);
    assert.deepEqual(calls, [`${cloudProvider}/m2`]);
  } finally {
    releaseCapped();
  }
});

test("expired fallback pin is not released when primary's only free connection is model-locked", async () => {
  const primaryProvider = "omlx-lock-pin-pri";
  const fallbackProvider = "cloud-lock-pin-bak";
  const lockedConn = await seedConnection(primaryProvider, "locked-free", 1);
  const fullConn = await seedConnection(primaryProvider, "unlocked-full", 1);
  await seedConnection(fallbackProvider, "fallback", null);

  // lockedConn has a free slot but is model-locked for m1; fullConn can serve m1 but is occupied.
  lockModel(primaryProvider, lockedConn, "m1", "rate_limit", 60_000);
  const releaseFull = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: primaryProvider, accountKey: fullConn }),
    { maxConcurrency: 1 }
  );

  const combo = {
    name: "pin-hold-model-locked-sibling",
    strategy: "priority",
    context_cache_protection: true,
    models: [`${primaryProvider}/m1`, `${fallbackProvider}/m2`],
    config: {},
  };

  try {
    const calls: string[] = [];
    const res = await tryPinnedModelDispatch({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo,
      pinnedModel: `${fallbackProvider}/m2`,
      pinnedModelUsedAtMs: Date.now() - 30 * 60_000,
      allCombos: [combo],
      config: resolveComboSetupConfig(combo, {}),
      clientRequestedStream: false,
      handleSingleModelWithTimeout: async (_body, modelStr) => {
        calls.push(modelStr);
        return okResponse(modelStr);
      },
      log: createLog().log,
    });
    assert.ok(res, "must keep fallback pin when every unlocked primary connection is full");
    assert.deepEqual(calls, [`${fallbackProvider}/m2`]);
  } finally {
    releaseFull();
  }
});

test("saturated pinned account-queue target does not wait a second time in post-loop accountQueueSkips", async () => {
  const aqProvider = "aq-pin-no-double-wait";
  __setAccountQueuePoliciesForTests({ [aqProvider]: { maxWaitMs: 5000, maxDepth: 10 } });
  const connId = await seedConnection(aqProvider, "aq-conn", 1);

  const combo = {
    name: "aq-pinned-single-wait",
    strategy: "priority",
    context_cache_protection: true,
    models: [
      {
        id: "t1",
        kind: "model",
        providerId: aqProvider,
        model: `${aqProvider}/m1`,
        connectionId: connId,
      },
    ],
    config: { maxRetries: 0, queueDepth: 0, queueTimeoutMs: 60 },
  };
  const sessionId = "sess-aq-no-double-wait";

  // Turn 1: pin session to aqProvider/m1.
  const turn1 = await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 1" }] },
    combo,
    relayOptions: { sessionId },
    handleSingleModel: async () => okResponse(),
    isModelAvailable: async () => true,
    log: createLog().log,
    settings: { resilienceSettings: { requestQueue: { maxWaitMs: 5000, maxQueueDepth: 10 } } },
    allCombos: [combo],
  });
  assert.equal(turn1.status, 200);

  // Occupy connId; Turn 2 must wait ~60ms (queueTimeoutMs) and return 429 without a second 5000ms wait.
  const releaseHolder = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider: aqProvider, accountKey: connId }),
    { maxConcurrency: 1 }
  );
  try {
    const startedAt = Date.now();
    const turn2 = await handleComboChat({
      body: { messages: [{ role: "user", content: "turn 2" }] },
      combo,
      relayOptions: { sessionId },
      handleSingleModel: async () => okResponse(),
      isModelAvailable: async () => true,
      log: createLog().log,
      settings: { resilienceSettings: { requestQueue: { maxWaitMs: 5000, maxQueueDepth: 10 } } },
      allCombos: [combo],
    });
    const elapsedMs = Date.now() - startedAt;
    assert.equal(turn2.status, 429);
    const body = await turn2.json();
    assert.equal(body.error?.code, "concurrency_limited");
    assert.ok(elapsedMs >= 45, `should wait ~queueTimeoutMs (elapsed=${elapsedMs}ms)`);
    assert.ok(
      elapsedMs < 500,
      `must not enter a second requestQueue.maxWaitMs wait (elapsed=${elapsedMs}ms)`
    );
  } finally {
    releaseHolder();
  }
});

test("credential selection aligns with the reserved concurrency turn instead of picking a full sibling", async () => {
  const provider = "align-turn-prov";
  const connA = await createProviderConnection({
    provider,
    authType: "apikey",
    name: "prio-1-full",
    apiKey: "sk-align-a",
    isActive: true,
    testStatus: "active",
    priority: 1,
    maxConcurrent: 1,
    providerSpecificData: {},
  });
  const connB = await createProviderConnection({
    provider,
    authType: "apikey",
    name: "prio-2-open",
    apiKey: "sk-align-b",
    isActive: true,
    testStatus: "active",
    priority: 2,
    maxConcurrent: 1,
    providerSpecificData: {},
  });
  invalidateDbCache();

  const keyA = semaphore.buildAccountSemaphoreKey({ provider, accountKey: String(connA.id) });
  const keyB = semaphore.buildAccountSemaphoreKey({ provider, accountKey: String(connB.id) });
  const releaseA = await semaphore.acquire(keyA, { maxConcurrency: 1 });

  try {
    const acquired = await acquireTargetConcurrencyTurn({
      targetExecutionKey: "ek-align",
      candidates: [
        { connectionId: String(connA.id), provider, key: keyA, cap: 1 },
        { connectionId: String(connB.id), provider, key: keyB, cap: 1 },
      ],
      queueDepth: 0,
      queueTimeoutMs: 500,
      deadline: Date.now() + 500,
    });
    assert.equal(acquired.kind, "acquired");
    if (acquired.kind !== "acquired") return;

    try {
      // Both connA and connB now have running=1, yet credential selection inside the turn
      // must pick connB (whose permit we hold) rather than falling back to priority-1 connA.
      const selected = await dispatchWithAccountQueueTurn(acquired.turn, "ek-align", async () => {
        const creds = await auth.getProviderCredentials(provider);
        assert.equal(creds?.connectionId, String(connB.id));
        const releaseAdopted = await acquireAccountQueueGates(
          [{ key: keyB, maxConcurrency: 1 }],
          { timeoutMs: 200, maxQueueSize: 0 },
          keyB
        );
        assert.equal(semaphore.getStats()[keyB]?.running, 1);
        releaseAdopted();
        return creds;
      });
      assert.equal(selected?.connectionId, String(connB.id));
    } finally {
      acquired.turn.dispose();
    }
  } finally {
    releaseA();
  }
});

test("acquireAccountQueueGates releases an unused reservation if dispatch selects a different account", async () => {
  const provider = "mismatch-release-prov";
  const keyA = semaphore.buildAccountSemaphoreKey({ provider, accountKey: "conn-a" });
  const keyB = semaphore.buildAccountSemaphoreKey({ provider, accountKey: "conn-b" });

  const acquired = await acquireTargetConcurrencyTurn({
    targetExecutionKey: "ek-mismatch",
    candidates: [{ connectionId: "conn-b", provider, key: keyB, cap: 1 }],
    queueDepth: 0,
    queueTimeoutMs: 500,
    deadline: Date.now() + 500,
  });
  assert.equal(acquired.kind, "acquired");
  if (acquired.kind !== "acquired") return;

  try {
    await dispatchWithAccountQueueTurn(acquired.turn, "ek-mismatch", async () => {
      assert.equal(semaphore.getStats()[keyB]?.running, 1);
      // Suppose an affinity pin / lease dispatched on conn-a instead of reserved conn-b.
      const releaseA = await acquireAccountQueueGates(
        [{ key: keyA, maxConcurrency: 1 }],
        { timeoutMs: 200, maxQueueSize: 0 },
        keyA
      );
      assert.equal(
        semaphore.getStats()[keyB]?.running ?? 0,
        0,
        "unused reservation on conn-b must be released immediately"
      );
      assert.equal(semaphore.getStats()[keyA]?.running, 1);
      releaseA();
    });
  } finally {
    acquired.turn.dispose();
  }
});

test("resolveTargetConcurrencyCandidates excludes model-locked, cooling, terminal, inactive, and disallowed explicit connections", async () => {
  const provider = "explicit-elig-prov";
  const model = "gpt-5";
  const connId = await seedConnection(provider, "explicit-conn", 1);

  const baseline = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    allowRateLimitedConnection: false,
  });
  assert.equal(baseline.gated, true);

  // API-key restriction excludes explicit connection.
  const disallowed = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    apiKeyAllowedConnections: ["other-conn"],
    allowRateLimitedConnection: false,
  });
  assert.equal(disallowed.gated, false);

  // Model-locked explicit connection is not gated.
  lockModel(provider, connId, model, "model_locked_429", 60_000);
  try {
    const locked = await resolveTargetConcurrencyCandidates({
      provider,
      connectionId: connId,
      model,
      allowRateLimitedConnection: false,
    });
    assert.equal(locked.gated, false);
  } finally {
    clearAllModelLockouts();
  }

  // Rate-limited / cooling explicit connection is excluded unless allowRateLimitedConnection is true.
  await updateProviderConnection(connId, {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  invalidateDbCache();
  const coolingDenied = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    allowRateLimitedConnection: false,
  });
  assert.equal(coolingDenied.gated, false);
  const coolingAllowed = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    allowRateLimitedConnection: true,
  });
  assert.equal(coolingAllowed.gated, true);

  // Terminal / inactive explicit connection is excluded even when allowRateLimitedConnection is true.
  await updateProviderConnection(connId, {
    rateLimitedUntil: null,
    testStatus: "credits_exhausted",
  });
  invalidateDbCache();
  const terminal = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    allowRateLimitedConnection: true,
  });
  assert.equal(terminal.gated, false);

  await updateProviderConnection(connId, {
    testStatus: "active",
    isActive: false,
  });
  invalidateDbCache();
  const inactive = await resolveTargetConcurrencyCandidates({
    provider,
    connectionId: connId,
    model,
    allowRateLimitedConnection: true,
  });
  assert.equal(inactive.gated, false);
});

test("pinned explicit connection that is model-locked and full does not wait for queueTimeoutMs before falling back", async () => {
  const providerA = "pinned-locked-exp-a";
  const providerB = "pinned-locked-exp-b";
  const connA = await seedConnection(providerA, "a1", 1);
  const connB = await seedConnection(providerB, "b1", 2);
  const sessionId = "sess-pinned-locked-explicit";

  const combo = {
    id: "combo-pinned-locked-explicit",
    name: "combo-pinned-locked-explicit",
    strategy: "priority",
    context_cache_protection: true,
    config: { queueDepth: 0, queueTimeoutMs: 2_000 },
    models: [
      { id: "s1", model: `${providerA}/m1`, connectionId: connA },
      { id: "s2", model: `${providerB}/m2`, connectionId: connB },
    ],
  };

  // Turn 1: establish context-cache pin on explicit connA.
  const first = await handleComboChat({
    body: { messages: [{ role: "user", content: "turn 1" }] },
    combo,
    log: createLog().log,
    sessionId,
    handleSingleModel: async (_body, modelStr) => okResponse(`via:${modelStr}`),
  });
  assert.equal(first.status, 200);

  // Occupy connA's sole concurrency slot AND model-lock m1 on connA.
  const keyA = semaphore.buildAccountSemaphoreKey({ provider: providerA, accountKey: connA });
  const releaseA = await semaphore.acquire(keyA, { maxConcurrency: 1, failFast: true });
  lockModel(providerA, connA, "m1", "model_locked_429", 60_000);
  try {
    const dispatched: string[] = [];
    const startedAt = Date.now();
    const second = await handleComboChat({
      body: { messages: [{ role: "user", content: "turn 2" }] },
      combo,
      log: createLog().log,
      sessionId,
      isModelAvailable: async (modelStr) => modelStr !== `${providerA}/m1`,
      handleSingleModel: async (_body, modelStr) => {
        dispatched.push(modelStr);
        if (modelStr === `${providerA}/m1`) {
          return new Response(JSON.stringify({ error: { message: "model locked" } }), {
            status: 429,
            headers: { "content-type": "application/json" },
          });
        }
        return okResponse(`via:${modelStr}`);
      },
    });
    const elapsedMs = Date.now() - startedAt;

    assert.equal(second.status, 200);
    const json = (await second.json()) as { choices: Array<{ message: { content: string } }> };
    assert.equal(json.choices[0].message.content, `via:${providerB}/m2`);
    assert.ok(
      elapsedMs < 800,
      `expected immediate fallback without waiting queueTimeoutMs (2000ms), took ${elapsedMs}ms`
    );
    assert.ok(dispatched.includes(`${providerB}/m2`));
  } finally {
    clearAllModelLockouts();
    releaseA();
  }
});

test("filterFreshSessionAdmission excludes the request's own held AccountQueueTurn permit", async () => {
  const provider = "fresh-turn-prov";
  const connId = await seedConnection(provider, "c1", 3);
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: connId });
  const connView = {
    id: connId,
    provider,
    maxConcurrent: 3,
    rateLimitOverrides: { maxConcurrent: 3, newSessionMaxConcurrent: 1 },
  } as unknown as Parameters<typeof filterFreshSessionAdmission>[0][number];

  const acquired = await acquireTargetConcurrencyTurn({
    targetExecutionKey: "ek-fresh",
    candidates: [{ connectionId: connId, provider, key, cap: 3 }],
    queueDepth: 0,
    queueTimeoutMs: 500,
    deadline: Date.now() + 500,
  });
  assert.equal(acquired.kind, "acquired");
  if (acquired.kind !== "acquired") return;

  try {
    await dispatchWithAccountQueueTurn(acquired.turn, "ek-fresh", async () => {
      // Only our own permit is running (running=1); newSessionMaxConcurrent=1 must admit.
      const admitted = await filterFreshSessionAdmission(
        [connView],
        provider,
        { forcedConnectionId: connId, comboExpandedConnection: true },
        0
      );
      assert.equal(admitted.length, 1);

      // With another concurrent caller also running (running=2), fresh admission must reject.
      const releaseOther = await semaphore.acquire(key, { maxConcurrency: 3, failFast: true });
      try {
        const rejected = await filterFreshSessionAdmission(
          [connView],
          provider,
          { forcedConnectionId: connId, comboExpandedConnection: true },
          0
        );
        assert.equal(rejected.length, 0);
      } finally {
        releaseOther();
      }
    });
  } finally {
    acquired.turn.dispose();
  }
});

test("dynamic account-queue target preserves executor-level account queue instead of pre-skipping to 429", async () => {
  const provider = "dyn-acct-queue-prov";
  const connId = await seedConnection(provider, "q1", 1);
  __setAccountQueuePoliciesForTests({
    [provider]: { maxConcurrent: 1, maxQueueSize: 5, maxWaitMs: 500 },
  });
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: connId });
  const release = await semaphore.acquire(key, { maxConcurrency: 1, failFast: true });
  try {
    const dispatched: string[] = [];
    const res = await handleComboChat({
      body: { messages: [{ role: "user", content: "dynamic kimi queue" }] },
      combo: {
        id: "combo-dyn-acct-queue",
        name: "combo-dyn-acct-queue",
        strategy: "priority",
        config: { queueDepth: 0, queueTimeoutMs: 200 },
        models: [`${provider}/m1`],
      },
      log: createLog().log,
      handleSingleModel: async (_body, modelStr) => {
        dispatched.push(modelStr);
        return okResponse(`via:${modelStr}`);
      },
    });
    assert.equal(res.status, 200);
    assert.deepEqual(dispatched, [`${provider}/m1`]);
  } finally {
    __setAccountQueuePoliciesForTests(null);
    release();
  }
});

test("uncapped sibling with cached quota exhaustion does not disable spillover for a saturated capped sibling", async () => {
  const providerA = "quota-exh-spill-a";
  const providerB = "quota-exh-spill-b";
  const cappedId = await seedConnection(providerA, "capped", 1);
  const uncappedExhaustedId = await seedConnection(providerA, "uncapped-exhausted", null);
  await seedConnection(providerB, "fallback", 2);

  setQuotaCache(
    uncappedExhaustedId,
    providerA,
    {
      daily: {
        used: 100,
        total: 100,
        remainingPercentage: 0,
        resetAt: new Date(Date.now() + 3_600_000).toISOString(),
      },
    },
    {},
    { complete: true }
  );
  const keyCapped = semaphore.buildAccountSemaphoreKey({
    provider: providerA,
    accountKey: cappedId,
  });
  const releaseCapped = await semaphore.acquire(keyCapped, { maxConcurrency: 1, failFast: true });
  try {
    const pool = await resolveTargetConcurrencyCandidates({
      provider: providerA,
      model: "m1",
    });
    assert.equal(pool.gated, true);
    if (pool.gated) {
      assert.deepEqual(
        pool.candidates.map((c) => c.connectionId),
        [cappedId]
      );
    }

    // Recovery mode ignores cached quota exhaustion, so the uncapped sibling re-enters the pool.
    const recoveryPool = await resolveTargetConcurrencyCandidates({
      provider: providerA,
      model: "m1",
      ignoreCachedQuotaExhaustion: true,
    });
    assert.equal(recoveryPool.gated, false);

    const dispatched: string[] = [];
    const res = await handleComboChat({
      body: { messages: [{ role: "user", content: "spill over exhausted uncapped" }] },
      combo: {
        id: "combo-quota-exh-spill",
        name: "combo-quota-exh-spill",
        strategy: "priority",
        config: { queueDepth: 0 },
        models: [`${providerA}/m1`, `${providerB}/m2`],
      },
      log: createLog().log,
      handleSingleModel: async (_body, modelStr) => {
        dispatched.push(modelStr);
        return okResponse(`via:${modelStr}`);
      },
    });
    assert.equal(res.status, 200);
    assert.deepEqual(dispatched, [`${providerB}/m2`]);
  } finally {
    clearQuotaCacheForTests();
    releaseCapped();
  }
});
