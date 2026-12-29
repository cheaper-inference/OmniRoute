// Guard score and rank parity in open-sse/services/autoCombo/{scoring,modePacks}.ts.
import assert from "node:assert/strict";
import test from "node:test";

import { MODE_PACKS } from "@omniroute/open-sse/services/autoCombo/modePacks.ts";
import { DEFAULT_WEIGHTS, scorePool } from "@omniroute/open-sse/services/autoCombo/scoring.ts";
import type { RoutingHint } from "@omniroute/open-sse/services/manifestAdapter.ts";
import {
  classifyTier,
  clearTierCache,
  setTierPricingSnapshot,
} from "@omniroute/open-sse/services/tierResolver.ts";

import {
  assertProviderIdInvariance,
  makeMatchedCandidates,
  SPONSOR_PROVIDER_IDS,
  SYNTHETIC_PROVIDER_ID,
} from "./_invariance.ts";

const routingHint: RoutingHint = {
  tierAssignments: new Map(),
  specificity: {
    score: 30,
    breakdown: {
      codeComplexity: 0,
      mathComplexity: 0,
      reasoningDepth: 0,
      contextSize: 0,
      toolCalling: 0,
      domainSpecificity: 0,
    },
    rulesTriggered: [],
    inputTokens: 20,
    confidence: 1,
  },
  specificityLevel: "moderate",
  recommendedMinTier: "cheap",
  eligibleTargets: [],
  overqualifiedTargets: [],
  underqualifiedTargets: [],
  strategyModifier: "default",
};

const weightPacks = { DEFAULT_WEIGHTS, ...MODE_PACKS };

for (const [pack, weights] of Object.entries(weightPacks)) {
  test(`${pack} preserves score and rank when matching candidates swap sponsor IDs`, (t) => {
    // Manifest factors call classifyTier(provider, model). Give every fixture the same price
    // via the real in-memory pricing snapshot, and confirm the tiers before comparing scores.
    const [{ model }] = makeMatchedCandidates("cheaperinference");
    const fixturePrice = { [model]: { input: 0.5, output: 1 } };
    setTierPricingSnapshot(
      Object.fromEntries(
        [SYNTHETIC_PROVIDER_ID, ...SPONSOR_PROVIDER_IDS].map((id) => [id, fixturePrice])
      )
    );
    clearTierCache();
    t.after(() => {
      setTierPricingSnapshot(null);
      clearTierCache();
    });

    assert.equal(classifyTier(SYNTHETIC_PROVIDER_ID, model).tier, "cheap", "peer fixture tier");
    for (const sponsor of SPONSOR_PROVIDER_IDS) {
      assert.equal(classifyTier(sponsor, model).tier, "cheap", `${sponsor} fixture tier`);
      assertProviderIdInvariance(
        (pool) => scorePool(pool, "coding", weights, () => 0.75, routingHint),
        makeMatchedCandidates(sponsor),
        sponsor
      );
    }
  });
}
