import assert from "node:assert/strict";
import { test } from "node:test";

import { parseResetTime } from "../../open-sse/services/usage/codebuddyShared.ts";

test("CodeBuddy accepts epoch seconds, milliseconds and date strings", () => {
  const expected = "2023-11-14T22:13:20.000Z";
  for (const input of [
    1700000000,
    "1700000000",
    1700000000000,
    "1700000000000",
    "2023-11-15T00:13:20+02:00",
  ]) {
    assert.equal(parseResetTime(input), expected);
  }
  assert.equal(parseResetTime(1e12), "2001-09-09T01:46:40.000Z");
});

test("CodeBuddy accepts explicit Date objects even at or before the epoch", () => {
  assert.equal(parseResetTime(new Date(0)), "1970-01-01T00:00:00.000Z");
  assert.equal(parseResetTime(new Date(-1)), "1969-12-31T23:59:59.999Z");
});

test("CodeBuddy ignores absent, invalid and nonpositive scalar reset times", () => {
  for (const input of [
    null,
    undefined,
    {},
    new Date(NaN),
    "invalid",
    Infinity,
    0,
    "0",
    -1,
    "1970-01-01T00:00:00Z",
  ]) {
    assert.equal(parseResetTime(input), null);
  }
});
