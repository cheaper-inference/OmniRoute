import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_FAILOVER_POLICY,
  rankCandidates,
  scoreCandidate,
  shouldFailover,
  type RoutingCandidate,
} from "@/lib/routing/adaptiveRouting";

const candidate: RoutingCandidate = {
  providerId: "demo",
  modelId: "chat",
  capabilityScore: 1,
  healthScore: 1,
  allocation: "allow",
  circuit: "closed",
  quota: "healthy",
  modelPreference: 1,
};

test("a half-open candidate remains eligible with compounded warnings and capped latency", () => {
  const result = scoreCandidate({
    ...candidate,
    circuit: "half_open",
    allocation: "warn",
    quota: "unavailable",
    latencyMs: 45000,
    errorRate: 0.25,
  });
  assert.equal(result.eligible, true);
  assert.equal(result.score, 0.11475);
  assert.equal(result.factors.latency, 0.4);
  assert.ok(result.reasons.includes("allocation permitted with warning"));
  assert.ok(result.reasons.includes("latency 45000ms"));
  assert.ok(result.reasons.includes("25% recent errors"));
});

test("nonfinite telemetry uses defaults and excessive preferences cannot boost a score", () => {
  const result = scoreCandidate({
    ...candidate,
    healthScore: NaN,
    latencyMs: Infinity,
    modelPreference: 3,
    costPreference: 2,
    capabilityScore: 0.6,
  });
  assert.equal(result.score, 0.3);
  assert.equal(result.factors.health, 0.5);
  assert.equal(result.factors.latency, 1);
  assert.ok(result.reasons.includes("partial capability match"));
  assert.ok(result.reasons.includes("provider health degraded"));
});

test("ranking keeps rejection explanations when no candidate is eligible", () => {
  const result = rankCandidates([
    { ...candidate, allocation: "deny" },
    { ...candidate, providerId: "unreliable", errorRate: 1.5 },
    { ...candidate, providerId: "unsupported", capabilityScore: -1 },
  ]);
  assert.equal(result.selected, null);
  assert.equal(result.candidates.length, 3);
  assert.ok(result.candidates.every((entry) => !entry.eligible && entry.score === 0));
  assert.ok(
    result.candidates
      .find((entry) => entry.providerId === "demo")
      ?.reasons.includes("allocation denied")
  );
});

test("rate limit and timeout policies apply independently of network and server failures", () => {
  const failure = { providerId: "demo", retryable: true, message: "temporary" };
  const policy = { ...DEFAULT_FAILOVER_POLICY, retryRateLimited: false };
  assert.equal(shouldFailover({ ...failure, type: "rate_limit" }, policy), false);
  assert.equal(shouldFailover({ ...failure, type: "timeout" }, policy), true);
  const noTimeouts = { ...DEFAULT_FAILOVER_POLICY, retryTimeouts: false };
  assert.equal(shouldFailover({ ...failure, type: "rate_limit" }, noTimeouts), true);
  assert.equal(shouldFailover({ ...failure, type: "timeout" }, noTimeouts), false);
  for (const type of ["network_error", "provider_5xx"] as const) {
    assert.equal(shouldFailover({ ...failure, type }, policy), true);
    assert.equal(shouldFailover({ ...failure, type, retryable: false }, policy), false);
  }
  assert.equal(shouldFailover({ ...failure, type: "unknown" }, policy), false);
});
