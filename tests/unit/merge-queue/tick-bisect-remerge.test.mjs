// Bisection of a red batch when a suspect PR is withdrawn on the way (its label removed, its head
// moved, closed: whatever tick.revalidate drops). The withdrawal is read at a segment boundary,
// when the segment that holds the PR is composed; from there everything that has no verdict yet
// is composed as ONE candidate, in the order of the root batch, instead of one candidate per
// leftover half. Nothing in flight is cancelled, and a bisection nobody leaves runs as before.
import assert from "node:assert/strict";
import test from "node:test";
import { candidateRef, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import { summarizeBisections } from "../../../scripts/merge-queue/history-archive.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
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
  return {
    state,
    pulls: reads
      .slice(0, end)
      .filter((r) => r.method === "getPull")
      .map((r) => r.args[0]),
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
  assert.match(started.detail, /; leftover merged after #1 was withdrawn$/);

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

test("withdrawn before the first split, while the root batch is re-run: the first candidate is the batch without it", async () => {
  const h = await queued([1, 2, 3, 4, 5], [1], { flakyReruns: 1 });
  await step(h); // b1 composed
  let state = await step(h); // b1 red: its failed jobs are re-run once
  assert.equal(state.history.at(-1).type, "flaky-rerun");
  unlabel(h, 1);
  h.rerunCi(state.inFlight.candidateSha, { pass: false });
  await h.tick(); // red again: split, and the first half is short of #1
  state = await h.state();
  assert.deepEqual(candidates(state), [
    [1, 2, 3, 4, 5],
    [2, 3, 4, 5],
  ]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[2, 3, 4, 5]]);
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [2, 3, 4, 5]);
  assert.equal(h.world.pushes.length, 2);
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
  assert.doesNotMatch(ofType(state, "batch-started").at(-1).detail, /leftover merged/);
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
  assert.match(
    ofType(state, "batch-started").at(-1).detail,
    /leftover merged after #3 was withdrawn$/
  );
});

test("a PR of the second half withdrawn before the split is seen when that half is composed: no extra read", async () => {
  const h = await queued([1, 2, 3, 4, 5], [5]);
  await step(h); // b1 composed
  unlabel(h, 5);
  const read = await frontierReads(h); // b1 red: [1, 2, 3] first, as before
  assert.deepEqual(read.pulls, [1, 2, 3]);
  assert.deepEqual(nums(read.state.inFlight.prs), [1, 2, 3]);
  let state = await step(h); // [1, 2, 3] lands; [4, 5] is composed without #5
  assert.deepEqual(nums(state.inFlight.prs), [4]);
  state = await step(h);
  assert.equal(state.inFlight, null);
  assert.deepEqual(merged(h), [1, 2, 3, 4]);
  assert.equal(h.world.pushes.length, 3);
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
  assert.doesNotMatch(started.detail, /leftover merged/);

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
  [
    "retargeted",
    (pull) => {
      pull.baseRef = "main";
    },
    /^withdrawn: base changed to main$/,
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

// ───────────────────────────── nobody leaves ─────────────────────────────

test("a bisection nobody leaves: the same candidates and the same PR reads as before", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6], [5]);
  await step(h); // b1 composed
  const reads = [];
  for (let i = 0; i < 7; i++) reads.push((await frontierReads(h)).pulls);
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
    [1, 2, 3], // b1 red: the first half is re-read before it is composed
    [1, 2, 3, 4, 5, 6], // [1, 2, 3] lands (re-read), then [4, 5, 6] is composed
    [4, 5], // [4, 5, 6] red
    [4], // [4, 5] red
    [4, 5], // [4] lands, then [5]
    [5, 6], // [5] red: the culprit is read once more, then the rest [6]
    [6], // [6] lands
  ]);
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  for (const event of ofType(state, "batch-started")) {
    assert.doesNotMatch(event.detail, /leftover merged/);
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
    durationMs: Date.parse(endedAt) - Date.parse(startedAt),
  });
});
