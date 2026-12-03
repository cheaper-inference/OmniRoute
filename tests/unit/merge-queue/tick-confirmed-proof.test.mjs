// config.confirmedRetryProof (off by default): the M11 verdict "confirmed" of a unit shard (every
// failed test failed twice in its job, scripts/ci/run-tests-with-retry.mjs) is accepted as proof.
// Seen live on 2026-12-02: b169 (#21825, #21463) was red on Unit Tests (7/16), confirmed, so M11
// skipped its re-run; #21825 alone went green and landed (b170); the queue still ran #21463 alone
// (b171), red, then re-ran its failed jobs (~17.5 min), red again with the same confirmed verdict,
// before it dequeued #21463. With the option on, the confirmed red counts as an elimination proof
// like a config.deterministicChecks red (#21463 is blamed right after b170 lands), and a candidate
// of one PR red with that verdict is dequeued without the re-run. Off, or left out: today's path.
// The cost it accepts: both runs of a confirmed verdict shared one runner, so a fault of that
// runner can blame an innocent PR (last test). Measured on 30/11–02/12: n = 3 confirmed verdicts,
// k = 0 contradicted, all of them ONE real failure; turning it on needs n >= 20 and the owner's OK.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { DEFAULT_CONFIG_PATH, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { candidateRef, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const BASE0 = fakeSha("base-0");
const UNIT = "Unit Tests (7/16)";
const INNOCENT = 21825;
const CULPRIT = 21463;
const SKIPPED = "re-run skipped: deterministic failure in Unit Tests";

const ofType = (state, type) => state.history.filter((e) => e.type === type);
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);
const logReads = (h) => h.gh.reads.filter((r) => r.method === "readJobLogTail");
/** The reads of a retry verdict (confirmedRetryFailures, probeDeterministic): no byte budget, unlike
 * the suspects' reads of the same logs. */
const verdictReads = (h) => logReads(h).filter((r) => !Object.hasOwn(r.args[1] ?? {}, "maxBytes"));
/** The job ids of the root candidate (the first one pushed). */
const rootJobs = (h) => new Set((h.gh.checkRuns.get(h.world.pushes[0].sha) ?? []).map((r) => r.id));
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);
/** The PR sets the queue composed, in order (one entry per candidate pushed). */
const composed = (h) =>
  h.world.pushes.map(({ sha }) => h.world.compositions.get(sha).prs.join(","));
const culprits = (state) => ofType(state, "culprit-found").flatMap((e) => e.prs);
const eliminated = (state) =>
  ofType(state, "culprit-found")
    .filter((e) => /by elimination/.test(e.detail ?? ""))
    .flatMap((e) => e.prs);
/** The history without its clock: what happened, in order. */
const story = (state) =>
  state.history.map((e) => [e.type, e.batchId ?? null, e.prs ?? null, e.detail ?? null]);

const FAILED_TWICE = {
  path: ".github",
  title: "Test failed twice",
  message: "tests/unit/news-feed-contract.test.ts › a",
  level: "failure",
};
const resultOf = (verdict) => ({
  retried: true,
  exitCode: 1,
  failedFiles: ["tests/unit/news-feed-contract.test.ts"],
  verdict,
  failedTwice: [{ file: "tests/unit/news-feed-contract.test.ts", name: "a", line: 3, column: 1 }],
  passedOnRetry: [],
  failedOnRetryOnly: [],
  unproven: [],
});
const logOf = (verdict) =>
  [
    "2026-12-02T13:49:30.0000000Z ##[error]tests/unit/news-feed-contract.test.ts › a",
    "2026-12-02T13:50:00.0000000Z [test-retry] result: " + JSON.stringify(resultOf(verdict)),
    "##[error]Process completed with exit code 1.",
  ].join("\n");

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

/**
 * A live harness on a green base, flaky re-runs on, rounds of 3 prefixes with elimination (the
 * shipped parallel block), Lint deterministic, Unit Tests confirmed-retry. `proof` =
 * config.confirmedRetryProof (left out when undefined). `prs` queued one minute apart; each
 * of `failing` ([n, job]) fails that job whenever a candidate holds it.
 */
async function queued(
  prs,
  failing,
  { proof, confirmedRetryChecks = ["Unit Tests"], elimination = true, flakyReruns = 1 } = {}
) {
  const h = createHarness({ mode: "live", flakyReruns });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.deterministicChecks = ["Lint"];
  h.config.confirmedRetryChecks = confirmedRetryChecks;
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  h.config.parallel = { prefixes: 3, elimination };
  if (proof !== undefined) h.config.confirmedRetryProof = proof;
  await greenBase(h);
  for (const [n, job] of failing) {
    h.world.culprits.add(n);
    h.world.culpritChecks.set(n, job);
  }
  prs.forEach((n, i) => h.addPr(n, { minute: i + 1 }));
  return h;
}

/**
 * The CI of candidate `sha` reports; each failed unit shard ran its failed files again in the
 * job and printed `verdict` (its "Test failed twice" annotation and its log). Null verdict:
 * a red unit shard with no retry evidence at all.
 */
function report(h, sha, kind, verdict, { log = true } = {}) {
  h.runCi(sha, { kind });
  if (verdict === null) return;
  for (const run of h.gh.checkRuns.get(sha) ?? []) {
    if (!/^Unit Tests/.test(run.name) || run.conclusion !== "failure") continue;
    if (h.gh.annotations.has(run.id)) continue;
    h.gh.annotations.set(run.id, [structuredClone(FAILED_TWICE)]);
    if (log) h.gh.jobLogs.set(run.id, logOf(verdict));
  }
}

/**
 * Drive the queue to idle, one CI cycle per tick: every candidate and round prefix in flight
 * reports once; a candidate whose failed jobs were re-run sees them fail the same way. Every saved
 * document is valid and nothing holding a failing PR lands.
 */
async function drive(h, { verdict = "confirmed", hook = null, logs = () => true } = {}) {
  const ran = new Set();
  let state = await h.state();
  for (let i = 0; i < 40; i++) {
    const flights = [
      ...(state.inFlight ? [[state.inFlight.candidateSha, state.inFlight.kind]] : []),
      ...(state.round?.probes ?? []).map((p) => [p.candidateSha, "batch"]),
    ];
    for (const [sha, kind] of flights) {
      if (!ran.has(sha)) {
        ran.add(sha);
        report(h, sha, kind, verdict, { log: logs(sha, ran.size) });
      } else {
        h.rerunCi(sha, { pass: false }); // no attempt waiting: nothing happens
      }
    }
    hook?.(state, i);
    const result = await h.tick();
    (h.decisionLog ??= []).push(...(result?.decisions ?? []));
    state = await h.state();
    assert.deepEqual(validateState(state), [], "every saved document is valid");
    for (const land of h.world.lands) {
      const { prs } = h.world.compositions.get(land.candidateSha);
      assert.ok(!prs.some((n) => h.world.culprits.has(n)), "landed a failing PR");
    }
    if (i > 0 && !state.inFlight && !state.round) break;
  }
  return state;
}

// ───────────────────────────── config ─────────────────────────────

test("config: confirmedRetryProof is an optional boolean, shipped false", () => {
  assert.equal(raw.confirmedRetryProof, false, "shipped off: turning it on is the owner's call");
  const { confirmedRetryProof: _left, ...without } = raw;
  const absent = validateConfig(without);
  assert.equal(absent.ok, true, absent.errors?.join("; "));
  assert.equal(Object.hasOwn(absent.config, "confirmedRetryProof"), false, "left out stays out");
  for (const value of [true, false]) {
    const result = validateConfig({ ...raw, confirmedRetryProof: value });
    assert.equal(result.ok, true, result.errors?.join("; "));
    assert.equal(result.config.confirmedRetryProof, value);
  }
  for (const value of ["true", 1, null]) {
    assert.deepEqual(validateConfig({ ...raw, confirmedRetryProof: value }).errors, [
      "confirmedRetryProof: expected boolean",
    ]);
  }
});

// ───────────────────────────── b169 → b170 → b171 ─────────────────────────────

test("b169 live, option on: #21825 lands green, #21463 is the culprit by elimination, no run of its own", async () => {
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof: true });
  const state = await drive(h);
  assert.deepEqual(composed(h), [`${INNOCENT},${CULPRIT}`, String(INNOCENT)]);
  assert.ok(!composed(h).includes(String(CULPRIT)), "#21463 never ran alone (b171 skipped)");
  assert.deepEqual(merged(h), [INNOCENT]);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.deepEqual(eliminated(state), [CULPRIT]);
  assert.deepEqual(rerunCalls(h), [], "no re-run anywhere");
  const red = ofType(state, "checks-red")[0];
  assert.equal(red.batchId, "b1");
  assert.equal(red.rerun, "skipped-deterministic");
  assert.match(red.detail, new RegExp(SKIPPED));
  const culprit = ofType(state, "culprit-found")[0];
  assert.match(culprit.detail, /by elimination: b1 \(#21825, #21463\) red on/);
  assert.match(culprit.detail, /deterministic \(Unit Tests\)/);
  assert.match(culprit.detail, /b2 \(#21825\)/);
  assert.deepEqual(h.gh.pulls.get(CULPRIT).labels, [], "dequeued");
  assert.equal(state.counters.culprits, 1);
});

for (const proof of [undefined, false]) {
  test(`b169 live, option ${proof === undefined ? "left out" : "off"}: today's path, #21463 runs alone and is re-run before it is dequeued`, async () => {
    const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof });
    const state = await drive(h);
    assert.deepEqual(composed(h), [`${INNOCENT},${CULPRIT}`, String(INNOCENT), String(CULPRIT)]);
    assert.deepEqual(merged(h), [INNOCENT]);
    assert.deepEqual(culprits(state), [CULPRIT]);
    assert.deepEqual(eliminated(state), [], "no elimination");
    assert.equal(rerunCalls(h).length, 1, "b3 (#21463 alone) re-ran its failed jobs once");
    assert.deepEqual(
      state.history.map((e) => [e.type, e.batchId, e.prs]),
      [
        ["batch-started", "b1", [INNOCENT, CULPRIT]],
        ["checks-red", "b1", [INNOCENT, CULPRIT]],
        ["bisect-split", "b1", [INNOCENT, CULPRIT]],
        ["batch-started", "b2", [INNOCENT]],
        ["checks-green", "b2", [INNOCENT]],
        ["land-blessed", "b2", [INNOCENT]],
        ["landed", "b2", [INNOCENT]],
        ["batch-started", "b3", [CULPRIT]],
        ["checks-red", "b3", [CULPRIT]],
        ["flaky-rerun", "b3", [CULPRIT]],
        ["checks-red", "b3", [CULPRIT]],
        ["culprit-found", "b3", [CULPRIT]],
      ]
    );
  });
}

test("option off and left out write the same history and make the same GitHub calls", async () => {
  const runs = [];
  for (const proof of [undefined, false]) {
    const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof });
    const state = await drive(h);
    runs.push({
      story: story(state),
      reads: h.gh.reads.map((r) => r.method),
      writes: h.gh.writes.map((w) => w.method),
    });
  }
  assert.deepEqual(runs[0], runs[1]);
});

for (const verdict of ["passedOnRetry", "mixed", "inconclusive", "skipped", null]) {
  test(`option on, retry verdict ${verdict ?? "absent"}: no proof, #21463 runs alone as today`, async () => {
    const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof: true });
    const state = await drive(h, { verdict });
    assert.ok(composed(h).includes(String(CULPRIT)), "#21463 ran alone");
    assert.deepEqual(culprits(state), [CULPRIT]);
    assert.deepEqual(eliminated(state), []);
    assert.ok(
      !state.history.some((e) => (e.detail ?? "").includes(SKIPPED)),
      "no re-run skipped on that evidence"
    );
    assert.ok(rerunCalls(h).length >= 1, "the failed jobs were re-run before anyone was blamed");
  });
}

test("option on, a confirmed red on a check not in confirmedRetryChecks: no proof, no skip", async () => {
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], {
    proof: true,
    confirmedRetryChecks: ["Integration Tests"],
  });
  const state = await drive(h);
  assert.ok(composed(h).includes(String(CULPRIT)), "#21463 ran alone");
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.ok(!state.history.some((e) => (e.detail ?? "").includes(SKIPPED)));
  assert.deepEqual(verdictReads(h), [], "no verdict read");
});

test("option on without parallel.elimination: the confirmed red skips re-runs, #21463 still runs alone", async () => {
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], {
    proof: true,
    elimination: false,
  });
  const state = await drive(h);
  assert.deepEqual(composed(h), [`${INNOCENT},${CULPRIT}`, String(INNOCENT), String(CULPRIT)]);
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.deepEqual(rerunCalls(h), [], "b3 (#21463 alone, confirmed) is dequeued without a re-run");
});

test("option on, a round prefix red on a confirmed unit shard is a proof too: #2 blamed after #1 lands", async () => {
  // Six PRs, #2 breaks a unit test; the round (2, 3, 5) finds the first red prefix b2 (#1, #2).
  // Off: #1 lands (b5), then #2 runs alone (b6) and is the culprit. On: b2's confirmed red is the
  // proof, so #2 is blamed by elimination right after #1 lands, without b6.
  const runs = {};
  for (const proof of [false, true]) {
    const h = await queued([1, 2, 3, 4, 5, 6], [[2, UNIT]], { proof });
    const state = await drive(h);
    runs[proof] = { h, state };
    assert.deepEqual(culprits(state), [2]);
    assert.deepEqual(merged(h), [1, 3, 4, 5, 6]);
  }
  assert.ok(composed(runs.false.h).includes("2"), "off: #2 ran alone");
  // off: the verdict is read for the root candidate (M11) and, at the probes, only for the red
  // prefix b2 (#1, #2): a round prefix red only on confirmedRetryChecks reads it to choose between
  // deciding at once (confirmed) and re-running its failed jobs first (flakyReruns). It proves
  // nothing there: #2 still runs alone (below), no elimination.
  const root = rootJobs(runs.false.h);
  assert.ok(verdictReads(runs.false.h).length > 0, "the root candidate's verdict was read");
  const b2 = new Set(
    runs.false.h.world.pushes
      .filter(({ sha }) => runs.false.h.world.compositions.get(sha).prs.join(",") === "1,2")
      .flatMap(({ sha }) => (runs.false.h.gh.checkRuns.get(sha) ?? []).map((r) => r.id))
  );
  const atProbes = verdictReads(runs.false.h).filter((r) => !root.has(r.args[0]));
  assert.ok(atProbes.length > 0, "off: the red prefix's verdict is read for its re-run rule");
  assert.deepEqual(
    atProbes.filter((r) => !b2.has(r.args[0])),
    [],
    "off: no log read at any other probe"
  );
  const rootOn = rootJobs(runs.true.h);
  assert.ok(
    verdictReads(runs.true.h).some((r) => !rootOn.has(r.args[0])),
    "on: the red prefix's verdict was read"
  );
  assert.deepEqual(eliminated(runs.false.state), []);
  assert.ok(!composed(runs.true.h).includes("2"), "on: #2 never ran alone");
  assert.equal(
    runs.true.h.world.pushes.length,
    runs.false.h.world.pushes.length - 1,
    "one run less"
  );
  const culprit = ofType(runs.true.state, "culprit-found")[0];
  assert.match(
    culprit.detail,
    /by elimination: b2 \(#1, #2\) red on .*deterministic \(Unit Tests\)/
  );
  assert.match(culprit.detail, /every other PR landed green on that chain: b5 \(#1\)/);
});

test("option turned off with a confirmed proof stored: no stale elimination, #21463 runs alone", async () => {
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof: true });
  let stored = false;
  const state = await drive(h, {
    hook: (s) => {
      // b2 (#21825) in flight with the proof of b1's confirmed red: the owner turns it off
      if (stored || !s.inFlight?.bisect?.redProof) return;
      stored = true;
      assert.deepEqual(s.inFlight.bisect.redProof.checks, ["Unit Tests"]);
      h.config.confirmedRetryProof = false;
    },
  });
  assert.ok(stored, "a proof was stored while the option was on");
  assert.ok(composed(h).includes(String(CULPRIT)), "#21463 ran alone");
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.equal(rerunCalls(h).length, 1, "and got its re-run, as today");
});

test("option turned off and confirmedRetryChecks emptied in the same edit: the stored proof still blames nobody", async () => {
  // Off, only config.deterministicChecks may prove a red set: a stored proof naming "Unit Tests"
  // is ignored even when "Unit Tests" is no longer in confirmedRetryChecks.
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof: true });
  let stored = false;
  const state = await drive(h, {
    hook: (s) => {
      if (stored || !s.inFlight?.bisect?.redProof) return;
      stored = true;
      h.config.confirmedRetryProof = false;
      h.config.confirmedRetryChecks = [];
    },
  });
  assert.ok(stored, "a proof was stored while the option was on");
  assert.ok(composed(h).includes(String(CULPRIT)), "#21463 ran alone");
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.ok(
    h.decisionLog.some((line) =>
      line.includes("proven by a confirmed retry, confirmedRetryProof is off")
    ),
    h.decisionLog.join("\n")
  );
});

test("option on with flakyReruns 0: the verdict is read only when a re-run would be due, so no proof", async () => {
  const h = await queued([INNOCENT, CULPRIT], [[CULPRIT, UNIT]], { proof: true, flakyReruns: 0 });
  const state = await drive(h);
  assert.deepEqual(verdictReads(h), [], "no verdict read on any candidate");
  assert.deepEqual(composed(h), [`${INNOCENT},${CULPRIT}`, String(INNOCENT), String(CULPRIT)]);
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [CULPRIT]);
  assert.deepEqual(rerunCalls(h), []);
});

test("option on, a round prefix whose log cannot be read: no proof from it, #2 runs alone as today", async () => {
  const h = await queued([1, 2, 3, 4, 5, 6], [[2, UNIT]], { proof: true });
  // only the root candidate (the first to report) has its log; every round prefix's is missing
  const state = await drive(h, { logs: (_sha, nth) => nth === 1 });
  assert.ok(composed(h).includes("2"), "#2 ran alone");
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culprits(state), [2]);
  assert.deepEqual(merged(h), [1, 3, 4, 5, 6]);
  const root = rootJobs(h);
  assert.ok(
    verdictReads(h).some((r) => !root.has(r.args[0])),
    "the prefix's log was asked for"
  );
  assert.ok(
    h.decisionLog.some((line) => /log of Unit Tests \(7\/16\) unreadable/.test(line)),
    h.decisionLog.join("\n")
  );
});

// ───────────────────────────── a candidate of one PR ─────────────────────────────

/** #7 alone (a root batch of one) on a green base, red on a unit shard with `verdict`. */
async function alone({ proof, verdict = "confirmed", lane = false }) {
  const h = await queued([7], [[7, UNIT]], { proof });
  if (lane) h.addLane(7, h.config.lanes.hotfixLabel);
  await h.tick(); // composed
  const f = (await h.state()).inFlight;
  assert.deepEqual(
    f.prs.map((pr) => pr.n),
    [7]
  );
  if (lane) assert.equal(f.lane, "hotfix");
  report(h, f.candidateSha, f.kind, verdict);
  await h.tick();
  return { h, f, state: await h.state() };
}

test("option on: a candidate of one PR red on a confirmed unit shard is dequeued at once, no re-run", async () => {
  const { h, state } = await alone({ proof: true });
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(
    state.history.map((e) => [e.type, e.batchId, e.prs]),
    [
      ["batch-started", "b1", [7]],
      ["checks-red", "b1", [7]],
      ["culprit-found", "b1", [7]],
    ]
  );
  const red = ofType(state, "checks-red")[0];
  assert.equal(red.rerun, "skipped-deterministic");
  assert.equal(red.detail, `Gate / CI, ${UNIT}; ${SKIPPED}`);
  assert.equal(state.inFlight, null);
  assert.deepEqual(h.gh.pulls.get(7).labels, []);
});

for (const proof of [undefined, false]) {
  test(`option ${proof === undefined ? "left out" : "off"}: a candidate of one PR keeps its re-run and reads no log`, async () => {
    const { h, f, state } = await alone({ proof });
    assert.equal(rerunCalls(h).length, 1, "its failed jobs are re-run once");
    assert.deepEqual(
      state.history.map((e) => e.type),
      ["batch-started", "checks-red", "flaky-rerun"]
    );
    assert.equal(state.inFlight.candidateSha, f.candidateSha);
    assert.deepEqual(logReads(h), [], "no log read");
  });
}

for (const verdict of ["passedOnRetry", "mixed", "inconclusive", "skipped"]) {
  test(`option on: a candidate of one PR whose retry verdict is ${verdict} keeps its re-run`, async () => {
    const { h, state } = await alone({ proof: true, verdict });
    assert.equal(rerunCalls(h).length, 1);
    assert.deepEqual(
      state.history.map((e) => e.type),
      ["batch-started", "checks-red", "flaky-rerun"]
    );
  });
}

test("option on: a lane batch (one PR) keeps its re-run, whatever its log says", async () => {
  const { h, state } = await alone({ proof: true, lane: true });
  assert.equal(rerunCalls(h).length, 1);
  assert.deepEqual(
    state.history.map((e) => e.type),
    ["batch-started", "checks-red", "flaky-rerun"]
  );
  assert.deepEqual(logReads(h), [], "no log read");
});

// ───────────────────────────── the cost it accepts ─────────────────────────────

test("option on, a runner fault M11 confirms on the root batch: an innocent PR is blamed by elimination", async () => {
  // Nobody is broken: the root batch's unit shard fails twice on ONE runner (a port held by an
  // orphan process), every later candidate runs on a new runner and is green. Off (as in
  // tick-round-elimination.test.mjs), #3 runs alone and lands. On, the confirmed red is the
  // proof, so #3 is blamed without a run: the risk the measurement (n >= 20) must bound.
  const results = {};
  for (const proof of [false, true]) {
    const h = await queued([1, 2, 3], [], { proof });
    let faulted = false;
    const state = await drive(h, {
      hook: (s) => {
        if (faulted || !s.inFlight) return;
        faulted = true;
        // the root batch's unit shard fails on its runner, whatever the PRs hold
        const sha = s.inFlight.candidateSha;
        const unit = (h.gh.checkRuns.get(sha) ?? []).find((r) => r.name === "Gate / CI");
        const id = h.world.runSeq++;
        h.gh.checkRuns.get(sha).push({
          ...unit,
          id,
          name: "Unit Tests (3/8)",
          conclusion: "failure",
          htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/1/job/${id}`,
        });
        unit.conclusion = "failure";
        h.gh.workflowRuns.at(-1).conclusion = "failure";
        h.gh.annotations.set(id, [structuredClone(FAILED_TWICE)]);
        h.gh.jobLogs.set(id, logOf("confirmed"));
      },
    });
    results[proof] = { culprits: culprits(state), merged: merged(h), composed: composed(h) };
  }
  assert.deepEqual(results.false.culprits, [], "off: nobody blamed");
  assert.deepEqual(results.false.merged, [1, 2, 3]);
  assert.deepEqual(results.true.culprits, [3], "on: #3 blamed by elimination, no run of its own");
  assert.deepEqual(results.true.merged, [1, 2]);
  assert.ok(!results.true.composed.includes("3"));
});
