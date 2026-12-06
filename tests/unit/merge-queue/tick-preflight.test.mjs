// omni-queue tick: the pre-admission (config.preflight). A labeled PR is composed alone on the base
// tip under "pf<N>" and tested by the static jobs before it may enter a batch: the tick reads the
// verdict (readPreflights), applies it through the eligibility rule and starts the next runs
// (startPreflights). Off it does nothing, in shadow it only records, and it always fails open.
import assert from "node:assert/strict";
import test from "node:test";
import {
  APPROVAL_CONTEXTS,
  HISTORY_LIMIT,
  PREFLIGHT_LIMIT,
  candidateRef,
  dashboardTitle,
  initialState,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { preflightReport } from "../../../scripts/merge-queue/cli.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import * as eligibility from "../../../scripts/merge-queue/eligibility.mjs";
import { noVerdictCause, rotatedByClock } from "../../../scripts/merge-queue/preflight.mjs";
import {
  discoverBases,
  runShadowPreflights,
  withoutInvalidPreflight,
} from "../../../scripts/merge-queue/tick.mjs";
import {
  BASE0,
  GREEN,
  LINT_RED,
  STATIC,
  commentsOf,
  decided,
  entryOf,
  eventsOf,
  greenBase,
  harness,
  inFlightPrs,
  labeledAt,
  preflightRefs,
  queueLabelRemovals,
  report,
  runFields,
  said,
  seed,
  short,
  statsOf,
  store,
  testing,
  testingEntry,
} from "./helpers/preflight-fakes.mjs";
import { BASE, REPOSITORY, fakeSha } from "./helpers/tick-fakes.mjs";

// ───────────────────────────── the verdict ─────────────────────────────

test("a deterministic red on a green base takes the PR out: label, one comment, no batch", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  h.addPr(2);
  const entry = testing(h, 1);
  await store(h, { 1: entry, 2: decided(h, 2, "green") });
  const { ids } = report(h, entry, LINT_RED);
  h.gh.annotations.set(ids.Lint, [
    {
      path: "open-sse/a.ts",
      title: "boundary",
      message: "RATCHET FAIL: 775 > 774",
      level: "failure",
    },
  ]);
  await h.tick();

  const red = await entryOf(h, 1);
  assert.equal(red.status, "red");
  assert.equal(red.error, "RATCHET FAIL: 775 > 774");
  assert.deepEqual(
    red.failedChecks.map(({ name, conclusion }) => ({ name, conclusion })),
    [{ name: "Lint", conclusion: "failure" }]
  );
  assert.match(red.failedChecks[0].htmlUrl, /\/actions\/runs\/\d+\/job\/\d+$/);
  assert.equal(queueLabelRemovals(h, 1).length, 1);
  const key = `preflight-red:${short(entry.head)}:${short(BASE0)}`;
  const [comment] = commentsOf(h, 1, key);
  assert.ok(comment, "one comment under the key of the head and the base");
  assert.ok(
    comment.body.includes(`https://github.com/${REPOSITORY}/commit/${entry.candidateSha}/checks`),
    comment.body
  );
  assert.deepEqual(await inFlightPrs(h), [2], "the red PR is in no batch");
  const [event] = await eventsOf(h, "preflight-red");
  assert.equal(event.batchId, "pf1");
  assert.deepEqual(event.prs, [1]);
  assert.equal(event.sha, entry.candidateSha);
  assert.deepEqual(event.failedChecks, [{ name: "Lint", conclusion: "failure" }]);
  assert.equal(event.detail, `Lint; base ${short(BASE0)}`);
  assert.equal((await statsOf(h)).red, 1);
  assert.ok(!h.gh.branches.has(entry.candidateRef), "the ref of a decided entry is deleted");
  assert.deepEqual(validateState(await h.state()), []);
});

test("a verdict read twice comments once", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  report(h, entry, LINT_RED);
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "red");
  // The save after the verdict is lost, and the label removal with it: the next tick finds the
  // entry still testing and the label still there, and reads the same check runs.
  h.gh.pulls.get(1).labels.push(h.config.label);
  await store(h, { 1: testing(h, 1) });
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "red");
  const key = `preflight-red:${short(entry.head)}:${short(BASE0)}`;
  assert.equal(commentsOf(h, 1, key).length, 1);
  assert.equal(
    h.gh.writes.filter((w) => w.method === "commentOnce" && w.args[1] === key).length,
    2
  );
});

test("a red on a base without a green verdict removes no label", async () => {
  const h = harness(true);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  report(h, entry, LINT_RED);
  await h.tick();
  const stored = await entryOf(h, 1);
  const why = `base ${short(BASE0)} has no green verdict`;
  assert.equal(stored.status, "infra");
  assert.equal(stored.why, why);
  assert.equal(stored.attempt, 1, "no repeat");
  assert.equal(queueLabelRemovals(h, 1).length, 0);
  assert.deepEqual(h.gh.comments.get(1) ?? [], []);
  assert.deepEqual(await eventsOf(h, "preflight-red"), []);
  const [event] = await eventsOf(h, "preflight-infra");
  assert.deepEqual(
    { batchId: event.batchId, prs: event.prs, detail: event.detail },
    { batchId: "pf1", prs: [1], detail: why }
  );
  assert.deepEqual(await inFlightPrs(h), [1], "admitted without a verdict, in the same tick");
  assert.equal((await statsOf(h)).infra, 1);
  assert.equal((await h.state()).abandoned, undefined);
});

test("a lane PR red on a base without a green verdict keeps its label", async () => {
  const h = harness(true);
  h.addPr(1);
  h.addLane(1, h.config.lanes.hotfixLabel);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  report(h, entry, LINT_RED);
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "infra");
  assert.deepEqual(
    h.gh.writes.filter((w) => w.method === "removeLabel"),
    []
  );
  const state = await h.state();
  assert.deepEqual([state.inFlight.lane, state.inFlight.prs.map((pr) => pr.n)], ["hotfix", [1]]);
});

test("a failed job whose annotations could not be read is not red: the verdict waits", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  report(h, entry, LINT_RED);
  const read = h.gh.listCheckRunAnnotations;
  h.gh.listCheckRunAnnotations = async () => {
    throw new Error("GET annotations → 502");
  };
  const waiting = await h.tick();
  assert.equal((await entryOf(h, 1)).status, "testing");
  assert.equal(queueLabelRemovals(h, 1).length, 0);
  assert.deepEqual(await eventsOf(h, "preflight-red"), []);
  assert.ok(
    said(waiting, /pf1: no verdict yet \(Lint: annotations not read\)/),
    waiting.decisions.join("\n")
  );
  h.gh.listCheckRunAnnotations = read;
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "red");
});

test("a listed job without a check run waits for the push run to complete", async () => {
  const h = harness(true);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  const { run } = report(h, entry, { Lint: "success" }, { concluded: false });
  const waiting = await h.tick();
  assert.equal((await entryOf(h, 1)).status, "testing");
  assert.ok(
    said(waiting, /pf1: no verdict yet \(.*no check run yet\)/),
    waiting.decisions.join("\n")
  );
  Object.assign(run, { status: "completed", conclusion: "success" });
  await h.tick();
  // Ended without a verdict: the first time the run is abandoned and the head gets one repeat.
  const again = await entryOf(h, 1);
  assert.equal(again.attempt, 2);
  assert.notEqual(again.status, "infra");
  assert.equal(again.since, entry.since, "the wait counts from the first run");
});

test("no verdict within maxPendingMinutes admits the PR", async () => {
  const h = harness(true);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "testing");
  assert.deepEqual(await inFlightPrs(h), [], "held: preflight-pending");
  h.clock.advance(30);
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "testing", "at the limit: not yet");
  h.clock.advance(1);
  await h.tick();
  const admitted = await entryOf(h, 1);
  assert.equal(admitted.status, "infra");
  assert.equal(admitted.why, "no verdict within 30 min");
  const [event] = await eventsOf(h, "preflight-infra");
  assert.deepEqual(
    { batchId: event.batchId, prs: event.prs, detail: event.detail },
    { batchId: "pf1", prs: [1], detail: "no verdict within 30 min" }
  );
  const state = await h.state();
  assert.deepEqual(
    (state.abandoned ?? []).map((gone) => gone.candidateRef),
    [entry.candidateRef],
    "its run is cancelled by the next tick"
  );
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.ok(h.gh.pulls.get(1).labels.includes(h.config.label));
});

test("a green verdict holds on its own tip without a time limit", async () => {
  const h = harness(true);
  h.addPr(1);
  const old = "2026-11-01T08:00:00.000Z";
  const green = decided(h, 1, "green", { since: old, fields: { decidedAt: old } });
  await store(h, { 1: green });
  await h.tick();
  assert.deepEqual(await entryOf(h, 1), green);
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.equal((await statsOf(h)).expired, undefined);
});

// ───────────────────────────── entries and refs ─────────────────────────────

test("a preflight ref the state does not name is deleted", async () => {
  const h = harness(true);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  // The tick that pushed this one died before its save.
  const stray = candidateRef(BASE, "pf9", fakeSha("stray"));
  h.gh.branches.set(stray, fakeSha("stray"));
  await h.tick();
  assert.ok(!h.gh.branches.has(stray));
  assert.ok(h.gh.branches.has(entry.candidateRef), "the ref of a testing entry stays");
});

test("an unlabeled PR abandons its preflight", async () => {
  const h = harness(true);
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  const { run } = report(h, entry, { Lint: null }, { concluded: false });
  h.gh.pulls.get(1).labels = [];
  await h.tick();
  const state = await h.state();
  assert.equal(state.preflight, undefined);
  assert.deepEqual(
    state.abandoned.map((gone) => [gone.batchId, gone.candidateRef]),
    [["pf1", entry.candidateRef]]
  );
  assert.equal(state.preflightStats.abandoned, 1);
  await h.tick();
  assert.deepEqual(
    h.gh.writes.filter((w) => w.method === "cancelWorkflowRun").map((w) => w.args[0]),
    [run.id]
  );
  assert.ok(!h.gh.branches.has(entry.candidateRef));
  assert.equal((await h.state()).abandoned, undefined);
});

test("discovery keeps visiting the last preflight after its only PR loses the queue label", async () => {
  for (const enabled of ["shadow", true]) {
    const h = harness(enabled);
    h.addPr(1);
    const entry = testing(h, 1);
    await store(h, { 1: entry });
    const { run } = report(h, entry, { Lint: null }, { concluded: false });
    h.gh.issues.push({
      number: 1,
      title: dashboardTitle(BASE),
      labels: ["omni-queue-dashboard"],
      state: "open",
    });
    h.gh.pulls.get(1).labels = [];
    const expected = enabled === "shadow" ? [] : [BASE];
    assert.deepEqual(await discoverBases(h.deps), expected);
    h.gh.issues[0].state = "closed";
    h.gh.listDirectory = async () => [
      { type: "file", name: `${BASE}.json`, path: stateFilePath(BASE) },
    ];
    assert.deepEqual(await discoverBases(h.deps), expected, "also with a closed dashboard");
    if (enabled === "shadow") await h.observe({});
    else await h.tick();
    if (enabled === true) {
      assert.deepEqual(
        await discoverBases(h.deps),
        [BASE],
        "the abandoned run still needs cleanup"
      );
      await h.tick();
    } else {
      assert.deepEqual(h.world.upserts, []);
    }
    assert.equal(run.conclusion, "cancelled");
    assert.ok(!h.gh.branches.has(entry.candidateRef));
    assert.deepEqual(await discoverBases(h.deps), []);
  }
});

test("a PR in flight is not judged by the preflight rule before landing", async () => {
  const h = harness(true);
  h.addPr(1);
  await store(h, { 1: decided(h, 1, "green") });
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual(
    f.prs.map((pr) => pr.n),
    [1]
  );
  // Its verdict expired while the batch was tested: the entry waits for a new run.
  const { head, since, labeledAt: at } = runFields(h, 1);
  await store(h, { 1: { head, since, status: "queued", attempt: 1, labeledAt: at } });
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "land-rejected"),
    []
  );
  assert.deepEqual(
    state.history.filter((e) => e.type === "landed").map((e) => e.prs),
    [[1]]
  );
  assert.equal(state.preflight, undefined, "the entry of a landed PR goes");

  // Nor when a candidate is composed again out of PRs the queue already admitted: here the
  // segments of a bisection. #2..#4 have no verdict (a tick with the pre-admission off for one
  // tick admitted them); the red batch is cut in halves, each read again before it is composed.
  const g = harness(true);
  await greenBase(g);
  const greens = {};
  for (const n of [1, 2, 3, 4]) {
    g.addPr(n);
    greens[n] = decided(g, n, "green");
  }
  await store(g, greens);
  g.world.culprits.add(1);
  await g.tick();
  const root = (await g.state()).inFlight;
  assert.deepEqual(
    root.prs.map((pr) => pr.n),
    [1, 2, 3, 4]
  );
  await seed(g, (stored) => {
    for (const n of [2, 3, 4]) delete stored.preflight[n];
  });
  g.runCi(root.candidateSha);
  await g.tick();
  const bisecting = await g.state();
  const segments = bisecting.inFlight.bisect.segments.map((segment) => segment.map((pr) => pr.n));
  assert.deepEqual(segments, [
    [1, 2],
    [3, 4],
  ]);
  assert.deepEqual(
    bisecting.inFlight.prs.map((pr) => pr.n),
    [1, 2],
    "no PR the queue had admitted is withdrawn as preflight-pending"
  );
  assert.deepEqual(
    bisecting.history.filter((e) => e.type === "pr-dequeued"),
    []
  );
});

test("the tick hands the rule a log and the repository address only with enabled true", async () => {
  for (const enabled of ["absent", false, "shadow", true]) {
    const h = harness(enabled);
    h.addPr(1);
    const seen = [];
    const evaluate = h.modules.eligibility.evaluateEligibility;
    h.modules.eligibility.evaluateEligibility = (pr, ctx) => {
      seen.push(ctx);
      return evaluate(pr, ctx);
    };
    await h.ordinaryTick();
    assert.equal(seen.length, 1, String(enabled));
    const [ctx] = seen;
    if (enabled === true) {
      assert.equal(ctx.repoWeb, `https://github.com/${REPOSITORY}`);
      assert.equal(typeof ctx.note, "function");
      const before = h.logs.length;
      ctx.note("a line of the rule");
      assert.ok(h.logs.slice(before).some((line) => line.includes("a line of the rule")));
    } else {
      assert.deepEqual(Object.keys(ctx).sort(), [
        "baseSha",
        "config",
        "freezeIssues",
        "now",
        "state",
      ]);
      assert.equal(ctx.config, h.config, "the very config object, as before");
    }
  }
});

// ───────────────────────────── the counters ─────────────────────────────

test("shadow: a red head that lands counts as falseRed", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual(
    f.prs.map((pr) => pr.n),
    [1],
    "shadow holds nothing"
  );
  const entry = await testingEntry(h, 1);
  report(h, entry, LINT_RED);
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "red");
  const [event] = await eventsOf(h, "preflight-red");
  assert.equal(event.detail, `Lint; base ${short(BASE0)}; shadow: label kept, no comment`);
  assert.equal(queueLabelRemovals(h, 1).length, 0);
  assert.deepEqual(h.gh.comments.get(1) ?? [], []);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "landed").map((e) => e.prs),
    [[1]]
  );
  assert.equal(state.preflightStats.falseRed, 1);
  assert.equal(state.preflightStats.caught, 0);
});

test("shadow: a red head the queue dequeues as culprit counts as caught", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  h.world.culprits.add(1);
  await h.tick();
  const f = (await h.state()).inFlight;
  const entry = await testingEntry(h, 1);
  report(h, entry, LINT_RED);
  await h.tick();
  assert.equal((await entryOf(h, 1)).status, "red");
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "culprit-found").map((e) => e.prs),
    [[1]]
  );
  assert.equal(state.preflightStats.caught, 1);
  assert.equal(state.preflightStats.falseRed, 0);
});

test("a green head the queue blames on a job of preflight.checks counts as missed", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  h.world.culprits.add(1);
  h.world.culpritChecks.set(1, "Lint");
  await store(h, { 1: decided(h, 1, "green") });
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "culprit-found").map((e) => e.prs),
    [[1]]
  );
  assert.equal(state.preflightStats.missed, 1);
  assert.equal(state.preflightStats.caught, 0);
});

// ───────────────────────────── off, and failing open ─────────────────────────────

/**
 * Measured on the engine before the pre-admission was wired into the tick (commit 831bcb806244),
 * with this same scenario: what one run of it reads from and writes to GitHub.
 */
const BEFORE = Object.freeze({
  reads: {
    getFileContent: 5,
    listOpenPulls: 4,
    listIssues: 4,
    getPull: 36,
    listPullFileManifest: 36,
    listIssueTimeline: 36,
    listCommitStatuses: 36,
    listCheckRuns: 33,
    getBranchSha: 3,
    listMatchingBranches: 4,
    listWorkflowRuns: 1,
    listWorkflowRunJobs: 1,
    getBranchRules: 2,
  },
  writes: {
    createOrphanBranch: 1,
    putFileContent: 2,
    createCommitStatus: 1,
    removeLabel: 12,
    commentOnce: 6,
    deleteBranch: 1,
  },
  pushes: 2,
  stateKeys: [
    "base",
    "baseChecks",
    "batchWindow",
    "counters",
    "history",
    "inFlight",
    "paused",
    "shadow",
    "updatedAt",
    "version",
  ],
});

/** Twelve labeled PRs: a batch is composed, tested, landed, and the next one composed. */
async function offScenario(enabled) {
  const h = harness(enabled);
  h.config.inFlightSnapshot = "batch";
  for (let n = 1; n <= 12; n++) h.addPr(n);
  await h.tick();
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  await h.tick();
  await h.tick();
  const count = (list) =>
    list.reduce((acc, { method }) => ({ ...acc, [method]: (acc[method] ?? 0) + 1 }), {});
  return {
    reads: count(h.gh.reads),
    writes: count(h.gh.writes),
    calls: [...h.gh.reads, ...h.gh.writes].map(({ method, args }) => [method, args]),
    pushes: h.world.pushes,
    refs: preflightRefs(h),
    state: await h.state(),
  };
}

test("off: no ref, no request, no state field", async () => {
  const absent = await offScenario("absent");
  const off = await offScenario(false);
  for (const run of [absent, off]) {
    assert.deepEqual(run.reads, BEFORE.reads);
    assert.deepEqual(run.writes, BEFORE.writes);
    assert.equal(run.pushes.length, BEFORE.pushes);
    assert.deepEqual(run.refs, []);
    assert.deepEqual(Object.keys(run.state).sort(), BEFORE.stateKeys);
    assert.deepEqual(
      run.state.history.filter((e) => e.type.startsWith("preflight-")),
      []
    );
  }
  assert.deepEqual(off.calls, absent.calls);
  assert.deepEqual(off.pushes, absent.pushes);
  assert.deepEqual(off.state, absent.state);
});

test("turned off with entries stored: the runs are abandoned and the entries go", async () => {
  for (const enabled of [false, "absent"]) {
    const h = harness(enabled);
    h.addPr(1);
    h.addPr(2);
    const entry = testing(h, 1);
    const { run } = report(h, entry, { Lint: null }, { concluded: false });
    await store(h, { 1: entry, 2: decided(h, 2, "red") });
    await h.tick();
    const state = await h.state();
    assert.equal(state.preflight, undefined);
    assert.equal(state.preflightStats, undefined, "off counts nothing");
    assert.deepEqual(
      state.abandoned.map((gone) => gone.candidateRef),
      [entry.candidateRef]
    );
    assert.deepEqual(await inFlightPrs(h), [1, 2], "no rule holds or reds a PR");
    await h.tick();
    assert.deepEqual(
      h.gh.writes.filter((w) => w.method === "cancelWorkflowRun").map((w) => w.args[0]),
      [run.id]
    );
    assert.ok(!h.gh.branches.has(entry.candidateRef));
  }
});

test("an error in a preflight step does not stop the tick", async () => {
  const h = harness(true);
  h.addPr(1);
  h.addPr(2);
  // #1: a green on an older tip, old enough to expire, so the step reads the base tip.
  const old = "2026-11-13T09:00:00.000Z";
  const green = decided(h, 1, "green", { baseSha: fakeSha("older-tip"), since: old });
  await store(h, { 1: green });
  const read = h.gh.getBranchSha;
  let refused = 0;
  h.gh.getBranchSha = async (branch) => {
    if (branch === BASE && refused++ === 0) throw new Error("GET branch → 502");
    return read(branch);
  };
  const result = await h.tick();
  assert.equal(refused > 0, true);
  assert.ok(
    said(
      result,
      /preflight: reading the verdicts failed \(GET branch → 502\); the pre-admission is off for this tick/
    ),
    result.decisions.join("\n")
  );
  // As with the feature off for this tick: #2 has no verdict and is not held.
  assert.deepEqual(await inFlightPrs(h), [1, 2]);
  assert.deepEqual(await entryOf(h, 1), green, "nothing was decided by the failed step");
  assert.deepEqual(validateState(await h.state()), []);
});

test("preflight fields the validator refuses never reach the save", () => {
  const state = initialState(BASE, "2026-11-13T12:00:00.000Z");
  assert.deepEqual(withoutInvalidPreflight(state), { state, refused: [] });
  const entry = { head: "a".repeat(40), since: state.updatedAt, status: "queued", attempt: 1 };
  const valid = { ...state, preflight: { 7: entry } };
  assert.equal(withoutInvalidPreflight(valid).state, valid);
  assert.deepEqual(withoutInvalidPreflight(valid).refused, []);
  const stats = { since: "not a date", started: 1 };
  const bad = { ...state, preflight: { 7: { ...entry, head: "short" } }, preflightStats: stats };
  const guarded = withoutInvalidPreflight(bad);
  assert.deepEqual(guarded.refused, [
    "preflight[7].head",
    "preflightStats.since",
    "preflightStats.green",
  ]);
  assert.equal(guarded.state.preflight, undefined);
  assert.equal(guarded.state.preflightStats, undefined);
  assert.deepEqual(validateState(guarded.state), []);
  assert.deepEqual({ ...guarded.state, preflight: bad.preflight, preflightStats: stats }, bad);
  // One entry too many: the whole map is refused, so it goes.
  const many = Object.fromEntries(
    Array.from({ length: PREFLIGHT_LIMIT + 1 }, (_, i) => [String(i + 1), entry])
  );
  assert.deepEqual(withoutInvalidPreflight({ ...state, preflight: many }).refused, ["preflight"]);
});

// ───────────────────────────── starting a run ─────────────────────────────

const pfPushes = (h) => h.world.pushes.filter((push) => /\/pf\d+/.test(push.ref));
const pfComposed = (h) => h.world.composeCalls.filter((call) => call.batchId.startsWith("pf"));
const statusOf = async (h, n) => (await entryOf(h, n))?.status;
const statuses = async (h, numbers) => Promise.all(numbers.map((n) => statusOf(h, n)));
/** PR #n gets the queue label again, now. */
function relabel(h, n) {
  const pull = h.gh.pulls.get(n);
  if (!pull.labels.includes(h.config.label)) pull.labels.push(h.config.label);
  const at = h.clock.now();
  h.gh.timelines
    .get(n)
    .push({ event: "labeled", actor: "diegosouzapw", label: h.config.label, createdAt: at });
  return at;
}

test("a labeled PR with no other reason is composed alone on the tip as pf<N>, then batched on a green", async () => {
  const h = harness(true);
  h.addPr(1);
  const now = h.clock.now();
  await h.tick();
  const entry = await entryOf(h, 1);
  const [push] = pfPushes(h);
  assert.deepEqual(entry, {
    head: h.gh.pulls.get(1).headSha,
    since: now,
    status: "testing",
    attempt: 1,
    labeledAt: labeledAt(1),
    batchId: "pf1",
    candidateRef: candidateRef(BASE, "pf1", push.sha),
    candidateSha: push.sha,
    baseSha: BASE0,
    startedAt: now,
  });
  assert.deepEqual(pfPushes(h), [{ ref: entry.candidateRef, sha: entry.candidateSha }]);
  assert.deepEqual(pfComposed(h), [{ base: BASE, baseSha: BASE0, prs: [1], batchId: "pf1" }]);
  const waiting = await h.state();
  assert.equal(waiting.inFlight, null, "held until the verdict");
  assert.deepEqual(
    [...waiting.history, ...(waiting.preflightEvents ?? [])].filter((e) =>
      /preflight|batch-started/.test(e.type)
    ),
    []
  );
  assert.equal(waiting.preflightStats.started, 1);
  report(h, entry, GREEN);
  await h.tick();
  assert.equal(await statusOf(h, 1), "green");
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.equal((await statsOf(h)).green, 1);
  assert.deepEqual(preflightRefs(h), [], "the ref of the decided run is gone");
});

test("a new head drops the verdict and starts a new run", async () => {
  const h = harness(true);
  h.addPr(1);
  await h.tick();
  const first = await entryOf(h, 1);
  assert.equal(first.status, "testing");
  h.gh.pulls.get(1).headSha = fakeSha("head-1-again");
  await h.tick();
  const second = await entryOf(h, 1);
  assert.equal(second.head, fakeSha("head-1-again"));
  assert.equal(second.status, "testing");
  assert.notEqual(second.candidateSha, first.candidateSha);
  const state = await h.state();
  assert.deepEqual(
    state.abandoned.map((gone) => gone.candidateRef),
    [first.candidateRef]
  );
  assert.equal(state.preflightStats.abandoned, 1);
  assert.equal(state.preflightStats.started, 2);
  // A decided verdict goes the same way: it was about the other head.
  report(h, second, GREEN);
  await h.tick();
  assert.deepEqual(await inFlightPrs(h), [1]);
  const g = harness(true);
  g.addPr(2);
  await store(g, { 2: decided(g, 2, "green") });
  g.gh.pulls.get(2).headSha = fakeSha("head-2-again");
  await g.tick();
  assert.equal((await entryOf(g, 2)).head, fakeSha("head-2-again"));
  assert.equal(await statusOf(g, 2), "testing");
  assert.deepEqual(await inFlightPrs(g), []);
});

test("a green verdict on an older tip admits until maxAgeMinutes, then a new run starts", async () => {
  const older = fakeSha("older-tip");
  // 60 minutes after the tip was read: still admitted.
  const h = harness(true);
  h.addPr(1);
  const green = decided(h, 1, "green", { baseSha: older });
  await store(h, { 1: green });
  h.clock.advance(60);
  await h.tick();
  assert.deepEqual(await entryOf(h, 1), green);
  assert.deepEqual(await inFlightPrs(h), [1]);
  // One minute more: the PR waits for a run on the current tip.
  const g = harness(true);
  g.addPr(1);
  await store(g, { 1: decided(g, 1, "green", { baseSha: older }) });
  g.clock.advance(61);
  const now = g.clock.now();
  await g.tick();
  const again = await entryOf(g, 1);
  assert.deepEqual(
    [again.status, again.baseSha, again.since, again.attempt],
    ["testing", BASE0, now, 1]
  );
  assert.deepEqual(await inFlightPrs(g), []);
  assert.equal((await statsOf(g)).expired, 1);
});

test("an infra outcome repeats once, then the PR enters a batch with its label", async () => {
  const h = harness(true);
  h.addPr(1);
  await h.tick();
  const first = await entryOf(h, 1);
  report(h, first, { Lint: "cancelled", [STATIC]: "success" });
  await h.tick();
  const repeat = await entryOf(h, 1);
  assert.deepEqual(
    [repeat.status, repeat.attempt, repeat.batchId, repeat.since],
    ["testing", 2, "pf1-r1", first.since]
  );
  assert.equal(repeat.candidateRef, candidateRef(BASE, "pf1-r1", repeat.candidateSha));
  assert.deepEqual(
    (await h.state()).abandoned.map((gone) => gone.candidateRef),
    [first.candidateRef]
  );
  assert.deepEqual(await eventsOf(h, "preflight-infra"), [], "the first one is not final");
  assert.deepEqual(await inFlightPrs(h), []);
  report(h, repeat, { Lint: "cancelled", [STATIC]: "success" });
  await h.tick();
  const admitted = await entryOf(h, 1);
  assert.deepEqual([admitted.status, admitted.why], ["infra", "Lint: cancelled"]);
  const [event] = await eventsOf(h, "preflight-infra");
  assert.deepEqual(
    { batchId: event.batchId, prs: event.prs, detail: event.detail },
    { batchId: "pf1-r1", prs: [1], detail: "Lint: cancelled" }
  );
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.equal(queueLabelRemovals(h, 1).length, 0);
  assert.ok(h.gh.pulls.get(1).labels.includes(h.config.label));
  assert.deepEqual(await eventsOf(h, "preflight-red"), []);
});

test("a queued entry counts toward maxPendingMinutes too", async () => {
  const h = harness(true, { concurrency: 1 });
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2]), ["testing", "queued"]);
  h.clock.advance(31);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2]), ["infra", "infra"]);
  const events = await eventsOf(h, "preflight-infra");
  assert.deepEqual(
    events.map((e) => [e.prs, e.batchId, e.detail]),
    [
      [[1], "pf1", "no verdict within 30 min"],
      [[2], undefined, "no verdict within 30 min"],
    ]
  );
  assert.deepEqual(await inFlightPrs(h), [1, 2]);
});

test("at most concurrency preflights test at once, oldest first", async () => {
  const h = harness(true, { concurrency: 2 });
  for (const n of [3, 4, 5]) h.addPr(n);
  await h.tick();
  assert.deepEqual(await statuses(h, [3, 4, 5]), ["testing", "testing", "queued"]);
  h.clock.advance(5);
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2, 3, 4, 5]), [
    "queued",
    "queued",
    "testing",
    "testing",
    "queued",
  ]);
  assert.equal(preflightRefs(h).length, 2);
  // A slot frees: #5 waited longer than #1 and #2.
  report(h, await entryOf(h, 3), GREEN);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2, 3, 4, 5]), [
    "queued",
    "queued",
    "green",
    "testing",
    "testing",
  ]);
  assert.equal(preflightRefs(h).length, 2);
  assert.equal((await statsOf(h)).started, 3);
});

test("replacement preflights never exceed concurrency on the remote, even during a tick", async () => {
  const h = harness(true, { concurrency: 4 });
  for (let n = 1; n <= 8; n++) h.addPr(n);
  await h.tick();
  for (let n = 1; n <= 4; n++) report(h, await testingEntry(h, n), GREEN);
  const simultaneous = [];
  const push = h.modules.compose.pushCandidate;
  h.modules.compose.pushCandidate = (input) => {
    const result = push(input);
    simultaneous.push(preflightRefs(h).length);
    return result;
  };
  const remove = h.gh.deleteBranch;
  h.gh.deleteBranch = async () => {}; // A deletion acknowledged by the transport left the ref.
  await h.tick();
  assert.equal(pfPushes(h).length, 4, "no replacement while the old ref still exists");
  h.gh.deleteBranch = remove;
  await h.tick();
  assert.equal(pfPushes(h).length, 8);
  assert.equal(Math.max(...simultaneous), 4);
});

test("a deterministic preflight verdict cancels a CI run whose other job is still running", async () => {
  for (const enabled of [true, "shadow"]) {
    const h = harness(enabled);
    await greenBase(h);
    h.addPr(1);
    const entry = testing(h, 1);
    await store(h, { 1: entry });
    const { run } = report(h, entry, { Lint: null, [STATIC]: "failure" }, { concluded: false });
    await h.tick();
    assert.equal(await statusOf(h, 1), "red");
    await h.tick();
    assert.equal(run.conclusion, "cancelled", String(enabled));
    assert.ok(!h.gh.branches.has(entry.candidateRef));
  }
});

test("a lane PR takes the next free slot", async () => {
  // "full": every labeled PR is read on every tick. "batch" (shipped): with #9 in flight the
  // tick is lean and reads only as many more PRs as slots are free, so the lane PR must be the
  // one it reads. Without the lane rule a lean tick takes the PRs without an entry in an order
  // that turns with the clock (preflight.rotatedByClock), which on some clocks puts #3 first by
  // itself: the "batch" half runs on several clocks, and at least one of them would read another
  // PR first.
  const runs = [["full", 0], ...[0, 1, 2, 3, 4, 5].map((seconds) => ["batch", seconds])];
  const firstByClockAlone = [];
  for (const [snapshot, seconds] of runs) {
    const h = harness(true, { concurrency: 1 });
    h.config.inFlightSnapshot = snapshot;
    h.addPr(9);
    await store(h, { 9: decided(h, 9, "green") });
    await h.tick();
    assert.deepEqual(await inFlightPrs(h), [9]);
    // Three PRs arrive while #9 is tested; #3 is a hotfix, labeled last.
    for (const n of [1, 2, 3]) h.addPr(n);
    h.addLane(3, h.config.lanes.hotfixLabel);
    h.clock.advance(seconds / 60);
    if (snapshot === "batch") firstByClockAlone.push(rotatedByClock([1, 2, 3], h.clock.now())[0]);
    await h.tick();
    assert.deepEqual(
      await statuses(h, [1, 2, 3]),
      snapshot === "full" ? ["queued", "queued", "testing"] : [undefined, undefined, "testing"],
      `${snapshot}, ${seconds} s`
    );
    assert.equal((await entryOf(h, 3)).batchId, "pf3");
  }
  assert.ok(
    firstByClockAlone.some((n) => n !== 3),
    `on one of these clocks the turning order alone reads another PR first: ${firstByClockAlone}`
  );
});

test("on a lean tick a lane PR is read before an older wait, hotfix before base repair", async () => {
  const h = harness(true, { concurrency: 1 });
  h.config.inFlightSnapshot = "batch";
  h.addPr(9);
  await store(h, { 9: decided(h, 9, "green") });
  await h.tick();
  for (const n of [1, 2, 3]) h.addPr(n);
  h.addLane(2, h.config.lanes.baseRepairLabel);
  h.addLane(3, h.config.lanes.hotfixLabel);
  // #1 waits for a slot since ten minutes, the two lane PRs since five.
  const queued = (n, minutesAgo) => {
    const { head, labeledAt: at } = runFields(h, n);
    const since = new Date(Date.parse(h.clock.now()) - minutesAgo * 60_000).toISOString();
    return { head, since, status: "queued", attempt: 1, labeledAt: at };
  };
  await store(h, { 1: queued(1, 10), 2: queued(2, 5), 3: queued(3, 5) });
  const readBy = async () => {
    h.gh.reads.length = 0;
    await h.tick();
    return h.gh.reads.filter((r) => r.method === "getPull").map((r) => r.args[0]);
  };
  assert.deepEqual((await readBy()).sort(), [3, 9]);
  assert.deepEqual(await statuses(h, [1, 2, 3]), ["queued", "queued", "testing"]);
  // The hotfix has its verdict: the base repair is next, still ahead of the older wait.
  report(h, await entryOf(h, 3), GREEN);
  assert.deepEqual((await readBy()).sort(), [2, 9]);
  assert.deepEqual(await statuses(h, [1, 2, 3]), ["queued", "testing", "green"]);
});

test("a lean tick says which PRs it read for a slot and which of them started", async () => {
  const h = harness(true, { concurrency: 2 });
  h.config.inFlightSnapshot = "batch";
  h.addPr(9);
  await store(h, { 9: decided(h, 9, "green") });
  const composing = await h.tick();
  assert.deepEqual(await inFlightPrs(h), [9]);
  assert.ok(!said(composing, /lean tick/), "a tick that reads every labeled PR has no such line");
  const leanLines = (result) => result.decisions.filter((line) => /lean tick/.test(line));
  // Two PRs arrive while #9 is tested: #1 still waits for its own PR gates, #2 is ready.
  h.addPr(1);
  h.addPr(2);
  h.world.prGates.set(1, "pending");
  assert.deepEqual(leanLines(await h.tick()), [
    "preflight: lean tick read #1, #2 for a slot; started #2",
  ]);
  assert.deepEqual(await statuses(h, [1, 2]), [undefined, "testing"]);
  // One slot is left: #1 is read again, and still cannot start.
  assert.deepEqual(leanLines(await h.tick()), [
    "preflight: lean tick read #1 for a slot; started none",
  ]);
  // No slot is free: nothing is read for one, and the line says so.
  h.config.preflight.concurrency = 1;
  assert.deepEqual(leanLines(await h.tick()), [
    "preflight: lean tick read none for a slot; started none",
  ]);
  // Off: the same ticks say nothing of the pre-admission.
  for (const enabled of [false, "absent"]) {
    const off = harness(enabled);
    off.config.inFlightSnapshot = "batch";
    off.addPr(9);
    await off.tick();
    off.addPr(1);
    off.addPr(2);
    const lean = await off.tick();
    assert.deepEqual(await inFlightPrs(off), [9]);
    assert.ok(!said(lean, /preflight/i), lean.decisions.join("\n"));
  }
});

test("a lane PR composed while testing abandons its preflight", async () => {
  const h = harness(true, { concurrency: 1 });
  h.addPr(9);
  await store(h, { 9: decided(h, 9, "green") });
  await h.tick();
  const first = (await h.state()).inFlight;
  h.addPr(3);
  h.addLane(3, h.config.lanes.hotfixLabel);
  await h.tick();
  const entry = await entryOf(h, 3);
  assert.equal(entry.status, "testing");
  const { run } = report(h, entry, { Lint: null }, { concluded: false });
  // #9 lands; the hotfix is composed at once, without waiting for its verdict.
  h.runCi(first.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual([state.inFlight.lane, state.inFlight.prs.map((pr) => pr.n)], ["hotfix", [3]]);
  assert.equal(state.preflight?.[3], undefined);
  assert.deepEqual(
    state.abandoned.map((gone) => gone.candidateRef),
    [entry.candidateRef]
  );
  assert.equal(state.preflightStats.abandoned, 1);
  await h.tick();
  assert.deepEqual(
    h.gh.writes.filter((w) => w.method === "cancelWorkflowRun").map((w) => w.args[0]),
    [run.id]
  );
  assert.equal((await h.state()).preflight?.[3], undefined, "no new run while it is in flight");
});

test("a PR with any other reason gets no preflight ref", async () => {
  for (const enabled of [true, "shadow"]) {
    const h = harness(enabled);
    // #1 carries a blocking label, #2 needs protected-approved, #3 waits for its own PR gates.
    for (const n of [1, 2, 3]) h.addPr(n);
    h.gh.pulls.get(1).labels.push(h.config.blockLabels[0]);
    h.world.protectedPrs.add(2);
    h.world.prGates.set(3, "pending");
    await h.tick();
    await h.tick();
    assert.equal((await h.state()).preflight, undefined, String(enabled));
    assert.deepEqual(pfComposed(h), []);
    assert.deepEqual(preflightRefs(h), []);
    // The other reason goes: now it is "eligible but for the preflight".
    h.world.prGates.set(3, "success");
    await h.tick();
    assert.equal(await statusOf(h, 3), "testing", String(enabled));
    assert.deepEqual(Object.keys((await h.state()).preflight), ["3"]);
  }
});

test("a composition that leaves the PR out starts nothing", async () => {
  const h = harness(true);
  h.addPr(1);
  h.addPr(2);
  h.world.baseConflicts.add(1);
  h.world.alreadyInBase.add(2);
  await h.tick();
  assert.deepEqual(pfPushes(h), []);
  assert.deepEqual(preflightRefs(h), []);
  const state = await h.state();
  assert.deepEqual(state.preflightEvents ?? [], []);
  assert.equal(state.preflightStats, undefined, "no run started, nothing counted");
  assert.deepEqual(
    h.gh.writes.filter((w) => w.method === "removeLabel"),
    []
  );
  // The PR is not held by a verdict that cannot come: the rules that own the case decide.
  await h.tick();
  const after = await h.state();
  assert.deepEqual(
    after.history.filter((e) => e.type === "pr-dequeued").map((e) => [e.prs, e.detail]),
    [
      [[1], "base-conflict"],
      [[2], "already-in-base"],
    ]
  );
  assert.deepEqual(pfPushes(h), []);
});

test("a new label after a red starts a new run", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  await h.tick();
  const first = await entryOf(h, 1);
  report(h, first, LINT_RED);
  await h.tick();
  assert.equal(await statusOf(h, 1), "red");
  assert.equal(queueLabelRemovals(h, 1).length, 1);
  await h.tick();
  assert.equal(await statusOf(h, 1), "red", "the red stays while the PR has no label");
  h.clock.advance(20);
  // A real composition is a new commit (its committer date). The fake composes the same SHA
  // again, so the results of the red run are taken off it here.
  h.gh.checkRuns.delete(first.candidateSha);
  const at = relabel(h, 1);
  await h.tick();
  const again = await entryOf(h, 1);
  assert.deepEqual(
    [again.status, again.attempt, again.since, again.labeledAt, again.afterRed],
    ["testing", 1, at, at, true]
  );
  assert.equal(again.failedChecks, undefined, "no field of the red run");
  assert.equal(queueLabelRemovals(h, 1).length, 1, "the new label is not removed");
  // The new run passes: the red was wrong.
  report(h, again, GREEN);
  await h.tick();
  const green = await entryOf(h, 1);
  assert.equal(green.status, "green");
  assert.equal(green.afterRed, undefined);
  assert.equal((await statsOf(h)).falseRed, 1);
  assert.deepEqual(await inFlightPrs(h), [1]);
});

test("a paused base starts no preflight", async () => {
  const h = harness(true);
  h.addPr(1);
  await h.tick();
  const entry = await entryOf(h, 1);
  await h.tick({ action: "pause", reason: "maintenance" });
  h.addPr(2);
  report(h, entry, GREEN);
  await h.tick();
  assert.equal(await statusOf(h, 1), "green", "a running one is still read");
  assert.equal(await entryOf(h, 2), undefined);
  assert.equal(pfPushes(h).length, 1);
  await h.tick({ action: "resume", reason: "done" });
  assert.equal(await statusOf(h, 2), "testing");
});

test("a dry run starts no preflight", async () => {
  const h = harness(true);
  h.addPr(1);
  await h.tick({ action: "dry-run" });
  assert.deepEqual(pfPushes(h), []);
  assert.deepEqual(pfComposed(h), []);
  assert.deepEqual(preflightRefs(h), []);
});

test("preflights leave batchSeq, ciRuns, redBatches and batchWindow unchanged", async () => {
  const h = harness(true);
  await greenBase(h);
  h.addPr(1);
  h.addPr(2);
  const before = await h.state();
  await h.tick();
  const testingBoth = await h.state();
  assert.deepEqual(await statuses(h, [1, 2]), ["testing", "testing"]);
  assert.deepEqual(testingBoth.counters, before.counters);
  assert.equal(testingBoth.batchWindow, before.batchWindow);
  for (const field of ["inFlight", "round", "stack"]) {
    assert.deepEqual(testingBoth[field] ?? null, before[field] ?? null, field);
  }
  report(h, await entryOf(h, 1), LINT_RED);
  report(h, await entryOf(h, 2), GREEN);
  await h.tick();
  const after = await h.state();
  assert.deepEqual(await statuses(h, [1, 2]), ["red", "green"]);
  // One batch, of the green PR: the only thing the counters saw.
  assert.deepEqual([after.inFlight.batchId, after.inFlight.prs.map((pr) => pr.n)], ["b1", [2]]);
  const { batchSeq, ciRuns, redBatches, bisections, culprits } = after.counters;
  const zero = (v) => v ?? 0;
  assert.deepEqual(
    [batchSeq, ciRuns, zero(redBatches), zero(bisections), zero(culprits)],
    [1, 1, 0, 0, 0]
  );
  assert.equal(after.batchWindow, before.batchWindow);
  assert.deepEqual(
    after.history.filter((e) => e.type === "batch-started").map((e) => e.batchId),
    ["b1"]
  );
});

test("a preflight commit never gets a land status", async () => {
  const h = harness(true);
  await greenBase(h);
  for (const n of [1, 2, 3]) h.addPr(n);
  await h.tick();
  const shas = new Set(pfPushes(h).map((push) => push.sha));
  assert.equal(shas.size, 3);
  for (const n of [1, 2]) report(h, await entryOf(h, n), GREEN);
  report(h, await entryOf(h, 3), LINT_RED);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.ok(!shas.has(f.candidateSha), "the batch is another commit than any preflight");
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "landed").map((e) => e.prs),
    [[1, 2]]
  );
  const statusWrites = h.gh.writes.filter((w) => w.method === "createCommitStatus");
  assert.ok(statusWrites.length > 0, "the batch got its land status");
  for (const { args } of statusWrites) assert.ok(!shas.has(args[0]), JSON.stringify(args));
  for (const land of h.world.lands) assert.ok(!shas.has(land.candidateSha ?? land.sha));
});

// ───────────────────────────── waits that cannot run ─────────────────────────────

test("a queued entry whose PR is in a candidate is dropped, not timed out", async () => {
  // Shadow, one slot: the three PRs are batched at once; #1 gets the slot, #2 and #3 would wait
  // for one while they are tested in the batch, and then run out their hold bound.
  const h = harness("shadow", { concurrency: 1 });
  await greenBase(h);
  for (const n of [1, 2, 3]) h.addPr(n);
  await h.tick();
  assert.deepEqual(await inFlightPrs(h), [1, 2, 3]);
  assert.deepEqual(await statuses(h, [1, 2, 3]), ["testing", undefined, undefined]);
  assert.equal((await statsOf(h)).abandoned, 2);
  report(h, await entryOf(h, 1), GREEN);
  await h.tick();
  h.clock.advance(35);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2, 3]), ["green", undefined, undefined]);
  assert.deepEqual(
    await eventsOf(h, "preflight-infra"),
    [],
    "no event for a wait that could not run"
  );
  const stats = await statsOf(h);
  assert.deepEqual([stats.started, stats.green, stats.abandoned, stats.infra], [1, 1, 2, 0]);
  // A testing entry of a PR in the batch keeps running: its verdict is what shadow measures.
  assert.equal(pfPushes(h).length, 1);
  assert.equal((await h.state()).abandoned, undefined, "no run was cancelled");
});

test("a lane PR composed as a link of a chain drops its preflight", async () => {
  const h = harness(true, { concurrency: 2 });
  h.config.parallel = { prefixes: 1, stacked: 2 };
  // #9 is in flight and #8 is the link stacked on it: the chain is full.
  h.addPr(9);
  await store(h, { 9: decided(h, 9, "green") });
  await h.tick();
  const first = (await h.state()).inFlight;
  h.addPr(8);
  await store(h, { 8: decided(h, 8, "green") });
  await h.tick();
  assert.deepEqual(
    (await h.state()).stack.map((link) => link.prs.map((pr) => pr.n)),
    [[8]]
  );
  // A hotfix arrives: it waits for the chain, and its preflight uses that wait.
  h.addPr(3);
  h.addLane(3, h.config.lanes.hotfixLabel);
  await h.tick();
  const entry = await entryOf(h, 3);
  assert.equal(entry.status, "testing");
  const { run } = report(h, entry, { Lint: null }, { concluded: false });
  // #9 lands, #8 is the candidate in flight now, and the hotfix is stacked on it as a link.
  h.runCi(first.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.stack.map((link) => [link.lane, link.prs.map((pr) => pr.n)]),
    [["hotfix", [3]]]
  );
  assert.equal(state.preflight?.[3], undefined, "its candidate is its verdict now");
  assert.ok(state.abandoned.some((gone) => gone.candidateRef === entry.candidateRef));
  assert.equal(state.preflightStats.abandoned, 1);
  await h.tick();
  assert.ok(
    h.gh.writes.some((w) => w.method === "cancelWorkflowRun" && w.args[0] === run.id),
    "its run is cancelled"
  );
});

test("a pause does not run queued entries out into preflight-infra events", async () => {
  const h = harness(true, { concurrency: 1 });
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  assert.deepEqual(await statuses(h, [1, 2]), ["testing", "queued"]);
  await h.tick({ action: "pause", reason: "maintenance" });
  assert.deepEqual(
    await statuses(h, [1, 2]),
    ["testing", undefined],
    "nothing starts under a pause"
  );
  h.clock.advance(40);
  await h.tick();
  // The run of #1 had its 30 minutes and gave no verdict: that one is a real outcome.
  assert.deepEqual(await statuses(h, [1, 2]), ["infra", undefined]);
  assert.deepEqual(
    (await eventsOf(h, "preflight-infra")).map((e) => e.prs),
    [[1]]
  );
  const now = h.clock.now();
  await h.tick({ action: "resume", reason: "done" });
  // After the resume #2 starts its wait anew: it is not admitted without a verdict.
  const fresh = await entryOf(h, 2);
  assert.deepEqual([fresh.status, fresh.since], ["testing", now]);
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.deepEqual(
    (await eventsOf(h, "preflight-infra")).map((e) => e.prs),
    [[1]]
  );
  assert.equal((await statsOf(h)).abandoned ?? 0, 0, "a wait dropped by a pause is not counted");
});

// ───────────────────────────── shadow ─────────────────────────────

for (const due of [false, true]) {
  test(
    due
      ? "a shadow 429 cannot suppress a due stack read"
      : "a shadow 429 cannot block the ordinary tick",
    async () => {
      const scenario = async (enabled) => {
        const h = harness(false);
        h.config.inFlightSnapshot = "batch";
        h.config.parallel = { prefixes: 1, stacked: 2, ...(due ? { stackReadMinutes: 5 } : {}) };
        h.addPr(1);
        await h.tick();
        h.addPr(2);
        h.addPr(3);
        const entry = enabled ? testing(h, 3) : runFields(h, 3);
        h.config.preflight.enabled = enabled;
        if (enabled) await store(h, { 3: entry });
        if (due) h.clock.advance(6);
        const requests = [];
        const client = createGitHubClient({
          token: "test-token",
          repository: REPOSITORY,
          sharedRateLimitPause: true,
          maxRetries: 0,
          sleep: async () => {},
          fetchImpl: async (url) => {
            const path = new URL(url).pathname;
            requests.push(path.split(`/repos/${REPOSITORY}`)[1]);
            return path.endsWith(`/commits/${entry.candidateSha}/check-runs`)
              ? new Response("{}", { status: 429, headers: { "Retry-After": due ? "1" : "180" } })
              : Response.json([]);
          },
        });
        const list = h.gh.listOpenPulls;
        const checks = h.gh.listCheckRuns;
        h.gh.listOpenPulls = async (options) => {
          await client.listOpenPulls(options);
          return list(options);
        };
        h.gh.listCheckRuns = (sha, ...args) =>
          sha === entry.candidateSha ? client.listCheckRuns(sha, ...args) : checks(sha, ...args);
        h.gh.rateLimitHits = client.rateLimitHits;
        const result = await h.ordinaryTick();
        const ordinary = requests.length;
        if (enabled === "shadow") await h.observe();
        return {
          requests,
          ordinary,
          stack: result.state.stack,
          fullReadAt: result.state.lastFullReadAt,
        };
      };
      const off = await scenario(false);
      const shadow = await scenario("shadow");
      assert.deepEqual(shadow.stack, off.stack);
      assert.equal(shadow.fullReadAt, off.fullReadAt);
      if (due) assert.ok(off.stack?.length, "the due full read extends the stack");
      assert.deepEqual(shadow.requests.slice(0, shadow.ordinary), off.requests);
      assert.match(shadow.requests[off.requests.length], /\/pulls$/);
      assert.match(shadow.requests[off.requests.length + 1], /\/commits\/.*\/check-runs$/);
    }
  );
}

test("shadow save failure preserves the ordinary save and tick result", async () => {
  const h = harness("shadow");
  h.addPr(1);
  const before = h.clock.now();
  const save = h.store.save;
  const writes = [];
  h.store.save = async (...args) => {
    writes.push(args[3]);
    if (args[3].startsWith("omni-queue: preflight")) return { ok: false, conflict: true };
    return save(...args);
  };
  const tick = await h.tick();
  assert.deepEqual(writes, [`omni-queue: tick ${BASE}`, `omni-queue: preflight ${BASE}`]);
  assert.equal(tick.state.updatedAt, before);
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.equal(tick.state.preflight, undefined);
  assert.equal(await entryOf(h, 1), undefined);
  assert.match(tick.decisions.join("\n"), /state .* changed during preflight/);
});

test("deferred shadow work sends no preflight requests before the ordinary ticks of both bases", async () => {
  const h = harness("shadow");
  const other = "release/v1.0.0";
  h.gh.branches.set(other, BASE0);
  h.addPr(1);
  h.addPr(2, { base: other });
  await h.ordinaryTick();
  await h.ordinaryTick({ base: other });
  assert.deepEqual(pfPushes(h), []);
  assert.deepEqual(await inFlightPrs(h), [1]);
  assert.deepEqual(
    (await h.store.load(other)).state.inFlight.prs.map(({ n }) => n),
    [2]
  );
  assert.ok(h.gh.reads.every(({ args }) => !JSON.stringify(args).includes("/pf")));
  await h.observe({});
  assert.equal(pfPushes(h).length, 2);
});

test("shadow events preserve ordinary history and the saved heartbeat", async () => {
  const h = harness("shadow");
  h.config.inFlightSnapshot = "batch";
  await greenBase(h);
  h.addPr(1);
  await h.tick();
  const entry = await testingEntry(h, 1);
  const { state, version } = await h.store.load(BASE);
  const history = Array.from({ length: HISTORY_LIMIT }, (_, i) => ({
    at: h.clock.now(),
    type: "error",
    detail: `record ${i}`,
  }));
  const preflightEvents = history.map((event) => ({ ...event, type: "preflight-infra" }));
  await h.store.save(BASE, { ...state, history, preflightEvents }, version, "seed: history");
  h.clock.advance(1);
  report(h, entry, LINT_RED);
  const { state: after } = await h.tick();
  assert.equal(after.updatedAt, state.updatedAt);
  assert.deepEqual(
    after.history.filter(({ type }) => type === "error"),
    history
  );
  assert.deepEqual(after.history, history);
  assert.equal(after.preflightEvents.at(-1).type, "preflight-red");
  assert.deepEqual(after.preflightEvents.slice(0, -1), preflightEvents.slice(1));
});

test("lean preflight slot reads leave a PR conflicting with the old tip for the ordinary tick", async () => {
  for (const enabled of [false, "shadow", true]) {
    const h = harness(false);
    h.config.inFlightSnapshot = "batch";
    h.config.localConflictCheck = true;
    h.addPr(1);
    await h.tick();
    const flight = (await h.state()).inFlight;
    h.config.preflight.enabled = enabled;
    h.addPr(2);
    Object.assign(h.gh.pulls.get(2), { mergeable: false, mergeableState: "dirty" });
    h.world.localMerges.set(2, "conflict");
    if (enabled === true) await store(h, { 1: decided(h, 1, "green") });
    const slotTick = await h.tick();
    assert.equal(queueLabelRemovals(h, 2).length, 0, String(enabled));
    assert.deepEqual(h.gh.comments.get(2) ?? [], [], String(enabled));
    assert.equal(slotTick.state.conflictChecked, undefined, String(enabled));
    assert.equal(await entryOf(h, 2), undefined, "the conflicting PR cannot start a preflight");
    h.runCi(flight.candidateSha);
    h.world.localMerges.set(2, "clean");
    await h.tick();
    // Active preflight can hold the PR once the ordinary tick reads it on the new tip.
    if (enabled === true) {
      report(h, await testingEntry(h, 2), GREEN);
      await h.tick();
    }
    assert.deepEqual(await inFlightPrs(h), [2], String(enabled));
  }
});

test("shipped config: shadow records a verdict on lean ticks with the same queue output as off", async () => {
  const scenario = async (enabled) => {
    const h = harness(enabled, { mode: "live" });
    const shipped = loadConfig();
    Object.assign(h.config, shipped, { preflight: { ...shipped.preflight, enabled } });
    Object.assign(h.modules.eligibility, eligibility);
    assert.equal(h.config.inFlightSnapshot, "batch");
    const add = (n) => {
      const head = h.addPr(n);
      h.gh.compares.set(head, { files: ["src/example.ts"], mergeBase: BASE0 });
      h.gh.statuses.set(head, [
        {
          context: APPROVAL_CONTEXTS.queue,
          state: "success",
          creator: `${shipped.appSlug}[bot]`,
          description: `approved by @${shipped.approvers[0]}`,
          createdAt: h.clock.now(),
        },
      ]);
    };
    add(1);
    const ordinaryRequests = [];
    const trace = [];
    for (const stream of [h.gh.reads, h.gh.writes]) {
      const push = stream.push.bind(stream);
      stream.push = (...requests) => {
        trace.push(...requests);
        return push(...requests);
      };
    }
    const tick = async () => {
      const start = trace.length;
      const result = await h.ordinaryTick();
      ordinaryRequests.push(
        trace.slice(start).map(({ method, args }) => {
          // The CAS blob SHA includes shadow's saved fields. Compare every other request field.
          if (method === "putFileContent") {
            const { sha, ...options } = args[1];
            return { method, args: [args[0], options] };
          }
          return { method, args };
        })
      );
      if (enabled === "shadow") await h.observe();
      return result;
    };
    const first = await tick();
    const flight = first.state.inFlight;
    assert.ok(flight, first.decisions.join("\n"));
    add(2);
    h.world.renders.length = 0;
    await tick();
    assert.equal(h.world.renders[0].queueKept, true, "the ordinary snapshot is lean");
    if (enabled) {
      const entry = await testingEntry(h, 2);
      assert.ok(pfPushes(h).some((push) => push.ref === entry.candidateRef));
      report(h, entry, GREEN);
    }
    await tick();
    if (enabled) assert.equal(await statusOf(h, 2), "green");
    h.clock.advance(shipped.parallel.stackReadMinutes);
    await tick();
    const { inFlight, stack } = await h.state();
    assert.equal(stack?.[0]?.prs[0]?.n, 2, "the ordinary full read extends the stack");
    return {
      ordinaryRequests,
      batches: h.world.pushes.filter(({ ref }) => !/\/pf\d/.test(ref)),
      inFlight,
      stack,
      labels: [...h.gh.pulls].map(([n, pr]) => [n, pr.labels]),
      actions: h.gh.writes.filter(({ method }) => ["removeLabel", "commentOnce"].includes(method)),
    };
  };
  assert.deepEqual(await scenario("shadow"), await scenario(false));
});

/** Six PRs: a batch is composed, tested and landed; in shadow the preflights report in between. */
async function shadowScenario(enabled) {
  const h = harness(enabled);
  await greenBase(h);
  for (let n = 1; n <= 6; n++) h.addPr(n);
  await h.tick();
  const f = (await h.state()).inFlight;
  const recorded = [];
  for (let n = 1; n <= 6; n++) {
    const entry = await entryOf(h, n);
    if (entry) report(h, entry, n === 2 ? LINT_RED : GREEN);
  }
  await h.tick();
  for (let n = 1; n <= 6; n++) recorded.push(await statusOf(h, n));
  const stats = await statsOf(h);
  h.runCi(f.candidateSha);
  await h.tick();
  await h.tick();
  const state = await h.state();
  // Not compared: the saves of the state (shadow stores its entries) and the preflight refs.
  const stateWrite = (w) => ["putFileContent", "createOrphanBranch"].includes(w.method);
  const own = (w) => !stateWrite(w) && !(w.method === "deleteBranch" && /\/pf\d+/.test(w.args[0]));
  return {
    recorded,
    stats,
    batch: f.prs.map((pr) => pr.n),
    writes: h.gh.writes.filter(own).map(({ method, args }) => [method, args]),
    lands: h.world.lands,
    history: state.history,
    state: {
      ...state,
      history: null,
      preflight: null,
      preflightStats: null,
      preflightEvents: null,
      updatedAt: null,
    },
    preflightEvents: state.preflightEvents ?? [],
  };
}

test("shadow: the verdict is recorded, eligibility and the batch are the same as with off", async () => {
  const off = await shadowScenario(false);
  const shadow = await shadowScenario("shadow");
  assert.deepEqual(shadow.batch, off.batch);
  assert.deepEqual(shadow.writes, off.writes, "same labels, comments, statuses and candidate refs");
  assert.deepEqual(shadow.lands, off.lands);
  assert.deepEqual(shadow.history, off.history);
  assert.deepEqual(shadow.state, off.state);
  // What shadow recorded on top.
  assert.deepEqual(off.recorded, Array(6).fill(undefined));
  assert.deepEqual(shadow.recorded.slice(0, 4), ["green", "red", "green", "green"]);
  assert.equal(shadow.stats.started >= 4, true);
  assert.deepEqual([shadow.stats.red, shadow.stats.green >= 3], [1, true]);
  assert.deepEqual(
    shadow.preflightEvents.map((e) => [e.type, e.prs, e.detail]),
    [["preflight-red", [2], `Lint; base ${short(BASE0)}; shadow: label kept, no comment`]]
  );
  assert.deepEqual(off.preflightEvents, []);
});

test("the queue's own shadow mode: a red is a would-dequeue, the label stays", async () => {
  const h = harness(true, { mode: "shadow" });
  await greenBase(h);
  h.addPr(1);
  await h.tick();
  report(h, await entryOf(h, 1), LINT_RED);
  await h.tick();
  assert.equal(await statusOf(h, 1), "red");
  assert.deepEqual(
    h.gh.writes.filter((w) => ["removeLabel", "commentOnce"].includes(w.method)),
    []
  );
  const state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "would-dequeue").map((e) => [e.prs, e.detail]),
    [[[1], "preflight-red"]]
  );
  const [event] = state.preflightEvents.filter((e) => e.type === "preflight-red");
  assert.equal(event.detail, `Lint; base ${short(BASE0)}; shadow: label kept, no comment`);
  assert.equal(state.inFlight, null, "a red head is not batched");
});

// ───────────────────────────── limits ─────────────────────────────

test("the entry limit is never reached", async () => {
  // 199 stale reds (open PRs whose label went) fill the map; 60 labeled PRs arrive.
  const h = harness(true);
  const stale = {};
  for (let n = 1; n < PREFLIGHT_LIMIT; n++) {
    h.addPr(n, { labeled: false });
    const decidedAt = new Date(Date.parse("2026-11-12T00:00:00.000Z") + n * 60_000).toISOString();
    stale[n] = decided(h, n, "red", { fields: { decidedAt } });
  }
  await store(h, stale);
  for (let n = 301; n <= 360; n++) h.addPr(n);
  await h.tick();
  const state = await h.state();
  const kept = Object.keys(state.preflight).map(Number);
  assert.equal(kept.length < PREFLIGHT_LIMIT, true, `${kept.length} entries`);
  assert.deepEqual(validateState(state), []);
  for (let n = 301; n <= 360; n++) assert.ok(state.preflight[n], `#${n} has an entry`);
  // The oldest decided entries made the room.
  const reds = kept.filter((n) => n < PREFLIGHT_LIMIT);
  assert.equal(Math.min(...reds), PREFLIGHT_LIMIT - reds.length);
  // Nothing decided to drop: no new entry at the limit, and the tick still saves.
  const g = harness(true);
  for (let n = 1; n <= PREFLIGHT_LIMIT + 30; n++) g.addPr(n);
  await g.tick();
  const full = await g.state();
  assert.equal(Object.keys(full.preflight).length, PREFLIGHT_LIMIT - 1);
  assert.deepEqual(validateState(full), []);
});

test("an error while a preflight starts does not stop the tick", async () => {
  const h = harness(true);
  h.addPr(1);
  h.addPr(2);
  await store(h, { 2: decided(h, 2, "green") });
  // The fetch of the tip and the heads fails for the preflights (the batch of #2 has its own).
  const fetch = h.modules.compose.fetchInputs;
  h.modules.compose.fetchInputs = (input) => {
    if (input.prs.some((pr) => pr.n === 1)) throw new Error("git fetch failed (exit 128)");
    return fetch(input);
  };
  const result = await h.tick();
  assert.ok(
    said(result, /preflight: starting the runs failed \(git fetch failed \(exit 128\)\)/),
    result.decisions.join("\n")
  );
  assert.deepEqual(await inFlightPrs(h), [2], "the batch of this tick is composed as always");
  assert.equal(await statusOf(h, 1), "queued");
  assert.deepEqual(preflightRefs(h), []);
  h.modules.compose.fetchInputs = fetch;
  await h.tick();
  assert.equal(await statusOf(h, 1), "testing");
});

test("a start that throws for one PR does not hold the others", async () => {
  for (const failing of ["compose", "push"]) {
    const h = harness(true);
    h.addPr(1);
    h.addPr(2);
    const { composeCandidate, pushCandidate } = h.modules.compose;
    if (failing === "compose") {
      h.modules.compose.composeCandidate = (input) => {
        if (input.batchId === "pf1") throw new Error("git merge-tree failed\n(exit 128)");
        return composeCandidate(input);
      };
    } else {
      h.modules.compose.pushCandidate = (input) => {
        if (/\/pf1-/.test(input.ref)) throw new Error("push declined:\n  ruleset");
        return pushCandidate(input);
      };
    }
    const why =
      failing === "compose"
        ? "could not start: git merge-tree failed (exit 128)"
        : "could not start: push declined: ruleset";
    const result = await h.tick();
    assert.ok(!said(result, /starting the runs failed/), result.decisions.join("\n"));
    // #1 is not held by a run that cannot start; #2 starts in the same tick.
    const failed = await entryOf(h, 1);
    assert.deepEqual([failed.status, failed.why], ["infra", why], failing);
    assert.equal(await statusOf(h, 2), "testing", failing);
    assert.deepEqual(
      preflightRefs(h).map((ref) =>
        ref
          .replace(/-[0-9a-f]{12}$/, "")
          .split("/")
          .at(-1)
      ),
      ["pf2"]
    );
    const events = await eventsOf(h, "preflight-infra");
    assert.deepEqual(
      events.map((e) => [e.prs, e.batchId, e.detail]),
      [[[1], undefined, why]]
    );
    const stats = await statsOf(h);
    assert.deepEqual([stats.started, stats.infra], [1, 1]);
    assert.deepEqual(validateState(await h.state()), []);
    // The next tick admits #1 as it would without the pre-admission, with its label.
    await h.tick();
    assert.deepEqual(await inFlightPrs(h), [1], failing);
    assert.equal(queueLabelRemovals(h, 1).length, 0);
  }
});

// ───────────────────── a red and the queue's own outcome, in either order ─────────────────────

/** The lines of the CLI report (cli.preflightReport) that name a red, for the stored state. */
const redLines = async (h) =>
  preflightReport({ base: BASE, state: await h.state(), config: h.config }).filter((line) =>
    line.includes("→")
  );
/** The red line of PR #1's first run (event `event`), as the report prints it, ending with `outcome`. */
const redLineOf = (entry, event, outcome) =>
  `  ${event.at.slice(0, 16).replace("T", " ")}Z  #1 pf1  head ${short(entry.head)}  commit ${short(entry.candidateSha)}  ` +
  `base ${short(BASE0)}  Lint  →  ${outcome}`;

test("a red read in the tick of the landing counts as a false red, and the report says it landed", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const flight = (await h.state()).inFlight;
  assert.deepEqual(await inFlightPrs(h), [1, 2]);
  const entry = await testingEntry(h, 1);
  // The candidate's CI and the preflight of #1 both end before the next tick.
  h.runCi(flight.candidateSha);
  report(h, entry, LINT_RED);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    [...state.history, ...state.preflightEvents]
      .filter((e) => ["landed", "preflight-red"].includes(e.type))
      .map((e) => e.type),
    ["landed", "preflight-red"],
    "the tick lands first and reads the preflight after"
  );
  const stats = await statsOf(h);
  assert.deepEqual([stats.red, stats.falseRed, stats.caught], [1, 1, 0]);
  const [event] = await eventsOf(h, "preflight-red");
  assert.equal(event.head, entry.head);
  assert.equal(event.outcome, "landed");
  assert.deepEqual(await redLines(h), [redLineOf(entry, event, `landed in ${flight.batchId}`)]);
  assert.deepEqual(validateState(state), []);
  // The entry goes with the landed PR; the line does not need it.
  await h.tick();
  assert.equal(await entryOf(h, 1), undefined);
  assert.deepEqual(await redLines(h), [redLineOf(entry, event, `landed in ${flight.batchId}`)]);
  assert.equal((await statsOf(h)).falseRed, 1, "counted once");
});

test("a red read in the tick of the blame counts as caught, and the report names the batch", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  h.world.culprits.add(1);
  await h.tick();
  const flight = (await h.state()).inFlight;
  assert.deepEqual(await inFlightPrs(h), [1]);
  const entry = await testingEntry(h, 1);
  report(h, entry, LINT_RED);
  h.runCi(flight.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    [...state.history, ...state.preflightEvents]
      .filter((e) => ["culprit-found", "preflight-red"].includes(e.type))
      .map((e) => e.type),
    ["culprit-found", "preflight-red"]
  );
  const stats = await statsOf(h);
  assert.deepEqual([stats.red, stats.falseRed, stats.caught], [1, 0, 1]);
  const [event] = await eventsOf(h, "preflight-red");
  assert.equal(event.head, entry.head);
  assert.equal(event.outcome, "culprit-found");
  assert.deepEqual(await redLines(h), [redLineOf(entry, event, `culprit in ${flight.batchId}`)]);
  await h.tick();
  assert.equal((await statsOf(h)).caught, 1, "counted once");
});

test("a red that lands one tick later is a false red, and its line keeps head and commit once the entry is gone", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  await h.tick();
  const flight = (await h.state()).inFlight;
  const entry = await testingEntry(h, 1);
  report(h, entry, LINT_RED);
  await h.tick();
  const [event] = await eventsOf(h, "preflight-red");
  assert.equal(event.head, entry.head);
  assert.equal(event.outcome, undefined, "nothing was decided about the head in that tick");
  assert.deepEqual([(await statsOf(h)).red, (await statsOf(h)).falseRed], [1, 0]);
  assert.deepEqual(await redLines(h), [redLineOf(entry, event, "open")]);
  h.runCi(flight.candidateSha);
  await h.tick();
  assert.equal((await statsOf(h)).falseRed, 1);
  await h.tick();
  assert.equal(await entryOf(h, 1), undefined, "the entry of a landed PR goes");
  assert.deepEqual(await redLines(h), [redLineOf(entry, event, `landed in ${flight.batchId}`)]);
  assert.equal((await statsOf(h)).falseRed, 1, "counted once");
});

// ───────────────────── admitted without a verdict: the tick's reasons and the report ─────────────────────

test("every reason the tick writes for a PR admitted without a verdict is a cause the report counts as that cause", async () => {
  /** The report's line of the stored entries by cause, for the state a tick left. */
  const byCause = async (h) =>
    preflightReport({ base: BASE, state: await h.state(), config: h.config }).find((line) =>
      line.startsWith("  without a verdict, by cause: ")
    );
  const expected = (counts) =>
    "  without a verdict, by cause: " +
    [
      ["could not start", ""],
      ["not composable on the tip", " (no event, not counted)"],
      ["no verdict in time", ""],
      ["red on a base without a green verdict", ""],
      ["run ended without a verdict", ""],
    ]
      .map(([label, note]) => `${label} ${counts[label] ?? 0}${note}`)
      .join(" · ");
  const whyOf = async (h, n) => (await entryOf(h, n)).why;

  // The push of the run throws.
  let h = harness(true);
  h.addPr(1);
  const { pushCandidate } = h.modules.compose;
  h.modules.compose.pushCandidate = (input) => {
    if (/\/pf1-/.test(input.ref)) throw new Error("push declined");
    return pushCandidate(input);
  };
  await h.tick();
  assert.equal(noVerdictCause(await whyOf(h, 1)), "could-not-start");
  assert.equal(await byCause(h), expected({ "could not start": 1 }));

  // The composition leaves the PR out: a conflict with the tip, a head already in the base.
  h = harness(true);
  h.addPr(1);
  h.addPr(2);
  h.world.baseConflicts.add(1);
  h.world.alreadyInBase.add(2);
  await h.tick();
  for (const n of [1, 2]) assert.equal(noVerdictCause(await whyOf(h, n)), "not-composable");
  assert.equal(await byCause(h), expected({ "not composable on the tip": 2 }));

  // No verdict within maxPendingMinutes.
  h = harness(true);
  h.addPr(1);
  await store(h, { 1: testing(h, 1) });
  h.clock.advance(31);
  await h.tick();
  assert.equal(noVerdictCause(await whyOf(h, 1)), "in-time");
  assert.equal(await byCause(h), expected({ "no verdict in time": 1 }));

  // A red on a base that has no green verdict.
  h = harness(true);
  h.addPr(1);
  let entry = testing(h, 1);
  await store(h, { 1: entry });
  report(h, entry, LINT_RED);
  await h.tick();
  assert.equal(noVerdictCause(await whyOf(h, 1)), "base-not-green");
  assert.equal(await byCause(h), expected({ "red on a base without a green verdict": 1 }));

  // A run that ends without a verdict, twice.
  h = harness(true);
  h.addPr(1);
  await h.tick();
  report(h, await entryOf(h, 1), { Lint: "cancelled", [STATIC]: "success" });
  await h.tick();
  entry = await entryOf(h, 1);
  assert.equal(entry.attempt, 2);
  report(h, entry, { Lint: "cancelled", [STATIC]: "success" });
  await h.tick();
  assert.equal(noVerdictCause(await whyOf(h, 1)), "run-outcome");
  assert.equal(await byCause(h), expected({ "run ended without a verdict": 1 }));
});

test("ordinary shadow tick leaves all observation to the separate phase", async () => {
  const h = harness("shadow");
  h.addPr(1);
  await h.ordinaryTick();
  assert.deepEqual(pfPushes(h), []);
  assert.equal((await h.state()).preflight, undefined);
});

test("shadow visits an unlabeled base with a ref left by a lost CAS and cancels before deletion", async () => {
  const h = harness("shadow");
  h.addPr(1);
  const save = h.store.save;
  h.store.save = async (...args) =>
    args[3].startsWith("omni-queue: preflight") ? { ok: false, conflict: true } : save(...args);
  await h.ordinaryTick();
  await h.observe();
  const [push] = pfPushes(h);
  assert.ok(push, "push succeeded before losing the state save");
  assert.equal(await entryOf(h, 1), undefined);
  const { run } = report(
    h,
    { candidateRef: push.ref, candidateSha: push.sha },
    { Lint: null },
    { concluded: false }
  );
  h.gh.pulls.get(1).labels = [];
  h.gh.reads.length = 0;
  await runShadowPreflights(h.deps);
  assert.equal(run.conclusion, "cancelled");
  assert.equal(h.gh.branches.has(push.ref), false);
  assert.equal(
    h.gh.reads.filter(
      ({ method, args }) => method === "listMatchingBranches" && args[0] === "omni-queue/"
    ).length,
    1
  );
  const { writes } = h.gh;
  assert.ok(
    writes.findIndex(({ method, args }) => method === "cancelWorkflowRun" && args[0] === run.id) <
      writes.findIndex(({ method, args }) => method === "deleteBranch" && args[0] === push.ref)
  );
});

test("off discovers a base whose only remaining work is stored preflight cleanup", async () => {
  const h = harness(false);
  h.addPr(1, { labeled: false });
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  const { run } = report(h, entry, { Lint: null }, { concluded: false });
  h.gh.listDirectory = async () => [
    { type: "file", name: "state.json", path: stateFilePath(BASE) },
  ];
  const cleanup = new Set();
  assert.deepEqual(await discoverBases(h.deps, { cleanup }), [BASE]);
  assert.ok(cleanup.has(BASE));
  await h.ordinaryTick({ cleanupOffPreflights: cleanup.has(BASE) });
  assert.deepEqual(h.world.upserts, [], "cleanup alone does not publish a dashboard");
  assert.equal(run.conclusion, "cancelled");
  assert.equal(h.gh.branches.has(entry.candidateRef), false);
  assert.equal((await h.state()).preflight, undefined);
});

test("a refused shadow cancellation retains its ref and retries before deletion", async () => {
  const h = harness("shadow");
  h.addPr(1);
  const entry = testing(h, 1);
  await store(h, { 1: entry });
  const { run } = report(h, entry, GREEN, { concluded: false });
  const cancel = h.gh.cancelWorkflowRun;
  h.gh.cancelWorkflowRun = async () => {
    throw new Error("cancel → 502");
  };
  const observe = () => h.observe();
  await observe();
  assert.equal(run.status, "in_progress");
  assert.equal(
    h.gh.branches.has(entry.candidateRef),
    true,
    "the next phase must still be able to find the run"
  );
  h.gh.cancelWorkflowRun = cancel;
  await observe();
  assert.equal(run.conclusion, "cancelled");
  assert.equal(h.gh.branches.has(entry.candidateRef), false);
});

test("shadow quota guard gates all work below 30% and permits it at 30%", async () => {
  for (const remaining of [299, 300]) {
    const h = harness("shadow");
    h.addPr(1);
    const entry = testing(h, 1);
    await store(h, { 1: entry });
    report(h, entry, GREEN);
    const calls = h.gh.reads.length + h.gh.writes.length;
    h.gh.coreRateLimit = async () => {
      assert.equal(h.gh.reads.length + h.gh.writes.length, calls, "quota is the first request");
      return { limit: 1000, remaining };
    };
    await h.observe();
    assert.equal(h.gh.reads.length + h.gh.writes.length === calls, remaining < 300);
    assert.equal(await statusOf(h, 1), remaining < 300 ? "testing" : "green");
  }
});

test("shadow stops at Retry-After and saves only the verdicts it had read", async () => {
  const h = harness("shadow");
  for (const n of [1, 2, 3]) h.addPr(n);
  const entries = Object.fromEntries([1, 2, 3].map((n) => [n, testing(h, n)]));
  await store(h, entries);
  report(h, entries[1], GREEN);
  const requests = [];
  const waits = [];
  const client = createGitHubClient({
    token: "test-token",
    repository: REPOSITORY,
    stopOnRateLimit: true,
    sleep: async (ms) => waits.push(ms),
    fetchImpl: async (url) => {
      const { pathname } = new URL(url);
      requests.push(pathname);
      if (pathname === "/rate_limit")
        return Response.json({ resources: { core: { limit: 1000, remaining: 500 } } });
      return Response.json({}, { status: 503, headers: { "Retry-After": "10" } });
    },
  });
  h.gh.coreRateLimit = client.coreRateLimit;
  const read = h.gh.listCheckRuns;
  h.gh.listCheckRuns = (sha) =>
    sha === entries[2].candidateSha ? client.listCheckRuns(sha) : read(sha);
  const result = await h.observe();
  assert.equal(result.limited, true);
  assert.deepEqual(requests, [
    "/rate_limit",
    `/repos/${REPOSITORY}/commits/${entries[2].candidateSha}/check-runs`,
  ]);
  assert.deepEqual(waits, []);
  assert.deepEqual(await statuses(h, [1, 2, 3]), ["green", "testing", "testing"]);
  assert.ok(
    !h.gh.reads.some(
      ({ method, args }) => method === "listCheckRuns" && args[0] === entries[3].candidateSha
    )
  );
});

test("a shadow CAS that wins mid-tick does not make the ordinary tick recompose", async () => {
  const h = harness("shadow");
  await greenBase(h);
  h.addPr(1);
  const save = h.store.save;
  const event = { at: h.clock.now(), type: "preflight-infra", detail: "earlier observation" };
  h.store.save = async (base, next, version, message, options) => {
    h.store.save = save;
    const { state } = await h.store.load(base);
    assert.equal(
      (
        await save(base, { ...state, preflightEvents: [event] }, version, "omni-queue: preflight", {
          preserveUpdatedAt: true,
        })
      ).ok,
      true
    );
    return save(base, next, version, message, options);
  };
  const { state } = await h.ordinaryTick();
  assert.equal(h.world.pushes.length, 1);
  assert.deepEqual(
    state.inFlight.prs.map(({ n }) => n),
    [1]
  );
  assert.deepEqual(state.preflightEvents, [event]);
});
