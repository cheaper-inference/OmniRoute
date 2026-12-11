// Check score and rank invariance for open-sse/services/autoCombo/scoring.ts.
import assert from "node:assert/strict";

import type {
  ProviderCandidate,
  ScoredProvider,
} from "@omniroute/open-sse/services/autoCombo/scoring.ts";

// Canonical ids and aliases from the provider registry and the dashboard's featuredProviders.ts.
export const SPONSOR_PROVIDER_IDS = [
  "cheaperinference",
  "cinf",
  "kimi",
  "kimi-coding",
  "kmc",
  "kimi-coding-apikey",
  "kmca",
  "kimi-web",
  "moonshot",
] as const;

// Match the resilience category and the registry's passthrough-model capability.
export const SPONSOR_RESILIENCE_PEERS = {
  cheaperinference: "synthetic",
  cinf: "synthetic",
  kimi: "openai",
  "kimi-coding": "cursor",
  kmc: "cursor",
  "kimi-coding-apikey": "openai",
  kmca: "openai",
  "kimi-web": "openai",
  moonshot: "openai",
} satisfies Record<(typeof SPONSOR_PROVIDER_IDS)[number], string>;

export const SYNTHETIC_PROVIDER_ID = "neutrality-fixture-peer";

type Candidate = ProviderCandidate & { connectionId: string };
type Scorer = (pool: Candidate[]) => ScoredProvider[];

export function makeMatchedCandidates(sponsor: string, costPer1MTokens = 1): Candidate[] {
  const candidate: Omit<Candidate, "provider" | "connectionId"> = {
    model: "neutrality-fixture-model",
    quotaRemaining: 80,
    quotaTotal: 100,
    circuitBreakerState: "CLOSED",
    costPer1MTokens,
    p95LatencyMs: 200,
    latencyStdDev: 20,
    errorRate: 0.05,
    quality: 0.7,
  };
  // Connection ids are stable row labels for comparing ranks after swapping provider ids.
  return [
    { ...candidate, provider: SYNTHETIC_PROVIDER_ID, connectionId: "first" },
    { ...candidate, provider: sponsor, connectionId: "second" },
  ];
}

export function assertProviderIdInvariance(
  score: Scorer,
  candidates: readonly Candidate[],
  sponsor: (typeof SPONSOR_PROVIDER_IDS)[number]
): void {
  const peer = candidates.find((candidate) => candidate.provider === SYNTHETIC_PROVIDER_ID);
  const sponsored = candidates.find((candidate) => candidate.provider === sponsor);
  assert.ok(peer && sponsored, `Pool must include ${sponsor} and ${SYNTHETIC_PROVIDER_ID}`);
  assert.deepEqual(
    { ...peer, provider: sponsor, connectionId: sponsored.connectionId },
    sponsored,
    `Candidates for ${sponsor} must have identical scoring inputs`
  );

  const original = score(candidates.map((candidate) => ({ ...candidate })));
  const swapped = score(
    candidates.map((candidate) => ({
      ...candidate,
      provider:
        candidate === sponsored
          ? peer.provider
          : candidate === peer
            ? sponsored.provider
            : candidate.provider,
    }))
  );

  const originalScores = new Map(original.map((row) => [row.connectionId, row.score]));
  const swappedScores = new Map(swapped.map((row) => [row.connectionId, row.score]));
  assert.equal(original.length, candidates.length, `Scorer changed the pool size for ${sponsor}`);
  assert.equal(swapped.length, candidates.length, `Scorer changed the swapped pool for ${sponsor}`);
  for (const { connectionId } of candidates) {
    assert.ok(
      originalScores.has(connectionId) && swappedScores.has(connectionId),
      `Scorer must return candidate ${connectionId} before and after swapping ${sponsor}`
    );
    assert.equal(
      swappedScores.get(connectionId),
      originalScores.get(connectionId),
      `Score changed for ${connectionId} after swapping ${sponsor} with ${peer.provider}`
    );
  }
  assert.equal(
    originalScores.get(sponsored.connectionId),
    originalScores.get(peer.connectionId),
    `${sponsor} and ${peer.provider} must tie with identical scoring inputs`
  );
  assert.deepEqual(
    swapped.map((row) => row.connectionId),
    original.map((row) => row.connectionId),
    `Rank order changed after swapping ${sponsor} with ${peer.provider}`
  );
}
