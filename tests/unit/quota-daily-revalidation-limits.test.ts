import assert from "node:assert/strict";
import test from "node:test";

import {
  selectDailyRevalidations,
  MAX_DAILY_REVALIDATIONS_PER_SWEEP,
  DAILY_REVALIDATION_MIN_REMAINING_MS,
} from "../../open-sse/services/quotaDailyRevalidation.ts";

const now = Date.UTC(2026, 0, 10);
function candidate(age: number) {
  return {
    provider: "sample",
    connectionId: "connection-" + age,
    model: "sample-model",
    lockedAt: now - age * 1000,
    until: now + DAILY_REVALIDATION_MIN_REMAINING_MS,
  };
}

test("a zero, negative or NaN sweep limit selects no locks even when several are due", () => {
  const due = [candidate(1), candidate(2), candidate(3)];
  for (const limit of [0, -1, NaN]) {
    assert.deepEqual(selectDailyRevalidations(due, now, limit), [], String(limit));
  }
});

test("the default sweep fills its slots with the oldest eligible locks without reordering input", () => {
  const count = MAX_DAILY_REVALIDATIONS_PER_SWEEP + 1;
  const due = Array.from({ length: count }, (_, i) => candidate(i + 1));
  const expiring = {
    ...candidate(count + 1),
    until: now + DAILY_REVALIDATION_MIN_REMAINING_MS - 1,
  };
  const input = [expiring, ...due];
  const original = structuredClone(input);
  assert.deepEqual(selectDailyRevalidations(input, now), due.slice(1).reverse());
  assert.deepEqual(input, original);
});
