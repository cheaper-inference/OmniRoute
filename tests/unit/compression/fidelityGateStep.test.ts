import assert from "node:assert/strict";
import { test } from "node:test";

import { gateAdvance } from "../../../open-sse/services/compression/fidelityGateStep.ts";
import { createStackAccumulator } from "../../../open-sse/services/compression/stackedStepCore.ts";
import type { CompressionStats } from "../../../open-sse/services/compression/types.ts";

const input = {
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "Use port" },
        { type: "text", text: "8080" },
      ],
    },
  ],
};
const stats: CompressionStats = {
  originalTokens: 10,
  compressedTokens: 8,
  savingsPercent: 20,
  techniquesUsed: ["compact"],
  mode: "stacked",
  timestamp: 0,
};

test("a missing message list triggers fallback without inventing a breakdown entry", () => {
  const acc = createStackAccumulator();
  const result = { body: {}, compressed: true, stats };
  assert.equal(gateAdvance(result, input, { enabled: true }, acc), false);
  assert.equal(acc.fallbackApplied, true);
  assert.deepEqual(acc.breakdown, []);
});

test("flattening multipart content can advance when the number survives", () => {
  const acc = createStackAccumulator();
  const body = { messages: [{ role: "user", content: "Port 8080" }] };
  const result = { body, compressed: true, stats };
  assert.equal(gateAdvance(result, input, { enabled: true }, acc), true);
  assert.equal(acc.fallbackApplied, false);
});
