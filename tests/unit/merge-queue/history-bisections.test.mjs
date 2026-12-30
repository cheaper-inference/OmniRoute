// Bisections derived from the queue's events (history-archive.summarizeBisections). The queue
// has no event that ends a bisection: a reader tells from the structured fields of batch-started
// (kind, root) which candidates belong to which root batch, and from their outcomes how it ended.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { appendEvent, candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { parseArgs, runCli, USAGE } from "../../../scripts/merge-queue/cli.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { summarizeBisections } from "../../../scripts/merge-queue/history-archive.mjs";
import { createStateStore } from "../../../scripts/merge-queue/state.mjs";
import { startFakeGitHub } from "./helpers/fake-github.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");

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

/** A live harness on a green base with prs queued and culprits red. */
async function queued(prs, culprits = []) {
  const h = createHarness({ mode: "live" });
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

const at = (state, type, batchId) =>
  state.history.findLast((e) => e.type === type && (!batchId || e.batchId === batchId)).at;

// ───────────────────────────── from real ticks ─────────────────────────────

test("one culprit: the bisection ends with it, the rest landed", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6], [5]);
  const state = await h.drain();
  const [b, ...rest] = summarizeBisections(state.history);
  assert.deepEqual(rest, []);
  const endedAt = state.history.findLast(
    (e) => e.type === "culprit-found" || e.type === "landed"
  ).at;
  assert.deepEqual(b, {
    root: "b1",
    prs: [1, 2, 3, 4, 5, 6],
    startedAt: at(state, "bisect-split", "b1"),
    endedAt,
    ended: true,
    partial: false,
    culprits: [5],
    landed: [1, 2, 3, 4, 6],
    withdrawn: [],
    unresolved: [],
    outcome: "completed",
    abandonReason: null,
    steps: h.world.pushes.length - 1,
    recompositions: 0,
    merges: 0,
    durationMs: Date.parse(endedAt) - Date.parse(at(state, "bisect-split", "b1")),
  });
  assert.equal(b.steps, 6, "every candidate after the root batch");
  assert.equal(state.counters.bisections, 1);
});

test("two culprits: both are named", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6], [2, 5]);
  const state = await h.drain();
  const [b, ...rest] = summarizeBisections(state.history);
  assert.deepEqual(rest, []);
  assert.deepEqual(b.culprits, [2, 5]);
  assert.deepEqual(b.landed, [1, 3, 4, 6]);
  assert.deepEqual(b.unresolved, []);
  assert.equal(b.ended, true);
  assert.equal(b.steps, h.world.pushes.length - 1);
});

test("no culprit: a red root batch whose segments all land (the red did not repeat)", async () => {
  const h = await queued([1, 2, 3, 4], [2]);
  await step(h); // b1 composed
  await step(h); // b1 red: split, [1, 2] first
  h.world.culprits.clear(); // what failed the root batch does not fail again
  const state = await h.drain();
  const [b, ...rest] = summarizeBisections(state.history);
  assert.deepEqual(rest, []);
  assert.equal(b.root, "b1");
  assert.equal(b.ended, true);
  assert.deepEqual(b.culprits, [], "the case to count: a bisection that blamed nobody");
  assert.deepEqual(b.landed, [1, 2, 3, 4]);
  assert.deepEqual(b.unresolved, []);
  assert.equal(b.steps, 2);
  assert.equal(state.counters.culprits, 0);
});

test("segments emptied at composition: the bisection ended without a candidate", async () => {
  const h = await queued([1, 2], [2]);
  await step(h); // b1 composed
  const f = (await h.state()).inFlight;
  h.runCi(f.candidateSha);
  // Both PRs lose the queue label before the tick that splits the red batch.
  h.gh.pulls.get(1).labels = [];
  h.gh.pulls.get(2).labels = [];
  await h.tick();
  const state = await h.state();
  assert.equal(state.inFlight, null);
  assert.deepEqual(
    state.history.map((e) => e.type),
    ["batch-started", "checks-red", "bisect-split", "pr-dequeued", "pr-dequeued"]
  );
  assert.deepEqual(summarizeBisections(state.history), [
    {
      root: "b1",
      prs: [1, 2],
      startedAt: at(state, "bisect-split"),
      endedAt: at(state, "bisect-split"),
      ended: true,
      partial: false,
      culprits: [],
      landed: [],
      // Both were withdrawn (pr-dequeued): each PR reached an outcome of its own.
      withdrawn: [1, 2],
      unresolved: [],
      outcome: "completed",
      abandonReason: null,
      steps: 0,
      recompositions: 0,
      merges: 0,
      durationMs: 0,
    },
  ]);
});

test("a bisection still running is not ended", async () => {
  const h = await queued([1, 2, 3, 4], [4]);
  await step(h); // b1 composed
  let state = await step(h); // b1 red: [1, 2] in flight
  let [b] = summarizeBisections(state.history);
  assert.deepEqual(
    [b.root, b.ended, b.endedAt, b.durationMs, b.steps, b.outcome, b.abandonReason],
    ["b1", false, null, null, 1, null, null]
  );
  assert.deepEqual(b.unresolved, [], "nothing is unresolved while it runs");
  state = await step(h); // [1, 2] landed: [3, 4] in flight
  [b] = summarizeBisections(state.history);
  assert.deepEqual([b.ended, b.landed, b.steps], [false, [1, 2], 2]);
  state = await h.drain();
  [b] = summarizeBisections(state.history);
  assert.deepEqual([b.ended, b.culprits, b.landed, b.outcome], [true, [4], [1, 2, 3], "completed"]);
});

test("a root batch recomposed before it went red: the bisection belongs to the recomposed batch", async () => {
  const h = await queued([1, 2]);
  await step(h); // b1 composed
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  let state = await step(h); // b1 green, the base moved: recomposed as b2
  assert.equal(state.inFlight.batchId, "b2");
  assert.deepEqual(summarizeBisections(state.history), [], "a recomposition is not a bisection");
  h.world.culprits.add(2);
  state = await h.drain(); // b2 red on a base with no verdict: base check, then the bisection
  const started = state.history.filter((e) => e.type === "batch-started");
  assert.deepEqual(
    started.slice(0, 2).map((e) => [e.batchId, e.kind, e.recomposed ?? false]),
    [
      ["b1", "root", false],
      ["b2", "root", true],
    ]
  );
  const [b, ...rest] = summarizeBisections(state.history);
  assert.deepEqual(rest, []);
  assert.deepEqual(
    [b.root, b.prs, b.culprits, b.landed, b.ended, b.partial],
    ["b2", [1, 2], [2], [1], true, false]
  );
  assert.equal(b.recompositions, 0);
});

test("a segment recomposed in the middle counts as one more step, and as a recomposition", async () => {
  const h = await queued([1, 2, 3, 4], [4]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2] in flight
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  await step(h); // [1, 2] green, the base moved: recomposed
  const state = await h.drain();
  const [b] = summarizeBisections(state.history);
  assert.deepEqual(
    [b.root, b.culprits, b.landed, b.ended, b.recompositions],
    ["b1", [4], [1, 2, 3], true, 1]
  );
  assert.equal(b.steps, state.history.filter((e) => e.root === "b1").length);
  assert.equal(b.steps, 5, "[1, 2], [1, 2] again, [3, 4], [3], [4]");
});

test("a PR withdrawn between segments is withdrawn, and the bisection completes", async () => {
  const h = await queued([1, 2, 3, 4], [4]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2] in flight
  h.gh.pulls.get(3).labels = []; // #3 loses the queue label while [1, 2] is tested
  const state = await h.drain();
  const [b] = summarizeBisections(state.history);
  assert.deepEqual(
    [b.culprits, b.landed, b.withdrawn, b.unresolved, b.outcome],
    [[4], [1, 2], [3], [], "completed"]
  );
});

test("a green segment held by a release freeze keeps the bisection running until it lands", async () => {
  const h = await queued([1, 2, 3, 4], [4]);
  await step(h); // b1 composed
  await step(h); // b1 red: [1, 2] in flight
  const freeze = {
    number: 900,
    title: "Release freeze: " + BASE,
    body: "",
    labels: ["release-freeze"],
    state: "open",
  };
  h.gh.issues.push(freeze);
  let state = await step(h); // [1, 2] green on a frozen base: held
  assert.deepEqual(
    state.history.filter((e) => e.type === "land-rejected").map((e) => e.held),
    [true]
  );
  let [b] = summarizeBisections(state.history);
  assert.deepEqual([b.ended, b.outcome, b.steps], [false, null, 1]);
  freeze.state = "closed";
  state = await h.drain();
  [b] = summarizeBisections(state.history);
  assert.deepEqual([b.ended, b.outcome, b.culprits, b.landed], [true, "completed", [4], [1, 2, 3]]);
});

// ───────────────────────────── from written events ─────────────────────────────

let clock = Date.parse("2026-11-20T10:00:00.000Z");
const ev = (type, fields = {}) => ({
  at: new Date((clock += 60_000)).toISOString(),
  type,
  ...fields,
});
const rootSplit = (batchId, prs) => ev("bisect-split", { batchId, prs });
const segment = (batchId, root, prs, extra = {}) =>
  ev("batch-started", { batchId, prs, kind: "segment", root, ...extra });

test("no bisection in the events: nothing", () => {
  assert.deepEqual(summarizeBisections([]), []);
  // A red batch of one PR is dequeued without a bisection.
  const events = [
    ev("batch-started", { batchId: "b1", prs: [7], kind: "root", window: 6 }),
    ev("checks-red", { batchId: "b1", prs: [7] }),
    ev("culprit-found", { batchId: "b1", prs: [7] }),
  ];
  assert.deepEqual(summarizeBisections(events), []);
});

test("a segment retried for infrastructure keeps its outcome (the batch id gains -r<n>)", () => {
  const events = [
    rootSplit("b1-r1", [1, 2]), // the root batch itself had been retried: its id is the root
    segment("b2", "b1-r1", [1]),
    ev("infra-retry", { batchId: "b2-r1", prs: [1] }),
    ev("culprit-found", { batchId: "b2-r1", prs: [1] }),
    segment("b3", "b1-r1", [2]),
    ev("checks-green", { batchId: "b3", prs: [2] }),
    ev("land-blessed", { batchId: "b3", prs: [2] }),
    ev("landed", { batchId: "b3", prs: [2] }),
  ];
  const [b] = summarizeBisections(events);
  assert.deepEqual([b.root, b.culprits, b.landed, b.ended, b.steps], ["b1-r1", [1], [2], true, 2]);
});

test("events that do not end a candidate leave the bisection running", () => {
  const events = [rootSplit("b1", [1, 2]), segment("b2", "b1", [1])];
  for (const type of ["checks-red", "flaky-rerun", "checks-green", "land-blessed", "error"]) {
    events.push(ev(type, { batchId: "b2", prs: [1] }));
    assert.equal(summarizeBisections(events)[0].ended, false, type);
  }
  events.push(ev("base-check-started", { batchId: "basecheck-0123456789ab", prs: [1] }));
  assert.equal(summarizeBisections(events)[0].ended, false, "its base check is part of it");
});

test("a bisection the queue left is abandoned, with the reason: base-red, infra, parked, mismatch", () => {
  for (const [type, reason] of [
    ["base-red-paused", "base-red"],
    ["infra-paused", "infra"],
    ["pr-parked", "parked"],
    ["composition-mismatch", "composition-mismatch"],
  ]) {
    const events = [
      rootSplit("b1", [1, 2, 3, 4]),
      segment("b2", "b1", [1, 2]),
      ev("checks-red", { batchId: "b2", prs: [1, 2] }),
      ev(type, { batchId: "b2", prs: [1, 2] }),
    ];
    const [b] = summarizeBisections(events);
    assert.deepEqual(
      [b.ended, b.endedAt, b.outcome, b.abandonReason, b.unresolved],
      [true, events.at(-1).at, "abandoned", reason, [1, 2, 3, 4]],
      type
    );
  }
});

test("a mismatched segment composed again takes the bisection up: not abandoned", () => {
  const events = [
    rootSplit("b1", [1, 2]),
    segment("b2", "b1", [1]),
    ev("composition-mismatch", { batchId: "b2", prs: [1] }),
    segment("b3", "b1", [1], { recomposed: true }),
  ];
  let [b] = summarizeBisections(events);
  assert.deepEqual([b.ended, b.outcome, b.abandonReason, b.steps], [false, null, null, 2]);
  events.push(ev("landed", { batchId: "b3", prs: [1] }));
  [b] = summarizeBisections(events);
  // #2 never got a candidate: the mismatch dropped the rest of the bisection.
  assert.deepEqual(
    [b.ended, b.outcome, b.abandonReason, b.landed, b.unresolved],
    [true, "abandoned", "unresolved", [1], [2]]
  );
});

test("a new root batch while a segment is in flight: the bisection was superseded", () => {
  const left = [rootSplit("b5", [1, 2]), segment("b6", "b5", [1])];
  assert.equal(summarizeBisections(left)[0].ended, false);
  left.push(ev("paused", { detail: "manual" }), ev("resumed"));
  assert.equal(summarizeBisections(left)[0].ended, false, "a pause keeps the candidate in flight");
  const lastOfIt = left.at(-3).at;
  left.push(ev("batch-started", { batchId: "b7", prs: [1, 2], kind: "root", window: 3 }));
  left.push(ev("landed", { batchId: "b6", prs: [1] })); // a stray late event changes nothing
  const [b] = summarizeBisections(left);
  assert.deepEqual(
    [b.ended, b.endedAt, b.landed, b.unresolved, b.outcome, b.abandonReason],
    [true, lastOfIt, [], [1, 2], "abandoned", "superseded"],
    "the queue has one candidate in flight: a new root batch means the bisection is over"
  );
});

test("a land-rejected ends the segment only when it says the candidate was dropped (held false)", () => {
  const start = [rootSplit("b1", [1, 2]), segment("b2", "b1", [1, 2])];
  const after = (event) => summarizeBisections([...start, event])[0];
  // A release freeze holds the green segment: it is still in flight.
  const held = after(ev("land-rejected", { batchId: "b2", prs: [1, 2], held: true }));
  assert.deepEqual([held.ended, held.outcome], [false, null]);
  // Written before the field existed: nothing says the candidate was dropped.
  const old = after(ev("land-rejected", { batchId: "b2", prs: [1, 2], detail: "base moved" }));
  assert.deepEqual([old.ended, old.outcome], [false, null]);
  // Dropped and never composed again (every PR was withdrawn on the way): over, nothing resolved.
  const dropped = after(ev("land-rejected", { batchId: "b2", prs: [1, 2], held: false }));
  assert.deepEqual(
    [dropped.ended, dropped.outcome, dropped.abandonReason, dropped.unresolved],
    [true, "abandoned", "unresolved", [1, 2]]
  );
  // Held, then the freeze lifts and it lands.
  const landed = summarizeBisections([
    ...start,
    ev("land-rejected", { batchId: "b2", prs: [1, 2], held: true }),
    ev("landed", { batchId: "b2", prs: [1, 2] }),
  ])[0];
  assert.deepEqual([landed.ended, landed.outcome, landed.landed], [true, "completed", [1, 2]]);
});

test("PRs that left the bisection are withdrawn, not unresolved", () => {
  const events = [
    rootSplit("b1", [1, 2, 3, 4, 5, 6]),
    // Withdrawn before its segment was composed (the event names the root batch).
    ev("pr-dequeued", { batchId: "b1", prs: [1], detail: "withdrawn: queue label removed" }),
    // Left out while the segment was composed (the events name the new batch, before it starts).
    ev("pr-dequeued", { batchId: "b2", prs: [2], detail: "base-conflict" }),
    ev("pr-skipped-conflict", { batchId: "b2", prs: [3] }),
    segment("b2", "b1", [4, 5, 6]),
    // The batch changed before landing: composed again without #4.
    ev("land-rejected", { batchId: "b2", prs: [4], held: false }),
    segment("b3", "b1", [5, 6], { recomposed: true }),
    ev("landed", { batchId: "b3", prs: [5, 6] }),
    // Not of this bisection: another PR, and a PR of it dequeued for a batch that never started.
    ev("pr-dequeued", { prs: [99], detail: "withdrawn: queue label removed" }),
  ];
  const [b] = summarizeBisections(events);
  assert.deepEqual(
    [b.withdrawn, b.landed, b.culprits, b.unresolved, b.outcome, b.abandonReason],
    [[1, 2, 3, 4], [5, 6], [], [], "completed", null]
  );
  assert.deepEqual([b.steps, b.recompositions], [2, 1]);
});

test("a PR that reached no outcome keeps the bisection from counting as completed", () => {
  // #3 was left out of its segment without an event (its head moved): nothing says where it went.
  const events = [
    rootSplit("b1", [1, 2, 3]),
    segment("b2", "b1", [1, 2]),
    ev("landed", { batchId: "b2", prs: [1, 2] }),
  ];
  const [b] = summarizeBisections(events);
  assert.deepEqual(
    [b.ended, b.culprits, b.unresolved, b.outcome, b.abandonReason],
    [true, [], [3], "abandoned", "unresolved"],
    "no culprit, but not a red that nobody reproduced: one PR was never tested alone"
  );
});

test("a mismatched segment composed again that goes red starts a bisection of its own", () => {
  const events = [
    ev("batch-started", { batchId: "b1", prs: [1, 2, 3, 4], kind: "root", window: 6 }),
    rootSplit("b1", [1, 2, 3, 4]),
    segment("b2", "b1", [1, 2]),
    ev("composition-mismatch", { batchId: "b2", prs: [1, 2] }),
    segment("b3", "b1", [1, 2], { recomposed: true }), // composed without the bisection state
    ev("checks-red", { batchId: "b3", prs: [1, 2] }),
    ev("bisect-split", { batchId: "b3", prs: [1, 2] }), // red: bisected as a batch of its own
    segment("b4", "b3", [1]),
    ev("landed", { batchId: "b4", prs: [1] }),
    segment("b5", "b3", [2]),
    ev("culprit-found", { batchId: "b5", prs: [2] }),
  ];
  const summary = summarizeBisections(events);
  assert.deepEqual(
    summary.map((b) => [
      b.root,
      b.prs,
      b.partial,
      b.outcome,
      b.abandonReason,
      b.culprits,
      b.landed,
    ]),
    [
      ["b1", [1, 2, 3, 4], false, "abandoned", "unresolved", [], []],
      ["b3", [1, 2], false, "completed", null, [2], [1]],
    ]
  );
});

test("two bisections in a row are two records, in order", () => {
  const events = [
    rootSplit("b1", [1, 2]),
    segment("b2", "b1", [1]),
    ev("landed", { batchId: "b2", prs: [1] }),
    segment("b3", "b1", [2]),
    ev("culprit-found", { batchId: "b3", prs: [2] }),
    ev("batch-started", { batchId: "b4", prs: [5, 6], kind: "root", window: 3 }),
    ev("checks-red", { batchId: "b4", prs: [5, 6] }),
    rootSplit("b4", [5, 6]),
    segment("b5", "b4", [5]),
  ];
  const summary = summarizeBisections(events);
  assert.deepEqual(
    summary.map((b) => [b.root, b.ended, b.culprits, b.steps, b.partial]),
    [
      // The events do not hold the batch-started of b1: nothing says b1 was a root batch.
      ["b1", true, [2], 2, true],
      ["b4", false, [], 1, false],
    ]
  );
});

test("a bisection whose start is not in the events, or whose events predate the fields, is partial", () => {
  // The window starts in the middle of the bisection of b1: its root split is not there.
  const cut = [
    segment("b3", "b1", [3, 4]),
    ev("bisect-split", { batchId: "b3", prs: [3, 4] }),
    segment("b4", "b1", [3]),
    ev("landed", { batchId: "b4", prs: [3] }),
    segment("b5", "b1", [4]),
    ev("culprit-found", { batchId: "b5", prs: [4] }),
  ];
  assert.deepEqual(summarizeBisections(cut), [
    {
      root: "b1",
      prs: null,
      startedAt: null,
      endedAt: cut.at(-1).at,
      ended: true,
      partial: true,
      culprits: [4],
      landed: [3],
      withdrawn: [],
      unresolved: [],
      outcome: "completed",
      abandonReason: null,
      steps: 3,
      recompositions: 0,
      merges: 0,
      durationMs: null,
    },
  ]);
  // Events written before batch-started carried kind and root: the segments cannot be told.
  const old = [
    rootSplit("b1", [1, 2]),
    ev("batch-started", {
      batchId: "b2",
      prs: [1],
      detail: "bisect of b1: 1 PR(s) on 0123456789ab",
    }),
    ev("landed", { batchId: "b2", prs: [1] }),
  ];
  const [b] = summarizeBisections(old);
  assert.deepEqual([b.root, b.partial, b.steps], ["b1", true, 0]);
});

test("the events may come in any order and are not changed", () => {
  const events = [
    rootSplit("b1", [1, 2]),
    segment("b2", "b1", [1]),
    ev("landed", { batchId: "b2", prs: [1] }),
    segment("b3", "b1", [2], { recomposed: true }),
    ev("culprit-found", { batchId: "b3", prs: [2] }),
  ];
  const frozen = JSON.stringify(events);
  const expected = summarizeBisections(events);
  assert.deepEqual(summarizeBisections([...events].reverse()), expected);
  assert.equal(JSON.stringify(events), frozen);
  assert.equal(expected[0].recompositions, 1);
});

// ───────────────────────────── CLI ─────────────────────────────

test("history --archive --bisections prints one JSON line per bisection and writes nothing", async (t) => {
  const base = "release/v3.8.54";
  const now = { at: "2026-11-20T12:00:00.000Z" };
  const fake = await startFakeGitHub({ token: "t", now: () => now.at });
  t.after(() => fake.close());
  const gh = createGitHubClient({ token: "t", repository: fake.repository, apiUrl: fake.url });
  const store = createStateStore({ gh, now: () => now.at });
  const events = [
    rootSplit("b1", [1, 2]),
    segment("b2", "b1", [1]),
    ev("landed", { batchId: "b2", prs: [1] }),
    segment("b3", "b1", [2]),
    ev("culprit-found", { batchId: "b3", prs: [2] }),
  ];
  const { state, version } = await store.load(base);
  const next = events.reduce((s, e) => appendEvent(s, e), state);
  assert.equal((await store.save(base, next, version, "seed")).ok, true);
  fake.requests.length = 0;
  const lines = { out: [], err: [] };
  const run = (argv) =>
    runCli(argv, {
      gh,
      config: loadConfig(),
      out: (l) => lines.out.push(l),
      err: (l) => lines.err.push(l),
    });
  const argv = ["history", "--archive", "--bisections", "--since", "2026-11-20", "--base", base];
  assert.equal(await run(argv), 0);
  assert.deepEqual(
    lines.out.map((line) => JSON.parse(line)),
    summarizeBisections(events)
  );
  assert.equal(lines.out.length, 1);
  assert.deepEqual(JSON.parse(lines.out[0]).culprits, [2]);
  assert.deepEqual(lines.err, []);
  assert.deepEqual(
    fake.requests.filter((r) => r.method !== "GET"),
    []
  );

  assert.equal(await run(["history", "--bisections", "--base", base]), 2);
  assert.match(lines.err[0], /--bisections needs --archive/);
});

test("parseArgs: --bisections takes no value; the usage names it", () => {
  assert.deepEqual(
    parseArgs(["history", "--archive", "--bisections", "--since=2026-11-20"]).flags,
    {
      archive: true,
      bisections: true,
      since: "2026-11-20",
    }
  );
  assert.throws(() => parseArgs(["history", "--bisections=1"]), /--bisections takes no value/);
  assert.match(USAGE, /--bisections/);
});
