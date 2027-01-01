import assert from "node:assert/strict";
import { test } from "node:test";

import { formatRemaining } from "@/shared/utils/formatRemaining";

test("expired cooldowns stop at zero while the last millisecond stays visible", () => {
  assert.equal(formatRemaining(-61000), "0m 0s");
  assert.equal(formatRemaining(0), "0m 0s");
  assert.equal(formatRemaining(1), "0m 1s");
});

test("countdowns round up before splitting minutes and seconds", () => {
  assert.equal(formatRemaining(59_000), "0m 59s");
  assert.equal(formatRemaining(59_001), "1m 0s");
  assert.equal(formatRemaining(60_000), "1m 0s");
  assert.equal(formatRemaining(60_001), "1m 1s");
});

test("long cooldowns keep total minutes across hour boundaries", () => {
  assert.equal(formatRemaining(5_400_000), "90m 0s");
  assert.equal(formatRemaining(5_405_000), "90m 5s");
});
