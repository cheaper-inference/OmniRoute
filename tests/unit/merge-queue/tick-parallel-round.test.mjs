// Parallel bisection rounds (config.parallel.prefixes, M6): a known-red set is narrowed by ONE
// round of cumulative prefixes in flight at once, the largest green prefix lands (the tree that
// lands is the tree its run tested), the culprit is between it and the first red prefix, a culprit
// is dequeued only after its own red run, and the prefixes the decision no longer needs are
// abandoned (decision 14): their runs are cancelled by a later tick, after the save that took them
// out of the in-flight state. Without config.parallel nothing of this exists (the serial halves).
import assert from "node:assert/strict";
import test from "node:test";
import {
  afterRound,
  decideRound,
  isKnownRed,
  prefixCuts,
} from "../../../scripts/merge-queue/bisect.mjs";
import {
  STATE_BRANCH,
  candidateRef,
  dropStaleParallelFields,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { flightOf } from "../../../scripts/merge-queue/dashboard.mjs";
import { serializeState } from "../../../scripts/merge-queue/state.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const pr = (n) => ({ n, head: fakeSha(`head-${n}`), title: `t${n}`, author: "a", labeledAt: "x" });

async function greenBase(h) {
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    {
      baseSha: BASE0,
      ref: candidateRef(BASE, "b0", BASE0),
      status: "green",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.equal((await h.store.save(BASE, state, version, "seed: base green")).ok, true);
}

/** A live harness on a green base, prs queued as one root batch, `prefixes` per round. */
async function queued(prs, culprits = [], { prefixes = 3, mode = "live" } = {}) {
  const h = createHarness({ mode });
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  if (prefixes) h.config.parallel = { prefixes };
  await greenBase(h);
  for (const n of culprits) h.world.culprits.add(n);
  for (const n of prs) h.addPr(n);
  return h;
}

/**
 * Tick once with the CI of what is in flight reported: the candidate, or the round's prefixes
 * (`only`: the sizes whose CI reports; the others stay pending). Every SHA whose CI reported is
 * recorded in h.ranShas: the invariant check below reads it.
 */
async function step(h, { only = null, ci = true } = {}) {
  h.ranShas ??= new Set();
  const before = await h.state();
  const report = (sha, kind) => {
    if (h.ranShas.has(sha)) return;
    h.ranShas.add(sha);
    h.runCi(sha, { kind });
  };
  if (ci && before.inFlight) report(before.inFlight.candidateSha, before.inFlight.kind);
  if (ci && before.round) {
    for (const p of before.round.probes) {
      if (!only || only.includes(p.size)) report(p.candidateSha, "batch");
    }
  }
  await h.tick();
  const after = await h.state();
  assert.deepEqual(validateState(after), [], "every saved document is valid");
  assertLandedWhatWasTested(h);
  return after;
}

/** Invariant of every landing: the commit that lands is a candidate whose own run was green. */
function assertLandedWhatWasTested(h) {
  for (const land of h.world.lands) {
    assert.ok(
      isGreen(h, land.candidateSha),
      `landed ${land.candidateSha.slice(0, 12)} whose own run was not green`
    );
  }
}

function isGreen(h, sha) {
  const composition = h.world.compositions.get(sha);
  if (!composition || !h.ranShas.has(sha)) return false;
  return !composition.prs.some((n) => h.world.culprits.has(n));
}

async function drain(h, max = 30) {
  let state = await h.state();
  for (let i = 0; i < max && (state.inFlight || state.round || i === 0); i++) state = await step(h);
  return state;
}

// ─────────────────────────────── pure functions ───────────────────────────────

test("prefixCuts: n/4, n/2, 3n/4 for 3 prefixes, within [1, m-1], deduplicated", () => {
  assert.deepEqual(prefixCuts(8, 3), [2, 4, 6]);
  assert.deepEqual(prefixCuts(12, 3), [3, 6, 9]);
  assert.deepEqual(prefixCuts(12, 2), [4, 8]);
  assert.deepEqual(prefixCuts(3, 3), [1, 2]);
  assert.deepEqual(prefixCuts(2, 4), [1]);
  assert.deepEqual(prefixCuts(1, 3), []);
  assert.deepEqual(prefixCuts(8, 9), [2, 3, 5, 6], "capped at 4 prefixes");
  assert.deepEqual(prefixCuts(8, 0), []);
});

test("decideRound: the first red prefix decides at once; all green → the largest lands, red = m", () => {
  const p = (size, status) => ({ size, status });
  assert.deepEqual(decideRound([p(2, "testing"), p(4, "red")], 8), { decided: false });
  assert.deepEqual(decideRound([p(2, "red"), p(4, "testing"), p(6, "testing")], 8), {
    decided: true,
    green: 0,
    red: 2,
  });
  assert.deepEqual(decideRound([p(6, "green"), p(2, "green"), p(4, "red")], 8), {
    decided: true,
    green: 2,
    red: 4,
  });
  assert.deepEqual(decideRound([p(2, "green"), p(4, "green"), p(6, "green")], 8), {
    decided: true,
    green: 6,
    red: 8,
  });
  // a green prefix above the first red one (a flaky verdict) never lands
  assert.deepEqual(decideRound([p(2, "red"), p(4, "green")], 8), {
    decided: true,
    green: 0,
    red: 2,
  });
});

test("afterRound: green prefix, then the known-red range, then the rest, then the waiting segments", () => {
  const seg = range(1, 8).map(pr);
  const bisect = {
    rootBatchId: "b1",
    segments: [seg, [pr(9)]],
    culprits: [],
    landed: [],
    steps: 1,
  };
  const next = afterRound(bisect, seg, { green: 4, red: 6 }, 3);
  assert.deepEqual(next.segments.map(nums), [[1, 2, 3, 4], [5, 6], [7, 8], [9]]);
  assert.deepEqual(next.knownRed, [5, 6]);
  assert.equal(next.steps, 4);
  const none = afterRound(bisect, seg, { green: 0, red: 2 }, 3);
  assert.deepEqual(none.segments.map(nums), [[1, 2], [3, 4, 5, 6, 7, 8], [9]]);
  assert.throws(() => afterRound(bisect, seg, { green: 4, red: 4 }, 3), /invalid decision/);
  assert.equal(isKnownRed([5, 6], [pr(5), pr(6)]), true);
  assert.equal(isKnownRed([5, 6], [pr(5)]), false);
  assert.equal(isKnownRed(undefined, [pr(5)]), false);
});

// ─────────────────────────────── default = today ───────────────────────────────

test("without config.parallel a red batch of 8 splits in halves and writes no round field", async () => {
  const h = await queued(range(1, 8), [7], { prefixes: 0 });
  await step(h); // b1 composed
  const state = await step(h); // b1 red: halves
  assert.equal(state.round, undefined);
  assert.equal(state.abandoned, undefined);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
  ]);
  assert.equal("knownRed" in state.inFlight.bisect, false);
  const final = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 6, 8]);
  assert.equal(final.round, undefined);
});

test("parallel.prefixes 1 is the serial path too", async () => {
  const h = await queued(range(1, 8), [7], { prefixes: 1 });
  await step(h);
  const state = await step(h);
  assert.equal(state.round, undefined);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
});

// ─────────────────────────────── a round, position by position ───────────────────────────────

test("batch of 8, culprit #7: prefixes 2, 4, 6 at once on one tip; 6 green lands, #7 dequeued after its own run", async () => {
  const h = await queued(range(1, 8), [7]);
  await step(h); // b1 composed
  let state = await step(h); // b1 red: a round of prefixes
  assert.equal(state.inFlight, null, "a round is never together with a candidate");
  assert.deepEqual(
    state.round.probes.map((p) => [p.size, nums(p.prs), p.status]),
    [
      [2, [1, 2], "testing"],
      [4, [1, 2, 3, 4], "testing"],
      [6, [1, 2, 3, 4, 5, 6], "testing"],
    ]
  );
  assert.equal(new Set(state.round.probes.map((p) => p.baseSha)).size, 1, "one tip for all");
  assert.equal(state.round.probes[0].baseSha, BASE0);
  for (const p of state.round.probes)
    assert.equal(h.gh.branches.get(p.candidateRef), p.candidateSha);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /^round of 3 prefixes of 8 PRs \(2, 4, 6\)/
  );

  state = await step(h); // every prefix green: 6 lands
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 6]);
  const six = ofType(state, "batch-started").find((e) => e.prs.length === 6);
  assert.equal(h.world.lands.at(-1).candidateSha, six.sha, "the prefix commit itself lands");
  // [7, 8] is known red on the landed tip: split without a run, #7 composed alone
  assert.deepEqual(nums(state.inFlight.prs), [7]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[7], [8]]);

  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 6, 8]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[7]]
  );
  // root + 3 prefixes + #7 + #8: 6 runs (the serial halves spend 7)
  assert.equal(h.world.pushes.length, 6);
  assert.equal(state.round, undefined);
  assert.equal(state.abandoned, undefined);
});

test("culprit #1: the smallest prefix red decides alone; 4 and 6 abandoned, their runs cancelled by the next tick", async () => {
  const h = await queued(range(1, 8), [1]);
  await step(h);
  let state = await step(h); // round
  const [, p4, p6] = state.round.probes;
  // the larger prefixes' runs are still in progress
  for (const p of [p4, p6]) {
    h.workflowRun(p.candidateSha, { headBranch: p.candidateRef, status: "in_progress" });
  }
  state = await step(h, { only: [2] }); // prefix 2 red: decided without the others
  assert.equal(state.round, undefined);
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    [p4.batchId, p6.batchId]
  );
  assert.deepEqual(h.writesOf("cancelWorkflowRun"), [], "nothing cancelled before the save");
  assert.deepEqual(nums(state.inFlight.prs), [1], "[1, 2] known red: split, #1 alone");
  assert.ok(h.gh.branches.has(p4.candidateRef), "the abandoned refs stay until the cancel");

  state = await step(h); // the cancel tick; #1 red: culprit
  assert.equal(h.writesOf("cancelWorkflowRun").length, 2);
  assert.equal(state.abandoned, undefined);
  assert.equal(h.gh.branches.has(p4.candidateRef), false, "ref deleted after the save");
  assert.equal(h.gh.branches.has(p6.candidateRef), false);
  state = await drain(h);
  assert.deepEqual(merged(h), range(2, 8));
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[1]]
  );
});

test("culprit #4 of 8: prefix 2 green, 4 red → 2 lands, the culprit is in [3, 4]", async () => {
  const h = await queued(range(1, 8), [4]);
  await step(h);
  await step(h);
  let state = await step(h, { only: [2, 4] });
  assert.deepEqual(merged(h), [1, 2]);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
  assert.equal(state.abandoned.length, 1, "prefix 6 was still running");
  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 5, 6, 7, 8]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[4]]
  );
});

test("12 PRs, culprit #9: two rounds (3, 6, 9 then 1, 2 of [7, 8, 9]), each lands its green prefix", async () => {
  const h = await queued(range(1, 12), [9]);
  await step(h);
  let state = await step(h);
  assert.deepEqual(
    state.round.probes.map((p) => p.size),
    [3, 6, 9]
  );
  state = await step(h); // 3, 6 green, 9 red → 6 lands; [7, 8, 9] known red → second round
  assert.deepEqual(merged(h), range(1, 6));
  assert.deepEqual(
    state.round.probes.map((p) => nums(p.prs)),
    [[7], [7, 8]]
  );
  assert.equal(state.round.probes[0].baseSha, h.gh.branches.get(BASE), "on the landed tip");
  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[9]]
  );
});

test("no culprit left (the red was the last PR of the round's set): the suffix lands after its own run", async () => {
  const h = await queued(range(1, 8), [8]);
  await step(h);
  await step(h);
  let state = await step(h); // 2, 4, 6 green → 6 lands; [7, 8] known red → [7]
  assert.deepEqual(merged(h), range(1, 6));
  state = await drain(h);
  assert.deepEqual(merged(h), range(1, 7));
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[8]]
  );
});

// ─────────────────────────────── inputs that change mid-round ───────────────────────────────

test("a PR of the green prefix moves its head while the round runs: nothing stale lands, it is recomposed", async () => {
  const h = await queued(range(1, 8), [7]);
  await step(h);
  let state = await step(h);
  const six = state.round.probes.find((p) => p.size === 6);
  h.gh.pulls.get(3).headSha = fakeSha("head-3-new");
  state = await step(h);
  assert.ok(
    !h.world.lands.some((l) => l.candidateSha === six.candidateSha),
    "the prefix holding the old head never lands"
  );
  assert.match(ofType(state, "land-rejected").at(-1).detail, /#3/);
  state = await drain(h);
  assert.ok(!merged(h).includes(7));
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[7]]
  );
});

test("a prefix whose run is cancelled or fails on infrastructure counts as red: it costs runs, never blames", async () => {
  const h = await queued(range(1, 8), [8]);
  await step(h);
  let state = await step(h);
  const six = state.round.probes.find((p) => p.size === 6);
  h.ranShas = new Set([six.candidateSha]);
  h.runCi(six.candidateSha, { infra: true });
  state = await step(h, { only: [2, 4] });
  assert.deepEqual(merged(h), [1, 2, 3, 4], "the largest green prefix below the infra red lands");
  state = await drain(h);
  assert.deepEqual(merged(h), range(1, 7));
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[8]],
    "only the PR red on its own run is blamed"
  );
});

test("the round is saved and re-read mid-way: pending ticks change nothing, the verdicts decide later", async () => {
  const h = await queued(range(1, 8), [5]);
  await step(h);
  const started = await step(h);
  const pending = await step(h, { ci: false });
  assert.deepEqual(pending.round, started.round, "a tick without verdicts keeps the round as is");
  const { state: stored } = await h.store.load(BASE);
  assert.deepEqual(stored.round, started.round, "the stored document carries the round");
  assert.deepEqual(
    flightOf(stored).prs.map((p) => p.n),
    range(1, 8),
    "the dashboard sees it"
  );
  const half = await step(h, { only: [2] });
  assert.ok(half.round, "prefix 2 green alone decides nothing");
  assert.equal(half.round.probes[0].status, "green");
  const done = await step(h, { only: [4, 6] });
  assert.equal(done.round, undefined);
  assert.deepEqual(merged(h), [1, 2, 3, 4]);
});

test("a paused queue leaves the round as is", async () => {
  const h = await queued(range(1, 8), [5]);
  await step(h);
  const started = await step(h);
  const { state, version } = await h.store.load(BASE);
  state.paused = {
    reason: "manual",
    since: state.updatedAt,
    baseSha: null,
    detail: "x",
    issue: null,
  };
  assert.equal((await h.store.save(BASE, state, version, "pause")).ok, true);
  const after = await step(h);
  assert.deepEqual(after.round, started.round);
  assert.deepEqual(merged(h), []);
});

// ─────────────────────────────── the stored document ───────────────────────────────

test("validateState: a round is never together with a candidate; probes are cumulative prefixes on one tip", async () => {
  const h = await queued(range(1, 8), [5]);
  await step(h);
  const state = await step(h);
  assert.deepEqual(validateState(state), []);
  const bad = (mutate) => {
    const copy = structuredClone(state);
    mutate(copy);
    return validateState(copy);
  };
  assert.ok(bad((s) => (s.inFlight = { ...s.round.probes[0] })).length > 0);
  assert.ok(
    bad((s) => (s.round.probes[1].prs = s.round.probes[1].prs.slice(1))).includes(
      "round.probes[1].prs"
    )
  );
  assert.ok(
    bad((s) => (s.round.probes[2].baseSha = fakeSha("other"))).includes("round.probes[2].baseSha")
  );
  assert.ok(bad((s) => (s.round.probes[1].size = 2)).includes("round.probes[1].size"));
  assert.ok(bad((s) => (s.round.probes[2].size = 8)).includes("round.probes[2].size"));
  assert.ok(
    bad((s) => (s.round.probes[0].status = "abandoned")).includes("round.probes[0].status")
  );
  assert.ok(bad((s) => (s.abandoned = [{ batchId: "b9" }])).includes("abandoned[0]"));
  assert.ok(bad((s) => (s.round.probes = [])).includes("round.probes"));
});

/**
 * Store `state` as an older engine writes it: the raw document, past the new validation (the
 * older engine carries round / stack / abandoned along untouched while it changes inFlight).
 */
async function storeAsOlderEngine(h, mutate) {
  const { state, version } = await h.store.load(BASE);
  mutate(state);
  const result = await h.gh.putFileContent(stateFilePath(BASE), {
    branch: STATE_BRANCH,
    message: "older engine",
    content: serializeState(state),
    sha: version,
  });
  assert.ok(result?.ok, "stored");
}

/** A root batch an older engine composed: a candidate the new state does not know. */
function olderCandidate(prs) {
  const sha = fakeSha("older-engine");
  return {
    batchId: "b9",
    kind: "batch",
    candidateRef: candidateRef(BASE, "b9", sha),
    candidateSha: sha,
    baseSha: BASE0,
    treeSha: null,
    prs,
    stage: "testing",
    startedAt: "2026-11-13T12:30:00.000Z",
    attempts: 0,
    bisect: null,
  };
}

test("rollback and back: a round an older engine carried next to its own batch is dropped on load, not refused", async () => {
  const h = await queued(range(1, 8), [5]);
  await step(h);
  const started = await step(h);
  const probes = started.round.probes.map((p) => p.candidateRef);
  await storeAsOlderEngine(h, (s) => {
    s.inFlight = olderCandidate(s.round.segment);
  });
  const result = await h.tick();
  assert.ok(
    result.decisions.some(
      (d) => d === "stored round dropped: it no longer holds with the rest of the state"
    ),
    result.decisions.join("\n")
  );
  const after = await h.state();
  assert.equal(after.round, undefined);
  assert.equal(after.inFlight.batchId, "b9", "the older engine's batch goes on");
  assert.deepEqual(validateState(after), []);
  for (const ref of probes) assert.equal(h.gh.branches.has(ref), false, `${ref} deleted`);
});

test("dropStaleParallelFields: keeps what holds, drops what does not, never throws", () => {
  const segment = range(1, 3).map((n) => ({
    n,
    head: fakeSha(n),
    title: "t",
    author: "a",
    labeledAt: "2026-11-13T12:00:00.000Z",
  }));
  const malformed = { round: { probes: [7], segment: [null, 3] }, inFlight: null, abandoned: [{}] };
  const { state, dropped } = dropStaleParallelFields(malformed);
  assert.deepEqual(dropped, ["round", "abandoned"]);
  assert.equal("round" in state, false);
  assert.ok(malformed.round, "the input is not mutated");
  assert.deepEqual(
    validateState({ round: { probes: [7], segment } }).length > 0,
    true,
    "no TypeError"
  );
  assert.deepEqual(dropStaleParallelFields({ inFlight: null }).dropped, []);
});

test("one cancel GitHub refuses (409) never stops the other abandoned runs from being cancelled", async () => {
  const h = await queued(range(1, 8), [1]);
  await step(h);
  let state = await step(h);
  const [, p4, p6] = state.round.probes;
  for (const p of [p4, p6]) {
    h.workflowRun(p.candidateSha, { headBranch: p.candidateRef, status: "in_progress" });
  }
  const runOf = (p) => h.gh.workflowRuns.findLast((r) => r.headSha === p.candidateSha).id;
  const refused = runOf(p4);
  h.gh.writeError = (method, args) =>
    method === "cancelWorkflowRun" && args[0] === refused ? new Error("409 run completed") : null;
  state = await step(h, { only: [2] });
  assert.equal(state.abandoned.length, 2);
  state = await step(h);
  assert.deepEqual(
    h.writesOf("cancelWorkflowRun").map((w) => w.args[0]),
    [runOf(p6)],
    "the second run is cancelled after the first was refused"
  );
  assert.equal(state.abandoned, undefined);
});
