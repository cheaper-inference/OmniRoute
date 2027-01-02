import assert from "node:assert/strict";
import test from "node:test";

import {
  failingReserve,
  resolveActiveSchedule,
  secondsUntilNextWindow,
  type QuotaSchedule,
} from "@/lib/quota/schedules";

const monday: QuotaSchedule = {
  id: "alpha",
  poolId: "team",
  timezone: "UTC",
  days: [1],
  startMinute: 540,
  endMinute: 600,
  mode: "allow",
  priority: 1,
  budgetWindow: "daily",
  reserves: [],
  enabled: true,
};

test("equal priority windows select the same schedule ID regardless of input order", () => {
  const other = { ...monday, id: "beta" };
  const now = Date.parse("2026-09-21T09:30:00Z");
  for (const schedules of [
    [other, monday],
    [monday, other],
  ]) {
    assert.deepEqual(resolveActiveSchedule(schedules, now), { kind: "active", schedule: monday });
  }
});

test("the nearest future opening wins even when today's start is exactly now", () => {
  const now = Date.parse("2026-09-21T09:00:00Z");
  const later = { ...monday, id: "later", startMinute: 570 };
  const disabled = { ...monday, id: "off", startMinute: 541, enabled: false };
  assert.equal(secondsUntilNextWindow([monday], now), 7 * 86400);
  assert.equal(secondsUntilNextWindow([monday, later, disabled], now), 1800);
  assert.equal(secondsUntilNextWindow([later, disabled, monday], now), 1800);
});

test("an any-window reserve ignores missing and nonfinite usage but honors a finite signal", () => {
  const rule = { window: "any", percent: 25 } as const;
  const schedule = { ...monday, reserves: [rule] };
  assert.equal(failingReserve(schedule, {}), null);
  assert.equal(failingReserve(schedule, { weekly: NaN, "5h": Infinity }), null);
  assert.equal(failingReserve(schedule, { weekly: 0.75, "5h": Infinity }), null);
  assert.deepEqual(failingReserve(schedule, { weekly: 0.76, "5h": NaN }), rule);
});
