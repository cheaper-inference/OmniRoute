// Guard costInv in autoCombo/scoring.ts and price provenance in pricing/inference-hosts.ts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { scorePool } from "@omniroute/open-sse/services/autoCombo/scoring.ts";
import { resolveVirtualCost } from "@omniroute/open-sse/services/providerCostData.ts";
import { DEFAULT_PRICING_INFERENCE } from "@/shared/constants/pricing/inference-hosts.ts";

import { makeMatchedCandidates, SYNTHETIC_PROVIDER_ID } from "./_invariance.ts";

test("equal published token prices give the sponsor and its peer equal cost factors and scores", () => {
  const sponsor = "cheaperinference";
  const model = "aion-labs.aion-2-0";
  const price = resolveVirtualCost(sponsor, model);
  assert.equal(price, DEFAULT_PRICING_INFERENCE.cheaperinference[model].input);
  assert.ok(price > 0);

  const [peer, sponsored] = makeMatchedCandidates(sponsor, price).map((candidate) => ({
    ...candidate,
    model,
  }));
  const higherPrice = {
    ...peer,
    provider: "neutrality-expensive-peer",
    connectionId: "third",
    costPer1MTokens: price * 2,
  };
  const equalRank = scorePool([peer, sponsored, higherPrice], "coding");
  assert.deepEqual(
    equalRank.map(({ provider }) => provider),
    [SYNTHETIC_PROVIDER_ID, sponsor, higherPrice.provider]
  );
  assert.equal(equalRank[0].score, equalRank[1].score);
  assert.deepEqual(
    equalRank.map(({ factors }) => factors.costInv),
    [0.5, 0.5, 0]
  );

  // Swap which candidate pays the higher price. Unrelated telemetry cannot move costInv.
  for (const [cheap, expensive] of [
    [sponsored, peer],
    [peer, sponsored],
  ]) {
    const ranked = scorePool(
      [cheap, { ...expensive, costPer1MTokens: price * 2, p95LatencyMs: 100, quality: 0.9 }],
      "coding"
    );
    const costFactors = new Map(ranked.map(({ provider, factors }) => [provider, factors.costInv]));
    assert.equal(costFactors.get(cheap.provider), 0.5);
    assert.equal(costFactors.get(expensive.provider), 0);
  }
});

test("Cheaper Inference resale price tables document the source and capture date", () => {
  const source = readFileSync(
    new URL("../../../../src/shared/constants/pricing/inference-hosts.ts", import.meta.url),
    "utf8"
  );
  assert.match(
    source,
    /^[ \t]*\/\/ Cheaper Inference resale rates.*GET \/v1\/models.*\b\d{4}-\d{2}-\d{2}\b/m
  );
  assert.match(
    source,
    /^[ \t]*\/\/ Source: the Cheaper Inference "Models & pricing" page.*\b\d{4}-\d{2}-\d{2}\b/m
  );
});
