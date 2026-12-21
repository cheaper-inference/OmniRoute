// A PR held by a parallel round (state.round) or by a link of a chain (state.stack) is in flight:
// eligibility acts on it no more than on a PR of state.inFlight (no comment, no label removed
// when it turns up conflicting while its candidate runs).
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { APPROVAL_CONTEXTS, initialState } from "../../../scripts/merge-queue/contracts.mjs";
import { evaluateEligibility } from "../../../scripts/merge-queue/eligibility.mjs";

const config = { ...loadConfig(), mode: "live" };
const BASE = "release/v3.8.54";
const HEAD = "1".repeat(40);
const NOW = "2026-11-13T12:00:00.000Z";
const iso = (m) => new Date(Date.parse(NOW) - m * 60000).toISOString();
const pull = {
  number: 101,
  state: "open",
  draft: false,
  merged: false,
  baseRef: BASE,
  headSha: HEAD,
  title: "t",
  author: "c",
  labels: [config.label],
  mergeable: false,
  mergeableState: "dirty",
  files: ["a.ts"],
  timeline: [
    { event: "labeled", actor: config.approvers[0], label: config.label, createdAt: iso(300) },
  ],
  headStatuses: [
    {
      context: APPROVAL_CONTEXTS.queue,
      state: "success",
      creator: `${config.appSlug}[bot]`,
      description: `approved by ${config.approvers[0]}`,
      createdAt: iso(300),
      targetUrl: null,
    },
  ],
  prGreenCheck: "success",
};
const ref = (n) => ({ n, head: HEAD, title: "t", author: "a", labeledAt: iso(30) });
const candidate = (batchId, seed) => ({
  batchId,
  candidateRef: `omni-queue/release-v3.8.54/${batchId}-${seed.repeat(12)}`,
  candidateSha: seed.repeat(40),
  baseSha: "4".repeat(40),
  treeSha: null,
  startedAt: iso(5),
  status: "testing",
});
const segment = [ref(101), ref(102), ref(103)];
const states = {
  inFlight: {
    ...initialState(BASE, NOW),
    inFlight: {
      ...candidate("b2", "3"),
      kind: "batch",
      prs: [ref(101)],
      stage: "testing",
      attempts: 0,
      bisect: null,
    },
  },
  round: {
    ...initialState(BASE, NOW),
    round: {
      rootBatchId: "b1",
      segment,
      bisect: { rootBatchId: "b1", segments: [segment], culprits: [], landed: [], steps: 1 },
      onto: null,
      startedAt: iso(5),
      probes: [{ ...candidate("b2", "3"), prs: [ref(102)], size: 1 }],
    },
  },
  stack: {
    ...initialState(BASE, NOW),
    inFlight: {
      ...candidate("b2", "3"),
      kind: "batch",
      prs: [ref(102)],
      stage: "testing",
      attempts: 0,
      bisect: null,
    },
    stack: [
      {
        ...candidate("b3", "5"),
        baseSha: "3".repeat(40),
        compareSha: "4".repeat(40),
        prs: [ref(101)],
        chainPrs: [ref(102)],
      },
    ],
  },
};

for (const [name, state] of Object.entries(states)) {
  test(`a conflicting PR held by ${name} is in flight: no action on it`, () => {
    const verdict = evaluateEligibility(pull, { config, freezeIssues: [], state, now: NOW });
    assert.ok(
      verdict.reasons.some((r) => r.code === "in-flight"),
      JSON.stringify(verdict.reasons)
    );
    assert.deepEqual(verdict.actions, []);
  });
}

test("a PR no state holds is acted on (the control)", () => {
  const verdict = evaluateEligibility(pull, {
    config,
    freezeIssues: [],
    state: initialState(BASE, NOW),
    now: NOW,
  });
  assert.ok(!verdict.reasons.some((r) => r.code === "in-flight"));
  assert.ok(verdict.actions.length > 0, "a conflict is commented on and the label removed");
});
