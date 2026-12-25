import test from "node:test";
import assert from "node:assert/strict";

import {
  formatPercentChange,
  percentChange,
  previousWindow,
} from "../../src/app/(dashboard)/home/usageTrend.ts";
import { getRangeStartIso } from "../../src/lib/usage/analyticsDateRange.ts";

const NOW = new Date("2026-11-14T12:00:00.000Z");
const NONE = { start: "", end: "" };

test("previousWindow: fixed ranges end one millisecond before the current range starts", () => {
  for (const [range, days] of [
    ["1d", 1],
    ["7d", 7],
    ["30d", 30],
    ["90d", 90],
  ] as const) {
    const window = previousWindow(range, NONE, "UTC", NOW);
    assert.ok(window, range);
    const start = new Date(window.startDate).getTime();
    const end = new Date(window.endDate).getTime();
    const currentStart = new Date(NOW);
    currentStart.setUTCDate(currentStart.getUTCDate() - days);
    assert.equal(end, currentStart.getTime() - 1, `${range} end = current start - 1ms`);
    assert.equal(end - start, NOW.getTime() - currentStart.getTime(), `${range} length`);
  }
});

test("previousWindow: all has no previous window", () => {
  assert.equal(previousWindow("all", NONE, "UTC", NOW), null);
});

test("previousWindow: custom uses the span right before the chosen one", () => {
  const window = previousWindow(
    "custom",
    { start: "2026-11-05T00:00:00.000Z", end: "2026-11-10T00:00:00.000Z" },
    "UTC",
    NOW
  );
  assert.deepEqual(window, {
    startDate: "2026-10-30T23:59:59.999Z",
    endDate: "2026-11-04T23:59:59.999Z",
  });
});

test("previousWindow: empty, invalid or reversed custom ranges have no window", () => {
  assert.equal(previousWindow("custom", NONE, "UTC", NOW), null);
  assert.equal(previousWindow("custom", { start: "nope", end: "2026-11-10" }, "UTC", NOW), null);
  assert.equal(
    previousWindow(
      "custom",
      { start: "2026-11-10T00:00:00Z", end: "2026-11-05T00:00:00Z" },
      "UTC",
      NOW
    ),
    null
  );
  assert.equal(
    previousWindow(
      "custom",
      { start: "2026-11-10T00:00:00Z", end: "2026-11-10T00:00:00Z" },
      "UTC",
      NOW
    ),
    null
  );
});

test("previousWindow: ytd compares against an equally long span before January 1st", () => {
  const window = previousWindow("ytd", NONE, "UTC", NOW);
  assert.ok(window);
  const length = new Date(window.endDate).getTime() - new Date(window.startDate).getTime();
  const jan1 = new Date(NOW);
  jan1.setUTCMonth(0, 1);
  jan1.setUTCHours(0, 0, 0, 0);
  assert.equal(window.endDate, new Date(jan1.getTime() - 1).toISOString());
  assert.equal(length, NOW.getTime() - jan1.getTime());
});

test("percentChange: boundaries around a zero or missing baseline", () => {
  assert.equal(percentChange(10, 0), null);
  assert.equal(percentChange(10, -5), null);
  assert.equal(percentChange(0, 0), null);
  assert.equal(percentChange(Number.NaN, 5), null);
  assert.equal(percentChange(5, Number.POSITIVE_INFINITY), null);
  assert.equal(percentChange(110, 100), 10);
  assert.equal(percentChange(50, 100), -50);
  assert.equal(percentChange(100, 100), 0);
  assert.equal(percentChange(0, 100), -100);
});

test("formatPercentChange: sign, precision and the 0% case", () => {
  assert.equal(formatPercentChange(12.4), "+12%");
  assert.equal(formatPercentChange(-12.6), "-13%");
  assert.equal(formatPercentChange(9.99), "+10.0%");
  assert.equal(formatPercentChange(3.14), "+3.1%");
  assert.equal(formatPercentChange(-0.54), "-0.5%");
  assert.equal(formatPercentChange(0), "0%");
  assert.equal(formatPercentChange(0.04), "0%");
  assert.equal(formatPercentChange(-0.04), "0%");
  assert.equal(formatPercentChange(250), "+250%");
});

test("previousWindow: fixed ranges follow calendar days across a daylight saving change", () => {
  const now = new Date("2026-03-29T12:00:00+02:00");
  assert.equal(
    previousWindow("1d", NONE, "Europe/Madrid", now)?.endDate,
    new Date(Date.parse("2026-03-28T12:00:00+01:00") - 1).toISOString()
  );
  assert.equal(
    previousWindow("1d", NONE, "UTC", now)?.endDate,
    new Date(Date.parse("2026-03-28T10:00:00Z") - 1).toISOString()
  );
});

test("previousWindow: ytd starts at midnight on January 1st in the display time zone", () => {
  assert.equal(
    previousWindow("ytd", NONE, "Europe/Madrid", NOW)?.endDate,
    new Date(Date.parse("2026-01-01T00:00:00+01:00") - 1).toISOString()
  );
  assert.equal(
    previousWindow("ytd", NONE, "America/New_York", NOW)?.endDate,
    new Date(Date.parse("2026-01-01T00:00:00-05:00") - 1).toISOString()
  );
});

test("previousWindow: preset ranges end right before the start used by the analytics endpoint", () => {
  for (const timeZone of ["UTC", "Europe/Madrid", "Asia/Tokyo"]) {
    for (const range of ["1d", "7d", "30d", "90d", "ytd"] as const) {
      const start = getRangeStartIso(range, timeZone, NOW);
      const end = previousWindow(range, NONE, timeZone, NOW)?.endDate;
      assert.ok(start && end);
      assert.equal(Date.parse(start) - Date.parse(end), 1, `${range} ${timeZone}`);
    }
  }
});
