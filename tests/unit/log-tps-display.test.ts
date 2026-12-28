import assert from "node:assert/strict";
import { test } from "node:test";

import { buildLogTpsTitle, computeLogTps, formatLogRate } from "../../src/shared/utils/logTps.ts";

test("the raw rate selects decimal or localized whole-number formatting before rounding", () => {
  assert.equal(formatLogRate(99.99), "100.0");
  assert.equal(formatLogRate(100), (100).toLocaleString());
  assert.equal(formatLogRate(1234.5), (1235).toLocaleString());
});

test("nonpositive rates show a placeholder while a small positive rate keeps its precision", () => {
  assert.equal(formatLogRate(-1), "\u2014");
  assert.equal(formatLogRate(0), "\u2014");
  assert.equal(formatLogRate(0.14), "0.1");
});

test("a zero measured window suppresses the estimated generation interval", () => {
  const log = { duration: 5000, ttft: 1000, generationMs: 0 };
  const rate = computeLogTps(21, 0, log.duration, log.ttft, log.generationMs);
  assert.equal(rate, 0);
  assert.equal(
    buildLogTpsTitle(log, rate, (ms) => `${ms}ms`),
    "0.00 tokens/sec · TTFT 1000ms"
  );
});

test("a measured window remains visible even when it equals the full duration", () => {
  const log = { duration: 2000, generationMs: 2000 };
  const rate = computeLogTps(21, 0, log.duration, undefined, log.generationMs);
  assert.equal(buildLogTpsTitle(log, rate, String), "10.00 tokens/sec · generation 2.0s");
});
