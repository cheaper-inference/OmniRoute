// M11: a red unit shard whose job ran its failed test files once more and saw every one fail
// again (scripts/ci/run-tests-with-retry.mjs, verdict "confirmed") is classified like a
// deterministic failure: in the same tick, without waiting for the candidate's other jobs and
// without the re-run of its failed jobs. Any other verdict, or no list, keeps today's path.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import {
  confirmedRetryIn,
  isConfirmedRetry,
  retryEvidenceRuns,
  retryResultOf,
} from "../../../scripts/merge-queue/classify.mjs";
import { DEFAULT_CONFIG_PATH, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { candidateRef } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const types = (state) => state.history.map((e) => e.type);
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);
const logReads = (h) => h.gh.reads.filter((r) => r.method === "readJobLogTail");
const decided = (result, text) => result.decisions.some((line) => line.includes(text));
const SKIPPED = "re-run skipped: deterministic failure in";

const twice = (name) => ({
  path: ".github",
  title: "Test failed twice",
  message: `tests/unit/a.test.ts › ${name}`,
  level: "failure",
});
const passedOnRetry = {
  path: ".github",
  title: "Test passed on retry",
  message: "tests/unit/b.test.ts › b (the step still fails; a re-run of the whole job decides)",
  level: "warning",
};
const failed = { file: "tests/unit/a.test.ts", name: "a", line: 3, column: 1 };
const resultLine = (result) =>
  `2026-11-29T12:00:00.0000000Z [test-retry] result: ${JSON.stringify(result)}`;
const CONFIRMED = {
  retried: true,
  exitCode: 1,
  failedFiles: ["tests/unit/a.test.ts"],
  verdict: "confirmed",
  failedTwice: [failed],
  passedOnRetry: [],
  failedOnRetryOnly: [],
  unproven: [],
};
const logOf = (result) =>
  [
    "2026-11-29T11:59:00.0000000Z ✖ a (3ms)",
    "2026-11-29T11:59:30.0000000Z ##[error]tests/unit/a.test.ts › a",
    resultLine(result),
    "##[error]Process completed with exit code 1.",
  ].join("\n");

function harness({ confirmedRetryChecks = ["Unit Tests"] } = {}) {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.deterministicChecks = ["Lint"];
  if (confirmedRetryChecks === null) delete h.config.confirmedRetryChecks;
  else h.config.confirmedRetryChecks = confirmedRetryChecks;
  return h;
}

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
 * Batch [1, 2] on a green base whose CI still runs: `jobs` ({name, conclusion, annotations, log};
 * no conclusion = running) on one push run of the candidate's ref; ticked once.
 */
async function redWhileRunning(h, jobs, { queue = (q) => [1, 2].forEach((n) => q.addPr(n)) } = {}) {
  await greenBase(h);
  queue(h);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.ok(f, "a batch is in flight");
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "in_progress",
    conclusion: null,
  });
  const runs = jobs.map(({ name, conclusion = null, annotations = [], log }) => {
    const id = h.world.runSeq++;
    if (annotations.length) h.gh.annotations.set(id, annotations);
    if (log !== undefined) h.gh.jobLogs.set(id, log);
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
  const result = await h.tick();
  return { f, runs, result, state: await h.state() };
}

const UNIT_RUNNING = { name: "Unit Tests (5/8)" };
const unitRed = (log, annotations = [twice("a")]) => ({
  name: "Unit Tests (3/8)",
  conclusion: "failure",
  annotations,
  log,
});

function assertTodaysPath(h, { f, result, state }) {
  assert.deepEqual(rerunCalls(h), [], "no call while the run is in progress");
  assert.deepEqual(types(state), ["batch-started"], "nothing classified yet");
  assert.deepEqual(state.inFlight, f, "the same candidate stays in flight");
  assert.equal(state.counters.redBatches, 0);
  assert.ok(decided(result, "before re-running the failed jobs"), result.decisions.join("\n"));
  assert.ok(!decided(result, SKIPPED), result.decisions.join("\n"));
}

// ───────────────────────────── classify ─────────────────────────────

test("retryResultOf reads the JSON after the last [test-retry] result mark", () => {
  assert.deepEqual(retryResultOf(logOf(CONFIRMED)), CONFIRMED);
  assert.equal(retryResultOf("no mark here\n"), null);
  assert.equal(retryResultOf(""), null);
  assert.equal(retryResultOf(undefined), null);
  // The last mark decides: a line cut short is no evidence, an earlier line is not read instead.
  const cut = `${logOf(CONFIRMED)}\n2026-11-29T12:00:01Z [test-retry] result: {"retried":tr`;
  assert.equal(retryResultOf(cut), null);
  const later = `${resultLine({ ...CONFIRMED, verdict: "mixed" })}\n${resultLine(CONFIRMED)}`;
  assert.equal(retryResultOf(later).verdict, "confirmed");
  assert.equal(retryResultOf(resultLine([1, 2])), null, "an array is not a result");
  assert.equal(retryResultOf(`${resultLine(CONFIRMED)}\r`).verdict, "confirmed");
});

test("isConfirmedRetry: only the verdict confirmed of a second run that took place", () => {
  assert.equal(isConfirmedRetry(CONFIRMED), true);
  for (const verdict of ["mixed", "passedOnRetry", "inconclusive", "skipped"]) {
    assert.equal(isConfirmedRetry({ ...CONFIRMED, verdict }), false, verdict);
  }
  assert.equal(isConfirmedRetry({ ...CONFIRMED, retried: false }), false);
  assert.equal(isConfirmedRetry({ ...CONFIRMED, exitCode: 134 }), false);
  assert.equal(isConfirmedRetry({ ...CONFIRMED, failedTwice: [] }), false);
  assert.equal(isConfirmedRetry({ ...CONFIRMED, failedTwice: "a" }), false);
  assert.equal(isConfirmedRetry({ ...CONFIRMED, passedOnRetry: [failed] }), false);
  assert.equal(isConfirmedRetry({ ...CONFIRMED, passedOnRetry: undefined }), false);
  assert.equal(isConfirmedRetry(null), false);
});

test("retryEvidenceRuns: a listed job that failed in its own step, failed twice, none passed on retry", () => {
  const run = (id, name, conclusion = "failure") => ({ id, name, conclusion, output: {} });
  const failures = [
    run(1, "Unit Tests (3/8)"),
    run(2, "Unit Tests (4/8)"),
    run(3, "Unit Tests (5/8)"),
    run(4, "Lint"),
    run(5, "Unit Tests (6/8)", "cancelled"),
    run(6, "Unit Tests (7/8)"),
    run(7, "Unit Tests (8/8)"),
  ];
  const signatures = failures.map((r) => ({ check: r.name, key: "", infra: r.id === 7 }));
  const failedSteps = new Map(
    failures.map((r) => [r.id, ["Unit tests (shard 3/8) with V8 coverage"]])
  );
  failedSteps.set(6, ["Run actions/checkout@v7"]);
  const annotations = {
    1: [twice("a")],
    2: [twice("a"), passedOnRetry],
    3: [{ ...twice("a"), level: "warning" }],
    4: [twice("a")],
    5: [twice("a")],
    6: [twice("a")],
    7: [twice("a")],
  };
  const picked = retryEvidenceRuns({
    failures,
    signatures,
    checks: ["Unit Tests"],
    failedSteps,
    annotations,
  });
  assert.deepEqual(
    picked.map((r) => r.id),
    [1]
  );
  assert.deepEqual(
    retryEvidenceRuns({ failures, signatures, checks: [], failedSteps, annotations }),
    []
  );
});

test("config: confirmedRetryChecks defaults to [] and follows the rules of deterministicChecks", () => {
  const { confirmedRetryChecks: _left, ...without } = raw;
  const absent = validateConfig(without);
  assert.equal(absent.ok, true, absent.errors?.join("; "));
  assert.deepEqual(absent.config.confirmedRetryChecks, []);
  assert.deepEqual(
    validateConfig({ ...raw, confirmedRetryChecks: ["Unit Tests"] }).config.confirmedRetryChecks,
    ["Unit Tests"]
  );
  const bad = validateConfig({
    ...raw,
    confirmedRetryChecks: ["Gate / CI", "", "Unit Tests", "Unit Tests", raw.advisoryChecks[0]],
  });
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.errors, [
    "confirmedRetryChecks[1]: expected a non-empty check name",
    "confirmedRetryChecks: duplicate check names",
    "confirmedRetryChecks[0]: must not be a required or aggregate check",
    "confirmedRetryChecks[4]: must not be an advisory check",
  ]);
  assert.deepEqual(validateConfig({ ...raw, confirmedRetryChecks: "Unit Tests" }).errors, [
    "confirmedRetryChecks: expected an array of check names",
  ]);
});

test("confirmedRetryIn: the result line of this attempt, after its own annotations, naming them", () => {
  const notes = [twice("a")];
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), notes), true);
  // The script printed no result (its evidence failed after the annotations): an earlier mark,
  // printed by a test before the annotations, is not its verdict.
  const silent = [
    resultLine(CONFIRMED),
    "2026-11-29T11:59:30.0000000Z ##[error]tests/unit/a.test.ts › a",
    "##[error]Process completed with exit code 1.",
  ].join("\n");
  assert.equal(confirmedRetryIn(silent, notes), false);
  const inconclusive = { ...passedOnRetry, title: "Test retry inconclusive", level: "failure" };
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), [...notes, inconclusive]), false);
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), [...notes, passedOnRetry]), false);
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), []), false, "no annotation of this attempt");
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), [{ ...twice("a"), level: "warning" }]), false);
  // The annotation's test must be in the log before the result, and in its failedTwice.
  assert.equal(confirmedRetryIn(logOf(CONFIRMED), [twice("other")]), false);
  const other = { ...CONFIRMED, failedTwice: [{ ...failed, name: "other" }] };
  const log = logOf(other).replace("› a", "› a\n##[error]tests/unit/a.test.ts › other");
  assert.equal(confirmedRetryIn(log, [twice("a")]), false, "failedTwice does not name a");
  assert.equal(confirmedRetryIn(logOf({ ...CONFIRMED, verdict: "mixed" }), notes), false);
  assert.equal(confirmedRetryIn("", notes), false);
  assert.equal(confirmedRetryIn(`${logOf(CONFIRMED)}\r`, notes), true);
});

// ───────────────────────────── tick ─────────────────────────────

test("a unit shard whose failures all failed twice, other jobs still running: no wait, no re-run, bisection in the same tick", async () => {
  const h = harness();
  const { runs, result, state } = await redWhileRunning(h, [
    unitRed(logOf(CONFIRMED)),
    UNIT_RUNNING,
  ]);
  assert.deepEqual(rerunCalls(h), [], "the failed jobs are not re-run");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.counters.bisections, 1);
  assert.equal(Object.hasOwn(state.inFlight, "rerun"), false, "no re-run record");
  const red = state.history.find((e) => e.type === "checks-red");
  assert.equal(red.detail, `Unit Tests (3/8); ${SKIPPED} Unit Tests`);
  assert.equal(red.rerun, "skipped-deterministic");
  // Read once for the verdict, and once more by the suspects of the red batch (M14).
  assert.deepEqual(
    logReads(h).map((r) => r.args[0]),
    [runs[0].id, runs[0].id],
    "the failed shard's log only"
  );
  assert.equal(logReads(h)[0].args[1].timeoutMs, 60_000);
  assert.ok(decided(result, "b1: every failed test of Unit Tests (3/8) failed twice in its job"));
  assert.ok(!decided(result, "waiting for"), result.decisions.join("\n"));
});

for (const verdict of ["mixed", "passedOnRetry", "inconclusive", "skipped"]) {
  test(`a unit shard whose retry verdict is ${verdict} keeps the wait and the re-run`, async () => {
    const h = harness();
    const ticked = await redWhileRunning(h, [
      unitRed(logOf({ ...CONFIRMED, verdict })),
      UNIT_RUNNING,
    ]);
    assertTodaysPath(h, ticked);
  });
}

test("without confirmedRetryChecks (the default) the same evidence keeps today's path and reads no log", async () => {
  for (const list of [null, []]) {
    const h = harness({ confirmedRetryChecks: list });
    const ticked = await redWhileRunning(h, [unitRed(logOf(CONFIRMED)), UNIT_RUNNING]);
    assertTodaysPath(h, ticked);
    assert.deepEqual(logReads(h), [], "no log read");
  }
});

test("a job annotated 'Test passed on retry', or without 'Test failed twice', is not read", async () => {
  for (const annotations of [[twice("a"), passedOnRetry], []]) {
    const h = harness();
    const ticked = await redWhileRunning(h, [unitRed(logOf(CONFIRMED), annotations), UNIT_RUNNING]);
    assertTodaysPath(h, ticked);
    assert.deepEqual(logReads(h), []);
  }
});

test("a log that cannot be read, or carries no result, keeps today's path", async () => {
  const unreadable = harness();
  const ticked = await redWhileRunning(unreadable, [unitRed(undefined), UNIT_RUNNING]);
  assertTodaysPath(unreadable, ticked);
  assert.equal(logReads(unreadable).length, 1);
  assert.ok(
    decided(ticked.result, "b1: log of Unit Tests (3/8) unreadable, its retry verdict unknown"),
    ticked.result.decisions.join("\n")
  );
  const silent = harness();
  assertTodaysPath(silent, await redWhileRunning(silent, [unitRed("✖ a (3ms)\n"), UNIT_RUNNING]));
});

test("a check that is not listed keeps today's path, whatever its log says", async () => {
  const h = harness({ confirmedRetryChecks: ["Integration Tests"] });
  assertTodaysPath(h, await redWhileRunning(h, [unitRed(logOf(CONFIRMED)), UNIT_RUNNING]));
  assert.deepEqual(logReads(h), []);
});

test("a batch of one keeps today's path: the re-run on a clean runner is its only second chance", async () => {
  const h = harness();
  const ticked = await redWhileRunning(h, [unitRed(logOf(CONFIRMED)), UNIT_RUNNING], {
    queue: (q) => q.addPr(1),
  });
  assert.deepEqual(
    ticked.f.prs.map((pr) => pr.n),
    [1]
  );
  assertTodaysPath(h, ticked);
  assert.deepEqual(logReads(h), [], "no log read");
});

test("a lane batch keeps today's path, whatever its log says", async () => {
  const h = harness();
  const ticked = await redWhileRunning(h, [unitRed(logOf(CONFIRMED)), UNIT_RUNNING], {
    queue: (q) => {
      q.addPr(1);
      q.addLane(1, q.config.lanes.hotfixLabel);
      q.addPr(2);
    },
  });
  assert.equal(ticked.f.lane, "hotfix");
  assertTodaysPath(h, ticked);
  assert.deepEqual(logReads(h), [], "no log read");
});
