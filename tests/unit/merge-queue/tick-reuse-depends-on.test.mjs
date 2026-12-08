// Validation reuse (M9) and declared dependencies (X.1) through whole ticks, on the tick fakes:
// the review findings of the first version, each as a scenario (reuse: a refused candidate is
// never reused, a reused candidate keeps a ref every reader rebuilds, the validated ref survives
// the next tick's cleanup; dependencies: a dependent that cannot go takes no place in the batch
// window, a dependency that is no pull request is not met, a base repair with a merged dependency
// keeps its lane).
import assert from "node:assert/strict";
import test from "node:test";
import { candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

/** Same base and heads compose to the same tree, as git does; GitHub's commit carries it. */
function sameTree(h) {
  const trees = new Map();
  const compose = h.modules.compose.composeCandidate.bind(h.modules.compose);
  h.modules.compose.composeCandidate = (input) => {
    const result = compose(input);
    if (result.candidateSha) {
      result.treeSha = fakeSha(`tree|${result.baseSha}|${result.included.map((p) => p.head)}`);
      trees.set(result.candidateSha, result.treeSha);
      h.gh.commits.add(result.candidateSha);
    }
    return result;
  };
  const getCommit = h.gh.getCommit.bind(h.gh);
  h.gh.getCommit = async (sha) => {
    const commit = await getCommit(sha);
    return trees.has(sha) ? { ...commit, treeSha: trees.get(sha) } : commit;
  };
}

function harness({ reuse = false, dependsOn = false } = {}) {
  const h = createHarness({ mode: "live" });
  h.config.reuse = { enabled: reuse, maxAgeMinutes: 120 };
  h.config.dependsOn = dependsOn;
  sameTree(h);
  return h;
}

/** CI for the candidate in flight, once. */
function ci(h, state) {
  const f = state.inFlight;
  if (f && !h.gh.checkRuns.has(f.candidateSha)) {
    h.runCi(f.candidateSha, { kind: f.kind === "base-check" ? "base-check" : "batch" });
  }
}

async function ticks(h, n) {
  for (let i = 0; i < n; i++) {
    await h.tick();
    ci(h, await h.state());
    h.clock.advance(5);
  }
}

/**
 * #1 and #2 green as b1, then a landing pause (queue refs unprotected) after the composition was
 * verified; the refs are protected again and the probe resumes: the next tick composes the same
 * heads on the same base.
 */
async function greenThenRecomposed(h) {
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const first = (await h.state()).inFlight;
  h.runCi(first.candidateSha);
  h.unprotect(first.candidateRef, "deletion");
  await h.tick();
  const paused = await h.state();
  assert.equal(paused.paused?.auto?.probe, "queue-refs-protected");
  h.gh.branchRules.delete(first.candidateRef);
  h.clock.advance(15);
  await h.tick();
  return { first, paused, state: await h.state() };
}

test("M9 tick: the same heads recomposed on the same base land the green candidate, no new CI run", async () => {
  const h = harness({ reuse: true });
  const { first, paused, state } = await greenThenRecomposed(h);
  assert.deepEqual(
    paused.validated.map((v) => v.candidateSha),
    [first.candidateSha],
    "recorded once the composition was verified"
  );
  assert.ok(
    h.gh.branches.has(first.candidateRef),
    "the next tick's cleanup kept the validated ref"
  );
  const f = state.inFlight;
  assert.equal(f.candidateSha, first.candidateSha);
  assert.equal(f.batchId, first.batchId, "the reused candidate keeps its batch id");
  assert.equal(f.candidateRef, candidateRef(BASE, f.batchId, f.candidateSha));
  assert.equal(f.reusedFrom, first.batchId);
  assert.equal(f.startedAt, h.clock.now(), "the checks clock starts at the reuse");
  assert.equal(state.counters.ciRuns, 1, "no second CI run");
  await h.tick();
  const landed = await h.state();
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 2]]
  );
  assert.deepEqual(landed.validated, [], "a landing leaves nothing to reuse on the old base");
});

test("M9 tick: reuse off, the same recomposition runs its own CI (as before)", async () => {
  const h = harness({ reuse: false });
  const { first, paused, state } = await greenThenRecomposed(h);
  assert.equal(paused.validated, undefined, "nothing recorded");
  assert.notEqual(state.inFlight.candidateSha, first.candidateSha);
  assert.equal(state.counters.ciRuns, 2);
});

test("M9 tick (R1): a candidate refused by verifyComposition is never reused", async () => {
  const h = harness({ reuse: true });
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const bad = (await h.state()).inFlight.candidateSha;
  const verify = h.modules.land.verifyComposition.bind(h.modules.land);
  h.modules.land.verifyComposition = (input) =>
    input.candidateSha === bad
      ? { ok: false, detail: "merge commit trailers differ" }
      : verify(input);
  h.runCi(bad);
  await h.tick();
  const state = await h.state();
  assert.notEqual(state.inFlight.candidateSha, bad, "a fresh candidate, not the refused one");
  assert.equal(state.inFlight.reusedFrom, undefined);
  assert.ok(!(state.validated ?? []).some((v) => v.candidateSha === bad));
  await ticks(h, 3);
  assert.equal((await h.state()).paused, null);
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 2]]
  );
});

test("M9 tick (R2): a reused candidate that turns red is read and bisected on its real ref", async () => {
  const h = harness({ reuse: true });
  const { state } = await greenThenRecomposed(h);
  const f = state.inFlight;
  const runs = h.gh.checkRuns.get(f.candidateSha);
  const gate = runs.find((r) => r.name === "Gate / CI");
  runs.push({
    ...gate,
    id: 9_999_999,
    conclusion: "failure",
    startedAt: "2026-11-13T12:40:00.000Z",
    completedAt: "2026-11-13T12:41:00.000Z",
  });
  h.clock.advance(15);
  await h.tick();
  const red = await h.state();
  assert.equal(red.inFlight.kind, "base-check");
  const parked = red.inFlight.pendingRed;
  assert.equal(
    candidateRef(BASE, parked.batchId, parked.candidateSha),
    f.candidateRef,
    "the ref rebuilt from the parked batch is the reused candidate's own"
  );
  assert.ok(h.gh.branches.has(f.candidateRef), "the parked batch's ref is the real one, kept");
  await ticks(h, 4);
  assert.ok(
    (await h.state()).history.some((e) => e.type === "bisect-split" && e.batchId === f.batchId),
    "the red verdict was read from the reused candidate's ref"
  );
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1], [2]]
  );
});

function bodies(h, map) {
  for (const [n, body] of map) h.gh.pulls.get(n).body = body;
}

test("X.1 tick (D1): dependents that cannot go take no place in the batch window", async () => {
  for (const dependsOn of [false, true]) {
    const h = harness({ dependsOn });
    h.config.batch = { ...h.config.batch, adaptive: false, maxSize: 2, minSize: 1 };
    for (const n of [1, 2, 3]) h.addPr(n);
    h.addPr(99, { labeled: false });
    Object.assign(h.gh.pulls.get(99), { state: "closed", merged: false });
    bodies(
      h,
      new Map([
        [1, "Depends-On: #99"],
        [2, "Depends-On: #99"],
      ])
    );
    await ticks(h, 4);
    const lands = h.world.lands.map((l) => l.prs);
    assert.deepEqual(lands, dependsOn ? [[3]] : [[1, 2], [3]], `dependsOn ${dependsOn}`);
  }
});

test("X.1 tick (D1b): a cycle at the head of the queue does not block the PR behind it", async () => {
  const h = harness({ dependsOn: true });
  h.config.batch = { ...h.config.batch, adaptive: false, maxSize: 2, minSize: 1 };
  for (const n of [1, 2, 3]) h.addPr(n);
  bodies(
    h,
    new Map([
      [1, "Depends-On: #2"],
      [2, "Depends-On: #1"],
    ])
  );
  await ticks(h, 3);
  assert.deepEqual(
    h.world.composeCalls.map((c) => c.prs),
    [[3]]
  );
});

test("X.1 tick (D2): a base repair whose dependency is merged keeps its lane", async () => {
  const h = harness({ dependsOn: true });
  h.addPr(4, { labeled: false });
  Object.assign(h.gh.pulls.get(4), { state: "closed", merged: true });
  h.addPr(5);
  h.addLane(5, h.config.lanes.baseRepairLabel);
  bodies(h, new Map([[5, "Depends-On: #4"]]));
  await ticks(h, 3);
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[5]]
  );
});

test("X.1 tick (D7): a Depends-On naming no pull request is a dependency never met, not a failed tick", async () => {
  for (const when of ["compose", "landing"]) {
    const h = harness({ dependsOn: true });
    h.addPr(1);
    h.addPr(2);
    if (when === "compose") bodies(h, new Map([[1, "Depends-On: #4242"]]));
    await h.tick();
    ci(h, await h.state());
    if (when === "landing") bodies(h, new Map([[1, "Depends-On: #4242"]]));
    await ticks(h, 3);
    const state = await h.state();
    assert.equal(state.failedTicks, undefined, when);
    assert.deepEqual(
      h.world.lands.map((l) => l.prs),
      [[2]],
      when
    );
  }
});

test("X.1 tick: a dependency outside the window lands first, then its dependent after it", async () => {
  const h = harness({ dependsOn: true });
  h.config.batch = { ...h.config.batch, adaptive: false, maxSize: 2, minSize: 1 };
  for (const n of [1, 2, 3]) h.addPr(n);
  bodies(h, new Map([[1, "Depends-On: #3"]]));
  await ticks(h, 6);
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[2], [3, 1]]
  );
});

test("X.1 tick: the dependency's head moves before landing: the chain leaves the batch", async () => {
  const h = harness({ dependsOn: true });
  h.addPr(1);
  h.addPr(2);
  bodies(h, new Map([[2, "Depends-On: #1"]]));
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual(f.dependsOn, { 2: [{ n: 1, head: fakeSha("head-1") }] });
  h.runCi(f.candidateSha);
  h.gh.pulls.get(1).headSha = fakeSha("head-1-moved");
  await h.tick();
  const rejected = (await h.state()).history.find((e) => e.type === "land-rejected");
  assert.match(rejected.detail, /#2 dependency #1 left the batch/);
  assert.deepEqual(h.world.lands, []);
});
