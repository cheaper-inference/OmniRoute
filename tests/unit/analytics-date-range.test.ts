import assert from "node:assert/strict";
import test from "node:test";

import { getRangeStartIso } from "../../src/lib/usage/analyticsDateRange";

test("analytics defaults the year-to-date boundary to UTC on a non-UTC server", (t) => {
  const previousTimeZone = process.env.TZ;
  process.env.TZ = "Asia/Tokyo";
  t.after(() => {
    if (previousTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = previousTimeZone;
  });
  assert.equal(Intl.DateTimeFormat().resolvedOptions().timeZone, "Asia/Tokyo");
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-01-02T12:00:00Z") });

  assert.equal(getRangeStartIso("ytd", "Asia/Tokyo"), "2025-12-31T15:00:00.000Z");
  assert.equal(getRangeStartIso("ytd", "UTC"), "2026-01-01T00:00:00.000Z");
  assert.equal(getRangeStartIso("ytd", null), "2026-01-01T00:00:00.000Z");
});

test("the month to date starts on day 1 in the viewer's time zone", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-11-30T20:00:00Z") });

  assert.equal(getRangeStartIso("mtd", "UTC"), "2026-11-01T00:00:00.000Z");
  assert.equal(getRangeStartIso("mtd", null), "2026-11-01T00:00:00.000Z");
  // It is already December 1 in Tokyo.
  assert.equal(getRangeStartIso("mtd", "Asia/Tokyo"), "2026-11-30T15:00:00.000Z");
});
