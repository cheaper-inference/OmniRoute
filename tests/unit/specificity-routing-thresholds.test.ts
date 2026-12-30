import assert from "node:assert/strict";
import test from "node:test";

import {
  analyzeSpecificity,
  getRecommendedMinTier,
  getSpecificityLevel,
  isHighSpecificity,
  isLowSpecificity,
} from "../../open-sse/services/specificityDetector.ts";

test("specificity transitions preserve the recommended minimum model tier", () => {
  for (const [score, level, tier] of [
    [5, "trivial", "free"],
    [6, "simple", "free"],
    [20, "simple", "free"],
    [21, "moderate", "cheap"],
    [40, "moderate", "cheap"],
    [41, "complex", "cheap"],
    [65, "complex", "cheap"],
    [66, "expert", "premium"],
  ] as const) {
    const actual = getSpecificityLevel(score);
    assert.equal(actual, level, "level at score " + score);
    assert.equal(getRecommendedMinTier(actual), tier, "tier at score " + score);
  }
});

test("low and high specificity gates leave a neutral range within the named levels", () => {
  const base = analyzeSpecificity({ messages: [] });
  assert.equal(isLowSpecificity({ ...base, score: 15 }), true);
  assert.equal(isLowSpecificity({ ...base, score: 16 }), false);
  assert.equal(isHighSpecificity({ ...base, score: 49 }), false);
  assert.equal(isHighSpecificity({ ...base, score: 50 }), true);
});

test("a multi-turn request reports all contributing rules and combines their scores", () => {
  const result = analyzeSpecificity({
    messages: [
      { role: "user", content: "First calculate the dividend. const value = sqrt(9);" },
      { role: "assistant", content: "text ".repeat(1200) },
    ],
    tools: [{ type: "function", function: { name: "calculate" } }],
  });
  assert.deepEqual(result.breakdown, {
    codeComplexity: 2,
    mathComplexity: 2,
    reasoningDepth: 4,
    contextSize: 2,
    toolCalling: 2,
    domainSpecificity: 2,
  });
  assert.equal(result.score, 14);
  assert.equal(result.confidence, 0.9);
  assert.deepEqual(result.rulesTriggered, [
    "code-complexity",
    "math-complexity",
    "reasoning-depth",
    "context-size",
    "tool-calling",
    "domain-specificity",
  ]);
});
