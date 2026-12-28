import assert from "node:assert/strict";
import { test } from "node:test";

import { SelfHealingManager } from "../../open-sse/services/autoCombo/selfHealing";

const minute = 60_000;

test("a repeated low score doubles the cooldown before recovery at the re-entry threshold", (t) => {
  let now = 0;
  t.mock.method(Date, "now", () => now);
  const manager = new SelfHealingManager();
  assert.equal(manager.evaluate("a", 0.2, "CLOSED").excluded, false);
  assert.equal(manager.evaluate("a", 0.19, "CLOSED").excluded, true);
  now += 5 * minute + 1;
  assert.equal(manager.isExcluded("a"), false);
  assert.equal(manager.evaluate("a", 0.1, "CLOSED").excluded, true);
  assert.equal(manager.getStatus().exclusions[0].remainingMs, 10 * minute);
  now += 9 * minute;
  assert.equal(manager.evaluate("a", 0.9, "CLOSED").excluded, true);
  now += minute + 1;
  assert.equal(manager.getStatus().exclusions[0].remainingMs, 0);
  assert.equal(manager.evaluate("a", 0.3, "CLOSED").excluded, false);
  assert.equal(manager.getStatus().exclusionCount, 0);
});

test("failed half-open probes restart the cooldown up to thirty minutes and reset the success count", (t) => {
  let now = 0;
  t.mock.method(Date, "now", () => now);
  const manager = new SelfHealingManager();
  assert.equal(manager.evaluate("a", 1, "OPEN").excluded, true);
  for (const minutes of [10, 20, 30, 30]) {
    now += minute;
    assert.equal(manager.evaluate("a", 1, "HALF_OPEN").isProbe, true);
    manager.recordProbeResult("a", false);
    assert.equal(manager.getStatus().exclusions[0].remainingMs, minutes * minute);
    assert.equal(manager.getExclusions()[0].probeCount, 0);
  }
  for (const attempt of [1, 2, 3]) {
    assert.equal(manager.evaluate("a", 1, "HALF_OPEN").isProbe, true);
    manager.recordProbeResult("a", true);
    assert.equal(manager.isExcluded("a"), attempt < 3);
  }
  manager.recordProbeResult("a", false);
  assert.deepEqual(manager.getExclusions(), []);
});

test("incident mode requires a strict majority of open breakers and resets on an empty pool", () => {
  const manager = new SelfHealingManager();
  assert.equal(manager.updateIncidentMode(["OPEN", "HALF_OPEN"]), false);
  assert.equal(manager.updateIncidentMode(["OPEN", "OPEN", "CLOSED"]), true);
  assert.equal(manager.getStatus().incidentMode, true);
  assert.equal(manager.updateIncidentMode([]), false);
  assert.equal(manager.isInIncidentMode(), false);
});
