import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cb-registry-cap-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const {
  CircuitBreaker,
  getCircuitBreaker,
  resetAllCircuitBreakers,
  __getCircuitRegistrySizeForTests,
  __hasCircuitBreakerForTests,
} = await import("../../src/shared/utils/circuitBreaker.ts");
const { loadCircuitBreakerState } = await import("../../src/lib/db/domainState.ts");

const MAX_REGISTRY_SIZE = 500;

test.after(() => {
  resetAllCircuitBreakers();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("circuit breaker registry stays bounded by MAX_REGISTRY_SIZE", () => {
  resetAllCircuitBreakers();

  // Create far more than the cap (500) of fresh CLOSED breakers.
  for (let i = 0; i < 1200; i++) {
    getCircuitBreaker(`cap-cb-${i}`);
  }

  const size = __getCircuitRegistrySizeForTests();
  assert.ok(size <= 500, `registry should be capped at 500, got ${size}`);

  resetAllCircuitBreakers();
});

test("registry cap never evicts an OPEN breaker", () => {
  resetAllCircuitBreakers();

  // Trip one breaker OPEN (failureThreshold = 1).
  const open = getCircuitBreaker("must-survive", { failureThreshold: 1 });
  open._onFailure();
  assert.equal(open.getStatus().state, "OPEN");

  // Flood with cold CLOSED breakers to force eviction.
  for (let i = 0; i < 1200; i++) {
    getCircuitBreaker(`flood-cb-${i}`);
  }

  // The OPEN breaker carries meaningful state and must not have been evicted.
  const survivor = getCircuitBreaker("must-survive");
  assert.equal(survivor.getStatus().state, "OPEN", "OPEN breaker must survive eviction");

  resetAllCircuitBreakers();
});

test("inserting past the cap does not rescan the whole registry on every insert", () => {
  resetAllCircuitBreakers();
  for (let i = 0; i < MAX_REGISTRY_SIZE; i++) {
    getCircuitBreaker(`scan-fill-${i}`);
  }
  assert.equal(__getCircuitRegistrySizeForTests(), MAX_REGISTRY_SIZE);

  // Count getStatus() calls across MAX more unique names, all inserted at the cap. Rescanning
  // the full registry for each insert costs MAX * MAX calls (250,000); the bound below is 10x
  // under that.
  const originalGetStatus = CircuitBreaker.prototype.getStatus;
  let getStatusCalls = 0;
  CircuitBreaker.prototype.getStatus = function (this: InstanceType<typeof CircuitBreaker>) {
    getStatusCalls++;
    return originalGetStatus.call(this);
  };
  try {
    for (let i = 0; i < MAX_REGISTRY_SIZE; i++) {
      getCircuitBreaker(`scan-extra-${i}`);
      assert.ok(
        __getCircuitRegistrySizeForTests() <= MAX_REGISTRY_SIZE,
        `registry above the cap after insert ${i}`
      );
    }
  } finally {
    CircuitBreaker.prototype.getStatus = originalGetStatus;
  }

  const bound = (MAX_REGISTRY_SIZE * MAX_REGISTRY_SIZE) / 10;
  assert.ok(
    getStatusCalls <= bound,
    `expected at most ${bound} getStatus() calls for ${MAX_REGISTRY_SIZE} inserts at the cap, got ${getStatusCalls}`
  );
  // Every insert still landed: the newest names are all registered.
  assert.ok(__hasCircuitBreakerForTests(`scan-extra-${MAX_REGISTRY_SIZE - 1}`));

  resetAllCircuitBreakers();
});

test("eviction removes the oldest cold breakers by lastFailureTime and deletes their rows", () => {
  resetAllCircuitBreakers();
  const base = Date.now() - 60 * 60_000;
  const lastFailureTimes = new Map<string, number>();
  // Created first = most recent failure, so creation order and lastFailureTime order disagree:
  // an eviction that followed insertion order would remove the wrong breakers.
  for (let i = 0; i < MAX_REGISTRY_SIZE - 1; i++) {
    const name = `order-cb-${i}`;
    const breaker = getCircuitBreaker(name);
    breaker.lastFailureTime = base + (MAX_REGISTRY_SIZE - i) * 1000;
    breaker._persistToDb();
    lastFailureTimes.set(name, breaker.lastFailureTime);
  }
  // A cold breaker that never failed (lastFailureTime null) counts as the oldest of all.
  const neverFailed = getCircuitBreaker("order-cb-never-failed");
  neverFailed._persistToDb();
  lastFailureTimes.set("order-cb-never-failed", 0);
  assert.equal(__getCircuitRegistrySizeForTests(), MAX_REGISTRY_SIZE);

  getCircuitBreaker("order-cb-trigger");
  assert.ok(__getCircuitRegistrySizeForTests() <= MAX_REGISTRY_SIZE);

  const evicted = [...lastFailureTimes.keys()].filter((name) => !__hasCircuitBreakerForTests(name));
  const survivors = [...lastFailureTimes.keys()].filter((name) =>
    __hasCircuitBreakerForTests(name)
  );
  assert.ok(evicted.length >= 1, "at least one cold breaker must be evicted at the cap");
  assert.ok(evicted.includes("order-cb-never-failed"), "a never-failed breaker goes first");

  const newestEvicted = Math.max(...evicted.map((name) => lastFailureTimes.get(name)!));
  const oldestSurvivor = Math.min(...survivors.map((name) => lastFailureTimes.get(name)!));
  assert.ok(
    newestEvicted < oldestSurvivor,
    `evicted a breaker (lastFailureTime ${newestEvicted}) newer than a survivor (${oldestSurvivor})`
  );

  for (const name of evicted) {
    assert.equal(loadCircuitBreakerState(name), null, `row of evicted ${name} must be deleted`);
  }
  for (const name of survivors) {
    assert.ok(loadCircuitBreakerState(name), `row of surviving ${name} must be kept`);
  }

  resetAllCircuitBreakers();
});

test("eviction keeps OPEN, HALF_OPEN, DEGRADED and failing CLOSED breakers under a 2x flood", () => {
  resetAllCircuitBreakers();

  const open = getCircuitBreaker("keep-open", { failureThreshold: 1 });
  open._onFailure();
  assert.equal(open.getStatus().state, "OPEN");

  const halfOpen = getCircuitBreaker("keep-half-open", { failureThreshold: 1, resetTimeout: 1000 });
  halfOpen._onFailure();
  halfOpen.lastFailureTime = Date.now() - 60_000;
  assert.equal(halfOpen.getStatus().state, "HALF_OPEN");

  const degraded = getCircuitBreaker("keep-degraded", { failureThreshold: 5 });
  degraded._onFailure();
  degraded._onFailure();
  degraded._onFailure();
  assert.equal(degraded.getStatus().state, "DEGRADED");

  const failingClosed = getCircuitBreaker("keep-failing-closed", { failureThreshold: 5 });
  failingClosed._onFailure();
  assert.equal(failingClosed.getStatus().state, "CLOSED");
  assert.equal(failingClosed.getStatus().failureCount, 1);

  for (let i = 0; i < 2 * MAX_REGISTRY_SIZE; i++) {
    getCircuitBreaker(`keep-flood-${i}`);
    assert.ok(
      __getCircuitRegistrySizeForTests() <= MAX_REGISTRY_SIZE,
      `registry above the cap after flood insert ${i}`
    );
  }

  for (const [name, breaker] of [
    ["keep-open", open],
    ["keep-half-open", halfOpen],
    ["keep-degraded", degraded],
    ["keep-failing-closed", failingClosed],
  ] as const) {
    assert.ok(__hasCircuitBreakerForTests(name), `${name} must not be evicted`);
    assert.equal(getCircuitBreaker(name), breaker, `${name} must be the same instance`);
  }
  assert.equal(open.getStatus().state, "OPEN");
  assert.equal(halfOpen.getStatus().state, "HALF_OPEN");
  assert.equal(degraded.getStatus().state, "DEGRADED");
  assert.equal(failingClosed.getStatus().failureCount, 1);

  resetAllCircuitBreakers();
});
