/**
 * tests/unit/router-strategies.test.ts
 *
 * Direct coverage for the pluggable auto-router strategies in
 * open-sse/services/autoCombo/routerStrategy.ts. The `cost` and `latency`
 * strategies and the `selectWithStrategy` entry point had NO direct test
 * (only `sla-aware`/`lkgp` were covered, indirectly, in autoCombo.test.ts).
 * Also pins the documented silent fallback to `rules` for unknown names.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  getStrategy,
  selectWithStrategy,
  listStrategies,
  type RoutingContext,
} from "../../open-sse/services/autoCombo/routerStrategy.ts";
import {
  DEFAULT_WEIGHTS,
  scorePool,
  type ProviderCandidate,
  type ScoringWeights,
} from "../../open-sse/services/autoCombo/scoring.ts";
import { MODE_PACKS } from "../../open-sse/services/autoCombo/modePacks.ts";
import { getTaskFitness } from "../../open-sse/services/autoCombo/taskFitness.ts";
import { getTierConfig, setTierConfig } from "../../open-sse/services/tierResolver.ts";
import type { RoutingHint } from "../../open-sse/services/manifestAdapter.ts";

function cand(p: Partial<ProviderCandidate> & { provider: string }): ProviderCandidate {
  return {
    model: `${p.provider}/m`,
    quotaRemaining: 100,
    quotaTotal: 100,
    circuitBreakerState: "CLOSED",
    costPer1MTokens: 1,
    p95LatencyMs: 100,
    latencyStdDev: 10,
    errorRate: 0,
    ...p,
  } as ProviderCandidate;
}

const ctx: RoutingContext = { taskType: "default" };

// ── score ────────────────────────────────────────────────────────────────────
test("score — exploits the configured winner and uses explorationRate", (t) => {
  const pool = [
    cand({ provider: "cheap", costPer1MTokens: 1 }),
    cand({ provider: "expensive", costPer1MTokens: 9 }),
  ];
  const weights = { ...DEFAULT_WEIGHTS, costInv: 1, quota: 0, health: 0, latencyInv: 0 };

  t.mock.method(Math, "random", () => 0.99);

  assert.equal(
    getStrategy("score").select(pool, { ...ctx, weights, explorationRate: 0 }).provider,
    "cheap"
  );
  assert.equal(
    getStrategy("score").select(pool, { ...ctx, weights, explorationRate: 1 }).provider,
    "expensive"
  );
});

test("score — exact ties preserve configured candidate order", () => {
  const pool = [cand({ provider: "first" }), cand({ provider: "second" })];

  assert.equal(getStrategy("score").select(pool, { ...ctx, explorationRate: 0 }).provider, "first");
});

// ── cost ─────────────────────────────────────────────────────────────────────
test("cost — selects the cheapest healthy candidate", () => {
  const pool = [
    cand({ provider: "a", costPer1MTokens: 5 }),
    cand({ provider: "b", costPer1MTokens: 1 }),
    cand({ provider: "c", costPer1MTokens: 3 }),
  ];
  const d = getStrategy("cost").select(pool, ctx);
  assert.equal(d.provider, "b");
  assert.equal(d.strategy, "cost");
});

test("cost — preserves the selected connection when provider and model are shared", () => {
  const pool = [
    cand({ provider: "shared", model: "shared/m", connectionId: "conn-a", costPer1MTokens: 5 }),
    cand({ provider: "shared", model: "shared/m", connectionId: "conn-b", costPer1MTokens: 1 }),
  ];

  const decision = getStrategy("cost").select(pool, ctx);

  assert.equal(decision.connectionId, "conn-b");
});

test("cost — excludes OPEN-breaker candidates even if cheaper", () => {
  const pool = [
    cand({ provider: "cheap-open", costPer1MTokens: 0.1, circuitBreakerState: "OPEN" }),
    cand({ provider: "ok", costPer1MTokens: 2 }),
  ];
  assert.equal(getStrategy("cost").select(pool, ctx).provider, "ok");
});

test("cost — 'eco' alias resolves to the cost strategy", () => {
  assert.equal(getStrategy("eco").name, "cost");
});

test("cost — empty pool throws", () => {
  assert.throws(() => getStrategy("cost").select([], ctx), /No candidates/);
});

// ── latency ───────────────────────────────────────────────────────────────────
test("latency — selects the lowest p95 candidate", () => {
  const pool = [
    cand({ provider: "slow", p95LatencyMs: 900 }),
    cand({ provider: "fast", p95LatencyMs: 100 }),
    cand({ provider: "mid", p95LatencyMs: 400 }),
  ];
  assert.equal(getStrategy("latency").select(pool, ctx).provider, "fast");
});

test("latency — error rate penalizes a fast-but-flaky candidate", () => {
  // flaky: 100ms + 0.5*1000 = 600 effective; steady: 400ms + 0 = 400 → steady wins.
  const pool = [
    cand({ provider: "flaky", p95LatencyMs: 100, errorRate: 0.5 }),
    cand({ provider: "steady", p95LatencyMs: 400, errorRate: 0 }),
  ];
  assert.equal(getStrategy("latency").select(pool, ctx).provider, "steady");
});

test("latency — uses TTFT, TPS, and E2E metrics to pick the fastest provider-model pair", () => {
  const pool = [
    cand({
      provider: "low-p95-slow-stream",
      p95LatencyMs: 120,
      avgTtftMs: 160,
      avgE2ELatencyMs: 1_600,
      avgTokensPerSecond: 18,
      latencyStdDev: 120,
      failureRate: 0.01,
    }),
    cand({
      provider: "fast-streaming",
      p95LatencyMs: 180,
      avgTtftMs: 40,
      avgE2ELatencyMs: 480,
      avgTokensPerSecond: 120,
      latencyStdDev: 20,
      failureRate: 0.01,
    }),
  ];
  const decision = getStrategy("latency").select(pool, ctx);
  assert.equal(decision.provider, "fast-streaming");
  assert.match(decision.reason, /ttft=40ms/);
  assert.match(decision.reason, /tps=120/);
});

test("latency — preserves the selected connection through speed ranking", () => {
  const pool = [
    cand({
      provider: "shared",
      model: "shared/m",
      connectionId: "conn-a",
      p95LatencyMs: 900,
      avgTtftMs: 400,
      avgE2ELatencyMs: 1_200,
    }),
    cand({
      provider: "shared",
      model: "shared/m",
      connectionId: "conn-b",
      p95LatencyMs: 100,
      avgTtftMs: 30,
      avgE2ELatencyMs: 300,
    }),
  ];

  const decision = getStrategy("latency").select(pool, ctx);

  assert.equal(decision.connectionId, "conn-b");
});

test("latency — failure rate can outweigh excellent raw speed", () => {
  const pool = [
    cand({
      provider: "fast-flaky",
      p95LatencyMs: 80,
      avgTtftMs: 20,
      avgE2ELatencyMs: 260,
      avgTokensPerSecond: 160,
      failureRate: 0.9,
    }),
    cand({
      provider: "reliable",
      p95LatencyMs: 120,
      avgTtftMs: 80,
      avgE2ELatencyMs: 400,
      avgTokensPerSecond: 120,
      failureRate: 0,
      latencyStdDev: 10,
    }),
  ];
  assert.equal(getStrategy("latency").select(pool, ctx).provider, "reliable");
});

test("latency — 'fast' alias resolves to the latency strategy", () => {
  assert.equal(getStrategy("fast").name, "latency");
});

// ── sla-aware ─────────────────────────────────────────────────────────────────
test("sla-aware — prefers a candidate meeting the p95/error SLOs", () => {
  const pool = [
    cand({ provider: "violator", p95LatencyMs: 5000, errorRate: 0.3 }),
    cand({ provider: "compliant", p95LatencyMs: 300, errorRate: 0.001 }),
  ];
  const d = getStrategy("sla-aware").select(pool, {
    taskType: "default",
    sla: { targetP95Ms: 2000, maxErrorRate: 0.05 },
  });
  assert.equal(d.provider, "compliant");
  assert.equal(d.strategy, "sla-aware");
});

test("sla-aware — preserves the selected connection for dispatch", () => {
  const pool = [
    cand({
      provider: "shared",
      model: "shared/m",
      connectionId: "conn-a",
      p95LatencyMs: 5_000,
    }),
    cand({ provider: "shared", model: "shared/m", connectionId: "conn-b", p95LatencyMs: 300 }),
  ];

  const decision = getStrategy("sla-aware").select(pool, {
    taskType: "default",
    sla: { targetP95Ms: 2_000 },
  });

  assert.equal(decision.connectionId, "conn-b");
});

test("sla-aware — 'sla' alias resolves to sla-aware", () => {
  assert.equal(getStrategy("sla").name, "sla-aware");
});

test("sla-aware — hardConstraints ranks fewest-violations first", () => {
  const pool = [
    cand({ provider: "violator", p95LatencyMs: 3000, errorRate: 0.2 }),
    cand({ provider: "within", p95LatencyMs: 1500, errorRate: 0.01 }),
  ];
  const d = getStrategy("sla-aware").select(pool, {
    taskType: "default",
    sla: { targetP95Ms: 2000, maxErrorRate: 0.05, hardConstraints: true },
  });
  assert.equal(d.provider, "within");
});

// ── lkgp ──────────────────────────────────────────────────────────────────────
test("lkgp — returns the last known good provider when healthy", () => {
  const pool = [cand({ provider: "x" }), cand({ provider: "y" })];
  const d = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "y",
  });
  assert.equal(d.provider, "y");
  assert.equal(d.strategy, "lkgp");
});

test("lkgp — preserves the connection of the selected last-known-good candidate", () => {
  const pool = [
    cand({ provider: "shared", connectionId: "conn-b" }),
    cand({ provider: "other", connectionId: "conn-a" }),
  ];
  const decision = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "shared",
  });

  assert.equal(decision.connectionId, "conn-b");
});

test("lkgp — falls back to rules when the LKGP is OPEN", () => {
  const pool = [cand({ provider: "x" }), cand({ provider: "y", circuitBreakerState: "OPEN" })];
  const d = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "y",
  });
  assert.equal(d.strategy, "rules");
});

test("lkgp — lkgpEnabled:false delegates to rules", () => {
  const pool = [cand({ provider: "x" })];
  const d = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lkgpEnabled: false,
    lastKnownGoodProvider: "x",
  });
  assert.equal(d.strategy, "rules");
});

test("lkgp — falls back to rules when the pool lacks the last known good provider", () => {
  const pool = [cand({ provider: "x" })];
  const context: RoutingContext = {
    taskType: "default",
    lastKnownGoodProvider: "y",
  };
  const d = getStrategy("lkgp").select(pool, context);
  const expected = getStrategy("rules").select(pool, context);
  assert.equal(d.strategy, expected.strategy);
  assert.equal(d.provider, expected.provider);
  assert.equal(d.model, expected.model);
});

test("lkgp — keeps the first candidate among tied targets of the pinned provider", () => {
  const pool = [
    cand({ provider: "shared", model: "shared/m1", connectionId: "conn-1" }),
    cand({ provider: "shared", model: "shared/m2", connectionId: "conn-2" }),
  ];
  const weights = MODE_PACKS["cost-saver"];
  const d = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "shared",
    weights,
  });
  const expected = scorePool(pool, "default", weights, getTaskFitness)[0];
  assert.equal(d.strategy, "lkgp");
  assert.equal(d.provider, "shared");
  assert.equal(d.model, "shared/m1");
  assert.equal(d.connectionId, "conn-1");
  assert.equal(d.candidatesConsidered, 2);
  assert.equal(d.finalScore, expected.score);
});

test("lkgp — scores remembered provider candidates and picks cheaper model over preceding flagship (#24692)", () => {
  const pool = [
    cand({
      provider: "openai",
      model: "openai/flagship",
      costPer1MTokens: 15,
      connectionId: "conn-flagship",
    }),
    cand({
      provider: "openai",
      model: "openai/mini",
      costPer1MTokens: 0.5,
      connectionId: "conn-mini",
    }),
  ];

  // Cost-saver weights (e.g., auto/cheap)
  const costSaverWeights = MODE_PACKS["cost-saver"];
  const costSaverDecision = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "openai",
    weights: costSaverWeights,
  });
  const expectedCostSaver = scorePool(pool, "default", costSaverWeights, getTaskFitness)[0];

  assert.equal(costSaverDecision.strategy, "lkgp");
  assert.equal(costSaverDecision.provider, "openai");
  assert.equal(costSaverDecision.model, "openai/mini");
  assert.equal(costSaverDecision.connectionId, "conn-mini");
  assert.equal(costSaverDecision.candidatesConsidered, 2);
  assert.equal(costSaverDecision.finalScore, expectedCostSaver.score);
  assert.match(costSaverDecision.reason, /LKGP:.*openai/);
  assert.ok(
    costSaverDecision.reason.includes(costSaverDecision.finalScore.toFixed(3)),
    `expected reason to include score, got: ${costSaverDecision.reason}`
  );
});

test("lkgp — keeps the pool order on routes that do not put price first (#24692)", () => {
  const pool = [
    cand({
      provider: "openai",
      model: "openai/flagship",
      costPer1MTokens: 15,
      connectionId: "conn-flagship",
    }),
    cand({
      provider: "openai",
      model: "openai/mini",
      costPer1MTokens: 0.5,
      connectionId: "conn-mini",
    }),
  ];
  const { "cost-saver": priceFirst, ...otherPacks } = MODE_PACKS;
  const routes: [string, ScoringWeights | undefined][] = [
    ["no weights", undefined],
    ["default", DEFAULT_WEIGHTS],
    ["price tied with health", { ...priceFirst, health: priceFirst.costInv }],
    ...Object.entries(otherPacks),
  ];

  for (const [route, weights] of routes) {
    const decision = getStrategy("lkgp").select(pool, {
      taskType: "coding",
      lastKnownGoodProvider: "openai",
      weights,
    });
    assert.equal(decision.strategy, "lkgp", route);
    assert.equal(decision.model, "openai/flagship", route);
    assert.equal(decision.connectionId, "conn-flagship", route);
    assert.equal(decision.candidatesConsidered, 1, route);
  }
});

test("lkgp — keeps a conversation on its model unless another one clearly wins", () => {
  const first = cand({ provider: "openai", model: "openai/first", costPer1MTokens: 3 });
  const held = cand({ provider: "openai", model: "openai/held", costPer1MTokens: 1.1 });
  const cheapest = cand({ provider: "openai", model: "openai/cheapest", costPer1MTokens: 1 });
  const select = (pool: ProviderCandidate[], heldCandidate?: ProviderCandidate) =>
    getStrategy("lkgp").select(pool, {
      taskType: "default",
      lastKnownGoodProvider: "openai",
      weights: MODE_PACKS["cost-saver"],
      heldCandidate,
    }).model;

  assert.equal(select([first, held, cheapest]), "openai/cheapest");
  assert.equal(select([first, held, cheapest], held), "openai/held");

  const failing = { ...held, quotaRemaining: 0, circuitBreakerState: "HALF_OPEN" as const };
  assert.equal(select([first, failing, cheapest], failing), "openai/cheapest");
});

test("lkgp — a price-first route keeps its model once that model is measured (#24692)", () => {
  const select = (used: Partial<ProviderCandidate>, unused: Partial<ProviderCandidate>) =>
    getStrategy("lkgp").select(
      [
        cand({ provider: "openai", model: "openai/used", ...used }),
        cand({ provider: "openai", model: "openai/unused", ...unused }),
        cand({ provider: "openai", model: "openai/dear", costPer1MTokens: 20, ...unused }),
      ],
      {
        taskType: "default",
        lastKnownGoodProvider: "openai",
        weights: MODE_PACKS["cost-saver"],
      }
    ).model;
  const guess = { p95LatencyMs: 1500, latencyStdDev: 750, latencyAssumed: true };
  const slow = { p95LatencyMs: 6000, latencyStdDev: 3000, latencyAssumed: false };
  const fast = { ...slow, p95LatencyMs: 900, latencyStdDev: 100 };

  assert.equal(select(guess, guess), "openai/used");
  assert.equal(select(slow, guess), "openai/used", "a guess does not beat a measured latency");
  assert.equal(select(slow, fast), "openai/unused", "between measured models, speed counts");
});

test("lkgp — preserves provider stickiness when another provider has a cheaper candidate", () => {
  const pool = [
    cand({
      provider: "other",
      model: "other/ultra-cheap",
      costPer1MTokens: 0.01,
      connectionId: "conn-other",
    }),
    cand({
      provider: "openai",
      model: "openai/flagship",
      costPer1MTokens: 15,
      connectionId: "conn-flagship",
    }),
    cand({
      provider: "openai",
      model: "openai/mini",
      costPer1MTokens: 0.5,
      connectionId: "conn-mini",
    }),
  ];

  const decision = getStrategy("lkgp").select(pool, {
    taskType: "default",
    lastKnownGoodProvider: "openai",
    weights: MODE_PACKS["cost-saver"],
  });

  assert.equal(decision.strategy, "lkgp");
  assert.equal(decision.provider, "openai");
  assert.equal(decision.model, "openai/mini");
  assert.equal(decision.connectionId, "conn-mini");
  assert.equal(decision.candidatesConsidered, 2);
});

test("lkgp — honors taskType and custom weights on a route that puts price first", () => {
  const codingPool = [
    cand({
      provider: "openai",
      model: "openai/generic-model",
      costPer1MTokens: 2,
      p95LatencyMs: 400,
      connectionId: "conn-generic",
    }),
    cand({
      provider: "openai",
      model: "openai/my-coder-pro",
      costPer1MTokens: 2,
      p95LatencyMs: 400,
      connectionId: "conn-coder",
    }),
  ];

  const codingWeights: ScoringWeights = { ...MODE_PACKS["quality-first"], costInv: 0.4 };
  const codingDecision = getStrategy("lkgp").select(codingPool, {
    taskType: "coding",
    lastKnownGoodProvider: "openai",
    weights: codingWeights,
  });
  const expectedCoding = scorePool(codingPool, "coding", codingWeights, getTaskFitness)[0];

  assert.equal(codingDecision.strategy, "lkgp");
  assert.equal(codingDecision.provider, "openai");
  assert.equal(codingDecision.model, "openai/my-coder-pro");
  assert.equal(codingDecision.connectionId, "conn-coder");
  assert.equal(codingDecision.candidatesConsidered, 2);
  assert.equal(codingDecision.finalScore, expectedCoding.score);

  const priceThenLatencyWeights: ScoringWeights = {
    quota: 0,
    health: 0,
    costInv: 0.6,
    latencyInv: 0.4,
    taskFit: 0,
    stability: 0,
    tierPriority: 0,
    tierAffinity: 0,
    specificityMatch: 0,
    contextAffinity: 0,
    cacheAffinity: 0,
    sessionAvailability: 0,
    resetWindowAffinity: 0,
    connectionDensity: 0,
    quality: 0,
    reliability: 0,
  };
  const latencyPool = [
    cand({
      provider: "openai",
      model: "openai/slow",
      costPer1MTokens: 2,
      p95LatencyMs: 4000,
      connectionId: "conn-slow",
    }),
    cand({
      provider: "openai",
      model: "openai/fast",
      costPer1MTokens: 2,
      p95LatencyMs: 100,
      connectionId: "conn-fast",
    }),
  ];

  const latencyDecision = getStrategy("lkgp").select(latencyPool, {
    taskType: "default",
    lastKnownGoodProvider: "openai",
    weights: priceThenLatencyWeights,
  });

  assert.equal(latencyDecision.strategy, "lkgp");
  assert.equal(latencyDecision.provider, "openai");
  assert.equal(latencyDecision.model, "openai/fast");
  assert.equal(latencyDecision.connectionId, "conn-fast");
  assert.equal(latencyDecision.candidatesConsidered, 2);
});

test("lkgp — honors manifestHint when scoring remembered provider candidates", () => {
  const originalTierConfig = getTierConfig();
  const makeHint = (
    recommendedMinTier: RoutingHint["recommendedMinTier"],
    score: number
  ): RoutingHint => ({
    tierAssignments: new Map(),
    specificity: {
      score,
      breakdown: {
        codeComplexity: 0,
        mathComplexity: 0,
        reasoningDepth: 0,
        contextSize: 0,
        toolCalling: 0,
        domainSpecificity: 0,
      },
      rulesTriggered: [],
      inputTokens: 10,
      confidence: 1,
    },
    specificityLevel: score <= 15 ? "simple" : "expert",
    recommendedMinTier,
    eligibleTargets: [],
    overqualifiedTargets: [],
    underqualifiedTargets: [],
    strategyModifier: recommendedMinTier === "free" ? "prefer-free" : "require-premium",
  });

  const tierWeights: ScoringWeights = {
    quota: 0,
    health: 0,
    costInv: 0.6,
    latencyInv: 0,
    taskFit: 0,
    stability: 0,
    tierPriority: 0,
    tierAffinity: 0.2,
    specificityMatch: 0.2,
    contextAffinity: 0,
    cacheAffinity: 0,
    sessionAvailability: 0,
    resetWindowAffinity: 0,
    connectionDensity: 0,
    quality: 0,
    reliability: 0,
  };

  try {
    setTierConfig({
      modelOverrides: [
        { provider: "lkgp-hint-provider", modelPattern: "tier-premium", tier: "premium" },
        { provider: "lkgp-hint-provider", modelPattern: "tier-free", tier: "free" },
      ],
    });

    const pool = [
      cand({
        provider: "lkgp-hint-provider",
        model: "tier-premium",
        connectionId: "conn-premium",
      }),
      cand({
        provider: "lkgp-hint-provider",
        model: "tier-free",
        connectionId: "conn-free",
      }),
    ];

    const freeHint = makeHint("free", 10);
    const freeDecision = getStrategy("lkgp").select(pool, {
      taskType: "default",
      lastKnownGoodProvider: "lkgp-hint-provider",
      weights: tierWeights,
      manifestHint: freeHint,
    });
    assert.equal(freeDecision.strategy, "lkgp");
    assert.equal(freeDecision.model, "tier-free");
    assert.equal(freeDecision.connectionId, "conn-free");
    assert.equal(freeDecision.candidatesConsidered, 2);

    const premiumHint = makeHint("premium", 80);
    const premiumDecision = getStrategy("lkgp").select(pool, {
      taskType: "default",
      lastKnownGoodProvider: "lkgp-hint-provider",
      weights: tierWeights,
      manifestHint: premiumHint,
    });
    assert.equal(premiumDecision.strategy, "lkgp");
    assert.equal(premiumDecision.model, "tier-premium");
    assert.equal(premiumDecision.connectionId, "conn-premium");
    assert.equal(premiumDecision.candidatesConsidered, 2);
  } finally {
    setTierConfig(originalTierConfig);
  }
});

test("lkgp — excludes OPEN candidates on the remembered provider before scoring and falls back if all are OPEN", () => {
  const partialOpenPool = [
    cand({
      provider: "openai",
      model: "openai/cheap-open",
      costPer1MTokens: 0.01,
      circuitBreakerState: "OPEN",
      connectionId: "conn-open",
    }),
    cand({
      provider: "openai",
      model: "openai/healthy",
      costPer1MTokens: 5,
      circuitBreakerState: "CLOSED",
      connectionId: "conn-healthy",
    }),
    cand({
      provider: "other",
      model: "other/cheap",
      costPer1MTokens: 0.01,
      circuitBreakerState: "CLOSED",
      connectionId: "conn-other",
    }),
  ];

  const partialDecision = getStrategy("lkgp").select(partialOpenPool, {
    taskType: "default",
    lastKnownGoodProvider: "openai",
    weights: MODE_PACKS["cost-saver"],
  });
  assert.equal(partialDecision.strategy, "lkgp");
  assert.equal(partialDecision.provider, "openai");
  assert.equal(partialDecision.model, "openai/healthy");
  assert.equal(partialDecision.connectionId, "conn-healthy");
  assert.equal(partialDecision.candidatesConsidered, 1);

  const allOpenPool = [
    cand({
      provider: "openai",
      model: "openai/open-1",
      circuitBreakerState: "OPEN",
      connectionId: "conn-open-1",
    }),
    cand({
      provider: "openai",
      model: "openai/open-2",
      circuitBreakerState: "OPEN",
      connectionId: "conn-open-2",
    }),
    cand({
      provider: "other",
      model: "other/healthy",
      circuitBreakerState: "CLOSED",
      connectionId: "conn-other",
    }),
  ];

  const fallbackDecision = getStrategy("lkgp").select(allOpenPool, {
    taskType: "default",
    lastKnownGoodProvider: "openai",
    weights: MODE_PACKS["cost-saver"],
  });
  assert.equal(fallbackDecision.strategy, "rules");
  assert.equal(fallbackDecision.provider, "other");
  assert.equal(fallbackDecision.model, "other/healthy");
  assert.equal(fallbackDecision.connectionId, "conn-other");
});

// ── selectWithStrategy + registry ─────────────────────────────────────────────
test("selectWithStrategy — dispatches by name", () => {
  const pool = [
    cand({ provider: "a", costPer1MTokens: 9 }),
    cand({ provider: "b", costPer1MTokens: 1 }),
  ];
  assert.equal(selectWithStrategy(pool, ctx, "cost").provider, "b");
});

test("selectWithStrategy — unknown strategy silently falls back to rules", () => {
  const pool = [cand({ provider: "a" })];
  const d = selectWithStrategy(pool, ctx, "totally-unknown-strategy");
  assert.equal(d.strategy, "rules");
});

test("listStrategies — exposes every registered strategy + aliases", () => {
  const names = listStrategies().map((s) => s.name);
  assert.ok(names.includes("score"), "listStrategies missing 'score'");
  for (const n of [
    "rules",
    "cost",
    "eco",
    "latency",
    "fast",
    "sla-aware",
    "sla",
    "lkgp",
    "nadir",
    "decision",
  ]) {
    assert.ok(names.includes(n), `listStrategies missing '${n}'`);
  }
});
