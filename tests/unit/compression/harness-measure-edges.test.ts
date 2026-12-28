import assert from "node:assert/strict";
import test from "node:test";

import {
  computeRetention,
  measureCompression,
} from "../../../open-sse/services/compression/harness/measure";

test("empty input has no savings even when compression adds text", () => {
  const measurement = measureCompression("", "added context");
  assert.equal(measurement.originalTokens, 0);
  assert.ok(measurement.compressedTokens > 0);
  assert.equal(measurement.savingsPercent, 0);
  assert.deepEqual(measurement.retention, { total: 0, survived: 0, score: 1, lost: [] });
});

test("growth reports negative savings while repeated identifiers count only once", () => {
  const original = "MAX_RETRIES MAX_RETRIES TIMEOUT_MS TIMEOUT_MS";
  const compressed = "MAX_RETRIES " + "additional context ".repeat(10);
  const measurement = measureCompression(original, compressed);
  assert.ok(measurement.savingsPercent < 0);
  assert.deepEqual(measurement.retention, {
    total: 2,
    survived: 1,
    score: 0.5,
    lost: ["TIMEOUT_MS"],
  });
  assert.deepEqual(computeRetention(original, ""), {
    total: 2,
    survived: 0,
    score: 0,
    lost: ["MAX_RETRIES", "TIMEOUT_MS"],
  });
});
