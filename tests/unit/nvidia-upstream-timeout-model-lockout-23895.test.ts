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
    apiKey: "sk-nvidia-23895",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });

  const originalNow = Date.now;
  let fakeNow = originalNow();
  Date.now = () => fakeNow;
  try {
    const first = await auth.markAccountUnavailable(
      conn.id,
      504,
      timeoutResult().error,
      PROVIDER,
      DEAD_MODEL
    );
    assert.equal(first.shouldFallback, true);

    const afterFirst = await providersDb.getProviderConnectionById(conn.id);
    assert.equal(afterFirst?.testStatus, "active", "connection stays active for sibling models");
    assert.equal(afterFirst?.rateLimitedUntil ?? null, null, "no connection-wide cooldown");

    const firstLock = fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL);
    assert.ok(firstLock, "the timed-out model has an active lockout");
    assert.equal(firstLock.failureCount, 1);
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
    await auth.markAccountUnavailable(conn.id, 504, timeoutResult().error, PROVIDER, DEAD_MODEL);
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
