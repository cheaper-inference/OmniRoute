// Structured fields of the history events (all optional, so a state written before they existed
// still loads): what a red candidate failed and what the queue did about its re-run, a green
// verdict that came after a re-run, and what kind of candidate a batch-started event started.
// Measuring the queue (false reds, time per class of batch, bisections) reads these instead of
// the free text of "detail".
import assert from "node:assert/strict";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import {
  BATCH_EVENT_KINDS,
  EVENT_RERUN_STATES,
  candidateRef,
  initialState,
  validEventFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const NOW = "2026-11-13T12:00:00.000Z";
const GATE_RED = [{ name: "Gate / CI", conclusion: "failure" }];
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const types = (state) => state.history.map((e) => e.type);
const FIELDS = [
  "failedChecks",
  "rerun",
  "afterRerun",
  "rerunChecks",
  "kind",
  "root",
  "window",
  "lane",
  "recomposed",
  "held",
];
/** The structured fields of an event, and nothing else. */
const fields = (event) =>
  Object.fromEntries(FIELDS.filter((key) => key in event).map((key) => [key, event[key]]));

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

async function startBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
}

/** A batch of prs on a green base, red because of culprit, ticked once. */
async function redBatchTicked(h, { prs = [1, 2], culprit = 2, green = true } = {}) {
  if (green) await greenBase(h);
  h.world.culprits.add(culprit);
  const f = await startBatch(h, prs);
  h.runCi(f.candidateSha);
  await h.tick();
  return { f, state: await h.state() };
}

const pushRunOf = (h, f) =>
  h.gh.workflowRuns.find(
    (run) =>
      run.event === "push" && run.headBranch === f.candidateRef && run.headSha === f.candidateSha
  );

/**
 * The CI of candidate f: one concluded push run of its ref whose jobs are jobs ({name,
 * conclusion}), read by the real checks verdict.
 */
function reportJobs(h, f, jobs) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "completed",
    conclusion: "failure",
  });
  const runs = jobs.map(({ name, conclusion }) => ({
    id: h.world.runSeq++,
    name,
    status: "completed",
    conclusion,
    startedAt: at,
    completedAt: at,
    htmlUrl: "https://github.com/" + REPOSITORY + "/actions/runs/1/job/1",
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId,
  }));
  h.gh.checkRuns.set(f.candidateSha, runs);
  h.clock.advance(1);
}

// ───────────────────────────── checks-red ─────────────────────────────

test("checks-red names the failed checks and says the re-run was requested", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  const { state } = await redBatchTicked(h);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  const [red] = ofType(state, "checks-red");
  assert.deepEqual(fields(red), { failedChecks: GATE_RED, rerun: "requested" });
  assert.equal(red.detail, "Gate / CI", "the text stays as it was");
});

test("checks-red says the re-run was refused", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.gh.writeError = (method) =>
    method === "rerunFailedJobs"
      ? Object.assign(new Error("refused → 403"), { status: 403 })
      : null;
  const { state } = await redBatchTicked(h);
  const [red] = ofType(state, "checks-red");
  assert.deepEqual(fields(red), { failedChecks: GATE_RED, rerun: "refused" });
  assert.equal(red.detail, "Gate / CI; re-run refused (403)");
});

test("checks-red says the re-run was skipped for a deterministic failure; names carry no shard suffix", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.deterministicChecks = ["Lint"];
  await greenBase(h);
  const f = await startBatch(h, [1, 2]);
  reportJobs(h, f, [
    { name: "Lint", conclusion: "failure" },
    { name: "Unit Tests (3/8)", conclusion: "failure" },
    { name: "Unit Tests (5/8)", conclusion: "failure" },
    { name: "Unit Tests (7/8)", conclusion: "cancelled" },
    { name: "Typecheck", conclusion: "success" },
  ]);
  await h.tick();
  const [red] = ofType(await h.state(), "checks-red");
  assert.deepEqual(fields(red), {
    failedChecks: [
      { name: "Lint", conclusion: "failure" },
      { name: "Unit Tests", conclusion: "failure" },
      { name: "Unit Tests", conclusion: "cancelled" },
    ],
    rerun: "skipped-deterministic",
  });
  assert.deepEqual(h.writesOf("rerunFailedJobs"), []);
});

test("checks-red without a re-run (flakyReruns 0) says none", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 0 });
  const { state } = await redBatchTicked(h);
  const [red] = ofType(state, "checks-red");
  assert.deepEqual(fields(red), { failedChecks: GATE_RED, rerun: "none" });
});

test("a candidate red again after its re-run: the second checks-red is marked afterRerun", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  const { f } = await redBatchTicked(h);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  const reds = ofType(await h.state(), "checks-red");
  assert.equal(reds.length, 2);
  assert.deepEqual(fields(reds[0]), { failedChecks: GATE_RED, rerun: "requested" });
  assert.deepEqual(fields(reds[1]), {
    failedChecks: GATE_RED,
    rerun: "none",
    afterRerun: true,
    rerunChecks: ["Gate / CI"],
  });
});

test("a red base check names its failed checks too, and is never re-run", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 0 });
  h.world.brokenBases.add(BASE0);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "base-check-started"]);
  h.runCi(state.inFlight.candidateSha, { kind: "base-check" });
  await h.tick();
  state = await h.state();
  const baseRed = ofType(state, "checks-red").at(-1);
  assert.match(baseRed.detail, /^base-check red: /);
  assert.deepEqual(fields(baseRed), { failedChecks: GATE_RED, rerun: "none" });
});

// ───────────────────────────── checks-green ─────────────────────────────

test("checks-green after a re-run that passed: afterRerun and the re-run checks", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  const { f } = await redBatchTicked(h);
  h.rerunCi(f.candidateSha, { pass: true });
  await h.tick();
  const state = await h.state();
  const [green] = ofType(state, "checks-green");
  assert.deepEqual(fields(green), { afterRerun: true, rerunChecks: ["Gate / CI"] });
  assert.equal(green.detail, "green after re-running Gate / CI (flaky)");
  assert.ok(types(state).includes("landed"));
});

test("checks-green of a candidate never re-run carries none of the fields", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const [green] = ofType(await h.state(), "checks-green");
  assert.deepEqual(fields(green), {});
});

test("a re-run adopted in flight (no flaky-rerun event) still ends in a checks-green with afterRerun", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // A tick asked GitHub for the re-run and died before its save: attempt 2 is queued, the stored
  // batch has no re-run record, and no checks-red or flaky-rerun event was ever saved.
  await h.gh.rerunFailedJobs(pushRunOf(h, f).id);
  await h.tick();
  assert.deepEqual(types(await h.state()), ["batch-started"], "adopted without an event");
  h.rerunCi(f.candidateSha, { pass: true });
  await h.tick();
  const state = await h.state();
  assert.equal(types(state).includes("flaky-rerun"), false);
  assert.equal(types(state).includes("checks-red"), false);
  const [green] = ofType(state, "checks-green");
  assert.deepEqual(fields(green), { afterRerun: true, rerunChecks: ["Gate / CI"] });
});

// ───────────────────────────── batch-started ─────────────────────────────

test("batch-started of a root batch: kind root and the window it was cut to", async () => {
  const h = createHarness({ mode: "live" });
  assert.equal(h.config.batch.adaptive, true, "the fixture runs the adaptive window");
  await startBatch(h, [1, 2]);
  const [started] = ofType(await h.state(), "batch-started");
  assert.deepEqual(fields(started), { kind: "root", window: h.config.batch.startSize });
  assert.match(started.detail, new RegExp("; window " + h.config.batch.startSize + "$"));
});

test("batch-started without the adaptive window carries no window", async () => {
  const h = createHarness({ mode: "live" });
  h.config.batch = { ...h.config.batch, adaptive: false };
  delete h.config.batch.startSize;
  await startBatch(h, [1, 2]);
  const [started] = ofType(await h.state(), "batch-started");
  assert.deepEqual(fields(started), { kind: "root" });
});

test("batch-started of a lane batch: its lane, no window", async () => {
  const h = createHarness({ mode: "live" });
  h.addPr(1);
  h.addLane(1, h.config.lanes.hotfixLabel);
  await h.tick();
  const [started] = ofType(await h.state(), "batch-started");
  assert.deepEqual(fields(started), { kind: "root", lane: "hotfix" });
});

test("batch-started of a bisection segment: kind segment and its root batch", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red: [1, 2] first
  let state = await h.state();
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // [1, 2] lands: [3, 4] next
  state = await h.state();
  const started = ofType(state, "batch-started");
  assert.deepEqual(
    started.map((e) => [e.batchId, fields(e)]),
    [
      ["b1", { kind: "root", window: h.config.batch.startSize }],
      ["b2", { kind: "segment", root: "b1" }],
      ["b3", { kind: "segment", root: "b1" }],
    ]
  );
});

test("a root batch recomposed after the base moved: recomposed, still a root", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("land-rejected"));
  const started = ofType(state, "batch-started");
  assert.deepEqual(
    started.map((e) => [e.batchId, e.prs, e.kind, e.recomposed]),
    [
      ["b1", [1, 2], "root", undefined],
      ["b2", [1, 2], "root", true],
    ]
  );
  assert.equal("root" in started[1], false);
});

test("a bisection segment recomposed after the base moved: recomposed, same root; the next segment is not", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red: [1, 2] first
  let state = await h.state();
  h.runCi(state.inFlight.candidateSha);
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  await h.tick(); // [1, 2] green, the base moved: recomposed
  state = await h.state();
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // [1, 2] lands: [3, 4] next
  state = await h.state();
  assert.deepEqual(
    ofType(state, "batch-started").map((e) => [e.batchId, e.prs, fields(e)]),
    [
      ["b1", [1, 2, 3, 4], { kind: "root", window: h.config.batch.startSize }],
      ["b2", [1, 2], { kind: "segment", root: "b1" }],
      ["b3", [1, 2], { kind: "segment", root: "b1", recomposed: true }],
      ["b4", [3, 4], { kind: "segment", root: "b1" }],
    ]
  );
});

test("an infra retry and a base check keep their own events: no batch-started for them", async () => {
  const retried = createHarness({ mode: "live", infraRetries: 1 });
  const f = await startBatch(retried, [1]);
  retried.runCi(f.candidateSha, { infra: true });
  await retried.tick();
  let state = await retried.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "infra-retry"]);
  assert.deepEqual(fields(state.history[1]), {
    failedChecks: [{ name: "Gate / CI", conclusion: "startup_failure" }],
    rerun: "none",
  });
  assert.deepEqual(fields(state.history[2]), {}, "the retry is its own event, with no kind");

  const checked = createHarness({ mode: "live" });
  const { state: parked } = await redBatchTicked(checked, { green: false });
  state = parked;
  assert.deepEqual(types(state), ["batch-started", "checks-red", "base-check-started"]);
  assert.deepEqual(fields(state.history[2]), {});
});

// ───────────────────────────── validateState ─────────────────────────────

const withEvent = (event) => ({
  ...initialState("release/v3.8.54", NOW),
  history: [{ at: NOW, batchId: "b1", ...event }],
});

test("the values the queue writes in rerun and kind", () => {
  assert.deepEqual(
    [...EVENT_RERUN_STATES],
    ["skipped-deterministic", "requested", "refused", "none"]
  );
  assert.deepEqual([...BATCH_EVENT_KINDS], ["root", "segment"]);
});

test("validateState accepts events without the structured fields and with them", () => {
  const valid = [
    { type: "checks-red", detail: "Gate / CI" },
    { type: "checks-red", failedChecks: [], rerun: "none" },
    { type: "checks-red", failedChecks: GATE_RED, rerun: "requested" },
    { type: "checks-red", failedChecks: GATE_RED, rerun: "refused" },
    { type: "checks-red", failedChecks: GATE_RED, rerun: "skipped-deterministic" },
    { type: "checks-red", failedChecks: GATE_RED, rerun: "none", afterRerun: true },
    { type: "checks-green" },
    { type: "checks-green", afterRerun: true, rerunChecks: ["Gate / CI", "Unit Tests"] },
    { type: "checks-green", afterRerun: false, rerunChecks: [] },
    { type: "batch-started", detail: "2 PR(s) on 0123456789ab" },
    { type: "batch-started", kind: "root", window: 6 },
    { type: "batch-started", kind: "root", lane: "hotfix" },
    { type: "batch-started", kind: "root", lane: "base-repair", recomposed: true },
    { type: "batch-started", kind: "segment", root: "b1" },
    { type: "batch-started", kind: "segment", root: "b1-r1", recomposed: true },
    { type: "land-rejected", held: true },
    { type: "land-rejected", held: false },
  ];
  for (const event of valid) {
    assert.deepEqual(validateState(withEvent(event)), [], JSON.stringify(event));
  }
});

// A rollback must load what a newer version wrote: up to 200 of its events stay in the history.
// So the validator checks the shape of a field, never a closed list of values, and the same shape
// on every event type.
test("validateState accepts a value it does not know, on any event type", () => {
  const fromTheFuture = [
    { type: "checks-red", rerun: "valor-do-futuro" },
    { type: "batch-started", kind: "outro" },
    { type: "batch-started", kind: "segment", root: "anything-that-names-a-batch" },
    { type: "batch-started", lane: "express" },
    { type: "landed", rerun: "x", kind: "y", lane: "z", root: "w", window: 99, held: true },
    { type: "error", afterRerun: true, rerunChecks: ["a"], recomposed: false },
    { type: "checks-green", failedChecks: [{ name: "n", conclusion: "c", extra: 1 }] },
    { type: "landed", someFieldOfTheFuture: { any: ["shape"] } },
  ];
  for (const event of fromTheFuture) {
    assert.deepEqual(validateState(withEvent(event)), [], JSON.stringify(event));
  }
});

const WRONG_SHAPES = [
  { failedChecks: "Gate / CI" },
  { failedChecks: ["Gate / CI"] },
  { failedChecks: [{ name: "Gate / CI" }] },
  { failedChecks: [{ name: 1, conclusion: "failure" }] },
  { failedChecks: [{ name: "Gate / CI", conclusion: null }] },
  { rerun: "" },
  { rerun: true },
  { rerun: null },
  { afterRerun: "true" },
  { afterRerun: 1 },
  { rerunChecks: "Gate / CI" },
  { rerunChecks: [1] },
  { kind: "" },
  { kind: 1 },
  { root: "" },
  { root: 1 },
  { window: 0 },
  { window: 1.5 },
  { window: "6" },
  { lane: "" },
  { lane: null },
  { recomposed: "yes" },
  { recomposed: 1 },
  { held: "yes" },
  { held: 0 },
];

test("validateState refuses a structured field of the wrong shape", () => {
  for (const extra of WRONG_SHAPES) {
    assert.deepEqual(
      validateState(withEvent({ type: "batch-started", ...extra })),
      ["history[]"],
      JSON.stringify(extra)
    );
  }
});

// ───────────────────────────── the emitter never writes what the validator refuses ─────────────

test("validEventFields drops every structured field the validator would refuse, and nothing else", () => {
  for (const extra of WRONG_SHAPES) {
    const event = {
      at: NOW,
      type: "batch-started",
      batchId: "b1",
      prs: [1],
      detail: "d",
      ...extra,
    };
    const kept = validEventFields(event);
    const [field] = Object.keys(extra);
    assert.equal(field in kept, false, JSON.stringify(extra));
    assert.deepEqual(kept, {
      at: NOW,
      type: "batch-started",
      batchId: "b1",
      prs: [1],
      detail: "d",
    });
    assert.deepEqual(validateState(withEvent(kept)), [], JSON.stringify(extra));
  }
  const good = {
    at: NOW,
    type: "batch-started",
    kind: "segment",
    root: "b1",
    recomposed: true,
    window: 3,
    lane: "hotfix",
    held: false,
    rerun: "none",
    afterRerun: true,
    rerunChecks: ["a"],
    failedChecks: GATE_RED,
    unknown: { stays: true },
  };
  assert.deepEqual(validEventFields(good), good);
  // An absent field (undefined) is dropped like an invalid one: no key is left behind.
  assert.deepEqual(validEventFields({ at: NOW, type: "landed", root: undefined }), {
    at: NOW,
    type: "landed",
  });
});

test("a stored bisection with an empty rootBatchId (a state edited by hand) still saves: batch-started leaves root out", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red: [1, 2] in flight, a segment of b1
  const { state, version } = await h.store.load(BASE);
  // validateState does not read bisect.rootBatchId: this document loads.
  state.inFlight.bisect.rootBatchId = "";
  assert.equal((await h.store.save(BASE, state, version, "hand edit")).ok, true);
  h.runCi(state.inFlight.candidateSha);
  const result = await h.tick(); // [1, 2] lands: [3, 4] composed from the edited bisection
  const after = await h.state();
  const started = ofType(after, "batch-started").at(-1);
  assert.deepEqual(started.prs, [3, 4]);
  assert.deepEqual(fields(started), { kind: "segment" }, "no root rather than an invalid one");
  assert.match(started.detail, /^bisect of : 2 PR\(s\)/, "the text is as it was");
  assert.ok(
    result.decisions.some((line) => line.includes("batch-started: root left out")),
    result.decisions.join("\n")
  );
  assert.deepEqual(validateState(after), []);
});
