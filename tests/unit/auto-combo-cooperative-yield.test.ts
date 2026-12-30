import assert from "node:assert/strict";
import { test } from "node:test";

import { createCooperativeYieldBudget } from "../../open-sse/services/autoCombo/cooperativeYield";

test("the next time slice starts when the scheduled yield completes", async (t) => {
  let now = 100;
  t.mock.method(performance, "now", () => now);
  const budget = createCooperativeYieldBudget(10);
  now = 109;
  assert.equal(budget.yieldIfDue(), null);
  now = 110;
  const pending = budget.yieldIfDue();
  assert.ok(pending);
  now = 130;
  await pending;
  now = 139;
  assert.equal(budget.yieldIfDue(), null);
  now = 140;
  const next = budget.yieldIfDue();
  assert.ok(next);
  await next;
});

test("ensureYielded gives queued work a turn once even with an unlimited time slice", async () => {
  const budget = createCooperativeYieldBudget(Infinity);
  const turns: number[] = [];
  setImmediate(() => turns.push(1));
  assert.equal(budget.yieldIfDue(), null);
  await budget.ensureYielded();
  assert.deepEqual(turns, [1]);
  const second = setImmediate(() => turns.push(2));
  try {
    await budget.ensureYielded();
    assert.deepEqual(turns, [1]);
  } finally {
    clearImmediate(second);
  }
});
