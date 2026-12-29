import assert from "node:assert/strict";
import test from "node:test";

import type { FreeProviderRanking } from "../../src/lib/freeProviderRankings";
import { sortRankingsByReliability } from "../../src/lib/freeProviderRankingsUsage";

function ranking(id: string, averageScore: number): FreeProviderRanking {
  return {
    id,
    name: id,
    icon: "",
    color: "",
    category: "noauth",
    modelCount: 2,
    topModel: null,
    averageScore,
    reliability: {
      connections: [],
      state: "healthy",
      usage: {
        requests: 10,
        successes: 9,
        successRate: 0.9,
        avgLatencyMs: null,
        lastRequestAt: null,
        windowHours: 24,
      },
    },
  };
}

test("equal success rates use each provider's top score or its own average when missing", () => {
  const top = ranking("top", 70);
  top.topModel = {
    modelId: "m",
    modelName: "M",
    score: 95,
    eloRaw: null,
    confidence: null,
    category: "chat",
  };
  const higher = ranking("higher", 90);
  const lower = ranking("lower", 80);
  for (const input of [
    [lower, top, higher],
    [higher, lower, top],
  ]) {
    assert.deepEqual(sortRankingsByReliability(input), [top, higher, lower]);
  }
});

test("a measured zero success rate stays ahead of an unmeasured provider with a higher score", () => {
  const measured = ranking("measured", 10);
  const usage = measured.reliability?.usage;
  assert.ok(usage);
  usage.successRate = 0;
  usage.successes = 0;
  const unknown = ranking("unknown", 99);
  delete unknown.reliability;
  assert.deepEqual(sortRankingsByReliability([measured, unknown]), [measured, unknown]);
  assert.deepEqual(sortRankingsByReliability([unknown, measured]), [measured, unknown]);
});
