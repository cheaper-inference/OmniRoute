// The hotfix lane has a cap (config.lanes.maxConsecutive): once that many hotfix batches started in
// a row (state.laneStreak), a FIFO batch that can start now goes first and the hotfix waits for
// one batch, so a run of hotfixes no longer keeps the FIFO standing for hours. The base-repair
// lane is never held, and the queue never idles with a hotfix waiting: with no FIFO batch to start
// now, the hotfix goes past the cap.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import {
  DEFAULT_CONFIG_PATH,
  loadConfig,
  validateConfig,
} from "../../../scripts/merge-queue/config.mjs";
import {
  candidateRef,
  initialState,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { selectBatch } from "../../../scripts/merge-queue/eligibility.mjs";
import { BASE, REPOSITORY, STATE_BRANCH, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const BASE0 = fakeSha("base-0");
const nums = (prs) => prs.map((p) => p.n);
const types = (state) => state.history.map((e) => e.type);
const head12 = (sha) => sha.slice(0, 12);
const lastStart = (state) => state.history.findLast((e) => e.type === "batch-started");
/** What the batch in flight is, and the count after it started. */
const flight = (state) => [nums(state.inFlight.prs), state.inFlight.lane ?? null, state.laneStreak];
const run = (streak, max) => `${streak} lane batches in a row (lanes.maxConsecutive ${max})`;
const HELD_FOR_FIFO = (streak, max) => `hotfix lane held: ${run(streak, max)}; FIFO batch first`;
/** No FIFO batch to start: no PR outside the lanes is eligible, or the FIFO still waits. */
const NOT_HELD = (streak, max) =>
  `hotfix lane not held: ${run(streak, max)}, no FIFO batch can start now`;
/** A FIFO batch was selected and its composition started nothing. */
const NOT_STARTED = (streak, max) =>
  `hotfix lane not held: ${run(streak, max)}, the FIFO batch could not start`;
const laneNotes = (result) => result.decisions.filter((line) => line.startsWith("hotfix lane "));

/** A live harness whose hotfix lane has the cap `maxConsecutive` (the fixture leaves it out). */
function capped(maxConsecutive = 2) {
  const h = createHarness({ mode: "live" });
  h.config.lanes = { ...h.config.lanes, maxConsecutive };
  return h;
}

/** Open PR #n, approved and in the hotfix lane. */
function hotfix(h, n) {
  h.addPr(n);
  h.addLane(n, h.config.lanes.hotfixLabel);
}

/** Open PR #n, approved and in the base-repair lane. */
function repair(h, n) {
  h.addPr(n);
  h.addLane(n, h.config.lanes.baseRepairLabel);
}

async function seedState(h, patch) {
  const { state, version } = await h.store.load(BASE);
  assert.equal((await h.store.save(BASE, { ...state, ...patch }, version, "seed")).ok, true);
}

/** A green base verdict for the harness base tip: a red batch on it is blamed on its PRs. */
async function greenBase(h) {
  await seedState(h, {
    baseChecks: [
      {
        baseSha: BASE0,
        ref: candidateRef(BASE, "b0", BASE0),
        status: "green",
        startedAt: "2026-11-13T10:30:00.000Z",
        signatures: [],
      },
    ],
  });
}

/** One tick (`options`: an action): the tick's result and the state it saved. */
async function tick(h, options) {
  const result = await h.tick(options);
  return { result, state: await h.state() };
}

/** The batch in flight goes green; the next tick lands it and starts the next batch. */
async function landAndStartNext(h) {
  const f = (await h.state()).inFlight;
  h.runCi(f.candidateSha);
  const ticked = await tick(h);
  assert.ok(
    ticked.state.history.some((e) => e.type === "landed" && e.batchId === f.batchId),
    `${f.batchId} landed`
  );
  return ticked;
}

/** Minutes from the fixture's label epoch (h.addPr's `minute`) to the harness clock's now. */
const minuteNow = (h) =>
  Math.round((Date.parse(h.clock.now()) - Date.parse("2026-11-13T11:00:00.000Z")) / 60_000);

test("the fixture leaves lanes.maxConsecutive out; the shipped config caps the hotfix lane at 2", () => {
  assert.equal("maxConsecutive" in createHarness().config.lanes, false);
  assert.equal(raw.lanes.maxConsecutive, 2);
  assert.equal(loadConfig().lanes.maxConsecutive, 2);
});

test("after lanes.maxConsecutive hotfix batches in a row a ready FIFO batch goes first, then the held hotfix", async () => {
  const h = capped(2);
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  h.addPr(11);
  let { result, state } = await tick(h);
  assert.deepEqual(flight(state), [[1], "hotfix", 1]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[2], "hotfix", 2]);
  assert.deepEqual(laneNotes(result), [], "below the cap nothing is said");
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(
    flight(state),
    [[10, 11], null, undefined],
    "the FIFO batch, without the held hotfix #3; the count starts over"
  );
  assert.equal("laneStreak" in state, false, "zero is stored as an absent field");
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
  assert.equal(
    lastStart(state).detail,
    `2 PR(s) on ${head12(state.inFlight.baseSha)}; window 6; hotfix lane held: ${run(2, 2)}`
  );
  assert.deepEqual(validateState(state), []);
  assert.equal(h.gh.pulls.get(3).labels.includes(h.config.lanes.hotfixLabel), true);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[3], "hotfix", 1], "the next batch start takes the hotfix");
  assert.deepEqual(laneNotes(result), []);
  assert.match(lastStart(state).detail, /^1 PR\(s\) on [0-9a-f]{12}; lane hotfix$/);
});

test("a hotfix past the cap goes when no FIFO PR is eligible, and the count goes on", async () => {
  const h = capped(2);
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  h.world.prGates.set(10, "failure"); // queued, not eligible: its PR gates are red
  await tick(h);
  await landAndStartNext(h);
  let { result, state } = await landAndStartNext(h);
  assert.deepEqual(
    flight(state),
    [[3], "hotfix", 3],
    "the queue never idles with a hotfix waiting"
  );
  assert.deepEqual(laneNotes(result), [NOT_HELD(2, 2)]);
  assert.match(lastStart(state).detail, /; lane hotfix$/);
  // The run is still past the cap: the next hotfix is held as soon as a FIFO batch can start.
  h.world.prGates.set(10, "success");
  hotfix(h, 4);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined]);
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(3, 2)]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[4], "hotfix", 1]);
});

test("a hotfix past the cap goes while the FIFO still waits (batch.maxWaitMinutes)", async () => {
  const h = capped(2);
  // The real FIFO rule: fewer eligible PRs than the window wait for more (the fake never waits).
  h.deps.modules = { ...h.modules, eligibility: { ...h.modules.eligibility, selectBatch } };
  for (const n of [1, 2, 3]) hotfix(h, n);
  await tick(h);
  await landAndStartNext(h);
  h.addPr(10, { minute: minuteNow(h) }); // approved just now: 1 of a window of 6
  let { result, state } = await landAndStartNext(h);
  assert.deepEqual(flight(state), [[3], "hotfix", 3]);
  assert.deepEqual(laneNotes(result), [NOT_HELD(2, 2)]);
  // Once the FIFO PR has waited batch.maxWaitMinutes its batch can start: the next hotfix is held.
  hotfix(h, 4);
  h.clock.advance(h.config.batch.maxWaitMinutes + 1);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined]);
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(3, 2)]);
});

test("a FIFO batch with nothing composable does not hold the hotfix", async () => {
  const h = capped(2);
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  h.world.baseConflicts.add(10); // the only FIFO PR no longer merges into the base
  await tick(h);
  await landAndStartNext(h);
  const { result, state } = await landAndStartNext(h);
  assert.deepEqual(flight(state), [[3], "hotfix", 3], "started by the same tick");
  assert.deepEqual(laneNotes(result), [NOT_STARTED(2, 2)], "one note, and it does not say held");
  assert.ok(
    state.history.some((e) => e.type === "pr-dequeued" && e.detail === "base-conflict"),
    "the FIFO PR left the queue as it does in any batch"
  );
});

test("lanes.maxConsecutive 1: every hotfix batch is followed by a FIFO batch that can start", async () => {
  const h = capped(1);
  for (const n of [1, 2]) hotfix(h, n);
  for (const n of [10, 11, 12, 13, 14, 15, 16]) h.addPr(n);
  let { state } = await tick(h);
  assert.deepEqual(flight(state), [[1], "hotfix", 1]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10, 11, 12, 13, 14, 15], null, undefined]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[2], "hotfix", 1]);
});

// ──────────────── the count has no clock: an idle queue and a started FIFO batch end it ────────────────

test("an idle queue ends the run: hotfixes after it start from zero", async () => {
  const h = capped(2);
  for (const n of [1, 2]) hotfix(h, n);
  await tick(h);
  let { result, state } = await landAndStartNext(h);
  assert.deepEqual(flight(state), [[2], "hotfix", 2], "at the cap");
  ({ result, state } = await landAndStartNext(h)); // #2 lands and nothing is left to start
  assert.equal(state.inFlight, null);
  assert.ok(result.decisions.includes("queue idle: no eligible PR"));
  assert.equal("laneStreak" in state, false, "the idle queue removed the count");
  assert.deepEqual(validateState(state), []);
  // Later a hotfix and a FIFO PR arrive together: the hotfix goes first, as the first of a run.
  hotfix(h, 3);
  h.addPr(10);
  ({ result, state } = await tick(h));
  assert.deepEqual(flight(state), [[3], "hotfix", 1]);
  assert.deepEqual(laneNotes(result), []);
});

test("the count starts over when the FIFO batch starts, not when it gets a verdict", async () => {
  const h = capped(2);
  for (const n of [1, 2, 3, 4, 5]) hotfix(h, n);
  h.addPr(10);
  await tick(h);
  await landAndStartNext(h);
  let { result, state } = await landAndStartNext(h);
  assert.deepEqual(flight(state), [[10], null, undefined], "the FIFO batch started: count over");
  // That batch is lost to infrastructure (the retry fails too), the queue pauses and is resumed.
  const fifo = state.inFlight;
  h.runCi(fifo.candidateSha, { infra: true });
  await tick(h);
  h.runCi(fifo.candidateSha, { infra: true });
  ({ state } = await tick(h));
  assert.equal(state.paused.reason, "infra");
  assert.deepEqual([state.inFlight, state.laneStreak], [null, undefined]);
  assert.equal(h.gh.pulls.get(10).merged, false, "the FIFO PR did not land");
  // Up to lanes.maxConsecutive hotfix batches go again before the FIFO batch gets its turn.
  ({ result, state } = await tick(h, { action: "resume" }));
  assert.deepEqual(flight(state), [[3], "hotfix", 1]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[4], "hotfix", 2]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined], "then #5 is held for the FIFO batch");
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
});

// ─────────────────── the base-repair lane: not held, not counted, not promoted ───────────────────

test("a held hotfix lets the FIFO batch go, then the hotfix, then the base repair: the cap does not promote a repair", async () => {
  const h = capped(2);
  await seedState(h, { laneStreak: 2 });
  hotfix(h, 1);
  repair(h, 2);
  h.addPr(10);
  let { result, state } = await tick(h);
  assert.deepEqual(flight(state), [[10], null, undefined], "the FIFO batch, not the repair");
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(
    flight(state),
    [[1], "hotfix", 1],
    "then the hotfix, ahead of the repair as always"
  );
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[2], "base-repair", 1], "then the repair; it is not counted");
  assert.match(lastStart(state).detail, /; lane base-repair$/);
  assert.deepEqual(laneNotes(result), []);
});

test("a hotfix past the cap with a base repair waiting and no FIFO batch goes first, as without a cap", async () => {
  const h = capped(2);
  await seedState(h, { laneStreak: 2 });
  hotfix(h, 1);
  for (const n of [2, 3]) repair(h, n);
  let { result, state } = await tick(h);
  assert.deepEqual(flight(state), [[1], "hotfix", 3], "a hotfix before a base repair");
  assert.deepEqual(laneNotes(result), [NOT_HELD(2, 2)]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[2], "base-repair", 3]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[3], "base-repair", 3], "repairs leave the count as it is");
  assert.deepEqual(laneNotes(result), []);
});

test("a base repair is never held: without a hotfix waiting it goes ahead of the FIFO, whatever the count", async () => {
  const h = capped(2);
  await seedState(h, { laneStreak: 5 });
  repair(h, 2);
  h.addPr(10);
  const { result, state } = await tick(h);
  assert.deepEqual(flight(state), [[2], "base-repair", 5]);
  assert.deepEqual(laneNotes(result), []);
});

// ───────────────────────────────────────── shadow mode ─────────────────────────────────────────

test("shadow mode: the cap orders the would-land batches the same way", async () => {
  const h = createHarness({ mode: "shadow" });
  h.config.lanes = { ...h.config.lanes, maxConsecutive: 2 };
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  h.addPr(11);
  /** The batch in flight goes green: the next tick records it as would-land and starts the next. */
  const wouldLandAndStartNext = async () => {
    const f = (await h.state()).inFlight;
    h.runCi(f.candidateSha);
    const ticked = await tick(h);
    assert.ok(
      ticked.state.history.some((e) => e.type === "would-land" && e.batchId === f.batchId),
      `${f.batchId} would land`
    );
    assert.deepEqual(validateState(ticked.state), []);
    return ticked;
  };
  let { result, state } = await tick(h);
  const seen = [flight(state)];
  const notes = [];
  for (let i = 0; i < 3; i++) {
    ({ result, state } = await wouldLandAndStartNext());
    seen.push(flight(state));
    notes.push(laneNotes(result));
  }
  assert.deepEqual(seen, [
    [[1], "hotfix", 1],
    [[2], "hotfix", 2],
    [[10, 11], null, undefined],
    [[3], "hotfix", 1],
  ]);
  assert.deepEqual(notes, [[], [HELD_FOR_FIFO(2, 2)], []]);
  assert.deepEqual(h.world.lands, [], "shadow lands nothing");
});

/** Break the base and run a 2-PR batch into a base-red pause on BASE0. */
async function baseRedPause(h, prs = [1, 2]) {
  h.world.brokenBases.add(BASE0);
  for (const n of prs) h.addPr(n);
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  await h.tick(); // red on a base with no verdict → base check
  h.runCi(BASE0, { kind: "base-check" });
  await h.tick(); // the base fails the same way → base-red pause
  const state = await h.state();
  assert.equal(state.paused?.reason, "base-red");
  assert.equal(state.inFlight, null);
}

test("under a base-red pause the cap changes nothing: only the base-repair lane runs", async () => {
  const h = capped(2);
  await baseRedPause(h, [1, 2]);
  await seedState(h, { laneStreak: 2 });
  hotfix(h, 3);
  let { result, state } = await tick(h);
  assert.equal(state.inFlight, null, "no hotfix and no FIFO batch under the pause");
  assert.ok(result.decisions.includes("paused (base-red): nothing composed"));
  assert.deepEqual(laneNotes(result), []);
  assert.equal(state.laneStreak, 2);
  repair(h, 4);
  h.world.repairs.add(4);
  ({ result, state } = await tick(h));
  assert.deepEqual(flight(state), [[4], "base-repair", 2]);
  assert.equal(state.paused.reason, "base-red");
  assert.deepEqual(laneNotes(result), []);
});

// ───────────────────────────── without the key: as before ─────────────────────────────

test("without lanes.maxConsecutive nothing is held and nothing is counted", async () => {
  const h = createHarness({ mode: "live" });
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  let { result, state } = await tick(h);
  const seen = [flight(state)];
  const notes = [...laneNotes(result)];
  for (let i = 0; i < 3; i++) {
    ({ result, state } = await landAndStartNext(h));
    seen.push(flight(state));
    notes.push(...laneNotes(result));
    assert.equal("laneStreak" in state, false, "never written");
  }
  assert.deepEqual(seen, [
    [[1], "hotfix", undefined],
    [[2], "hotfix", undefined],
    [[3], "hotfix", undefined],
    [[10], null, undefined],
  ]);
  assert.deepEqual(notes, []);
  assert.match(lastStart(state).detail, /; window 6$/);

  // A count stored while the cap was configured is not read, and the next batch start removes it.
  const g = createHarness({ mode: "live" });
  await seedState(g, { laneStreak: 9 });
  hotfix(g, 1);
  g.addPr(10);
  ({ result, state } = await tick(g));
  assert.deepEqual(flight(state), [[1], "hotfix", undefined]);
  assert.equal("laneStreak" in state, false);
  assert.deepEqual(laneNotes(result), []);
});

// ───────────────────── what counts as one batch of the run (state.laneStreak) ─────────────────────

test("an infra retry and a recomposition of a hotfix batch count once", async () => {
  const h = capped(2);
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  let { state } = await tick(h);
  const first = state.inFlight;
  h.runCi(first.candidateSha, { infra: true });
  ({ state } = await tick(h));
  assert.equal(state.inFlight.batchId, "b1-r1", "the same candidate, retried");
  assert.deepEqual(flight(state), [[1], "hotfix", 1]);
  // Green on the retry, but somebody merged by hand before the push: recomposed on the new tip.
  h.runCi(first.candidateSha);
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  ({ state } = await tick(h));
  assert.ok(types(state).includes("land-rejected"));
  assert.equal(state.inFlight.batchId, "b2", "a new candidate of the same hotfix");
  assert.deepEqual(flight(state), [[1], "hotfix", 1], "still one batch of the run");
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[2], "hotfix", 2], "the second, not held: the FIFO PR waits");
  let result;
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined]);
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
});

test("a hotfix composed again after an infra pause is a new batch of the run", async () => {
  const h = capped(2);
  hotfix(h, 1);
  h.addPr(10);
  let { state } = await tick(h);
  const first = state.inFlight;
  h.runCi(first.candidateSha, { infra: true });
  await tick(h); // retried on a new ref
  h.runCi(first.candidateSha, { infra: true });
  ({ state } = await tick(h));
  assert.equal(state.paused.reason, "infra", "the retry failed too: paused, nothing in flight");
  assert.deepEqual([state.inFlight, state.laneStreak], [null, 1]);
  // The resumed queue starts the same hotfix PR as a new batch: a second full CI run.
  ({ state } = await tick(h, { action: "resume" }));
  assert.equal(state.paused, null);
  assert.deepEqual(flight(state), [[1], "hotfix", 2]);
  assert.equal(state.inFlight.batchId, "b2");
});

test("a hotfix batch with nothing composable is not counted; an ordinary FIFO batch starts the count over", async () => {
  const h = capped(2);
  hotfix(h, 1);
  h.world.baseConflicts.add(1); // the hotfix PR no longer merges into the base
  let { state } = await tick(h);
  assert.deepEqual([state.inFlight, state.laneStreak], [null, undefined], "no batch started");
  hotfix(h, 2);
  h.addPr(10);
  ({ state } = await tick(h));
  assert.deepEqual(flight(state), [[2], "hotfix", 1]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined], "no hotfix waits: the FIFO as always");
  // Two more hotfixes go one after the other, although a FIFO PR is ready: the count is at zero.
  for (const n of [3, 4, 5]) hotfix(h, n);
  h.addPr(11);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[3], "hotfix", 1]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[4], "hotfix", 2]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[11], null, undefined], "then the cap holds #5");
});

test("a red hotfix batch (its PR dequeued as the culprit) counts as one batch of the run", async () => {
  const h = capped(2);
  await greenBase(h);
  h.world.culprits.add(1);
  for (const n of [1, 2, 3]) hotfix(h, n);
  h.addPr(10);
  let { result, state } = await tick(h);
  assert.deepEqual(flight(state), [[1], "hotfix", 1]);
  h.runCi(state.inFlight.candidateSha);
  ({ result, state } = await tick(h)); // red on its own PR: dequeued, and the next batch starts
  assert.ok(types(state).includes("culprit-found"));
  assert.deepEqual(flight(state), [[2], "hotfix", 2]);
  ({ result, state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[10], null, undefined], "two hotfix batches ran: the FIFO goes");
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[3], "hotfix", 1]);
});

// ───────────────────────────────────── state.laneStreak ─────────────────────────────────────

test("state.laneStreak: optional, a non-negative integer; it survives the store", async () => {
  const plain = initialState(BASE, "2026-11-13T12:00:00.000Z");
  assert.equal("laneStreak" in plain, false);
  assert.deepEqual(validateState(plain), [], "a document without the field is valid");
  for (const laneStreak of [0, 1, 2, 32]) {
    assert.deepEqual(validateState({ ...plain, laneStreak }), [], String(laneStreak));
  }
  for (const laneStreak of [-1, 1.5, "2", null, true, [], {}, Number.NaN]) {
    assert.deepEqual(
      validateState({ ...plain, laneStreak }),
      ["laneStreak"],
      JSON.stringify(laneStreak)
    );
  }
  // Written by a tick, read back by the next one, and refused by the store when invalid.
  const h = capped(2);
  hotfix(h, 1);
  await tick(h);
  const stored = JSON.parse(h.gh.contents.get(`${STATE_BRANCH}:${stateFilePath(BASE)}`).content);
  assert.equal(stored.laneStreak, 1);
  const { state, version } = await h.store.load(BASE);
  assert.equal(state.laneStreak, 1);
  await assert.rejects(
    h.store.save(BASE, { ...state, laneStreak: -1 }, version, "bad"),
    /refusing to save an invalid state .*: laneStreak$/
  );
  assert.equal((await h.store.save(BASE, { ...state, laneStreak: 7 }, version, "seed")).ok, true);
  assert.equal((await h.state()).laneStreak, 7);
});

// ───────────────────────────────── config.lanes.maxConsecutive ─────────────────────────────────

test("lanes.maxConsecutive: optional, default no cap; an integer of at least 1", () => {
  const { maxConsecutive: _shipped, ...labels } = raw.lanes;
  const absent = validateConfig({ ...raw, lanes: labels });
  assert.equal(absent.ok, true, JSON.stringify(absent.errors));
  assert.deepEqual(absent.config.lanes, labels, "default: no cap, the key stays absent");
  for (const maxConsecutive of [1, 2, 32]) {
    const result = validateConfig({ ...raw, lanes: { ...labels, maxConsecutive } });
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    assert.equal(result.config.lanes.maxConsecutive, maxConsecutive);
  }
  for (const maxConsecutive of [0, -1, 1.5, "2", null, true, [2]]) {
    const result = validateConfig({ ...raw, lanes: { ...labels, maxConsecutive } });
    assert.equal(result.ok, false, JSON.stringify(maxConsecutive));
    assert.deepEqual(
      result.errors,
      ["lanes.maxConsecutive: expected an integer of at least 1"],
      JSON.stringify(maxConsecutive)
    );
  }
  // The cap is not a lanes section by itself: both labels are still required.
  assert.deepEqual(validateConfig({ ...raw, lanes: { maxConsecutive: 2 } }).errors, [
    "lanes.hotfixLabel: invalid",
    "lanes.baseRepairLabel: invalid",
  ]);
  const { lanes: _lanes, ...noLanes } = raw;
  assert.equal(validateConfig(noLanes).config.lanes, null, "no lanes section: no lanes, no cap");
});

// ─────────────────────────── the shipped combination, as production runs it ───────────────────────────

/**
 * The CI of candidate `f` so far: one push workflow run of its ref whose jobs are `jobs`
 * ({name, conclusion}; no conclusion = the job still runs). `concluded`: the run has finished
 * (conclusion `failure`) instead of being in progress.
 */
function reportJobs(h, f, jobs, { concluded = false } = {}) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: concluded ? "completed" : "in_progress",
    conclusion: concluded ? "failure" : null,
  });
  const runs = jobs.map(({ name, conclusion = null }) => {
    const id = h.world.runSeq++;
    return {
      id,
      name,
      status: conclusion ? "completed" : "in_progress",
      conclusion,
      startedAt: at,
      completedAt: conclusion ? at : null,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/1/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
    };
  });
  h.gh.checkRuns.set(f.candidateSha, runs);
  h.clock.advance(1);
}

test("a cap of 2 with the shipped deterministic list and window: the FIFO batch held for runs its bisection before the hotfix", async () => {
  const shipped = loadConfig();
  assert.equal(shipped.lanes.maxConsecutive, 2);
  assert.equal(shipped.flakyReruns, 1);
  assert.equal(shipped.batch.startSize, 6);
  assert.equal(shipped.batch.windowFloor, 4);
  assert.equal(shipped.batch.onRed, "step");
  assert.ok(shipped.deterministicChecks.includes("Lint"));
  const h = createHarness({ mode: "live", flakyReruns: shipped.flakyReruns });
  h.deps.modules = { ...h.modules, checks: realChecks };
  // What the fixture pins for the older scenarios, as production has it. The cap is pinned here
  // too: the shipped cap goes to 3 on a merge-train night (docs/ops/OMNI_QUEUE.md, "The hotfix
  // cap"), and this scenario needs the cap of 2.
  h.config.lanes = { ...shipped.lanes, maxConsecutive: 2 };
  h.config.deterministicChecks = shipped.deterministicChecks;
  h.config.batch = shipped.batch;
  for (const n of [1, 2, 3]) hotfix(h, n);
  for (const n of [10, 11, 12, 13, 14, 15]) h.addPr(n);
  await tick(h);
  await landAndStartNext(h);
  let { result, state } = await landAndStartNext(h);
  assert.deepEqual(flight(state), [[10, 11, 12, 13, 14, 15], null, undefined]);
  assert.deepEqual(laneNotes(result), [HELD_FOR_FIFO(2, 2)]);
  assert.match(lastStart(state).detail, /; window 6; hotfix lane held: 2 lane batches in a row/);
  // Lint fails while the unit tests still run: classified at once, bisected, the window 6 → 5.
  const root = state.inFlight;
  reportJobs(h, root, [{ name: "Lint", conclusion: "failure" }, { name: "Unit Tests (3/8)" }]);
  ({ result, state } = await tick(h));
  assert.deepEqual(h.writesOf("rerunFailedJobs"), [], "a deterministic failure is not re-run");
  assert.ok(types(state).includes("bisect-split"));
  assert.equal(state.batchWindow, 5, "one less (batch.onRed step), not halved to the floor");
  // The bisection (#12 fails Lint, every other segment is green) never passes through the lane
  // rule: no segment is counted, and the hotfix waits until it ends.
  const segments = [];
  while (state.inFlight?.bisect) {
    assert.ok(segments.length < 12, "the bisection ends");
    segments.push(nums(state.inFlight.prs));
    assert.deepEqual([state.inFlight.lane, state.laneStreak], [undefined, undefined]);
    if (nums(state.inFlight.prs).includes(12)) {
      reportJobs(h, state.inFlight, [{ name: "Lint", conclusion: "failure" }], {
        concluded: true,
      });
    } else h.runCi(state.inFlight.candidateSha);
    ({ result, state } = await tick(h));
  }
  assert.ok(segments.length > 1, JSON.stringify(segments));
  assert.deepEqual(
    state.history.filter((e) => e.type === "culprit-found").map((e) => e.prs),
    [[12]]
  );
  for (const n of [10, 11, 13, 14, 15]) assert.equal(h.gh.pulls.get(n).merged, true, `#${n}`);
  assert.deepEqual(flight(state), [[3], "hotfix", 1], "the held hotfix starts when it ends");
  assert.deepEqual(laneNotes(result), []);
  // The next FIFO batch takes the window the red batch left: 5 of the 6 eligible.
  for (const n of [20, 21, 22, 23, 24, 25]) h.addPr(n);
  ({ state } = await landAndStartNext(h));
  assert.deepEqual(flight(state), [[20, 21, 22, 23, 24], null, undefined]);
  assert.match(lastStart(state).detail, /; window 5$/);
});
