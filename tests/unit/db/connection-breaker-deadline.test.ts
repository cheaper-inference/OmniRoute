import assert from "node:assert/strict";
import test from "node:test";
import { persistedOpenDeadline } from "../../../src/lib/db/migrationRunner/connectionBreakerDeadline.ts";

test("stored deadline uses persisted policy and exponential backoff", () => {
  const options = JSON.stringify({ resetTimeout: 120_000, openCycleCount: 4 });
  assert.equal(persistedOpenDeadline(1000, options), 241_000);
});

test("stored deadline respects the configured multiplier cap", () => {
  const options = JSON.stringify({
    resetTimeout: 1000,
    openCycleCount: 8,
    maxBackoffMultiplier: 4,
  });
  assert.equal(persistedOpenDeadline(1000, options), 5000);
});

test("stored failure-kind timing replaces the default base interval", () => {
  const options = JSON.stringify({
    resetTimeout: 1000,
    lastFailureKind: "transient",
    cooldownByKind: { transient: 2000 },
    openCycleCount: 4,
  });
  assert.equal(persistedOpenDeadline(1000, options), 5000);
});

test("a stored zero interval stays zero", () => {
  const options = JSON.stringify({
    lastFailureKind: "transient",
    cooldownByKind: { transient: 0 },
    openCycleCount: 4,
  });
  assert.equal(persistedOpenDeadline(1000, options), 1000);
});

test("missing or unreadable timing uses persisted-reader defaults", () => {
  assert.equal(persistedOpenDeadline(1000, null), 31_000);
  assert.equal(persistedOpenDeadline(1000, "not-json"), 31_000);
  assert.equal(persistedOpenDeadline(null, null), 0);
});
