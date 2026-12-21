// A red candidate whose failure is deterministic is classified at once (config.deterministicChecks):
// re-running a lint, typecheck, ratchet, docs or i18n job cannot change its verdict, so the
// queue neither waits for the candidate's other jobs nor re-runs the failed ones.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { deterministicFailures, isSetupStep } from "../../../scripts/merge-queue/classify.mjs";
import {
  DEFAULT_CONFIG_PATH,
  loadConfig,
  validateConfig,
} from "../../../scripts/merge-queue/config.mjs";
import { baseRedTitle, candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { normalizeWorkflowJob } from "../../../scripts/merge-queue/github.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const shippedRaw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const raw = shippedRaw;
const types = (state) => state.history.map((e) => e.type);
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);
const decided = (result, text) => result.decisions.some((line) => line.includes(text));
const SKIPPED = "re-run skipped: deterministic failure in";

/**
 * A live harness that re-runs a red candidate's failed jobs once (the shipped flakyReruns), with
 * the real checks verdict (a candidate is red at its first failed job) and `deterministicChecks`
 * as config.deterministicChecks (`null`: the key is left out).
 */
function harness({ deterministicChecks = ["Lint"], flakyReruns = 1, mode = "live" } = {}) {
  const h = createHarness({ mode, flakyReruns });
  h.deps.modules = { ...h.modules, checks: realChecks };
  if (deterministicChecks === null) delete h.config.deterministicChecks;
  else h.config.deterministicChecks = deterministicChecks;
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

async function startBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
}

/**
 * The CI of candidate `f` so far: one push workflow run of its ref, still in progress, whose
 * jobs are `jobs` ({name, conclusion}; no conclusion = the job is still running). The aggregate
 * gates have not reported: they wait for every job. `failedSteps` of a job: the names of its
 * failed steps as the job listing gives them (default: the fake's, one step of the job's own).
 * `concluded`: the run has finished instead (conclusion `failure`).
 */
function reportJobs(h, f, jobs, { concluded = false } = {}) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: concluded ? "completed" : "in_progress",
    conclusion: concluded ? "failure" : null,
  });
  const runs = jobs.map(({ name, conclusion = null, annotations = [], failedSteps = null }) => {
    const id = h.world.runSeq++;
    if (annotations.length) h.gh.annotations.set(id, annotations);
    if (failedSteps) h.gh.failedSteps.set(id, failedSteps);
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
  return runs;
}

/** A batch of `prs` on a green base whose CI reported `jobs` and still runs, ticked once. */
async function redWhileRunning(h, jobs, { prs = [1, 2], green = true } = {}) {
  if (green) await greenBase(h);
  const f = await startBatch(h, prs);
  reportJobs(h, f, jobs);
  const result = await h.tick();
  return { f, result, state: await h.state() };
}

const LINT_RED = { name: "Lint", conclusion: "failure" };
const UNIT_RED = { name: "Unit Tests (3/8)", conclusion: "failure" };
const UNIT_RUNNING = { name: "Unit Tests (3/8)" };

/** The queue kept today's path: it waits for the candidate's runs before re-running. */
function assertWaitsForTheRerun(h, { f, result, state }) {
  assert.deepEqual(rerunCalls(h), [], "no call while the run is in progress");
  assert.deepEqual(types(state), ["batch-started"], "nothing classified yet");
  assert.deepEqual(state.inFlight, f, "the same candidate stays in flight");
  assert.equal(state.counters.redBatches, 0);
  assert.equal(state.counters.bisections, 0);
  assert.ok(
    decided(
      result,
      `b1: waiting for 1 run(s) of ${f.candidateRef} to conclude before re-running the failed jobs`
    ),
    result.decisions.join("\n")
  );
  assert.ok(!decided(result, SKIPPED), result.decisions.join("\n"));
}

test("a deterministic failure with other jobs still running: no wait, no re-run, bisection in the same tick", async () => {
  const h = harness();
  const { f, result, state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING]);
  assert.deepEqual(rerunCalls(h), [], "the failed jobs are not re-run");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.counters.bisections, 1);
  assert.equal(Object.hasOwn(state.inFlight, "rerun"), false, "no re-run record");
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha, "the first segment is in flight");
  assert.equal(state.inFlight.bisect.rootBatchId, "b1");
  const red = state.history.find((e) => e.type === "checks-red");
  assert.equal(red.detail, `Lint; ${SKIPPED} Lint`);
  assert.equal(red.batchId, "b1");
  assert.ok(decided(result, `b1: ${SKIPPED} Lint`), result.decisions.join("\n"));
  assert.ok(!decided(result, "waiting for"), result.decisions.join("\n"));
  assert.deepEqual(h.writesOf("removeLabel"), [], "nobody dequeued yet");
});

test("a deterministic failure in a batch of one: its PR is dequeued in the same tick", async () => {
  const h = harness();
  const { state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING], { prs: [1] });
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state).slice(0, 3), ["batch-started", "checks-red", "culprit-found"]);
  assert.equal(state.inFlight, null);
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.counters.bisections, 0);
  assert.ok(!h.gh.pulls.get(1).labels.includes(h.config.label), "the queue label is removed");
});

test("a deterministic failure on a base without a verdict: the base check starts in the same tick", async () => {
  const h = harness();
  const { state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING], { green: false });
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "base-check-started"]);
  assert.equal(state.inFlight.kind, "base-check");
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
});

test("the same failure in a check that is not listed keeps the wait and the re-run", async () => {
  const h = harness({ deterministicChecks: ["Docs Sync (Strict)"] });
  const ticked = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING]);
  assertWaitsForTheRerun(h, ticked);
  // The run concludes: the failed jobs are re-run once, as before.
  const run = h.gh.workflowRuns.find((r) => r.headBranch === ticked.f.candidateRef);
  Object.assign(run, { status: "completed", conclusion: "failure" });
  h.gh.checkRuns.get(ticked.f.candidateSha)[1].status = "completed";
  h.gh.checkRuns.get(ticked.f.candidateSha)[1].conclusion = "success";
  h.clock.advance(1);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), [run.id]);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  assert.equal(state.history[1].detail, "Lint");
  assert.equal(state.inFlight.rerun.ref, ticked.f.candidateRef);
});

for (const conclusion of ["cancelled", "timed_out"]) {
  test(`a listed check that concluded ${conclusion} is not deterministic: the wait and the re-run are kept`, async () => {
    const h = harness();
    // Next to a real failure of a job that is not listed: the verdict blames a PR (pr-red).
    const ticked = await redWhileRunning(h, [{ name: "Lint", conclusion }, UNIT_RED]);
    assertWaitsForTheRerun(h, ticked);
  });
}

test("two failures, one deterministic and one of a test job: no re-run", async () => {
  const h = harness();
  const { result, state } = await redWhileRunning(h, [UNIT_RED, LINT_RED, { name: "Build" }]);
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(
    state.history[1].detail,
    `Unit Tests (3/8), Lint; ${SKIPPED} Lint`,
    "the detail names every failure, and the deterministic one as the reason"
  );
  assert.ok(decided(result, `b1: ${SKIPPED} Lint`), result.decisions.join("\n"));
  assert.equal(Object.hasOwn(state.inFlight, "rerun"), false);
});

for (const [title, failedSteps] of [
  ["the dependency install", ["Run ./.github/actions/npm-ci-retry"]],
  ["the checkout", ["Run actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1"]],
  ["its own command and an artifact upload", ["ESLint (JSON report)", "Upload ESLint results"]],
  ["a step that pulls a container image", ["hadolint (Dockerfile)"]],
  ["no step GitHub names", []],
]) {
  test(`a listed check that failed in ${title} is not deterministic: the wait and the re-run are kept`, async () => {
    const h = harness();
    const ticked = await redWhileRunning(h, [{ ...LINT_RED, failedSteps }, UNIT_RUNNING]);
    assertWaitsForTheRerun(h, ticked);
  });
}

/** What GitHub annotates on a job whose step hit the step's own `timeout-minutes`. */
const stepTimeout = (step, minutes = 5) => ({
  path: ".github",
  title: null,
  message: `The action '${step}' has timed out after ${minutes} minutes.`,
  level: "failure",
});

test("a listed check whose step timed out keeps the wait and the re-run", async () => {
  const h = harness();
  // The job concludes `failure` and the step is the job's own: only the annotation tells.
  const step = "Run npm run check:build-typecheck";
  const timedOut = { ...LINT_RED, failedSteps: [step], annotations: [stepTimeout(step)] };
  const ticked = await redWhileRunning(h, [timedOut, UNIT_RUNNING]);
  assertWaitsForTheRerun(h, ticked);
  // The same step failing on its own verdict (exit code 1) is deterministic.
  const own = harness();
  const exit = { path: ".github", title: null, message: "Process completed with exit code 1." };
  const failedOwn = {
    ...LINT_RED,
    failedSteps: [step],
    annotations: [{ ...exit, level: "failure" }],
  };
  const { state } = await redWhileRunning(own, [failedOwn, UNIT_RUNNING]);
  assert.deepEqual(rerunCalls(own), []);
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
});

test("a listed check that failed in a step of its own is deterministic, whatever the step is called", async () => {
  const h = harness();
  const failedSteps = ["Run npm run typecheck:core"];
  const { state } = await redWhileRunning(h, [{ ...LINT_RED, failedSteps }, UNIT_RUNNING]);
  assert.deepEqual(rerunCalls(h), []);
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
});

// ───────────── the other kinds of candidate, and the cases where no re-run was due ─────────────

/** Writes the queue made on pull request #n (labels, comments). */
const prWrites = (h, n) =>
  h.gh.writes.filter(
    (w) =>
      ["addLabels", "removeLabel", "createIssueComment", "commentOnce"].includes(w.method) &&
      w.args[0] === n
  );

test("a bisection segment of one PR with a deterministic failure: its PR is dequeued in the same tick, no re-run", async () => {
  const h = harness();
  const first = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING]); // b1 red: bisection starts
  const segment = first.state.inFlight;
  assert.deepEqual(
    segment.prs.map((p) => p.n),
    [1],
    "the first segment: one PR"
  );
  assert.equal(segment.bisect.rootBatchId, "b1");
  reportJobs(h, segment, [LINT_RED, UNIT_RUNNING]);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), [], "neither the batch nor the segment was re-run");
  const red = state.history.filter((e) => e.type === "checks-red");
  assert.deepEqual(
    red.map((e) => [e.batchId, e.detail]),
    [
      ["b1", `Lint; ${SKIPPED} Lint`],
      [segment.batchId, `Lint; ${SKIPPED} Lint`],
    ]
  );
  const culprit = state.history.filter((e) => e.type === "culprit-found");
  assert.deepEqual(
    culprit.map((e) => e.prs),
    [[1]]
  );
  assert.equal(state.counters.culprits, 1);
  assert.ok(!h.gh.pulls.get(1).labels.includes(h.config.label), "#1 left the queue");
  assert.ok(h.gh.pulls.get(2).labels.includes(h.config.label), "#2 stays queued");
  assert.ok(decided(result, `${segment.batchId}: ${SKIPPED} Lint`), result.decisions.join("\n"));
  assert.ok(!decided(result, "waiting for"), result.decisions.join("\n"));
});

test("a hotfix lane batch with a deterministic failure is treated like a batch of one: dequeued in the same tick", async () => {
  const h = harness();
  await greenBase(h);
  h.addPr(1);
  h.addLane(1, h.config.lanes.hotfixLabel);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.equal(f.lane, "hotfix");
  reportJobs(h, f, [LINT_RED, UNIT_RUNNING]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state).slice(0, 3), ["batch-started", "checks-red", "culprit-found"]);
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
  assert.equal(state.inFlight, null);
  assert.equal(state.counters.culprits, 1);
  assert.ok(!h.gh.pulls.get(1).labels.includes(h.config.label), "the queue label is removed");
});

test("a re-run already asked for is waited for, even when its attempt shows a deterministic failure", async () => {
  const h = harness();
  await greenBase(h);
  const f = await startBatch(h, [1, 2]);
  // First attempt, concluded: Lint failed while installing (not deterministic), a test failed.
  const setup = { ...LINT_RED, failedSteps: ["Run ./.github/actions/npm-ci-retry"] };
  const [lint] = reportJobs(h, f, [setup, UNIT_RED], { concluded: true });
  await h.tick();
  let state = await h.state();
  const run = h.gh.workflowRuns.find((r) => r.headBranch === f.candidateRef);
  assert.deepEqual(rerunCalls(h), [run.id], "the failed jobs are re-run once");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  assert.equal(state.inFlight.rerun.ref, f.candidateRef);
  // The re-run is in flight; its Lint job already failed, this time in a step of its own.
  h.startRerun(f.candidateSha);
  h.clock.advance(5);
  const at = h.clock.now();
  h.gh.checkRuns
    .get(f.candidateSha)
    .push({ ...lint, id: h.world.runSeq++, startedAt: at, completedAt: at });
  h.clock.advance(1);
  const waiting = await h.tick();
  state = await h.state();
  assert.deepEqual(rerunCalls(h), [run.id], "no second call");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"], "not classified");
  assert.equal(state.inFlight.candidateSha, f.candidateSha);
  assert.equal(state.counters.bisections, 0);
  assert.ok(
    decided(waiting, "b1: waiting for the re-run of its failed jobs"),
    waiting.decisions.join("\n")
  );
  assert.ok(!decided(waiting, SKIPPED), waiting.decisions.join("\n"));
  // The re-run concludes red: classified now, and no re-run was skipped (it happened).
  Object.assign(run, { status: "completed", conclusion: "failure" });
  h.clock.advance(1);
  const settled = await h.tick();
  state = await h.state();
  assert.deepEqual(rerunCalls(h), [run.id]);
  assert.deepEqual(types(state).slice(3, 5), ["checks-red", "bisect-split"]);
  assert.equal(state.history[3].detail, "Unit Tests (3/8), Lint", "no skip suffix");
  assert.ok(!decided(settled, SKIPPED), settled.decisions.join("\n"));
  assert.equal(state.counters.redBatches, 1, "the same red batch, counted once");
});

test("a base-red verdict with a listed job failed: nobody is blamed, and no re-run was skipped", async () => {
  const h = harness();
  // The bare base already fails Lint (a red base check on this tip), and its issue is open.
  const sha = fakeSha("base-0");
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.baseChecks = [
    {
      baseSha: sha,
      ref: candidateRef(BASE, "b0", sha),
      status: "red",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [{ check: "Lint", key: "", infra: false }],
    },
  ];
  assert.equal((await h.store.save(BASE, seeded, version, "seed: base red")).ok, true);
  h.gh.issues.push({
    number: 500,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  const { result, state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING], { green: false });
  assert.deepEqual(rerunCalls(h), [], "a base-red verdict is never re-run");
  assert.equal(state.paused.reason, "base-red");
  const red = state.history.find((e) => e.type === "checks-red");
  assert.equal(red.detail, "Lint", "no re-run was due: nothing was skipped");
  assert.ok(!decided(result, SKIPPED), result.decisions.join("\n"));
  assert.ok(!types(state).includes("culprit-found"));
  assert.ok(!types(state).includes("bisect-split"));
  assert.equal(state.counters.culprits, 0);
  for (const n of [1, 2]) {
    assert.deepEqual(
      h.writesOf("removeLabel").filter((w) => w.args[0] === n),
      [],
      `#${n}`
    );
    assert.ok(h.gh.pulls.get(n).labels.includes(h.config.label), `#${n} keeps its label`);
  }
});

test("shadow mode with a deterministic failure: what live mode would do is recorded as before, with no re-run", async () => {
  const shadowTick = async (options) => {
    const h = harness({ mode: "shadow", ...options });
    const ticked = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING], { prs: [1] });
    return { h, ...ticked };
  };
  const { h, state } = await shadowTick();
  assert.deepEqual(rerunCalls(h), [], "shadow mode re-runs flaky jobs, not a deterministic one");
  assert.deepEqual(prWrites(h, 1), [], "no label removal and no comment on the PR");
  assert.deepEqual(h.gh.pulls.get(1).labels, [h.config.label]);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "culprit-found"]);
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
  assert.equal(state.history[2].detail, "Lint; shadow mode: label kept, no comment");
  assert.equal(state.inFlight, null);
  assert.deepEqual(state.shadow.processed, { 1: h.gh.pulls.get(1).headSha });
  // The same events as shadow mode without the re-run (flakyReruns 0), where nothing changed.
  const before = await shadowTick({ flakyReruns: 0, deterministicChecks: [] });
  assert.deepEqual(types(state), types(before.state));
  assert.equal(before.state.history[2].detail, state.history[2].detail);
  assert.deepEqual(prWrites(before.h, 1), []);
});

test("the shipped list and the shipped window together: a red root batch of six is bisected at once and the window goes to 5", async () => {
  const shipped = loadConfig();
  assert.equal(shipped.flakyReruns, 1);
  assert.equal(shipped.batch.windowFloor, 4);
  assert.equal(shipped.batch.onRed, "step");
  assert.equal(shipped.batch.startSize, 6);
  assert.ok(shipped.deterministicChecks.includes("Lint"));
  const h = createHarness({ mode: "live", flakyReruns: shipped.flakyReruns });
  h.deps.modules = { ...h.modules, checks: realChecks };
  // What the fixture pins for the older scenarios, as production has it.
  h.config.deterministicChecks = shipped.deterministicChecks;
  h.config.batch = shipped.batch;
  const prs = [1, 2, 3, 4, 5, 6];
  const { result, state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING], { prs });
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.match(state.history[0].detail, /; window 6$/);
  assert.equal(state.history[1].detail, `Lint; ${SKIPPED} Lint`);
  assert.equal(state.batchWindow, 5, "one less (batch.onRed step), not halved to the floor");
  assert.ok(
    decided(result, "batch window 6 → 5 (b1 red on its own PRs)"),
    result.decisions.join("\n")
  );
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [1, 2, 3],
    "the first half is tested next"
  );
});

test("Install-scripts policy fails with Build running and unit shards skipped: the shipped list bisects at once, removing the entry allows a re-run", async () => {
  const { deterministicChecks } = loadConfig();
  const workflow = workflowJobs();
  // The jobs by their ci.yml ids; the names are the ones GitHub gives their check runs.
  const ciJob = (id) => {
    const found = [...workflow].find(([, job]) => job.file === "ci.yml" && job.id === id);
    assert.ok(found, `ci.yml has a job ${id}`);
    const [jobName, job] = found;
    return { ...job, name: jobName };
  };
  const policy = ciJob("install-scripts-policy");
  const { name } = policy;
  assert.ok(deterministicChecks.includes(name), `${name} is in the shipped list`);
  const policySteps = policy.steps.filter((step) =>
    step.run?.includes("check-install-scripts.mjs")
  );
  assert.equal(policySteps.length, 1, "the policy has one lockfile check step");
  const [{ name: stepName }] = policySteps;
  assert.ok(stepName, "the lockfile check step is named");

  const build = ciJob("build");
  const buildName = build.name;
  assert.ok(!build.needs.includes(policy.id), `${buildName} can run in parallel`);
  const unit = ciJob("test-unit");
  assert.ok(unit.needs.includes(policy.id), "unit shards depend on the policy");
  const shards = unit.matrix?.shard;
  assert.ok(Array.isArray(shards) && shards.length > 0, "test-unit has a shard matrix");
  assert.match(unit.name, /\$\{\{\s*matrix\.shard\s*\}\}/, "the shard is in the job name");
  const shardName = unit.name.replace(/\$\{\{\s*matrix\.shard\s*\}\}/, String(shards[0]));

  const jobs = [
    { name, conclusion: "failure", failedSteps: [stepName] },
    { name: buildName },
    { name: shardName, conclusion: "skipped" },
  ];
  const prs = [1, 2];

  const h = harness({ deterministicChecks });
  const { state } = await redWhileRunning(h, jobs, { prs });
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(state.history[1].detail, `${name}; ${SKIPPED} ${name}`);

  const withoutPolicy = harness({
    deterministicChecks: deterministicChecks.filter((check) => check !== name),
  });
  const waiting = await redWhileRunning(withoutPolicy, jobs, { prs });
  assertWaitsForTheRerun(withoutPolicy, waiting);
  const { f } = waiting;
  const run = withoutPolicy.gh.workflowRuns.find((r) => r.headBranch === f.candidateRef);
  const buildRun = withoutPolicy.gh.checkRuns
    .get(f.candidateSha)
    .find((job) => job.name === buildName);
  Object.assign(buildRun, {
    status: "completed",
    conclusion: "success",
    completedAt: withoutPolicy.clock.now(),
  });
  withoutPolicy.concludeRun(f.candidateSha);
  await withoutPolicy.tick();
  assert.deepEqual(rerunCalls(withoutPolicy), [run.id]);
  assert.deepEqual(types(await withoutPolicy.state()), [
    "batch-started",
    "checks-red",
    "flaky-rerun",
  ]);
});

for (const [title, deterministicChecks] of [
  ["left out", null],
  ["empty", []],
]) {
  test(`deterministicChecks ${title}: every failure keeps the wait and the re-run`, async () => {
    const h = harness({ deterministicChecks });
    const ticked = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING]);
    assertWaitsForTheRerun(h, ticked);
  });
}

test("flakyReruns 0: a deterministic failure is classified as before, with no skip note", async () => {
  const h = harness({ flakyReruns: 0 });
  const { result, state } = await redWhileRunning(h, [LINT_RED, UNIT_RUNNING]);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(state.history[1].detail, "Lint", "no re-run was due: nothing was skipped");
  assert.ok(!decided(result, SKIPPED), result.decisions.join("\n"));
});

// ───────────────────────────── classify.deterministicFailures ─────────────────────────────

let nextId = 1;
const failed = (name, conclusion = "failure") => ({ id: nextId++, name, conclusion });
const sig = (infra = false) => ({ check: "x", key: "", infra });
/** Every failure failed in a step of its own (`steps`), as the job listing would say. */
const stepsOf = (failures, steps = ["Run npm run lint"]) =>
  new Map((failures ?? []).map((run) => [run.id, steps]));

test("deterministicFailures: a listed check that concluded failure, compared without its shard suffix", () => {
  const checks = ["Lint", "Docs Shards"];
  const pick = (failures, signatures = failures.map(() => sig())) =>
    deterministicFailures({ failures, signatures, checks, failedSteps: stepsOf(failures) });
  assert.deepEqual(pick([failed("Lint")]), ["Lint"]);
  assert.deepEqual(pick([failed("Docs Shards (2/4)"), failed("Docs Shards (3/4)")]), [
    "Docs Shards",
  ]);
  assert.deepEqual(pick([failed("Unit Tests (1/8)"), failed("Gate / CI")]), []);
  assert.deepEqual(pick([failed("Unit Tests (1/8)"), failed("Lint")]), ["Lint"]);
  assert.deepEqual(pick([failed("lint")]), [], "check names are compared exactly");
  for (const conclusion of [
    "cancelled",
    "timed_out",
    "startup_failure",
    "action_required",
    "stale",
    "skipped",
    null,
  ]) {
    assert.deepEqual(pick([failed("Lint", conclusion)]), [], String(conclusion));
  }
  // A failure the classifier reads as infrastructure (runner lost) is not the job's own verdict.
  assert.deepEqual(pick([failed("Lint")], [sig(true)]), []);
  assert.deepEqual(pick([failed("Lint"), failed("Docs Shards")], [sig(true), sig()]), [
    "Docs Shards",
  ]);
  for (const none of [undefined, null, []]) {
    const failures = [failed("Lint")];
    assert.deepEqual(
      deterministicFailures({
        failures,
        signatures: [sig()],
        checks: none,
        failedSteps: stepsOf(failures),
      }),
      []
    );
  }
  assert.deepEqual(deterministicFailures({ failures: null, signatures: null, checks }), []);
});

test("deterministicFailures: only a failure in a step of the job's own; unknown steps keep the re-run", () => {
  const checks = ["Lint"];
  const lint = failed("Lint");
  const withSteps = (steps) =>
    deterministicFailures({
      failures: [lint],
      signatures: [sig()],
      checks,
      failedSteps: steps === undefined ? undefined : new Map([[lint.id, steps]]),
    });
  assert.deepEqual(withSteps(["ESLint (JSON report)"]), ["Lint"]);
  assert.deepEqual(withSteps(["Run npm run check:cycles:ratchet", "Run npm run typecheck:core"]), [
    "Lint",
  ]);
  assert.deepEqual(withSteps(["hadolint (Dockerfile)"]), [], "a container image pull");
  assert.deepEqual(withSteps(["Run npm run check:cycles:ratchet", "hadolint (Dockerfile)"]), []);
  assert.deepEqual(withSteps(["Run ./.github/actions/npm-ci-retry"]), []);
  assert.deepEqual(withSteps(["ESLint (JSON report)", "Upload ESLint results"]), []);
  assert.deepEqual(withSteps([]), [], "no failed step named: not known to be the job's own");
  assert.deepEqual(withSteps(undefined), [], "no step listing at all");
  assert.deepEqual(
    deterministicFailures({
      failures: [lint],
      signatures: [sig()],
      checks,
      failedSteps: new Map(),
    }),
    [],
    "the job is not in the listing"
  );
});

test("deterministicFailures: a step that hit its own time limit is not the job's verdict", () => {
  const checks = ["Lint"];
  const lint = failed("Lint");
  const withAnnotations = (annotations, run = lint) =>
    deterministicFailures({
      failures: [run],
      signatures: [sig()],
      checks,
      failedSteps: stepsOf([run], ["Run npm run check:build-typecheck"]),
      annotations: annotations === undefined ? undefined : { [run.id]: annotations },
    });
  const exit = { path: ".github", title: null, message: "Process completed with exit code 1." };
  assert.deepEqual(withAnnotations([{ ...exit, level: "failure" }]), ["Lint"]);
  assert.deepEqual(withAnnotations([]), ["Lint"]);
  assert.deepEqual(withAnnotations(undefined), ["Lint"], "no annotations read");
  for (const message of [
    "The action 'Run npm run check:build-typecheck' has timed out after 5 minutes.",
    "The action 'ESLint (JSON report)' has timed out after 1 minute.",
    "the action 'x' HAS TIMED OUT AFTER 90 MINUTES",
  ]) {
    const annotation = { path: ".github", title: null, message, level: "failure" };
    assert.deepEqual(withAnnotations([annotation]), [], message);
    assert.deepEqual(withAnnotations([{ ...exit, level: "failure" }, annotation]), [], message);
    // in the title, or in the check run's output, it reads the same
    assert.deepEqual(withAnnotations([{ ...annotation, title: message, message: "" }]), []);
    assert.deepEqual(
      withAnnotations([], { ...lint, output: { title: null, summary: message } }),
      []
    );
  }
  // An ordinary failure that mentions a timeout of its own is still the job's verdict.
  const mention = { path: "a.ts", title: null, message: "request timed out", level: "failure" };
  assert.deepEqual(withAnnotations([mention]), ["Lint"]);
  // Another job's time-out says nothing about this one.
  const other = failed("Lint");
  assert.deepEqual(
    deterministicFailures({
      failures: [lint, other],
      signatures: [sig(), sig()],
      checks,
      failedSteps: stepsOf([lint, other]),
      annotations: { [other.id]: [stepTimeout("x")] },
    }),
    ["Lint"],
    "one deterministic failure is enough"
  );
});

test("isSetupStep: GitHub's own steps, checkout, tool setup, installs, caches, artifact transfers and container images", () => {
  // Step names as GET /actions/runs/{id}/jobs reports them for the jobs of ci.yml / quality.yml.
  for (const name of [
    "Set up job",
    "Complete job",
    "Post Run actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1",
    "Post Run ./.github/actions/npm-ci-retry",
    "Initialize containers",
    "Stop containers",
    "Run actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1",
    "Base checkout for the i18n drift baseline (PR / omni-queue candidate)",
    "Run actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1",
    "Run actions/setup-python@6d4fd22b20465ccc0f7354476588e8df7c9ca0e0",
    "Setup Node",
    "Set up Python",
    "Run ./.github/actions/npm-ci-retry",
    "Run npm ci",
    "npm install",
    "Restore ESLint file cache",
    "Run actions/cache@55cc8345863c7cc4c66a329aec7e433d2d1c52a9",
    "Run actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
    "Run actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9",
    "Download ESLint results",
    "Upload ESLint results",
    "Upload ratchet report",
    "Install security scanners (gitleaks/osv/oasdiff)",
    "Prepare pinned workflow scanners",
    // steps that run a container image (a pull from a registry): ci.yml, job Lint
    "hadolint (Dockerfile)",
    "Run docker run --rm -i hadolint/hadolint hadolint - < Dockerfile",
    "Build Docker image",
  ]) {
    assert.equal(isSetupStep(name), true, name);
  }
  for (const name of [
    "ESLint (JSON report)",
    "Run npm run typecheck:core",
    "Run npm run check:cycles:ratchet",
    "Run npm run check:node-runtime",
    "Run npm run check:docs-all",
    "Run npm run check:generated-artifacts",
    "Run npm run check:tracked-artifacts",
    "Run npm run check:lockfile",
    "Run npm run quality:collect",
    "Ratchet check",
    "Complexity + cognitive ratchets",
    "ESLint (baseline congelado — warning novo = vermelho)",
    "Validate all languages",
    "i18n UI coverage floor (≥ 65 % per locale)",
    "Run npm run check:dockerignore",
    "Boundary ratchet (open-sse → src)",
    "Migration numbering and commutation",
    "Docs accuracy (fabricated-docs + i18n mirrors, strict)",
    "",
  ]) {
    assert.equal(isSetupStep(name), false, name);
  }
  assert.equal(isSetupStep(undefined), false);
});

test("normalizeWorkflowJob keeps the names of the steps that concluded failure", () => {
  const job = (steps) => normalizeWorkflowJob({ id: 1, run_id: 2, steps });
  assert.deepEqual(
    job([
      { name: "Set up job", status: "completed", conclusion: "success", number: 1 },
      { name: "ESLint (JSON report)", status: "completed", conclusion: "failure", number: 8 },
      { name: "Upload ESLint results", status: "completed", conclusion: "success", number: 9 },
      {
        name: "Run npm run typecheck:core",
        status: "completed",
        conclusion: "skipped",
        number: 39,
      },
      { name: "Complete job", status: "completed", conclusion: "success", number: 83 },
    ]).failedSteps,
    ["ESLint (JSON report)"]
  );
  assert.deepEqual(
    job([
      { name: "Run ./.github/actions/npm-ci-retry", conclusion: "failure" },
      { name: "Quality gates (all, non-fail-fast)", conclusion: null },
      { name: "Lint", conclusion: "cancelled" },
      { name: 7, conclusion: "failure" },
      null,
    ]).failedSteps,
    ["Run ./.github/actions/npm-ci-retry", "7"]
  );
  for (const none of [undefined, null, [], "steps", {}]) {
    assert.deepEqual(job(none).failedSteps, [], JSON.stringify(none));
  }
});

// ─────────────────────────────────── config.deterministicChecks ───────────────────────────────────

test("deterministicChecks: optional, default []; a list of distinct non-empty check names", () => {
  // Without the `preflight` block: each of its checks must be a deterministic check
  // (config-preflight.test.mjs), so the shipped block refuses the lists tried here.
  const { preflight: _block, ...raw } = shippedRaw;
  const { deterministicChecks: _shipped, ...absent } = raw;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.deepEqual(ok.config.deterministicChecks, [], "default: no check is deterministic");
  for (const value of [[], ["Lint"], ["Lint", "Docs Sync (Strict)"]]) {
    const result = validateConfig({ ...raw, deterministicChecks: value });
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    assert.deepEqual(result.config.deterministicChecks, value);
  }
  // A required or aggregate check always keeps its re-run: the gate a landing rests on is never
  // classified early, and an aggregate only repeats the failure of another job.
  const gate = "must not be a required or aggregate check";
  for (const [value, errors] of [
    [["Lint", "Gate / CI"], [`deterministicChecks[1]: ${gate}`]],
    [["Merge integrity (changelog + generated skills)"], [`deterministicChecks[0]: ${gate}`]],
    [
      ["Gate / Quality", "Lint", "Gate / CI"],
      [`deterministicChecks[0]: ${gate}`, `deterministicChecks[2]: ${gate}`],
    ],
  ]) {
    const result = validateConfig({ ...raw, deterministicChecks: value });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(result.errors, errors, JSON.stringify(value));
  }
  const aggregateOnly = validateConfig({
    ...raw,
    aggregateChecks: [...raw.aggregateChecks, "Summary"],
    deterministicChecks: ["Summary"],
  });
  assert.deepEqual(aggregateOnly.errors, [`deterministicChecks[0]: ${gate}`]);
  for (const [value, errors] of [
    ["Lint", ["deterministicChecks: expected an array of check names"]],
    [null, ["deterministicChecks: expected an array of check names"]],
    [{ Lint: true }, ["deterministicChecks: expected an array of check names"]],
    [["Lint", ""], ["deterministicChecks[1]: expected a non-empty check name"]],
    [["Lint", " "], ["deterministicChecks[1]: expected a non-empty check name"]],
    [[7], ["deterministicChecks[0]: expected a non-empty check name"]],
    [["Lint", "Lint"], ["deterministicChecks: duplicate check names"]],
  ]) {
    const result = validateConfig({ ...raw, deterministicChecks: value });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(result.errors, errors, JSON.stringify(value));
  }
});

/**
 * The jobs of ci.yml and quality.yml by the `name:` GitHub gives each job's check run: the
 * workflow file, the job id, its dependencies, its matrix and its steps.
 */
function workflowJobs() {
  const jobs = new Map();
  for (const file of ["ci.yml", "quality.yml"]) {
    const url = new URL(`../../../.github/workflows/${file}`, import.meta.url);
    const workflow = load(readFileSync(url, "utf8"));
    for (const [id, job] of Object.entries(workflow.jobs)) {
      jobs.set(String(job.name ?? id), {
        file,
        id,
        needs: [].concat(job.needs ?? []),
        matrix: job.strategy?.matrix ?? null,
        steps: job.steps ?? [],
      });
    }
  }
  return jobs;
}

const packageScripts = JSON.parse(
  readFileSync(new URL("../../../package.json", import.meta.url), "utf8")
).scripts;

/**
 * A command line that runs tests: the node test runner, vitest or playwright as a command, or
 * an npm test script. "vitest" inside another word (`npm run check:vitest-exclusions`, a static
 * check) is not a test run.
 */
const TEST_RUNNERS = [
  /\bnode\b[^\n]*\s--test\b/,
  /(?:^|[\s;&|(])(?:npx\s+)?vitest(?=\s|$)/m,
  /\bplaywright\b/,
  /\bnpm\s+(?:run\s+)?test\b/,
];
const runsTests = (command) => TEST_RUNNERS.some((re) => re.test(command));

/**
 * Why step `step` of a workflow job runs tests, or null: its `run` names a test runner, or an
 * `npm run <script>` of it does (package.json, followed through nested `npm run`).
 */
function testRunOf(step) {
  const run = String(step.run ?? "");
  if (runsTests(run)) return run.trim().split("\n")[0];
  const seen = new Set();
  const viaScript = (command) => {
    for (const [, name] of command.matchAll(/\bnpm run (?:--silent )?([\w:.-]+)/g)) {
      if (seen.has(name)) continue;
      seen.add(name);
      const body = packageScripts[name] ?? "";
      if (runsTests(body)) return `npm run ${name} → ${body}`;
      const nested = viaScript(body);
      if (nested) return nested;
    }
    return null;
  };
  return viaScript(run);
}

/** "<step>: <why>" for every step of job `name` that runs tests. */
const testSteps = (jobs, name) =>
  jobs
    .get(name)
    .steps.map((step) => [step.name ?? step.uses ?? String(step.run).trim(), testRunOf(step)])
    .filter(([, why]) => why)
    .map(([step, why]) => `${step}: ${why}`);

test("the shipped deterministicChecks name real jobs of ci.yml / quality.yml, and no required, aggregate or test job", () => {
  const listed = raw.deterministicChecks;
  assert.ok(Array.isArray(listed) && listed.length > 0, "the shipped config lists some");
  assert.ok(listed.includes("Lint"));
  const jobs = workflowJobs();
  assert.ok(jobs.has("Lint") && jobs.has("Fast Quality Gates"), "the job names were read");
  // A renamed job would otherwise switch the rule off for that job without a word.
  assert.deepEqual(
    listed.filter((name) => !jobs.has(name)),
    [],
    "deterministicChecks entries that are no job name of ci.yml or quality.yml"
  );
  const gates = new Set([...raw.requiredChecks, ...raw.aggregateChecks]);
  assert.deepEqual(
    listed.filter((name) => gates.has(name)),
    [],
    "a required or aggregate check is never deterministic"
  );
  // Test jobs can be flaky, and these jobs depend on the network or only classify the change.
  const never =
    /\btests?\b|e2e|vitest|^coverage$|\bbun\b|electron|package artifact|extended|classification/i;
  assert.deepEqual(
    listed.filter((name) => never.test(name)),
    []
  );
  // "Fast Quality Gates" runs no test since the impacted subset moved to the tia-shadow job (C4),
  // but the shipped list does not name it yet (the job reaches the network in its scanner steps).
  assert.ok(!listed.includes("Fast Quality Gates"));
  // "Build" runs two standalone worker tests (node --test) after the production build.
  assert.ok(!listed.includes("Build"));
});

test("no step of a job listed in the shipped deterministicChecks runs tests", () => {
  const jobs = workflowJobs();
  // The guard reads real steps: it finds the test steps of the two jobs that are left out.
  assert.deepEqual(testSteps(jobs, "Build"), [
    "Verify colocated compression worker: node --import tsx/esm --test " +
      "tests/integration/compression-worker-standalone.int.test.ts",
    "Verify colocated LLMLingua worker: node --import tsx/esm --test " +
      "tests/integration/llmlingua-worker-standalone.int.test.ts",
  ]);
  // The impacted subset runs in its shadow job (C4), out of every verdict; "Fast Quality Gates"
  // runs none.
  assert.deepEqual(testSteps(jobs, "Fast Quality Gates"), []);
  assert.equal(testSteps(jobs, "Impacted unit tests (TIA shadow)").length, 1);
  assert.match(
    testSteps(jobs, "Impacted unit tests (TIA shadow)")[0],
    /^Impacted unit tests \(TIA subset/
  );
  assert.match(testSteps(jobs, "Unit Tests (${{ matrix.shard }}/16)").join("\n"), /test/);
  // An npm script that runs tests is found through package.json.
  assert.ok(packageScripts["test:vitest"], "package.json has the vitest script");
  assert.match(testRunOf({ run: "npm run test:vitest" }), /^npm run test:vitest/);
  assert.equal(testRunOf({ run: "npm run check:vitest-exclusions" }), null, "a static check");
  for (const name of raw.deterministicChecks) {
    assert.deepEqual(testSteps(jobs, name), [], `${name} runs tests: not deterministic`);
  }
});
