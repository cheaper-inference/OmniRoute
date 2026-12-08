// Bisection of a red batch when a suspect PR is withdrawn on the way by its label removed, its head
// moved or its closing (tick.withdrawalMergesLeftover; any other reason tick.revalidate drops a PR
// for only takes it out of its segment, as before). The withdrawal is read at a boundary: once for
// the whole root batch when its bisection starts, then for each segment when it is composed. From
// there everything that has no verdict yet is composed as ONE candidate, in the order of the root
// batch, instead of one candidate per leftover half. Nothing in flight is cancelled, a failed read
// is never taken for a withdrawal, and a bisection nobody leaves composes the same candidates.
import assert from "node:assert/strict";
import test from "node:test";
import { advanceBisection, startBisection } from "../../../scripts/merge-queue/bisect.mjs";
import {
  candidateRef,
  initialState,
  validEventFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { summarizeBisections } from "../../../scripts/merge-queue/history-archive.mjs";
import { withdrawalMergesLeftover } from "../../../scripts/merge-queue/tick.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const NOW = "2026-11-13T12:00:00.000Z";
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
/** The PRs of every candidate composed so far, oldest first. */
const candidates = (state) => ofType(state, "batch-started").map((e) => e.prs);
const merged = (h) => [...h.gh.pulls.values()].filter((p) => p.merged).map((p) => p.number);

/** A green base verdict for the harness base tip: a red batch on it is blamed on its PRs. */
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

/** A live harness on a green base with prs queued (one root batch) and culprits red. */
async function queued(prs, culprits = [], options = {}) {
  const h = createHarness({ mode: "live", ...options });
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  await greenBase(h);
  for (const n of culprits) h.world.culprits.add(n);
  for (const n of prs) h.addPr(n);
  return h;
}

/** Tick once with the CI of whatever is in flight reported. */
async function step(h) {
  const before = await h.state();
  if (before.inFlight) h.runCi(before.inFlight.candidateSha, { kind: before.inFlight.kind });
  await h.tick();
  return h.state();
}

const unlabel = (h, n) => {
  h.gh.pulls.get(n).labels = [];
};

/**
 * The PRs the next tick reads (gh.getPull) before it lists the open PRs: the re-reads of the
 * landing and of the composition, and the culprit's. The queue snapshot that follows reads every
 * labelled PR on every tick, bisection or not.
 */
async function frontierReads(h) {
  const from = h.gh.reads.length;
  const state = await step(h);
  const reads = h.gh.reads.slice(from);
  const end = reads.findIndex((r) => r.method === "listOpenPulls");
  assert.notEqual(end, -1, "the tick listed the open PRs");
  const heads = new Set([...h.gh.pulls.values()].map((p) => p.headSha));
  const perPull = new Set(["getPull", "listPullFileManifest", "listIssueTimeline"]);
  const before = reads.slice(0, end);
  return {
    state,
    pulls: before.filter((r) => r.method === "getPull").map((r) => r.args[0]),
    /** GETs of those re-reads: the PR, its files, its timeline and the statuses of its head. */
    gets: before.filter(
      (r) => perPull.has(r.method) || (r.method === "listCommitStatuses" && heads.has(r.args[0]))
    ).length,
  };
}

/** Root batch b1 of [1..5] red, its first half b2 = [1, 2, 3] in flight (the shape of b64). */
async function firstHalfInFlight(culprits) {
  const h = await queued([1, 2, 3, 4, 5], culprits);
  await step(h); // b1 composed
  const state = await step(h); // b1 red: [1, 2, 3] first
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [1, 2, 3],
    [4, 5],
  ]);
  return h;
}

// ───────────────────────────── the leftover is merged ─────────────────────────────

test("batch of 5, red half, culprit withdrawn: the leftover is one candidate in the batch order, and lands", async () => {
  const h = await firstHalfInFlight([1]);
  unlabel(h, 1); // its author takes it out while [1, 2, 3] runs
  let state = await step(h); // [1, 2, 3] red: split, #1 is gone, the rest is merged
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 3, 4, 5]]);
  assert.equal(state.inFlight.bisect.rootBatchId, "b1");
  const dequeued = ofType(state, "pr-dequeued");
  assert.deepEqual(
    dequeued.map((e) => [e.batchId, e.prs, e.detail]),
    [["b1", [1], "withdrawn: queue label removed"]]
  );
  const started = ofType(state, "batch-started").at(-1);
  assert.equal(started.kind, "segment");
  assert.equal(started.root, "b1");
  assert.equal("recomposed" in started, false, "not the same PRs composed again");
  assert.match(started.detail, /^bisect of b1: 4 PR\(s\) on [0-9a-f]{12}; /);
  assert.match(started.detail, /; merged leftover: #1 withdrawn$/);
  assert.deepEqual(started.mergedAfter, [1], "the PR whose withdrawal merged the leftover");

  state = await step(h); // the merged leftover is green: all four land
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [2, 3, 4, 5]);
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4, 5],
    [1, 2, 3],
    [2, 3, 4, 5],
  ]);
  assert.equal(h.world.pushes.length, 3, "root, half, leftover: not one candidate per half");
  assert.equal(state.counters.culprits, 0, "nobody was isolated");
  assert.equal(state.counters.bisections, 1);
  assert.equal(state.counters.landedPrs, 4);
  assert.deepEqual(ofType(state, "culprit-found"), [], "the queue blamed nobody");
});

test("the merged leftover is red: split in halves as any red segment, no second merge; a second withdrawal merges again", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [1, 3]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3, 4] first
  unlabel(h, 1);
  let state = await step(h); // [1, 2, 3, 4] red, #1 gone: the leftover merged
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5, 6, 7, 8]);

  state = await step(h); // the leftover is red too (#3): the usual halves, nothing merged
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [2, 3, 4, 5],
    [6, 7, 8],
  ]);
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
  assert.equal(ofType(state, "bisect-split").at(-1).batchId, "b3");

  unlabel(h, 3);
  state = await step(h); // [2, 3, 4, 5] red, #3 gone: merged again
  assert.deepEqual(nums(state.inFlight.prs), [2, 4, 5, 6, 7, 8]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 4, 5, 6, 7, 8]]);

  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [2, 4, 5, 6, 7, 8]);
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4, 5, 6, 7, 8],
    [1, 2, 3, 4],
    [2, 3, 4, 5, 6, 7, 8],
    [2, 3, 4, 5],
    [2, 4, 5, 6, 7, 8],
  ]);
  assert.equal(state.counters.culprits, 0);
  assert.equal(state.counters.bisections, 1, "one bisection all along");
});

test("the merged leftover is red and nobody else leaves: the culprit is isolated by its own red run", async () => {
  const h = await firstHalfInFlight([1, 4]);
  unlabel(h, 1);
  let state = await step(h); // leftover [2, 3, 4, 5]
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
  state = await h.drain();
  assert.deepEqual(candidates(state).slice(2), [[2, 3, 4, 5], [2, 3], [4, 5], [4], [5]]);
  assert.deepEqual(merged(h), [2, 3, 5]);
  assert.equal(state.counters.culprits, 1);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => [e.batchId, e.prs]),
    [["b6", [4]]],
    "only the PR with a red run of its own"
  );
  assert.deepEqual(h.gh.pulls.get(4).labels, []);
});

// ───────────────────────────── before the first split ─────────────────────────────

for (const gone of [1, 5]) {
  test(`#${gone} withdrawn while the root batch is re-run: the first candidate is the batch without it, not split`, async () => {
    const h = await queued([1, 2, 3, 4, 5], [gone], { flakyReruns: 1 });
    await step(h); // b1 composed
    let state = await step(h); // b1 red: its failed jobs are re-run once
    assert.equal(state.history.at(-1).type, "flaky-rerun");
    unlabel(h, gone);
    h.rerunCi(state.inFlight.candidateSha, { pass: false });
    await h.tick(); // red again: the whole batch is re-read once, and #gone is out
    state = await h.state();
    const rest = [1, 2, 3, 4, 5].filter((n) => n !== gone);
    assert.deepEqual(candidates(state), [[1, 2, 3, 4, 5], rest]);
    assert.deepEqual(state.inFlight.bisect.segments.map(nums), [rest], "one segment, no halves");
    assert.equal(state.inFlight.bisect.steps, 0);
    assert.deepEqual(
      state.history.slice(-4).map((e) => [e.type, e.batchId, e.prs]),
      [
        ["checks-red", "b1", [1, 2, 3, 4, 5]],
        ["bisect-split", "b1", [1, 2, 3, 4, 5]],
        ["pr-dequeued", "b1", [gone]],
        ["batch-started", "b2", rest],
      ]
    );
    assert.equal(
      ofType(state, "bisect-split")[0].detail,
      `batch of 5 red: #${gone} withdrawn, testing ${rest.map((n) => "#" + n).join(", ")} first`
    );
    const started = ofType(state, "batch-started").at(-1);
    assert.deepEqual(
      [started.kind, started.root, started.mergedAfter, "recomposed" in started],
      ["segment", "b1", [gone], false]
    );
    assert.match(started.detail, new RegExp(`; merged leftover: #${gone} withdrawn$`));
    state = await step(h);
    assert.equal(state.inFlight, null);
    assert.deepEqual(merged(h), rest);
    assert.equal(h.world.pushes.length, 2, "the root batch and one candidate");
    assert.equal(state.counters.bisections, 1);
    assert.equal(state.counters.culprits, 0);
  });
}

test("several PRs withdrawn before the first split: what is left is one segment, even a single PR", async () => {
  const h = await queued([1, 2, 3], [1]);
  await step(h); // b1 composed
  unlabel(h, 1);
  unlabel(h, 3);
  let state = await step(h); // b1 red
  assert.deepEqual(candidates(state), [[1, 2, 3], [2]]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2]]);
  const started = ofType(state, "batch-started").at(-1);
  assert.deepEqual(started.mergedAfter, [1, 3]);
  assert.match(started.detail, /; merged leftover: #1, #3 withdrawn$/);
  assert.equal(
    ofType(state, "bisect-split")[0].detail,
    "batch of 3 red: #1, #3 withdrawn, testing #2 first"
  );
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [2]);
});

test("the batch without the withdrawn PR is red: split in halves, and its culprit needs a red run of its own", async () => {
  const h = await queued([1, 2, 3, 4, 5], [2, 5]);
  await step(h); // b1 composed
  unlabel(h, 5);
  let state = await step(h); // b1 red: [1, 2, 3, 4] in one segment
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
  state = await h.drain();
  assert.deepEqual(candidates(state), [[1, 2, 3, 4, 5], [1, 2, 3, 4], [1, 2], [1], [2], [3, 4]]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[2]]
  );
  assert.deepEqual(merged(h), [1, 3, 4]);
});

test("every PR withdrawn before the first split: the bisection ends there, nothing composed", async () => {
  const h = await queued([1, 2], [2]);
  await step(h); // b1 composed
  unlabel(h, 1);
  unlabel(h, 2);
  const state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(
    state.history.map((e) => e.type),
    ["batch-started", "checks-red", "bisect-split", "pr-dequeued", "pr-dequeued"]
  );
  assert.equal(
    ofType(state, "bisect-split")[0].detail,
    "batch of 2 red: #1, #2 withdrawn, nothing left to test"
  );
  assert.equal(h.world.pushes.length, 1);
  assert.equal(state.counters.bisections, 1);
});

test("startBisection with split false: one segment of the whole list, a single PR included", () => {
  const prs = [1, 2, 3].map((n) => ({ n, head: fakeSha(`head-${n}`) }));
  assert.deepEqual(startBisection(prs, "b1", { split: false }), {
    rootBatchId: "b1",
    segments: [prs],
    culprits: [],
    landed: [],
    steps: 0,
    hang: false,
  });
  assert.deepEqual(startBisection(prs, "b1").segments, [prs.slice(0, 2), prs.slice(2)]);
  const one = startBisection(prs.slice(0, 1), "b1", { split: false, hang: true });
  assert.deepEqual(one.segments, [[prs[0]]]);
  assert.equal(one.hang, true);
  assert.deepEqual(advanceBisection(one, "red").culprit, prs[0], "blamed by its own red run only");
  assert.throws(() => startBisection([], "b1", { split: false }), /at least 1 PR/);
});

test("a segment emptied by the withdrawal: what follows it is still merged", async () => {
  const h = await queued([1, 2, 3, 4], [1]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2] first
  unlabel(h, 1);
  const state = await step(h); // [1, 2] red: [1] is next, and #1 is gone
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 3, 4]]);
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4],
    [1, 2],
    [2, 3, 4],
  ]);
});

// ───────────────────────────── what is not merged ─────────────────────────────

test("a PR withdrawn in a pending segment while another set is the red one: only that PR leaves, later", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [1]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3, 4] first
  unlabel(h, 6); // in [5, 6, 7, 8], which waits; the red set is [1, 2, 3, 4]
  let read = await frontierReads(h); // [1, 2, 3, 4] red: [1, 2] next
  assert.deepEqual(read.pulls, [1, 2], "only the segment being composed is read");
  assert.deepEqual(read.state.inFlight.bisect.segments.map(nums), [
    [1, 2],
    [3, 4],
    [5, 6, 7, 8],
  ]);
  assert.deepEqual(ofType(read.state, "pr-dequeued"), []);

  read = await frontierReads(h); // [1, 2] red: [1] next
  assert.deepEqual(nums(read.state.inFlight.prs), [1]);
  const state = await step(h); // [1] red: the culprit; the rest in one candidate, as before
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5, 7, 8]);
  assert.deepEqual(
    ofType(state, "pr-dequeued").map((e) => [e.prs, e.detail]),
    [[[6], "withdrawn: queue label removed"]]
  );
  assert.doesNotMatch(ofType(state, "batch-started").at(-1).detail, /merged leftover/);
  assert.equal(state.counters.culprits, 1);
});

test("a waiting segment whose turn comes after the rest of the red set landed is what is left of it: merged", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [1]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3, 4] first
  await step(h); // [1, 2, 3, 4] red: [1, 2] next
  let state = await step(h); // [1, 2] red: [1] next
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[1], [2], [3, 4], [5, 6, 7, 8]]);
  h.world.culprits.clear(); // what failed does not fail again: [1] and [2] will both land
  unlabel(h, 3); // waits in [3, 4] while [1, 2] is the red set
  state = await step(h); // [1] lands; [2] next
  assert.deepEqual(nums(state.inFlight.prs), [2]);
  assert.deepEqual(ofType(state, "pr-dequeued"), [], "#3 is not read before its segment's turn");
  state = await step(h); // [2] lands; [3, 4] is short of #3 and [5, 6, 7, 8] waits behind it
  assert.deepEqual(nums(state.inFlight.prs), [4, 5, 6, 7, 8]);
  assert.match(ofType(state, "batch-started").at(-1).detail, /merged leftover: #3 withdrawn$/);
});

test("a PR of the second half of a red SEGMENT is seen when that half is composed: a split reads its first half only", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [4]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3, 4] first
  unlabel(h, 4); // it will be in the second half of the next split
  const read = await frontierReads(h); // [1, 2, 3, 4] red: [1, 2] next, as before
  assert.deepEqual(read.pulls, [1, 2]);
  assert.deepEqual(read.state.inFlight.bisect.segments.map(nums), [
    [1, 2],
    [3, 4],
    [5, 6, 7, 8],
  ]);
  const state = await step(h); // [1, 2] lands; [3, 4] is short of #4: merged with what waits
  assert.deepEqual(nums(state.inFlight.prs), [3, 5, 6, 7, 8]);
  assert.deepEqual(ofType(state, "batch-started").at(-1).mergedAfter, [4]);
});

// ───────────────────────────── a candidate in flight ─────────────────────────────

test("a withdrawal while a candidate runs cancels nothing: the decision waits for its verdict", async () => {
  const h = await firstHalfInFlight([1]);
  const before = (await h.state()).inFlight;
  unlabel(h, 1);
  h.clock.advance(5);
  await h.tick(); // its checks are still pending
  const state = await h.state();
  assert.deepEqual(state.inFlight, before, "the same candidate, untouched");
  assert.equal(h.world.pushes.length, 2, "nothing composed");
  assert.equal(h.gh.branches.get(before.candidateRef), before.candidateSha, "its ref stays");
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  assert.deepEqual(
    h.writesOf("deleteBranch").filter((w) => w.args.includes(before.candidateRef)),
    [],
    "no candidate in flight is deleted"
  );
});

test("the withdrawn PR is in a candidate that turns green: not landed, composed again without it, nothing merged", async () => {
  const h = await firstHalfInFlight([4]);
  unlabel(h, 2); // in [1, 2, 3], which is green: the red is not explained by #2
  let state = await step(h);
  assert.deepEqual(h.world.lands, [], "a candidate that holds a withdrawn PR never lands");
  const rejected = ofType(state, "land-rejected").at(-1);
  assert.deepEqual(rejected.prs, [2]);
  assert.match(rejected.detail, /^batch changed before landing: #2 queue label removed/);
  assert.equal(rejected.held, false);
  assert.deepEqual(nums(state.inFlight.prs), [1, 3], "the same segment without #2");
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [1, 3],
    [4, 5],
  ]);
  const started = ofType(state, "batch-started").at(-1);
  assert.equal(started.recomposed, true);
  assert.doesNotMatch(started.detail, /merged leftover/);

  state = await h.drain();
  assert.deepEqual(candidates(state), [[1, 2, 3, 4, 5], [1, 2, 3], [1, 3], [4, 5], [4], [5]]);
  assert.deepEqual(merged(h), [1, 3, 5]);
  assert.equal(state.counters.culprits, 1);
});

// ───────────────────────────── what counts as withdrawn ─────────────────────────────

for (const [name, withdraw, why] of [
  [
    "head moved",
    (pull) => {
      pull.headSha = fakeSha("head-1-again");
    },
    /^withdrawn: head moved to [0-9a-f]{12}$/,
  ],
  [
    "closed",
    (pull) => {
      pull.state = "closed";
    },
    /^withdrawn: closed$/,
  ],
]) {
  test(
    "a suspect PR " + name + " is withdrawn like one that lost the label: the leftover is merged",
    async () => {
      const h = await firstHalfInFlight([1]);
      withdraw(h.gh.pulls.get(1));
      const state = await step(h);
      assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
      const dequeued = ofType(state, "pr-dequeued");
      assert.deepEqual(
        dequeued.map((e) => e.prs),
        [[1]]
      );
      assert.match(dequeued[0].detail, why);
      h.runCi(state.inFlight.candidateSha);
      await h.tick();
      assert.equal(h.world.lands.length, 1);
      assert.deepEqual(merged(h), [2, 3, 4, 5]);
    }
  );
}

// ───────────────────────────── what does not merge the leftover ─────────────────────────────

test("withdrawalMergesLeftover: only a removed queue label, a PR closed unmerged or a new head merge the leftover", () => {
  for (const code of ["queue-label-removed", "closed", "head-moved"]) {
    assert.equal(withdrawalMergesLeftover(code), true, code);
  }
  for (const code of [
    "already-merged",
    "base-changed",
    "blocked-label",
    "label-not-by-approver",
    "conflicting",
    "draft",
    "approval-missing",
    "protected-approval-missing",
    "pr-checks-not-green",
    "head-changed-after-label",
    "base-frozen",
    "parked",
    "in-flight",
    "shadow-processed",
    // revalidate joins several eligibility codes: none of them is one of the three
    "blocked-label, conflicting",
    "",
    null,
    undefined,
  ]) {
    assert.equal(withdrawalMergesLeftover(code), false, String(code));
  }
});

/** The same five steps as a60efc08: [1, 2, 3] red, [1, 2] next without #1, no merge. */
async function leavesWithoutMerge(withdraw, why, options = {}) {
  const h = await queued([1, 2, 3, 4, 5], [1], options);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3] first
  withdraw(h);
  const state = await step(h); // [1, 2, 3] red: [1, 2] next, short of #1, and nothing merged
  assert.deepEqual(nums(state.inFlight.prs), [2]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2], [3], [4, 5]]);
  const dequeued = ofType(state, "pr-dequeued");
  assert.deepEqual(
    dequeued.map((e) => e.prs),
    [[1]]
  );
  assert.match(dequeued[0].detail, why);
  const started = ofType(state, "batch-started").at(-1);
  assert.equal("mergedAfter" in started, false);
  assert.doesNotMatch(started.detail, /merged leftover/);
  assert.equal(
    h.logs.some((line) => /composed as one/.test(line)),
    false
  );
  return { h, state };
}

for (const [name, withdraw, why] of [
  [
    "retargeted",
    (h) => {
      h.gh.pulls.get(1).baseRef = "main";
    },
    /^withdrawn: base changed to main$/,
  ],
  [
    "given a block label",
    (h) => {
      h.gh.pulls.get(1).labels.push("hold");
    },
    /^withdrawn: blocked-label$/,
  ],
]) {
  test(`a suspect PR ${name} leaves its segment as before: the halves go on, nothing merged`, async () => {
    const { h } = await leavesWithoutMerge(withdraw, why);
    const state = await h.drain();
    assert.deepEqual(candidates(state), [[1, 2, 3, 4, 5], [1, 2, 3], [2], [3], [4, 5]]);
    assert.deepEqual(merged(h), [2, 3, 4, 5]);
    assert.equal(state.counters.culprits, 0);
    assert.equal(summarizeBisections(state.history)[0].merges, 0);
  });
}

test("shadow mode: a PR the other path merged meanwhile leaves its segment as already merged, nothing merged", async () => {
  const { state } = await leavesWithoutMerge(
    (h) => {
      Object.assign(h.gh.pulls.get(1), { merged: true, state: "closed" }); // same head
    },
    /^withdrawn: already merged$/,
    { mode: "shadow" }
  );
  assert.deepEqual(state.inFlight.bisect.landed, []);
});

test("a PR given a block label before the first split: the batch without it is split in halves, nothing merged", async () => {
  const h = await queued([1, 2, 3, 4, 5], [5]);
  await step(h); // b1 composed
  h.gh.pulls.get(5).labels.push("hold");
  const state = await step(h); // b1 red: the re-read drops #5, the rest is split as usual
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [1, 2],
    [3, 4],
  ]);
  assert.equal(
    ofType(state, "bisect-split")[0].detail,
    "batch of 5 red: #5 withdrawn, testing #1, #2 first"
  );
  const started = ofType(state, "batch-started").at(-1);
  assert.equal("mergedAfter" in started, false);
  assert.doesNotMatch(started.detail, /merged leftover/);
});

test("before the first split, only the PRs that left by label, close or push are named in mergedAfter", async () => {
  const h = await queued([1, 2, 3, 4, 5], [5]);
  await step(h); // b1 composed
  h.gh.pulls.get(2).labels.push("hold");
  unlabel(h, 5);
  const state = await step(h);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[1, 3, 4]], "one segment");
  assert.equal(
    ofType(state, "bisect-split")[0].detail,
    "batch of 5 red: #2, #5 withdrawn, testing #1, #3, #4 first"
  );
  assert.deepEqual(ofType(state, "batch-started").at(-1).mergedAfter, [5]);
});

test("a batch of 2 with one PR blocked before the first split: the other is tested alone, no merge", async () => {
  const h = await queued([1, 2], [2]);
  await step(h); // b1 composed
  h.gh.pulls.get(1).labels.push("hold");
  let state = await step(h);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2]]);
  assert.equal("mergedAfter" in ofType(state, "batch-started").at(-1), false);
  state = await step(h); // red: blamed by its own red run
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[2]]
  );
});

test("nothing to merge: the whole segment left and one segment waits: composed as it is, no merge recorded", async () => {
  const h = await queued([1, 2, 3, 4], [1, 3]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2] first
  await step(h); // [1, 2] red: [1] next
  let state = await step(h); // [1] red, the culprit: the rest [2, 3, 4] as one candidate
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4]);
  unlabel(h, 2);
  unlabel(h, 3);
  state = await step(h); // [2, 3, 4] red: [2, 3] next, both gone; [4] is what waits
  assert.deepEqual(nums(state.inFlight.prs), [4]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[4]]);
  const started = ofType(state, "batch-started").at(-1);
  assert.equal("mergedAfter" in started, false);
  assert.doesNotMatch(started.detail, /merged leftover/);
  assert.equal(
    h.logs.some((line) => /composed as one/.test(line)),
    false
  );
  state = await step(h);
  assert.equal(summarizeBisections(state.history)[0].merges, 0);
});

test("the cost of an INNOCENT PR leaving by its label: 8 PRs, culprit #3, #1 unlabelled while [1..4] runs", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [3]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2, 3, 4] first
  unlabel(h, 1);
  const state = await h.drain();
  // 8 candidates where the code before the merge spent 6 (root, [1..4], [2], [3, 4], [3],
  // [4..8]): the merge cannot tell an innocent withdrawal from a culprit's, and searches the
  // merged leftover [2..8] again from the top.
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4, 5, 6, 7, 8],
    [1, 2, 3, 4],
    [2, 3, 4, 5, 6, 7, 8],
    [2, 3, 4, 5],
    [2, 3],
    [2],
    [3],
    [4, 5, 6, 7, 8],
  ]);
  assert.equal(candidates(state).length, 8);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[3]]
  );
  assert.deepEqual(merged(h), [2, 4, 5, 6, 7, 8]);
});

// ───────────────────────────── nobody leaves ─────────────────────────────

test("a bisection nobody leaves: the same candidates; the root batch is re-read once, every later read is as before", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6], [5]);
  await step(h); // b1 composed
  const reads = [];
  const gets = [];
  for (let i = 0; i < 7; i++) {
    const read = await frontierReads(h);
    reads.push(read.pulls);
    gets.push(read.gets);
  }
  const state = await h.state();
  assert.equal(state.inFlight, null);
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4, 5, 6],
    [1, 2, 3],
    [4, 5, 6],
    [4, 5],
    [4],
    [5],
    [6],
  ]);
  assert.deepEqual(reads, [
    // b1 red: the whole batch is re-read once (before: its first half, [1, 2, 3]), and that read
    // serves the first half, which is not read a second time
    [1, 2, 3, 4, 5, 6],
    [1, 2, 3, 4, 5, 6], // [1, 2, 3] lands (re-read), then [4, 5, 6] is composed
    [4, 5], // [4, 5, 6] red
    [4], // [4, 5] red
    [4, 5], // [4] lands, then [5]
    [5, 6], // [5] red: the culprit is read once more, then the rest [6]
    [6], // [6] lands
  ]);
  // A re-read is 4 GETs a PR. The one cost of the whole bisection over the code before: the 3 PRs
  // of the second half at its start, floor(n / 2) PRs for a batch of n: 12 GETs here (24, was 12).
  // (The culprit is read with one GET, not re-read: 1 + 4 on the tick that isolates #5.)
  assert.deepEqual(gets, [24, 24, 8, 4, 8, 5, 4]);
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  for (const event of ofType(state, "batch-started")) {
    assert.doesNotMatch(event.detail, /merged leftover/);
    assert.equal("mergedAfter" in event, false);
  }
});

// ───────────────────────────── state and history ─────────────────────────────

test("the state saved with a merged leftover in flight is an ordinary one-segment bisection", async () => {
  const h = await firstHalfInFlight([1]);
  unlabel(h, 1);
  const state = await step(h);
  assert.deepEqual(validateState(state), []);
  // Nothing the code before the merge does not know: it loads this document and goes on from it.
  assert.deepEqual(Object.keys(state.inFlight.bisect), [
    "rootBatchId",
    "segments",
    "culprits",
    "landed",
    "steps",
    "hang",
  ]);
  assert.deepEqual(state.inFlight.bisect.segments.length, 1);
  assert.deepEqual(state.inFlight.bisect.segments[0], state.inFlight.prs);
  assert.equal(state.inFlight.bisect.steps, 1);
  assert.equal(state.inFlight.kind, "batch");
});

test("the state saved when the bisection starts short of a PR is an ordinary one-segment bisection too", async () => {
  const h = await queued([1, 2, 3, 4, 5], [5]);
  await step(h); // b1 composed
  unlabel(h, 5);
  const state = await step(h);
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(state.inFlight.bisect, {
    rootBatchId: "b1",
    segments: [state.inFlight.prs],
    culprits: [],
    landed: [],
    steps: 0,
    hang: false,
  });
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
});

test("summarizeBisections on a bisection with a merged leftover: two steps, the PR withdrawn, the rest landed, no culprit", async () => {
  const h = await firstHalfInFlight([1]);
  unlabel(h, 1);
  await step(h);
  const state = await step(h);
  const [b, ...rest] = summarizeBisections(state.history);
  assert.deepEqual(rest, []);
  const startedAt = state.history.find((e) => e.type === "bisect-split").at;
  const endedAt = state.history.findLast((e) => e.type === "landed").at;
  assert.deepEqual(b, {
    root: "b1",
    prs: [1, 2, 3, 4, 5],
    startedAt,
    endedAt,
    ended: true,
    partial: false,
    culprits: [],
    landed: [2, 3, 4, 5],
    withdrawn: [1],
    unresolved: [],
    outcome: "completed",
    abandonReason: null,
    steps: 2,
    recompositions: 0,
    merges: 1,
    durationMs: Date.parse(endedAt) - Date.parse(startedAt),
  });
});

test("summarizeBisections counts each merge: none, one at the start, two on the way", async () => {
  const none = await queued([1, 2, 3, 4], [4]);
  assert.equal(summarizeBisections((await none.drain()).history)[0].merges, 0);

  const atStart = await queued([1, 2, 3, 4, 5], [5]);
  await step(atStart); // b1 composed
  unlabel(atStart, 5);
  const [first] = summarizeBisections((await atStart.drain()).history);
  assert.deepEqual(
    [first.steps, first.merges, first.withdrawn, first.landed, first.culprits, first.outcome],
    [1, 1, [5], [1, 2, 3, 4], [], "completed"]
  );

  const twice = await queued([1, 2, 3, 4, 5, 6, 7, 8], [1, 3]);
  await step(twice); // b1 composed
  await step(twice); // b1 red: [1, 2, 3, 4] first
  unlabel(twice, 1);
  await step(twice); // merged: [2..8]
  await step(twice); // red (#3): [2, 3, 4, 5] next
  unlabel(twice, 3);
  const [second] = summarizeBisections((await twice.drain()).history);
  assert.deepEqual(
    [second.steps, second.merges, second.withdrawn, second.landed, second.outcome],
    [4, 2, [1, 3], [2, 4, 5, 6, 7, 8], "completed"]
  );
});

test("summarizeBisections takes the PRs of mergedAfter as withdrawn even without their pr-dequeued events", async () => {
  const h = await firstHalfInFlight([1]);
  unlabel(h, 1);
  await step(h);
  const state = await step(h);
  const [b] = summarizeBisections(state.history.filter((e) => e.type !== "pr-dequeued"));
  assert.deepEqual([b.withdrawn, b.unresolved, b.outcome], [[1], [], "completed"]);
});

// ───────────────────────────── the mergedAfter field ─────────────────────────────

const withEvent = (event) => ({
  ...initialState("release/v9.9.9", NOW),
  history: [{ at: NOW, batchId: "b2", type: "batch-started", ...event }],
});

test("mergedAfter is a list of PR numbers: validateState checks its shape, validEventFields drops a wrong one", () => {
  for (const mergedAfter of [[1], [1, 3], []]) {
    const event = { kind: "segment", root: "b1", mergedAfter };
    assert.deepEqual(validateState(withEvent(event)), [], JSON.stringify(mergedAfter));
    assert.deepEqual(validEventFields(event), event);
  }
  for (const mergedAfter of ["1", 1, true, null, ["1"], [0], [1.5], [{ n: 1 }]]) {
    const event = { kind: "segment", root: "b1", mergedAfter };
    assert.deepEqual(validateState(withEvent(event)), ["history[]"], JSON.stringify(mergedAfter));
    assert.deepEqual(validEventFields(event), { kind: "segment", root: "b1" });
  }
  // Shape only, on any event type: what a later version writes must still load.
  assert.deepEqual(validateState(withEvent({ type: "landed", mergedAfter: [7] })), []);
});

// ───────────────────────────── hang bisection, shadow stack, lost candidate ─────────────────────

test("hang bisection: the leftover is merged the same way, and stays a hang bisection (no retry of a timeout)", async () => {
  const h = await queued([1, 2, 3, 4, 5], [], { infraRetries: 1 });
  h.world.hangs.add(1);
  await step(h); // b1 composed
  let state = await step(h); // a job timed out: retried once as infrastructure
  assert.equal(state.inFlight.batchId, "b1-r1");
  state = await step(h); // timed out again: suspected hang on a green base, hang bisection
  assert.equal(state.inFlight.bisect.hang, true);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3]);
  unlabel(h, 1);
  state = await step(h); // [1, 2, 3] times out once: red at once, #1 is gone, the rest merged
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 3, 4, 5]]);
  assert.equal(state.inFlight.bisect.hang, true, "still a hang bisection");
  assert.equal(state.inFlight.bisect.rootBatchId, "b1-r1");
  assert.equal(state.inFlight.attempts, 0);
  assert.deepEqual(ofType(state, "batch-started").at(-1).mergedAfter, [1]);
  assert.equal(ofType(state, "infra-retry").length, 1, "only the root batch was retried");
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [2, 3, 4, 5]);
  assert.equal(state.counters.culprits, 0);
});

test("hang bisection: a PR withdrawn before it starts leaves one segment that keeps the hang flag", async () => {
  const h = await queued([1, 2, 3, 4, 5], [], { infraRetries: 1 });
  h.world.hangs.add(5);
  await step(h); // b1 composed
  await step(h); // retried once as infrastructure
  unlabel(h, 5);
  const state = await step(h); // suspected hang: the batch is re-read, #5 is out
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[1, 2, 3, 4]]);
  assert.equal(state.inFlight.bisect.hang, true);
  assert.deepEqual(ofType(state, "batch-started").at(-1).mergedAfter, [5]);
});

test("shadow mode: the merged leftover is composed on the would-land stack, like the segment it replaces", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6, 7, 8], [5], { mode: "shadow" });
  await step(h); // b1 composed
  let state = await step(h); // b1 red: [1, 2, 3, 4] first
  const first = state.inFlight;
  state = await step(h); // [1, 2, 3, 4] would land; [5, 6, 7, 8] is stacked on it
  assert.deepEqual(nums(state.inFlight.prs), [5, 6, 7, 8]);
  assert.equal(state.inFlight.baseSha, first.candidateSha);
  unlabel(h, 5);
  state = await step(h); // [5, 6, 7, 8] red: [5, 6] is short of #5, merged with [7, 8]
  assert.deepEqual(nums(state.inFlight.prs), [6, 7, 8]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[6, 7, 8]]);
  assert.deepEqual(state.inFlight.bisect.landed, [1, 2, 3, 4]);
  assert.equal(state.inFlight.baseSha, first.candidateSha, "on the would-land commit, not the tip");
  const started = ofType(state, "batch-started").at(-1);
  assert.match(started.detail, /\(shadow stack over [0-9a-f]{12}\)/);
  assert.match(started.detail, /; merged leftover: #5 withdrawn$/);
  assert.deepEqual(started.mergedAfter, [5]);
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(
    ofType(state, "would-land").map((e) => e.prs),
    [
      [1, 2, 3, 4],
      [6, 7, 8],
    ]
  );
  assert.deepEqual(h.world.lands, [], "shadow lands nothing");
  assert.deepEqual(
    h.gh.writes.filter((w) => w.method === "removeLabel"),
    []
  );
  assert.equal(state.counters.culprits, 0);
});

test("shadow mode: a PR withdrawn before the bisection starts leaves one segment on the base tip", async () => {
  const h = await queued([1, 2, 3, 4, 5], [5], { mode: "shadow" });
  await step(h); // b1 composed
  unlabel(h, 5);
  let state = await step(h);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
  assert.equal(state.inFlight.baseSha, BASE0);
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(ofType(state, "would-land").at(-1).prs, [1, 2, 3, 4]);
});

test("a lost candidate composed again short of a PR: merged, and recorded as recomposed", async () => {
  const h = await firstHalfInFlight([1]);
  const f = (await h.state()).inFlight;
  unlabel(h, 1);
  h.runCi(f.candidateSha, { infra: true }); // an infra failure: the same SHA would be retried
  h.gh.branches.delete(f.candidateRef); // but its ref is gone, and GitHub no longer serves the object
  await h.tick();
  const state = await h.state();
  assert.match(
    ofType(state, "error").at(-1).detail,
    /is gone from origin; recomposing #1, #2, #3$/
  );
  assert.deepEqual(nums(state.inFlight.prs), [2, 3, 4, 5]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 3, 4, 5]]);
  const started = ofType(state, "batch-started").at(-1);
  assert.deepEqual(
    [started.kind, started.root, started.recomposed, started.mergedAfter],
    ["segment", "b1", true, [1]]
  );
  const [b] = summarizeBisections((await h.drain()).history);
  assert.deepEqual(
    [b.steps, b.recompositions, b.merges, b.withdrawn, b.landed, b.outcome],
    [2, 1, 1, [1], [2, 3, 4, 5], "completed"]
  );
});

// ───────────────────────────── a read that fails ─────────────────────────────

/** GitHub answers 502 to the read of PR #n until the returned function is called. */
function failRead(h, n) {
  const getPull = h.gh.getPull;
  h.gh.getPull = async (number, ...rest) => {
    if (number === n)
      throw Object.assign(new Error(`GET pulls/${n} → 502: Bad Gateway`), { status: 502 });
    return getPull.call(h.gh, number, ...rest);
  };
  return () => {
    h.gh.getPull = getPull;
  };
}

test("a PR whose read fails is not withdrawn: the tick fails, nothing is merged, the next tick splits as usual", async () => {
  const h = await firstHalfInFlight([1]);
  const before = await h.state();
  h.runCi(before.inFlight.candidateSha); // [1, 2, 3] red: [1, 2] would be re-read next
  const restore = failRead(h, 2);
  await assert.rejects(h.tick(), /GET pulls\/2 → 502/);
  let state = await h.state();
  assert.deepEqual(state.inFlight.prs, before.inFlight.prs, "the red segment is still in flight");
  assert.deepEqual(state.inFlight.bisect, before.inFlight.bisect);
  assert.equal(h.world.pushes.length, 2, "nothing composed");
  assert.deepEqual(ofType(state, "pr-dequeued"), []);

  restore();
  await h.tick(); // the same verdict again, now with the PRs readable
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[1, 2], [3], [4, 5]]);
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  assert.equal("mergedAfter" in ofType(state, "batch-started").at(-1), false);
});

test("a failed read in the re-read of the root batch: the tick fails, the bisection starts on the next one with every PR", async () => {
  const h = await queued([1, 2, 3, 4, 5], [1]);
  let state = await step(h); // b1 composed
  h.runCi(state.inFlight.candidateSha);
  const restore = failRead(h, 5);
  await assert.rejects(h.tick(), /GET pulls\/5 → 502/);
  state = await h.state();
  assert.equal(state.inFlight.batchId, "b1");
  assert.equal(state.inFlight.bisect, null);
  assert.equal(state.counters.bisections, 0);
  assert.equal(h.world.pushes.length, 1);

  restore();
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [
    [1, 2, 3],
    [4, 5],
  ]);
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  assert.equal(state.counters.bisections, 1);
});
