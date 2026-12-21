// The adaptive batch window never shrinks below config.batch.windowFloor: two red batches in a
// row no longer take it down to one or two PRs. The floor bounds the window, not the batch: with
// fewer eligible PRs than the window the usual wait applies (batch.maxWaitMinutes), then a smaller
// batch starts (selectBatch, down to batch.minSize).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { DEFAULT_CONFIG_PATH, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  candidateRef,
  initialState,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  batchWindowFloor,
  currentBatchWindow,
  selectBatch,
} from "../../../scripts/merge-queue/eligibility.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const NOW = "2026-11-13T12:00:00.000Z";
const batch = { maxSize: 12, minSize: 1, maxWaitMinutes: 10, adaptive: true, startSize: 6 };
const floored = { batch: { ...batch, windowFloor: 4 } };
const plain = { batch };
const at = (batchWindow) => ({ ...initialState(BASE, NOW), batchWindow });

test("the shipped config keeps the window at 4 or more", () => {
  assert.equal(raw.batch.windowFloor, 4);
  assert.deepEqual(validateConfig(raw).errors, [], "the shipped config validates");
});

test("batchWindowFloor: batch.windowFloor, else batch.minSize, else 1", () => {
  assert.equal(batchWindowFloor(floored), 4);
  assert.equal(batchWindowFloor(plain), 1, "no windowFloor: batch.minSize");
  assert.equal(batchWindowFloor({ batch: { ...batch, minSize: 3 } }), 3);
  assert.equal(batchWindowFloor({ batch: { maxSize: 12 } }), 1, "a config built by hand");
});

test("currentBatchWindow: a stored window below the floor reads as the floor", () => {
  assert.equal(currentBatchWindow(floored, at(2)), 4, "stored before the floor was set");
  assert.equal(currentBatchWindow(floored, at(1)), 4);
  assert.equal(currentBatchWindow(floored, at(4)), 4);
  assert.equal(currentBatchWindow(floored, at(9)), 9);
  assert.equal(currentBatchWindow(floored, at(20)), 12, "still never above maxSize");
  assert.equal(currentBatchWindow(floored, initialState(BASE, NOW)), 6, "no window: startSize");
  // Without windowFloor the floor is batch.minSize, as before.
  assert.equal(currentBatchWindow(plain, at(2)), 2);
  assert.equal(currentBatchWindow(plain, at(1)), 1);
  assert.equal(currentBatchWindow({ batch: { ...batch, minSize: 3 } }, at(2)), 3);
  // Adaptive off: every batch is up to maxSize, whatever the floor.
  const fixed = { batch: { ...floored.batch, adaptive: false } };
  assert.equal(currentBatchWindow(fixed, at(2)), 12);
});

// ───────────────────────────── the window moves (tick.moveBatchWindow) ─────────────────────────────

/** A live harness whose adaptive window has the shipped floor (the fixture's default is minSize). */
function flooredHarness(windowFloor = 4) {
  const h = createHarness({ mode: "live" });
  h.config.batch = { ...h.config.batch, windowFloor };
  return h;
}

/** A green base verdict for the harness base tip: a red batch on it is blamed on its PRs. */
async function greenBase(h) {
  const sha = fakeSha("base-0");
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    {
      baseSha: sha,
      ref: candidateRef(BASE, "b0", sha),
      status: "green",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.equal((await h.store.save(BASE, state, version, "seed: base green")).ok, true);
}

async function seedWindow(h, batchWindow) {
  const { state, version } = await h.store.load(BASE);
  assert.equal((await h.store.save(BASE, { ...state, batchWindow }, version, "seed")).ok, true);
}

/**
 * A root batch of `prs` on a green base, red (`culprit`) or green (no culprit), ticked to its
 * verdict. `window`: the window stored before it starts (none: the state has no window yet).
 */
async function rootBatch(h, { prs, culprit = null, window = null }) {
  await greenBase(h);
  if (window !== null) await seedWindow(h, window);
  if (culprit !== null) h.world.culprits.add(culprit);
  for (const n of prs) h.addPr(n);
  await h.tick();
  const started = await h.state();
  assert.deepEqual(
    started.inFlight.prs.map((p) => p.n),
    prs,
    "the root batch"
  );
  h.runCi(started.inFlight.candidateSha);
  const result = await h.tick();
  return { result, state: await h.state() };
}

const moved = (result) => result.decisions.filter((line) => line.startsWith("batch window "));

for (const [title, window, expected, note] of [
  ["6 → 4, not 3", null, 4, "batch window 6 → 4 (b1 red on its own PRs)"],
  ["4 stays 4", 4, 4, null],
  ["5 → 4, not 2", 5, 4, "batch window 5 → 4 (b1 red on its own PRs)"],
  [
    "12 → 6: the halving is unchanged above the floor",
    12,
    6,
    "batch window 12 → 6 (b1 red on its own PRs)",
  ],
]) {
  test(`a root batch confirmed red halves the window down to the floor: ${title}`, async () => {
    const h = flooredHarness();
    const { result, state } = await rootBatch(h, { prs: [1, 2], culprit: 2, window });
    assert.ok(
      state.history.some((e) => e.type === "bisect-split"),
      "the batch was red on its PRs"
    );
    assert.equal(state.batchWindow, expected);
    assert.deepEqual(moved(result), note ? [note] : []);
    assert.deepEqual(validateState(state), []);
  });
}

test("the next root batch after a red one takes the floor, and two reds in a row stay there", async () => {
  const h = flooredHarness();
  let { state } = await rootBatch(h, { prs: [1, 2, 3, 4, 5, 6], culprit: 2 });
  assert.equal(state.batchWindow, 4);
  state = await h.drain(); // the bisection: #2 is dequeued, the others land
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.batchWindow, 4, "bisection segments do not move the window");
  h.world.culprits.add(8);
  for (let n = 7; n <= 12; n++) h.addPr(n);
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [7, 8, 9, 10],
    "four PRs, not three"
  );
  assert.match(state.history.findLast((e) => e.type === "batch-started").detail, /; window 4$/);
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // the second red root batch in a row
  assert.equal((await h.state()).batchWindow, 4, "not 2");
});

test("a full green root batch at the floor grows the window: 4 → 5", async () => {
  const h = flooredHarness();
  const { result, state } = await rootBatch(h, { prs: [1, 2, 3, 4], window: 4 });
  assert.ok(state.history.some((e) => e.type === "landed"));
  assert.equal(state.batchWindow, 5);
  assert.deepEqual(moved(result), ["batch window 4 → 5 (b1 of 4 PR(s) went green)"]);
});

test("without batch.windowFloor the window still halves down to batch.minSize: 3 → 1", async () => {
  const h = createHarness({ mode: "live" });
  delete h.config.batch.windowFloor;
  const { state } = await rootBatch(h, { prs: [1, 2, 3], culprit: 1, window: 3 });
  assert.equal(state.batchWindow, 1);
});

// ──────────── below the window the usual wait applies, never a longer one (selectBatch) ────────────

const iso = (minutesBeforeNow) =>
  new Date(Date.parse(NOW) - minutesBeforeNow * 60000).toISOString();

/** An eligible candidate #n whose approval is `labeledMinutesAgo` old (selectBatch's input). */
function candidate(n, labeledMinutesAgo) {
  return {
    pr: {
      number: n,
      headSha: String(n).repeat(40),
      title: `PR ${n}`,
      author: `user${n}`,
      prGreenCheck: "success",
    },
    eligibility: {
      eligible: true,
      reasons: [],
      actions: [],
      approval: { valid: true, actor: "approver", labeledAt: iso(labeledMinutesAgo), reason: null },
      protectedSurface: false,
    },
  };
}

test("selectBatch at the floor: fewer eligible PRs than the window wait batch.maxWaitMinutes, then start a smaller batch", () => {
  const config = { ...floored, preferGreenPrChecks: true };
  const ctx = { config, freezeIssues: [], state: at(4), now: NOW };
  assert.equal(currentBatchWindow(config, ctx.state), 4);
  const waited = selectBatch([candidate(1, 30), candidate(2, 3)], { ...ctx, batchSize: 4 });
  assert.equal(waited.waiting, false, waited.reason);
  assert.deepEqual(
    waited.batch.map((p) => p.n),
    [1, 2],
    "past the wait the floor does not hold a small batch back"
  );
  // Both approvals are recent: the batch waits for more, as with any window it does not fill.
  const young = selectBatch([candidate(1, 5), candidate(2, 3)], { ...ctx, batchSize: 4 });
  assert.equal(young.waiting, true);
  assert.deepEqual(young.batch, []);
  assert.match(young.reason, /^2\/4 eligible; oldest approval waited 5 of 10 min$/);
  // The price of the floor: a window shrunk to 2 (no floor) started the same two PRs at once.
  const shrunk = selectBatch([candidate(1, 5), candidate(2, 3)], { ...ctx, batchSize: 2 });
  assert.equal(shrunk.waiting, false);
  assert.deepEqual(
    shrunk.batch.map((p) => p.n),
    [1, 2]
  );
  // One PR alone past the wait starts too: batch.minSize (1), not the floor, is the least.
  const lone = selectBatch([candidate(1, 11)], { ...ctx, batchSize: 4 });
  assert.deepEqual(
    lone.batch.map((p) => p.n),
    [1]
  );
});

// ───────────────────────────────────── config.batch.windowFloor ─────────────────────────────────────

test("batch.windowFloor: optional, default batch.minSize; an integer from minSize to startSize", () => {
  const { windowFloor: _shipped, ...withoutFloor } = raw.batch;
  const absent = validateConfig({ ...raw, batch: withoutFloor });
  assert.equal(absent.ok, true, JSON.stringify(absent.errors));
  assert.equal(absent.config.batch.windowFloor, raw.batch.minSize, "default: batch.minSize");
  const raised = validateConfig({ ...raw, batch: { ...withoutFloor, minSize: 3 } });
  assert.equal(raised.config.batch.windowFloor, 3);
  for (const windowFloor of [1, 4, 6]) {
    const result = validateConfig({
      ...raw,
      batch: { ...withoutFloor, startSize: 6, windowFloor },
    });
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    assert.equal(result.config.batch.windowFloor, windowFloor);
  }
  for (const windowFloor of [0, 7, 13, -1, 1.5, "4", null, true]) {
    const result = validateConfig({
      ...raw,
      batch: { ...withoutFloor, startSize: 6, windowFloor },
    });
    assert.equal(result.ok, false, JSON.stringify(windowFloor));
    assert.deepEqual(
      result.errors,
      ["batch.windowFloor: expected an integer from batch.minSize (1) to batch.startSize (6)"],
      JSON.stringify(windowFloor)
    );
  }
  // Below a raised minSize; and startSize left out is batch.maxSize.
  const belowMin = validateConfig({
    ...raw,
    batch: { ...withoutFloor, minSize: 3, windowFloor: 2 },
  });
  assert.deepEqual(belowMin.errors, [
    "batch.windowFloor: expected an integer from batch.minSize (3) to batch.startSize (6)",
  ]);
  const { startSize: _start, ...noStart } = withoutFloor;
  assert.equal(validateConfig({ ...raw, batch: { ...noStart, windowFloor: 12 } }).ok, true);
  assert.deepEqual(validateConfig({ ...raw, batch: { ...noStart, windowFloor: 13 } }).errors, [
    "batch.windowFloor: expected an integer from batch.minSize (1) to batch.startSize (12)",
  ]);
});

test("an invalid batch.startSize is reported once: the floor is not compared with it", () => {
  for (const startSize of [0, 13, "6"]) {
    const result = validateConfig({ ...raw, batch: { ...raw.batch, startSize, windowFloor: 4 } });
    assert.deepEqual(
      result.errors,
      ["batch.startSize: expected an integer from batch.minSize (1) to batch.maxSize (12)"],
      JSON.stringify(startSize)
    );
  }
  const both = validateConfig({ ...raw, batch: { ...raw.batch, startSize: 0, windowFloor: "4" } });
  assert.deepEqual(both.errors, [
    "batch.startSize: expected an integer from batch.minSize (1) to batch.maxSize (12)",
    "batch.windowFloor: expected an integer from batch.minSize to batch.startSize",
  ]);
});
