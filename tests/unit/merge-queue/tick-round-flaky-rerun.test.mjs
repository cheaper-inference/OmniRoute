// A parallel bisection round (config.parallel.prefixes) whose prefix is red only because a unit
// shard failed a test that passed on its job's own retry (scripts/ci/run-tests-with-retry.mjs:
// the job stays red, the verdict is "passedOnRetry"): that prefix gets its failed jobs re-run ONCE
// (config.flakyReruns), as the root batch does, and the round waits for that re-run before it
// decides. Green after the re-run: the prefix is green. Red again: the round decides on it as
// before. A "confirmed" verdict, a check outside config.confirmedRetryChecks, or flakyReruns 0
// decide at once, as before (live case 2026-12-02: b183 → b184/b185/b186, b185 red only on
// "Unit Tests (10/16)" passedOnRetry, b186 abandoned).
import assert from "node:assert/strict";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { RERUN_START_MINUTES } from "../../../scripts/merge-queue/tick.mjs";
import {
  candidateRef,
  dropStaleParallelFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const UNIT = "Unit Tests (10/16)";
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);
const pushRunIds = (h, sha) =>
  h.gh.workflowRuns.filter((r) => r.headSha === sha && r.event === "push").map((r) => r.id);
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);

const passedOnRetry = {
  path: ".github",
  title: "Test passed on retry",
  message:
    "tests/unit/nonstream-blocked-reply-usage.test.ts › usage (the step still fails; a re-run " +
    "of the whole job decides)",
  level: "warning",
};
const twice = {
  path: ".github",
  title: "Test failed twice",
  message: "tests/unit/a.test.ts › a",
  level: "failure",
};
const RESULT = {
  retried: true,
  exitCode: 1,
  failedFiles: ["tests/unit/a.test.ts"],
  verdict: "confirmed",
  failedTwice: [{ file: "tests/unit/a.test.ts", name: "a", line: 3, column: 1 }],
  passedOnRetry: [],
  failedOnRetryOnly: [],
  unproven: [],
};
const logOf = (result) =>
  [
    "2026-12-02T23:40:00.0000000Z ✖ a (3ms)",
    "2026-12-02T23:40:30.0000000Z ##[error]tests/unit/a.test.ts › a",
    `2026-12-02T23:41:00.0000000Z [test-retry] result: ${JSON.stringify(result)}`,
    "##[error]Process completed with exit code 1.",
  ].join("\n");
const PASSED_ON_RETRY_LOG = logOf({
  ...RESULT,
  verdict: "passedOnRetry",
  failedTwice: [],
  passedOnRetry: [RESULT.failedTwice[0]],
});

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

/** Tick, then check that the saved document is valid and that nothing untested landed. */
async function tick(h) {
  await h.tick();
  const state = await h.state();
  assert.deepEqual(validateState(state), [], "every saved document is valid");
  for (const land of h.world.lands) {
    const composition = h.world.compositions.get(land.candidateSha);
    assert.ok(
      composition && !composition.prs.some((n) => h.world.culprits.has(n)),
      `landed ${land.candidateSha.slice(0, 12)}, which holds a culprit`
    );
  }
  return state;
}

/**
 * 8 PRs queued as one root batch on a green base, culprit #5, the shipped settings of a round
 * (3 prefixes, confirmedRetryChecks ["Unit Tests"], deterministicChecks ["Lint"]). The root batch
 * goes red (with flakyReruns 1 its failed jobs are re-run once first, red again) and the round of
 * prefixes 2, 4, 6 starts. Returns the harness and the three probes.
 */
async function roundOf8({
  flakyReruns = 1,
  culprit = 5,
  culpritCheck = null,
  rootConfirmed = null,
} = {}) {
  const h = createHarness({ mode: "live", flakyReruns });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.batch = { ...h.config.batch, startSize: 8, maxSize: 8 };
  h.config.parallel = { prefixes: 3 };
  h.config.confirmedRetryChecks = ["Unit Tests"];
  h.config.deterministicChecks = ["Lint"];
  await greenBase(h);
  h.world.culprits.add(culprit);
  // A culprit that also fails this job (besides the aggregate gate) in every run that holds it.
  if (culpritCheck) h.world.culpritChecks.set(culprit, culpritCheck);
  for (let n = 1; n <= 8; n++) h.addPr(n);
  let state = await tick(h); // b1 composed
  const root = state.inFlight;
  assert.deepEqual(nums(root.prs), [1, 2, 3, 4, 5, 6, 7, 8]);
  if (rootConfirmed) {
    // b1 red on job `rootConfirmed` with the M11 verdict confirmed: bisected, no re-run.
    unitRedCi(h, root, { job: rootConfirmed, annotations: [twice], log: logOf(RESULT) });
    state = await tick(h);
    assert.deepEqual(rerunCalls(h), [], "a confirmed root red skips its re-run");
  } else {
    h.runCi(root.candidateSha);
    state = await tick(h); // b1 red
  }
  if (flakyReruns && !rootConfirmed) {
    assert.deepEqual(rerunCalls(h), pushRunIds(h, root.candidateSha), "the root is re-run once");
    h.rerunCi(root.candidateSha, { pass: false });
    state = await tick(h); // b1 red again: the round
  }
  assert.ok(state.round, "a round of prefixes is in flight");
  assert.deepEqual(
    state.round.probes.map((p) => [p.size, p.status]),
    [
      [2, "testing"],
      [4, "testing"],
      [6, "testing"],
    ]
  );
  const [p2, p4, p6] = state.round.probes;
  return { h, p2, p4, p6, rootCalls: rerunCalls(h).length };
}

/**
 * The CI of prefix `probe` as the live case showed it: its push run concluded `failure`, the
 * required checks reported (Gate / CI failed, as an aggregate gate does when a job fails), and
 * the job `UNIT` failed with `annotations` and job log `log`. `extra` adds failed jobs.
 */
function unitRedCi(
  h,
  probe,
  {
    job: jobName = UNIT,
    annotations = [passedOnRetry],
    log = PASSED_ON_RETRY_LOG,
    extra = [],
    running = false,
  } = {}
) {
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(probe.candidateSha, {
    headBranch: probe.candidateRef,
    ...(running ? { status: "in_progress", conclusion: null } : { conclusion: "failure" }),
  });
  const runId = h.gh.workflowRuns.at(-1).id;
  const job = (name, conclusion, notes = [], text) => {
    const id = h.world.runSeq++;
    if (notes.length) h.gh.annotations.set(id, structuredClone(notes));
    if (text !== undefined) h.gh.jobLogs.set(id, text);
    return {
      id,
      name,
      status: "completed",
      conclusion,
      startedAt: at,
      completedAt: at,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${runId}/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
    };
  };
  const runs = [
    ...h.config.requiredChecks.map((name) =>
      job(name, name === "Gate / CI" ? "failure" : "success")
    ),
    job(jobName, "failure", annotations, log),
    ...extra.map((name) => job(name, "failure")),
  ];
  h.gh.checkRuns.set(probe.candidateSha, [
    ...(h.gh.checkRuns.get(probe.candidateSha) ?? []),
    ...runs,
  ]);
  h.clock.advance(1);
}

/** Every prefix reports: 2 and 6 as the world says (6 holds culprit #5), 4 red on UNIT alone. */
async function reportRound(h, { p2, p4, p6 }, options) {
  h.runCi(p2.candidateSha);
  unitRedCi(h, p4, options);
  h.runCi(p6.candidateSha);
  return tick(h);
}

/** A labelled PR is still waiting: open, not merged, labelled for the queue. */
const queuedLeft = (h) =>
  [...h.gh.pulls.values()].some((p) => !p.merged && p.labels.includes(h.config.label));

/**
 * Run CI for what is in flight (a pending re-run reports red, a round's prefixes as the world
 * says) until nothing is in flight and no labelled PR waits.
 */
async function drain(h, max = 40) {
  const reported = new Set();
  let state = await h.state();
  for (let i = 0; i < max && (state.inFlight || state.round || queuedLeft(h)); i++) {
    for (const p of state.round?.probes ?? []) {
      if (!reported.has(p.candidateSha)) {
        reported.add(p.candidateSha);
        h.runCi(p.candidateSha);
      }
    }
    const f = state.inFlight;
    if (f && f.rerun?.ref === f.candidateRef && !reported.has(`rerun:${f.candidateSha}`)) {
      reported.add(`rerun:${f.candidateSha}`);
      h.rerunCi(f.candidateSha, { pass: false });
    } else if (f && !reported.has(f.candidateSha)) {
      reported.add(f.candidateSha);
      h.runCi(f.candidateSha, { kind: f.kind });
    }
    state = await tick(h);
  }
  assert.equal(state.inFlight, null, "the queue drained");
  return state;
}

// ─────────────────────────────── the live case ───────────────────────────────

test("b185 shape: the middle prefix red only by passedOnRetry is re-run once, the round waits, then decides on the real red", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  let state = await reportRound(h, { p2, p4, p6 });

  // The round did not decide on prefix 4: its failed jobs are re-run, prefix 6 is kept.
  assert.ok(state.round, "the round waits for the re-run");
  assert.deepEqual(
    state.round.probes.map((p) => [p.size, p.status]),
    [
      [2, "green"],
      [4, "testing"],
      [6, "red"],
    ]
  );
  assert.deepEqual(rerunCalls(h).slice(rootCalls), pushRunIds(h, p4.candidateSha));
  assert.equal(state.round.bisect.rootRedChecks, undefined, "the root was red on Gate / CI only");
  const held = state.round.probes[1];
  assert.equal(held.rerun.ref, p4.candidateRef);
  assert.deepEqual([...held.rerun.jobs].sort(), ["Gate / CI", UNIT], "the failed jobs re-run");
  assert.equal(state.abandoned, undefined, "no prefix abandoned while the re-run is pending");
  assert.deepEqual(merged(h), [], "nothing lands before the round decides");
  const flaky = ofType(state, "flaky-rerun").at(-1);
  assert.equal(flaky.batchId, p4.batchId);
  assert.deepEqual(flaky.prs, [1, 2, 3, 4]);
  assert.match(flaky.detail, /before the round decides/);
  assert.equal(
    ofType(state, "checks-red").some((e) => e.batchId === p4.batchId),
    false,
    "no red verdict recorded for prefix 4 yet"
  );

  // A tick before the re-run reports: still waiting, nothing re-run again.
  state = await tick(h);
  assert.ok(state.round);
  assert.equal(state.round.probes[1].status, "testing");
  assert.equal(rerunCalls(h).length, rootCalls + 1, "re-run once only");

  // The re-run passes: prefix 4 is green, the round decides at prefix 6.
  h.rerunCi(p4.candidateSha, { pass: true });
  state = await tick(h);
  assert.equal(state.round, undefined);
  assert.deepEqual(merged(h), [1, 2, 3, 4], "prefix 4 lands, the tree its re-run tested green");
  const green = ofType(state, "checks-green").find((e) => e.batchId === p4.batchId);
  assert.equal(green.afterRerun, true);
  assert.match(green.detail, /green after re-running .*Unit Tests \(10\/16\).*\(flaky\)/);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 4 green, lands first; the culprit is within #5, #6/
  );
  // [5, 6] is known red on the landed tip: split without a run, #5 composed alone.
  assert.deepEqual(nums(state.inFlight.prs), [5]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[5], [6], [7, 8]]);

  // Nobody innocent is blamed: #5 alone is the culprit, every other PR lands.
  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 6, 7, 8]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[5]]
  );
  // root + 3 prefixes + #5 + [6, 7, 8]: 6 candidates pushed (12 when the round decides on the
  // flaky prefix, test below), for one more re-run of the failed jobs of one prefix.
  assert.equal(h.world.pushes.length, 6);
  assert.equal(rerunCalls(h).length, rootCalls + 2, "the root, prefix 4 and #5 alone");
});

test("today (flakyReruns 0): the same prefix decides the round at once, prefix 6 abandoned", async () => {
  const { h, p2, p4, p6 } = await roundOf8({ flakyReruns: 0 });
  const state = await reportRound(h, { p2, p4, p6 });
  assert.equal(state.round, undefined);
  assert.deepEqual(rerunCalls(h), [], "no re-run anywhere");
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4; abandoned /
  );
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    [p6.batchId]
  );
  assert.equal(ofType(state, "flaky-rerun").length, 0);
  // The narrowed range [3, 4] holds no culprit: #3 and #4 each run alone before the culprit is
  // found further on. 12 candidates pushed, against 6 when the prefix is re-run (test above).
  const end = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 6, 7, 8]);
  assert.deepEqual(
    ofType(end, "culprit-found").map((e) => e.prs),
    [[5]]
  );
  assert.equal(h.world.pushes.length, 12);
});

test("a prefix red while its other jobs still run: the round waits for its run to conclude, then re-runs", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  let state = await reportRound(h, { p2, p4, p6 }, { running: true });
  assert.ok(state.round, "the round waits");
  assert.equal(state.round.probes[1].status, "testing");
  assert.equal(state.round.probes[1].rerun, undefined, "nothing re-run yet");
  assert.equal(rerunCalls(h).length, rootCalls, "GitHub re-runs a completed run only");
  h.concludeRun(p4.candidateSha);
  state = await tick(h);
  assert.ok(state.round, "still waiting, for the re-run now");
  assert.equal(state.round.probes[1].rerun.ref, p4.candidateRef);
  assert.deepEqual(rerunCalls(h).slice(rootCalls), pushRunIds(h, p4.candidateSha));
});

test("a confirmed prefix whose other jobs still run decides the round at once: no wait, no re-run", async () => {
  // As for a root batch (onRed, M11): the verdict is read before the wait for the other jobs.
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  const state = await reportRound(
    h,
    { p2, p4, p6 },
    { annotations: [twice], log: logOf(RESULT), running: true }
  );
  assert.equal(state.round, undefined, "decided in the same tick");
  assert.equal(rerunCalls(h).length, rootCalls, "prefix 4 is not re-run");
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
});

// ─────────────────────────────── the root batch's red after its re-run ───────────────────────────────

test("guard: a prefix red on the very job the root batch failed after its own re-run is not re-run", async () => {
  // The root batch (culprit #5 breaks UNIT) is red on UNIT after the re-run of its failed jobs:
  // a prefix red on UNIT again, even by passedOnRetry, decides at once (an intermittent culprit
  // gets no second chance to land on a lucky green).
  const { h, p2, p4, p6, rootCalls } = await roundOf8({ culpritCheck: UNIT });
  assert.deepEqual((await h.state()).round.bisect.rootRedChecks, [UNIT]);
  const state = await reportRound(h, { p2, p4, p6 });
  assert.equal(state.round, undefined, "decided at once");
  assert.equal(rerunCalls(h).length, rootCalls, "prefix 4 is not re-run");
  assert.equal(ofType(state, "flaky-rerun").filter((e) => e.batchId === p4.batchId).length, 0);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
});

test("guard: the root batch red on another shard of the same check still lets the prefix be re-run", async () => {
  // Root red after its re-run on Unit Tests (1/16); prefix 4 red on UNIT (10/16) by
  // passedOnRetry: re-run. Prefix 6, red on Unit Tests (1/16) like the root, is not.
  const ONE = "Unit Tests (1/16)";
  const { h, p2, p4, p6, rootCalls } = await roundOf8({ culpritCheck: ONE });
  let state = await reportRound(h, { p2, p4, p6 });
  assert.deepEqual(
    state.round.probes.map((p) => [p.size, p.status, Boolean(p.rerun)]),
    [
      [2, "green", false],
      [4, "testing", true],
      [6, "red", false],
    ]
  );
  assert.deepEqual(state.round.bisect.rootRedChecks, [ONE]);
  for (const bad of [[], [""], "Unit Tests (1/16)"]) {
    const broken = {
      ...state,
      round: { ...state.round, bisect: { ...state.round.bisect, rootRedChecks: bad } },
    };
    assert.ok(validateState(broken).includes("round.bisect.rootRedChecks"), JSON.stringify(bad));
    assert.deepEqual(dropStaleParallelFields(broken).dropped, ["round"]);
  }
  assert.deepEqual(rerunCalls(h).slice(rootCalls), pushRunIds(h, p4.candidateSha));
  h.rerunCi(p4.candidateSha, { pass: true });
  state = await tick(h);
  assert.equal(state.round, undefined);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 4 green, lands first; the culprit is within #5, #6/
  );
  assert.deepEqual(merged(h), [1, 2, 3, 4]);
});

test("guard: the root batch red on the same job with a confirmed verdict (b183 shape): the prefix is not re-run", async () => {
  // b1 red on UNIT, confirmed by its job's retry (no re-run of its own); prefix 4 red on UNIT
  // by passedOnRetry decides at once.
  const { h, p2, p4, p6 } = await roundOf8({ rootConfirmed: UNIT });
  assert.deepEqual((await h.state()).round.bisect.rootRedChecks, [UNIT]);
  const state = await reportRound(h, { p2, p4, p6 });
  assert.equal(state.round, undefined, "decided at once");
  assert.deepEqual(rerunCalls(h), [], "no re-run anywhere");
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
});

test("guard: the root batch confirmed red on another shard still lets the prefix be re-run", async () => {
  const ONE = "Unit Tests (1/16)";
  const { h, p2, p4, p6 } = await roundOf8({ rootConfirmed: ONE });
  const state = await reportRound(h, { p2, p4, p6 });
  assert.deepEqual(state.round.bisect.rootRedChecks, [ONE]);
  assert.equal(state.round.probes[1].status, "testing");
  assert.deepEqual(rerunCalls(h), pushRunIds(h, p4.candidateSha), "prefix 4 is re-run");
});

// ─────────────────────────────── the paths shared with the root batch ───────────────────────────────

test("a re-run that never starts is given up after the re-run start limit: the old red decides", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  h.gh.rerunHidden = true; // GitHub accepts the call and never shows a second attempt
  let state = await reportRound(h, { p2, p4, p6 });
  assert.equal(state.round.probes[1].status, "testing");
  assert.equal(rerunCalls(h).length, rootCalls + 1);
  h.clock.advance(RERUN_START_MINUTES - 5);
  state = await tick(h);
  assert.ok(state.round, "still waiting before the limit");
  h.clock.advance(10);
  state = await tick(h);
  assert.equal(state.round, undefined, "decided on the old red");
  const red = ofType(state, "checks-red").find((e) => e.batchId === p4.batchId);
  assert.equal(red.rerun, "gave-up");
  assert.equal(red.afterRerun, undefined, "the red read is the one from before the re-run");
  assert.match(red.detail, /re-run gave no verdict/);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
  assert.equal(rerunCalls(h).length, rootCalls + 1, "never re-run again");
});

test("a prefix abandoned while its re-run is in flight: the re-run is cancelled with it", async () => {
  // Culprit #2: prefix 2 reports last, red; prefix 4 is re-running by then.
  const { h, p2, p4, p6 } = await roundOf8({ culprit: 2 });
  unitRedCi(h, p4);
  h.runCi(p6.candidateSha);
  let state = await tick(h);
  assert.equal(state.round.probes[1].status, "testing");
  const [rerunRun] = state.round.probes[1].rerun.runIds;
  assert.equal(h.gh.workflowRuns.find((r) => r.id === rerunRun).status, "queued");
  h.runCi(p2.candidateSha);
  state = await tick(h); // prefix 2 red decides: prefix 4 abandoned
  assert.equal(state.round, undefined);
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    [p4.batchId]
  );
  assert.deepEqual(h.writesOf("cancelWorkflowRun"), [], "nothing cancelled before the save");
  state = await tick(h);
  assert.ok(
    h.writesOf("cancelWorkflowRun").some((w) => w.args[0] === rerunRun),
    "the re-run attempt is cancelled"
  );
  assert.equal(h.gh.workflowRuns.find((r) => r.id === rerunRun).conclusion, "cancelled");
});

// ─────────────────────────────── decided at once ───────────────────────────────

test("a prefix whose unit shard says 'confirmed' decides the round at once, without a re-run", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  const state = await reportRound(h, { p2, p4, p6 }, { annotations: [twice], log: logOf(RESULT) });
  assert.equal(state.round, undefined, "decided");
  assert.equal(rerunCalls(h).length, rootCalls, "prefix 4 is not re-run");
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4; abandoned /
  );
  const red = ofType(state, "checks-red").find((e) => e.batchId === p4.batchId);
  assert.ok(red, "prefix 4 red");
  assert.equal(red.afterRerun, undefined);
});

test("a prefix red on a check outside confirmedRetryChecks (Lint) decides at once, without a re-run", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  const state = await reportRound(h, { p2, p4, p6 }, { extra: ["Lint"] });
  assert.equal(state.round, undefined, "decided");
  assert.equal(rerunCalls(h).length, rootCalls, "prefix 4 is not re-run");
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
});

test("the re-run red again: the round decides on that prefix as before", async () => {
  const { h, p2, p4, p6, rootCalls } = await roundOf8();
  let state = await reportRound(h, { p2, p4, p6 });
  assert.equal(state.round.probes[1].status, "testing");
  h.rerunCi(p4.candidateSha, { pass: false });
  state = await tick(h);
  assert.equal(state.round, undefined, "decided");
  assert.equal(rerunCalls(h).length, rootCalls + 1, "re-run once only");
  assert.deepEqual(merged(h), [1, 2]);
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /prefix of 2 green, lands first; the culprit is within #3, #4/
  );
  const red = ofType(state, "checks-red").find((e) => e.batchId === p4.batchId);
  assert.equal(red.afterRerun, true, "the red read is the re-run's");
  assert.ok(red.rerunChecks.includes("Unit Tests"), red.rerunChecks.join(", "));
});

// ─────────────────────────────── stored state ───────────────────────────────

test("a probe's re-run record is valid state, and a malformed one is refused (and dropped on load)", async () => {
  const { h, p2, p4, p6 } = await roundOf8();
  const state = await reportRound(h, { p2, p4, p6 });
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(dropStaleParallelFields(state).dropped, []);
  const withRerun = (rerun) => ({
    ...state,
    round: {
      ...state.round,
      probes: state.round.probes.map((p, i) => (i === 1 ? { ...p, rerun } : p)),
    },
  });
  const good = state.round.probes[1].rerun;
  for (const bad of [
    { ...good, ref: p2.candidateRef },
    { ...good, requestedAt: "yesterday" },
    { ...good, runIds: ["1"] },
    "requested",
  ]) {
    const broken = withRerun(bad);
    assert.ok(validateState(broken).includes("round.probes[1].rerun"), JSON.stringify(bad));
    assert.deepEqual(dropStaleParallelFields(broken).dropped, ["round"]);
  }
});
