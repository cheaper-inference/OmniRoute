// A failed advisory check (config.advisoryChecks: the jobs the gate's admission policy ignores)
// never decides a candidate's verdict, and it must not vanish either: the checks-green and
// checks-red events record it, as the structured field `advisoryFailures` and at the end of
// `detail`. Read by the real verdict (scripts/merge-queue/checks.mjs) on the shipped list.
import assert from "node:assert/strict";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import {
  candidateRef,
  initialState,
  validEventFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const NOW = "2026-11-13T12:00:00.000Z";
const DOCS_LINT = "Docs Lint (prose — advisory)";
const I18N = "i18n Validation (all languages)";
const SONAR = "SonarQube";
/** Advisory for the gate, still deciding in the queue (the exception of advisory-contract.test.mjs). */
const PROTOCOLS = "Protocol Clients E2E (live server, advisory)";
const REQUIRED = ["Gate / CI", "Gate / Quality", "Merge integrity (changelog + generated skills)"];
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const types = (state) => state.history.map((e) => e.type);
const ok = (name) => ({ name, conclusion: "success" });
const failed = (name, conclusion = "failure") => ({ name, conclusion });

/** A harness whose verdict is the real one, on the shipped advisoryChecks. */
function harness(options = {}) {
  const h = createHarness({ mode: "live", flakyReruns: 0, ...options });
  h.deps.modules = { ...h.modules, checks: realChecks };
  for (const name of [DOCS_LINT, I18N, SONAR]) {
    assert.ok(h.config.advisoryChecks.includes(name), `${name} is an advisory check`);
  }
  return h;
}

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

/**
 * The CI of candidate f: one concluded push run of its ref whose jobs are jobs ({name,
 * conclusion}). The run concludes `failure` only when a job that is not advisory failed: a job
 * that fails under continue-on-error leaves its workflow run green.
 */
function reportJobs(h, f, jobs) {
  h.clock.advance(1);
  const at = h.clock.now();
  const decides = jobs.some(
    (job) => job.conclusion !== "success" && !h.config.advisoryChecks.includes(job.name)
  );
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "completed",
    conclusion: decides ? "failure" : "success",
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

// ───────────────────────────── checks-green ─────────────────────────────

test("a failed advisory job with every required check green: the batch lands, and checks-green records the failure", async () => {
  const h = harness();
  const f = await startBatch(h, [1, 2]);
  reportJobs(h, f, [
    ...REQUIRED.map(ok),
    ok("Lint"),
    failed(DOCS_LINT),
    failed(SONAR, "cancelled"),
  ]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
  const [green] = ofType(state, "checks-green");
  assert.deepEqual(green.advisoryFailures, [
    { name: DOCS_LINT, conclusion: "failure" },
    { name: SONAR, conclusion: "cancelled" },
  ]);
  assert.equal(green.detail, `advisory failure ignored: ${DOCS_LINT}, ${SONAR}`);
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(h.writesOf("rerunFailedJobs"), [], "an advisory failure is never re-run");
  assert.equal(state.counters.redBatches, 0);
});

test("checks-green without a failed advisory job carries no advisoryFailures and no detail", async () => {
  const h = harness();
  const f = await startBatch(h, [1]);
  reportJobs(h, f, [...REQUIRED.map(ok), ok(DOCS_LINT), ok(I18N), ok(PROTOCOLS)]);
  await h.tick();
  const [green] = ofType(await h.state(), "checks-green");
  assert.equal("advisoryFailures" in green, false);
  assert.equal(green.detail, undefined);
});

test("a failed i18n Validation alone no longer skips anything as deterministic: nothing is red", async () => {
  const h = harness({ flakyReruns: 1 });
  const f = await startBatch(h, [1]);
  reportJobs(h, f, [...REQUIRED.map(ok), failed(I18N)]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(ofType(state, "checks-red"), []);
  assert.deepEqual(ofType(state, "pr-dequeued"), []);
  assert.ok(types(state).includes("landed"));
  assert.deepEqual(ofType(state, "checks-green")[0].advisoryFailures, [
    { name: I18N, conclusion: "failure" },
  ]);
});

// ───────────────────────────── checks-red ─────────────────────────────

test("a red candidate with a failed advisory job too: checks-red blames the others and records the advisory one apart", async () => {
  const h = harness({ flakyReruns: 1 });
  await greenBase(h);
  const f = await startBatch(h, [1, 2]);
  reportJobs(h, f, [
    failed("Gate / CI"),
    ok("Gate / Quality"),
    ok(REQUIRED[2]),
    failed("Unit Tests (3/8)"),
    failed(I18N),
  ]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  const [red] = ofType(state, "checks-red");
  assert.deepEqual(red.failedChecks, [
    { name: "Gate / CI", conclusion: "failure" },
    { name: "Unit Tests", conclusion: "failure" },
  ]);
  assert.deepEqual(red.advisoryFailures, [{ name: I18N, conclusion: "failure" }]);
  assert.equal(red.rerun, "requested");
  assert.equal(red.detail, `Gate / CI, Unit Tests (3/8); advisory failure ignored: ${I18N}`);
  const [rerun] = ofType(state, "flaky-rerun");
  assert.equal(rerun.detail.includes(I18N), false, "the re-run names only the jobs that decide");
  assert.deepEqual(validateState(state), []);
});

test("a failed Protocol Clients E2E with every required check green is red: the queue still decides on it", async () => {
  const h = harness();
  await greenBase(h);
  const f = await startBatch(h, [1, 2]);
  reportJobs(h, f, [...REQUIRED.map(ok), failed(PROTOCOLS), failed(DOCS_LINT)]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(ofType(state, "checks-green"), []);
  assert.equal(types(state).includes("landed"), false);
  const [red] = ofType(state, "checks-red");
  assert.deepEqual(red.failedChecks, [{ name: PROTOCOLS, conclusion: "failure" }]);
  assert.deepEqual(red.advisoryFailures, [{ name: DOCS_LINT, conclusion: "failure" }]);
  assert.equal(red.detail, `${PROTOCOLS}; advisory failure ignored: ${DOCS_LINT}`);
});

test("checks-red without a failed advisory job is as it was", async () => {
  const h = harness();
  await greenBase(h);
  const f = await startBatch(h, [1, 2]);
  reportJobs(h, f, [failed("Gate / CI"), ok("Gate / Quality"), ok(REQUIRED[2]), ok(DOCS_LINT)]);
  await h.tick();
  const [red] = ofType(await h.state(), "checks-red");
  assert.equal("advisoryFailures" in red, false);
  assert.equal(red.detail, "Gate / CI");
});

test("a red base check records its failed advisory job too", async () => {
  const h = harness();
  const f = await startBatch(h, [1]);
  reportJobs(h, f, [failed("Gate / CI"), ok("Gate / Quality"), ok(REQUIRED[2])]);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-red", "base-check-started"]);
  reportJobs(h, state.inFlight, [
    failed("Gate / CI"),
    ok("Gate / Quality"),
    ok(REQUIRED[2]),
    failed(DOCS_LINT, "timed_out"),
  ]);
  await h.tick();
  state = await h.state();
  const baseRed = ofType(state, "checks-red").at(-1);
  assert.equal(baseRed.detail, `base-check red: Gate / CI; advisory failure ignored: ${DOCS_LINT}`);
  assert.deepEqual(baseRed.advisoryFailures, [{ name: DOCS_LINT, conclusion: "timed_out" }]);
});

// ───────────────────────────── the field's shape ─────────────────────────────

const withEvent = (event) => ({
  ...initialState("release/v3.8.55", NOW),
  history: [{ at: NOW, batchId: "b1", ...event }],
});

test("validateState accepts advisoryFailures of the documented shape, on any event type, and an event without it", () => {
  const valid = [
    { type: "checks-green" },
    { type: "checks-green", advisoryFailures: [] },
    { type: "checks-green", advisoryFailures: [{ name: DOCS_LINT, conclusion: "failure" }] },
    { type: "checks-red", advisoryFailures: [{ name: I18N, conclusion: "a-future-conclusion" }] },
    { type: "landed", advisoryFailures: [{ name: "n", conclusion: "c", extra: 1 }] },
  ];
  for (const event of valid) {
    assert.deepEqual(validateState(withEvent(event)), [], JSON.stringify(event));
  }
});

const WRONG_SHAPES = [
  DOCS_LINT,
  [DOCS_LINT],
  [{ name: DOCS_LINT }],
  [{ name: 1, conclusion: "failure" }],
  [{ name: DOCS_LINT, conclusion: null }],
  { name: DOCS_LINT, conclusion: "failure" },
];

test("validateState refuses advisoryFailures of the wrong shape, and the tick's filter leaves it out", () => {
  for (const advisoryFailures of WRONG_SHAPES) {
    const event = { type: "checks-green", advisoryFailures };
    assert.notDeepEqual(validateState(withEvent(event)), [], JSON.stringify(advisoryFailures));
    assert.deepEqual(validEventFields({ ...event, detail: "x" }), {
      type: "checks-green",
      detail: "x",
    });
  }
  const kept = { type: "checks-green", advisoryFailures: [{ name: I18N, conclusion: "failure" }] };
  assert.deepEqual(validEventFields(kept), kept);
});
