/**
 * #20624: with `routerStrategy: "latency"` the fastest model became the primary, but
 * the fallback tail after it kept the weighted cost/quota order. With p95 latencies of
 * 1 s, 20 s and 140 s, where the slowest model is the cheapest, a failure of the fastest
 * model fell back to the slowest one. The tail now follows the latency ranking.
 */
import { test, after } from "node:test";
import assert from "node:assert/strict";

const { resolveAutoStrategyOrder } =
  await import("@omniroute/open-sse/services/combo/resolveAutoStrategy.ts");
const { resetDbInstance } = await import("@/lib/db/core.ts");

// resolveAutoStrategyOrder reads the LKGP through the DB singleton; release the handle
// so the test runner does not hang on teardown.
after(() => {
  resetDbInstance();
});

const target = (provider: string, modelStr: string): never =>
  ({
    kind: "model",
    stepId: `${provider}-step`,
    executionKey: `${provider}>${modelStr}`,
    modelStr,
    provider,
    providerId: null,
    connectionId: null,
    weight: 1,
    label: null,
  }) as never;

const candidate = (
  provider: string,
  model: string,
  telemetry: { p95: number; ttft: number; tps: number; cost: number }
) => ({
  kind: "model",
  stepId: `${provider}-step`,
  executionKey: `${provider}>${model}`,
  modelStr: model,
  provider,
  model,
  quotaRemaining: 100,
  quotaTotal: 100,
  circuitBreakerState: "CLOSED",
  costPer1MTokens: telemetry.cost,
  // rankBySpeed also weighs TTFT, TPS and E2E latency and treats missing telemetry as the
  // pool median, so every speed signal follows the p95 order.
  p95LatencyMs: telemetry.p95,
  avgE2ELatencyMs: telemetry.p95,
  avgTtftMs: telemetry.ttft,
  avgTokensPerSecond: telemetry.tps,
  latencyStdDev: 10,
  errorRate: 0,
  failureRate: 0,
});

test("latency strategy orders the fallback tail by speed, not by the weighted score", async () => {
  const result = await resolveAutoStrategyOrder({
    orderedTargets: [
      target("openai", "fast-model"),
      target("anthropic", "medium-model"),
      target("gemini", "slow-model"),
    ],
    body: { messages: [{ role: "user", content: "hi" }] },
    combo: {
      id: "latency-tail-20624",
      name: "latency-tail-20624",
      autoConfig: {
        routerStrategy: "latency",
        candidatePool: ["openai", "anthropic", "gemini"],
        explorationRate: 0,
      },
    },
    settings: null,
    config: {},
    relayOptions: null,
    resilienceSettings: { quotaPreflight: { enabled: false } },
    log: { info() {}, warn() {}, error() {}, debug() {} },
    buildAutoCandidates: (async () => [
      candidate("openai", "fast-model", { p95: 1_000, ttft: 200, tps: 120, cost: 5 }),
      candidate("anthropic", "medium-model", { p95: 20_000, ttft: 2_000, tps: 40, cost: 30 }),
      candidate("gemini", "slow-model", { p95: 140_000, ttft: 9_000, tps: 5, cost: 0.01 }),
    ]) as never,
  } as never);

  assert.ok("orderedTargets" in result, "expected an ordering result, not an earlyResponse");
  assert.deepEqual(
    result.orderedTargets.map((entry: { executionKey: string }) => entry.executionKey),
    ["openai>fast-model", "anthropic>medium-model", "gemini>slow-model"]
  );
});
