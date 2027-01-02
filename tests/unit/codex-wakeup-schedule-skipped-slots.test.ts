import assert from "node:assert/strict";
import test from "node:test";

import { nextWakeupAt } from "../../src/lib/services/codexWakeupSchedule.ts";

test("a missing Sunday wakeup can defer the next run by two full weeks", () => {
  // At the March 1 run, the next Sunday has no 02:30 in New York.
  const next = nextWakeupAt(
    { kind: "daily", time: "02:30", timezone: "America/New_York", days: [0] },
    Date.parse("2026-03-01T07:30:00Z")
  );
  assert.equal(next, "2026-03-15T06:30:00.000Z");
});

test("a skipped local time resumes on the next selected weekday at the original hour", () => {
  const next = nextWakeupAt(
    { kind: "daily", time: "02:15", timezone: "Europe/Berlin", days: [0, 2] },
    Date.parse("2026-03-29T00:00:00Z")
  );
  assert.equal(next, "2026-03-31T00:15:00.000Z");
});

test("the scheduler returns no instant when no weekdays are selected", () => {
  assert.equal(
    nextWakeupAt(
      { kind: "daily", time: "08:00", timezone: "UTC", days: [] },
      Date.parse("2026-03-01T00:00:00Z")
    ),
    null
  );
});
