// config.batch.onRed: how far the adaptive batch window drops after a root batch that is red on its
// own PRs. "halve" (the default when the key is left out) halves it, as before the key existed;
// "step" takes one off. Only the size of the drop changes: what shrinks the window, what grows it,
// the floor (batch.windowFloor) and the ceiling (batch.maxSize) are the same in both modes.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_CONFIG_PATH,
  loadConfig,
  validateConfig,
} from "../../../scripts/merge-queue/config.mjs";
import {
  baseRedTitle,
  candidateRef,
  initialState,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { renderDashboard } from "../../../scripts/merge-queue/dashboard.mjs";
import {
  batchWindowAfterRed,
  currentBatchWindow,
} from "../../../scripts/merge-queue/eligibility.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const BASE0 = fakeSha("base-0");
const NOW = "2026-11-13T12:00:00.000Z";
/** The three ways to configure the drop; `undefined` is the key left out. */
const MODES = [undefined, "halve", "step"];
const nameOf = (onRed) => (onRed === undefined ? "no batch.onRed" : `batch.onRed ${onRed}`);
const types = (state) => state.history.map((e) => e.type);
const moved = (result) => result.decisions.filter((line) => line.startsWith("batch window "));

// ───────────────────────────────────── config.batch.onRed ─────────────────────────────────────

test("the shipped config takes one off the window after a red batch; the sizes are unchanged", () => {
  assert.equal(raw.batch.onRed, "step");
  assert.equal(raw.batch.maxSize, 12);
  assert.equal(raw.batch.startSize, 6);
  assert.equal(raw.batch.windowFloor, 4);
  const result = validateConfig(raw);
  assert.deepEqual(result.errors, [], "the shipped config validates");
  assert.equal(result.config.batch.onRed, "step");
});

test('batch.onRed: optional, default "halve"; "halve" or "step"', () => {
  const { onRed: _shipped, ...withoutKey } = raw.batch;
  const absent = validateConfig({ ...raw, batch: withoutKey });
  assert.equal(absent.ok, true, JSON.stringify(absent.errors));
  assert.equal(absent.config.batch.onRed, "halve", "left out: the window halves, as before");
  for (const onRed of ["halve", "step"]) {
    const result = validateConfig({ ...raw, batch: { ...withoutKey, onRed } });
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    assert.equal(result.config.batch.onRed, onRed);
  }
  for (const onRed of ["Step", "half", "", " step", 1, 0, null, true, false, ["step"], {}]) {
    const result = validateConfig({ ...raw, batch: { ...withoutKey, onRed } });
    assert.equal(result.ok, false, JSON.stringify(onRed));
    assert.equal(result.config, null);
    assert.deepEqual(
      result.errors,
      ["batch.onRed: expected one of halve, step"],
      JSON.stringify(onRed)
    );
  }
  // The key says how the window shrinks, not whether the batch adapts: valid with adaptive off.
  const fixed = validateConfig({
    ...raw,
    batch: { ...withoutKey, adaptive: false, onRed: "step" },
  });
  assert.equal(fixed.ok, true, JSON.stringify(fixed.errors));
});

// ─────────────────────────────────── the drop (pure) ───────────────────────────────────

test("batchWindowAfterRed: half rounded down, or one less with batch.onRed step", () => {
  const batch = { maxSize: 12, minSize: 1, maxWaitMinutes: 10, adaptive: true, startSize: 6 };
  const halve = { batch: { ...batch, onRed: "halve" } };
  const step = { batch: { ...batch, onRed: "step" } };
  for (let window = 1; window <= 32; window++) {
    assert.equal(batchWindowAfterRed({ batch }, window), Math.floor(window / 2), "no key");
    assert.equal(batchWindowAfterRed(halve, window), Math.floor(window / 2));
    assert.equal(batchWindowAfterRed(step, window), window - 1);
  }
  // A value validateConfig refuses (a config built by hand) halves: only "step" takes one off.
  assert.equal(batchWindowAfterRed({ batch: { ...batch, onRed: "other" } }, 12), 6);
});

// ───────────────────────────── the window moves (the real tick) ─────────────────────────────

/**
 * A live harness whose window has floor `windowFloor` (1: the fixture's, batch.minSize) and drops
 * as `onRed` says (`undefined`: the key is left out of the config).
 */
function harness(onRed, { windowFloor = 4, ...options } = {}) {
  const h = createHarness({ mode: "live", ...options });
  const { onRed: _fixture, ...batch } = h.config.batch;
  h.config.batch = { ...batch, windowFloor, ...(onRed === undefined ? {} : { onRed }) };
  return h;
}

async function seedState(h, patch) {
  const { state, version } = await h.store.load(BASE);
  assert.equal((await h.store.save(BASE, { ...state, ...patch }, version, "seed")).ok, true);
}

/** A base verdict `status` for the harness base tip (green: a red batch on it is PR-red at once). */
function seedBaseCheck(h, status) {
  return seedState(h, {
    baseChecks: [
      {
        baseSha: BASE0,
        ref: candidateRef(BASE, "b0", BASE0),
        status,
        startedAt: "2026-11-13T10:30:00.000Z",
        signatures: [],
      },
    ],
  });
}

async function startBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
}

/** Report CI for whatever is in flight, tick, and return the new state. */
async function ciTick(h) {
  const { inFlight } = await h.state();
  h.runCi(inFlight.candidateSha, { kind: inFlight.kind });
  await h.tick();
  return h.state();
}

/**
 * Root batches in a row, each one filling the window: "G" lands whole, "R" is red on one of its
 * PRs (bisected, the culprit dequeued, the others landed) before the next one starts. Returns the
 * window after each of them. `start`: the window stored before the first (null: none yet, so
 * batch.startSize).
 */
async function play(h, events, start = null) {
  await seedBaseCheck(h, "green");
  if (start !== null) await seedState(h, { batchWindow: start });
  const windows = [];
  let next = 1;
  for (const event of events) {
    const window = currentBatchWindow(h.config, await h.state());
    const prs = Array.from({ length: window }, () => next++);
    if (event === "R") h.world.culprits.add(prs.at(-1));
    for (const n of prs) h.addPr(n);
    const state = await h.drain({ maxTicks: 80 });
    assert.deepEqual(validateState(state), []);
    windows.push(currentBatchWindow(h.config, state));
  }
  return windows;
}

/**
 * [windowFloor, start, events, the windows with "halve", the windows with "step"]. The "halve"
 * column is what the code before batch.onRed gives for the same events (recorded by running them
 * through its tick), so it must never change.
 */
const SEQUENCES = [
  [4, null, "RRRR", [4, 4, 4, 4], [5, 4, 4, 4]],
  [4, 12, "RRRR", [6, 4, 4, 4], [11, 10, 9, 8]],
  [4, 12, "RGRG", [6, 7, 4, 5], [11, 12, 11, 12]],
  [4, null, "GGGGGGG", [7, 8, 9, 10, 11, 12, 12], [7, 8, 9, 10, 11, 12, 12]],
  [4, null, "GRGRGR", [7, 4, 5, 4, 5, 4], [7, 6, 7, 6, 7, 6]],
  [4, 9, "RGGR", [4, 5, 6, 4], [8, 9, 10, 9]],
  [4, 4, "RRGG", [4, 4, 5, 6], [4, 4, 5, 6]],
  [4, 12, "GRRRRRRRRR", [12, 6, 4, 4, 4, 4, 4, 4, 4, 4], [12, 11, 10, 9, 8, 7, 6, 5, 4, 4]],
  [4, 5, "RGGGR", [4, 5, 6, 7, 4], [4, 5, 6, 7, 6]],
  [4, 8, "GGRRGG", [9, 10, 5, 4, 5, 6], [9, 10, 9, 8, 9, 10]],
  [1, null, "RRRG", [3, 1, 1, 2], [5, 4, 3, 4]],
  [1, 3, "RRRR", [1, 1, 1, 1], [2, 1, 1, 1]],
  [1, 12, "RRGRR", [6, 3, 4, 2, 1], [11, 10, 11, 10, 9]],
];

for (const [windowFloor, start, events, halved, stepped] of SEQUENCES) {
  const title = `${events} from ${start ?? "startSize"}, floor ${windowFloor}`;
  for (const onRed of [undefined, "halve"]) {
    test(`${nameOf(onRed)}: the window moves as before the key (${title})`, async () => {
      assert.deepEqual(await play(harness(onRed, { windowFloor }), events, start), halved);
    });
  }
  test(`batch.onRed step: one less per red root batch (${title})`, async () => {
    assert.deepEqual(await play(harness("step", { windowFloor }), events, start), stepped);
  });
}

test("step: 12 → 11 → 10, each next root batch takes the new window", async () => {
  const h = harness("step");
  await seedBaseCheck(h, "green");
  await seedState(h, { batchWindow: 12 });
  h.world.culprits.add(2);
  for (let n = 1; n <= 12; n++) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.prs.length, 12);
  h.runCi(state.inFlight.candidateSha);
  let result = await h.tick(); // the root batch is red on its own PRs
  state = await h.state();
  assert.ok(types(state).includes("bisect-split"));
  assert.equal(state.batchWindow, 11);
  assert.deepEqual(moved(result), ["batch window 12 → 11 (b1 red on its own PRs)"]);
  state = await h.drain(); // the bisection: #2 is dequeued, the others land
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.batchWindow, 11, "bisection segments do not move the window");

  h.world.culprits.add(14);
  for (let n = 13; n <= 30; n++) h.addPr(n);
  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight.prs.length, 11, "eleven PRs, not six");
  const started = state.history.findLast((e) => e.type === "batch-started");
  assert.match(started.detail, /; window 11$/);
  h.runCi(state.inFlight.candidateSha);
  result = await h.tick(); // the second red root batch in a row
  state = await h.state();
  assert.equal(state.batchWindow, 10);
  assert.deepEqual(moved(result), [`batch window 11 → 10 (${started.batchId} red on its own PRs)`]);
  assert.deepEqual(validateState(state), []);
});

test("step: never below batch.windowFloor (4 stays 4), and a full green batch grows it again", async () => {
  const h = harness("step");
  await seedBaseCheck(h, "green");
  await seedState(h, { batchWindow: 4 });
  h.world.culprits.add(1);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  const result = await h.tick();
  let state = await h.state();
  assert.ok(types(state).includes("bisect-split"), "the batch was red on its PRs");
  assert.equal(state.batchWindow, 4, "not 3");
  assert.deepEqual(moved(result), [], "nothing moved: no decision line");
  state = await h.drain();
  assert.equal(state.batchWindow, 4);
  for (let n = 5; n <= 8; n++) h.addPr(n);
  state = await h.drain(); // a full root batch lands
  assert.equal(state.counters.landedBatches > 0, true);
  assert.equal(state.batchWindow, 5, "one more after a full green batch, as in both modes");
});

test("step: without batch.windowFloor the window goes down to batch.minSize, one at a time", async () => {
  const h = harness("step");
  delete h.config.batch.windowFloor;
  assert.deepEqual(await play(h, "RRRR", 3), [2, 1, 1, 1]);
});

test("step: the ceiling is batch.maxSize, and a window above a lowered maxSize steps from the ceiling", async () => {
  const top = harness("step");
  assert.deepEqual(await play(top, "GG", 12), [12, 12]);
  const lowered = harness("step");
  lowered.config.batch = { ...lowered.config.batch, maxSize: 8 };
  assert.deepEqual(await play(lowered, "RG", 12), [7, 8], "12 is read as 8: 8 → 7 → 8");
});

test("shadow mode moves the window by the same rule", async () => {
  const expected = new Map([
    [undefined, 3],
    ["halve", 3],
    ["step", 5],
  ]);
  for (const onRed of MODES) {
    const h = harness(onRed, { windowFloor: 1, mode: "shadow" });
    await seedBaseCheck(h, "green");
    h.world.culprits.add(2);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha);
    await h.tick();
    assert.equal((await h.state()).batchWindow, expected.get(onRed), nameOf(onRed));
  }
});

// ───────────────── what does not shrink the window, whatever batch.onRed says ─────────────────

for (const onRed of MODES) {
  const mode = nameOf(onRed);

  test(`${mode}: a red bisection segment does not shrink the window again`, async () => {
    const h = harness(onRed);
    await seedBaseCheck(h, "green");
    await seedState(h, { batchWindow: 8 });
    h.world.culprits.add(1); // in the first half of every split: each segment tested is red
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6, 7, 8]);
    h.runCi(f.candidateSha);
    await h.tick(); // the root batch: red on its own PRs
    const afterRoot = (await h.state()).batchWindow;
    assert.equal(afterRoot, onRed === "step" ? 7 : 4);
    const state = await h.drain();
    const splits = state.history.filter((e) => e.type === "bisect-split");
    assert.ok(splits.length >= 3, "the root batch and at least two red segments were split");
    assert.equal(state.counters.culprits, 1);
    assert.equal(state.batchWindow, afterRoot, "segments, red or green, never move the window");
  });

  test(`${mode}: a base-red verdict leaves the window alone`, async () => {
    const h = harness(onRed);
    h.gh.issues.push({
      number: 500,
      title: baseRedTitle(BASE),
      body: "",
      labels: ["base-red"],
      state: "open",
    });
    h.world.brokenBases.add(BASE0);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha);
    await h.tick(); // → base check
    h.runCi(BASE0, { kind: "base-check" });
    await h.tick();
    const state = await h.state();
    assert.equal(state.paused.reason, "base-red");
    assert.equal(state.batchWindow, undefined);
  });

  test(`${mode}: an infrastructure failure leaves the window alone`, async () => {
    const h = harness(onRed, { infraRetries: 1 });
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha, { infra: true });
    await h.tick();
    h.runCi(f.candidateSha, { infra: true });
    await h.tick();
    const state = await h.state();
    assert.equal(state.paused.reason, "infra");
    assert.equal(state.batchWindow, undefined);
  });

  test(`${mode}: a candidate with no verdict in time (a timeout) leaves the window alone`, async () => {
    const h = harness(onRed, { infraRetries: 1 });
    await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.clock.advance(h.config.checksTimeoutMinutes + 1);
    await h.tick();
    h.clock.advance(h.config.checksTimeoutMinutes + 1);
    await h.tick();
    const state = await h.state();
    assert.ok(types(state).includes("checks-timeout"));
    assert.equal(state.paused.reason, "infra");
    assert.equal(state.batchWindow, undefined);
  });

  test(`${mode}: a red batch that passes its re-run lands and grows the window`, async () => {
    const h = harness(onRed, { flakyReruns: 1 });
    await seedBaseCheck(h, "green");
    h.world.culprits.add(1);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha);
    await h.tick(); // → flaky-rerun
    assert.ok(types(await h.state()).includes("flaky-rerun"));
    assert.deepEqual(h.rerunCi(f.candidateSha, { pass: true }), ["Gate / CI"]);
    await h.tick(); // green after the re-run: it lands, and a full batch grows the window
    const state = await h.state();
    assert.ok(types(state).includes("landed"));
    assert.equal(state.batchWindow, 7);
  });

  test(`${mode}: a suspected hang is bisected and leaves the window alone`, async () => {
    const h = harness(onRed, { infraRetries: 1 });
    h.world.hangs.add(3);
    await startBatch(h, [1, 2, 3, 4, 5, 6]);
    await ciTick(h); // timed out: retried once as infrastructure
    let state = await ciTick(h); // timed out again: hang-suspected → base check
    assert.ok(types(state).includes("hang-suspected"));
    assert.equal(state.inFlight.kind, "base-check");
    state = await ciTick(h); // the bare base passes: the parked root batch is bisected (hang)
    assert.ok(types(state).includes("bisect-split"));
    assert.equal(state.inFlight.bisect.hang, true);
    assert.equal(state.batchWindow, undefined);
  });

  test(`${mode}: a base check that timed out settles its parked batch without shrinking the window`, async () => {
    const h = harness(onRed, { infraRetries: 1 });
    h.world.culprits.add(1);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha);
    await h.tick(); // red on a base with no verdict → base check
    assert.equal((await h.state()).inFlight.kind, "base-check");
    h.clock.advance(h.config.checksTimeoutMinutes + 1);
    await h.tick(); // no verdict, a retry left
    h.clock.advance(h.config.checksTimeoutMinutes + 1);
    await h.tick(); // no verdict again: a timeout verdict, the parked batch goes the PR-red way
    const state = await h.state();
    assert.equal(state.baseChecks[0].status, "timeout");
    assert.ok(types(state).includes("bisect-split"), "bisected like a red batch");
    assert.equal(state.batchWindow, undefined);

    // The same parked batch settled by a base check that finished green does shrink it.
    const green = harness(onRed, { infraRetries: 1 });
    green.world.culprits.add(1);
    const g = await startBatch(green, [1, 2, 3, 4, 5, 6]);
    green.runCi(g.candidateSha);
    await green.tick(); // → base check
    const settled = await ciTick(green); // the bare base is green: the parked batch is PR-red
    assert.ok(types(settled).includes("bisect-split"));
    assert.equal(settled.batchWindow, onRed === "step" ? 5 : 4);
  });

  test(`${mode}: a later root batch red on a base whose base check timed out does not shrink the window`, async () => {
    const h = harness(onRed);
    await seedBaseCheck(h, "timeout");
    h.world.culprits.add(2);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
    h.runCi(f.candidateSha);
    await h.tick();
    const state = await h.state();
    assert.ok(types(state).includes("bisect-split"), "bisected like a red batch");
    assert.equal(state.batchWindow, undefined);
  });

  test(`${mode}: a lane batch, red or green, never moves the window`, async () => {
    const red = harness(onRed);
    await seedBaseCheck(red, "green");
    await seedState(red, { batchWindow: 8 });
    red.world.culprits.add(1);
    red.addPr(1);
    red.addLane(1, red.config.lanes.hotfixLabel);
    await red.tick();
    const f = (await red.state()).inFlight;
    assert.equal(f.lane, "hotfix");
    red.runCi(f.candidateSha);
    await red.tick();
    let state = await red.state();
    assert.ok(types(state).includes("culprit-found"), "the normal culprit path");
    assert.equal(state.batchWindow, 8, "a red lane batch leaves the window");
    const green = harness(onRed, { windowFloor: 1 });
    await seedState(green, { batchWindow: 1 });
    green.addPr(1);
    green.addLane(1, green.config.lanes.hotfixLabel);
    state = await green.drain();
    assert.equal(green.gh.pulls.get(1).merged, true);
    assert.equal(state.batchWindow, 1, "a lane batch that lands leaves the window");
  });

  test(`${mode}: without batch.adaptive a red root batch stores no window`, async () => {
    const h = harness(onRed);
    h.config.batch = { ...h.config.batch, adaptive: false };
    await seedBaseCheck(h, "green");
    h.world.culprits.add(1);
    for (let n = 1; n <= 14; n++) h.addPr(n);
    await h.tick();
    let state = await h.state();
    assert.equal(state.inFlight.prs.length, 12, "every batch is up to batch.maxSize");
    h.runCi(state.inFlight.candidateSha);
    await h.tick();
    state = await h.state();
    assert.ok(types(state).includes("bisect-split"));
    assert.equal(state.batchWindow, undefined);
  });
}

// ─────────────────────────────── the state (rollback and roll-forward) ───────────────────────────────

test("step writes no new state field: the same document as halve, another batchWindow", async () => {
  const written = new Map();
  for (const onRed of ["halve", "step"]) {
    const h = harness(onRed);
    await seedBaseCheck(h, "green");
    await seedState(h, { batchWindow: 10 });
    h.world.culprits.add(2);
    const f = await startBatch(h, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    h.runCi(f.candidateSha);
    await h.tick();
    const state = await h.state();
    assert.deepEqual(validateState(state), []);
    written.set(onRed, state);
  }
  const halved = written.get("halve");
  const stepped = written.get("step");
  assert.equal(halved.batchWindow, 5);
  assert.equal(stepped.batchWindow, 9);
  // Nothing but the number differs, so code that knows batchWindow (the code before batch.onRed)
  // loads the document and keeps moving the window from the stored value by its own rule.
  assert.deepEqual({ ...stepped, batchWindow: 5 }, halved);
  assert.doesNotMatch(JSON.stringify(stepped), /onRed/);
});

test("a window stored by one rule is read by the other: the rule applies from the stored value", async () => {
  // Stored by step (a window halving never reaches from 12 in one batch), then the config says halve.
  assert.deepEqual(await play(harness("halve"), "RG", 11), [5, 6]);
  assert.deepEqual(await play(harness(undefined), "RG", 11), [5, 6]);
  // Stored by halve, then the config says step.
  assert.deepEqual(await play(harness("step"), "RG", 6), [5, 6]);
});

// ───────────────────────────────────── the dashboard ─────────────────────────────────────

test("the dashboard's batch line names the rule in force", () => {
  const shipped = loadConfig();
  const line = (config, state = initialState(BASE, NOW)) =>
    renderDashboard({ base: BASE, state, queue: [], config, now: NOW, runUrl: null })
      .split("\n")
      .find((l) => l.startsWith("Landing "));
  const withRule = (onRed) => {
    const { onRed: _shipped, ...batch } = shipped.batch;
    return { ...shipped, batch: onRed === undefined ? batch : { ...batch, onRed } };
  };
  assert.equal(
    line(withRule("step")),
    "Landing `merge-ff` · batch window 6 (max 12), one less after a red root batch · label `omni-queue`"
  );
  for (const onRed of [undefined, "halve"]) {
    assert.equal(
      line(withRule(onRed)),
      "Landing `merge-ff` · batch window 6 (max 12), halved after a red root batch · label `omni-queue`",
      nameOf(onRed)
    );
  }
  assert.equal(
    line(withRule("step"), { ...initialState(BASE, NOW), batchWindow: 11 }),
    "Landing `merge-ff` · batch window 11 (max 12), one less after a red root batch · label `omni-queue`"
  );
  // Without the adaptive window there is no rule to name.
  const fixed = withRule("step");
  fixed.batch = { ...fixed.batch, adaptive: false };
  assert.equal(line(fixed), "Landing `merge-ff` · batch ≤ 12 · label `omni-queue`");
});
