// GitHub's API reads that lag behind the run they describe must not stall or misjudge a candidate.
//  - GET /actions/runs with any filter (branch, head_sha, event) reads a delayed index: on b176
//    (2026-12-02) it listed none of the candidate's push runs for 30+ minutes while every job was
//    green, and the tick said "checks pending" for 22 minutes. The runs named by the SHA's own
//    GitHub Actions check runs (…/actions/runs/<run id>/job/<id>) are read by id and count when
//    GitHub answers them as push runs of the candidate's ref and SHA.
//  - The Coverage job failing only on its V8_EVIDENCE_INCOMPLETE annotation (b177/b178: GitHub's
//    records of the unit shards lagged) is infrastructure: retried, nobody blamed.
import assert from "node:assert/strict";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const types = (state) => state.history.map((e) => e.type);
const decided = (result, text) => result.decisions.some((line) => line.includes(text));
const PUSH = { event: "push" };

/** A live harness with the real checks verdict (missing required checks, no-ci-run timeout). */
function harness(options = {}) {
  const h = createHarness({ mode: "live", ...options });
  h.deps.modules = { ...h.modules, checks: realChecks };
  return h;
}

async function startBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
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

/**
 * A workflow run on `sha` (`event`, branch `headBranch`) whose jobs report the required checks,
 * `conclusion` each (null: still running), as GitHub Actions lists them: each check run's html_url
 * names the run (…/actions/runs/<run id>/job/<id>), its suite is the run's. `suiteBranch`: the
 * branch the check runs' suite reports (default `headBranch`; null for a fork's). Returns the run.
 */
function reportRun(
  h,
  sha,
  { headBranch, event = "push", conclusion = "success", suiteBranch } = {}
) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(sha, {
    headBranch,
    event,
    status: conclusion ? "completed" : "in_progress",
    conclusion,
  });
  const run = h.gh.workflowRuns.at(-1);
  const branch = suiteBranch === undefined ? headBranch : suiteBranch;
  const checkRuns = h.config.requiredChecks.map((name) => {
    const id = h.world.runSeq++;
    return {
      id,
      name,
      status: conclusion ? "completed" : "in_progress",
      conclusion,
      startedAt: at,
      completedAt: conclusion ? at : null,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${run.id}/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
      ...(branch ? { headBranch: branch } : {}),
    };
  });
  h.gh.checkRuns.set(sha, [...(h.gh.checkRuns.get(sha) ?? []), ...checkRuns]);
  h.clock.advance(1);
  return run;
}

/** The filtered listing the tick makes, as the lagging index answers it now. */
const listed = (h, f) =>
  h.gh.listWorkflowRuns({ branch: f.candidateRef, headSha: f.candidateSha, ...PUSH });

test("push runs the lagging filtered listing does not show are found through the check runs: green, landed", async () => {
  const h = harness();
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const run = h.gh.workflowRuns.at(-1);
  h.gh.laggingRuns.add(run.id);
  assert.deepEqual(await listed(h, f), [], "the filtered listing lags (b176)");
  const result = await h.tick();
  assert.ok(!decided(result, "checks pending"), result.decisions.join("\n"));
  assert.deepEqual(h.world.lands.at(-1)?.prs, [1, 2], "landed");
  const state = await h.state();
  assert.equal(state.inFlight, null);
  assert.ok(
    h.gh.reads.some((r) => r.method === "getWorkflowRun" && r.args[0] === run.id),
    "the run named by the check runs was read by id"
  );
});

test("a run the listing shows is not read again by id", async () => {
  const h = harness();
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  assert.deepEqual(h.world.lands.at(-1)?.prs, [1, 2]);
  assert.deepEqual(
    h.gh.reads.filter((r) => r.method === "getWorkflowRun"),
    [],
    "nothing missing from the listing: no extra read"
  );
});

test("a check run naming a pull_request run, or a push run of another branch, adds nothing", async () => {
  for (const what of ["pull_request on the candidate's branch name", "push of another branch"]) {
    const h = harness();
    const f = await startBatch(h, [1, 2]);
    // The SHA is public: anybody can run CI on it. Both runs report every required check green,
    // and the filtered listing (lagging or not) does not show them for the candidate's ref.
    const foreign =
      what === "push of another branch"
        ? reportRun(h, f.candidateSha, { headBranch: "feature-x", suiteBranch: null })
        : reportRun(h, f.candidateSha, { headBranch: f.candidateRef, event: "pull_request" });
    h.gh.laggingRuns.add(foreign.id);
    const result = await h.tick();
    assert.ok(decided(result, "checks pending"), `${what}: ${result.decisions.join("\n")}`);
    assert.equal(h.world.lands.length, 0, `${what}: nothing landed`);
    assert.ok(
      h.gh.reads.some((r) => r.method === "getWorkflowRun" && r.args[0] === foreign.id),
      `${what}: read by id, then refused`
    );
  }
});

test("a check run whose suite names another branch is not read at all", async () => {
  const h = harness();
  const f = await startBatch(h, [1, 2]);
  const other = reportRun(h, f.candidateSha, { headBranch: BASE }); // the base's own push
  const result = await h.tick();
  assert.ok(decided(result, "checks pending"), result.decisions.join("\n"));
  assert.deepEqual(
    h.gh.reads.filter((r) => r.method === "getWorkflowRun").map((r) => r.args[0]),
    [],
    `run ${other.id} of ${BASE} is not the candidate's`
  );
});

test("the no-ci-run timeout is not reached while the lagging listing hides the running CI", async () => {
  const h = harness();
  const f = await startBatch(h, [1, 2]);
  const run = reportRun(h, f.candidateSha, { headBranch: f.candidateRef, conclusion: null });
  h.gh.laggingRuns.add(run.id);
  h.clock.advance(50); // past checks.NO_RUN_TIMEOUT_MINUTES (45), short of checksTimeoutMinutes
  const result = await h.tick();
  const state = await h.state();
  assert.ok(decided(result, "checks pending"), result.decisions.join("\n"));
  assert.deepEqual(types(state), ["batch-started"], "no infra retry: CI is running");
  assert.equal(state.inFlight.candidateRef, f.candidateRef);
});

test("the re-run of failed jobs finds the push run the lagging listing hides", async () => {
  const h = harness({ flakyReruns: 1 });
  h.config.deterministicChecks = [];
  await greenBase(h);
  h.world.culprits.add(1);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const run = h.gh.workflowRuns.at(-1);
  h.gh.laggingRuns.add(run.id);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    h.writesOf("rerunFailedJobs").map((w) => w.args[0]),
    [run.id],
    "the failed jobs of the hidden run are re-run"
  );
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
});

test("a run read once this tick as no push run of the candidate is not read again", async () => {
  const h = harness({ flakyReruns: 1 });
  h.config.deterministicChecks = [];
  await greenBase(h);
  h.world.culprits.add(1);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // A pull_request run on the candidate's SHA under the candidate's branch name: its check runs
  // name it, and the tick reads it for the verdict (pushCheckRuns) and for the re-run of the
  // failed jobs (candidatePushRuns).
  const foreign = reportRun(h, f.candidateSha, {
    headBranch: f.candidateRef,
    event: "pull_request",
  });
  const from = h.gh.reads.length;
  await h.tick();
  assert.deepEqual(types(await h.state()), ["batch-started", "checks-red", "flaky-rerun"]);
  const byId = h.gh.reads
    .slice(from)
    .filter((r) => r.method === "getWorkflowRun")
    .map((r) => r.args[0]);
  assert.deepEqual(byId, [foreign.id], "one read in the tick");
  // The next tick reads it again (nothing persists between ticks).
  const next = h.gh.reads.length;
  await h.tick();
  assert.ok(h.gh.reads.slice(next).some((r) => r.method === "getWorkflowRun"));
});

// ─────────── Coverage red only on its evidence marker (b177/b178) ───────────

const EVIDENCE_GAP = {
  path: ".github",
  title: "Coverage producer evidence",
  message: "V8_EVIDENCE_INCOMPLETE:producer-step-unfinished",
  level: "failure",
};
const EXIT_1 = {
  path: ".github",
  title: null,
  message: "Process completed with exit code 1.",
  level: "failure",
};

/** Report CI for whatever is in flight, tick, and return the new state. */
async function ciTick(h) {
  const { inFlight } = await h.state();
  h.runCi(inFlight.candidateSha, { kind: inFlight.kind });
  await h.tick();
  return h.state();
}

test("Coverage red only on V8_EVIDENCE_INCOMPLETE: infra retry, no culprit", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  await greenBase(h);
  // "Coverage" fails with the marker; "Gate / CI" fails without an annotation (it needs Coverage).
  h.world.hangs.add(1);
  h.world.hangRuns = [
    { name: "Coverage", conclusion: "failure", annotations: [EVIDENCE_GAP, EXIT_1] },
  ];
  await startBatch(h, [1]);
  const state = await ciTick(h);
  assert.deepEqual(types(state).slice(-2), ["checks-red", "infra-retry"]);
  assert.equal(state.inFlight.batchId, "b1-r1", "the same SHA again, on a new ref");
  assert.equal(state.counters.culprits, 0);
  assert.equal(types(state).includes("culprit-found"), false);
  assert.deepEqual(h.writesOf("removeLabel"), [], "the PR keeps its label");
});

test("Coverage red on a coverage drop stays the PR's failure", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  await greenBase(h);
  const drop = {
    path: "coverage/coverage-summary.json",
    title: "Coverage ratchet",
    message: "statements 66.10% is below the baseline 67.33%",
    level: "failure",
  };
  h.world.hangs.add(1);
  h.world.hangRuns = [{ name: "Coverage", conclusion: "failure", annotations: [drop, EXIT_1] }];
  await startBatch(h, [1]);
  const state = await ciTick(h);
  assert.equal(types(state).includes("infra-retry"), false);
  assert.equal(types(state).includes("culprit-found"), true);
  assert.equal(state.counters.culprits, 1);
});

test("Coverage red on any other evidence reason, or on an exception in the selector, is blamed", async () => {
  // A change that breaks the selector (a renamed step or artifact, a matrix change, an exception)
  // must not take the infra path: that path retries, then pauses the queue, and blames nobody.
  const cases = {
    "renamed step": [
      { ...EVIDENCE_GAP, message: "V8_EVIDENCE_INCOMPLETE:producer-upload-incomplete" },
      EXIT_1,
    ],
    "missing artifact": [
      { ...EVIDENCE_GAP, message: "V8_EVIDENCE_INCOMPLETE:producer-artifact-missing-or-ambiguous" },
      EXIT_1,
    ],
    "matrix mismatch": [
      { ...EVIDENCE_GAP, message: "V8_EVIDENCE_INCOMPLETE:producer-matrix-mismatch" },
      EXIT_1,
    ],
    "selector exception (log line only)": [EXIT_1],
  };
  for (const [what, annotations] of Object.entries(cases)) {
    const h = createHarness({ mode: "live", infraRetries: 1 });
    await greenBase(h);
    h.world.hangs.add(1);
    h.world.hangRuns = [{ name: "Coverage", conclusion: "failure", annotations }];
    await startBatch(h, [1]);
    const state = await ciTick(h);
    assert.equal(types(state).includes("infra-retry"), false, what);
    assert.equal(types(state).includes("culprit-found"), true, what);
    assert.equal(state.counters.culprits, 1, what);
  }
});
