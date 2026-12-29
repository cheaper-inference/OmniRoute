import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createStackAccumulator,
  decideStep,
  mergeStackStep,
} from "../../../open-sse/services/compression/stackedStepCore.ts";
import type {
  CompressionResult,
  CompressionStats,
} from "../../../open-sse/services/compression/types.ts";

function step(stats: Partial<CompressionStats> = {}): CompressionResult {
  return {
    body: {},
    compressed: true,
    stats: {
      mode: "standard",
      timestamp: 1,
      originalTokens: 100,
      compressedTokens: 90,
      savingsPercent: 10,
      techniquesUsed: ["trim"],
      ...stats,
    },
  };
}

test("bailout accepts the default threshold inclusively and requires compression", () => {
  const config = { enabled: true };
  assert.equal(decideStep(step(), config).advance, true);
  assert.equal(decideStep(step({ savingsPercent: 9.99 }), config).advance, false);
  assert.equal(decideStep({ ...step(), compressed: false }, config).advance, false);
  assert.equal(decideStep({ ...step(), stats: null }, config).advance, false);
});

test("negative thresholds allow break-even steps but reject expansion", () => {
  const config = { enabled: true, minGainPercent: -5 };
  assert.equal(
    decideStep(step({ compressedTokens: 101, savingsPercent: -1 }), config).advance,
    false
  );
  assert.equal(
    decideStep(step({ compressedTokens: 100, savingsPercent: 0 }), config).advance,
    true
  );
});

test("stack telemetry deduplicates diagnostics and keeps engine accounting local", () => {
  const acc = createStackAccumulator();
  const pointer = {
    id: "fixture",
    path: "fixture.txt",
    bytes: 12,
    sha256: "a".repeat(64),
    redacted: true,
  };
  const omniglyph = {
    provider: "openai",
    bytes: { original: 200, transformed: 120 },
    tokens: {},
    savings: { evidence: "bytes-only" },
    images: { count: 1, bytes: 120 },
    chars: {},
  } as const;
  mergeStackStep(
    acc,
    "rtk",
    step({
      rulesApplied: ["logs"],
      durationMs: 0,
      rtkRawOutputPointers: [pointer],
      validationWarnings: ["partial"],
      validationErrors: ["invalid"],
      fallbackApplied: true,
    })
  );
  mergeStackStep(
    acc,
    "omniglyph",
    step({
      originalTokens: 90,
      compressedTokens: 72,
      savingsPercent: 20,
      techniquesUsed: ["trim", "image"],
      rulesApplied: ["logs", "blocks"],
      validationWarnings: ["partial", "estimated"],
      validationErrors: ["invalid"],
      fallbackApplied: false,
      omniglyph,
    })
  );
  assert.deepEqual([...acc.techniques], ["trim", "image"]);
  assert.deepEqual([...acc.rules], ["logs", "blocks"]);
  assert.deepEqual([...acc.validationWarnings], ["partial", "estimated"]);
  assert.deepEqual([...acc.validationErrors], ["invalid"]);
  assert.equal(acc.fallbackApplied, true);
  assert.deepEqual(acc.rtkRawOutputPointers, [pointer]);
  assert.deepEqual(acc.breakdown, [
    {
      engine: "rtk",
      originalTokens: 100,
      compressedTokens: 90,
      savingsPercent: 10,
      techniquesUsed: ["trim"],
      rulesApplied: ["logs"],
      durationMs: 0,
    },
    {
      engine: "omniglyph",
      originalTokens: 90,
      compressedTokens: 72,
      savingsPercent: 20,
      techniquesUsed: ["trim", "image"],
      rulesApplied: ["logs", "blocks"],
      omniglyph,
    },
  ]);
});
