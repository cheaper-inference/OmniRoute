// omni-queue tick: the pre-admission (config.preflight). A labeled PR is composed alone on the base
// tip under "pf<N>" and tested by the static jobs before it may enter a batch: the tick reads the
// verdict (readPreflights), applies it through the eligibility rule and starts the next runs
// (startPreflights). Off it does nothing, in shadow it only records, and it always fails open.
import assert from "node:assert/strict";
import test from "node:test";
import {
  PREFLIGHT_LIMIT,
  candidateRef,
  commentMarker,
  initialState,
  preflightIdFor,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { withoutInvalidPreflight } from "../../../scripts/merge-queue/tick.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const STATIC = "Candidate Pre-flight (static)";
const CHECKS = ["Lint", STATIC];
const BASE0 = fakeSha("base-0");
const GREEN = { Lint: "success", [STATIC]: "success" };
const LINT_RED = { Lint: "failure", [STATIC]: "success" };
const short = (sha) => sha.slice(0, 12);

/** A queue with config.preflight `enabled` (false, "shadow", true; "absent" = no block at all). */
function harness(enabled, { mode = "live", ...preflight } = {}) {
  const h = createHarness({ mode });
  if (enabled !== "absent") {
    h.config.preflight = {
      enabled,
      checks: [...CHECKS],
      maxAgeMinutes: 60,
      maxPendingMinutes: 30,
      concurrency: 4,
      ...preflight,
    };
  }
  return h;
}

async function seed(h, change) {
  const { state, version } = await h.store.load(BASE);
  change(state);
  assert.equal((await h.store.save(BASE, state, version, "seed")).ok, true);
}

/** The base tip `sha` has a green verdict (the landed candidate that made it). */
const greenBase = (h, sha = h.gh.branches.get(BASE)) =>
  seed(h, (state) => {
    state.baseChecks = [
      {
        baseSha: sha,
        ref: candidateRef(BASE, "b0", sha),
        status: "green",
        startedAt: "2026-11-13T10:30:00.000Z",
        signatures: [],
      },
    ];
  });

/** When h.addPr(n) applied the queue label. */
const labeledAt = (n) =>
  new Date(Date.parse("2026-11-13T11:00:00.000Z") + n * 60_000).toISOString();

/** The fields of a run of PR #n's preflight on `baseSha`, as the tick stores them. */
function runFields(
  h,
  n,
  { attempt = 1, baseSha = h.gh.branches.get(BASE), since = h.clock.now() } = {}
) {
  const batchId = preflightIdFor(n, attempt);
  const candidateSha = fakeSha(`preflight|${n}|${attempt}|${baseSha}`);
  return {
    head: h.gh.pulls.get(n).headSha,
    since,
    attempt,
    labeledAt: labeledAt(n),
    batchId,
    candidateRef: candidateRef(BASE, batchId, candidateSha),
    candidateSha,
    baseSha,
    startedAt: since,
  };
}
/** A `testing` entry of PR #n whose ref is on the fake origin. */
function testing(h, n, options) {
  const entry = { ...runFields(h, n, options), status: "testing" };
  h.gh.branches.set(entry.candidateRef, entry.candidateSha);
  return entry;
}
/** A decided entry (green, red, infra) of PR #n: its ref is gone. */
const decided = (h, n, status, extra = {}) => ({
  ...runFields(h, n, extra),
  status,
  decidedAt: h.clock.now(),
  ...extra.fields,
});
const store = (h, entries) =>
  seed(h, (state) => {
    state.preflight = { ...(state.preflight ?? {}), ...entries };
  });

/**
 * The CI of preflight run `entry` reports: one check run per name of `results` (name →
 * conclusion, null = still running) in the suite of a push run of its ref, completed unless
 * `concluded` is false. Returns {ids: name → check run id, run: the workflow run}.
 */
function report(h, entry, results = GREEN, { concluded = true } = {}) {
  const failed = Object.values(results).some((c) => c !== null && c !== "success");
  const checkSuiteId = h.workflowRun(entry.candidateSha, {
    headBranch: entry.candidateRef,
    status: concluded ? "completed" : "in_progress",
    conclusion: concluded ? (failed ? "failure" : "success") : null,
  });
  const run = h.gh.workflowRuns.at(-1);
  const at = h.clock.now();
  const ids = {};
  const list = h.gh.checkRuns.get(entry.candidateSha) ?? [];
  for (const [name, conclusion] of Object.entries(results)) {
    const id = h.world.runSeq++;
    ids[name] = id;
    list.push({
      id,
      name,
      status: conclusion === null ? "in_progress" : "completed",
      conclusion,
      startedAt: at,
      completedAt: conclusion === null ? null : at,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${run.id}/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
    });
  }
  h.gh.checkRuns.set(entry.candidateSha, list);
  return { ids, run };
}

const entryOf = async (h, n) => (await h.state()).preflight?.[String(n)];
const eventsOf = async (h, type) => (await h.state()).history.filter((e) => e.type === type);
const statsOf = async (h) => (await h.state()).preflightStats ?? {};
const inFlightPrs = async (h) => ((await h.state()).inFlight?.prs ?? []).map((pr) => pr.n);
const queueLabelRemovals = (h, n) =>
  h.gh.writes.filter(
    (w) => w.method === "removeLabel" && w.args[0] === n && w.args[1] === h.config.label
  );
const commentsOf = (h, n, key) =>
  (h.gh.comments.get(n) ?? []).filter((c) => c.body.includes(commentMarker(key)));
const preflightRefs = (h) =>
  [...h.gh.branches.keys()].filter((name) => /\/pf\d+(-r\d)?-[0-9a-f]{12}$/.test(name));
const said = (result, pattern) => result.decisions.some((line) => pattern.test(line));

/** PR #n's stored `testing` entry, or one seeded for it when the tick started none. */
async function testingEntry(h, n) {
  const stored = await entryOf(h, n);
  if (stored?.status === "testing") return stored;
  const entry = testing(h, n);
  await store(h, { [n]: entry });
  return entry;
}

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
