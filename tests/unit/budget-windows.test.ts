import test from "node:test";
import assert from "node:assert/strict";

import { windowStartMs, windowResetMs } from "../../src/lib/budget/windows.ts";

const NOW = Date.UTC(2026, 8, 16, 12, 34, 56); // Wednesday

test("windowStartMs returns the UTC start of each period", () => {
  assert.equal(windowStartMs("daily", NOW), Date.UTC(2026, 8, 16));
  assert.equal(windowStartMs("weekly", NOW), Date.UTC(2026, 8, 14));
  assert.equal(windowStartMs("monthly", NOW), Date.UTC(2026, 8, 1));
  assert.equal(windowStartMs("total", NOW), 0);
});

test("windowResetMs returns the next UTC reset of each period", () => {
  assert.equal(windowResetMs("daily", NOW), Date.UTC(2026, 8, 17));
  assert.equal(windowResetMs("weekly", NOW), Date.UTC(2026, 8, 21));
  assert.equal(windowResetMs("monthly", NOW), Date.UTC(2026, 9, 1));
  assert.equal(windowResetMs("total", NOW), null);
});

test("weekly window starts on Monday even on Sunday night", () => {
  const sunday = Date.UTC(2026, 8, 20, 23, 59, 59);
  assert.equal(windowStartMs("weekly", sunday), Date.UTC(2026, 8, 14));
  assert.equal(windowResetMs("weekly", sunday), Date.UTC(2026, 8, 21));
});

test("December monthly reset rolls into January", () => {
  const dec = Date.UTC(2026, 11, 15, 8);
  assert.equal(windowStartMs("monthly", dec), Date.UTC(2026, 11, 1));
  assert.equal(windowResetMs("monthly", dec), Date.UTC(2027, 0, 1));
});

test("the reset becomes the next start at midnight on Monday, January 1", () => {
  const boundary = Date.UTC(2024, 0, 1);
  for (const period of ["daily", "weekly", "monthly"] as const) {
    assert.equal(windowResetMs(period, boundary - 1), boundary);
    assert.equal(windowStartMs(period, boundary), boundary);
    const next = windowResetMs(period, boundary);
    assert.ok(next !== null && next > boundary);
  }
});
