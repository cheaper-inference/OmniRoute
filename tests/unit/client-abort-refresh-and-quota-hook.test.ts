/**
 * Regression tests for #21276: client abort must interrupt credential refresh
 * retries, proactive refresh, executor retry backoff, and the quota-share
 * pre-hook without falling back to another URL or account, while allowing any
 * already in-flight refresh to finish safely in the background and cleaning up
 * abort listeners on settle.
 */
import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("client-abort-refresh-quota-hook");

const { BaseExecutor } = await import("../../open-sse/executors/base.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getCircuitBreakerStatus, refreshWithRetry } =
  await import("../../open-sse/services/tokenRefresh/circuitBreaker.ts");
const { admitQuotaShareRotation, runQuotaSharePreHook } =
  await import("../../open-sse/handlers/chatCore/quotaSharePreHook.ts");
const { createClientAbortError, raceClientAbort, sleepWithAbort } =
  await import("../../open-sse/utils/clientAbort.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const poolsDb = await import("../../src/lib/db/quotaPools.ts");
const modelCapsDb = await import("../../src/lib/db/quotaModelCaps.ts");
const { getQuotaStore, resetQuotaStoreSingleton } =
  await import("../../src/lib/quota/QuotaStore.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");

const silentLog = {
  debug() {},
  info() {},
  warn() {},
  error() {},
};

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const TIMED_OUT = Symbol("TIMED_OUT");

// Only ends a hang. The callers wait for a promise that the test holds back, so a caller that
// ignores the abort never settles, whatever the limit is.
const HANG_GUARD_MS = 10_000;

async function settleWithin<T>(promise: Promise<T>): Promise<T | typeof TIMED_OUT> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<typeof TIMED_OUT>((resolve) => {
        timer = setTimeout(() => resolve(TIMED_OUT), HANG_GUARD_MS);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Records what happens to the first timer that `isWait` accepts: "started", then "cut" when it is
 * cleared or "ended" when it runs. `onStart` runs right after the wait starts.
 */
function watchWait(
  t: test.TestContext,
  isWait: (ms: number | undefined) => boolean,
  onStart: () => void
): string[] {
  const events: string[] = [];
  const { setTimeout: start, clearTimeout: stop } = globalThis;
  let watched: ReturnType<typeof setTimeout> | undefined;
  t.mock.method(globalThis, "setTimeout", ((callback, ms, ...args) => {
    if (watched || !isWait(ms)) return start(callback, ms, ...args);
    events.push("started");
    queueMicrotask(onStart);
    watched = start(() => {
      events.push("ended");
      callback(...args);
    }, ms);
    return watched;
  }) as typeof setTimeout);
  t.mock.method(globalThis, "clearTimeout", ((timer) => {
    if (timer && timer === watched) events.push("cut");
    stop(timer);
  }) as typeof clearTimeout);
  return events;
}

type PreHookStructuredResult = {
  success: boolean;
  status: number;
  error?: string;
  errorCode?: string;
  response: Response;
};

class TestAbortExecutor extends BaseExecutor {
  public dispatchCount = 0;
  public refreshCount = 0;
  private readonly onDispatch: (
    url: string,
    init: RequestInit,
    attempt: number
  ) => Promise<Response>;
  private readonly onRefresh: () => Promise<Record<string, unknown> | null>;
  private readonly shouldRefresh: boolean;
  private readonly urls: string[];

  constructor(opts: {
    provider?: string;
    urls?: string[];
    shouldRefresh?: boolean;
    onRefresh?: () => Promise<Record<string, unknown> | null>;
    onDispatch?: (url: string, init: RequestInit, attempt: number) => Promise<Response>;
  }) {
    const urls = opts.urls ?? ["https://primary.example.test/v1/chat/completions"];
    super(opts.provider ?? "openai", {
      baseUrl: urls[0],
      baseUrls: urls,
      format: "openai",
      headers: {},
    });
    this.urls = urls;
    this.shouldRefresh = opts.shouldRefresh ?? false;
    this.onRefresh = opts.onRefresh ?? (async () => null);
    this.onDispatch =
      opts.onDispatch ??
      (async () =>
        new Response(JSON.stringify({ id: "ok" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }));
  }

  override getFallbackCount(): number {
    return this.urls.length;
  }

  override buildUrl(_model: string, _stream: boolean, urlIndex = 0): string {
    return this.urls[urlIndex] ?? this.urls[0];
  }

  override needsRefresh(): boolean {
    return this.shouldRefresh;
  }

  override async refreshCredentials(): Promise<Record<string, unknown> | null> {
    this.refreshCount += 1;
    return this.onRefresh();
  }

  override async dispatchRequest(url: string, init: RequestInit): Promise<Response> {
    this.dispatchCount += 1;
    return this.onDispatch(url, init, this.dispatchCount);
  }
}

test.beforeEach(async () => {
  await h.resetStorage();
  resetQuotaStoreSingleton();
  BaseExecutor.RETRY_CONFIG.delayMs = h.originalRetryDelayMs;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
});

test.afterEach(async () => {
  flushProxyLogsSync();
  BaseExecutor.RETRY_CONFIG.delayMs = h.originalRetryDelayMs;
  await h.resetStorage();
});

test.after(() => {
  flushProxyLogsSync();
  return h.cleanup();
});

// ─── 1. refreshWithRetry ────────────────────────────────────────────────────

test("refreshWithRetry: pre-aborted signal short-circuits without calling refreshFn or tripping breaker", async (t) => {
  const provider = "abort-pre-" + Math.random().toString(36).slice(2);
  const ac = new AbortController();
  ac.abort("client_gone");

  let attempts = 0;
  const timers = t.mock.method(globalThis, "setTimeout");
  const result = await refreshWithRetry(
    async () => {
      attempts += 1;
      return { accessToken: "should-not-run" };
    },
    3,
    silentLog,
    provider,
    { signal: ac.signal }
  );

  assert.equal(result, null);
  assert.equal(attempts, 0, "pre-aborted signal must not invoke refreshFn");
  assert.equal(getCircuitBreakerStatus()[provider], undefined, "abort must not record a failure");
  assert.equal(timers.mock.callCount(), 0, "pre-aborted signal must not start a wait");
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);
});

test("refreshWithRetry: abort during retry backoff wakes promptly, skips next attempt, and cleans listener", async (t) => {
  const provider = "abort-backoff-" + Math.random().toString(36).slice(2);
  const ac = new AbortController();

  let attempts = 0;
  let backoffMs = -1;
  const log = {
    debug(_scope: string, message: string) {
      backoffMs = Number(/Retry 1\/3 after (\d+)ms/.exec(message)?.[1] ?? backoffMs);
    },
    info() {},
    warn() {},
    error() {},
  };

  const backoff = watchWait(
    t,
    (ms) => ms === backoffMs,
    () => ac.abort("client_gone")
  );
  const result = await refreshWithRetry(
    async () => {
      attempts += 1;
      return null;
    },
    3,
    log,
    provider,
    { signal: ac.signal }
  );

  assert.equal(backoffMs, 1000, "the configured retry path should enter its backoff");
  assert.equal(result, null);
  assert.equal(attempts, 1, "abort during backoff must prevent attempt 2");
  assert.deepEqual(backoff, ["started", "cut"], "the client abort must cut the backoff");
  assert.equal(getCircuitBreakerStatus()[provider], undefined, "abort must not record a failure");
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);
});

test("refreshWithRetry: abort during in-flight refresh unblocks caller while background refresh finishes safely", async () => {
  const provider = "abort-inflight-" + Math.random().toString(36).slice(2);
  const ac = new AbortController();

  let attempts = 0;
  let persistedInBackground = false;
  let resolveInflight!: (value: { accessToken: string }) => void;

  const pending = refreshWithRetry(
    async () => {
      attempts += 1;
      const token = await new Promise<{ accessToken: string }>((resolve) => {
        resolveInflight = resolve;
      });
      persistedInBackground = true;
      return token;
    },
    3,
    silentLog,
    provider,
    { signal: ac.signal }
  );

  await sleep(15);
  ac.abort("client_gone");
  const outcome = await settleWithin(pending);

  try {
    assert.notEqual(outcome, TIMED_OUT, "caller must unblock promptly on abort instead of waiting");
    assert.equal(outcome, null);
    assert.equal(attempts, 1, "must not start a second attempt after abort");
    assert.equal(persistedInBackground, false, "caller must return before the refresh ends");
    assert.equal(getCircuitBreakerStatus()[provider], undefined);
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    // In-flight refresh settles later in the background so token persistence never half-writes.
    resolveInflight({ accessToken: "persisted-safely" });
  }
  await sleep(20);
  assert.equal(persistedInBackground, true);
  assert.equal(attempts, 1);
});

test("refreshWithRetry: normal completion removes abort listener without leaking", async () => {
  const provider = "abort-clean-" + Math.random().toString(36).slice(2);
  const ac = new AbortController();

  let attempts = 0;
  const result = await refreshWithRetry(
    async () => {
      attempts += 1;
      if (attempts === 1) return null;
      return { accessToken: "fresh" };
    },
    3,
    silentLog,
    provider,
    { signal: ac.signal }
  );

  assert.equal(result?.accessToken, "fresh");
  assert.equal(attempts, 2);
  assert.equal(
    getEventListeners(ac.signal, "abort").length,
    0,
    "abort listener must be removed after normal completion"
  );
});

// ─── 2. BaseExecutor.execute() ──────────────────────────────────────────────

test("BaseExecutor.execute: abort during proactive refresh unblocks without dispatching and lets refresh finish", async () => {
  const ac = new AbortController();
  let resolveRefresh!: (val: Record<string, unknown>) => void;
  let persistCompleted = false;

  const executor = new TestAbortExecutor({
    urls: [
      "https://primary.example.test/v1/chat/completions",
      "https://fallback.example.test/v1/chat/completions",
    ],
    shouldRefresh: true,
    onRefresh: async () => {
      const refreshed = await new Promise<Record<string, unknown>>((resolve) => {
        resolveRefresh = resolve;
      });
      return refreshed;
    },
  });

  const execPromise = executor.execute({
    model: "gpt-4o-mini",
    body: { model: "gpt-4o-mini", messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {
      accessToken: "stale-token",
      refreshToken: "rt-1",
      expiresAt: new Date(Date.now() - 10_000).toISOString(),
    },
    signal: ac.signal,
    log: silentLog,
    onCredentialsRefreshed: async () => {
      persistCompleted = true;
    },
  });

  await sleep(15);
  ac.abort("client_gone");

  const settled = await settleWithin(
    execPromise.then(
      () => ({ rejected: false as const, error: null }),
      (error: unknown) => ({ rejected: true as const, error })
    )
  );

  try {
    assert.notEqual(settled, TIMED_OUT, "proactive refresh must unblock promptly on abort");
    assert.equal(settled.rejected, true);
    assert.ok(settled.error instanceof Error && settled.error.name === "AbortError");
    assert.equal(persistCompleted, false, "caller must return before the refresh ends");
    assert.equal(executor.refreshCount, 1);
    assert.equal(executor.dispatchCount, 0, "aborted request must not dispatch any upstream URL");
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    // Let the in-flight refresh settle cleanly in background (no unhandled rejection).
    resolveRefresh({ accessToken: "rotated-token", refreshToken: "rt-2" });
  }
  await sleep(20);
  assert.equal(
    persistCompleted,
    true,
    "fallback onCredentialsRefreshed must still persist rotated tokens when background refresh settles"
  );
});

test("BaseExecutor.execute: pre-aborted signal skips proactive refresh and URL dispatch", async () => {
  const ac = new AbortController();
  ac.abort("already_gone");

  const executor = new TestAbortExecutor({
    urls: [
      "https://primary.example.test/v1/chat/completions",
      "https://fallback.example.test/v1/chat/completions",
    ],
    shouldRefresh: true,
    onRefresh: async () => ({ accessToken: "new-token" }),
  });

  await assert.rejects(
    executor.execute({
      model: "gpt-4o-mini",
      body: { model: "gpt-4o-mini", messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { accessToken: "stale-token", refreshToken: "rt-1" },
      signal: ac.signal,
      log: silentLog,
    }),
    (err: unknown) => err instanceof Error && err.name === "AbortError"
  );

  assert.equal(executor.refreshCount, 0);
  assert.equal(executor.dispatchCount, 0);
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);
});

test("BaseExecutor.execute: abort during 429 intra-URL backoff escapes promptly without fallback URL", async (t) => {
  const ac = new AbortController();
  BaseExecutor.RETRY_CONFIG.delayMs = 2000;

  let backoffMs = -1;
  const log = {
    debug(scope: string, message: string) {
      if (scope !== "RETRY") return;
      backoffMs = Number(/429 intra-retry 1\/.* waiting (\d+)ms/.exec(message)?.[1] ?? backoffMs);
    },
    info() {},
    warn() {},
    error() {},
  };

  const executor = new TestAbortExecutor({
    urls: [
      "https://primary.example.test/v1/chat/completions",
      "https://fallback.example.test/v1/chat/completions",
    ],
    shouldRefresh: false,
    onDispatch: async () =>
      new Response(JSON.stringify({ error: { message: "rate limited" } }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      }),
  });

  const backoff = watchWait(
    t,
    (ms) => ms === backoffMs,
    () => ac.abort("client_gone")
  );
  await assert.rejects(
    executor.execute({
      model: "gpt-4o-mini",
      body: { model: "gpt-4o-mini", messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: "sk-test" },
      signal: ac.signal,
      log,
    }),
    (err: unknown) => err instanceof Error && err.name === "AbortError"
  );

  assert.ok(backoffMs > 0, "the configured retry path should enter its backoff");
  assert.equal(
    executor.dispatchCount,
    1,
    "abort during backoff should escape without fallback or retry"
  );
  assert.deepEqual(backoff, ["started", "cut"], "the client abort must cut the backoff");
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);
});

// ─── 3. quotaSharePreHook ───────────────────────────────────────────────────

async function seedQuotaPool(connectionId: string, apiKeyId: string, model: string) {
  const pool = poolsDb.createPool({
    connectionId,
    name: `abort-pool-${connectionId}`,
    allocations: [{ apiKeyId, weight: 100, policy: "hard" }],
  });
  modelCapsDb.setModelCap({
    poolId: pool.id,
    apiKeyId,
    model,
    capValue: 10,
    capUnit: "requests",
  });
  return pool;
}

test("runQuotaSharePreHook: abort while enforceQuotaShare is pending returns 499, finalizes slot, and cleans listener", async () => {
  const connectionId = "conn-qs-abort-1";
  const apiKeyId = "key-qs-abort-1";
  const model = "gpt-5.6-luna";
  await seedQuotaPool(connectionId, apiKeyId, model);

  const store = await getQuotaStore();
  const originalPeek = store.peek.bind(store);
  let resolveUsage!: (val: number) => void;
  let usageCalls = 0;
  let usageRead = false;

  store.peek = async () => {
    usageCalls += 1;
    const used = await new Promise<number>((resolve) => {
      resolveUsage = resolve;
    });
    usageRead = true;
    return used;
  };

  const ac = new AbortController();
  let finalized = 0;

  try {
    const pending = runQuotaSharePreHook({
      apiKeyInfo: { id: apiKeyId },
      credentials: { connectionId },
      provider: "codex",
      model,
      isCombo: false,
      comboStepId: null,
      comboExecutionKey: null,
      finalizePendingRequest: () => {
        finalized += 1;
      },
      log: silentLog,
      signal: ac.signal,
    }) as Promise<PreHookStructuredResult | null>;

    await sleep(20);
    assert.equal(usageCalls, 1, "enforceQuotaShare should be awaiting the quota store");
    ac.abort("client_gone");

    const result = await settleWithin(pending);

    assert.notEqual(result, TIMED_OUT, "aborted pre-hook must not hang on QuotaStore");
    assert.ok(result, "aborted pre-hook must return a 499 result instead of failing open");
    assert.equal(result.success, false);
    assert.equal(result.status, 499);
    assert.ok(result.response instanceof Response);
    assert.equal(finalized, 1, "pending-request slot must be finalized on abort");
    assert.equal(usageRead, false, "caller must return before the quota read ends");
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    resolveUsage?.(0);
    await sleep(10);
    store.peek = originalPeek;
  }
});

test("runQuotaSharePreHook: pre-aborted signal returns 499 immediately without querying QuotaStore", async () => {
  const connectionId = "conn-qs-preabort";
  const apiKeyId = "key-qs-preabort";
  const model = "gpt-5.6-luna";
  await seedQuotaPool(connectionId, apiKeyId, model);

  const store = await getQuotaStore();
  const originalPeek = store.peek.bind(store);
  let usageCalls = 0;
  store.peek = async (...args) => {
    usageCalls += 1;
    return originalPeek(...args);
  };

  const ac = new AbortController();
  ac.abort("already_gone");
  let finalized = 0;

  try {
    const result = (await runQuotaSharePreHook({
      apiKeyInfo: { id: apiKeyId },
      credentials: { connectionId },
      provider: "codex",
      model,
      isCombo: false,
      comboStepId: null,
      comboExecutionKey: null,
      finalizePendingRequest: () => {
        finalized += 1;
      },
      log: silentLog,
      signal: ac.signal,
    })) as PreHookStructuredResult | null;

    assert.ok(result);
    assert.equal(result.status, 499);
    assert.equal(finalized, 1);
    assert.equal(usageCalls, 0, "pre-aborted signal must not query QuotaStore");
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    store.peek = originalPeek;
  }
});

test("runQuotaSharePreHook & admitQuotaShareRotation: live signal preserves normal allow and removes listeners", async () => {
  const connectionId = "conn-qs-normal";
  const apiKeyId = "key-qs-normal";
  const model = "gpt-5.6-luna";
  await seedQuotaPool(connectionId, apiKeyId, model);

  const ac = new AbortController();
  const preHookResult = await runQuotaSharePreHook({
    apiKeyInfo: { id: apiKeyId },
    credentials: { connectionId },
    provider: "codex",
    model,
    isCombo: false,
    comboStepId: null,
    comboExecutionKey: null,
    finalizePendingRequest: () => {},
    log: silentLog,
    signal: ac.signal,
  });

  assert.equal(preHookResult, null);
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);

  const admitted = await admitQuotaShareRotation({
    apiKeyInfo: { id: apiKeyId },
    connectionId,
    provider: "codex",
    model,
    signal: ac.signal,
  });

  assert.equal(admitted, true);
  assert.equal(getEventListeners(ac.signal, "abort").length, 0);
});

test("admitQuotaShareRotation: abort while pending rejects promptly with AbortError", async () => {
  const connectionId = "conn-qs-rot-abort";
  const apiKeyId = "key-qs-rot-abort";
  const model = "gpt-5.6-luna";
  await seedQuotaPool(connectionId, apiKeyId, model);

  const store = await getQuotaStore();
  const originalPeek = store.peek.bind(store);
  let resolveUsage!: (val: number) => void;
  let usageRead = false;
  store.peek = async () => {
    const used = await new Promise<number>((resolve) => {
      resolveUsage = resolve;
    });
    usageRead = true;
    return used;
  };

  const ac = new AbortController();
  try {
    const pending = admitQuotaShareRotation({
      apiKeyInfo: { id: apiKeyId },
      connectionId,
      provider: "codex",
      model,
      signal: ac.signal,
    });

    await sleep(20);
    ac.abort("client_gone");

    const settled = await settleWithin(
      pending.then(
        () => ({ rejected: false as const, error: null }),
        (error: unknown) => ({ rejected: true as const, error })
      )
    );
    assert.notEqual(settled, TIMED_OUT, "admitQuotaShareRotation must not hang on abort");
    assert.equal(settled.rejected, true);
    assert.ok(settled.error instanceof Error && settled.error.name === "AbortError");
    assert.equal(usageRead, false, "caller must return before the quota read ends");
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    resolveUsage?.(0);
    await sleep(10);
    store.peek = originalPeek;
  }
});

// ─── 4. clientAbort utility edge cases ──────────────────────────────────────

test("clientAbort helpers: late background rejection after abort does not trigger unhandledRejection and preserves TimeoutError", async () => {
  const unhandled: unknown[] = [];
  const onUnhandled = (reason: unknown) => {
    unhandled.push(reason);
  };
  process.on("unhandledRejection", onUnhandled);

  try {
    const ac = new AbortController();
    let rejectBg!: (err: Error) => void;
    const bgPromise = new Promise<string>((_resolve, reject) => {
      rejectBg = reject;
    });

    const raced = raceClientAbort(bgPromise, ac.signal);
    ac.abort("client_gone");
    await assert.rejects(
      raced,
      (err: unknown) => err instanceof Error && err.name === "AbortError"
    );
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);

    // Late rejection of the detached background promise must be absorbed cleanly.
    rejectBg(new Error("late background failure"));
    await sleep(20);
    assert.equal(unhandled.length, 0, "background rejection after abort must not be unhandled");

    // Pre-aborted signal with TimeoutError or BodyTimeoutError preserves deadline name for 504 mapping.
    const timeoutAc = new AbortController();
    const timeoutErr = new Error("deadline reached");
    timeoutErr.name = "TimeoutError";
    timeoutAc.abort(timeoutErr);
    assert.equal(createClientAbortError(timeoutAc.signal), timeoutErr);

    const bodyTimeoutAc = new AbortController();
    const bodyTimeoutErr = new Error("body deadline reached");
    bodyTimeoutErr.name = "BodyTimeoutError";
    bodyTimeoutAc.abort(bodyTimeoutErr);
    assert.equal(createClientAbortError(bodyTimeoutAc.signal), bodyTimeoutErr);

    // sleepWithAbort removes its listener on normal expiry.
    const sleepAc = new AbortController();
    await sleepWithAbort(10, sleepAc.signal);
    assert.equal(getEventListeners(sleepAc.signal, "abort").length, 0);
  } finally {
    process.off("unhandledRejection", onUnhandled);
  }
});

test("refreshWithRetry: passive Codex synchronous abort before microtask prevents invoking refreshFn", async () => {
  const prevPassive = process.env.OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS;
  process.env.OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS = "codex";
  try {
    const ac = new AbortController();
    let invoked = 0;
    const pending = refreshWithRetry(
      async () => {
        invoked += 1;
        return { accessToken: "should-not-start" };
      },
      3,
      silentLog,
      "codex",
      { signal: ac.signal }
    );
    // Abort synchronously before the deferred Promise.resolve().then(...) callback runs.
    ac.abort("client_gone");
    const result = await pending;
    await sleep(15);

    assert.equal(result, null);
    assert.equal(
      invoked,
      0,
      "passive refresh must not start if aborted before queued callback runs"
    );
    assert.equal(getEventListeners(ac.signal, "abort").length, 0);
  } finally {
    if (prevPassive === undefined) {
      delete process.env.OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS;
    } else {
      process.env.OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS = prevPassive;
    }
  }
});

// ─── 5. End-to-end chatCore reactive 401 refresh abort ──────────────────────

test("handleChatCore parks a revoked Codex connection when the client aborts as refresh settles", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-revoked-refresh-abort",
    accessToken: "expired-access",
    refreshToken: "revoked-refresh",
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { autoFetchModels: false },
  });
  const ac = new AbortController();
  let refreshCalls = 0;
  let upstreamCalls = 0;
  globalThis.fetch = async (input) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.includes("auth.openai.com/oauth/token")) {
      refreshCalls += 1;
      return Response.json({ error: { code: "refresh_token_invalidated" } }, { status: 401 });
    }
    if (url.includes("chatgpt.com/backend-api/codex/responses")) {
      upstreamCalls += 1;
      return Response.json({ error: { message: "Unauthorized" } }, { status: 401 });
    }
    return Response.json({}, { status: 404 });
  };

  const result = await handleChatCore({
    body: { model: "gpt-5.6-luna", input: "hello", stream: true },
    modelInfo: { provider: "codex", model: "gpt-5.6-luna", extendedContext: false },
    credentials: {
      connectionId: connection.id,
      accessToken: connection.accessToken,
      refreshToken: connection.refreshToken,
      expiresAt: connection.expiresAt,
      providerSpecificData: connection.providerSpecificData,
    },
    connectionId: connection.id,
    clientRawRequest: {
      endpoint: "/v1/responses",
      headers: new Headers(),
      body: {},
      signal: ac.signal,
    },
    log: {
      ...silentLog,
      warn(scope: string, message: string) {
        if (scope === "TOKEN_REFRESH" && message.startsWith("Unrecoverable refresh error")) {
          // Let the sentinel win the promise race, then abort before chatCore resumes.
          queueMicrotask(() => queueMicrotask(() => ac.abort("client_gone")));
        }
      },
    },
  });

  assert.equal(result.status, 499);
  assert.equal(refreshCalls, 1);
  assert.equal(upstreamCalls, 1);
  const stored = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(stored?.isActive, false, "revoked connection must be inactive after client abort");
  assert.equal(stored?.testStatus, "expired");
});

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`handleChat (${mode}) reactive 401 refresh: client abort during refresh retry backoff returns 499 without retry or account fallback`, async (t) => {
    await providersDb.createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name: `codex-primary-abort-${mode}`,
      accessToken: "expired-access-primary",
      refreshToken: "refresh-token-primary",
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      isActive: true,
      testStatus: "active",
      priority: 1,
      providerSpecificData: {},
    });
    await providersDb.createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name: `codex-fallback-abort-${mode}`,
      accessToken: "valid-access-fallback",
      refreshToken: "refresh-token-fallback",
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      isActive: true,
      testStatus: "active",
      priority: 2,
      providerSpecificData: {},
    });

    const key = await h.seedApiKey();
    const ac = new AbortController();
    const upstreamTokens: string[] = [];
    let refreshCalls = 0;
    // The client leaves as soon as refreshWithRetry starts its 1000ms backoff.
    const backoff = watchWait(
      t,
      (ms) => refreshCalls === 1 && ms === 1000,
      () => ac.abort("client_gone")
    );

    globalThis.fetch = async (input, init: RequestInit = {}) => {
      const url = String(input instanceof Request ? input.url : input);
      if (/auth\.openai\.com\/oauth\/token/.test(url)) {
        refreshCalls += 1;
        // Fail attempt 1 transiently so refreshWithRetry enters its backoff.
        return new Response(JSON.stringify({ error: "temporarily_unavailable" }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
        const token = (new Headers(init.headers).get("authorization") || "").replace(
          /^Bearer\s+/i,
          ""
        );
        upstreamTokens.push(token);
        if (token === "expired-access-primary") {
          return new Response(JSON.stringify({ error: { message: "Unauthorized" } }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(JSON.stringify({ error: { message: "unexpected fallback call" } }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    };

    const req = new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key.key}`,
      },
      body: JSON.stringify({
        model: "codex/gpt-5.6-luna",
        stream,
        messages: [{ role: "user", content: `Hello ${mode}` }],
      }),
      signal: ac.signal,
    });

    const response = await h.handleChat(req);

    assert.equal(response.status, 499, `expected 499 on client abort, got ${response.status}`);
    assert.equal(refreshCalls, 1, "must not launch refresh attempt 2 after client abort");
    assert.deepEqual(
      upstreamTokens,
      ["expired-access-primary"],
      "must not fall back to the second account for an aborted request"
    );
    assert.deepEqual(backoff, ["started", "cut"], "the client abort must cut the backoff");
  });
}
