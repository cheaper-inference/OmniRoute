// A red candidate whose failure is deterministic is classified at once (config.deterministicChecks):
// re-running a lint, typecheck, build, ratchet, docs or i18n job cannot change its verdict, so the
// queue neither waits for the candidate's other jobs nor re-runs the failed ones.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { deterministicFailures } from "../../../scripts/merge-queue/classify.mjs";
import { DEFAULT_CONFIG_PATH, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const types = (state) => state.history.map((e) => e.type);
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);
const decided = (result, text) => result.decisions.some((line) => line.includes(text));
const SKIPPED = "re-run skipped: deterministic failure in";

/**
 * A live harness that re-runs a red candidate's failed jobs once (the shipped flakyReruns), with
 * the real checks verdict (a candidate is red at its first failed job) and `deterministicChecks`
 * as config.deterministicChecks (`null`: the key is left out).
 */
function harness({ deterministicChecks = ["Lint"], flakyReruns = 1 } = {}) {
  const h = createHarness({ mode: "live", flakyReruns });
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
 * gates have not reported: they wait for every job.
 */
function reportJobs(h, f, jobs) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "in_progress",
  });
  const runs = jobs.map(({ name, conclusion = null, annotations = [] }) => {
    const id = h.world.runSeq++;
    if (annotations.length) h.gh.annotations.set(id, annotations);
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
  const h = harness({ deterministicChecks: ["Build"] });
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

test("deterministicFailures: a listed check that concluded failure, compared without its shard suffix", () => {
  const checks = ["Lint", "Docs Shards"];
  const pick = (failures, signatures = failures.map(() => sig())) =>
    deterministicFailures({ failures, signatures, checks });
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
    assert.deepEqual(
      deterministicFailures({ failures: [failed("Lint")], signatures: [sig()], checks: none }),
      []
    );
  }
  assert.deepEqual(deterministicFailures({ failures: null, signatures: null, checks }), []);
});

// ─────────────────────────────────── config.deterministicChecks ───────────────────────────────────

test("deterministicChecks: optional, default []; a list of distinct non-empty check names", () => {
  const { deterministicChecks: _shipped, ...absent } = raw;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.deepEqual(ok.config.deterministicChecks, [], "default: no check is deterministic");
  for (const value of [[], ["Lint"], ["Lint", "Docs Sync (Strict)"]]) {
    const result = validateConfig({ ...raw, deterministicChecks: value });
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    assert.deepEqual(result.config.deterministicChecks, value);
  }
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

/** The `name:` of every job of a workflow file (the name GitHub gives the job's check run). */
function jobNames(file) {
  const text = readFileSync(new URL(`../../../.github/workflows/${file}`, import.meta.url), "utf8");
  const jobs = text.slice(text.search(/^jobs:\s*$/m));
  return [...jobs.matchAll(/^ {4}name: (.+)$/gm)].map((m) => m[1].trim());
}

test("the shipped deterministicChecks name real jobs of ci.yml / quality.yml, and no required, aggregate or test job", () => {
  const listed = raw.deterministicChecks;
  assert.ok(Array.isArray(listed) && listed.length > 0, "the shipped config lists some");
  assert.ok(listed.includes("Lint"));
  const jobs = new Set([...jobNames("ci.yml"), ...jobNames("quality.yml")]);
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
  // "Fast Quality Gates" runs the impacted unit tests in one of its steps, and the base check's
  // unit shards report as "Fast Quality Gates (n/4)", the same name without its shard suffix.
  assert.ok(!listed.includes("Fast Quality Gates"));
});
