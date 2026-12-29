import assert from "node:assert/strict";
import test from "node:test";

import { computeBurnRate, computeBurnRateFromWindow } from "@/lib/quota/burnRate";

test("computeBurnRateFromWindow distinguishes zero remaining from an unknown balance", (t) => {
  t.mock.method(Date, "now", () => 125_000);
  for (const remaining of [undefined, -1]) {
    assert.deepEqual(computeBurnRateFromWindow(50, 60_000, remaining), {
      tokensPerSecond: 50 / 60,
      timeToExhaustionMs: null,
    });
  }
  assert.deepEqual(computeBurnRateFromWindow(50, 60_000, 0), {
    tokensPerSecond: 50 / 60,
    timeToExhaustionMs: 0,
  });
});

test("computeBurnRate cannot estimate exhaustion without an increasing timestamp", () => {
  const history = [
    { ts: 2000, consumed: 0 },
    { ts: 2000, consumed: 10 },
    { ts: 1000, consumed: 20 },
  ];
  assert.deepEqual(computeBurnRate(history, 100), {
    tokensPerSecond: 0,
    timeToExhaustionMs: null,
  });
});

test("computeBurnRate smooths unequal intervals before estimating exhaustion", () => {
  const history = [
    { ts: 0, consumed: 0 },
    { ts: 1000, consumed: 10 },
    { ts: 3000, consumed: 70 },
  ];
  assert.deepEqual(computeBurnRate(history, 32), {
    tokensPerSecond: 16,
    timeToExhaustionMs: 2000,
  });
});
