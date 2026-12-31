import assert from "node:assert/strict";
import test from "node:test";

import {
  parseCappedRetryAfterValue,
  resolveRetryAfterResetAtMs,
} from "@omniroute/open-sse/services/upstreamRetryAfter.ts";

const now = Date.parse("2026-09-21T12:00:00.250Z");
const capMs = 1500;

test("date-like Retry-After values with invalid calendar fields produce no deadline", () => {
  for (const value of ["Mon, 99 Sep 2026 12:00:03 GMT", "2026-13-21T12:00:03Z"]) {
    assert.equal(parseCappedRetryAfterValue(value, capMs, now), null);
    assert.equal(
      resolveRetryAfterResetAtMs(new Headers({ "Retry-After": value }), now, capMs),
      null
    );
  }
});

test("ISO Retry-After dates retain millisecond precision until the cap", () => {
  const deadline = (value: string) =>
    resolveRetryAfterResetAtMs({ "Retry-After": value }, now, capMs);
  assert.equal(deadline("2026-09-21T12:00:00.250Z"), null);
  assert.equal(deadline("2026-09-21T14:00:00.251+02:00"), now + 1);
  assert.equal(deadline("2026-09-21T12:00:01.749Z"), now + 1499);
  assert.equal(deadline("2026-09-21T12:00:01.751Z"), now + capMs);
});
