/**
 * #23895: a priority combo repeatedly selected an NVIDIA model that missed the
 * configured response-header deadline (504 / upstream_timeout) on every request.
 * The self-inflicted-timeout skip kept the blanket connection cooldown (good, the
 * NVIDIA key still served sibling models) but also suppressed the per-model lockout
 * path, so the dead model never appeared in model-cooldowns and stayed first forever.
 *
 * Passthrough/per-model-scope providers must record the timeout as an exact-model
 * escalating lockout and leave the connection healthy for sibling models; a later
 * healthy response decays that state (half-open/success recovery).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-23895-timeout-lockout-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "omniroute-23895-test-secret"; // pragma: allowlist secret

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const { parseUpstreamTimeoutMs, resolveUpstreamTimeoutLockPolicy } =
  await import("../../open-sse/services/accountFallback/upstreamTimeoutLock.ts");
const { shouldSkipConnDisable } = await import("../../open-sse/services/combo/comboPredicates.ts");

const PROVIDER = "nvidia";
const DEAD_MODEL = "minimaxai/minimax-m3.1-flash";
const HEALTHY_MODEL = "nemotron-3-ultra-550b-a55b";

function timeoutResult(model = DEAD_MODEL) {
  return {
    status: 504,
    errorType: "upstream_timeout",
    error: `Upstream request did not return response headers after 20000ms (${PROVIDER}/${model})`,
  };
}

async function resetStorage() {
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("timeout lock policy parses elapsed deadlines and honors the operator's lockout cap", () => {
  assert.equal(
    parseUpstreamTimeoutMs(
      "Upstream request did not return response headers after 20000ms (nvidia/m)"
    ),
    20_000
  );
  assert.equal(parseUpstreamTimeoutMs("Response body read timeout after 900ms"), 900);
  assert.equal(parseUpstreamTimeoutMs("Upstream service unavailable"), null);
  assert.equal(
    resolveUpstreamTimeoutLockPolicy({
      status: 503,
      provider: PROVIDER,
      errorType: "upstream_timeout",
      errorText: timeoutResult().error,
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 1_800_000,
    }),
    null,
    "non-504 statuses keep the normal model-lockout policy"
  );
  assert.equal(
    resolveUpstreamTimeoutLockPolicy({
      status: 504,
      provider: "antigravity",
      errorType: "upstream_timeout",
      errorText: timeoutResult().error,
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 1_800_000,
    }),
    null,
    "antigravity keeps its own pre-response timeout policy"
  );
  assert.deepEqual(
    resolveUpstreamTimeoutLockPolicy({
      status: 504,
      provider: PROVIDER,
      errorType: "upstream_timeout",
      errorText: "Upstream timed out",
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 1_800_000,
    }),
    {
      timeoutMs: null,
      tagged: true,
      baseCooldownMs: 3_000,
      maxCooldownMs: 120_000,
      failureWindowMs: 1_800_000,
    },
    "a tagged timeout without a parsed deadline still extends the escalation window"
  );
  assert.equal(
    resolveUpstreamTimeoutLockPolicy({
      status: 504,
      provider: PROVIDER,
      errorText: "[504]: provider body mentioned response headers after 20000ms",
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 1_800_000,
    }),
    null,
    "a provider 504 body merely containing timeout wording is not treated as OmniRoute's timeout"
  );
  assert.deepEqual(
    resolveUpstreamTimeoutLockPolicy({
      status: 504,
      provider: PROVIDER,
      errorText: `[504]: Upstream request did not return response headers after 20000ms (${PROVIDER}/${DEAD_MODEL})`,
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 60_000,
    }),
    {
      timeoutMs: 20_000,
      tagged: false,
      baseCooldownMs: 20_000,
      maxCooldownMs: 60_000,
      failureWindowMs: 60_000,
    },
    "the non-streaming own-timeout message still gets the timeout lock policy without an errorType"
  );
  assert.deepEqual(
    resolveUpstreamTimeoutLockPolicy({
      status: 504,
      provider: PROVIDER,
      errorText: timeoutResult().error,
      fallbackCooldownMs: 3_000,
      failureWindowMs: 30_000,
      maxCooldownMs: 60_000,
    }),
    {
      timeoutMs: 20_000,
      tagged: false,
      baseCooldownMs: 20_000,
      maxCooldownMs: 60_000,
      failureWindowMs: 60_000,
    },
    "the elapsed 20s deadline overrides the shorter 3s API-key transient"
  );
});

test("NVIDIA 504 upstream timeout reaches markAccountUnavailable for an exact-model lockout", () => {
  assert.equal(
    shouldSkipConnDisable(timeoutResult(), false, false, PROVIDER, DEAD_MODEL, undefined),
    false,
    "per-model-scope timeout must not skip the model-only lockout path"
  );
  assert.equal(
    shouldSkipConnDisable(timeoutResult(), false, false, PROVIDER, DEAD_MODEL, false),
    true,
    "a connection that opted out of passthrough models would only cool the connection"
  );
  assert.equal(
    shouldSkipConnDisable(timeoutResult(), false, false, "openai", "gpt-4o", undefined),
    true,
    "non-per-model providers keep the existing self-inflicted timeout skip"
  );
  assert.equal(
    shouldSkipConnDisable(timeoutResult(), false, false, PROVIDER, null, undefined),
    true,
    "without a model identity the timeout skip remains (nothing to lock per model)"
  );
});

test("NVIDIA 504 timeout locks only the dead model, escalates on repeats, and decays on success", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "nvidia-23895",
    apiKey: crypto.randomUUID(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });

  const originalNow = Date.now;
  let fakeNow = originalNow();
  Date.now = () => fakeNow;
  const markTimeout = () =>
    auth.markAccountUnavailable(conn.id, 504, timeoutResult().error, PROVIDER, DEAD_MODEL, null, {
      structuredError: { type: timeoutResult().errorType },
    });
  try {
    assert.deepEqual(await markTimeout(), { shouldFallback: false, cooldownMs: 0 });
    assert.equal(
      fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL),
      null,
      "one slow answer locks nothing"
    );

    fakeNow += 20_000;
    const first = await markTimeout();
    assert.equal(
      first.shouldFallback,
      false,
      "the second timeout in a row records the exact-model lockout but keeps the 504 answer"
    );
    assert.ok(
      first.cooldownMs >= 20_000,
      `the first timeout lock starts from the elapsed deadline, not the 3s connection transient (got ${first.cooldownMs}ms)`
    );

    const afterFirst = await providersDb.getProviderConnectionById(conn.id);
    assert.equal(afterFirst?.testStatus, "active", "connection stays active for sibling models");
    assert.equal(afterFirst?.rateLimitedUntil ?? null, null, "no connection-wide cooldown");

    const firstLock = fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL);
    assert.ok(firstLock, "the timed-out model has an active lockout");
    assert.equal(firstLock.failureCount, 1);
    assert.ok(
      firstLock.remainingMs >= 20_000,
      "the lock lasts at least as long as the 20s header deadline that just elapsed"
    );
    const listed = fallback
      .getAllModelLockouts()
      .filter((entry) => entry.connectionId === conn.id && entry.model === DEAD_MODEL);
    assert.equal(listed.length, 1, "model-cooldowns listing shows the timed-out model");
    assert.equal(listed[0].scope, "exact", "5xx timeout locks only the exact model key");
    assert.equal(listed[0].reason, "server_error");
    assert.equal(
      fallback.isModelLocked(PROVIDER, conn.id, DEAD_MODEL),
      true,
      "the dead model is locked"
    );
    assert.equal(
      fallback.isModelLocked(PROVIDER, conn.id, HEALTHY_MODEL),
      false,
      "sibling models on the same connection stay routable"
    );

    const blocked = await auth.getProviderCredentials(PROVIDER, null, null, DEAD_MODEL);
    assert.notEqual(
      (blocked as { connectionId?: string } | null)?.connectionId,
      conn.id,
      "credential selection must skip the locked model on the only connection"
    );
    const sibling = await auth.getProviderCredentials(PROVIDER, null, null, HEALTHY_MODEL);
    assert.equal(
      (sibling as { connectionId?: string } | null)?.connectionId,
      conn.id,
      "the healthy sibling model still selects the same NVIDIA connection"
    );

    // After the first lockout expires, another timeout lands inside the escalation
    // window: failureCount increments and the cooldown doubles.
    fakeNow += firstLock.remainingMs + 1;
    assert.equal(
      fallback.isModelLocked(PROVIDER, conn.id, DEAD_MODEL),
      false,
      "timer expiry makes the model probe-eligible again (half-open)"
    );
    await markTimeout();
    const secondLock = fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL);
    assert.ok(secondLock);
    assert.equal(secondLock.failureCount, 2);
    assert.ok(
      secondLock.remainingMs > firstLock.remainingMs,
      `escalated cooldown ${secondLock.remainingMs}ms must exceed the first ${firstLock.remainingMs}ms`
    );

    // A healthy response walks the failure count back down (success decay), and the
    // chat success path clearModelLock() releases the lockout immediately.
    const decayed = fallback.decayModelFailureCount(PROVIDER, conn.id, DEAD_MODEL);
    assert.equal(decayed.newFailureCount, 1);
    assert.equal(decayed.cleared, false);
    assert.equal(
      fallback.clearModelLock(PROVIDER, conn.id, DEAD_MODEL),
      true,
      "successful recovery clears the exact-model lockout"
    );
    assert.equal(fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL), null);
    assert.equal(fallback.isModelLocked(PROVIDER, conn.id, DEAD_MODEL), false);
  } finally {
    Date.now = originalNow;
  }
});

test("20s timeouts four minutes apart keep escalating up to the two-minute limit", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "nvidia-23895-spaced",
    apiKey: "sk-nvidia-23895-spaced",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });

  const FOUR_MINUTES_MS = 4 * 60 * 1000;
  const originalNow = Date.now;
  let fakeNow = originalNow();
  Date.now = () => fakeNow;
  try {
    const locks: Array<{ failureCount: number; remainingMs: number } | null> = [];
    for (let attempt = 1; attempt <= 6; attempt += 1) {
      const result = await auth.markAccountUnavailable(
        conn.id,
        504,
        timeoutResult().error,
        PROVIDER,
        DEAD_MODEL,
        null,
        { structuredError: { type: timeoutResult().errorType } }
      );
      assert.equal(result.shouldFallback, false);
      const lock = fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL);
      locks.push(lock && { failureCount: lock.failureCount, remainingMs: lock.remainingMs });
      fakeNow += FOUR_MINUTES_MS;
    }

    assert.deepEqual(
      locks.map((lock) => lock?.failureCount ?? null),
      [null, 1, 2, 3, 4, 5],
      "spaced failures stay in the escalation window instead of resetting to 1"
    );
    assert.deepEqual(
      locks.map((lock) => lock?.remainingMs ?? null),
      [null, 20_000, 40_000, 80_000, 120_000, 120_000],
      "the lock starts at the 20s deadline, doubles, and stops at two minutes"
    );
  } finally {
    Date.now = originalNow;
  }
});

async function seedNvidia(name: string, passthroughModels?: boolean) {
  const created = await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name,
    apiKey: crypto.randomUUID(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: passthroughModels === undefined ? {} : { passthroughModels },
  });
  return created.id as string;
}

const markTaggedTimeout = (connectionId: string) =>
  auth.markAccountUnavailable(
    connectionId,
    504,
    timeoutResult().error,
    PROVIDER,
    DEAD_MODEL,
    null,
    { structuredError: { type: timeoutResult().errorType } }
  );

test("one slow answer on each of two accounts does not trip the opt-in cross-key cooldown", async (t) => {
  process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED = "true";
  t.after(() => delete process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED);
  const slow = [await seedNvidia("slow-1"), await seedNvidia("slow-2")];
  const neverUsed = await seedNvidia("never-used");

  for (const id of slow) await markTaggedTimeout(id);

  assert.equal(fallback.isModelLocked(PROVIDER, neverUsed, DEAD_MODEL), false);
  for (const id of slow) assert.equal(fallback.isModelLocked(PROVIDER, id, DEAD_MODEL), false);
});

test("a timeout records nothing when the account no longer has per-model scope", async () => {
  // The request started before the operator turned passthroughModels off for this account.
  const id = await seedNvidia("opted-out-meanwhile", false);

  assert.deepEqual(await markTaggedTimeout(id), { shouldFallback: false, cooldownMs: 0 });

  const connection = await providersDb.getProviderConnectionById(id);
  assert.equal(connection?.testStatus, "active");
  assert.equal(connection?.rateLimitedUntil ?? null, null, "sibling models stay available");
});
