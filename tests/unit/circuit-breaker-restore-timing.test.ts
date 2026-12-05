/**
 * A breaker restored from SQLite must keep the timing it was configured with.
 *
 * The write path (recordProviderFailure -> configureProviderBreaker) builds the breaker with the
 * provider profile's threshold, reset timeout, backoff and per-kind cooldowns, and persists it.
 * After a restart the readers (isProviderInCooldown, findOpenCircuitBreaker,
 * recordProviderSuccess) call getCircuitBreaker(name) with no options. The restore used to bring
 * back only the state and counters, so an OPEN breaker fell back to the 30s default reset and
 * the default backoff: it re-probed too early (or held too long) until a new failure
 * reconfigured it, which an OPEN breaker never records.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cb-restore-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { CircuitBreaker, getCircuitBreaker, resetAllCircuitBreakers, STATE } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { saveCircuitBreakerState } = await import("../../src/lib/db/domainState.ts");

test.after(() => {
  resetAllCircuitBreakers();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const uniqueName = (suffix: string) =>
  `cb-restore-${suffix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;

const PROFILE = {
  failureThreshold: 3,
  resetTimeout: 60_000,
  maxBackoffMultiplier: 8,
  backoffEscalationCount: 2,
  degradationThreshold: 2,
  cooldownByKind: { quota_exhausted: 3_600_000 },
};

function openWith(name: string, kind?: "quota_exhausted") {
  const breaker = getCircuitBreaker(name, PROFILE);
  for (let i = 0; i < PROFILE.failureThreshold; i++) breaker._onFailure(kind);
  assert.equal(breaker.state, STATE.OPEN);
  return breaker;
}

test("a restored OPEN breaker keeps its configured reset timeout and backoff", () => {
  const name = uniqueName("timing");
  const live = openWith(name);
  live.openCycleCount = 4; // escalated: 60s * 2^(4-2) = 240s
  live._persistToDb();
  const before = live.getStatus().effectiveResetTimeout;

  // A restart: a fresh instance built from the row, with no options, like the readers do.
  const restored = new CircuitBreaker(name);

  assert.equal(before, 240_000);
  assert.equal(restored.state, STATE.OPEN);
  assert.equal(restored.failureThreshold, PROFILE.failureThreshold);
  assert.equal(restored.resetTimeout, PROFILE.resetTimeout);
  assert.equal(restored.maxBackoffMultiplier, PROFILE.maxBackoffMultiplier);
  assert.equal(restored.backoffEscalationCount, PROFILE.backoffEscalationCount);
  assert.equal(restored.degradationThreshold, PROFILE.degradationThreshold);
  assert.equal(restored.getStatus().effectiveResetTimeout, before);
  assert.equal(restored.canExecute(), false, "still OPEN well inside the escalated window");
});

test("a restored breaker keeps its per-kind cooldown", () => {
  const name = uniqueName("kind");
  openWith(name, "quota_exhausted");

  const restored = new CircuitBreaker(name);

  assert.equal(restored.lastFailureKind, "quota_exhausted");
  assert.ok(
    restored.getRetryAfterMs() > 30 * 60_000,
    `quota_exhausted should hold for about an hour, got ${restored.getRetryAfterMs()}ms`
  );
});

test("options passed to the constructor still win over the restored row", () => {
  const name = uniqueName("explicit");
  openWith(name);

  const restored = new CircuitBreaker(name, { resetTimeout: 5_000, failureThreshold: 9 });

  assert.equal(restored.resetTimeout, 5_000);
  assert.equal(restored.failureThreshold, 9);
  assert.equal(restored.maxBackoffMultiplier, PROFILE.maxBackoffMultiplier);
});

test("a row written before these fields existed restores with the defaults", () => {
  const name = uniqueName("legacy");
  // The options the writer persisted before this change: no backoff, degradation or cooldowns.
  saveCircuitBreakerState(name, {
    state: STATE.CLOSED,
    failureCount: 1,
    lastFailureTime: Date.now(),
    options: {
      failureThreshold: 5,
      resetTimeout: 30_000,
      halfOpenRequests: 1,
      lastFailureKind: null,
      openCycleCount: 0,
      kindFailureCounts: {},
    },
  });

  const restored = new CircuitBreaker(name);

  assert.equal(restored.resetTimeout, 30_000);
  assert.equal(restored.failureThreshold, 5);
  assert.equal(restored.maxBackoffMultiplier, 16);
  assert.equal(restored.backoffEscalationCount, 3);
  assert.equal(restored.degradationThreshold, 3);
  assert.deepEqual(restored.cooldownByKind, {});
  assert.equal(restored.failureCount, 1);
});
