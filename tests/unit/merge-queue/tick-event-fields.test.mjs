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
  baseCheckRef,
  candidateRef,
  initialState,
  validEventFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { RERUN_START_MINUTES } from "../../../scripts/merge-queue/tick.mjs";
import { BASE, FAILURE_KEY, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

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

// ───────────────────────────── a verdict after a re-run, or not ─────────────────────────────

/** Minutes from the clock of h to the checks timeout of candidate f. */
const minutesToChecksTimeout = (h, f) =>
  (Date.parse(f.startedAt) + h.config.checksTimeoutMinutes * 60_000 - Date.parse(h.clock.now())) /
  60_000;

test("the re-run never started: the OLD failure is classified, so no afterRerun; rerun says gave-up", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.gh.rerunHidden = true; // GitHub accepts the call and never shows a second attempt
  await redBatchTicked(h);
  h.clock.advance(RERUN_START_MINUTES);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state).slice(0, 4), [
    "batch-started",
    "checks-red",
    "flaky-rerun",
    "checks-red",
  ]);
  const reds = ofType(state, "checks-red");
  assert.deepEqual(fields(reds[0]), { failedChecks: GATE_RED, rerun: "requested" });
  assert.deepEqual(fields(reds[1]), { failedChecks: GATE_RED, rerun: "gave-up" });
});

test("the re-run did not conclude by the checks timeout: gave-up, no afterRerun", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  const { f } = await redBatchTicked(h);
  h.startRerun(f.candidateSha);
  h.clock.advance(minutesToChecksTimeout(h, f));
  await h.tick();
  const reds = ofType(await h.state(), "checks-red");
  assert.equal(reds.length, 2);
  assert.deepEqual(fields(reds[1]), { failedChecks: GATE_RED, rerun: "gave-up" });
});

test("a re-run found in flight past the checks timeout (no record): gave-up, no afterRerun", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.gh.rerunFailedJobs(pushRunOf(h, f).id); // a tick asked and died before its save
  h.startRerun(f.candidateSha);
  h.clock.advance(minutesToChecksTimeout(h, f));
  await h.tick();
  const state = await h.state();
  const reds = ofType(state, "checks-red");
  assert.equal(reds.length, 1);
  assert.deepEqual(fields(reds[0]), { failedChecks: GATE_RED, rerun: "gave-up" });
  assert.equal(types(state).includes("flaky-rerun"), false);
});

test("a re-run found already concluded, red again (no record): checks-red is after the re-run", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // A tick asked for the re-run and died before its save; the re-run concluded before the next.
  await h.gh.rerunFailedJobs(pushRunOf(h, f).id);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  const state = await h.state();
  assert.equal(h.writesOf("rerunFailedJobs").length, 1, "the queue does not ask again");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.deepEqual(fields(ofType(state, "checks-red")[0]), {
    failedChecks: GATE_RED,
    rerun: "none",
    afterRerun: true,
    rerunChecks: ["Gate / CI"],
  });
});

test("a re-run found already concluded, green (no record): checks-green is after the re-run", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.gh.rerunFailedJobs(pushRunOf(h, f).id);
  h.rerunCi(f.candidateSha, { pass: true });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state).slice(0, 2), ["batch-started", "checks-green"]);
  const [green] = ofType(state, "checks-green");
  // No record says which jobs were re-run: the fact alone.
  assert.deepEqual(fields(green), { afterRerun: true });
  assert.equal("detail" in green, false);
  assert.ok(types(state).includes("landed"));
});

test("a person re-ran the failed jobs by hand before the tick: the verdict is after a re-run", async () => {
  for (const pass of [true, false]) {
    const h = createHarness({ mode: "live", flakyReruns: 0 }); // the queue itself never re-runs
    await greenBase(h);
    h.world.culprits.add(2);
    const f = await startBatch(h, [1, 2]);
    h.runCi(f.candidateSha);
    h.manualRerun(f.candidateSha);
    h.rerunCi(f.candidateSha, { pass });
    await h.tick();
    const state = await h.state();
    const verdict = ofType(state, pass ? "checks-green" : "checks-red")[0];
    assert.deepEqual(
      fields(verdict),
      pass ? { afterRerun: true } : { failedChecks: GATE_RED, rerun: "none", afterRerun: true }
    );
  }
});

test("one run re-run and another refused: partly-refused; the red that follows is after the re-run", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha); // workflow CI: Gate / CI fails
  // A second push run of the ref (workflow Lint), concluded, its job failed.
  const suite = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "completed",
    conclusion: "failure",
  });
  const lint = h.gh.workflowRuns.at(-1);
  const id = h.world.runSeq++;
  h.gh.annotations.set(id, [
    { path: "src/lint.ts", title: "lint fails", message: "boom", level: "failure" },
  ]);
  h.gh.checkRuns.get(f.candidateSha).push({
    id,
    name: "Lint",
    status: "completed",
    conclusion: "failure",
    startedAt: h.clock.now(),
    completedAt: h.clock.now(),
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: suite,
  });
  h.gh.writeError = (method, args) =>
    method === "rerunFailedJobs" && args[0] === lint.id
      ? Object.assign(new Error("refused → 403"), { status: 403 })
      : null;
  await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  assert.deepEqual(fields(state.history[1]), {
    failedChecks: [
      { name: "Gate / CI", conclusion: "failure" },
      { name: "Lint", conclusion: "failure" },
    ],
    rerun: "partly-refused",
  });
  assert.equal(state.history[1].detail, "Gate / CI, Lint; re-run refused (403)");

  h.rerunCi(f.candidateSha, { pass: true }); // the accepted re-run passes; Lint stays red
  await h.tick();
  state = await h.state();
  const second = ofType(state, "checks-red")[1];
  assert.equal(second.detail, "Lint");
  assert.deepEqual(fields(second), {
    failedChecks: [{ name: "Lint", conclusion: "failure" }],
    rerun: "none",
    afterRerun: true,
    rerunChecks: ["Gate / CI"],
  });
});

test("a re-run refused because the workflow runs could not be listed says refused", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // The verdict reads the runs first; the listing fails only when the re-run asks for it.
  const list = h.gh.listWorkflowRuns.bind(h.gh);
  let calls = 0;
  h.gh.listWorkflowRuns = async (...args) => {
    calls += 1;
    if (calls > 1) throw new Error("GET /actions/runs → 502");
    return list(...args);
  };
  await h.tick();
  const [red] = ofType(await h.state(), "checks-red");
  assert.equal(red.detail, "Gate / CI; re-run refused (workflow runs unreadable)");
  assert.deepEqual(fields(red), { failedChecks: GATE_RED, rerun: "refused" });
});

// ───────────────────────────── other red verdicts ─────────────────────────────

test("a base-red verdict: the failed checks, no re-run (it blames nobody)", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.world.brokenBases.add(BASE0);
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.baseChecks = [
    {
      baseSha: BASE0,
      ref: baseCheckRef(BASE, BASE0),
      status: "red",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [{ check: "Gate / CI", key: FAILURE_KEY, infra: false }],
    },
  ];
  assert.equal((await h.store.save(BASE, seeded, version, "seed: base red")).ok, true);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state).slice(0, 3), ["batch-started", "checks-red", "base-red-paused"]);
  assert.deepEqual(fields(state.history[1]), { failedChecks: GATE_RED, rerun: "none" });
  assert.deepEqual(h.writesOf("rerunFailedJobs"), []);
});

test("a hang bisection: the segments name the retried root batch, and a timed-out segment is never re-run", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1, flakyReruns: 1 });
  await greenBase(h);
  h.world.hangs.add(3);
  await startBatch(h, [1, 2, 3, 4]);
  const ciTick = async () => {
    const { inFlight } = await h.state();
    h.runCi(inFlight.candidateSha, { kind: inFlight.kind });
    await h.tick();
    return h.state();
  };
  await ciTick(); // the batch times out: retried once as infrastructure (b1-r1)
  await ciTick(); // times out again: a suspected hang, bisected
  await ciTick(); // [1, 2] green: lands; [3, 4] next
  const state = await ciTick(); // [3, 4] times out once: split at once
  assert.deepEqual(h.writesOf("rerunFailedJobs"), [], "a timeout is never re-run");
  const started = ofType(state, "batch-started");
  assert.deepEqual(
    started.map((e) => [e.batchId, e.prs, e.kind, e.root]),
    [
      ["b1", [1, 2, 3, 4], "root", undefined],
      ["b2", [1, 2], "segment", "b1-r1"],
      ["b3", [3, 4], "segment", "b1-r1"],
      ["b4", [3], "segment", "b1-r1"],
    ]
  );
  const segmentRed = ofType(state, "checks-red").at(-1);
  assert.equal(segmentRed.batchId, "b3");
  assert.equal(segmentRed.rerun, "none");
  assert.equal(segmentRed.afterRerun, undefined);
  assert.ok(
    segmentRed.failedChecks.some((c) => c.name === "Unit Tests" && c.conclusion === "timed_out"),
    JSON.stringify(segmentRed.failedChecks)
  );
});

test("an infra retry: the first red and the retry's own red both name their checks, neither is re-run", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1, flakyReruns: 1 });
  await greenBase(h);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha, { infra: true });
  await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "infra-retry"]);
  assert.equal(state.inFlight.batchId, "b1-r1");
  h.world.culprits.add(1); // the retry fails on the PR's own test
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  const reds = ofType(state, "checks-red");
  assert.deepEqual(
    reds.map((e) => [e.batchId, fields(e)]),
    [
      [
        "b1",
        { failedChecks: [{ name: "Gate / CI", conclusion: "startup_failure" }], rerun: "none" },
      ],
      ["b1-r1", { failedChecks: GATE_RED, rerun: "none" }],
    ]
  );
  assert.deepEqual(h.writesOf("rerunFailedJobs"), [], "an infra retry is never re-run");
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

// ───────────────────────────── land-rejected: held or dropped ─────────────────────────────

/** An open release-freeze issue on BASE (close it with .state = "closed"). */
const freezeIssue = () => ({
  number: 900,
  title: "Release freeze: " + BASE,
  body: "",
  labels: ["release-freeze"],
  state: "open",
});

test("a green segment held by a release freeze: land-rejected says held, the segment stays in flight and lands after", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red: [1, 2] in flight, a segment of b1
  const segment = (await h.state()).inFlight;
  h.runCi(segment.candidateSha);
  const freeze = freezeIssue();
  h.gh.issues.push(freeze);
  await h.tick();
  await h.tick();
  let state = await h.state();
  const rejected = ofType(state, "land-rejected");
  assert.equal(rejected.length, 1, "held once");
  assert.match(rejected[0].detail, /^base-frozen: /);
  assert.equal(rejected[0].batchId, segment.batchId);
  assert.deepEqual(fields(rejected[0]), { held: true });
  assert.equal(state.inFlight.batchId, segment.batchId, "the same candidate is still in flight");
  assert.equal(ofType(state, "batch-started").length, 2, "nothing was composed again");

  freeze.state = "closed";
  await h.tick();
  state = await h.state();
  assert.ok(state.history.some((e) => e.type === "landed" && e.batchId === segment.batchId));
});

test("a land-rejected that drops the candidate says held false: the base moved, the batch changed", async () => {
  const moved = createHarness({ mode: "live" });
  let f = await startBatch(moved, [1, 2]);
  moved.runCi(f.candidateSha);
  moved.world.baseMovesOnLand = fakeSha("manual-merge");
  await moved.tick();
  let [rejected] = ofType(await moved.state(), "land-rejected");
  assert.match(rejected.detail, /^base moved/);
  assert.deepEqual(fields(rejected), { held: false });

  const changed = createHarness({ mode: "live" });
  f = await startBatch(changed, [1, 2, 3]);
  changed.runCi(f.candidateSha);
  changed.gh.pulls.get(2).headSha = fakeSha("new-push");
  await changed.tick();
  [rejected] = ofType(await changed.state(), "land-rejected");
  assert.match(rejected.detail, /^batch changed before landing/);
  assert.deepEqual(fields(rejected), { held: false });
});

// ───────────────────────────── a candidate discarded for a composition mismatch ─────────────

/** Overwrite fields of the stored in-flight record (a state edited by hand, or corrupted). */
async function tamperInFlight(h, patch) {
  const { state, version } = await h.store.load(BASE);
  state.inFlight = { ...state.inFlight, ...patch };
  assert.equal((await h.store.save(BASE, state, version, "tampered")).ok, true);
}

test("a root batch discarded for a composition mismatch: the same PRs composed again are recomposed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  // The stored record names a PR the candidate does not merge (#2 is open, labeled, approved).
  await tamperInFlight(h, { prs: [...f.prs, { ...f.prs[0], n: 2, head: h.addPr(2) }] });
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("composition-mismatch"));
  const started = ofType(state, "batch-started");
  assert.deepEqual(
    started.map((e) => [e.batchId, e.prs, fields(e)]),
    [
      ["b1", [1], { kind: "root", window: h.config.batch.startSize }],
      ["b2", [1, 2], { kind: "root", window: h.config.batch.startSize, recomposed: true }],
    ]
  );
});

test("a segment discarded for a composition mismatch: composed again as a segment of the same root, recomposed", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red: [1, 2] in flight, a segment of b1
  const segment = (await h.state()).inFlight;
  assert.equal(segment.bisect.rootBatchId, "b1");
  const three = h.gh.pulls.get(3);
  await tamperInFlight(h, {
    prs: [...segment.prs, { ...segment.prs[0], n: 3, head: three.headSha }],
  });
  h.runCi(segment.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("composition-mismatch"));
  assert.equal(state.inFlight.bisect, null, "the stored bisection is not reused");
  const started = ofType(state, "batch-started").at(-1);
  assert.deepEqual(started.prs, [1, 2, 3]);
  assert.deepEqual(fields(started), { kind: "segment", root: "b1", recomposed: true });
});

// ───────────────────────────── validateState ─────────────────────────────

const withEvent = (event) => ({
  ...initialState("release/v3.8.54", NOW),
  history: [{ at: NOW, batchId: "b1", ...event }],
});

test("the values the queue writes in rerun and kind", () => {
  assert.deepEqual(
    [...EVENT_RERUN_STATES],
    ["skipped-deterministic", "requested", "partly-refused", "refused", "gave-up", "none"]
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
  { head: "0123456789ab" },
  { head: 7 },
  { outcome: "" },
  { outcome: false },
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
