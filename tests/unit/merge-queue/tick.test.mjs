// One idempotent tick of omni-queue (scripts/merge-queue/tick.mjs) against in-memory fakes of
// GitHub and of the WP1/WP2/WP4 modules; the real state store and bisection run underneath.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { resolveCandidateBase } from "../../../scripts/merge-queue/candidate-base.mjs";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import * as realClassify from "../../../scripts/merge-queue/classify.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  BASE_CHECK_LIMIT,
  DASHBOARD_LABEL,
  RESUME_REFUSED_PREFIX,
  STATE_BRANCH,
  appendEvent,
  botIdentity,
  baseCheckRef,
  baseRedTitle,
  candidateRef,
  commentMarker,
  dashboardTitle,
  initialState,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  NO_HEARTBEAT_LINE,
  assessHealth,
  formatTime,
  renderDashboard,
} from "../../../scripts/merge-queue/dashboard.mjs";
import {
  GH_WRITE_METHODS,
  LANDING_ATTEMPTS_LIMIT,
  LANDING_RETRY_TICKS,
  WITHDRAWAL_ALERT_MINUTES,
  RERUN_START_MINUTES,
  STATE_HEARTBEAT_MINUTES,
  BlessRefusedError,
  StateConflictError,
  TICK_ACTIONS,
  amendFailedTick,
  createTickDeps,
  discoverBases,
  failedTickRecord,
  hangSentence,
  keptNowhereCommits,
  main,
  parseArgs,
  readOnlyGitHub,
  recordFullWithdrawals,
  recordTickFailure,
  runTick,
  WITHDRAWALS_FULL_DETAIL,
} from "../../../scripts/merge-queue/tick.mjs";
import { WATCHDOG_LIMIT_MINUTES } from "../../../scripts/merge-queue/watchdog.mjs";
import { startFakeGitHub } from "./helpers/fake-github.mjs";
import {
  APP_BOT,
  BASE,
  FAILURE_KEY,
  WRITE_METHODS,
  createHarness,
  fakeSha,
} from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const types = (state) => state.history.map((e) => e.type);
/**
 * The event before the last of a tick that paused with reason `error`: such a pause is a stall at
 * once (final fix wave, M4), so the tick's last event is the `queue-stalled` event of its episode.
 */
function lastBeforeStall(state) {
  assert.equal(state.history.at(-1).type, "queue-stalled", "an error pause is a stall at once");
  return state.history.at(-2);
}
const nums = (prs) => prs.map((p) => p.n);
const head12 = (sha) => sha.slice(0, 12);

function commentsWithKey(h, n, key) {
  return (h.gh.comments.get(n) ?? []).filter((c) => c.body.includes(commentMarker(key)));
}

async function startBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
}

/**
 * Store a green base verdict for `sha` (default: the harness base tip), the state after the queue
 * landed that tip itself: a red batch on it is blamed on its PRs without a base check.
 */
async function greenBase(h, sha = BASE0) {
  return seedBaseCheck(h, "green", sha);
}

/** Store a base verdict `status` ("green", "timeout", ...) for `sha` in the saved state. */
async function seedBaseCheck(h, status, sha = BASE0) {
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    {
      baseSha: sha,
      ref: candidateRef(BASE, "b0", sha),
      status,
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
    ...state.baseChecks.filter((b) => b.baseSha !== sha),
  ];
  assert.equal((await h.store.save(BASE, state, version, `seed: base ${status}`)).ok, true);
}

test("idle queue: eligible PRs are composed and pushed to a fresh candidate ref", async () => {
  const h = createHarness();
  h.addPr(1);
  h.addPr(2);
  h.addPr(3);
  h.addPr(4, { labeled: false });
  const result = await h.tick();
  const state = await h.state();
  const f = state.inFlight;
  assert.equal(f.kind, "batch");
  assert.equal(f.batchId, "b1");
  assert.deepEqual(nums(f.prs), [1, 2, 3]);
  assert.equal(f.baseSha, BASE0);
  assert.equal(f.candidateRef, candidateRef(BASE, "b1", f.candidateSha));
  assert.equal(f.attempts, 0);
  assert.equal(f.bisect, null);
  assert.equal(f.stage, "testing");
  assert.deepEqual(h.world.pushes, [{ ref: f.candidateRef, sha: f.candidateSha }]);
  assert.equal(h.world.prepareCalls, 1);
  assert.equal(state.counters.batchSeq, 1);
  assert.equal(state.counters.ciRuns, 1);
  assert.deepEqual(types(state), ["batch-started"]);
  assert.deepEqual(state.history[0].prs, [1, 2, 3]);
  assert.ok(h.gh.branches.has(STATE_BRANCH), "first save created the state branch");
  assert.equal(h.world.upserts.length, 1, "dashboard upserted");
  assert.deepEqual(
    h.world.renders[0].queue.map((e) => e.number),
    [1, 2, 3]
  );
  assert.equal(result.base, BASE);
  assert.ok(result.decisions.some((d) => d.includes("b1: pushed #1, #2, #3")));
});

test("batch size is the window: config.batch.startSize (6) on a new state, below maxSize (12)", async () => {
  const h = createHarness();
  assert.equal(h.config.batch.adaptive, true);
  assert.equal(h.config.batch.startSize, 6);
  assert.equal(h.config.batch.maxSize, 12);
  for (let n = 1; n <= 8; n++) h.addPr(n);
  await h.tick();
  assert.deepEqual(nums((await h.state()).inFlight.prs), [1, 2, 3, 4, 5, 6]);
});

test("pending checks: the tick changes nothing", async () => {
  const h = createHarness();
  const f = await startBatch(h, [1, 2]);
  const before = await h.state();
  await h.tick();
  const after = await h.state();
  assert.deepEqual(after.inFlight, f);
  assert.equal(h.world.pushes.length, 1);
  assert.equal(h.world.lands.length, 0);
  for (const method of ["commentOnce", "removeLabel", "deleteBranch", "createIssue"]) {
    assert.deepEqual(h.writesOf(method), [], method);
  }
  assert.deepEqual(types(after), types(before));
  assert.deepEqual(after.counters, before.counters);
});

test("green candidate, live merge-ff: lands with expectedBaseSha, unlabels and comments", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2, 3]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();

  assert.deepEqual(h.world.lands, [
    {
      mode: "merge-ff",
      base: BASE,
      candidateSha: f.candidateSha,
      expectedBaseSha: f.baseSha,
      // the in-flight PRs go to landMergeFf so stacked PRs are reported as merged too
      prs: [1, 2, 3],
    },
  ]);
  assert.ok(
    h.git.runs.some(
      (args) =>
        args[0] === "fetch" &&
        args.includes(`+refs/heads/${f.candidateRef}:refs/omni-queue/inflight`)
    ),
    "the candidate is fetched into the scratch repository before landing"
  );
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  for (const pr of f.prs) {
    const removed = h.writesOf("removeLabel").filter((w) => w.args[0] === pr.n);
    assert.deepEqual(
      removed.map((w) => w.args[1]),
      ["omni-queue", "protected-approved"]
    );
    const landed = commentsWithKey(h, pr.n, `landed:${head12(pr.head)}`);
    assert.equal(landed.length, 1);
    assert.match(landed[0].body, new RegExp(f.candidateSha));
  }
  // the App blesses the candidate (land status) right before it is pushed
  assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
  assert.deepEqual(
    h.writesOf("createCommitStatus").map((w) => [w.args[0], w.args[1].state, w.args[1].context]),
    [[f.candidateSha, "success", "omni-queue/land"]]
  );
  assert.equal(
    h.calls.find((c) => c.name === "landMergeFf").args[0].git,
    h.git,
    "actor app: the App's own git pushes, as before"
  );
  assert.deepEqual(state.history[3].prs, [1, 2, 3]);
  assert.equal(state.counters.landedPrs, 3);
  assert.equal(state.counters.landedBatches, 1);
  assert.equal(state.inFlight, null);
  assert.equal(h.gh.branches.has(f.candidateRef), false, "candidate ref deleted");
});

test("green candidate, shadow: would-land recorded, nothing landed, labels kept", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.equal(h.gh.branches.get(BASE), BASE0, "base untouched");
  assert.deepEqual(types(state), ["batch-started", "checks-green", "would-land"]);
  assert.deepEqual(state.shadow.processed, {
    1: h.gh.pulls.get(1).headSha,
    2: h.gh.pulls.get(2).headSha,
  });
  assert.deepEqual(h.writesOf("removeLabel"), []);
  assert.deepEqual(h.writesOf("commentOnce"), []);
  assert.equal(state.counters.landedPrs, 0);
  assert.equal(h.gh.branches.has(f.candidateRef), false);

  await h.tick();
  assert.equal(h.world.pushes.length, 1, "an already validated head is not composed again");
});

test("red batch of 1: the PR is the culprit — unlabeled with a comment listing the failures", async () => {
  const h = createHarness();
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual(
    h.writesOf("removeLabel").map((w) => w.args),
    [[1, "omni-queue"]]
  );
  const [comment] = commentsWithKey(h, 1, `culprit:${head12(f.prs[0].head)}`);
  assert.ok(comment, "culprit comment posted");
  assert.match(
    comment.body,
    /\[`Gate \/ CI`\]\(https:\/\/github\.com\/acme\/widgets\/actions\/runs/
  );
  assert.match(comment.body, new RegExp(f.candidateSha));
  assert.deepEqual(types(state), ["batch-started", "checks-red", "culprit-found"]);
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.inFlight, null);
  assert.deepEqual(h.gh.pulls.get(1).labels, []);
});

test("red batch of 6 with one culprit: bisection isolates it and lands the other 5", async () => {
  // candidate runs per culprit position (initial batch included); see bisect.test.mjs
  const expectedPushes = { 1: 5, 2: 6, 3: 5, 4: 6, 5: 7, 6: 5 };
  for (let position = 1; position <= 6; position++) {
    const h = createHarness({ mode: "live" });
    await greenBase(h); // the tip the queue landed: no base check needed
    h.world.culprits.add(position);
    for (let n = 1; n <= 6; n++) h.addPr(n);
    const state = await h.drain();

    assert.equal(h.world.pushes.length, expectedPushes[position], `pushes (culprit ${position})`);
    for (let n = 1; n <= 6; n++) {
      const pull = h.gh.pulls.get(n);
      if (n === position) {
        assert.equal(pull.merged, false);
        assert.deepEqual(pull.labels, [], "culprit unlabeled");
        assert.equal(commentsWithKey(h, n, `culprit:${head12(pull.headSha)}`).length, 1);
      } else {
        assert.equal(pull.merged, true, `#${n} landed (culprit ${position})`);
      }
    }
    assert.equal(state.counters.landedPrs, 5);
    assert.equal(state.counters.culprits, 1);
    assert.equal(state.counters.bisections, 1);
    assert.equal(state.counters.ciRuns, expectedPushes[position]);
    assert.ok(types(state).includes("bisect-split"));
    assert.equal(state.inFlight, null);
    const leftovers = [...h.gh.branches.keys()].filter((b) => b.startsWith("omni-queue/"));
    assert.deepEqual(leftovers, [], "no candidate ref left behind");
  }
});

test("bisection segments carry the bisect state and are composed on the landed base", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(5);
  const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
  h.runCi(f.candidateSha);
  await h.tick(); // red → split, compose [1,2,3]
  const s1 = (await h.state()).inFlight;
  assert.deepEqual(nums(s1.prs), [1, 2, 3]);
  assert.equal(s1.bisect.rootBatchId, "b1");
  assert.deepEqual(s1.bisect.segments.map(nums), [
    [1, 2, 3],
    [4, 5, 6],
  ]);
  h.runCi(s1.candidateSha);
  await h.tick(); // green → land, compose [4,5,6] on the new tip
  const s2 = (await h.state()).inFlight;
  assert.deepEqual(nums(s2.prs), [4, 5, 6]);
  assert.equal(s2.baseSha, s1.candidateSha, "next segment composed on the landed segment");
  assert.deepEqual(s2.bisect.landed, [1, 2, 3]);
});

test("two culprits in a batch of 6 are both dequeued and the other 4 land", async () => {
  const h = createHarness({ mode: "live" });
  h.world.culprits.add(2);
  h.world.culprits.add(5);
  for (let n = 1; n <= 6; n++) h.addPr(n);
  const state = await h.drain();
  assert.deepEqual(
    [...h.gh.pulls.values()].filter((p) => p.merged).map((p) => p.number),
    [1, 3, 4, 6]
  );
  assert.equal(state.counters.culprits, 2);
  assert.equal(state.counters.landedPrs, 4);
});

test("base-red: a red batch with a base-red issue open runs a base-check, then pauses", async () => {
  const h = createHarness();
  h.gh.issues.push({
    number: 500,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  h.world.brokenBases.add(BASE0);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();

  let state = await h.state();
  const check = state.inFlight;
  assert.equal(check.kind, "base-check");
  assert.equal(check.candidateSha, BASE0);
  assert.equal(check.candidateRef, baseCheckRef(BASE, BASE0));
  assert.deepEqual(check.prs, []);
  assert.equal(check.pendingRed.batchId, "b1");
  assert.deepEqual(nums(check.pendingRed.prs), [1, 2]);
  assert.deepEqual(check.pendingRed.signatures, [
    { check: "Gate / CI", key: FAILURE_KEY, infra: false },
  ]);
  assert.deepEqual(h.world.pushes.at(-1), { ref: baseCheckRef(BASE, BASE0), sha: BASE0 });
  assert.ok(
    h.git.runs.some((args) =>
      args.includes(`+refs/heads/${f.candidateRef}:refs/omni-queue/inflight`)
    ),
    "the base object is fetched (through the red candidate) before pushing it"
  );
  assert.ok(h.gh.branches.has(f.candidateRef), "parked batch ref kept during the base-check");
  assert.ok(types(state).includes("base-check-started"));

  h.runCi(BASE0, { kind: "base-check" });
  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "base-red");
  assert.equal(state.paused.baseSha, BASE0);
  assert.equal(state.paused.issue, 500);
  assert.equal(state.inFlight, null);
  assert.equal(state.baseChecks[0].status, "red");
  assert.equal(state.baseChecks[0].baseSha, BASE0);
  assert.ok(types(state).includes("base-red-paused"));
  assert.equal(commentsWithKey(h, 500, "base-red:b1").length, 1, "base-red issue updated");
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"], "PRs stay queued");
  assert.deepEqual(h.gh.pulls.get(2).labels, ["omni-queue"]);
  assert.equal(state.counters.culprits, 0);

  const pushes = h.world.pushes.length;
  await h.tick();
  assert.equal(h.world.pushes.length, pushes, "paused on an unchanged base: nothing composed");
  assert.equal((await h.state()).paused.reason, "base-red");

  const BASE1 = fakeSha("base-1");
  h.gh.branches.set(BASE, BASE1);
  h.world.brokenBases.clear();
  await h.tick();
  state = await h.state();
  assert.equal(state.paused, null, "auto-resumed when the base moved");
  assert.equal(state.history.filter((e) => e.type === "resumed").length, 1);
  assert.equal(state.inFlight.baseSha, BASE1);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
});

test("base-check green: the parked batch is PR-red and bisection starts", async () => {
  const h = createHarness();
  h.gh.issues.push({
    number: 501,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick(); // → base-check
  h.runCi(BASE0, { kind: "base-check" });
  await h.tick(); // base green → bisect
  const state = await h.state();
  assert.equal(state.baseChecks[0].status, "green");
  assert.equal(state.paused, null);
  assert.equal(state.counters.bisections, 1);
  assert.equal(state.inFlight.kind, "batch");
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  assert.equal(state.inFlight.bisect.rootBatchId, "b1");

  const final = await h.drain();
  assert.equal(h.gh.pulls.get(1).merged, true);
  assert.equal(h.gh.pulls.get(2).merged, false);
  assert.equal(final.counters.culprits, 1);
});

test("a red candidate on a base already checked red with other failures is PR-red", async () => {
  const h = createHarness();
  h.world.culprits.add(1);
  const state = initialState(BASE, "2026-11-13T11:00:00.000Z");
  state.baseChecks = [
    {
      baseSha: BASE0,
      ref: baseCheckRef(BASE, BASE0),
      status: "red",
      startedAt: "2026-11-13T11:00:00.000Z",
      signatures: [{ check: "Gate / Quality", key: "lint", infra: false }],
    },
  ];
  await h.store.save(BASE, state, null, "seed");
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const after = await h.state();
  assert.equal(after.paused, null);
  assert.equal(after.counters.culprits, 1);
  assert.deepEqual(h.world.pushes.length, 1, "no base-check needed: one is recorded");
});

/** Store a red base verdict for `sha` carrying `signatures` (a base check that already ran). */
async function redBase(h, signatures, sha = BASE0) {
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    {
      baseSha: sha,
      ref: baseCheckRef(BASE, sha),
      status: "red",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures,
    },
    ...state.baseChecks.filter((b) => b.baseSha !== sha),
  ];
  assert.equal((await h.store.save(BASE, state, version, "seed: base red")).ok, true);
}

test("a key on one side only never matches; both empty match by check name", async () => {
  const keyed = { check: "Gate / CI", key: FAILURE_KEY, infra: false };
  const keyless = { check: "Gate / CI", key: "", infra: false };
  // `annotated` false: the failing run carries no failure annotation (node:test / vitest in this
  // repository), so the candidate's signature has an empty key
  const cases = [
    { what: "the base names a failing test, the candidate none", base: keyed, annotated: false },
    { what: "the candidate names a failing test, the base none", base: keyless, annotated: true },
    {
      what: "both keys empty but the base fails another check",
      base: { ...keyless, check: "Gate / Quality" },
      annotated: false,
    },
  ];
  for (const { what, base, annotated } of cases) {
    const h = createHarness();
    h.world.culprits.add(1);
    await redBase(h, [base]);
    const f = await startBatch(h, [1]);
    h.runCi(f.candidateSha);
    if (!annotated) h.gh.annotations.clear();
    await h.tick();
    const state = await h.state();
    assert.equal(state.paused, null, `${what}: not "the base fails the same way"`);
    assert.equal(types(state).includes("base-check-started"), false, `${what}: verdict reused`);
    assert.equal(state.counters.culprits, 1, `${what}: the PR is blamed`);
    assert.deepEqual(h.gh.pulls.get(1).labels, [], `${what}: dequeued`);
  }

  // no key on either side and the same check name: the degraded name-only base-red match
  const h = createHarness();
  h.world.culprits.add(1);
  await redBase(h, [keyless]);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  h.gh.annotations.clear();
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "base-red");
  assert.equal(state.paused.baseSha, BASE0);
  assert.match(state.paused.detail, /\(1 matched by check name only: no test-level key\)/);
  assert.equal(types(state).includes("base-check-started"), false);
  assert.equal(state.counters.culprits, 0);
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"], "the PR stays queued");
});

test("the tip the queue landed is recorded green: the next red batch on it is pr-red at once", async () => {
  const h = createHarness({ mode: "live" });
  const b1 = await startBatch(h, [1, 2]);
  h.runCi(b1.candidateSha);
  await h.tick(); // b1 lands: the tip is now its candidate
  let state = await h.state();
  const X = b1.candidateSha;
  assert.equal(h.gh.branches.get(BASE), X);
  assert.deepEqual(state.baseChecks, [
    { baseSha: X, ref: b1.candidateRef, status: "green", startedAt: b1.startedAt, signatures: [] },
  ]);

  h.world.culprits.add(3);
  const b2 = await startBatch(h, [3]);
  assert.equal(b2.baseSha, X, "batch 2 is composed on the tip batch 1 landed");
  h.runCi(b2.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(types(state).includes("base-check-started"), false, "no base check on X");
  assert.equal(
    h.world.pushes.some((p) => p.ref === baseCheckRef(BASE, X)),
    false,
    "the bare base is never pushed"
  );
  assert.equal(state.counters.culprits, 1, "the culprit is removed at once");
  assert.equal(state.counters.ciRuns, 2, "one CI run per batch, none for the base");
  assert.deepEqual(h.gh.pulls.get(3).labels, []);
  assert.equal(state.paused, null);
});

test("a red batch on a tip pushed from outside starts a base check before blaming a PR", async () => {
  const h = createHarness({ mode: "live" });
  const Y = fakeSha("pushed-by-hand");
  h.gh.branches.set(BASE, Y); // a manual push or a sync-back: the queue has no verdict for Y
  assert.deepEqual(h.gh.issues, [], "no base-red issue is open");
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  assert.equal(f.baseSha, Y);
  assert.deepEqual((await h.state()).baseChecks, []);
  h.runCi(f.candidateSha);
  await h.tick();

  let state = await h.state();
  assert.equal(state.inFlight.kind, "base-check");
  assert.equal(state.inFlight.candidateSha, Y);
  assert.equal(state.inFlight.pendingRed.batchId, "b1");
  assert.deepEqual(h.world.pushes.at(-1), { ref: baseCheckRef(BASE, Y), sha: Y });
  const started = state.history.find((e) => e.type === "base-check-started");
  assert.equal(started.sha, Y);
  assert.equal(started.detail, "b1 red on a base with no verdict: testing the bare base");
  assert.equal(state.counters.bisections, 0, "no PR is blamed before the base check");
  assert.equal(state.counters.culprits, 0);

  h.runCi(Y, { kind: "base-check" });
  await h.tick(); // the bare base is green: the parked batch is PR-red and bisection starts
  state = await h.state();
  assert.equal(state.baseChecks[0].baseSha, Y);
  assert.equal(state.baseChecks[0].status, "green");
  assert.equal(state.counters.bisections, 1);
});

test("a landing records the new tip green over an older verdict for it, within BASE_CHECK_LIMIT", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  const { state: seeded, version } = await h.store.load(BASE);
  // the list is full; one entry is an older red verdict for the very SHA that is about to land
  seeded.baseChecks = Array.from({ length: BASE_CHECK_LIMIT }, (_, i) => ({
    baseSha: i === 3 ? f.candidateSha : fakeSha(`older-${i}`),
    ref: `older-${i}`,
    status: "red",
    startedAt: "2026-11-13T09:00:00.000Z",
    signatures: [{ check: "Gate / CI", key: `old-${i}`, infra: false }],
  }));
  assert.equal((await h.store.save(BASE, seeded, version, "seed")).ok, true);
  h.runCi(f.candidateSha);
  await h.tick();

  const { baseChecks } = await h.state();
  assert.equal(baseChecks.length, BASE_CHECK_LIMIT, "still bounded");
  assert.deepEqual(baseChecks[0], {
    baseSha: f.candidateSha,
    ref: f.candidateRef,
    status: "green",
    startedAt: f.startedAt,
    signatures: [],
  });
  assert.equal(
    baseChecks.filter((b) => b.baseSha === f.candidateSha).length,
    1,
    "one verdict per SHA: the landed candidate passed the profile just now"
  );
  assert.deepEqual(
    baseChecks.slice(1).map((b) => b.ref),
    seeded.baseChecks.filter((_, i) => i !== 3).map((b) => b.ref),
    "the other verdicts keep their order; none is dropped while the replaced one frees a slot"
  );

  // with no entry for the landed SHA, the oldest verdict is the one that leaves the list
  const h2 = createHarness({ mode: "live" });
  const f2 = await startBatch(h2, [1]);
  const loaded = await h2.store.load(BASE);
  loaded.state.baseChecks = Array.from({ length: BASE_CHECK_LIMIT }, (_, i) => ({
    baseSha: fakeSha(`older-${i}`),
    ref: `older-${i}`,
    status: "green",
    startedAt: "2026-11-13T09:00:00.000Z",
    signatures: [],
  }));
  assert.equal((await h2.store.save(BASE, loaded.state, loaded.version, "seed")).ok, true);
  h2.runCi(f2.candidateSha);
  await h2.tick();
  const full = (await h2.state()).baseChecks;
  assert.equal(full.length, BASE_CHECK_LIMIT);
  assert.equal(full[0].baseSha, f2.candidateSha);
  assert.equal(full[0].status, "green");
  assert.deepEqual(
    full.slice(1).map((b) => b.ref),
    loaded.state.baseChecks.slice(0, BASE_CHECK_LIMIT - 1).map((b) => b.ref)
  );
});

test("infra failure: one retry of the same SHA on a new ref, then the queue pauses", async () => {
  const h = createHarness({ infraRetries: 1 });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha, { infra: true });
  await h.tick();
  let state = await h.state();
  const retry = state.inFlight;
  assert.equal(retry.batchId, "b1-r1");
  assert.equal(retry.attempts, 1);
  assert.equal(retry.candidateSha, f.candidateSha);
  assert.equal(retry.candidateRef, candidateRef(BASE, "b1-r1", f.candidateSha));
  assert.notEqual(retry.candidateRef, f.candidateRef);
  assert.deepEqual(h.world.pushes.at(-1), { ref: retry.candidateRef, sha: f.candidateSha });
  assert.ok(types(state).includes("infra-retry"));
  assert.equal(h.gh.branches.has(f.candidateRef), false, "old ref cleaned up");
  assert.equal(state.counters.ciRuns, 2);

  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight.attempts, 1, "the old failed runs are not re-read as the retry");
  assert.equal(state.paused, null);
  assert.equal(h.world.pushes.length, 2);

  h.runCi(f.candidateSha, { infra: true });
  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "infra");
  assert.equal(state.inFlight, null);
  assert.ok(types(state).includes("infra-paused"));
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"], "the batch returns to the queue");
  assert.deepEqual(h.writesOf("removeLabel"), []);

  await h.tick();
  assert.equal(h.world.pushes.length, 2, "paused (infra): nothing composed");
  await h.tick({ action: "resume" });
  state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.history.at(-2).type, "resumed");
  assert.equal(h.world.pushes.length, 3, "resume composes in the same tick");
});

test("timeout follows the infra path", async () => {
  const h = createHarness({ infraRetries: 1 });
  const f = await startBatch(h, [1]);
  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state).slice(-2), ["checks-timeout", "infra-retry"]);
  assert.equal(state.inFlight.attempts, 1);
  assert.equal(state.inFlight.candidateSha, f.candidateSha);

  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick();
  const paused = await h.state();
  assert.equal(paused.paused.reason, "infra");
  // a batch candidate that never gets a verdict is not a base check: no verdict is recorded
  assert.deepEqual(types(paused).slice(-2), ["checks-timeout", "infra-paused"]);
  assert.equal(paused.inFlight, null);
  assert.deepEqual(paused.baseChecks, []);
  assert.equal(types(paused).includes("hang-suspected"), false);
});

test("infraRetries 0: the first infra failure pauses", async () => {
  const h = createHarness({ infraRetries: 0 });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha, { infra: true });
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "infra");
  assert.equal(h.world.pushes.length, 1);
});

// ──────────── a job that times out on every attempt: a suspected hanging test ────────────

/** A live harness with one infra retry (its real classifier tells a job timeout from others). */
function hangHarness() {
  return createHarness({ mode: "live", infraRetries: 1 });
}

/** Report CI for whatever is in flight, tick, and return the new state. */
async function ciTick(h) {
  const { inFlight } = await h.state();
  h.runCi(inFlight.candidateSha, { kind: inFlight.kind });
  await h.tick();
  return h.state();
}

const count = (state, type) => state.history.filter((e) => e.type === type).length;
const HANG_SIGNATURE = { check: "Unit Tests", key: "", infra: false, hang: true };

test("timeout twice on a 4-PR batch: hang-suspected, base check, then bisection (no infra pause)", async () => {
  const h = hangHarness();
  h.world.hangs.add(3);
  const f = await startBatch(h, [1, 2, 3, 4]);
  let state = await ciTick(h); // "Unit Tests (3/8)" timed out: retried once as infrastructure
  assert.deepEqual(types(state).slice(-2), ["checks-red", "infra-retry"]);
  assert.equal(state.inFlight.batchId, "b1-r1");
  assert.equal(state.inFlight.timedOutRuns, 1, "the first run is recorded as entirely timed out");

  state = await ciTick(h); // the retry times out the same job: a suspected hang, not infra
  assert.deepEqual(types(state), [
    "batch-started",
    "checks-red",
    "infra-retry",
    "checks-red",
    "hang-suspected",
    "base-check-started",
  ]);
  const hang = state.history.find((e) => e.type === "hang-suspected");
  assert.equal(hang.batchId, "b1-r1");
  assert.deepEqual(hang.prs, [1, 2, 3, 4]);
  assert.equal(hang.sha, f.candidateSha);
  assert.match(hang.detail, /Unit Tests \(3\/8\) timed out on 2 run\(s\)/);
  assert.equal(state.paused, null);
  assert.equal(state.inFlight.kind, "base-check");
  assert.equal(state.inFlight.candidateSha, BASE0);
  assert.equal(state.inFlight.pendingRed.batchId, "b1-r1");
  assert.deepEqual(state.inFlight.pendingRed.signatures, [HANG_SIGNATURE]);

  state = await ciTick(h); // the bare base passes the job: the parked batch is bisected
  assert.equal(state.baseChecks[0].baseSha, BASE0);
  assert.equal(state.baseChecks[0].status, "green");
  assert.deepEqual(types(state).slice(-3), ["checks-green", "bisect-split", "batch-started"]);
  assert.equal(state.paused, null);
  assert.equal(state.counters.bisections, 1);
  assert.equal(state.inFlight.kind, "batch");
  assert.equal(state.inFlight.bisect.hang, true);
  assert.equal(state.inFlight.bisect.rootBatchId, "b1-r1");
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.equal(count(state, "infra-paused"), 0);
  assert.deepEqual(h.writesOf("removeLabel"), [], "nobody is blamed before the bisection");
});

test("timeout twice on the bare base too: base-red pause naming the job", async () => {
  const h = hangHarness();
  h.world.hangingBases.add(BASE0);
  await startBatch(h, [1, 2]);
  await ciTick(h); // infra retry of the batch
  let state = await ciTick(h); // suspected hang → the bare base is checked
  assert.equal(state.inFlight.kind, "base-check");

  state = await ciTick(h); // the base times out the job once: the base check is retried
  assert.equal(types(state).at(-1), "infra-retry");
  assert.equal(state.inFlight.kind, "base-check");
  assert.equal(state.inFlight.batchId, `basecheck-${head12(BASE0)}-r1`);
  assert.equal(state.paused, null);

  state = await ciTick(h); // and again: the bare base hangs on the same job
  assert.equal(state.paused.reason, "base-red");
  assert.equal(state.paused.baseSha, BASE0);
  assert.match(state.paused.detail, /Unit Tests/);
  assert.equal(state.inFlight, null);
  assert.equal(state.baseChecks[0].status, "red");
  assert.deepEqual(state.baseChecks[0].signatures, [HANG_SIGNATURE]);
  assert.deepEqual(types(state).slice(-2), ["hang-suspected", "base-red-paused"]);
  assert.equal(count(state, "hang-suspected"), 2, "one for the batch, one for the base");
  assert.equal(count(state, "infra-paused"), 0);
  assert.equal(state.counters.culprits, 0);
  assert.deepEqual(h.writesOf("removeLabel"), []);
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"], "the PRs stay queued");
  assert.deepEqual(h.gh.pulls.get(2).labels, ["omni-queue"]);
});

test("a bare base that fails another check and times out the same job is base-red, no culprit", async () => {
  const h = hangHarness();
  h.world.hangingBases.add(BASE0);
  await startBatch(h, [1, 2]);
  await ciTick(h); // infra retry
  let state = await ciTick(h); // suspected hang → base check
  assert.equal(state.inFlight.kind, "base-check");
  // On the bare base the job times out next to a real test failure: the run is red, not infra,
  // on its first attempt, and the timed-out job still counts as a failure of the base.
  h.world.brokenBases.add(BASE0);
  state = await ciTick(h);
  assert.equal(state.paused.reason, "base-red");
  assert.match(state.paused.detail, /Unit Tests/);
  assert.ok(
    state.baseChecks[0].signatures.some((s) => s.hang && s.check === "Unit Tests"),
    JSON.stringify(state.baseChecks[0].signatures)
  );
  assert.equal(state.counters.culprits, 0);
  assert.equal(state.counters.bisections, 0);
  assert.deepEqual(h.writesOf("removeLabel"), []);
});

test("inside a hang bisection a timed-out half is not retried", async () => {
  const h = hangHarness();
  await greenBase(h); // the tip the queue landed
  h.world.hangs.add(3);
  await startBatch(h, [1, 2, 3, 4]);
  await ciTick(h); // infra retry of the batch
  let state = await ciTick(h); // suspected hang on a green base → hang bisection
  assert.equal(state.inFlight.bisect.hang, true);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  state = await ciTick(h); // [1, 2] green → lands; [3, 4] next, on the new tip
  assert.deepEqual(nums(state.inFlight.prs), [3, 4]);
  assert.equal(state.inFlight.attempts, 0);
  const pushes = h.world.pushes.length;

  state = await ciTick(h); // [3, 4] times out once: no retry, split at once
  assert.equal(count(state, "infra-retry"), 1, "only the root batch was retried");
  assert.deepEqual(types(state).slice(-4), [
    "checks-red",
    "hang-suspected",
    "bisect-split",
    "batch-started",
  ]);
  assert.deepEqual(nums(state.inFlight.prs), [3]);
  assert.equal(h.world.pushes.length, pushes + 1, "the next half is pushed, not a retry");

  const final = await h.drain();
  assert.equal(count(final, "infra-retry"), 1);
  assert.equal(count(final, "hang-suspected"), 3, "batch, half [3, 4], singleton [3]");
  assert.equal(final.paused, null);
  assert.equal(final.counters.culprits, 1);
  for (const n of [1, 2, 4]) assert.equal(h.gh.pulls.get(n).merged, true, `#${n} landed`);
  assert.equal(h.gh.pulls.get(3).merged, false);
  assert.deepEqual(h.gh.pulls.get(3).labels, []);
  const [comment] = commentsWithKey(h, 3, `culprit:${head12(h.gh.pulls.get(3).headSha)}`);
  // the singleton ran once (no retry inside a hang bisection): the comment says so
  assert.match(comment.body, /the job `Unit Tests \(3\/8\)` timed out once on this PR alone/);
  assert.match(comment.body, /the base passes the same job/);
  const singleton = final.history.filter((e) => e.type === "hang-suspected").at(-1);
  assert.match(singleton.detail, /timed out on 1 run\(s\)/);
});

test("timeout twice on a 1-PR batch with a green base: the PR is dequeued, comment names the job", async () => {
  const h = hangHarness();
  await greenBase(h); // the tip the queue landed: the bare base passes every job
  h.world.hangs.add(1);
  const f = await startBatch(h, [1]);
  await ciTick(h); // infra retry
  const state = await ciTick(h);
  assert.deepEqual(types(state), [
    "batch-started",
    "checks-red",
    "infra-retry",
    "checks-red",
    "hang-suspected",
    "culprit-found",
  ]);
  assert.equal(state.paused, null);
  assert.equal(state.inFlight, null);
  assert.equal(state.counters.culprits, 1);
  assert.deepEqual(
    h.writesOf("removeLabel").map((w) => w.args),
    [[1, "omni-queue"]]
  );
  const [comment] = commentsWithKey(h, 1, `culprit:${head12(f.prs[0].head)}`);
  assert.ok(comment, "culprit comment posted");
  assert.match(comment.body, /Unit Tests \(3\/8\).*timed out twice/s);
  assert.match(
    comment.body,
    /the job `Unit Tests \(3\/8\)` timed out twice on this PR alone; the base passes the same job/
  );
  assert.doesNotMatch(comment.body, /``|`\?`/, "no empty job or test name");
});

test("runner lost twice still pauses with reason infra", async () => {
  const lost = {
    path: ".github",
    title: null,
    message: "The runner has received a shutdown signal.",
    level: "failure",
  };
  const fixtures = {
    "runner lost": [{ name: "Unit Tests (3/8)", conclusion: "cancelled", annotations: [lost] }],
    "startup failure": [
      { name: "Unit Tests (3/8)", conclusion: "startup_failure", annotations: [] },
    ],
    "plain cancel": [{ name: "Unit Tests (3/8)", conclusion: "cancelled", annotations: [] }],
    "a job timeout next to runner loss": [
      { name: "Unit Tests (3/8)", conclusion: "timed_out", annotations: [] },
      { name: "E2E Tests", conclusion: "cancelled", annotations: [lost] },
    ],
  };
  for (const [what, hangRuns] of Object.entries(fixtures)) {
    const h = hangHarness();
    await greenBase(h);
    h.world.hangs.add(1);
    h.world.hangRuns = hangRuns;
    await startBatch(h, [1]);
    let state = await ciTick(h);
    assert.equal(types(state).at(-1), "infra-retry", what);
    state = await ciTick(h);
    assert.equal(state.paused?.reason, "infra", what);
    assert.equal(types(state).at(-1), "infra-paused", what);
    assert.equal(count(state, "hang-suspected"), 0, what);
    assert.equal(state.counters.culprits, 0, what);
    assert.deepEqual(h.writesOf("removeLabel"), [], what);
  }
});

test("a first run that lost its runner and a retry that times out: pause infra, no hang", async () => {
  const lost = {
    path: ".github",
    title: null,
    message: "The runner has received a shutdown signal.",
    level: "failure",
  };
  const firstRuns = {
    "runner lost": [{ name: "Unit Tests (3/8)", conclusion: "cancelled", annotations: [lost] }],
    "startup failure": [
      { name: "Unit Tests (3/8)", conclusion: "startup_failure", annotations: [] },
    ],
  };
  for (const [what, hangRuns] of Object.entries(firstRuns)) {
    const h = hangHarness();
    await greenBase(h);
    h.world.hangs.add(1);
    h.world.hangRuns = hangRuns;
    await startBatch(h, [1]);
    let state = await ciTick(h);
    assert.equal(types(state).at(-1), "infra-retry", what);
    assert.equal(state.inFlight.timedOutRuns, undefined, `${what}: first run not a timeout`);
    h.world.hangRuns = [{ name: "Unit Tests (3/8)", conclusion: "timed_out", annotations: [] }];
    state = await ciTick(h); // only the retry timed out: the job did not time out twice
    assert.equal(state.paused?.reason, "infra", what);
    assert.equal(types(state).at(-1), "infra-paused", what);
    assert.equal(count(state, "hang-suspected"), 0, what);
    assert.equal(state.counters.culprits, 0, what);
    assert.deepEqual(h.writesOf("removeLabel"), [], what);
  }
});

test("an in-flight retry saved before the timed-out run count existed keeps the old behaviour", async () => {
  const h = hangHarness();
  await greenBase(h);
  h.world.hangs.add(1);
  await startBatch(h, [1]);
  await ciTick(h); // the first run timed out: retry, counted
  const { state: saved, version } = await h.store.load(BASE);
  assert.equal(saved.inFlight.timedOutRuns, 1);
  delete saved.inFlight.timedOutRuns; // a document written by the queue before this field
  assert.equal((await h.store.save(BASE, saved, version, "old document")).ok, true);
  const state = await ciTick(h); // the retry times out: the first run is not known to have
  assert.equal(state.paused?.reason, "infra");
  assert.equal(count(state, "hang-suspected"), 0);
  assert.equal(state.counters.culprits, 0);
});

test("an ordinary red batch on a base whose red verdict carries a hang of that job is pr-red", async () => {
  const h = hangHarness();
  // #1 fails a "Unit Tests" shard the ordinary way: no failure annotation, so a keyless failure
  h.world.hangs.add(1);
  h.world.hangRuns = [{ name: "Unit Tests (3/8)", conclusion: "failure", annotations: [] }];
  const f = await startBatch(h, [1, 2]);
  let state = await ciTick(h); // red on a base with no verdict → base check
  assert.equal(state.inFlight.kind, "base-check");
  assert.deepEqual(state.inFlight.pendingRed.signatures, [
    { check: "Gate / CI", key: "", infra: false },
    { check: "Unit Tests", key: "", infra: false },
  ]);
  // the bare base fails another test and times out the same job
  h.world.brokenBases.add(BASE0);
  h.world.hangingBases.add(BASE0);
  h.world.hangRuns = [{ name: "Unit Tests (6/8)", conclusion: "timed_out", annotations: [] }];
  state = await ciTick(h);
  assert.equal(state.baseChecks[0].status, "red");
  assert.ok(state.baseChecks[0].signatures.some((s) => s.hang && s.check === "Unit Tests"));
  assert.equal(state.paused, null, "hang evidence on the base excuses no ordinary failure");
  assert.equal(count(state, "base-red-paused"), 0);
  assert.equal(state.counters.bisections, 1, "the parked batch is pr-red: bisection");
  assert.equal(state.inFlight.bisect.rootBatchId, f.batchId);
  assert.equal(state.inFlight.bisect.hang, false, "an ordinary failure, not a hang bisection");
});

test("the harness classifies with the real module: a base check that timed out is never redone", async () => {
  const h = createHarness({ mode: "live" });
  for (const name of ["classifyRed", "extractSignatures", "hangSignatures", "normalizeCheckName"]) {
    assert.equal(h.deps.modules.classify[name], realClassify[name], `${name} is the real one`);
  }
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.baseChecks = [
    {
      baseSha: BASE0,
      ref: baseCheckRef(BASE, BASE0, 1),
      status: "timeout",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.equal((await h.store.save(BASE, seeded, version, "seed")).ok, true);
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.equal(count(state, "base-check-started"), 0);
  assert.equal(state.counters.culprits, 1);
  assert.ok(
    h.logs.some((line) => line.includes("b1 red (Gate / CI): pr-red")),
    h.logs.join("\n")
  );
});

test("hangSentence states the real run count and only what the base verdict shows", () => {
  const failures = [
    { name: "Gate / CI", conclusion: "failure" },
    { name: "Unit Tests (3/8)", conclusion: "timed_out" },
  ];
  const hang = [{ check: "Unit Tests", key: "", infra: false, hang: true }];
  const say = (timedOutRuns, baseStatus, f = failures) =>
    hangSentence({ failures: f, hang, timedOutRuns, baseStatus });
  assert.equal(
    say(2, "green"),
    "the job `Unit Tests (3/8)` timed out twice on this PR alone; the base passes the same job"
  );
  assert.equal(
    say(1, "green"),
    "the job `Unit Tests (3/8)` timed out once on this PR alone; the base passes the same job"
  );
  assert.equal(
    say(3, "green"),
    "the job `Unit Tests (3/8)` timed out 3 times on this PR alone; the base passes the same job"
  );
  // no verdict available (evicted, or none recorded): nothing is said about the base
  assert.equal(say(2, undefined), "the job `Unit Tests (3/8)` timed out twice on this PR alone");
  assert.equal(say(2, "pending"), "the job `Unit Tests (3/8)` timed out twice on this PR alone");
  assert.equal(
    say(2, "timeout"),
    "the job `Unit Tests (3/8)` timed out twice on this PR alone; the base check gave no result to compare with"
  );
  assert.match(say(2, "red"), /; the bare base fails other checks, not this job in the same way$/);
  // run count unknown: no number is claimed
  assert.equal(
    say(undefined, "green"),
    "the job `Unit Tests (3/8)` timed out on this PR alone; the base passes the same job"
  );
  // runs not re-read: the check name, never an empty name
  assert.equal(
    say(2, "green", []),
    "the job `Unit Tests` timed out twice on this PR alone; the base passes the same job"
  );
});

test("a base check without a verdict and no retry left records a timeout; the parked batch is bisected", async () => {
  const h = hangHarness();
  h.world.culprits.add(1);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick(); // red on a base with no verdict → base check
  let state = await h.state();
  assert.equal(state.inFlight.kind, "base-check");

  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick(); // no verdict, a retry left: the base check is retried as today
  state = await h.state();
  assert.deepEqual(types(state).slice(-2), ["checks-timeout", "infra-retry"]);
  const retry = state.inFlight;
  assert.equal(retry.kind, "base-check");
  assert.equal(retry.attempts, 1);
  assert.equal(retry.candidateRef, baseCheckRef(BASE, BASE0, 1));

  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick(); // no verdict again, no retry left: a timeout verdict, no pause
  state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(count(state, "infra-paused"), 0);
  assert.deepEqual(state.baseChecks[0], {
    baseSha: BASE0,
    ref: retry.candidateRef,
    status: "timeout",
    startedAt: retry.startedAt,
    signatures: [],
  });
  assert.deepEqual(types(state).slice(-3), ["checks-timeout", "bisect-split", "batch-started"]);
  assert.equal(state.inFlight.kind, "batch");
  assert.equal(state.inFlight.bisect.rootBatchId, "b1");
  assert.deepEqual(nums(state.inFlight.prs), [1]);

  // Red segments on the same base SHA: pr-red at once (the base check cannot be redone).
  const drained = await h.drain();
  assert.equal(count(drained, "base-check-started"), 1, "never redone for BASE0");
  assert.equal(drained.counters.culprits, 2);
  assert.equal(h.gh.branches.get(BASE), BASE0, "nothing landed: the tip is still BASE0");

  // A later red batch on that same base SHA: no base check, classified pr-red.
  h.world.culprits.add(3);
  const later = await startBatch(h, [3]);
  assert.equal(later.baseSha, BASE0);
  h.runCi(later.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(count(state, "base-check-started"), 1, "no new base check");
  assert.equal(state.counters.culprits, 3);
  assert.equal(state.paused, null);
  assert.ok(
    h.logs.some((line) => line.includes(`${later.batchId} red (Gate / CI): pr-red`)),
    h.logs.join("\n")
  );
});

// ──────────── a red candidate's failed jobs are re-run once before anyone is blamed ────────────

/** A live harness that re-runs a red candidate's failed jobs once (config.flakyReruns 1). */
function rerunHarness(options = {}) {
  return createHarness({ mode: "live", flakyReruns: 1, ...options });
}

/** Run ids of every rerunFailedJobs call that reached the fake GitHub, in order. */
const rerunCalls = (h) => h.writesOf("rerunFailedJobs").map((w) => w.args[0]);

/** The push workflow run of candidate `f` (the CI its ref started). */
const pushRunOf = (h, f) =>
  h.gh.workflowRuns.find(
    (run) =>
      run.event === "push" && run.headBranch === f.candidateRef && run.headSha === f.candidateSha
  );

/**
 * A batch of `prs` whose CI is red because of `culprit`, ticked once. On a green base by default
 * (the PR-red route: bisection, or the culprit of a batch of one); `green: false` leaves the base
 * without a verdict (a base check would follow).
 */
async function redBatchTicked(h, { prs = [1, 2], culprit = 2, green = true } = {}) {
  if (green) await greenBase(h);
  h.world.culprits.add(culprit);
  const f = await startBatch(h, prs);
  h.runCi(f.candidateSha);
  const result = await h.tick();
  return { f, result, state: await h.state() };
}

test("a red batch re-runs its failed jobs once: flaky-rerun, no base check, no bisection yet", async () => {
  const h = rerunHarness();
  const { f, state } = await redBatchTicked(h);
  const run = pushRunOf(h, f);
  assert.deepEqual(rerunCalls(h), [run.id], "the failed push run of the candidate, once");
  assert.equal(run.runAttempt, 2, "GitHub started its second attempt");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  const event = state.history.at(-1);
  assert.equal(event.detail, "re-running the failed jobs of b1 once (Gate / CI) before bisecting");
  assert.equal(event.batchId, "b1");
  assert.deepEqual(event.prs, [1, 2]);
  assert.equal(event.sha, f.candidateSha);
  const gate = h.gh.checkRuns.get(f.candidateSha).find((r) => r.name === "Gate / CI");
  assert.deepEqual(state.inFlight.rerun, {
    ref: f.candidateRef,
    requestedAt: h.clock.now(),
    // the newest GitHub timestamp of the red attempt: a result after it belongs to the re-run
    afterMs: Date.parse(gate.completedAt),
    runIds: [run.id],
    jobs: ["Gate / CI"],
  });
  const { rerun, ...rest } = state.inFlight;
  void rerun;
  assert.deepEqual(rest, f, "the same candidate stays in flight, nothing else changed");
  assert.equal(state.counters.bisections, 0);
  assert.equal(state.counters.culprits, 0);
  assert.equal(state.counters.redBatches, 1);
  assert.equal(h.world.pushes.length, 1, "nothing composed or pushed");
  assert.deepEqual(h.writesOf("removeLabel"), []);
  // the App's own client asks for the re-run, never the landing client
  assert.deepEqual(
    h.calls.filter((c) => c.name === "rerunFailedJobs").map((c) => c.client),
    ["app"]
  );
});

test("the flaky-rerun detail names what follows: a base check, or dequeuing the PR of a batch of one", async () => {
  const unchecked = rerunHarness();
  const { state } = await redBatchTicked(unchecked, { green: false });
  assert.equal(
    state.history.at(-1).detail,
    "re-running the failed jobs of b1 once (Gate / CI) before a base check"
  );
  assert.equal(state.inFlight.kind, "batch", "no base check pushed yet");
  assert.equal(types(state).includes("base-check-started"), false);
  assert.deepEqual(state.baseChecks, []);

  const single = rerunHarness();
  const one = await redBatchTicked(single, { prs: [1], culprit: 1 });
  assert.equal(
    one.state.history.at(-1).detail,
    "re-running the failed jobs of b1 once (Gate / CI) before dequeuing #1"
  );
  assert.deepEqual(single.gh.pulls.get(1).labels, ["omni-queue"], "not dequeued yet");
  assert.equal(one.state.counters.culprits, 0);
});

test("the re-run passes: lands, checks-green names the flaky jobs", async () => {
  const h = rerunHarness();
  const { f } = await redBatchTicked(h);
  assert.deepEqual(h.rerunCi(f.candidateSha, { pass: true }), ["Gate / CI"]);
  await h.tick();
  const state = await h.state();
  const green = state.history.filter((e) => e.type === "checks-green");
  assert.equal(green.length, 1);
  assert.equal(green[0].detail, "green after re-running Gate / CI (flaky)");
  assert.equal(green[0].sha, f.candidateSha);
  assert.ok(types(state).includes("landed"));
  assert.equal(h.world.lands.length, 1);
  assert.equal(h.world.lands[0].candidateSha, f.candidateSha);
  assert.equal(h.gh.pulls.get(1).merged, true);
  assert.equal(h.gh.pulls.get(2).merged, true, "the PR CI first blamed lands");
  assert.deepEqual(rerunCalls(h).length, 1);
  assert.equal(state.counters.culprits, 0);
  assert.equal(state.counters.bisections, 0);
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.inFlight, null);
});

test("a green candidate never re-run keeps a checks-green without detail", async () => {
  const h = rerunHarness();
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const green = (await h.state()).history.find((e) => e.type === "checks-green");
  assert.equal("detail" in green, false);
  assert.deepEqual(rerunCalls(h), []);
});

test("the re-run fails: classified as today, exactly one rerun call", async () => {
  const h = rerunHarness();
  const { f } = await redBatchTicked(h);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), [pushRunOf(h, f).id], "exactly one rerun call");
  assert.deepEqual(types(state), [
    "batch-started",
    "checks-red",
    "flaky-rerun",
    "checks-red",
    "bisect-split",
    "batch-started",
  ]);
  assert.equal(state.history[3].detail, "Gate / CI", "the second red names the re-run's failure");
  assert.equal(state.counters.bisections, 1);
  assert.equal(state.counters.redBatches, 1, "one red batch, counted once");
  assert.deepEqual(nums(state.inFlight.prs), [1], "the first half is tested next");
  assert.equal("rerun" in state.inFlight, false, "a new candidate starts without a re-run");
});

test("an ordinary bisection segment is re-run once too, then its culprit is dequeued", async () => {
  const h = rerunHarness();
  const { f } = await redBatchTicked(h);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick(); // bisection: [1] first
  let state = await h.state();
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // [1] green: lands; [2] next
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [2]);
  const segment = state.inFlight;
  h.runCi(segment.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(
    state.history.at(-1).detail,
    `re-running the failed jobs of ${segment.batchId} once (Gate / CI) before dequeuing #2`
  );
  assert.deepEqual(h.gh.pulls.get(2).labels, ["omni-queue"]);
  h.rerunCi(segment.candidateSha, { pass: false });
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    state.history.filter((e) => e.type === "culprit-found").map((e) => e.prs),
    [[2]]
  );
  assert.deepEqual(h.gh.pulls.get(2).labels, []);
  assert.equal(rerunCalls(h).length, 2, "the batch once, the segment once");
  assert.equal(state.inFlight, null);
});

test("a tick before the re-run's runs appear does not re-read the old failure", async () => {
  const h = rerunHarness();
  const { state: before } = await redBatchTicked(h);
  h.clock.advance(10);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h).length, 1, "no second rerun call");
  assert.deepEqual(state.history, before.history, "no second checks-red, no bisection");
  assert.deepEqual(state.inFlight, before.inFlight);
  assert.equal(state.counters.bisections, 0);
  assert.equal(state.counters.redBatches, 1);
  assert.match(result.decisions.join("\n"), /b1: waiting for the re-run of its failed jobs/);
});

test("the re-run never starts: after 30 minutes the old failure is classified", async () => {
  assert.equal(RERUN_START_MINUTES, 30);
  const h = rerunHarness();
  // GitHub accepts the call, and the push run never shows a second attempt: it still lists its
  // completed, failed first attempt (an attempt that is visible and not completed is waited for
  // up to checksTimeoutMinutes instead: see "a re-run whose jobs start late ...").
  h.gh.rerunHidden = true;
  const { f } = await redBatchTicked(h);
  assert.equal(rerunCalls(h).length, 1);
  assert.deepEqual(
    [pushRunOf(h, f).runAttempt, pushRunOf(h, f).status],
    [1, "completed"],
    "no attempt 2 visible"
  );
  h.clock.advance(RERUN_START_MINUTES - 1);
  await h.tick();
  assert.equal((await h.state()).counters.bisections, 0, "still waiting after 29 minutes");
  h.clock.advance(1);
  const result = await h.tick();
  const state = await h.state();
  assert.equal(state.counters.bisections, 1, "classified at 30 minutes");
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.equal(rerunCalls(h).length, 1, "never re-run a second time");
  assert.match(
    result.decisions.join("\n"),
    /b1: the re-run of its failed jobs has not started after 30 min/
  );
});

test("a tick that died after the rerun call and before the save does not re-run twice", async () => {
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // A tick asked GitHub for the re-run and died before its save: the stored batch has no
  // `rerun`, and GitHub ran attempt 2 of the push run, red again.
  const run = pushRunOf(h, f);
  await h.gh.rerunFailedJobs(run.id);
  h.rerunCi(f.candidateSha, { pass: false });
  assert.equal(run.runAttempt, 2);
  assert.equal("rerun" in (await h.state()).inFlight, false);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), [run.id], "no new rerun call");
  assert.equal(types(state).includes("flaky-rerun"), false);
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.match(result.decisions.join("\n"), /b1: its failed push run\(s\) were re-run already/);
});

test("base-check, infra-retry and hang-bisection candidates are never re-run", async () => {
  // A base check: the batch on the unverified base is re-run, the bare base never is.
  const base = rerunHarness();
  base.world.brokenBases.add(BASE0);
  const batch = await startBatch(base, [1, 2]);
  base.runCi(batch.candidateSha);
  await base.tick(); // flaky-rerun of the batch
  base.rerunCi(batch.candidateSha, { pass: false });
  await base.tick(); // base check pushed
  let state = await base.state();
  assert.equal(state.inFlight.kind, "base-check");
  base.runCi(BASE0, { kind: "base-check" });
  assert.equal(base.gh.workflowRuns.at(-1).conclusion, "failure", "its push run failed");
  await base.tick(); // base-check red: base-red pause
  state = await base.state();
  assert.equal(state.paused.reason, "base-red");
  assert.deepEqual(rerunCalls(base), [pushRunOf(base, batch).id], "the batch only");
  assert.deepEqual(
    state.history.filter((e) => e.type === "flaky-rerun").map((e) => e.batchId),
    ["b1"]
  );

  // An infra retry: red with a test failure on the retry, classified at once.
  const infra = rerunHarness();
  await greenBase(infra);
  infra.world.culprits.add(2);
  const first = await startBatch(infra, [1, 2]);
  infra.runCi(first.candidateSha, { infra: true });
  await infra.tick();
  state = await infra.state();
  assert.equal(state.inFlight.attempts, 1, "infra retry");
  infra.runCi(first.candidateSha);
  assert.equal(infra.gh.workflowRuns.at(-1).conclusion, "failure");
  await infra.tick();
  state = await infra.state();
  assert.deepEqual(rerunCalls(infra), []);
  assert.equal(types(state).includes("flaky-rerun"), false);
  assert.equal(state.counters.bisections, 1);

  // A hang bisection: a segment red with an ordinary test failure is split at once.
  const hang = rerunHarness();
  await greenBase(hang);
  hang.world.hangs.add(3);
  await startBatch(hang, [1, 2, 3, 4]);
  await ciTick(hang); // infra retry of the batch
  state = await ciTick(hang); // suspected hang → hang bisection, [1, 2] first
  assert.equal(state.inFlight.bisect.hang, true);
  hang.world.culprits.add(1);
  state = await ciTick(hang); // [1, 2] red (#1's test fails)
  assert.equal(hang.gh.workflowRuns.at(-1).conclusion, "failure");
  assert.deepEqual(rerunCalls(hang), []);
  assert.equal(types(state).includes("flaky-rerun"), false);
  assert.deepEqual(nums(state.inFlight.prs), [1], "split at once");
});

test("a refused rerun (403, 404, 422) is noted and the batch is classified as today", async () => {
  for (const status of [403, 404, 422, undefined]) {
    const h = rerunHarness();
    const attempts = [];
    h.gh.writeError = (method, args) => {
      if (method !== "rerunFailedJobs") return null;
      attempts.push(args[0]);
      const message = `POST /repos/acme/widgets/actions/runs/${args[0]}/rerun-failed-jobs`;
      return status
        ? Object.assign(new Error(`${message} → ${status}`), { status })
        : new Error(`${message}: socket hang up`);
    };
    const { f, result, state } = await redBatchTicked(h);
    assert.deepEqual(attempts, [pushRunOf(h, f).id], String(status));
    assert.equal(types(state).includes("flaky-rerun"), false, String(status));
    assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
    assert.equal("rerun" in state.inFlight, false);
    assert.equal(state.counters.bisections, 1, "classified in the same tick");
    assert.match(
      result.decisions.join("\n"),
      new RegExp(`b1: re-run of workflow run ${pushRunOf(h, f).id} refused`),
      String(status)
    );
    // the history keeps a trace of the refusal on the checks-red of that classification
    const red = state.history.filter((e) => e.type === "checks-red");
    assert.equal(red.length, 1);
    if (status) assert.equal(red[0].detail, `Gate / CI; re-run refused (${status})`);
    else {
      assert.ok(red[0].detail.startsWith("Gate / CI; re-run refused (POST "), red[0].detail);
      assert.ok(red[0].detail.endsWith(")"), red[0].detail);
      assert.ok(!red[0].detail.includes("\n"));
      assert.ok(red[0].detail.length <= "Gate / CI; re-run refused ()".length + 100);
    }
  }

  // The listing of the candidate's workflow runs fails when the re-run is asked for: the same.
  const h = rerunHarness();
  const list = h.gh.listWorkflowRuns.bind(h.gh);
  let listings = 0;
  h.gh.listWorkflowRuns = async (query) => {
    listings += 1;
    // the first listing of the tick decides which check runs are the candidate's (pushCheckRuns)
    if (listings === 2) throw new Error("GET /actions/runs → 502: Bad Gateway");
    return list(query);
  };
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  listings = 0;
  h.runCi(f.candidateSha);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.equal(
    state.history.find((e) => e.type === "checks-red").detail,
    "Gate / CI; re-run refused (workflow runs unreadable)"
  );
  assert.match(result.decisions.join("\n"), /b1: workflow runs unreadable, failed jobs not re-run/);
});

test("dry-run refuses rerunFailedJobs", async () => {
  assert.ok(GH_WRITE_METHODS.includes("rerunFailedJobs"));
  assert.ok(WRITE_METHODS.includes("rerunFailedJobs"), "the test fakes count it as a write");
  const guard = createHarness();
  const violations = [];
  assert.throws(
    () => readOnlyGitHub(guard.gh, violations).rerunFailedJobs(7),
    /dry-run: refused GitHub write rerunFailedJobs\(\)/
  );
  assert.deepEqual(violations, ["rerunFailedJobs"]);

  // A dry-run tick on a red candidate plans the re-run and writes nothing.
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const before = await h.state();
  const writes = h.gh.writes.length;
  h.gh.readOnly = true;
  const result = await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, writes, "no write reached the client");
  assert.deepEqual(rerunCalls(h), []);
  assert.match(
    result.decisions.join("\n"),
    new RegExp(`\\[dry-run\\] would re-run the failed jobs of workflow run ${pushRunOf(h, f).id}`)
  );
  assert.equal(result.state.history.at(-1).type, "flaky-rerun", "the plan");
  assert.deepEqual(await h.state(), before, "nothing saved");
});

test("flakyReruns 0 disables it", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 0 });
  const { f, state } = await redBatchTicked(h);
  assert.equal(pushRunOf(h, f).conclusion, "failure", "a re-run was possible");
  assert.deepEqual(rerunCalls(h), []);
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
});

test("a state without rerun loads", async () => {
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  // the in-flight record as the code before the re-run wrote it
  assert.equal("rerun" in (await h.state()).inFlight, false);
  assert.deepEqual(validateState(await h.state()), []);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("flaky-rerun"), "such a batch is re-run like a new one");
  assert.deepEqual(validateState(state), [], "a record with a re-run is valid");
  const { rerun } = state.inFlight;
  for (const bad of [
    null,
    "x",
    { ...rerun, ref: 7 },
    { ...rerun, requestedAt: "never" },
    { ...rerun, afterMs: "1" },
    { ...rerun, runIds: ["1"] },
    { ...rerun, runIds: [0] },
    { ...rerun, jobs: [7] },
  ]) {
    const errors = validateState({ ...state, inFlight: { ...state.inFlight, rerun: bad } });
    assert.ok(errors.includes("inFlight.rerun"), JSON.stringify(bad));
  }
});

test("a red batch at the landing stage leaves it before its failed jobs are re-run", async () => {
  const h = rerunHarness({ actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  // the Gate of the blessed candidate fails on a later run (a manual re-run of the job)
  h.clock.advance(1);
  const at = h.clock.now();
  const run = pushRunOf(h, f);
  const id = h.world.runSeq++;
  h.gh.annotations.set(id, [
    { path: "tests/unit/a.test.ts", title: "a fails", message: "boom", level: "failure" },
  ]);
  h.gh.checkRuns.get(f.candidateSha).push({
    id,
    name: "Gate / CI",
    status: "completed",
    conclusion: "failure",
    startedAt: at,
    completedAt: at,
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: run.checkSuiteId,
  });
  run.conclusion = "failure";
  h.clock.advance(1);
  await h.tick();
  const state = await h.state();
  assert.equal(state.history.at(-1).type, "flaky-rerun");
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(state.inFlight.landAttempts, 1, "the count belongs to the candidate: kept (W3)");
  assert.equal(state.inFlight.rerun.ref, f.candidateRef);
  assert.equal(newestLand(h, f.candidateSha), "failure", "its land status is withdrawn");
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual(
    h.calls.filter((c) => c.name === "rerunFailedJobs").map((c) => c.client),
    ["app"],
    "the App's client, not the owner's landing client"
  );
});

test("the flaky-rerun and checks-green details list at most five jobs", async () => {
  const h = rerunHarness();
  await greenBase(h);
  // #1 fails seven test jobs (and the Gate that needs them): eight failed jobs
  h.world.hangs.add(1);
  h.world.hangRuns = Array.from({ length: 7 }, (_, i) => ({
    name: `Unit Tests (${i + 1}/8)`,
    conclusion: "failure",
    annotations: [
      { path: `tests/unit/t${i}.test.ts`, title: `test ${i}`, message: "boom", level: "failure" },
    ],
  }));
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  let state = await h.state();
  const listed =
    "Gate / CI, Unit Tests (1/8), Unit Tests (2/8), Unit Tests (3/8), Unit Tests (4/8), +3 more";
  assert.equal(
    state.history.at(-1).detail,
    `re-running the failed jobs of b1 once (${listed}) before bisecting`
  );
  assert.equal(state.inFlight.rerun.jobs.length, 8, "the record keeps every job it waits for");
  assert.equal(h.rerunCi(f.candidateSha, { pass: true }).length, 8);
  await h.tick();
  state = await h.state();
  assert.equal(
    state.history.find((e) => e.type === "checks-green").detail,
    `green after re-running ${listed} (flaky)`
  );
});

// A candidate turns red when its first job fails, while its workflow run is still in progress
// (the matrices are fail-fast: false; the aggregate job waits for every job). GitHub re-runs the
// failed jobs of a COMPLETED run only, so the queue waits for the candidate's runs to conclude.

/** A batch of `prs` on a green base, red because of `culprit`, its push run still in progress. */
async function redWhileRunning(h, { prs = [1, 2], culprit = 2 } = {}) {
  await greenBase(h);
  h.world.culprits.add(culprit);
  const f = await startBatch(h, prs);
  h.runCi(f.candidateSha, { concluded: false });
  return f;
}

/** Minutes from the clock of `h` to `startedAt` + checksTimeoutMinutes. */
const minutesToChecksTimeout = (h, f) =>
  (Date.parse(f.startedAt) + h.config.checksTimeoutMinutes * 60_000 - Date.parse(h.clock.now())) /
  60_000;

const decided = (result, text) => result.decisions.some((line) => line.includes(text));

test("a red candidate whose run is still in progress waits: no rerun call, no bisection, no checks-red classification yet", async () => {
  const h = rerunHarness();
  const f = await redWhileRunning(h);
  const run = pushRunOf(h, f);
  assert.deepEqual([run.status, run.conclusion], ["in_progress", null]);
  for (const minutes of [0, 5, 60]) {
    h.clock.advance(minutes);
    const result = await h.tick();
    const state = await h.state();
    assert.deepEqual(rerunCalls(h), [], `${minutes}`);
    assert.deepEqual(types(state), ["batch-started"], "no checks-red, no bisection, no re-run");
    assert.deepEqual(state.inFlight, f, "nothing is stored for the wait");
    assert.equal(state.counters.redBatches, 0);
    assert.equal(state.counters.bisections, 0);
    assert.deepEqual(h.writesOf("removeLabel"), []);
    assert.ok(
      decided(
        result,
        `b1: waiting for 1 run(s) of ${f.candidateRef} to conclude before re-running the failed jobs`
      ),
      result.decisions.join("\n")
    );
  }
});

test("a red candidate whose run is still in progress waits, then the run concludes: flaky-rerun, exactly one call", async () => {
  const h = rerunHarness();
  const f = await redWhileRunning(h);
  await h.tick(); // waits
  const run = pushRunOf(h, f);
  assert.deepEqual(h.concludeRun(f.candidateSha), [run.id]);
  assert.equal(run.conclusion, "failure");
  await h.tick();
  let state = await h.state();
  assert.deepEqual(rerunCalls(h), [run.id], "exactly one call, on the concluded run");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  assert.equal(
    state.history.at(-1).detail,
    "re-running the failed jobs of b1 once (Gate / CI) before bisecting"
  );
  assert.equal(state.inFlight.rerun.ref, f.candidateRef);
  assert.deepEqual(state.inFlight.rerun.runIds, [run.id]);
  assert.equal(state.inFlight.rerun.requestedAt, h.clock.now());
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.counters.bisections, 0);

  // the re-run fails: classified as today, still one call
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  state = await h.state();
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.deepEqual(rerunCalls(h), [run.id]);
  assert.equal(state.counters.redBatches, 1);
});

test("the wait for the run to conclude is bounded by checksTimeoutMinutes", async () => {
  const h = rerunHarness();
  const f = await redWhileRunning(h);
  h.clock.advance(minutesToChecksTimeout(h, f) - 1);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started"], "still waiting one minute before the bound");
  h.clock.advance(1);
  const result = await h.tick();
  state = await h.state();
  assert.deepEqual(rerunCalls(h), [], "the re-run is skipped");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
  assert.equal(state.history[1].detail, "Gate / CI", "classified as today");
  assert.equal(state.counters.redBatches, 1);
  assert.equal(state.counters.bisections, 1);
  assert.ok(
    decided(
      result,
      `b1: 1 run(s) of ${f.candidateRef} not concluded after ` +
        `${h.config.checksTimeoutMinutes} min: failed jobs not re-run`
    ),
    result.decisions.join("\n")
  );
});

test("a tick that died after the rerun call adopts the re-run in flight: no second call, no classification while attempt 2 runs", async () => {
  for (const pass of [false, true]) {
    const h = rerunHarness();
    await greenBase(h);
    h.world.culprits.add(2);
    const f = await startBatch(h, [1, 2]);
    h.runCi(f.candidateSha);
    // A tick asked GitHub for the re-run and died before its save: the stored batch has no
    // `rerun`, and GitHub lists attempt 2 of the push run, queued.
    const run = pushRunOf(h, f);
    await h.gh.rerunFailedJobs(run.id);
    assert.deepEqual([run.runAttempt, run.status], [2, "queued"]);
    const gate = h.gh.checkRuns.get(f.candidateSha).find((r) => r.name === "Gate / CI");
    const result = await h.tick();
    let state = await h.state();
    assert.deepEqual(rerunCalls(h), [run.id], "no second call");
    assert.deepEqual(types(state), ["batch-started"], "no checks-red, no flaky-rerun");
    assert.deepEqual(state.inFlight.rerun, {
      ref: f.candidateRef,
      requestedAt: h.clock.now(),
      afterMs: Date.parse(gate.completedAt),
      runIds: [run.id],
      jobs: ["Gate / CI"],
    });
    const { rerun, ...rest } = state.inFlight;
    void rerun;
    assert.deepEqual(rest, f);
    assert.equal(state.counters.redBatches, 1, "a red batch, counted when its re-run is adopted");
    assert.ok(
      decided(result, `b1: a re-run of its failed jobs is in flight (workflow run ${run.id})`),
      result.decisions.join("\n")
    );

    // attempt 2 starts and runs past the 30-minute guard: still waiting
    h.startRerun(f.candidateSha);
    h.clock.advance(RERUN_START_MINUTES + 10);
    await h.tick();
    state = await h.state();
    assert.deepEqual(types(state), ["batch-started"], "no classification while attempt 2 runs");
    assert.deepEqual(rerunCalls(h), [run.id]);

    h.rerunCi(f.candidateSha, { pass });
    await h.tick();
    state = await h.state();
    assert.deepEqual(rerunCalls(h), [run.id], "never a second call");
    assert.equal(types(state).includes("flaky-rerun"), false);
    assert.equal(state.counters.redBatches, 1, "counted once");
    if (pass) {
      assert.equal(
        state.history.find((e) => e.type === "checks-green").detail,
        "green after re-running Gate / CI (flaky)"
      );
      assert.ok(types(state).includes("landed"));
      assert.equal(h.gh.pulls.get(2).merged, true);
      assert.equal(state.inFlight, null);
    } else {
      assert.deepEqual(types(state), [
        "batch-started",
        "checks-red",
        "bisect-split",
        "batch-started",
      ]);
      assert.equal(state.counters.bisections, 1);
    }
  }
});

test("a re-run whose jobs start late is not out-waited by the 30-minute guard while attempt 2 is not completed", async () => {
  const h = rerunHarness();
  const { f, state: before } = await redBatchTicked(h);
  const run = pushRunOf(h, f);
  assert.deepEqual([run.runAttempt, run.status], [2, "queued"]);
  h.clock.advance(RERUN_START_MINUTES + 5); // GitHub has not started the queued attempt yet
  let result = await h.tick();
  let state = await h.state();
  assert.deepEqual(state.history, before.history, "the old failure is not classified");
  assert.deepEqual(state.inFlight, before.inFlight);
  assert.match(result.decisions.join("\n"), /b1: waiting for the re-run of its failed jobs/);
  h.startRerun(f.candidateSha);
  h.clock.advance(30);
  result = await h.tick();
  state = await h.state();
  assert.deepEqual(state.history, before.history, "attempt 2 in progress: still waiting");
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  state = await h.state();
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.deepEqual(rerunCalls(h), [run.id], "exactly one call");
});

test("a re-run still not concluded at checksTimeoutMinutes: its candidate is classified", async () => {
  const h = rerunHarness();
  const { f, state: before } = await redBatchTicked(h);
  h.startRerun(f.candidateSha);
  h.clock.advance(minutesToChecksTimeout(h, f) - 1);
  await h.tick();
  assert.deepEqual((await h.state()).history, before.history, "waiting one minute before");
  h.clock.advance(1);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state).slice(-3), ["checks-red", "bisect-split", "batch-started"]);
  assert.deepEqual(rerunCalls(h), [pushRunOf(h, f).id]);
  assert.ok(
    decided(
      result,
      `b1: the re-run of its failed jobs has not concluded after ` +
        `${h.config.checksTimeoutMinutes} min: classifying the failure`
    ),
    result.decisions.join("\n")
  );
});

test("a person re-ran the jobs by hand: the queue waits for that attempt and never asks for another", async () => {
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const run = pushRunOf(h, f);
  assert.deepEqual(h.manualRerun(f.candidateSha), [run.id], "a person re-runs before the tick");
  await h.tick();
  let state = await h.state();
  assert.deepEqual(rerunCalls(h), [], "the queue asks for nothing");
  assert.deepEqual(types(state), ["batch-started"]);
  assert.deepEqual(state.inFlight.rerun.runIds, [run.id]);
  h.startRerun(f.candidateSha);
  h.clock.advance(15);
  await h.tick();
  assert.deepEqual(rerunCalls(h), []);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  state = await h.state();
  assert.deepEqual(rerunCalls(h), [], "red after that attempt: never another re-run");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "bisect-split", "batch-started"]);
});

test("two push workflows on one candidate, one re-run accepted and one refused: the refused run's failures are classified once the accepted re-run has concluded; checks-red carries the refusal", async () => {
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha); // workflow CI: Gate / CI fails, concluded
  const ci = pushRunOf(h, f);
  // workflow Lint, a second push run of the same ref: its job failed, the run still in progress
  const suite = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "in_progress",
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
  const attempts = [];
  h.gh.writeError = (method, args) => {
    if (method !== "rerunFailedJobs") return null;
    attempts.push(args[0]);
    return args[0] === lint.id ? Object.assign(new Error("refused → 403"), { status: 403 }) : null;
  };
  let result = await h.tick();
  assert.deepEqual(attempts, [], "one of the two runs is still in progress: no call");
  assert.ok(
    decided(result, `b1: waiting for 1 run(s) of ${f.candidateRef} to conclude`),
    result.decisions.join("\n")
  );
  h.concludeRun(f.candidateSha);
  assert.equal(lint.conclusion, "failure");
  await h.tick();
  let state = await h.state();
  assert.deepEqual(attempts.sort(), [ci.id, lint.id].sort(), "both asked once");
  assert.deepEqual(rerunCalls(h), [ci.id], "only CI's was accepted");
  assert.deepEqual(types(state), ["batch-started", "checks-red", "flaky-rerun"]);
  assert.equal(state.history[1].detail, "Gate / CI, Lint; re-run refused (403)");
  assert.deepEqual(state.inFlight.rerun.runIds, [ci.id]);
  assert.deepEqual(state.inFlight.rerun.jobs, ["Gate / CI"]);

  await h.tick(); // CI's attempt 2 is queued: waiting
  assert.deepEqual(types(await h.state()), ["batch-started", "checks-red", "flaky-rerun"]);

  assert.deepEqual(h.rerunCi(f.candidateSha, { pass: true }), ["Gate / CI"]);
  result = await h.tick();
  state = await h.state();
  assert.deepEqual(types(state), [
    "batch-started",
    "checks-red",
    "flaky-rerun",
    "checks-red",
    "bisect-split",
    "batch-started",
  ]);
  assert.equal(state.history[3].detail, "Lint", "the refused run's failure, classified");
  assert.deepEqual(attempts.length, 2, "no call after the re-run");
  assert.equal(state.counters.redBatches, 1);
});

test("the re-run wait watches the runs it re-ran, not another run a person re-ran earlier", async () => {
  const h = rerunHarness();
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha); // workflow CI: Gate / CI fails, concluded
  const ci = pushRunOf(h, f);
  // workflow Quality, a second push run of the same ref: a person re-ran it earlier, and its
  // attempt 2 is completed and green
  const suite = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    conclusion: "success",
  });
  const quality = h.gh.workflowRuns.at(-1);
  quality.runAttempt = 2;
  h.gh.checkRuns.get(f.candidateSha).push({
    id: h.world.runSeq++,
    name: "Quality",
    status: "completed",
    conclusion: "success",
    startedAt: h.clock.now(),
    completedAt: h.clock.now(),
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: suite,
  });
  // GitHub accepts the queue's call and does not show CI's attempt 2 yet
  h.gh.rerunHidden = true;
  await h.tick();
  let state = await h.state();
  assert.deepEqual(rerunCalls(h), [ci.id], "only CI's failed run is re-run");
  assert.deepEqual(state.inFlight.rerun.runIds, [ci.id]);
  const before = state;

  h.clock.advance(5);
  const result = await h.tick();
  state = await h.state();
  assert.deepEqual(state.history, before.history, "Quality's attempt 2 is not CI's re-run");
  assert.deepEqual(state.inFlight, before.inFlight);
  assert.deepEqual(rerunCalls(h), [ci.id], "no second call");
  assert.match(result.decisions.join("\n"), /b1: waiting for the re-run of its failed jobs/);

  // CI's attempt 2 appears, then concludes green
  Object.assign(ci, { runAttempt: 2, status: "queued", conclusion: null });
  await h.tick();
  assert.deepEqual((await h.state()).history, before.history, "attempt 2 queued: waiting");
  assert.deepEqual(h.rerunCi(f.candidateSha, { pass: true }), ["Gate / CI"]);
  await h.tick();
  state = await h.state();
  assert.equal(
    state.history.find((e) => e.type === "checks-green").detail,
    "green after re-running Gate / CI (flaky)"
  );
  assert.ok(types(state).includes("landed"));
  assert.equal(h.gh.pulls.get(2).merged, true);
  assert.equal(state.inFlight, null);
  assert.deepEqual(rerunCalls(h), [ci.id]);
  assert.equal(types(state).includes("bisect-split"), false);
});

test("a red batch at the landing stage loses its land status on the first red tick, while it waits", async () => {
  const h = rerunHarness({ actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  // a job of the blessed candidate fails, and its workflow run is still in progress
  h.clock.advance(1);
  const at = h.clock.now();
  const run = pushRunOf(h, f);
  const id = h.world.runSeq++;
  h.gh.annotations.set(id, [
    { path: "tests/unit/a.test.ts", title: "a fails", message: "boom", level: "failure" },
  ]);
  h.gh.checkRuns.get(f.candidateSha).push({
    id,
    name: "Gate / CI",
    status: "completed",
    conclusion: "failure",
    startedAt: at,
    completedAt: at,
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: run.checkSuiteId,
  });
  Object.assign(run, { status: "in_progress", conclusion: null });
  h.clock.advance(1);
  const result = await h.tick();
  let state = await h.state();
  assert.deepEqual(types(state), ["batch-started"], "it only waits");
  assert.deepEqual(rerunCalls(h), []);
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(state.inFlight.landAttempts, 1, "the count belongs to the candidate: kept (W3)");
  assert.equal("rerun" in state.inFlight, false);
  assert.equal(newestLand(h, f.candidateSha), "failure", "its land status is withdrawn");
  assert.deepEqual(h.world.lands, []);
  assert.match(result.decisions.join("\n"), /b1: waiting for 1 run\(s\) of /);

  // the run concludes: re-run from the testing stage, the status stays withdrawn
  h.concludeRun(f.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(state.history.at(-1).type, "flaky-rerun");
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.deepEqual(rerunCalls(h), [run.id]);
});

test("base moved during the landing: push refused → the same PRs are recomposed on the new tip", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const MANUAL = fakeSha("manual-merge");
  // Merged by hand between the tick's tip read (equal to the stored base) and the push.
  h.world.baseMovesOnLand = MANUAL;
  await h.tick();
  const state = await h.state();
  assert.equal(h.world.lands.length, 1);
  assert.equal(h.world.lands[0].expectedBaseSha, BASE0);
  assert.ok(types(state).includes("land-rejected"));
  assert.ok(!types(state).includes("landed"));
  assert.equal(state.inFlight.batchId, "b2");
  assert.equal(state.inFlight.baseSha, MANUAL);
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.deepEqual(h.writesOf("removeLabel"), []);
});

// A candidate is blessed only on the base it was composed on: the stored baseSha comes from the
// state branch, and a commit E that is not the base tip (planted, or rewound away) would otherwise
// get the land status on a candidate that carries E, mergeable by hand as a fast-forward.
for (const landing of ["merge-ff", "squash-api"]) {
  test(`live ${landing}: a stored base that is not the base tip → nothing blessed, recomposed on the real tip`, async () => {
    const h = createHarness({ mode: "live", landing, actor: "owner" });
    // E was never pushed to the base; the candidate honestly merges the approved heads onto it.
    const E = fakeSha("planted-base");
    h.gh.branches.set(BASE, E);
    const f = await startBatch(h, [1, 2]);
    assert.equal(f.baseSha, E);
    h.gh.branches.set(BASE, BASE0);
    h.runCi(f.candidateSha);
    await h.tick();
    const state = await h.state();
    assert.deepEqual(statusCalls(h), [], "no land status written, on the candidate or a PR head");
    assert.deepEqual(h.world.lands, [], "no landing attempted");
    assert.ok(!types(state).includes("land-blessed"));
    const rejected = state.history.find((e) => e.type === "land-rejected");
    assert.equal(
      rejected.detail,
      `base moved: base ${BASE} is at ${BASE0}, expected ${E}; recomposing`
    );
    assert.equal(state.paused, null);
    assert.equal(state.inFlight.baseSha, BASE0, "recomposed on the real tip");
    assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
    assert.notEqual(state.inFlight.candidateSha, f.candidateSha);
  });
}

test("live: a batch stored at the landing stage whose base moved is not blessed again; its success is withdrawn", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]); // a previous tick blessed it and died
  const MANUAL = fakeSha("manual-merge");
  h.gh.branches.set(BASE, MANUAL);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
    "not blessed again; the previous tick's success is turned into failure"
  );
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.deepEqual(h.world.lands, []);
  assert.match(state.history.find((e) => e.type === "land-rejected").detail, /^base moved/);
  assert.equal(state.inFlight.baseSha, MANUAL);
  assert.equal(state.inFlight.stage, "testing");
  assert.deepEqual(nums(state.inFlight.prs), [1]);
});

test("shadow with a moved base: would-land as before, no land-rejected", async () => {
  const h = createHarness({ mode: "shadow" });
  await greenBatch(h, [1]);
  h.gh.branches.set(BASE, fakeSha("merged-by-another-path"));
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "would-land"]);
  assert.equal(
    state.history.at(-1).detail,
    `shadow mode: would merge-ff onto ${head12(BASE0)}`,
    "still judged on the stored base"
  );
  assert.equal(state.paused, null);
  assert.equal(state.inFlight, null);
  assert.deepEqual(statusCalls(h), []);
});

test("live: a base branch that does not exist → paused error, nothing blessed, nothing landed", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  h.gh.branches.delete(BASE);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(statusCalls(h), [], "no commit status written");
  assert.deepEqual(h.world.lands, [], "no landing attempted");
  assert.ok(!types(state).includes("land-blessed"));
  assert.ok(!types(state).includes("land-rejected"), "not recomposed on a base that is gone");
  assert.equal(state.inFlight, null);
  assert.equal(state.paused?.reason, "error");
  assert.equal(state.paused.detail, `base ${BASE} not found: not blessed, not landed`);
  assert.equal(state.paused.baseSha, f.baseSha);
  assert.equal(lastBeforeStall(state).type, "error");
  assert.equal(lastBeforeStall(state).detail, state.paused.detail);
});

test("dry-run, live: a moved base is planned as a recomposition, nothing written", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  h.gh.branches.set(BASE, fakeSha("manual-merge"));
  const writes = h.gh.writes.length;
  h.gh.readOnly = true;
  const result = await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, writes);
  assert.ok(result.decisions.includes("[dry-run] b1: base moved, recomposing #1"));
  assert.ok(!result.decisions.some((d) => d.includes("would land b1")));
  assert.equal((await h.state()).inFlight.candidateSha, f.candidateSha, "nothing saved");
});

test("a PR whose head moved during CI is dropped before landing; the rest is recomposed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2, 3]);
  h.runCi(f.candidateSha);
  h.gh.pulls.get(2).headSha = fakeSha("new-push");
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, [], "a stale approval never lands");
  const rejected = state.history.find((e) => e.type === "land-rejected");
  assert.deepEqual(rejected.prs, [2]);
  assert.match(rejected.detail, /#2 head moved/);
  assert.deepEqual(nums(state.inFlight.prs), [1, 3]);
});

test("a PR unlabeled during CI (approval withdrawn) is not landed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  h.gh.pulls.get(1).labels = [];
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.match(
    state.history.find((e) => e.type === "land-rejected").detail,
    /#1 queue label removed/
  );
  assert.deepEqual(nums(state.inFlight.prs), [2]);
});

test("manual pause and resume: no composition while paused, even when the base moves", async () => {
  const h = createHarness();
  h.addPr(1);
  await h.tick({ action: "pause", reason: "release cut" });
  let state = await h.state();
  assert.deepEqual(state.paused, {
    reason: "manual",
    since: state.paused.since,
    baseSha: null,
    detail: "release cut",
    issue: null,
  });
  assert.deepEqual(types(state), ["paused"]);
  assert.equal(h.world.pushes.length, 0);
  assert.equal(h.world.upserts.length, 1, "the dashboard is still updated while paused");

  h.gh.branches.set(BASE, fakeSha("moved"));
  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "manual", "a manual pause never auto-resumes");
  assert.equal(h.world.pushes.length, 0);

  await h.tick({ action: "resume" });
  state = await h.state();
  assert.equal(state.paused, null);
  assert.deepEqual(types(state), ["paused", "resumed", "batch-started"]);
  assert.equal(h.world.pushes.length, 1);
});

test("a manual pause freezes an in-flight green candidate until resume", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick({ action: "pause" });
  assert.deepEqual(h.world.lands, []);
  assert.equal((await h.state()).inFlight.candidateSha, f.candidateSha);
  await h.tick({ action: "resume" });
  assert.equal(h.world.lands.length, 1);
  assert.equal(h.gh.pulls.get(1).merged, true);
});

test("dry-run: observes and plans with ZERO writes (no push, comment, label, state, dashboard)", async () => {
  const h = createHarness();
  h.addPr(1);
  h.addPr(2);
  h.world.eligibilityActions = (pr) =>
    pr.number === 2
      ? [
          { type: "comment", pr: 2, key: "not-approver", body: "label by a non-approver" },
          { type: "removeLabel", pr: 2, label: "omni-queue" },
        ]
      : [];
  const stray = `omni-queue/release-v9.9.9/b0-${"0".repeat(12)}`;
  h.gh.branches.set(stray, fakeSha("stray"));
  h.gh.readOnly = true;

  const result = await h.tick({ action: "dry-run" });
  assert.deepEqual(h.gh.writes, [], "no GitHub write attempted");
  assert.deepEqual(h.world.pushes, []);
  assert.deepEqual(h.world.upserts, []);
  assert.equal(h.gh.branches.has(STATE_BRANCH), false, "state not saved");
  assert.ok(h.gh.branches.has(stray), "stray ref not deleted");
  const plan = result.decisions.join("\n");
  assert.match(plan, /\[dry-run\] would comment on #2 \(not-approver\)/);
  assert.match(plan, /\[dry-run\] would remove label "omni-queue" from #2/);
  assert.match(plan, /\[dry-run\] would push [0-9a-f]{12} to omni-queue\/release-v9\.9\.9\/b1-/);
  assert.match(plan, /would delete omni-queue\/release-v9\.9\.9\/b0-/);
  assert.match(plan, /would update the dashboard issue/);
  assert.deepEqual(nums(result.state.inFlight.prs), [1], "the plan excludes the dequeued PR");
});

test("dry-run with a green live candidate does not land", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  const writes = h.gh.writes.length;
  h.gh.readOnly = true;
  const result = await h.tick({ action: "dry-run" });
  assert.deepEqual(h.world.lands, []);
  assert.equal(h.gh.writes.length, writes);
  assert.equal(h.gh.branches.get(BASE), BASE0);
  assert.ok(result.decisions.some((d) => d.includes(`would land b1 (${head12(f.candidateSha)})`)));
});

test("dry-run guard: every GitHub write is refused AND recorded, reads pass through", async () => {
  const h = createHarness();
  const violations = [];
  const guarded = readOnlyGitHub(h.gh, violations);
  for (const method of GH_WRITE_METHODS) {
    assert.throws(() => guarded[method](1, "x"), /dry-run: refused GitHub write/, method);
  }
  assert.deepEqual(violations, [...GH_WRITE_METHODS]);
  assert.deepEqual(h.gh.writes, [], "nothing reached the client");
  assert.equal(await guarded.getBranchSha(BASE), BASE0, "reads still work");

  const calls = [];
  const raw = readOnlyGitHub(
    { request: async (method, path) => calls.push([method, path]) },
    violations
  );
  await raw.request("GET", "/repos/acme/widgets");
  assert.throws(() => raw.request("POST", "/repos/acme/widgets/issues"), /refused/);
  assert.deepEqual(calls, [["GET", "/repos/acme/widgets"]]);
  assert.equal(violations.at(-1), "request POST");
});

test("an unknown eligibility action aborts the tick before any write", async () => {
  const h = createHarness();
  h.addPr(1);
  h.modules.eligibility.evaluateEligibility = (pr) => ({
    eligible: false,
    reasons: [{ code: "no-label", detail: "" }],
    actions: [{ type: "bogus", pr: pr.number }],
    approval: { valid: false, actor: null, labeledAt: null, reason: "no-label" },
    protectedSurface: false,
  });
  await assert.rejects(h.tick(), /unknown eligibility action: bogus/);
  assert.deepEqual(h.gh.writes, []);
  assert.deepEqual(h.world.pushes, []);
});

test("eligibility actions are executed (comment-once and label removal) before selection", async () => {
  const h = createHarness();
  h.addPr(1);
  h.addPr(2);
  h.world.eligibilityActions = (pr) =>
    pr.number === 2
      ? [
          { type: "comment", pr: 2, key: "head-changed", body: "head changed after the label" },
          { type: "removeLabel", pr: 2, label: "omni-queue" },
        ]
      : [];
  await h.tick();
  assert.deepEqual(
    h.writesOf("commentOnce").map((w) => w.args.slice(0, 2)),
    [[2, "head-changed"]]
  );
  assert.deepEqual(
    h.writesOf("removeLabel").map((w) => w.args),
    [[2, "omni-queue"]]
  );
  assert.deepEqual(nums((await h.state()).inFlight.prs), [1]);
  await h.tick();
  assert.equal(commentsWithKey(h, 2, "head-changed").length, 1, "comment posted once");
});

test("composition exclusions: base conflict leaves the queue, batch conflict stays queued", async () => {
  const h = createHarness();
  h.world.baseConflicts.add(2);
  h.world.batchConflicts.add(3);
  for (const n of [1, 2, 3]) h.addPr(n);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  assert.deepEqual(
    h.writesOf("removeLabel").map((w) => w.args),
    [[2, "omni-queue"]]
  );
  assert.equal(
    commentsWithKey(h, 2, `base-conflict:${head12(h.gh.pulls.get(2).headSha)}`).length,
    1
  );
  const dequeued = state.history.find((e) => e.type === "pr-dequeued");
  assert.deepEqual(dequeued.prs, [2]);
  assert.equal(dequeued.detail, "base-conflict");
  const skipped = state.history.find((e) => e.type === "pr-skipped-conflict");
  assert.deepEqual(skipped.prs, [3]);
  assert.deepEqual(h.gh.pulls.get(3).labels, ["omni-queue"]);
  assert.match(state.history.find((e) => e.type === "batch-started").detail, /#3 batch-conflict/);
});

test("squash-api landing with a tree divergence pauses the queue and opens an issue", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api" });
  h.world.squashResult = {
    ok: false,
    reason: "tree-divergence",
    merged: [1, 2],
    actualTree: "e".repeat(40),
  };
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, [
    {
      mode: "squash-api",
      base: BASE,
      prs: [1, 2],
      expectedBaseSha: f.baseSha,
      candidateTreeSha: f.treeSha,
    },
  ]);
  const [issue] = h.writesOf("createIssue");
  assert.equal(issue.args[0].title, `🛑 omni-queue tree divergence: ${BASE}`);
  assert.match(issue.args[0].body, new RegExp("e".repeat(40)));
  assert.equal(state.paused.reason, "tree-divergence");
  assert.equal(state.paused.issue, h.gh.issues[0].number);
  assert.equal(state.inFlight, null);
  assert.ok(types(state).includes("tree-divergence"));
});

test("squash-api landing that succeeds records the new base tip", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  const landed = state.history.find((e) => e.type === "landed");
  assert.equal(landed.sha, fakeSha(`squash:${BASE0}`));
  assert.equal(state.counters.landedPrs, 1);
  // the squash commit (same tree as the tested candidate) is the green base verdict
  assert.deepEqual(state.baseChecks, [
    {
      baseSha: fakeSha(`squash:${BASE0}`),
      ref: f.candidateRef,
      status: "green",
      startedAt: f.startedAt,
      signatures: [],
    },
  ]);
});

test("a landing failure other than base-moved/divergence pauses with reason error", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api" });
  h.world.squashResult = { ok: false, reason: "merge-failed", merged: [1], detail: "405" };
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.match(state.paused.detail, /merge-failed/);
  assert.equal(lastBeforeStall(state).type, "error");
});

// ───────────── the land status (omni-queue/land) and the owner's landing credential ─────────────

const LAND_TOKEN_MISSING = 'landing needs OMNI_QUEUE_LAND_TOKEN (landing.actor is "owner")';
const checksUrlOf = (sha) => `https://github.com/acme/widgets/commit/${sha}/checks`;
const statusCalls = (h) => h.calls.filter((c) => c.name === "createCommitStatus");
/**
 * Why a batch that left the landing stage without landing (dropped, recomposed, paused, held, or
 * a failed tick's) has its land status withdrawn: withdrawAbandoned's one string.
 */
const LEFT_LANDING = "left the landing stage";
/** createCommitStatus args of the land status; the link is the candidate's checks. */
const landStatus = (batchId, sha, { why = null, candidateSha = sha } = {}) => [
  sha,
  {
    state: why ? "failure" : "success",
    context: "omni-queue/land",
    description: why
      ? `omni-queue ${batchId}: landing withdrawn (${why})`
      : `omni-queue ${batchId}: checks green`,
    targetUrl: checksUrlOf(candidateSha),
  },
];

/** A batch of `prs` in flight with green checks. */
async function greenBatch(h, prs) {
  const f = await startBatch(h, prs);
  h.runCi(f.candidateSha);
  return f;
}

test("live merge-ff: the candidate gets the land status from the App before the owner pushes", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  await h.tick();
  const order = h.calls
    .filter((c) => ["createCommitStatus", "landMergeFf"].includes(c.name))
    .map((c) => c.name);
  assert.deepEqual(order, ["createCommitStatus", "landMergeFf"]);
  const [status] = statusCalls(h);
  assert.equal(status.client, "app", "the land status is the App's");
  assert.deepEqual(status.args, landStatus(f.batchId, f.candidateSha));
  const landCall = h.calls.find((c) => c.name === "landMergeFf");
  assert.notEqual(h.landGit, h.git);
  assert.equal(landCall.args[0].git, h.landGit, "the owner's git pushes, not the App's");
  assert.deepEqual(h.landGh.writes, [], "a merge-ff landing writes nothing with the owner client");
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
  const blessed = state.history[2];
  assert.equal(blessed.batchId, f.batchId);
  assert.equal(blessed.sha, f.candidateSha);
  assert.deepEqual(blessed.prs, [1, 2]);
  assert.match(blessed.detail, /omni-queue\/land/);
  assert.match(blessed.detail, /\b1 commit/);
  assert.equal(state.paused, null);
});

function simulateLandingRejections(h, ...details) {
  const landMergeFf = h.modules.land.landMergeFf;
  h.modules.land.landMergeFf = (input) => {
    if (!details.length) return landMergeFf(input);
    h.calls.push({ name: "landMergeFf", args: [input] });
    return { ok: false, reason: "rejected", merged: [], detail: details.shift() };
  };
  h.deps.sleep = async (ms) => {
    h.calls.push({ name: "sleep", args: [ms] });
  };
}

const requiredStatusRejection = (context) =>
  `remote: GH013: Repository rule violations found for refs/heads/${BASE}. | ` +
  `remote: - Required status check "${context}" is expected.`;

test("live merge-ff: retries once after the ruleset has not seen the configured land status", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  h.config.landing.statusContext = "omni-queue/custom-land";
  const f = await greenBatch(h, [1]);
  simulateLandingRejections(h, requiredStatusRejection("omni-queue/custom-land"));

  const result = await h.tick();

  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
  assert.equal(state.paused, null);
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  assert.ok(result.decisions.some((d) => /status .* not yet visible.*retrying/.test(d)));
  const calls = h.calls.filter((c) =>
    ["createCommitStatus", "landMergeFf", "sleep"].includes(c.name)
  );
  assert.deepEqual(
    calls.map((c) => c.name),
    ["createCommitStatus", "landMergeFf", "sleep", "landMergeFf"]
  );
  assert.equal(calls[0].args[1].state, "success");
  assert.equal(calls[0].args[1].context, "omni-queue/custom-land");
  assert.deepEqual(calls[2].args, [5000]);
  assert.deepEqual(calls[3].args, calls[1].args);
});

test("live merge-ff: retries across ticks when the ruleset still expects the land status", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  const detail = requiredStatusRejection("omni-queue/land");
  simulateLandingRejections(h, detail, detail);

  await h.tick();

  let state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.inFlight.stage, "landing");
  assert.equal(state.inFlight.landingRetryTicks, 1);
  assert.equal(h.gh.branches.get(BASE), f.baseSha);
  const calls = h.calls.filter((c) =>
    ["createCommitStatus", "landMergeFf", "sleep"].includes(c.name)
  );
  assert.deepEqual(
    calls.map((c) => c.name),
    ["createCommitStatus", "landMergeFf", "sleep", "landMergeFf"]
  );
  assert.equal(newestLand(h, f.candidateSha), "success");

  await h.tick();
  state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.inFlight, null);
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  assert.equal(Object.keys(state.parked ?? {}).length, 0);
  assert.ok(!types(state).includes("pr-parked"));
  assert.ok(types(state).includes("landed"));
});

test("live merge-ff: GH013 for another status skips the five-second retry and holds for the next tick", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  const detail = requiredStatusRejection("omni-queue/land-other");
  simulateLandingRejections(h, detail);

  await h.tick();

  const state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.inFlight.stage, "landing");
  assert.equal(state.inFlight.landingRetryTicks, 1);
  assert.equal(h.gh.branches.get(BASE), f.baseSha);
  assert.equal(h.calls.filter((c) => c.name === "landMergeFf").length, 1);
  assert.equal(h.calls.filter((c) => c.name === "sleep").length, 0);
  assert.deepEqual(statusStates(h), ["success"]);
});

test("live merge-ff: GH013 rule lines are joined in code-unit order with duplicates removed", async () => {
  const h = createHarness({ mode: "live" });
  await greenBatch(h, [1]);
  const detail = [
    `remote: GH013: Repository rule violations found for refs/heads/${BASE}.`,
    "remote: - \u{1F600} emoji rule",
    "remote: - Zeta rule",
    "remote: - \uFF5E fullwidth rule",
    "remote: - 3rd rule",
    "remote: - alpha rule",
    "remote: - caf\u00E9 rule",
    "remote: - Zeta rule",
  ].join(" | ");
  await rejectUntilParked(h, detail);

  const state = await h.state();
  const event = state.history.find((e) => e.type === "pr-parked");
  assert.equal(
    event.detail,
    "3rd rule / Zeta rule / alpha rule / caf\u00E9 rule / \u{1F600} emoji rule / \uFF5E fullwidth rule"
  );
});

async function rejectUntilParked(h, detail) {
  assert.equal(LANDING_RETRY_TICKS, 3);
  simulateLandingRejections(h, ...Array(LANDING_RETRY_TICKS).fill(detail));
  for (let tick = 0; tick < LANDING_RETRY_TICKS; tick++) await h.tick();
}

test("live merge-ff: exhausted refusals withdraw the status, park the PRs and start the next batch", async () => {
  const h = createHarness({ mode: "live" });
  const alerts = captureEpisodeEmails(h);
  const f = await greenBatch(h, [1, 2]);
  h.addPr(3);
  const detail = requiredStatusRejection("Gate / Other");
  await rejectUntilParked(h, detail);

  const state = await h.state();
  assert.equal(state.paused, null);
  assert.deepEqual(nums(state.inFlight.prs), [3], "next batch started in the same tick");
  assert.equal(landCalls(h).length, LANDING_RETRY_TICKS);
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.equal(statusStates(h).filter((status) => status === "failure").length, 1);
  const event = state.history.find((e) => e.type === "pr-parked");
  assert.equal(event.batchId, f.batchId);
  assert.deepEqual(event.prs, [1, 2]);
  assert.match(event.detail, /Gate \/ Other/);
  assert.deepEqual(state.alertedEpisodes, [`parked:${f.batchId}`]);
  assert.equal(alerts.length, 1);
  assert.match(alerts[0].text, new RegExp(`batch ${f.batchId} hit a problem`));
  for (const { n, head } of f.prs) {
    assert.ok(h.gh.pulls.get(n).labels.includes(h.config.label));
    assert.ok(h.gh.pulls.get(n).labels.includes(h.config.parkedLabel));
    assert.equal(state.parked[n].head, head);
    assert.equal(state.parked[n].baseSha, f.baseSha);
    assert.equal(state.parked[n].retried, false);
    const comments = commentsWithKey(h, n, `parked:${head12(head)}`);
    assert.equal(comments.length, 1);
    assert.match(
      comments[0].body,
      /did not land.*Gate \/ Other.*queue will continue.*retry.*once.*base moves/i
    );
  }
  await h.tick();
  assert.equal(alerts.length, 1, "the stored parked event does not send again");
});

test("live merge-ff: a parked head is selected once on a new base, then waits for a new head", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  await rejectUntilParked(h, "branch protection");
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight, null, "the unchanged base keeps it out of selection");
  assert.match(
    renderDashboard(h.world.renders.at(-1)),
    /parked.*branch protection.*retry once when the base moves/i
  );

  h.gh.branches.set(BASE, fakeSha("advanced base"));
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  assert.equal(state.parked[1].retried, true);
  h.runCi(state.inFlight.candidateSha);
  await rejectUntilParked(h, "another rule");
  h.gh.branches.set(BASE, fakeSha("advanced base again"));
  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight, null);
  assert.equal(state.parked[1].retried, true);
  assert.match(renderDashboard(h.world.renders.at(-1)), /parked.*until the head changes/i);
  assert.equal(commentsWithKey(h, 1, `parked:${head12(f.prs[0].head)}`).length, 1);
});

test("live merge-ff: a new head removes the parked label and record, and a removed queue label prunes the record", async () => {
  const h = createHarness({ mode: "live" });
  await greenBatch(h, [1, 2]);
  await rejectUntilParked(h, "branch protection");
  h.gh.pulls.get(1).headSha = fakeSha("updated PR");
  h.gh.pulls.get(2).labels = [h.config.parkedLabel];
  await h.tick();
  const state = await h.state();
  assert.equal(Object.keys(state.parked ?? {}).length, 0);
  assert.ok(!h.gh.pulls.get(1).labels.includes(h.config.parkedLabel));
  assert.ok(h.gh.pulls.get(1).labels.includes(h.config.label));
});

test("a scheduled tick still visits a base to prune its last parked PR", async () => {
  const h = createHarness({ mode: "live" });
  await greenBatch(h, [1]);
  await rejectUntilParked(h, "branch protection");
  h.gh.issues.push({
    number: 77,
    title: dashboardTitle(BASE),
    body: "",
    labels: [DASHBOARD_LABEL],
    state: "open",
  });
  h.gh.pulls.get(1).state = "closed";
  assert.deepEqual(await discoverBases(h.deps), [BASE]);
  await h.tick();
  assert.equal((await h.state()).parked, undefined);
  assert.deepEqual(await discoverBases(h.deps), []);
});

test("live merge-ff: the no-verdict limit starts bounded retries, then parks and starts the next batch", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  h.addPr(2);
  h.world.landError = notAvailable(1);
  for (let i = 0; i < LANDING_ATTEMPTS_LIMIT; i++) {
    await failingTick(h, /not available from origin/);
  }
  for (let i = 1; i < LANDING_RETRY_TICKS; i++) {
    await failingTick(h, /not available from origin/);
    const state = await h.state();
    assert.equal(state.paused, null);
    assert.equal(state.inFlight.stage, "landing");
    assert.equal(state.inFlight.landingRetryTicks, i);
    assert.equal(newestLand(h, f.candidateSha), "success", "a retry remains available");
  }

  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.deepEqual(nums(state.inFlight.prs), [2]);
  assert.equal(landCalls(h).length, LANDING_ATTEMPTS_LIMIT + LANDING_RETRY_TICKS);
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.ok(h.gh.pulls.get(1).labels.includes(h.config.label));
  assert.ok(h.gh.pulls.get(1).labels.includes(h.config.parkedLabel));
  assert.equal(commentsWithKey(h, 1, `parked:${head12(f.prs[0].head)}`).length, 1);
  const event = state.history.find((e) => e.type === "pr-parked");
  assert.equal(event.batchId, f.batchId);
  assert.deepEqual(event.prs, [1]);
  assert.match(event.detail, /attempts-limit.*ended without a verdict/);
});

for (const sameReason of [true, false]) {
  test(`live merge-ff: two consecutive parked batches with ${sameReason ? "the same" : "different"} rules`, async () => {
    const h = createHarness({ mode: "live" });
    const first = await greenBatch(h, [1]);
    h.addPr(2);
    const rejection = (sha, rule) =>
      `remote: GH013: Repository rule violations found for refs/heads/${BASE}. | ` +
      `remote: - ${rule} | ! ${sha}:refs/heads/${BASE} [remote rejected]`;
    const signature = "Commits must have verified signatures.";
    await rejectUntilParked(h, rejection(first.candidateSha, signature));
    const second = (await h.state()).inFlight;
    assert.deepEqual(nums(second.prs), [2]);
    h.runCi(second.candidateSha);
    h.addPr(3);
    await rejectUntilParked(
      h,
      rejection(
        second.candidateSha,
        sameReason ? signature : "Changes must be made through a pull request."
      )
    );
    const state = await h.state();
    assert.deepEqual(
      state.history.filter((e) => e.type === "pr-parked").map((e) => e.prs),
      [[1], [2]]
    );
    assert.equal(newestLand(h, first.candidateSha), "failure");
    assert.equal(newestLand(h, second.candidateSha), "failure");
    if (sameReason) {
      assert.equal(state.paused?.reason, "error");
      assert.equal(
        state.paused.detail,
        `two batches in a row parked for the same reason: ${signature}`
      );
      assert.equal(state.inFlight, null);
      assertAutoPause(h, state, "retry", 1, 10);
      await waitForAutoProbe(h, 9);
      h.clock.advance(1);
      const resumed = await h.tick();
      assertAutoResumed(resumed.state, "retry");
      assert.deepEqual(
        nums(resumed.state.inFlight.prs),
        [3],
        "b72: the next batch starts on the due tick"
      );

      h.runCi(resumed.state.inFlight.candidateSha);
      h.addPr(4);
      await rejectUntilParked(h, rejection(resumed.state.inFlight.candidateSha, signature));
      const repeated = await h.state();
      assertAutoPause(h, repeated, "retry", 2, 20);
      assert.equal(repeated.paused.since, state.paused.since);

      await h.tick({ action: "resume" });
      let next = await h.state();
      assert.equal(next.paused, null);
      assert.match(next.history.findLast((e) => e.type === "resumed").detail, /^manual resume/);
      for (const n of [5, 6]) {
        h.runCi(next.inFlight.candidateSha);
        h.addPr(n);
        await rejectUntilParked(h, rejection(next.inFlight.candidateSha, signature));
        next = await h.state();
      }
      assertAutoPause(h, next, "retry", 1, 10);
      assert.equal(next.paused.since, h.clock.now());
    } else {
      assert.equal(state.paused, null);
      assert.deepEqual(nums(state.inFlight.prs), [3]);
    }
  });
}

test("a landing between two parked batches breaks the run of refusals", async () => {
  const h = createHarness({ mode: "live" });
  await greenBatch(h, [1]);
  h.addPr(2);
  await rejectUntilParked(h, "branch protection");
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [2]);
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.ok(types(state).includes("landed"));
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  h.runCi(state.inFlight.candidateSha);
  await rejectUntilParked(h, "branch protection");
  state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.parked[1].retried, true);
});

test("live squash-api: every PR head is blessed and merged with the owner client", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  await h.tick();
  const statuses = statusCalls(h);
  assert.deepEqual(
    statuses.map((c) => c.client),
    ["app", "app"]
  );
  assert.deepEqual(
    statuses.map((c) => c.args),
    f.prs.map((pr) => landStatus(f.batchId, pr.head, { candidateSha: f.candidateSha }))
  );
  const landCall = h.calls.find((c) => c.name === "landSquashApi");
  assert.ok(h.calls.indexOf(landCall) > h.calls.indexOf(statuses.at(-1)), "blessed first");
  assert.notEqual(h.landGh, h.gh);
  assert.equal(landCall.args[0].gh, h.landGh, "the PRs are merged with the owner's client");
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
  assert.match(state.history[2].detail, /\b2 commit/);
});

test("landing that does not complete turns the land status into failure", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  h.world.baseMovesOnLand = fakeSha("manual-merge"); // landMergeFf → { ok: false, base-moved }
  await h.tick();
  assert.equal(h.world.lands.length, 1);
  assert.deepEqual(
    statusCalls(h).map((c) => [c.client, ...c.args]),
    [
      ["app", ...landStatus(f.batchId, f.candidateSha)],
      ["app", ...landStatus(f.batchId, f.candidateSha, { why: "base-moved" })],
    ]
  );
  const state = await h.state();
  assert.ok(types(state).includes("land-rejected"));
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha, "recomposed");
});

test("squash-api: a landing that does not complete withdraws the status of every PR head", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  h.world.squashResult = {
    ok: false,
    reason: "tree-divergence",
    merged: [1],
    actualTree: "e".repeat(40),
  };
  const f = await greenBatch(h, [1, 2]);
  await h.tick();
  const failures = statusCalls(h)
    .filter((c) => c.args[1].state === "failure")
    .map((c) => [c.client, c.args[0], c.args[1].context, c.args[1].description]);
  assert.deepEqual(
    failures,
    f.prs.map((pr) => [
      "app",
      pr.head,
      "omni-queue/land",
      `omni-queue ${f.batchId}: landing withdrawn (tree-divergence)`,
    ]),
    "no head of the abandoned batch stays blessed (one could be merged by hand)"
  );
  assert.equal((await h.state()).paused.reason, "tree-divergence");
});

test("shadow and dry-run never write the land status", async () => {
  // shadow: the production configuration after this change (actor owner, no land token)
  const shadow = createHarness({ mode: "shadow", actor: "owner", landToken: false });
  await greenBatch(shadow, [1]);
  await shadow.tick();
  let state = await shadow.state();
  assert.deepEqual(statusCalls(shadow), []);
  assert.deepEqual(shadow.world.lands, []);
  assert.ok(types(state).includes("would-land"));
  assert.ok(!types(state).includes("land-blessed"));
  assert.equal(state.paused, null, "shadow needs no land token");

  for (const landToken of [true, false]) {
    const h = createHarness({ mode: "live", actor: "owner", landToken });
    const f = await greenBatch(h, [1]);
    h.gh.readOnly = true;
    const result = await h.tick({ action: "dry-run" });
    assert.deepEqual(statusCalls(h), [], `landToken ${landToken}`);
    assert.deepEqual(h.world.lands, []);
    assert.ok(
      result.decisions.some((d) => d.includes(`would land b1 (${head12(f.candidateSha)})`))
    );
    state = await h.state();
    assert.equal(state.paused, null, "a dry-run pauses nothing");
  }
});

test("live with actor owner and no OMNI_QUEUE_LAND_TOKEN: paused (error) naming the land token", async () => {
  const h = createHarness({ mode: "live", actor: "owner", landToken: false });
  const f = await greenBatch(h, [1, 2]);
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.equal(state.paused.detail, LAND_TOKEN_MISSING);
  assert.equal(state.paused.baseSha, f.baseSha);
  assert.equal(lastBeforeStall(state).type, "error");
  assert.equal(lastBeforeStall(state).detail, LAND_TOKEN_MISSING);
  assert.deepEqual(statusCalls(h), [], "nothing is blessed that cannot be landed");
  assert.deepEqual(h.world.lands, []);
  assert.equal(h.gh.branches.get(BASE), BASE0);

  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "error", "stays paused before its scheduled probe");
  assert.deepEqual(statusCalls(h), []);
  assert.deepEqual(h.world.lands, []);
});

test("auth failure of the landing push pauses once and does not bless again on the next tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  // What landMergeFf throws when the owner's token is expired or revoked: git gives no verdict.
  h.world.landError = new Error(
    "landMergeFf: push gave no verdict: remote: Invalid username or token. Password " +
      "authentication is not supported for Git operations. | fatal: Authentication failed for " +
      "'https://github.com/acme/widgets.git/'"
  );
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.match(state.paused.detail, /Authentication failed/);
  assert.match(state.paused.detail, /OMNI_QUEUE_LAND_TOKEN/);
  assert.equal(state.inFlight, null);
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [
      landStatus(f.batchId, f.candidateSha),
      landStatus(f.batchId, f.candidateSha, { why: "auth-failed" }),
    ]
  );
  const errors = () => state.history.filter((e) => e.type === "error");
  assert.equal(errors().length, 1);

  h.landGh.getBranchSha = async () => {
    throw Object.assign(new Error("Bad credentials"), { status: 401 });
  };
  for (let i = 0; i < 3; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  state = await h.state();
  assert.equal(statusCalls(h).length, 2, "not blessed again");
  assert.equal(h.calls.filter((c) => c.name === "landMergeFf").length, 1, "not pushed again");
  assert.equal(errors().length, 1, "paused once");
  assert.equal(state.paused.reason, "error");
});

test("squash-api: a 401 of the owner's client pauses naming the land token", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = Object.assign(
    new Error("GET /repos/acme/widgets/git/ref/heads/release%2Fv9.9.9 → 401: Bad credentials"),
    { name: "GitHubError", status: 401 }
  );
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.match(state.paused.detail, /OMNI_QUEUE_LAND_TOKEN/);
  assert.deepEqual(
    statusCalls(h).map((c) => [c.args[0], c.args[1].state]),
    [
      [f.prs[0].head, "success"],
      [f.prs[0].head, "failure"],
    ]
  );
});

test("a landing that throws for another reason withdraws the status, fails the tick, then retries", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = new Error("land: commit 0123 is not available from origin");
  await assert.rejects(h.tick(), /not available from origin/);
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha), landStatus(f.batchId, f.candidateSha, { why: "error" })]
  );
  assert.equal((await h.state()).paused, null, "an unknown outcome is re-observed, not paused");

  h.world.landError = null;
  await h.tick();
  const state = await h.state();
  assert.equal(h.gh.branches.get(BASE), f.candidateSha, "the next tick landed it");
  assert.deepEqual(statusCalls(h).at(-1).args, landStatus(f.batchId, f.candidateSha));
  assert.ok(types(state).includes("landed"));
});

/**
 * One tick (`options` as for h.tick) whose landing throws, recorded the way main() records it:
 * the tick fails with an error matching `pattern`, then an `error` event carrying its message is
 * appended to the stored state.
 */
async function failingTick(h, pattern, options = {}) {
  let thrown = null;
  await assert.rejects(h.tick(options), (error) => {
    thrown = error;
    return pattern.test(error.message);
  });
  const { state, version } = await h.store.load(BASE);
  const detail = thrown.message.slice(0, 500);
  const recorded = appendEvent(state, { at: h.clock.now(), type: "error", detail });
  assert.equal((await h.store.save(BASE, recorded, version, "main records the error")).ok, true);
  h.clock.advance(10);
}

/** Land status states the queue wrote, in order ("success" = blessed, "failure" = withdrawn). */
const statusStates = (h) => statusCalls(h).map((c) => c.args[1].state);
const landCalls = (h) =>
  h.calls.filter((c) => c.name === "landMergeFf" || c.name === "landSquashApi");
const notAvailable = (attempt) =>
  new Error(`land: attempt ${attempt} is not available from origin`);
const landPairs = (n) => Array.from({ length: n }, () => ["success", "failure"]).flat();

const noVerdictRetryStatuses = (initialAttempts) => [
  ...landPairs(initialAttempts),
  ...Array(LANDING_RETRY_TICKS).fill("success"),
  "failure",
];

async function exhaustNoVerdictRetries(h) {
  for (let tick = 1; tick < LANDING_RETRY_TICKS; tick++) {
    await failingTick(h, /not available from origin/);
    const { inFlight, paused } = await h.state();
    assert.equal(paused, null);
    assert.equal(inFlight.landingRetryTicks, tick);
  }
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.match(
    state.history.findLast((e) => e.type === "pr-parked")?.detail ?? "",
    /attempts-limit: landing ended without a verdict/
  );
  return state;
}

for (const landing of ["merge-ff", "squash-api"]) {
  test(`a landing that throws every tick is bounded (${landing})`, async () => {
    assert.equal(LANDING_ATTEMPTS_LIMIT, 3);
    const h = createHarness({ mode: "live", landing, actor: "owner" });
    const f = await greenBatch(h, [1]);
    const sha = landing === "merge-ff" ? f.candidateSha : f.prs[0].head;
    for (let attempt = 1; attempt <= 3; attempt++) {
      h.world.landError = notAvailable(attempt);
      await failingTick(h, /not available from origin/);
      const state = await h.state();
      assert.equal(state.paused, null, `attempt ${attempt}: an unknown outcome is retried`);
      assert.equal(state.inFlight.stage, "landing");
      assert.equal(state.inFlight.landAttempts, attempt, "counted and saved before the blessing");
    }
    assert.deepEqual(statusStates(h), landPairs(3), "3 success/failure pairs");
    assert.equal(landCalls(h).length, 3);

    if (landing === "merge-ff") {
      const state = await exhaustNoVerdictRetries(h);
      const total = LANDING_ATTEMPTS_LIMIT + LANDING_RETRY_TICKS;
      assert.deepEqual(statusStates(h), noVerdictRetryStatuses(LANDING_ATTEMPTS_LIMIT));
      assert.equal(landCalls(h).length, total);
      assert.equal(state.inFlight, null);
      assert.equal(newestLand(h, sha), "failure");
      h.clock.advance(10);
      await h.tick();
      assert.equal((await h.state()).inFlight, null, "the unchanged base keeps it parked");
      assert.deepEqual(statusStates(h), noVerdictRetryStatuses(LANDING_ATTEMPTS_LIMIT));
      return;
    }

    await h.tick(); // squash-api pauses without blessing or landing
    let state = await h.state();
    assert.deepEqual(statusStates(h), landPairs(3), "then none");
    assert.equal(landCalls(h).length, 3, "not landed again");
    assert.equal(state.paused.reason, "error");
    assert.equal(
      state.paused.detail,
      `landing of ${f.batchId} ended without a verdict 3 times since its candidate was composed ` +
        "or the queue was last paused or resumed by hand (last error: " +
        "land: attempt 3 is not available from origin); not blessed again"
    );
    assert.equal(lastBeforeStall(state).type, "error");
    assert.equal(lastBeforeStall(state).detail, state.paused.detail);
    assert.equal(state.inFlight, null);
    assert.equal(newestLand(h, sha), "failure", "nothing is left blessed");

    h.clock.advance(10);
    await h.tick();
    state = await h.state();
    assert.equal(state.paused.reason, "error", "stays paused until a resume");
    assert.deepEqual(statusStates(h), landPairs(3));
  });
}

test("a throw followed by a successful landing never pauses", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  for (let attempt = 1; attempt <= 2; attempt++) {
    h.world.landError = notAvailable(attempt);
    await failingTick(h, /not available from origin/);
  }
  assert.equal((await h.state()).inFlight.landAttempts, 2);
  h.world.landError = null;
  await h.tick(); // the 3rd attempt lands
  let state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.inFlight, null);
  assert.ok(types(state).includes("landed"));
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  assert.deepEqual(statusStates(h), [...landPairs(2), "success"]);
  assert.equal(newestLand(h, f.candidateSha), "success", "a landed candidate keeps its status");

  // The next batch starts its own count.
  const next = await greenBatch(h, [2]);
  h.world.landError = notAvailable(1);
  await failingTick(h, /not available from origin/);
  state = await h.state();
  assert.equal(state.inFlight.batchId, next.batchId);
  assert.equal(state.inFlight.landAttempts, 1);
  assert.equal(state.paused, null);
});

test("a manual pause and resume resets the counter", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  for (let attempt = 1; attempt <= 2; attempt++) {
    h.world.landError = notAvailable(attempt);
    await failingTick(h, /not available from origin/);
  }
  await h.tick({ action: "pause", reason: "incident" });
  let state = await h.state();
  assert.equal(state.inFlight.stage, "testing");
  assert.equal("landAttempts" in state.inFlight, false, "the count leaves the landing stage too");
  assert.equal(newestLand(h, f.candidateSha), "failure");

  // The resume lands again (attempt 1 of a new count), and the limit allows 3 attempts again.
  h.world.landError = notAvailable(3);
  await failingTick(h, /not available from origin/, { action: "resume" });
  state = await h.state();
  assert.equal(state.paused, null, "the resume was saved with the landing marker");
  assert.equal(state.inFlight.landAttempts, 1);
  for (let attempt = 4; attempt <= 5; attempt++) {
    h.world.landError = notAvailable(attempt);
    await failingTick(h, /not available from origin/);
    assert.equal((await h.state()).paused, null);
  }
  assert.equal((await h.state()).inFlight.landAttempts, 3);
  await exhaustNoVerdictRetries(h);
  assert.deepEqual(
    statusStates(h),
    noVerdictRetryStatuses(5),
    "2 attempts, then a fresh count and retry window"
  );
});

test("a state without landAttempts loads and counts from 1", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  // Written by a tick of the code before the count: stage "landing", no landAttempts.
  await diedAfterBlessing(h, f, [f.candidateSha]);
  assert.equal("landAttempts" in (await h.state()).inFlight, false);
  for (const attempt of [2, 3]) {
    h.world.landError = notAvailable(attempt);
    await failingTick(h, /not available from origin/);
    assert.equal((await h.state()).inFlight.landAttempts, attempt, "the stored attempt was 1");
  }
  const state = await exhaustNoVerdictRetries(h);
  assert.match(
    state.history.findLast((e) => e.type === "pr-parked").detail,
    /attempt 3 is not available from origin/
  );
  assert.deepEqual(statusStates(h), noVerdictRetryStatuses(2));
  assert.equal(newestLand(h, f.candidateSha), "failure");
});

test("a lost save of the counter throws before blessing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  await failingTick(h, /not available from origin/);
  const written = statusCalls(h).length;
  loseNextSave(h); // the first save of the next tick is the count of its attempt
  await assert.rejects(h.tick(), StateConflictError);
  assert.equal(statusCalls(h).length, written, "nothing blessed");
  assert.equal(landCalls(h).length, 1, "nothing landed");
  assert.equal((await h.state()).inFlight.landAttempts, 1);
  h.world.landError = notAvailable(2);
  await failingTick(h, /not available from origin/); // the redo counts it
  assert.equal((await h.state()).inFlight.landAttempts, 2);
});

test("a rate-limit 403 is retried, not paused as an auth failure", async () => {
  for (const message of [
    "API rate limit exceeded for installation ID 123.",
    "You have exceeded a secondary rate limit. Please wait a few minutes before you try again.",
  ]) {
    const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
    const f = await greenBatch(h, [1]);
    h.world.landError = Object.assign(
      new Error(`PUT /repos/acme/widgets/pulls/1/merge → 403: ${message}`),
      { name: "GitHubError", status: 403 }
    );
    await failingTick(h, /rate limit/);
    let state = await h.state();
    assert.equal(state.paused, null, message);
    assert.equal(state.inFlight.landAttempts, 1);
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [
        landStatus(f.batchId, f.prs[0].head, { candidateSha: f.candidateSha }),
        landStatus(f.batchId, f.prs[0].head, { why: "error", candidateSha: f.candidateSha }),
      ]
    );
    h.world.landError = null;
    await h.tick();
    state = await h.state();
    assert.ok(types(state).includes("landed"), "the next tick lands it");
    assert.equal(state.paused, null);
  }

  // A 403 without that text is still the credential.
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  await greenBatch(h, [1]);
  h.world.landError = Object.assign(
    new Error(
      "PUT /repos/acme/widgets/pulls/1/merge → 403: Resource not accessible by integration"
    ),
    { name: "GitHubError", status: 403 }
  );
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.match(state.paused.detail, /OMNI_QUEUE_LAND_TOKEN/);
});

test("squash-api: a per-PR merge refused by a rate-limit 403 pauses without the land-token hint; a refused credential gets it", async () => {
  const LAND_TOKEN_HINT = '(check OMNI_QUEUE_LAND_TOKEN: landing.actor is "owner")';
  // What landSquashApi returns when mergePull throws a GitHubError: status 0, the error message.
  const merge403 = (message) => `#1: 0 PUT /repos/acme/widgets/pulls/1/merge → 403: ${message}`;
  for (const [message, hinted] of [
    ["API rate limit exceeded for installation ID 123.", false],
    ["You have exceeded a secondary rate limit. Please wait a few minutes.", false],
    ["Resource not accessible by personal access token", true],
  ]) {
    const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
    await greenBatch(h, [1]);
    h.world.squashResult = {
      ok: false,
      reason: "merge-failed",
      merged: [],
      detail: merge403(message),
    };
    await h.tick();
    const state = await h.state();
    assert.equal(state.paused.reason, "error", message);
    assert.ok(state.paused.detail.includes(message), message);
    assert.equal(state.paused.detail.includes(LAND_TOKEN_HINT), hinted, message);
  }
});

test("squash-api: a blessing that fails partway is withdrawn from the heads already blessed", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  const [head1, head2] = f.prs.map((pr) => pr.head);
  const refused = Object.assign(
    new Error(`POST /repos/acme/widgets/statuses/${head2} → 502: Bad Gateway`),
    { name: "GitHubError", status: 502 }
  );
  // GitHub refuses the success status of the second head (after the client's own retries).
  h.gh.writeError = (method, args) =>
    method === "createCommitStatus" && args[0] === head2 && args[1].state === "success"
      ? refused
      : null;
  await assert.rejects(h.tick(), (error) => error === refused, "the original error surfaces");

  const written = statusCalls(h).map((c) => [c.args[0], c.args[1].state, c.args[1].description]);
  assert.deepEqual(written, [
    [head1, "success", `omni-queue ${f.batchId}: checks green`],
    [head1, "failure", `omni-queue ${f.batchId}: landing withdrawn (error)`],
    [head2, "failure", `omni-queue ${f.batchId}: landing withdrawn (error)`],
  ]);
  for (const head of [head1, head2]) {
    const last = written.filter(([sha]) => sha === head).at(-1);
    assert.equal(last[1], "failure", `${head12(head)} is not left blessed`);
  }
  assert.deepEqual(h.world.lands, [], "nothing landed");
  const state = await h.state();
  assert.equal(state.paused, null, "an unknown failure is retried, not paused");
  assert.equal(state.inFlight.candidateSha, f.candidateSha);
});

/** Newest land status (state) GitHub lists on `sha`, or null. */
const newestLand = (h, sha) =>
  (h.gh.statuses.get(sha) ?? []).find((st) => st.context === "omni-queue/land")?.state ?? null;

/**
 * The stored state of a tick that blessed `f` and died before its final save: the in-flight
 * stage says "landing" (stored before the blessing), no land-blessed event, and GitHub lists the
 * land status in success on its commits.
 */
async function diedAfterBlessing(h, f, shas) {
  const { state, version } = await h.store.load(BASE);
  assert.equal(state.inFlight.batchId, f.batchId);
  state.inFlight = { ...state.inFlight, stage: "landing" };
  assert.equal((await h.store.save(BASE, state, version, "tick died after blessing")).ok, true);
  for (const sha of shas) {
    h.gh.statuses.set(sha, [
      {
        context: "omni-queue/land",
        state: "success",
        description: "checks green",
        creator: APP_BOT,
      },
      ...(h.gh.statuses.get(sha) ?? []),
    ]);
  }
}

test("the landing stage is stored before the App blesses, and cleared by the landing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  let stageAtBless = null;
  h.gh.writeError = (method) => {
    if (method === "createCommitStatus" && stageAtBless === null) {
      const text = h.gh.contents.get(`omni-queue-state:${stateFilePath(BASE)}`)?.content;
      stageAtBless = JSON.parse(text).inFlight?.stage ?? null;
    }
    return null;
  };
  await h.tick();
  assert.equal(stageAtBless, "landing", "a tick that dies after the blessing leaves the marker");
  const state = await h.state();
  assert.ok(types(state).includes("landed"));
  assert.equal(state.inFlight, null);
  assert.equal(newestLand(h, f.candidateSha), "success", "a landed candidate keeps its status");
});

for (const landing of ["merge-ff", "squash-api"]) {
  test(`${landing}: a tick that died after blessing; the next one recomposes and withdraws the status`, async () => {
    const h = createHarness({ mode: "live", landing, actor: "owner" });
    const f = await greenBatch(h, [1, 2]);
    const shas = landing === "merge-ff" ? [f.candidateSha] : f.prs.map((pr) => pr.head);
    await diedAfterBlessing(h, f, shas);
    h.gh.pulls.get(2).labels = []; // the batch changed before landing: #2 is dropped
    await h.tick();
    const state = await h.state();
    assert.ok(types(state).includes("land-rejected"));
    assert.notEqual(state.inFlight?.candidateSha, f.candidateSha, "recomposed");
    assert.deepEqual(h.world.lands, [], "nothing landed");
    for (const sha of shas) {
      assert.equal(newestLand(h, sha), "failure", `${head12(sha)} is not left blessed`);
    }
  });
}

test("a manual pause withdraws the status of a batch at the landing stage", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  await h.tick({ action: "pause", reason: "incident" });
  const state = await h.state();
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.equal(state.inFlight.stage, "testing", "and is blessed again only when it lands");
  await h.tick({ action: "resume" });
  assert.ok(types(await h.state()).includes("landed"));
  assert.equal(newestLand(h, f.candidateSha), "success");
});

test("a culprit dequeued from a batch at the landing stage leaves no blessed commit", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBase(h);
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.runCi(f.candidateSha); // a re-run turned the candidate red
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("culprit-found"));
  assert.equal(newestLand(h, f.candidateSha), "failure");
});

test("a batch never at the landing stage gets no status write when it is dropped", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBatch(h, [1, 2]);
  h.gh.pulls.get(2).labels = [];
  await h.tick();
  assert.ok(types(await h.state()).includes("land-rejected"));
  assert.deepEqual(statusCalls(h), []);
});

test("squash-api partial landing whose first withdrawal fails: the other heads are withdrawn and the queue pauses", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  h.world.squashResult = { ok: false, reason: "merge-failed", merged: [1], detail: "#2: 409" };
  const f = await greenBatch(h, [1, 2, 3]);
  const [head1, head2, head3] = f.prs.map((pr) => pr.head);
  let refusals = 0;
  h.gh.writeError = (method, args) =>
    method === "createCommitStatus" &&
    args[0] === head1 &&
    args[1].state === "failure" &&
    !refusals++
      ? Object.assign(new Error("POST statuses → 502: Bad Gateway"), { status: 502 })
      : null;
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "error", "the pause is still set");
  assert.match(state.paused.detail, /merge-failed/);
  for (const head of [head2, head3]) {
    assert.equal(newestLand(h, head), "failure", `unmerged ${head12(head)} ends failure`);
  }
  const withdrawal = state.history.find(
    (e) => e.type === "error" && /could not withdraw/.test(e.detail ?? "")
  );
  assert.ok(withdrawal, "the failed withdrawal is recorded");
  assert.match(withdrawal.detail, new RegExp(head12(head1)));
  assert.ok(
    h.logs.some((line) => /could not withdraw/.test(line)),
    "and noted"
  );
  // the abandoned batch is re-read at the end of the tick: the refused head is written again
  assert.equal(newestLand(h, head1), "failure");
});

test("a candidate a previous tick already landed is recorded without a new blessing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.gh.branches.set(BASE, f.candidateSha); // landed, then the state save was lost
  await h.tick();
  assert.deepEqual(statusCalls(h), []);
  assert.deepEqual(h.world.lands, []);
  const state = await h.state();
  assert.ok(types(state).includes("landed"));
  // the tip that lost its state save still gets its green verdict
  assert.deepEqual(
    state.baseChecks.map((b) => [b.baseSha, b.status]),
    [[f.candidateSha, "green"]]
  );
});

// ───────────── a held batch, and withdrawals GitHub refused (state.landWithdrawals) ─────────────

/**
 * A re-run of "Gate / CI" on `sha`, in the check suite of the candidate's own push run:
 * `status` "in_progress" turns the verdict back to pending, "completed" green again.
 */
function rerunGate(h, sha, status) {
  h.clock.advance(1);
  const runs = h.gh.checkRuns.get(sha);
  const at = h.clock.now();
  runs.push({
    id: h.world.runSeq++,
    name: "Gate / CI",
    status,
    conclusion: status === "completed" ? "success" : null,
    startedAt: at,
    completedAt: status === "completed" ? at : null,
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: runs.at(-1).checkSuiteId,
  });
  h.clock.advance(1);
}

/** GitHub lists a newer `omni-queue/land` status in `state` on `sha`, created by `creator`. */
function setLand(h, sha, state, creator = APP_BOT) {
  h.gh.statuses.set(sha, [
    { context: "omni-queue/land", state, description: `set ${state}`, creator },
    ...(h.gh.statuses.get(sha) ?? []),
  ]);
}

/** A stored withdrawal of `sha` (a `failure` write GitHub refused in an earlier tick). */
const storedWithdrawal = (sha, extra = {}) => ({
  sha,
  batchId: "b7",
  candidateSha: sha,
  why: LEFT_LANDING,
  since: "2026-11-13T11:30:00.000Z",
  attempts: 1,
  ...extra,
});

async function storeWithdrawals(h, landWithdrawals) {
  const { state, version } = await h.store.load(BASE);
  state.landWithdrawals = landWithdrawals;
  assert.equal((await h.store.save(BASE, state, version, "seed: withdrawals")).ok, true);
}

const refusedStatus = () =>
  Object.assign(new Error("POST /repos/acme/widgets/statuses → 502: Bad Gateway"), { status: 502 });
/** GitHub refuses every `failure` land status written on a SHA `refuse(sha)` names. */
function refuseWithdrawals(h, refuse) {
  h.gh.writeError = (method, args) =>
    method === "createCommitStatus" && args[1].state === "failure" && refuse(args[0])
      ? refusedStatus()
      : null;
}
const landStatusReads = (h, sha) =>
  h.gh.reads.filter((r) => r.method === "listCommitStatuses" && r.args[0] === sha).length;
const couldNotWithdraw = (state) =>
  state.history.filter((e) => e.type === "error" && /could not withdraw/.test(e.detail ?? ""));

test("a landing-stage batch whose checks went back to pending is withdrawn and re-blessed when green", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  rerunGate(h, f.candidateSha, "in_progress");
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(state.inFlight.landAttempts, 1, "the count belongs to the candidate: kept (W3)");
  assert.deepEqual(h.world.lands, []);
  assert.equal(newestLand(h, f.candidateSha), "failure", "not blessed while its checks run");
  assert.deepEqual(statusStates(h), ["failure"]);

  rerunGate(h, f.candidateSha, "completed");
  await h.tick();
  state = await h.state();
  assert.ok(types(state).includes("landed"));
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  assert.deepEqual(statusStates(h), ["failure", "success"], "blessed again right before landing");
  assert.equal(newestLand(h, f.candidateSha), "success");
  const marker = h
    .writesOf("putFileContent")
    .map((w) => w.args[1].message)
    .filter((message) => message.startsWith(`omni-queue: landing ${f.batchId} `));
  assert.deepEqual(
    marker,
    [`omni-queue: landing ${f.batchId} on ${BASE} (attempt 2)`],
    "the landing stage is stored again before the blessing, as attempt 2: the count is the candidate's (W3)"
  );
});

test("a commit status of any creator has no effect on a batch stored at the landing stage", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  h.deps.modules = { ...h.modules, checks: realChecks };
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  // Statuses turn up on the candidate after the blessing: pending and failing ones, from another
  // App, from a user's token and from the queue's own App under a context that is not its land.
  h.clock.advance(1);
  const others = [
    { context: "ci/external", state: "pending", creator: "external-ci[bot]" },
    { context: "Gate / CI", state: "pending", creator: "someone" },
    { context: "ci/slow", state: "pending", creator: APP_BOT },
    { context: "security/scan", state: "failure", creator: "external-ci[bot]" },
  ].map((s) => ({ ...s, description: s.state, createdAt: h.clock.now(), targetUrl: null }));
  h.gh.statuses.set(f.candidateSha, [...others, ...(h.gh.statuses.get(f.candidateSha) ?? [])]);
  h.clock.advance(1);
  await h.tick();
  const state = await h.state();
  assert.equal(h.world.lands.length, 1, "the batch lands from the landing stage");
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
  assert.ok(types(state).includes("landed"));
  assert.ok(!types(state).includes("checks-red"));
  assert.equal(state.inFlight, null);
  assert.ok(!statusStates(h).includes("failure"), "the blessing was never withdrawn");
  const marker = h
    .writesOf("putFileContent")
    .map((w) => w.args[1].message)
    .filter((message) => message.startsWith(`omni-queue: landing ${f.batchId} `));
  assert.deepEqual(
    marker,
    [`omni-queue: landing ${f.batchId} on ${BASE} (attempt 2)`],
    "the stored attempt was kept and counted on: nothing reset the landing-attempts count"
  );
});

test("held for several ticks: the status is read once, not every tick", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.gh.issues.push(freezeIssue());
  const perTick = [];
  for (let i = 0; i < 4; i++) {
    const before = landStatusReads(h, f.candidateSha);
    h.clock.advance(10);
    await h.tick();
    perTick.push(landStatusReads(h, f.candidateSha) - before);
  }
  // The candidate's verdict reads no commit status: only the first held tick, the one that finds
  // the batch stored at the landing stage, reads the candidate's statuses, for its land status.
  assert.deepEqual(perTick, [1, 0, 0, 0]);
  assert.deepEqual(statusStates(h), ["failure"], "withdrawn once");
  const state = await h.state();
  assert.equal(state.inFlight.stage, "testing");
  assert.deepEqual(h.world.lands, []);
});

test("a withdrawal refused twice in one tick is stored and retried by the next tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1, 2]);
  h.world.baseMovesOnLand = fakeSha("manual-merge"); // landMergeFf → { ok: false, base-moved }
  let refusing = true;
  refuseWithdrawals(h, () => refusing);
  const tickAt = h.clock.now();
  await h.tick();
  let state = await h.state();
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha, "recomposed");
  assert.equal(newestLand(h, f.candidateSha), "success", "both withdrawals were refused");
  assert.equal(couldNotWithdraw(state).length, 2, "the path and the end-of-tick pass");
  assert.deepEqual(state.landWithdrawals, [
    {
      sha: f.candidateSha,
      batchId: f.batchId,
      candidateSha: f.candidateSha,
      why: LEFT_LANDING,
      since: tickAt,
      attempts: 2,
    },
  ]);

  refusing = false;
  h.clock.advance(10);
  const written = statusCalls(h).length;
  await h.tick();
  state = await h.state();
  assert.equal(newestLand(h, f.candidateSha), "failure", "success → failure");
  assert.deepEqual(
    statusCalls(h)
      .slice(written)
      .map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })]
  );
  assert.equal("landWithdrawals" in state, false, "the marker is gone");
  assert.equal(couldNotWithdraw(state).length, 2, "a successful retry is a note, not an event");
  assert.ok(h.logs.some((line) => line.includes(`withdrawn on ${head12(f.candidateSha)}`)));
});

test("a stored withdrawal for a SHA whose newest App status is not success is dropped without a write", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const [withdrawn, superseded, bare, foreign] = ["withdrawn", "superseded", "bare", "foreign"].map(
    fakeSha
  );
  setLand(h, withdrawn, "success");
  setLand(h, withdrawn, "failure"); // withdrawn since by the App (a bless, a later tick)
  setLand(h, superseded, "success");
  setLand(h, superseded, "pending"); // a later status of the App
  setLand(h, foreign, "success", "collaborator"); // never the App's: the ruleset ignores it
  const shas = [withdrawn, superseded, bare, foreign];
  await storeWithdrawals(
    h,
    shas.map((sha) => storedWithdrawal(sha))
  );
  await h.tick();
  assert.deepEqual(statusCalls(h), [], "nothing to withdraw");
  for (const sha of shas) assert.equal(landStatusReads(h, sha), 1);
  const state = await h.state();
  assert.equal("landWithdrawals" in state, false, "every entry is dropped");
  assert.deepEqual(types(state), [], "dropping one records no event");
});

/** Newest land status (state) the queue's App created on `sha`, or null. */
const newestAppLand = (h, sha) =>
  (h.gh.statuses.get(sha) ?? []).find(
    (st) => st.context === "omni-queue/land" && st.creator === APP_BOT
  )?.state ?? null;

test("a later status by another user does not hide the App's success: a stored withdrawal writes failure, kept until it succeeds", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const sha = fakeSha("stranded");
  setLand(h, sha, "success"); // the App's blessing, stranded
  setLand(h, sha, "pending", "collaborator"); // posted later by a collaborator
  await storeWithdrawals(h, [storedWithdrawal(sha)]);
  refuseWithdrawals(h, () => true);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(statusCalls(h), [], "the write was refused");
  // Kept. The refusal changes only the entry's count, which alone saves nothing (the heartbeat
  // writes it): the stored entry is the one seeded.
  assert.deepEqual(state.landWithdrawals, [storedWithdrawal(sha)], "kept");

  h.gh.writeError = null;
  h.clock.advance(10);
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus("b7", sha, { why: LEFT_LANDING })]
  );
  assert.equal(newestAppLand(h, sha), "failure", "the App's status no longer lets it in");
  assert.equal("landWithdrawals" in state, false, "dropped once the write succeeded");
});

test("a later status by another user does not hide the App's success from an abandoned landing-stage batch", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  setLand(h, f.candidateSha, "pending", "collaborator");
  await h.tick({ action: "pause", reason: "incident" });
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })]
  );
  assert.equal(newestAppLand(h, f.candidateSha), "failure");
});

test("a success by another user only is not the queue's to withdraw", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  const { state: stored, version } = await h.store.load(BASE);
  stored.inFlight = { ...stored.inFlight, stage: "landing" };
  assert.equal((await h.store.save(BASE, stored, version, "seed: landing")).ok, true);
  setLand(h, f.candidateSha, "success", "collaborator");
  await h.tick({ action: "pause", reason: "incident" });
  assert.deepEqual(statusCalls(h), [], "no App status, nothing to withdraw");
  assert.equal(landStatusReads(h, f.candidateSha), 1);
});

/** A land status in `state` on `sha` with no readable creator (`creator: null`, or no field). */
function setLandUnknown(h, sha, state, { field = true } = {}) {
  const status = { context: "omni-queue/land", state, description: `set ${state}` };
  if (field) status.creator = null;
  h.gh.statuses.set(sha, [status, ...(h.gh.statuses.get(sha) ?? [])]);
}

test("a success of unknown origin counts as the App's: an abandoned landing-stage batch writes failure", async () => {
  for (const field of [true, false]) {
    const h = createHarness({ mode: "live", actor: "owner" });
    const f = await greenBatch(h, [1]);
    const { state: stored, version } = await h.store.load(BASE);
    stored.inFlight = { ...stored.inFlight, stage: "landing" };
    assert.equal((await h.store.save(BASE, stored, version, "seed: landing")).ok, true);
    setLandUnknown(h, f.candidateSha, "success", { field });
    setLand(h, f.candidateSha, "pending", "collaborator"); // readable, not the App's: ignored
    await h.tick({ action: "pause", reason: "incident" });
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
      `creator ${field ? "null" : "absent"}: a withdrawal only ever writes failure`
    );
  }
});

test("a stored withdrawal of a success of unknown origin writes failure, kept until the write succeeds", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const [unknown, absent, foreign, appAfter] = ["unknown", "absent", "foreign", "app-after"].map(
    fakeSha
  );
  setLandUnknown(h, unknown, "success");
  setLandUnknown(h, absent, "success", { field: false });
  setLand(h, foreign, "success", "collaborator"); // a readable creator, not the App: ignored
  setLandUnknown(h, appAfter, "success");
  setLand(h, appAfter, "failure"); // the App's newer failure is the newest that counts
  const shas = [unknown, absent, foreign, appAfter];
  await storeWithdrawals(
    h,
    shas.map((sha) => storedWithdrawal(sha))
  );
  refuseWithdrawals(h, () => true);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(statusCalls(h), [], "both writes were refused");
  assert.deepEqual(
    state.landWithdrawals,
    [storedWithdrawal(unknown, { attempts: 2 }), storedWithdrawal(absent, { attempts: 2 })],
    "the unknown successes are kept; the foreign one and the withdrawn one are dropped"
  );

  h.gh.writeError = null;
  h.clock.advance(10);
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [
      landStatus("b7", unknown, { why: LEFT_LANDING }),
      landStatus("b7", absent, { why: LEFT_LANDING }),
    ]
  );
  assert.equal(newestAppLand(h, unknown), "failure");
  assert.equal("landWithdrawals" in state, false, "dropped once the writes succeeded");
});

test("a newer status of unknown origin never hides the App's success from a stored withdrawal", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const [pending, errored, withdrawn] = ["pending", "errored", "withdrawn"].map(fakeSha);
  for (const [sha, later] of [
    [pending, "pending"],
    [errored, "error"],
  ]) {
    setLand(h, sha, "success"); // the App's blessing
    setLandUnknown(h, sha, later); // a newer status whose creator cannot be read
  }
  setLand(h, withdrawn, "success");
  setLand(h, withdrawn, "failure"); // the App withdrew it since; nothing unknown
  await storeWithdrawals(
    h,
    [pending, errored, withdrawn].map((sha) => storedWithdrawal(sha))
  );
  refuseWithdrawals(h, () => true);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(statusCalls(h), [], "the writes were refused");
  assert.deepEqual(
    state.landWithdrawals,
    [storedWithdrawal(pending, { attempts: 2 }), storedWithdrawal(errored, { attempts: 2 })],
    "kept while the App's success stands; the withdrawn one is dropped"
  );

  h.gh.writeError = null;
  h.clock.advance(10);
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [
      landStatus("b7", pending, { why: LEFT_LANDING }),
      landStatus("b7", errored, { why: LEFT_LANDING }),
    ]
  );
  assert.equal(newestAppLand(h, pending), "failure");
  assert.equal(newestAppLand(h, errored), "failure");
  assert.equal("landWithdrawals" in state, false, "dropped once the writes succeeded");
});

test("a newer status of unknown origin never hides the App's success from a paused landing-stage batch", async () => {
  for (const later of ["pending", "error"]) {
    const h = createHarness({ mode: "live", actor: "owner" });
    const f = await greenBatch(h, [1]);
    await diedAfterBlessing(h, f, [f.candidateSha]); // the App's success, batch at "landing"
    setLandUnknown(h, f.candidateSha, later);
    await h.tick({ action: "pause", reason: "incident" });
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
      `a newer ${later} of unknown origin`
    );
    assert.equal(newestAppLand(h, f.candidateSha), "failure");
  }

  // The App's failure newer than its success, nothing unknown: nothing to withdraw.
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  setLand(h, f.candidateSha, "failure");
  await h.tick({ action: "pause", reason: "incident" });
  assert.deepEqual(statusCalls(h), [], "already withdrawn");
});

test("dry-run in shadow on a batch stored at the landing stage writes nothing and changes no state", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.config.mode = "shadow";
  const statePath = `omni-queue-state:${stateFilePath(BASE)}`;
  const before = h.gh.contents.get(statePath)?.content;
  const stateTip = h.gh.branches.get(STATE_BRANCH);
  const writes = h.gh.writes.length;
  h.gh.readOnly = true;
  const result = await h.tick({ action: "dry-run" });
  assert.ok(
    result.decisions.includes(
      `[dry-run] ${f.batchId}: held at the landing stage, back to testing (its land status would go)`
    ),
    "the plan says the status would go, not that it goes"
  );
  assert.equal(h.gh.writes.length, writes, "no GitHub write attempted");
  assert.deepEqual(statusCalls(h), [], "the land status is not withdrawn by a dry-run");
  assert.equal(newestLand(h, f.candidateSha), "success");
  assert.deepEqual(h.world.lands, []);
  assert.equal(h.gh.branches.get(STATE_BRANCH), stateTip, "state not saved");
  assert.equal(h.gh.contents.get(statePath)?.content, before, "the stored state is unchanged");
  const state = await h.state();
  assert.equal(state.inFlight.stage, "landing");
  assert.equal(state.inFlight.candidateSha, f.candidateSha);
});

test("stored withdrawals are retried on a paused queue; a refusal and an unreadable status each count an attempt", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const [ok, refused, unreadable] = ["ok", "refused", "unreadable"].map(fakeSha);
  for (const sha of [ok, refused, unreadable]) setLand(h, sha, "success");
  const entries = [ok, refused, unreadable].map((sha) => storedWithdrawal(sha, { attempts: 3 }));
  await storeWithdrawals(h, entries);
  refuseWithdrawals(h, (sha) => sha === refused);
  const list = h.gh.listCommitStatuses;
  h.gh.listCommitStatuses = async (sha) => {
    if (sha === unreadable) throw new Error("GET statuses → 500: Server Error");
    return list(sha);
  };
  h.clock.advance(10);
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "manual", "still paused");
  assert.equal(newestLand(h, ok), "failure", "a pause keeps no stray success alive");
  assert.equal(newestLand(h, refused), "success");
  assert.deepEqual(state.landWithdrawals, [
    { ...entries[1], attempts: 4 },
    { ...entries[2], attempts: 4 }, // a failed read is an attempt too; nothing else changes
  ]);
  assert.equal(couldNotWithdraw(state).length, 0, "a failed retry is not logged again");
  assert.ok(h.logs.some((line) => line.includes(`land status of ${head12(unreadable)}`)));
});

test("a stored withdrawal whose land status cannot be read stays stored, nothing written; its count alone saves nothing until the heartbeat", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const sha = fakeSha("unreadable");
  setLand(h, sha, "success");
  // First refused now (12:00): no stall before 13:00 (dashboard.STALL_WITHDRAWAL_MINUTES).
  const entry = storedWithdrawal(sha, { attempts: 2, since: h.clock.now() });
  await storeWithdrawals(h, [entry]);
  h.gh.listCommitStatuses = async () => {
    throw new Error("GET statuses → 500: Server Error");
  };
  const saves = h.writesOf("putFileContent").length;
  for (let i = 0; i < 3; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  let state = await h.state();
  assert.deepEqual(state.landWithdrawals, [entry], "kept as stored: a count alone is no save");
  assert.equal(h.writesOf("putFileContent").length, saves, "three ticks, no state commit");
  assert.deepEqual(statusCalls(h), [], "no status was written");
  assert.equal(newestLand(h, sha), "success");
  // The heartbeat, 60 minutes after the last save, writes the count of its own tick.
  h.clock.advance(30);
  await h.tick();
  state = await h.state();
  assert.equal(h.writesOf("putFileContent").length, saves + 1, "the heartbeat saves");
  assert.deepEqual(state.landWithdrawals, [{ ...entry, attempts: 3 }]);
  assert.deepEqual(statusCalls(h), [], "still nothing written");
});

test("stored withdrawals are retried in shadow mode too (a queue switched from live), never in a dry-run", async () => {
  const sha = fakeSha("stray");
  const shadow = createHarness({ mode: "shadow" });
  setLand(shadow, sha, "success");
  await storeWithdrawals(shadow, [storedWithdrawal(sha)]);
  await shadow.tick();
  assert.deepEqual(
    statusCalls(shadow).map((c) => c.args),
    [landStatus("b7", sha, { why: LEFT_LANDING })],
    "the stray success left by live mode is withdrawn"
  );
  assert.equal(landStatusReads(shadow, sha), 1);
  assert.equal(newestLand(shadow, sha), "failure");
  assert.equal("landWithdrawals" in (await shadow.state()), false, "the entry is gone");

  const h = createHarness({ mode: "live", actor: "owner" });
  setLand(h, sha, "success");
  await storeWithdrawals(h, [storedWithdrawal(sha)]);
  h.gh.readOnly = true;
  await h.tick({ action: "dry-run" });
  assert.deepEqual(statusCalls(h), []);
  assert.equal(landStatusReads(h, sha), 0);
  assert.deepEqual((await h.state()).landWithdrawals, [storedWithdrawal(sha)]);
});

test("live → shadow: a batch a live tick blessed and left at the landing stage loses its status on the first shadow tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.config.mode = "shadow"; // the operator switches the queue to shadow
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("would-land"), "shadow records it as would-land");
  assert.equal(state.inFlight, null, "and clears the batch");
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
    "the blessing is withdrawn, not stranded"
  );
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.deepEqual(h.world.lands, [], "nothing landed");
});

test("live → shadow on a paused base: a batch left at the landing stage loses its status too", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  const { state: stored, version } = await h.store.load(BASE);
  stored.paused = {
    reason: "infra",
    since: h.clock.now(),
    baseSha: null,
    detail: "runner lost",
    issue: null,
  };
  assert.equal((await h.store.save(BASE, stored, version, "seed: paused")).ok, true);
  h.config.mode = "shadow";
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "infra", "still paused");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.equal(state.inFlight.stage, "testing", "shadow keeps no batch at the landing stage");
  assert.equal(state.inFlight.landAttempts, 1, "the count belongs to the candidate: kept (W3)");
  assert.equal(newestLand(h, f.candidateSha), "failure");
});

test("a queue that was never live reads and writes no land status in shadow mode", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await greenBatch(h, [1, 2]);
  assert.deepEqual(statusCalls(h), []);
  const before = landStatusReads(h, f.candidateSha);
  await h.tick();
  assert.ok(types(await h.state()).includes("would-land"));
  assert.deepEqual(statusCalls(h), [], "no status written");
  assert.equal(
    landStatusReads(h, f.candidateSha) - before,
    0,
    "no land-status read, and the candidate's checks read no commit status either"
  );
});

for (const refused of [false, true]) {
  test(`squash-api: a stored withdrawal of a head this tick blesses never un-blesses it (retry ${refused ? "refused" : "written"})`, async () => {
    const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
    const f = await greenBatch(h, [1]);
    const head = f.prs[0].head;
    // An earlier batch of the same PR was abandoned with its withdrawal refused.
    const earlier = storedWithdrawal(head, { batchId: "b0", candidateSha: fakeSha("b0") });
    setLand(h, head, "success");
    await storeWithdrawals(h, [earlier]);
    if (refused) refuseWithdrawals(h, () => true);
    await h.tick();
    const state = await h.state();
    assert.ok(types(state).includes("landed"));
    assert.equal(newestLand(h, head), "success", "the landed head keeps its blessing");
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [
        ...(refused
          ? []
          : [landStatus("b0", head, { why: LEFT_LANDING, candidateSha: fakeSha("b0") })]),
        landStatus(f.batchId, head, { candidateSha: f.candidateSha }),
      ],
      "the stale blessing is withdrawn first, then this batch blesses the head"
    );
    assert.equal("landWithdrawals" in state, false, "the head is landed on purpose: no marker");
  });
}

test("createTickDeps: the owner's token builds the landing git and client; none without it", async (t) => {
  const fake = await startFakeGitHub({ token: "ghp_ownerLandToken" });
  t.after(() => fake.close());
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-land-deps-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const writeConfig = (name, landing) => {
    const path = join(dir, name);
    writeFileSync(path, JSON.stringify({ ...loadConfig(), landing }));
    return path;
  };
  const owner = writeConfig("owner.json", {
    mode: "merge-ff",
    actor: "owner",
    identity: { name: "owner", email: "1+owner@users.noreply.github.com" },
    statusContext: "omni-queue/land",
  });
  const app = writeConfig("app.json", { mode: "merge-ff" });
  const env = {
    OMNI_QUEUE_TOKEN: "ghs_appToken",
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_API_URL: fake.url,
    RUNNER_TEMP: dir,
  };
  const gitEnv = { HOME: dir, GIT_CONFIG_NOSYSTEM: "1" };
  const extraHeader = (git) =>
    Buffer.from(
      git
        .out(["config", "--get", "http.https://github.com/.extraheader"])
        .replace(/^AUTHORIZATION: basic /, ""),
      "base64"
    ).toString("utf8");

  const appDeps = createTickDeps({ ...env, OMNI_QUEUE_CONFIG: app }, { gitEnv });
  assert.equal(appDeps.landGitFor, appDeps.gitFor, "actor app: the App's git lands");
  assert.equal(appDeps.landGh, appDeps.gh, "actor app: the App's client lands");
  assert.equal(appDeps.identity.name, "omni-queue[bot]");

  const missing = createTickDeps({ ...env, OMNI_QUEUE_CONFIG: owner }, { gitEnv });
  assert.equal(missing.landGitFor, null, "no token: the tick decides (shadow runs without it)");
  assert.equal(missing.landGh, null);
  assert.deepEqual(missing.identity, { name: "owner", email: "1+owner@users.noreply.github.com" });

  const deps = createTickDeps(
    { ...env, OMNI_QUEUE_CONFIG: owner, OMNI_QUEUE_LAND_TOKEN: "ghp_ownerLandToken" },
    { gitEnv }
  );
  assert.equal(extraHeader(deps.gitFor(dir)), "x-access-token:ghs_appToken");
  assert.equal(extraHeader(deps.landGitFor(dir)), "x-access-token:ghp_ownerLandToken");
  assert.equal(await deps.landGh.getBranchSha("main"), null, "the owner client sends its token");
  await assert.rejects(deps.gh.getBranchSha("main"), /401/, "the App client sends the App's");
  assert.deepEqual(deps.identity, { name: "owner", email: "1+owner@users.noreply.github.com" });

  const pinned = createTickDeps(
    {
      ...env,
      OMNI_QUEUE_CONFIG: owner,
      OMNI_QUEUE_GIT_NAME: "tester",
      OMNI_QUEUE_GIT_EMAIL: "tester@example.invalid",
    },
    { gitEnv }
  );
  assert.deepEqual(pinned.identity, { name: "tester", email: "tester@example.invalid" });
});

test("cleanup deletes stray candidate refs of this base only and keeps the in-flight one", async () => {
  const h = createHarness();
  const mine = `omni-queue/release-v9.9.9/b0-${"0".repeat(12)}`;
  const other = `omni-queue/release-v9.9.90/b3-${"1".repeat(12)}`;
  h.gh.branches.set(mine, fakeSha("x"));
  h.gh.branches.set(other, fakeSha("y"));
  const f = await startBatch(h, [1]);
  assert.equal(h.gh.branches.has(mine), false);
  assert.equal(h.gh.branches.has(other), true, "the prefix includes the trailing slash");
  assert.equal(h.gh.branches.has(f.candidateRef), true);
  assert.deepEqual(
    h.writesOf("deleteBranch").map((w) => w.args[0]),
    [mine]
  );
});

test("a tick that loses the state CAS throws; the redo is idempotent (no double landing)", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  loseSaveAfterLanding(h);
  await assert.rejects(h.tick(), StateConflictError);
  assert.equal(h.world.lands.length, 1, "landed before the lost save");
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);

  await h.tick();
  const state = await h.state();
  assert.equal(h.world.lands.length, 1, "the redo recognizes the landed tip");
  assert.equal(state.history.filter((e) => e.type === "landed").length, 1);
  assert.equal(state.counters.landedPrs, 1);
  assert.equal(commentsWithKey(h, 1, `landed:${head12(f.prs[0].head)}`).length, 1);
  assert.equal(state.inFlight, null);
});

test("a lost save of the landing marker throws before anything is blessed or landed", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  loseNextSave(h); // the first save of the tick is the landing marker
  await assert.rejects(h.tick(), StateConflictError);
  assert.deepEqual(statusCalls(h), [], "nothing blessed");
  assert.deepEqual(h.world.lands, [], "nothing landed");
  await h.tick(); // the redo lands it
  assert.ok(types(await h.state()).includes("landed"));
});

test("runTick validates the action and the base", async () => {
  const h = createHarness();
  assert.deepEqual(TICK_ACTIONS, ["tick", "pause", "resume", "dry-run", "bless"]);
  await assert.rejects(runTick(h.deps, { base: BASE, action: "land" }), /unknown action/);
  await assert.rejects(runTick(h.deps, { base: "main", action: "tick" }), /config\.bases/);
  await assert.rejects(runTick(h.deps, { base: "../x", action: "tick" }), /unsafe base/);
  assert.deepEqual(h.gh.writes, []);
});

test("discoverBases: labeled PR bases plus dashboard bases with work in flight or paused", async () => {
  const h = createHarness();
  h.addPr(1);
  h.addPr(2, { base: "release/v1.0.0" });
  h.addPr(3, { base: "main" });
  h.addPr(4, { base: "release/v5.0.0", labeled: false });
  const paused = initialState("release/v2.0.0");
  paused.paused = {
    reason: "manual",
    since: "2026-11-13T10:00:00.000Z",
    baseSha: null,
    detail: "x",
    issue: null,
  };
  await h.store.save("release/v2.0.0", paused, null, "seed");
  await h.store.save("release/v3.0.0", initialState("release/v3.0.0"), null, "seed");
  for (const base of ["release/v2.0.0", "release/v3.0.0", BASE]) {
    h.gh.issues.push({
      number: h.gh.issues.length + 1,
      title: dashboardTitle(base),
      body: "",
      labels: ["omni-queue-dashboard"],
      state: "open",
    });
  }
  assert.deepEqual(await discoverBases(h.deps), ["release/v1.0.0", "release/v2.0.0", BASE]);
});

test("parseArgs: flags, = form, defaults and validation", () => {
  assert.deepEqual(parseArgs([]), { base: null, action: "tick", reason: null });
  assert.deepEqual(parseArgs(["--base=release/v1.2.3", "--action", "pause", "--reason", "x"]), {
    base: "release/v1.2.3",
    action: "pause",
    reason: "x",
  });
  assert.throws(() => parseArgs(["--action", "resume"]), /requires --base/);
  assert.throws(() => parseArgs(["--action", "land"]), /unknown action/);
  assert.throws(() => parseArgs(["--base"]), /needs a value/);
  assert.throws(() => parseArgs(["--force"]), /unknown argument/);
  const sha = fakeSha("bless");
  assert.deepEqual(
    parseArgs(["--base", BASE, "--action", "bless", "--sha", sha, "--reason", "hotfix"]),
    { base: BASE, action: "bless", reason: "hotfix", sha }
  );
  const bless = ["--action", "bless", "--sha", sha, "--reason", "hotfix"];
  assert.throws(() => parseArgs(bless), /--action bless requires --base/);
  assert.throws(
    () => parseArgs(["--base", BASE, "--action", "bless", "--reason", "x"]),
    /--action bless requires --sha/
  );
  assert.throws(
    () => parseArgs(["--base", BASE, "--action", "bless", "--sha", sha]),
    /--action bless requires --reason/
  );
  assert.throws(
    () => parseArgs(["--base", BASE, "--action", "bless", "--sha", "abc123", "--reason", "x"]),
    /--sha must be a full 40-hex commit SHA/
  );
  assert.throws(
    () => parseArgs(["--base", BASE, "--action", "tick", "--sha", sha]),
    /--sha is only valid with --action bless/
  );
});

test("main: exits 1 without touching the network on bad arguments or environment", async (t) => {
  const errors = [];
  t.mock.method(console, "error", (line) => errors.push(String(line)));
  const token = "ghs_supersecrettoken";
  assert.equal(await main(["--action", "land"], { OMNI_QUEUE_TOKEN: token }), 1);
  assert.equal(await main([], { GITHUB_REPOSITORY: "acme/widgets" }), 1);
  assert.equal(await main([], { OMNI_QUEUE_TOKEN: token, GITHUB_REPOSITORY: "not a repo" }), 1);
  assert.equal(
    await main([], {
      OMNI_QUEUE_TOKEN: token,
      GITHUB_REPOSITORY: "acme/widgets",
      OMNI_QUEUE_CONFIG: "/nonexistent/omni-queue.json",
    }),
    1
  );
  assert.match(errors.join("\n"), /unknown action: land/);
  assert.match(errors.join("\n"), /OMNI_QUEUE_TOKEN is not set/);
  assert.match(errors.join("\n"), /GITHUB_REPOSITORY must be owner\/repo/);
  assert.match(errors.join("\n"), /setup failed/);
  assert.ok(!errors.join("\n").includes(token), "the token is never printed");
});

// ─────────────────────────── review round 2: robustness regressions ───────────────────────────

/** Make the next state save lose the CAS race against a concurrent writer. */
function loseNextSave(h) {
  h.gh.beforePut = async () => {
    const { state, version } = await h.store.load(BASE);
    const other = appendEvent(state, { at: h.clock.now(), type: "error", detail: "concurrent" });
    assert.equal((await h.store.save(BASE, other, version, "concurrent")).ok, true);
  };
}

/** A landing tick saves twice (the landing marker, then its state): lose the second save. */
function loseSaveAfterLanding(h) {
  h.gh.beforePut = async () => loseNextSave(h); // the marker is saved; the final save is lost
}

const prNumbersOf = (h, predicate) =>
  [...h.gh.pulls.values()].filter(predicate).map((p) => p.number);

test("infra retry whose save is lost: the redo neither wedges nor re-pushes, and reads the retry", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha, { infra: true });
  loseNextSave(h);
  await assert.rejects(h.tick(), StateConflictError);
  const retryRef = candidateRef(BASE, "b1-r1", f.candidateSha);
  assert.equal(h.gh.branches.get(retryRef), f.candidateSha, "retry pushed before the lost save");
  assert.equal(h.gh.branches.get(f.candidateRef), f.candidateSha, "stored ref kept: save lost");

  // The retry's runs start before the redo, but GitHub only lists them afterwards.
  h.clock.advance(1);
  const retryRunsAt = h.clock.now();
  h.clock.advance(1);
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.batchId, "b1-r1");
  assert.equal(state.inFlight.candidateRef, retryRef);
  assert.equal(state.inFlight.attempts, 1);
  assert.equal(h.world.pushes.length, 2, "the redo found the retry ref and did not push again");
  assert.equal(h.gh.branches.has(f.candidateRef), false, "old ref deleted after the saved redo");
  assert.ok(
    Date.parse(state.inFlight.startedAt) <= Date.parse(retryRunsAt),
    "the redo keeps a cutoff that includes runs started before it"
  );

  h.runCi(f.candidateSha, { at: retryRunsAt });
  await h.tick();
  state = await h.state();
  assert.equal(h.world.lands.length, 1, "the retry's green runs are read");
  assert.deepEqual(
    prNumbersOf(h, (p) => p.merged),
    [1, 2]
  );
  assert.equal(state.inFlight, null);
});

test("a candidate ref deleted by hand: the green batch is recomposed instead of wedging", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  h.gh.branches.delete(f.candidateRef);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  const lost = state.history.find((e) => e.type === "error");
  assert.match(lost.detail, /is gone from origin; recomposing #1, #2/);
  assert.ok(
    h.git.runs.some(
      (args) => args[0] === "fetch" && args.at(-1) === `+${f.candidateSha}:refs/omni-queue/inflight`
    ),
    "the SHA itself was tried after the ref"
  );
  assert.equal(state.inFlight.batchId, "b2");
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.equal(state.inFlight.baseSha, BASE0);

  const final = await h.drain();
  assert.deepEqual(
    prNumbersOf(h, (p) => p.merged),
    [1, 2]
  );
  assert.equal(final.counters.landedPrs, 2);
});

test("a deleted candidate ref whose SHA GitHub still serves is fetched by SHA and landed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  h.gh.branches.delete(f.candidateRef);
  h.world.fetchableShas.add(f.candidateSha);
  await h.tick();
  assert.equal(h.world.lands.length, 1);
  assert.equal(h.gh.branches.get(BASE), f.candidateSha);
});

test("an infra retry whose source ref is gone recomposes the batch instead of failing", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha, { infra: true });
  h.gh.branches.delete(f.candidateRef);
  await h.tick();
  const state = await h.state();
  assert.equal(state.inFlight.batchId, "b2");
  assert.equal(state.inFlight.attempts, 0);
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha);
  assert.ok(!types(state).includes("infra-retry"));
  assert.ok(types(state).includes("error"));
});

/** An open release-freeze issue on BASE (close it with `.state = "closed"`). */
const freezeIssue = () => ({
  number: 900,
  title: `Release freeze: ${BASE}`,
  body: "",
  labels: ["release-freeze"],
  state: "open",
});

// blessed: a tick blessed the batch and died before its final save (stored at the landing
// stage, land status success), then the freeze opened.
for (const blessed of [false, true]) {
  const name = blessed
    ? "a batch at the landing stage held by a release-freeze: its land status turns failure; blessed again when the freeze lifts and it lands"
    : "release-freeze opened during CI: the green batch is held, then lands after the freeze";
  test(name, async () => {
    const h = createHarness({ mode: "live" });
    const f = await startBatch(h, [1, 2]);
    h.runCi(f.candidateSha);
    if (blessed) await diedAfterBlessing(h, f, [f.candidateSha]);
    const freeze = freezeIssue();
    h.gh.issues.push(freeze);
    await h.tick();
    await h.tick();
    let state = await h.state();
    assert.deepEqual(h.world.lands, [], "nothing lands on a frozen base");
    assert.equal(state.inFlight.batchId, f.batchId, "the batch stays in flight");
    assert.equal(state.inFlight.candidateSha, f.candidateSha);
    const held = state.history.filter((e) => e.type === "land-rejected");
    assert.equal(held.length, 1, "held once, not re-recorded every tick");
    assert.match(held[0].detail, /^base-frozen: freeze on release\/v9\.9\.9/);
    assert.equal(state.history.filter((e) => e.type === "checks-green").length, 1);
    assert.deepEqual(h.writesOf("removeLabel"), []);
    // Held = not at the landing stage: a blessing is withdrawn; the landing count stays (W3).
    assert.equal(state.inFlight.stage, "testing");
    assert.equal(state.inFlight.landAttempts, blessed ? 1 : undefined, "the candidate's count");
    const withdrawn = blessed ? [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })] : [];
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      withdrawn,
      "a blessing is withdrawn once, by the first held tick; a batch never blessed gets no write"
    );
    if (blessed) assert.equal(newestLand(h, f.candidateSha), "failure", "nothing stays blessed");

    freeze.state = "closed";
    await h.tick();
    state = await h.state();
    assert.equal(h.world.lands.length, 1);
    assert.deepEqual(
      prNumbersOf(h, (p) => p.merged),
      [1, 2]
    );
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [...withdrawn, landStatus(f.batchId, f.candidateSha)],
      "blessed (again) right before it lands"
    );
    assert.equal(newestLand(h, f.candidateSha), "success", "a landed candidate keeps its status");
    assert.ok(types(state).includes("landed"));
  });
}

test("a block label applied during CI drops that PR before landing", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2, 3]);
  h.runCi(f.candidateSha);
  h.gh.pulls.get(2).labels.push("hold");
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  const rejected = state.history.find((e) => e.type === "land-rejected");
  assert.deepEqual(rejected.prs, [2]);
  assert.match(rejected.detail, /#2 blocked-label/);
  assert.deepEqual(nums(state.inFlight.prs), [1, 3]);
});

test("a label re-applied without a fresh approval status is not landed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // approve.mjs wrote `failure` when the label was removed; a non-approver re-applied it.
  h.gh.statuses.set(h.gh.pulls.get(2).headSha, [
    {
      context: APPROVAL_CONTEXTS.queue,
      state: "failure",
      creator: "omni-queue[bot]",
      description: "label removed",
      createdAt: h.clock.now(),
      targetUrl: null,
    },
  ]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.match(state.history.find((e) => e.type === "land-rejected").detail, /#2 approval-missing/);
  assert.deepEqual(nums(state.inFlight.prs), [1]);
});

test("protected-approved removed during CI drops the protected PR before landing", async () => {
  const h = createHarness({ mode: "live" });
  h.world.protectedPrs.add(1);
  h.addPr(1);
  h.gh.pulls.get(1).labels.push("protected-approved");
  const f = await startBatch(h, [2]);
  assert.deepEqual(nums(f.prs), [1, 2]);
  h.runCi(f.candidateSha);
  h.gh.pulls.get(1).labels = ["omni-queue"];
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.match(
    state.history.find((e) => e.type === "land-rejected").detail,
    /#1 protected-approval-missing/
  );
  assert.deepEqual(nums(state.inFlight.prs), [2]);
});

test("shadow bisection composes later segments on the would-land ones (same verdicts as live)", async () => {
  const outcome = async (mode) => {
    const h = createHarness({ mode });
    h.world.interactions.push([1, 3]); // #3 only fails on top of #1
    for (let n = 1; n <= 4; n++) h.addPr(n);
    const state = await h.drain();
    return { h, state };
  };
  const shadow = await outcome("shadow");
  assert.deepEqual(shadow.h.world.lands, []);
  // Every head is settled for shadow: #1, #2 and #4 would land; #3 would be dequeued.
  assert.deepEqual(Object.keys(shadow.state.shadow.processed).sort(), ["1", "2", "3", "4"]);
  assert.equal(shadow.state.counters.culprits, 1);
  assert.deepEqual(
    shadow.state.history.filter((e) => e.type === "culprit-found").map((e) => e.prs),
    [[3]],
    "#3 isolated as the culprit"
  );
  assert.deepEqual(shadow.h.gh.pulls.get(3).labels, ["omni-queue"], "shadow keeps the label");
  assert.deepEqual(shadow.h.writesOf("removeLabel"), []);
  assert.deepEqual(shadow.h.writesOf("commentOnce"), []);
  const stacked = shadow.state.history.filter(
    (e) => e.type === "batch-started" && /shadow stack over/.test(e.detail)
  );
  assert.deepEqual(
    stacked.map((e) => e.prs),
    [[3, 4], [3], [4]]
  );

  const live = await outcome("live");
  assert.deepEqual(
    prNumbersOf(live.h, (p) => p.merged),
    [1, 2, 4]
  );
  assert.deepEqual(live.h.gh.pulls.get(3).labels, []);
  assert.equal(live.state.counters.culprits, shadow.state.counters.culprits);
});

test("shadow bisection: a would-land segment counts as a green base for the segment stacked on it", async () => {
  const run = async (mode) => {
    const h = createHarness({ mode });
    await greenBase(h); // the real tip: the first red batch is blamed on its PRs at once
    h.world.interactions.push([1, 3]); // #3 only fails on top of #1
    for (let n = 1; n <= 4; n++) h.addPr(n);
    const state = await h.drain();
    return { h, state, checks: state.history.filter((e) => e.type === "base-check-started") };
  };
  const live = await run("live");
  assert.deepEqual(live.checks, [], "live: each landed segment is a green base");
  const shadow = await run("shadow");
  assert.deepEqual(
    shadow.checks.map((e) => e.sha),
    [],
    "no base check of a would-land commit that just passed"
  );
  const wouldLand = shadow.state.history.filter((e) => e.type === "would-land");
  assert.ok(wouldLand.length > 0);
  for (const e of wouldLand) {
    assert.equal(
      shadow.state.baseChecks.find((b) => b.baseSha === e.sha)?.status,
      "green",
      `would-land ${head12(e.sha)} recorded green`
    );
  }
  assert.equal(shadow.state.counters.culprits, live.state.counters.culprits);
});

test("culprit comment: check names from the PR's workflows cannot mention or autolink", async () => {
  const h = createHarness();
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  const run = h.gh.workflowRuns.at(-1); // the push run whose job the failing check run is
  const failing = h.gh.checkRuns.get(f.candidateSha).find((r) => r.conclusion === "failure");
  failing.name = "pwn @acme/owners see https://evil.test `x`";
  await h.tick();
  const [comment] = commentsWithKey(h, 1, `culprit:${head12(f.prs[0].head)}`);
  assert.ok(
    comment.body.includes(
      "[`pwn @acme/owners see https://evil.test 'x'`](https://github.com/acme/widgets/actions/runs/" +
        `${run.id}/job/${failing.id})`
    ),
    comment.body
  );
  const outsideCode = comment.body
    .split("`")
    .filter((_, i) => i % 2 === 0)
    .join("");
  assert.doesNotMatch(outsideCode, /@acme|evil\.test/);
});

test("tree divergence whose save is lost: the redo restores the pause, no 2nd issue or landing", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api" });
  h.world.squashResult = {
    ok: false,
    reason: "tree-divergence",
    merged: [1, 2],
    actualTree: "e".repeat(40),
  };
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  loseSaveAfterLanding(h);
  await assert.rejects(h.tick(), StateConflictError);
  const [created] = h.writesOf("createIssue");
  assert.deepEqual(created.args[0].labels, ["omni-queue-dashboard"]);
  const issue = h.gh.issues.find((i) => i.title === `🛑 omni-queue tree divergence: ${BASE}`);

  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "tree-divergence");
  assert.equal(state.paused.issue, issue.number);
  assert.equal(h.writesOf("createIssue").length, 1, "no duplicate issue");
  assert.equal(h.world.lands.length, 1, "not landed again");
  assert.equal(state.inFlight, null);

  await h.tick();
  assert.equal(h.world.pushes.length, 1, "paused: nothing composed");
});

test("a PR withdrawn between bisection segments is left out of the next segment", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(4);
  const f = await startBatch(h, [1, 2, 3, 4]);
  h.runCi(f.candidateSha);
  await h.tick(); // red → [1, 2] composed
  const s1 = (await h.state()).inFlight;
  assert.deepEqual(nums(s1.prs), [1, 2]);
  h.gh.pulls.get(3).labels = [];
  h.runCi(s1.candidateSha);
  await h.tick(); // [1, 2] lands; [3, 4] without #3
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [4]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[4]]);
  const withdrawn = state.history.find((e) => e.type === "pr-dequeued");
  assert.deepEqual(withdrawn.prs, [3]);
  assert.match(withdrawn.detail, /^withdrawn: queue label removed/);
});

test("check runs pushed by another branch on the same SHA do not decide the verdict", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha, { headBranch: f.candidateRef });
  h.gh.checkRuns.get(f.candidateSha).push({
    id: 999,
    name: "Gate / CI",
    status: "completed",
    conclusion: "failure",
    startedAt: h.clock.now(),
    completedAt: h.clock.now(),
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    headBranch: BASE,
  });
  await h.tick();
  const state = await h.state();
  assert.equal(h.world.lands.length, 1);
  assert.equal(state.counters.culprits, 0);
});

// A3: the candidate SHA is public. Anybody can open a pull request whose head is that commit (from
// a fork: the check suite has no head_branch; from a branch of this repository: any name, the
// candidate ref included), and that PR's CI reports check runs on the very same SHA.
const PR_ON_CANDIDATE = [
  ["a fork PR (suite without head_branch)", () => null],
  ["a same-repository PR from the candidate branch", (f) => f.candidateRef],
];

for (const [who, branchOf] of PR_ON_CANDIDATE) {
  test(`a red candidate stays red when ${who} reports green runs on its SHA later`, async () => {
    const h = createHarness({ mode: "live" });
    h.deps.modules = { ...h.modules, checks: realChecks };
    await greenBase(h); // the tip the queue landed: no base check needed
    h.world.culprits.add(1);
    const f = await startBatch(h, [1]);
    h.runCi(f.candidateSha); // the candidate's own push run: Gate / CI fails
    h.runPrCi(f.candidateSha, { headBranch: branchOf(f) }); // same names, later, all green
    await h.tick();
    const state = await h.state();
    assert.deepEqual(h.world.lands, [], "a run of a PR suite never supersedes the candidate's own");
    assert.ok(types(state).includes("checks-red"), types(state).join(","));
    assert.ok(!types(state).includes("checks-green"));
    assert.equal(state.counters.culprits, 1);
    assert.deepEqual(h.gh.pulls.get(1).labels, []);
  });

  test(`a green candidate lands although ${who} left cancelled runs on its SHA`, async () => {
    const h = createHarness({ mode: "live", infraRetries: 1 });
    h.deps.modules = { ...h.modules, checks: realChecks };
    const f = await startBatch(h, [1, 2]);
    h.runCi(f.candidateSha); // own push run: all green
    h.runPrCi(f.candidateSha, { headBranch: branchOf(f), conclusion: "cancelled" });
    await h.tick();
    const state = await h.state();
    assert.equal(h.world.lands.length, 1, "the candidate's own green verdict stands");
    assert.deepEqual(types(state), ["batch-started", "checks-green", "land-blessed", "landed"]);
    assert.equal(state.paused, null);
    assert.equal(state.counters.redBatches, 0);
    assert.equal(h.world.pushes.length, 1, "no infra retry was pushed");
  });
}

test("check runs outside a push run of the candidate ref never count: pending, then no-ci-run", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  const f = await startBatch(h, [1]);
  // Green runs of every required name, but GitHub lists no push workflow run for the candidate
  // ref: a suite the tick cannot attribute (unknown branch) and a workflow_dispatch on the ref.
  h.runPrCi(f.candidateSha, { headBranch: null });
  const dispatched = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    event: "workflow_dispatch",
  });
  for (const run of h.runPrCi(f.candidateSha, { headBranch: f.candidateRef })) {
    run.checkSuiteId = dispatched;
  }
  await h.tick();
  let state = await h.state();
  assert.deepEqual(h.world.lands, [], "unknown is never green");
  assert.deepEqual(types(state), ["batch-started"], "still pending");
  assert.deepEqual(state.inFlight, f);

  h.clock.advance(realChecks.NO_RUN_TIMEOUT_MINUTES);
  await h.tick();
  state = await h.state();
  assert.deepEqual(types(state).slice(-2), ["checks-timeout", "infra-retry"]);
  assert.match(state.history.at(-2).detail, /no CI run for candidate/);
  assert.deepEqual(h.world.lands, []);
});

test("every listed workflow run is re-checked: only push runs of this ref and SHA qualify", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  h.runPrCi(f.candidateSha, { headBranch: f.candidateRef });
  // An API that ignored the filters (or a proxy in between) must not widen the verdict.
  h.gh.listWorkflowRuns = async () => structuredClone(h.gh.workflowRuns);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.equal(state.counters.culprits, 1);
});

test("a timed-out job plus the Gate / CI failure it causes takes the infra retry", async () => {
  // workflow_run tick: the always() gate has already failed because a needed job timed out
  const h = createHarness({ mode: "live", infraRetries: 1 });
  const f = await startBatch(h, [1]);
  h.clock.advance(1);
  const at = h.clock.now();
  const conclusions = {
    "Gate / CI": "failure",
    "Gate / Quality": "success",
    "Merge integrity (changelog + generated skills)": "success",
    "E2E Tests": "timed_out",
  };
  // the runs of the candidate's own push (a push workflow run on its ref)
  const checkSuiteId = h.workflowRun(f.candidateSha, { headBranch: f.candidateRef });
  h.gh.checkRuns.set(
    f.candidateSha,
    Object.entries(conclusions).map(([name, conclusion]) => ({
      id: h.world.runSeq++,
      name,
      status: "completed",
      conclusion,
      startedAt: at,
      completedAt: at,
      htmlUrl: null,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
    }))
  );
  h.clock.advance(1);
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("infra-retry"), types(state).join(","));
  assert.ok(!types(state).includes("culprit-found"));
  assert.equal(state.inFlight.batchId, "b1-r1");
  assert.deepEqual(h.world.pushes.at(-1), {
    ref: candidateRef(BASE, "b1-r1", f.candidateSha),
    sha: f.candidateSha,
  });
  assert.deepEqual(h.writesOf("removeLabel"), []);
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"]);
});

// ─────────────────────────── integration gaps between modules (INT) ───────────────────────────

test("a PR whose head is already in the base is dequeued once and never recomposed", async () => {
  const h = createHarness({ mode: "live" });
  h.world.alreadyInBase.add(2);
  for (const n of [1, 2, 3]) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 3]);
  const head2 = h.gh.pulls.get(2).headSha;
  assert.deepEqual(
    h.writesOf("removeLabel").map((w) => w.args),
    [
      [2, "omni-queue"],
      [2, "protected-approved"],
    ]
  );
  const comments = commentsWithKey(h, 2, `already-landed:${head12(head2)}`);
  assert.equal(comments.length, 1);
  assert.match(comments[0].body, /already part of/);
  const dequeued = state.history.find((e) => e.type === "pr-dequeued");
  assert.deepEqual(dequeued.prs, [2]);
  assert.equal(dequeued.detail, "already-in-base");
  assert.match(state.history.find((e) => e.type === "batch-started").detail, /#2 already-in-base/);

  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // lands [1, 3]; #2 carries no label any more
  await h.tick();
  state = await h.state();
  assert.equal(
    h.world.composeCalls.filter((c) => c.prs.includes(2)).length,
    1,
    "#2 is offered to compose once, never again"
  );
  assert.equal(state.history.filter((e) => e.type === "pr-dequeued").length, 1);
  assert.equal(commentsWithKey(h, 2, `already-landed:${head12(head2)}`).length, 1);
});

test("stacked PRs (alreadyContained) land and count with their batch", async () => {
  const h = createHarness({ mode: "live" });
  h.world.stacked.add(2);
  const f = await startBatch(h, [1, 2]);
  assert.deepEqual(nums(f.prs), [1, 2]);
  let state = await h.state();
  assert.match(
    state.history.find((e) => e.type === "batch-started").detail,
    /stacked #2 \(no merge commit of their own\)/
  );
  h.runCi(f.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(state.counters.landedPrs, 2);
  assert.deepEqual(state.history.find((e) => e.type === "landed").prs, [1, 2]);
  assert.deepEqual(h.world.lands[0].prs, [1, 2]);
  assert.equal(commentsWithKey(h, 2, `landed:${head12(f.prs[1].head)}`).length, 1);
  assert.deepEqual(h.gh.pulls.get(2).labels, []);
});

/** Rewrite the stored in-flight record (a planted or corrupted state document). */
async function tamperInFlight(h, patch) {
  const { state, version } = await h.store.load(BASE);
  state.inFlight = { ...state.inFlight, ...patch };
  assert.equal((await h.store.save(BASE, state, version, "tampered")).ok, true);
}

for (const [mode, landing] of [
  ["live", "merge-ff"],
  ["live", "squash-api"],
  ["shadow", "merge-ff"],
]) {
  for (const [label, patch] of [
    ["names no pull request", () => ({ prs: [] })],
    // #2 is open, labeled and approved: revalidation keeps it, only the candidate disagrees
    [
      "names a PR its candidate does not merge",
      (f, h) => ({
        prs: [...f.prs, { ...f.prs[0], n: 2, head: h.addPr(2) }],
      }),
    ],
    [
      "names another head than its candidate merged",
      (f) => ({
        prs: [{ ...f.prs[0], head: fakeSha("planted-head") }],
      }),
    ],
  ]) {
    test(`${mode} ${landing}: a stored batch that ${label} is discarded and recomposed without a blessing or landing`, async () => {
      const h = createHarness({ mode, landing, actor: "owner" });
      const f = await startBatch(h, [1]);
      if (label.includes("another head")) h.gh.pulls.get(1).headSha = fakeSha("planted-head");
      await tamperInFlight(h, patch(f, h));
      h.runCi(f.candidateSha);
      await h.tick();
      const state = await h.state();
      assert.deepEqual(statusCalls(h), [], "nothing blessed");
      assert.deepEqual(h.world.lands, [], "nothing landed");
      assert.ok(!types(state).includes("would-land"), "not recorded as would-land");
      assert.ok(!types(state).includes("land-blessed"));
      assert.equal(state.paused, null);
      assert.notEqual(state.inFlight.batchId, f.batchId);
      assert.notEqual(state.inFlight.candidateSha, f.candidateSha);
      assert.equal(state.inFlight.stage, "testing");
      assert.deepEqual(
        nums(state.inFlight.prs),
        label.includes("its candidate does not merge") ? [1, 2] : [1]
      );
      for (const pr of state.inFlight.prs) assert.equal(pr.head, h.gh.pulls.get(pr.n).headSha);
      const mismatch = state.history.find((e) => e.type === "composition-mismatch");
      assert.equal(mismatch.batchId, f.batchId);
      assert.equal(mismatch.sha, f.candidateSha);
      assert.match(
        mismatch.detail,
        /does not match its candidate.*state tampering or corruption.*recompos/
      );
      assert.ok(!types(state).includes("pr-parked"));
      assert.equal(state.parked, undefined);
    });
  }
}

test("a stored batch is checked against its candidate before the would-land and the bless", async () => {
  const shadow = createHarness({ mode: "shadow" });
  shadow.world.stacked.add(2);
  const f = await startBatch(shadow, [1, 2]);
  shadow.runCi(f.candidateSha);
  await shadow.tick();
  assert.deepEqual(shadow.world.verifications, [
    {
      expectedBaseSha: f.baseSha,
      candidateSha: f.candidateSha,
      prs: [1, 2],
      treeSha: undefined,
      trees: true,
    },
  ]);
  assert.ok(types(await shadow.state()).includes("would-land"), "a stacked batch passes");

  const squash = createHarness({ mode: "live", landing: "squash-api" });
  const g = await startBatch(squash, [1]);
  squash.runCi(g.candidateSha);
  await squash.tick();
  assert.deepEqual(
    squash.world.verifications.map((v) => [v.treeSha, v.trees]),
    [[g.treeSha, true]],
    "squash-api: the stored tree must be the candidate's, and each merge commit's tree checked"
  );
  assert.ok(types(await squash.state()).includes("landed"));
});

// ───────────── L1: bless only with the queue refs protected (and the trees recomposed) ─────────────

const UNPROTECTED_PAUSE = (detail) =>
  `queue refs are not protected (${detail}): not blessed, not landed; ` +
  "apply apply-ruleset.mjs --kind queue-refs, then resume";
const rulesReads = (h) =>
  h.gh.reads.filter((r) => r.method === "getBranchRules").map((r) => r.args[0]);

for (const landing of ["merge-ff", "squash-api"]) {
  test(`live ${landing}: queue refs without an update rule → paused error naming it, no createCommitStatus, no landing`, async () => {
    const h = createHarness({ mode: "live", landing, actor: "owner" });
    const f = await greenBatch(h, [1, 2]);
    h.unprotect(STATE_BRANCH, "update");
    await h.tick();
    const state = await h.state();
    assert.deepEqual(statusCalls(h), [], "nothing blessed");
    assert.deepEqual(h.world.lands, [], "nothing landed");
    assert.ok(!types(state).includes("land-blessed"));
    assert.equal(state.inFlight, null);
    assert.equal(state.paused?.reason, "error");
    assert.equal(state.paused.detail, UNPROTECTED_PAUSE("omni-queue-state: update"));
    assert.equal(lastBeforeStall(state).type, "error");
    assert.equal(lastBeforeStall(state).detail, state.paused.detail);
    assert.deepEqual(
      h.world.verifications.map((v) => v.trees),
      [true],
      "the composition, trees included, was checked first"
    );
    assert.deepEqual(rulesReads(h), [STATE_BRANCH, f.candidateRef], "read once, both refs");
  });
}

test("live: an unprotected candidate ref stops a batch at the landing stage before the attempts limit", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  // Earlier ticks blessed it LANDING_ATTEMPTS_LIMIT times without a verdict: the protection
  // check comes first, so the pause names the refs, not the attempts.
  await tamperInFlight(h, { stage: "landing", landAttempts: LANDING_ATTEMPTS_LIMIT });
  for (const rule of ["creation", "update", "deletion"]) h.unprotect(f.candidateRef, rule);
  await h.tick();
  const state = await h.state();
  assert.equal(
    state.paused?.detail,
    UNPROTECTED_PAUSE(
      `${f.candidateRef}: creation, ${f.candidateRef}: update, ${f.candidateRef}: deletion`
    )
  );
  assert.ok(!statusCalls(h).some((c) => c.args[1].state === "success"), "nothing blessed");
  assert.deepEqual(h.world.lands, []);
});

test("shadow: unprotected refs still record would-land, with the live-would-pause note", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await greenBatch(h, [1]);
  h.unprotect(f.candidateRef, "deletion");
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null, "shadow never pauses for this");
  const wouldLand = state.history.find((e) => e.type === "would-land");
  assert.ok(wouldLand, "would-land recorded");
  assert.ok(
    wouldLand.detail.endsWith(
      `; live mode would pause: queue refs unprotected (${f.candidateRef}: deletion)`
    ),
    wouldLand.detail
  );
  assert.deepEqual(statusCalls(h), []);
  assert.deepEqual(rulesReads(h), [STATE_BRANCH, f.candidateRef]);

  // Protected refs: no note.
  const ok = createHarness({ mode: "shadow" });
  await greenBatch(ok, [1]);
  await ok.tick();
  const plain = (await ok.state()).history.find((e) => e.type === "would-land");
  assert.doesNotMatch(plain.detail, /would pause/);
  assert.equal(plain.detail, `shadow mode: would merge-ff onto ${head12(BASE0)}`);
});

test("a rules read that throws fails the tick: nothing blessed, no pause", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  const read = h.gh.getBranchRules;
  h.gh.getBranchRules = async () => {
    throw new Error("GET /rules/branches/omni-queue-state → 502: Bad Gateway");
  };
  await assert.rejects(h.tick(), /502/);
  let state = await h.state();
  assert.equal(state.paused, null, "not a pause");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.equal(state.inFlight.stage, "testing", "never marked at the landing stage");
  assert.deepEqual(statusCalls(h), [], "nothing blessed");
  assert.deepEqual(h.world.lands, []);

  // The next tick reads the rules and lands.
  h.gh.getBranchRules = read;
  await h.tick();
  state = await h.state();
  assert.ok(types(state).includes("landed"));
});

test("shadow: a rules read that throws does not fail the tick: would-land names the check and why", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await greenBatch(h, [1]);
  h.gh.getBranchRules = async () => {
    throw new Error("GET /rules/branches/omni-queue-state → 502:\n  Bad Gateway");
  };
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null, "shadow does not pause for it");
  assert.equal(state.inFlight, null, "the batch is settled as would-land");
  const wouldLand = state.history.find((e) => e.type === "would-land");
  assert.ok(wouldLand, "would-land recorded");
  assert.equal(
    wouldLand.detail,
    `shadow mode: would merge-ff onto ${head12(BASE0)}; queue refs check could not run ` +
      "(GET /rules/branches/omni-queue-state → 502: Bad Gateway): live mode would fail the tick"
  );
  assert.equal(wouldLand.sha, f.candidateSha);
  assert.deepEqual(statusCalls(h), []);
});

test("shadow: a git error while recomposing does not fail the tick: would-land names the check and why", async () => {
  const h = createHarness({ mode: "shadow" });
  await greenBatch(h, [1]);
  const long = `fatal: unable to read tree ${"0".repeat(40)}\n${"x".repeat(400)}`;
  h.deps.modules = {
    ...h.modules,
    land: {
      ...h.modules.land,
      verifyComposition() {
        throw new Error(long);
      },
    },
  };
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null);
  const wouldLand = state.history.find((e) => e.type === "would-land");
  assert.ok(wouldLand, "would-land recorded");
  const why = long.replace(/\s+/g, " ").slice(0, 200);
  assert.ok(
    wouldLand.detail.endsWith(
      `; composition check could not run (${why}): live mode would fail the tick`
    ),
    wouldLand.detail
  );
  assert.doesNotMatch(wouldLand.detail, /\n/, "one line");
  assert.deepEqual(rulesReads(h).length, 2, "the queue refs check still ran");
});

test("live: a git error while recomposing fails the tick: nothing blessed, no pause", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  h.deps.modules = {
    ...h.modules,
    land: {
      ...h.modules.land,
      verifyComposition() {
        throw new Error("fatal: unable to read tree");
      },
    },
  };
  await assert.rejects(h.tick(), /unable to read tree/);
  const state = await h.state();
  assert.equal(state.paused, null, "not a pause");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.deepEqual(statusCalls(h), [], "nothing blessed");
  assert.deepEqual(h.world.lands, []);
});

test("dry-run reads the rules with GET only", async () => {
  const h = createHarness({ mode: "live" });
  const f = await greenBatch(h, [1]);
  const writes = h.gh.writes.length;
  h.gh.readOnly = true;
  let result = await h.tick({ action: "dry-run" });
  assert.deepEqual(rulesReads(h), [STATE_BRANCH, f.candidateRef]);
  assert.equal(h.gh.writes.length, writes, "no write");
  assert.ok(result.decisions.some((d) => d.includes(`would land b1 (${head12(f.candidateSha)})`)));

  // Unprotected: the plan says live mode would pause; nothing is written or saved.
  h.unprotect(STATE_BRANCH, "creation");
  result = await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, writes, "no write");
  assert.ok(
    result.decisions.includes(
      `[dry-run] paused: ${UNPROTECTED_PAUSE("omni-queue-state: creation")}`
    ),
    result.decisions.join("\n")
  );
  const state = await h.state();
  assert.equal(state.paused, null, "the dry-run saved nothing");
  assert.equal(state.inFlight.candidateSha, f.candidateSha);
});

for (const mode of ["live", "shadow"]) {
  test(`${mode}: a merge commit whose tree is not the merge of its parents recomposes once, then pauses on a second mismatch before the rules read`, async () => {
    const h = createHarness({ mode });
    const first = await greenBatch(h, [1]);
    const fake = h.modules.land.verifyComposition;
    // Shape, trailers and parents pass; only the recomposition (trees: true) disagrees.
    h.deps.modules = {
      ...h.modules,
      land: {
        ...h.modules.land,
        verifyComposition(input) {
          const out = fake(input);
          if (!out.ok || !input.trees) return out;
          return {
            ok: false,
            detail: "merge commit 0123456789ab of #1: tree aaaa, recomposing gives bbbb",
          };
        },
      },
    };
    await h.tick();
    let state = await h.state();
    assert.equal(state.paused, null);
    assert.notEqual(state.inFlight.candidateSha, first.candidateSha);
    assert.deepEqual(nums(state.inFlight.prs), [1]);
    assert.deepEqual(statusCalls(h), []);
    assert.deepEqual(h.world.lands, []);
    assert.deepEqual(rulesReads(h), [], "the composition is checked first");
    const replacement = state.inFlight;
    h.runCi(replacement.candidateSha);
    await h.tick();
    state = await h.state();
    assert.equal(state.paused?.reason, "error");
    assert.equal(state.inFlight, null);
    assert.equal(state.parked, undefined);
    assertAutoPause(h, state, "retry", 1, 10);
    assert.ok(!types(state).includes("pr-parked"));
    assert.deepEqual(
      state.history.filter((e) => e.type === "composition-mismatch").map((e) => e.batchId),
      [first.batchId, replacement.batchId]
    );
    assert.match(
      state.paused.detail,
      /does not match its candidate .*: merge commit 0123456789ab of #1: tree aaaa, recomposing gives bbbb \(state tampering/
    );
    assert.ok(!types(state).includes("would-land"));
    assert.deepEqual(statusCalls(h), []);
    assert.deepEqual(h.world.lands, []);
    assert.deepEqual(rulesReads(h), [], "the composition is checked first");
  });
}

test("a valid landing breaks the run of composition mismatches", async () => {
  const h = createHarness({ mode: "live" });
  const first = await greenBatch(h, [1]);
  await tamperInFlight(h, { prs: [] });
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused, null);
  assert.notEqual(state.inFlight.candidateSha, first.candidateSha);
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  assert.ok(types(await h.state()).includes("landed"));

  await greenBatch(h, [2]);
  await tamperInFlight(h, { prs: [] });
  await h.tick();
  state = await h.state();
  assert.equal(state.paused, null);
  assert.deepEqual(nums(state.inFlight.prs), [2]);
});

test("every batch-started event (batch, bisection segment, recomposition) carries labeledAt", async () => {
  const h = createHarness({ mode: "live" });
  h.world.culprits.add(2);
  for (const n of [1, 2, 3, 4]) h.addPr(n);
  const approvals = Object.fromEntries(
    [1, 2, 3, 4].map((n) => [String(n), h.gh.timelines.get(n)[0].createdAt])
  );
  await h.drain();
  // A recomposition after the base moved under a green candidate.
  h.addPr(5);
  approvals["5"] = h.gh.timelines.get(5)[0].createdAt;
  await h.tick();
  const f = (await h.state()).inFlight;
  h.gh.branches.set(BASE, fakeSha("someone-else-merged"));
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  const started = state.history.filter((e) => e.type === "batch-started");
  assert.ok(started.length >= 5, `several batches started (${started.length})`);
  assert.ok(
    started.some((e) => /^bisect of /.test(e.detail)),
    "bisection segments included"
  );
  assert.equal(started.at(-1).prs[0], 5, "the recomposition is the last one");
  for (const event of started) {
    assert.deepEqual(
      event.labeledAt,
      Object.fromEntries(event.prs.map((n) => [String(n), approvals[String(n)]])),
      `${event.batchId}: one approval time per PR`
    );
  }
});

test("no CI run for the candidate after 45 min: checks-timeout via the infra path", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  const f = await startBatch(h, [1]);
  h.clock.advance(realChecks.NO_RUN_TIMEOUT_MINUTES - 1);
  await h.tick();
  assert.equal((await h.state()).inFlight.attempts, 0, "still waiting before 45 min");

  h.clock.advance(2);
  await h.tick();
  let state = await h.state();
  const timeout = state.history.find((e) => e.type === "checks-timeout");
  assert.match(timeout.detail, /no CI run for candidate after 45 min/);
  const retry = state.history.find((e) => e.type === "infra-retry");
  assert.match(retry.detail, /no CI run for candidate/);
  assert.equal(state.inFlight.attempts, 1);
  assert.equal(state.inFlight.candidateSha, f.candidateSha);

  h.clock.advance(realChecks.NO_RUN_TIMEOUT_MINUTES + 1);
  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "infra");
  assert.match(state.paused.detail, /no CI run for candidate/);
});

test("main: the client counts only the App's own comment markers (botLogin)", async (t) => {
  const fake = await startFakeGitHub({ token: "ghs_tick_main", actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  const runnerTemp = mkdtempSync(join(tmpdir(), "omni-queue-tick-main-"));
  t.after(() => rmSync(runnerTemp, { recursive: true, force: true }));
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "error", () => {});
  fake.addPull({ number: 7, labels: ["omni-queue"], base: { ref: "release/v3.8.54" } });
  // The base branch exists: the snapshot reads its tip (protectedSurfaceFromBase, shipped on).
  fake.refs.set("heads/release/v3.8.54", fakeSha("tip-3.8.54"));
  fake.timeline.set(7, [
    {
      id: 1,
      event: "labeled",
      label: { name: "omni-queue" },
      actor: { login: "mallory", type: "User" },
      created_at: "2026-11-13T10:00:00Z",
    },
  ]);
  // A third party pre-posts the hidden marker to mute the queue's not-approver comment.
  fake.comments.set(7, [
    {
      id: 1,
      body: `nothing to see\n\n${commentMarker("not-approver")}`,
      user: { login: "mallory", type: "User" },
      created_at: "2026-11-13T10:00:00Z",
    },
  ]);
  // Live mode, set here whatever the committed config ships: in shadow mode the tick comments
  // on no PR.
  const configPath = join(runnerTemp, "omni-queue.config.json");
  writeFileSync(configPath, JSON.stringify({ ...loadConfig(), mode: "live" }));
  const env = {
    OMNI_QUEUE_TOKEN: "ghs_tick_main",
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_API_URL: fake.url,
    RUNNER_TEMP: runnerTemp,
    OMNI_QUEUE_CONFIG: configPath,
  };
  assert.equal(await main(["--base", "release/v3.8.54"], env), 0);
  const comments = fake.comments.get(7);
  assert.equal(comments.length, 2, "the bot posted its own comment despite the planted marker");
  assert.equal(comments[1].user.login, "omni-queue[bot]");
  assert.ok(comments[1].body.includes(commentMarker("not-approver")));
  // The next tick sees the bot's marker and stays quiet.
  assert.equal(await main(["--base", "release/v3.8.54"], env), 0);
  assert.equal(fake.comments.get(7).length, 2);
});

test("a PR retargeted to another managed base during CI never lands on the old (frozen) base", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  // /generate-release froze BASE and a campaign retargeted the open PR to the next release:
  // same head, label kept (retargeting fires `edited`, which the workflow does not listen to).
  h.gh.pulls.get(1).baseRef = "release/v10.0.0";
  h.gh.issues.push({
    number: 901,
    title: `Release freeze: ${BASE}`,
    body: "",
    labels: ["release-freeze"],
    state: "open",
  });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, [], "nothing lands on the base the PR left");
  assert.equal(h.gh.branches.get(BASE), BASE0);
  const rejected = state.history.find((e) => e.type === "land-rejected");
  assert.deepEqual(rejected.prs, [1]);
  assert.match(rejected.detail, /#1 base changed to release\/v10\.0\.0/);
  assert.equal(state.inFlight, null, "nothing left to recompose on this base");
});

test("queue admission re-checks the base of the fresh PR snapshot, not the list summary", async () => {
  const h = createHarness({ mode: "live" });
  h.addPr(2);
  const listOpenPulls = h.gh.listOpenPulls;
  h.gh.listOpenPulls = async (options) => {
    const pulls = await listOpenPulls(options);
    // the list was read just before the PR was retargeted: the summary still says BASE
    return pulls.length ? pulls : [{ ...(await h.gh.getPull(2)), baseRef: BASE }];
  };
  h.gh.pulls.get(2).baseRef = "release/v10.0.0";
  await h.tick();
  const state = await h.state();
  assert.equal(state.inFlight, null, "#2 is not composed on a base it no longer targets");
  assert.deepEqual(h.world.pushes, []);
});

test("a culprit whose head moved before the red was processed keeps the newer head's label", async () => {
  const h = createHarness();
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  // Before the next tick the contributor pushed head B and a maintainer re-approved it.
  const headB = fakeSha("head-1-b");
  h.gh.pulls.get(1).headSha = headB;
  h.gh.statuses.set(headB, [
    {
      context: APPROVAL_CONTEXTS.queue,
      state: "success",
      creator: "omni-queue[bot]",
      description: "approved",
      createdAt: h.clock.now(),
      targetUrl: null,
    },
  ]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.writesOf("removeLabel"), [], "the label now approves head B");
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"]);
  assert.deepEqual(commentsWithKey(h, 1, `culprit:${head12(f.prs[0].head)}`), []);
  const culprit = state.history.find((e) => e.type === "culprit-found");
  assert.deepEqual(culprit.prs, [1]);
  assert.match(culprit.detail, /head moved/);
  // #1 was not marked as touched: head B is selectable in the same tick.
  assert.deepEqual(
    state.inFlight.prs.map((p) => [p.n, p.head]),
    [[1, headB]]
  );
});

test("a base-check infra failure retries under a ref every validator accepts", async () => {
  const h = createHarness({ infraRetries: 1 });
  h.gh.issues.push({
    number: 502,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick(); // → base-check
  const check = (await h.state()).inFlight;
  assert.equal(check.kind, "base-check");

  h.runCi(BASE0, { kind: "base-check", infra: true });
  await h.tick(); // infra failure on the base-check → retry
  let state = await h.state();
  const retry = state.inFlight;
  assert.equal(retry.kind, "base-check");
  assert.equal(retry.attempts, 1);
  assert.equal(retry.candidateSha, BASE0);
  assert.equal(retry.batchId, `basecheck-${head12(BASE0)}-r1`);
  assert.equal(retry.candidateRef, baseCheckRef(BASE, BASE0, 1));
  assert.notEqual(retry.candidateRef, check.candidateRef);
  assert.deepEqual(h.world.pushes.at(-1), { ref: retry.candidateRef, sha: BASE0 });
  assert.ok(types(state).includes("infra-retry"));
  // The pushed ref is the one ci.yml resolves through candidate-base.mjs.
  assert.deepEqual(
    resolveCandidateBase({ message: "x", headSha: BASE0, ref: retry.candidateRef }),
    {
      baseSha: BASE0,
      target: null,
      source: "self",
    }
  );

  h.runCi(BASE0, { kind: "base-check" });
  await h.tick(); // base green → the parked batch is PR-red → culprit dequeued
  state = await h.state();
  assert.equal(state.baseChecks[0].status, "green");
  assert.equal(state.baseChecks[0].ref, retry.candidateRef);
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.paused, null);
});

// ─────────────────── shadow mode is inert for real pull requests (M3) ───────────────────

/** Writes that touch a pull request (a label or a comment) among the fake's recorded writes. */
const prWrites = (h) =>
  h.gh.writes
    .filter((w) =>
      ["removeLabel", "addLabels", "commentOnce", "createIssueComment"].includes(w.method)
    )
    .filter((w) => h.gh.pulls.has(w.args[0]))
    .map((w) => [w.method, w.args[0]]);

test("shadow: a culprit keeps its label and gets no comment; recorded, not batched again", async () => {
  const h = createHarness({ mode: "shadow" });
  await greenBase(h); // the tip the queue landed: no base check needed
  h.world.culprits.add(1);
  const f = await startBatch(h, [1]);
  const head = h.gh.pulls.get(1).headSha;
  h.runCi(f.candidateSha);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(prWrites(h), [], "no label removal and no comment on the PR");
  assert.deepEqual(h.writesOf("createCommitStatus"), []);
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"]);
  assert.equal(state.inFlight, null);
  const culprit = state.history.filter((e) => e.type === "culprit-found");
  assert.equal(culprit.length, 1, "what live mode would have done is a history event");
  assert.deepEqual(culprit[0].prs, [1]);
  assert.match(culprit[0].detail, /^Gate \/ CI; shadow mode: label kept, no comment$/);
  assert.equal(state.counters.culprits, 1);
  assert.deepEqual(state.shadow.processed, { 1: head }, "remembered per head SHA");

  await h.tick();
  await h.tick();
  state = await h.state();
  assert.equal(h.world.pushes.length, 1, "the same head is not batched again");
  assert.equal(state.history.filter((e) => e.type === "batch-started").length, 1);
  assert.equal(h.world.renders.at(-1).queue[0].eligible, false);
  assert.deepEqual(
    h.world.renders.at(-1).queue[0].reasons.map((r) => r.code),
    ["shadow-processed"],
    "the dashboard says why it waits"
  );

  // A new head is a new candidate.
  h.gh.pulls.get(1).headSha = fakeSha("head-1-fixed");
  await h.tick();
  assert.equal(h.world.pushes.length, 2);
  assert.deepEqual(prWrites(h), []);
});

test("shadow: a PR conflicting with the base keeps its label, no comment, would-dequeue once", async () => {
  const h = createHarness({ mode: "shadow" });
  h.world.baseConflicts.add(2);
  h.world.alreadyInBase.add(3);
  for (const n of [1, 2, 3]) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  assert.deepEqual(prWrites(h), []);
  for (const n of [2, 3]) assert.deepEqual(h.gh.pulls.get(n).labels, ["omni-queue"]);
  assert.deepEqual(
    state.history
      .filter((e) => e.type === "would-dequeue")
      .map((e) => [e.prs, e.detail, e.sha, e.batchId]),
    [
      [[2], "base-conflict", h.gh.pulls.get(2).headSha, "b1"],
      [[3], "already-in-base", h.gh.pulls.get(3).headSha, "b1"],
    ]
  );
  assert.equal(
    state.history.some((e) => e.type === "pr-dequeued"),
    false,
    "nothing was dequeued for real"
  );
  assert.deepEqual(state.shadow.processed, {
    2: h.gh.pulls.get(2).headSha,
    3: h.gh.pulls.get(3).headSha,
  });

  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // would-land #1
  await h.tick();
  state = await h.state();
  assert.equal(h.world.pushes.length, 1, "neither #2 nor #3 is composed again at the same head");
  assert.equal(state.history.filter((e) => e.type === "would-dequeue").length, 2);
  assert.deepEqual(prWrites(h), []);
});

test("shadow: eligibility's comment and label removal are recorded, never executed", async () => {
  const h = createHarness({ mode: "shadow" });
  h.addPr(1);
  h.addPr(2);
  h.world.eligibilityActions = (pr) =>
    pr.number === 2
      ? [
          { type: "comment", pr: 2, key: "conflict:abc", body: "This PR conflicts with the base" },
          { type: "removeLabel", pr: 2, label: "omni-queue" },
        ]
      : [];
  await h.tick();
  await h.tick();
  await h.tick();
  const state = await h.state();
  assert.deepEqual(prWrites(h), []);
  assert.deepEqual(h.gh.pulls.get(2).labels, ["omni-queue"]);
  assert.deepEqual(nums(state.inFlight.prs), [1], "a PR live mode would dequeue is not batched");
  const would = state.history.filter((e) => e.type === "would-dequeue");
  assert.equal(would.length, 1, "one event per head, not one per tick");
  assert.deepEqual(would[0].prs, [2]);
  assert.equal(would[0].sha, h.gh.pulls.get(2).headSha);
  const entry = h.world.renders.at(-1).queue.find((e) => e.number === 2);
  assert.equal(entry.eligible, false, "the dashboard lists it as not eligible");
});

test("shadow: PRs merged by another path during CI do not discard the green batch", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await startBatch(h, [1, 2, 3]);
  h.runCi(f.candidateSha);
  // Mergify landed #2 and #3 (the heads the candidate tested) while the candidate CI ran.
  for (const n of [2, 3]) Object.assign(h.gh.pulls.get(n), { merged: true, state: "closed" });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(types(state), ["batch-started", "checks-green", "would-land"]);
  const would = state.history.at(-1);
  assert.deepEqual(would.prs, [1, 2, 3]);
  assert.equal(would.sha, f.candidateSha);
  assert.match(would.detail, /^shadow mode: would merge-ff onto [0-9a-f]{12}; /);
  assert.match(would.detail, /merged meanwhile by another path: #2, #3$/);
  assert.equal(h.world.pushes.length, 1, "nothing was recomposed");
  assert.equal(state.inFlight, null);
  assert.deepEqual(state.shadow.processed, { 1: h.gh.pulls.get(1).headSha });
  assert.deepEqual(prWrites(h), []);
});

test("shadow: a PR merged at ANOTHER head than the tested one still drops out of the batch", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  // #2 got a new commit and was merged with it: the candidate never tested what landed.
  Object.assign(h.gh.pulls.get(2), {
    headSha: fakeSha("head-2-newer"),
    merged: true,
    state: "closed",
  });
  await h.tick();
  const state = await h.state();
  assert.ok(!types(state).includes("would-land"));
  assert.match(state.history.find((e) => e.type === "land-rejected").detail, /#2 already merged/);
  assert.deepEqual(nums(state.inFlight.prs), [1], "the rest is recomposed, as before");
});

test("live: a PR merged by another path during CI is still dropped and the rest recomposed", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  Object.assign(h.gh.pulls.get(2), { merged: true, state: "closed" });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.ok(!types(state).includes("would-land"));
  assert.match(state.history.find((e) => e.type === "land-rejected").detail, /#2 already merged/);
  assert.deepEqual(nums(state.inFlight.prs), [1]);
});

test("shadow: a base-red pause still comments on the base-red issue (an issue the queue owns)", async () => {
  const h = createHarness({ mode: "shadow" });
  h.world.brokenBases.add(BASE0);
  h.gh.issues.push({
    number: 900,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
    updatedAt: "",
  });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick(); // red while a base-red issue is open → base-check
  h.runCi(BASE0, { kind: "base-check" });
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "base-red");
  assert.deepEqual(
    h.writesOf("commentOnce").map((w) => w.args[0]),
    [900],
    "issue comments are not PR writes"
  );
  assert.deepEqual(prWrites(h), []);
});

// ─────────────────── no state commit when nothing changed (M11) ───────────────────

/** Commits on the state branch so far (the first save creates the branch, later ones PUT). */
const stateSaves = (h) =>
  h.writesOf("putFileContent").length + h.writesOf("createOrphanBranch").length;

test("idle ticks write the state once: an unchanged state is not saved again", async () => {
  const h = createHarness();
  const first = await h.tick(); // no state yet: the first tick creates the document
  assert.equal(stateSaves(h), 1);
  const saved = await h.state();
  assert.equal(saved.updatedAt, h.clock.now());

  h.clock.advance(5);
  const second = await h.tick();
  h.clock.advance(5);
  await h.tick();
  assert.equal(stateSaves(h), 1, "two more idle ticks: no commit on the state branch");
  assert.deepEqual(await h.state(), saved, "the stored document is untouched");
  assert.deepEqual(second.state, saved, "the tick reports the state as stored");
  assert.ok(second.decisions.some((d) => /state unchanged: not saved/.test(d)));
  assert.ok(!first.decisions.some((d) => /state unchanged/.test(d)));
  assert.equal(h.world.upserts.length, 3, "the dashboard is still refreshed every tick");
});

test("a candidate whose checks are pending costs no state commit per tick", async () => {
  const h = createHarness();
  const f = await startBatch(h, [1, 2]);
  assert.equal(stateSaves(h), 1);
  // A stray candidate ref of this base, referenced by no state.
  const stray = candidateRef(BASE, "b99", fakeSha("stray"));
  h.gh.branches.set(stray, fakeSha("stray"));
  for (let i = 0; i < 3; i++) {
    h.clock.advance(5);
    await h.tick();
  }
  assert.equal(stateSaves(h), 1, "pending: nothing to record");
  assert.equal(h.gh.branches.get(f.candidateRef), f.candidateSha, "the in-flight ref is kept");
  assert.equal(h.gh.branches.has(stray), false, "ref cleanup does not depend on a save");
  assert.deepEqual((await h.state()).inFlight, f);

  h.runCi(f.candidateSha);
  await h.tick();
  assert.equal(stateSaves(h), 3, "a verdict is a change: the landing marker, then the state");
  assert.equal((await h.state()).inFlight, null);
  assert.equal(h.gh.branches.has(f.candidateRef), false, "superseded ref deleted after the save");
});

test("an unchanged state is still saved as a heartbeat once per STATE_HEARTBEAT_MINUTES", async () => {
  assert.equal(STATE_HEARTBEAT_MINUTES, 60);
  const h = createHarness();
  await h.tick();
  const t0 = (await h.state()).updatedAt;
  h.clock.advance(STATE_HEARTBEAT_MINUTES - 1);
  await h.tick();
  assert.equal(stateSaves(h), 1, "59 min: the last heartbeat is still fresh");
  assert.equal((await h.state()).updatedAt, t0);

  h.clock.advance(1);
  await h.tick();
  assert.equal(stateSaves(h), 2, "60 min: heartbeat");
  const t1 = (await h.state()).updatedAt;
  assert.equal(t1, h.clock.now());
  assert.equal(Date.parse(t1) - Date.parse(t0), STATE_HEARTBEAT_MINUTES * 60_000);
  assert.deepEqual(
    { ...(await h.state()), updatedAt: t0 },
    {
      ...initialState(BASE, t0),
    }
  );

  h.clock.advance(5);
  await h.tick();
  assert.equal(stateSaves(h), 2, "the interval starts again from the heartbeat");
});

test("every real change is saved, whatever the age of the last save", async () => {
  const h = createHarness({ mode: "shadow" });
  await h.tick();
  await h.tick();
  assert.equal(stateSaves(h), 1);

  await h.tick({ action: "pause", reason: "maintenance" });
  assert.equal(stateSaves(h), 2, "pause");
  await h.tick();
  assert.equal(stateSaves(h), 2, "paused and idle: unchanged");
  await h.tick({ action: "resume" });
  assert.equal(stateSaves(h), 3, "resume");

  h.addPr(1);
  await h.tick();
  assert.equal(stateSaves(h), 4, "batch started");
  const f = (await h.state()).inFlight;
  h.runCi(f.candidateSha);
  await h.tick();
  assert.equal(stateSaves(h), 5, "would-land");
  await h.tick();
  assert.equal(stateSaves(h), 5, "shadow-processed head: nothing new");

  // The PR closes: its shadow bookkeeping is pruned, which is a change of the document.
  h.gh.pulls.get(1).state = "closed";
  await h.tick();
  assert.equal(stateSaves(h), 6, "shadow.processed pruned");
  assert.deepEqual((await h.state()).shadow.processed, {});
});

test("a tick that changes the state still loses the compare-and-swap to a concurrent writer", async () => {
  const h = createHarness();
  await h.tick();
  await h.tick(); // unchanged: not saved, so its version was never written
  h.addPr(1);
  loseNextSave(h);
  await assert.rejects(h.tick(), StateConflictError);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  assert.ok(types(state).includes("error"), "the concurrent writer's event survived");
});

test("a resume that names a pause clears only that pause", async () => {
  // The CLI sends `expect-pause:<since>` with a resume. A resume that waited in the tick's
  // concurrency group must not clear a newer pause (a safety pause recorded meanwhile).
  const h = createHarness();
  await h.tick({ action: "pause", reason: "first" });
  const first = (await h.state()).paused.since;
  await h.tick({ action: "resume", reason: `expect-pause:${first}` });
  assert.equal((await h.state()).paused, null, "the pause it named is cleared");

  h.clock.advance(1);
  await h.tick({ action: "pause", reason: "second" });
  const second = (await h.state()).paused.since;
  assert.notEqual(second, first);
  await h.tick({ action: "resume", reason: `expect-pause:${first}` });
  const state = await h.state();
  assert.equal(state.paused?.since, second, "a stale resume leaves the newer pause alone");
  assert.equal(state.history.at(-1).type, "paused", "and records no resumed event");

  await h.tick({ action: "resume" });
  assert.equal((await h.state()).paused, null, "a resume without a target still clears any pause");
});

// ─────────────────────────── manual bless (the explicit emergency exit) ───────────────────────────

const BLESS_SHA = fakeSha("hotfix-commit");
const RUN_URL = "https://github.com/acme/widgets/actions/runs/77";
const stateWrites = (h) =>
  h.gh.writes.filter((w) => ["putFileContent", "createOrphanBranch"].includes(w.method));

function bless(h, overrides = {}) {
  return runTick(h.deps, {
    base: BASE,
    action: "bless",
    sha: BLESS_SHA,
    reason: "hotfix",
    actor: "diegosouzapw",
    triggeringActor: "diegosouzapw",
    ...overrides,
  });
}

test("bless: an approver's dispatch writes the land status and records manual-bless", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  h.gh.commits.add(BLESS_SHA);
  h.addPr(1); // an eligible PR: a bless tick still composes nothing
  const result = await bless(h);
  assert.deepEqual(
    statusCalls(h).map((c) => [c.client, ...c.args]),
    [
      [
        "app",
        BLESS_SHA,
        {
          state: "success",
          context: "omni-queue/land",
          description: "manual bless by @diegosouzapw: hotfix",
          targetUrl: RUN_URL,
        },
      ],
    ]
  );
  const state = await h.state();
  assert.deepEqual(types(state), ["manual-bless"]);
  const event = state.history[0];
  assert.equal(event.sha, BLESS_SHA);
  assert.equal(event.detail, "by @diegosouzapw: hotfix");
  assert.equal(event.url, RUN_URL, "the run that wrote the status");
  assert.equal(stateWrites(h).length, 1, "the bless is saved");
  assert.deepEqual(h.world.composeCalls, [], "no batch is composed");
  assert.deepEqual(h.world.pushes, []);
  assert.equal(state.inFlight, null);
  assert.ok(result.decisions.some((d) => d.includes(`blessed ${head12(BLESS_SHA)}`)));
});

test("bless: the approver match ignores case, the description is cut to 140 characters", async () => {
  const h = createHarness({ mode: "shadow" });
  h.gh.commits.add(BLESS_SHA);
  const reason = `base repair after a broken sync-back ${"x".repeat(200)}`;
  await bless(h, {
    actor: "DiegoSouzaPW",
    triggeringActor: "diegosouzapw",
    reason: `  ${reason}\n`,
  });
  const [call] = statusCalls(h);
  assert.equal(call.args[1].description.length, 140);
  assert.equal(
    call.args[1].description,
    `manual bless by @DiegoSouzaPW: ${reason}`.slice(0, 140),
    "the reason is trimmed, then the whole description cut"
  );
  assert.equal((await h.state()).history[0].detail, `by @DiegoSouzaPW: ${reason}`);
});

test("bless: an approver re-running another approver's dispatch names both", async () => {
  const h = createHarness({ mode: "live" });
  h.config.approvers = ["diegosouzapw", "second-approver"];
  h.gh.commits.add(BLESS_SHA);
  await bless(h, { actor: "second-approver", triggeringActor: "diegosouzapw" });
  const [call] = statusCalls(h);
  assert.equal(
    call.args[1].description,
    "manual bless by @second-approver (re-run by @diegosouzapw): hotfix"
  );
  assert.equal(
    (await h.state()).history[0].detail,
    "by @second-approver (re-run by @diegosouzapw): hotfix"
  );
});

test("bless: works on a paused queue and leaves the pause and the in-flight batch alone", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1]);
  await h.tick({ action: "pause", reason: "base repair" });
  h.runCi(f.candidateSha); // green: a normal tick would land it if it were not paused
  h.gh.commits.add(BLESS_SHA);
  await bless(h);
  const state = await h.state();
  assert.equal(state.paused.detail, "base repair", "still paused");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "in-flight untouched");
  assert.equal(state.history.at(-1).type, "manual-bless");
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual(
    statusCalls(h).map((c) => c.args[0]),
    [BLESS_SHA]
  );
});

test("bless: a stored withdrawal of the blessed commit goes, so the next tick keeps the blessing", async () => {
  const h = createHarness({ mode: "live" });
  h.gh.commits.add(BLESS_SHA);
  const other = fakeSha("other-stray");
  setLand(h, BLESS_SHA, "success");
  setLand(h, other, "success");
  await storeWithdrawals(h, [storedWithdrawal(BLESS_SHA), storedWithdrawal(other)]);
  await bless(h);
  assert.deepEqual(
    (await h.state()).landWithdrawals,
    [storedWithdrawal(other)],
    "only the blessed commit's entry goes"
  );
  await h.tick();
  assert.equal(newestLand(h, BLESS_SHA), "success", "the approver's blessing stands");
  assert.equal(newestLand(h, other), "failure");
  assert.equal("landWithdrawals" in (await h.state()), false);
});

test("bless: refused for a non-approver, a malformed sha and a sha GitHub does not know", async () => {
  const cases = [
    ["a non-approver", { actor: "mallory" }, /bless refused: @mallory is not an approver/],
    ["no actor", { actor: "" }, /bless refused: no actor \(GITHUB_ACTOR\)/],
    ["no triggering actor", { triggeringActor: "" }, /bless refused: no triggering actor/],
    [
      "an approver re-running a non-approver's dispatch",
      { actor: "mallory", triggeringActor: "diegosouzapw" },
      /bless refused: @mallory is not an approver/,
    ],
    [
      "a non-approver re-running an approver's dispatch",
      { actor: "diegosouzapw", triggeringActor: "mallory" },
      /bless refused: @mallory is not an approver/,
    ],
    ["a malformed sha", { sha: "abc123" }, /bless refused: .*not a full 40-hex commit SHA/],
    ["an upper-case sha", { sha: BLESS_SHA.toUpperCase() }, /not a full 40-hex commit SHA/],
    ["an unknown sha", { sha: fakeSha("nowhere") }, /bless refused: commit [0-9a-f]{12} .*404/],
    ["no reason", { reason: "   " }, /bless refused: a reason is required/],
  ];
  for (const [label, overrides, message] of cases) {
    const h = createHarness({ mode: "live", actor: "owner" });
    h.gh.commits.add(BLESS_SHA);
    await h.tick({ action: "pause", reason: "before" }); // a stored state to compare against
    const before = await h.state();
    const writes = h.gh.writes.length;
    await assert.rejects(
      bless(h, overrides),
      (error) => error instanceof BlessRefusedError && message.test(error.message),
      label
    );
    assert.deepEqual(statusCalls(h), [], `${label}: no status`);
    assert.deepEqual(h.gh.writes.slice(writes), [], `${label}: no write at all`);
    assert.deepEqual(await h.state(), before, `${label}: no event`);
  }
});

test("main: a bless needs both GITHUB_ACTOR and GITHUB_TRIGGERING_ACTOR to be approvers; a refusal exits 1 and records no error", async (t) => {
  const fake = await startFakeGitHub({ token: "ghs_tick_bless", actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  const runnerTemp = mkdtempSync(join(tmpdir(), "omni-queue-tick-bless-"));
  t.after(() => rmSync(runnerTemp, { recursive: true, force: true }));
  const errors = [];
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "error", (line) => errors.push(String(line)));
  const base = "release/v3.8.54";
  const sha = fake.commitFiles({ branch: base, files: { "README.md": "hotfix" } });
  const env = {
    OMNI_QUEUE_TOKEN: "ghs_tick_bless",
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_API_URL: fake.url,
    RUNNER_TEMP: runnerTemp,
    GITHUB_ACTOR: "diegosouzapw",
    GITHUB_TRIGGERING_ACTOR: "mallory", // re-run by someone else: the re-runner is who asks
  };
  const argv = ["--base", base, "--action", "bless", "--sha", sha, "--reason", "hotfix"];
  const stateOf = () => {
    const text = fake.readFile(STATE_BRANCH, stateFilePath(base));
    return text === null ? null : JSON.parse(text);
  };

  assert.equal(await main(argv, env), 1);
  assert.match(errors.join("\n"), /bless refused: @mallory is not an approver/);
  assert.equal(fake.statuses.get(sha), undefined, "no status written");
  assert.equal(stateOf(), null, "no event, no error recorded: nothing saved");
  assert.ok(!fake.requests.some((r) => r.method !== "GET"), "a refusal writes nothing");

  const unknown = fakeSha("not-in-the-repository");
  const unknownArgv = argv.map((a) => (a === sha ? unknown : a));
  assert.equal(await main(unknownArgv, { ...env, GITHUB_TRIGGERING_ACTOR: "diegosouzapw" }), 1);
  assert.match(errors.join("\n"), /bless refused: commit [0-9a-f]{12}/);
  assert.equal(stateOf(), null);

  // An approver re-running the failed run of a non-approver's dispatch is refused too: the
  // inputs (sha, reason) are still the original dispatcher's.
  assert.equal(
    await main(argv, { ...env, GITHUB_ACTOR: "mallory", GITHUB_TRIGGERING_ACTOR: "diegosouzapw" }),
    1
  );
  assert.match(errors.at(-1), /bless refused: @mallory is not an approver/);
  assert.equal(fake.statuses.get(sha), undefined, "no status written");
  assert.equal(stateOf(), null);

  // Either variable missing: refused, never a fallback to the other one.
  const { GITHUB_TRIGGERING_ACTOR: _t, ...noTriggering } = env;
  assert.equal(await main(argv, { ...noTriggering, GITHUB_ACTOR: "diegosouzapw" }), 1);
  assert.match(errors.at(-1), /bless refused: no triggering actor/);
  const { GITHUB_ACTOR: _a, ...noActor } = env;
  assert.equal(await main(argv, { ...noActor, GITHUB_TRIGGERING_ACTOR: "diegosouzapw" }), 1);
  assert.match(errors.at(-1), /bless refused: no actor \(GITHUB_ACTOR\)/);
  assert.equal(fake.statuses.get(sha), undefined, "no status written");
  assert.equal(stateOf(), null);
  assert.ok(!fake.requests.some((r) => r.method !== "GET"), "the refusals wrote nothing");

  // The same approver dispatched and (re-)ran it: accepted.
  const plain = { ...env, GITHUB_TRIGGERING_ACTOR: "diegosouzapw" };
  assert.equal(await main(argv, plain), 0, errors.join("\n"));
  const [status] = fake.statuses.get(sha);
  assert.equal(status.context, "omni-queue/land");
  assert.equal(status.state, "success");
  assert.equal(status.description, "manual bless by @diegosouzapw: hotfix");
  assert.equal(status.creator.login, "omni-queue[bot]", "written by the App");
  const state = stateOf();
  assert.deepEqual(
    state.history.map((e) => [e.type, e.sha, e.detail]),
    [["manual-bless", sha, "by @diegosouzapw: hotfix"]]
  );
});

test("main: the owner's land token is redacted like the App token", async (t) => {
  const errors = [];
  t.mock.method(console, "error", (line) => errors.push(String(line)));
  const landToken = "ghp_ownerLandTokenSecret";
  const appToken = "ghs_appTokenSecret";
  const code = await main([], {
    OMNI_QUEUE_TOKEN: appToken,
    OMNI_QUEUE_LAND_TOKEN: landToken,
    GITHUB_REPOSITORY: "acme/widgets",
    // The config error message quotes the path: both secrets reach the printed message.
    OMNI_QUEUE_CONFIG: `/nonexistent/${landToken}-${appToken}.json`,
  });
  assert.equal(code, 1);
  const printed = errors.join("\n");
  assert.match(printed, /setup failed/);
  assert.match(printed, /\/nonexistent\/\*\*\*-\*\*\*\.json/);
  assert.ok(!printed.includes(landToken), "the land token is never printed");
  assert.ok(!printed.includes(appToken), "the App token is never printed");
});

test("createTickDeps: identity precedence: explicit override > owner identity > bot env > appSlug", async (t) => {
  const fake = await startFakeGitHub({ token: "ghs_identity" });
  t.after(() => fake.close());
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-identity-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const writeConfig = (name, landing) => {
    const path = join(dir, name);
    writeFileSync(path, JSON.stringify({ ...loadConfig(), landing }));
    return path;
  };
  const owner = writeConfig("owner.json", {
    mode: "merge-ff",
    actor: "owner",
    identity: { name: "owner", email: "1+owner@users.noreply.github.com" },
    statusContext: "omni-queue/land",
  });
  const app = writeConfig("app.json", { mode: "merge-ff", actor: "app" });
  const base = {
    OMNI_QUEUE_TOKEN: "ghs_identity",
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_API_URL: fake.url,
    RUNNER_TEMP: dir,
  };
  const override = { OMNI_QUEUE_GIT_NAME: "tester", OMNI_QUEUE_GIT_EMAIL: "t@example.invalid" };
  const bot = {
    OMNI_QUEUE_BOT_NAME: "omni-queue[bot]",
    OMNI_QUEUE_BOT_EMAIL: "42+omni-queue[bot]@users.noreply.github.com",
  };
  const identity = (config, env) =>
    createTickDeps({ ...base, OMNI_QUEUE_CONFIG: config, ...env }).identity;
  const OWNER = { name: "owner", email: "1+owner@users.noreply.github.com" };
  const BOT = { name: "omni-queue[bot]", email: "42+omni-queue[bot]@users.noreply.github.com" };

  // 1. The explicit override wins over everything.
  assert.deepEqual(identity(owner, { ...override, ...bot }), {
    name: "tester",
    email: "t@example.invalid",
  });
  assert.deepEqual(identity(app, { ...override, ...bot }).name, "tester");
  // An override needs both halves; half of one is ignored.
  assert.deepEqual(identity(owner, { OMNI_QUEUE_GIT_NAME: "tester", ...bot }), OWNER);
  // 2. actor "owner": the owner's landing identity, even with the bot identity in the env
  //    (what the workflow passes on every tick).
  assert.deepEqual(identity(owner, bot), OWNER);
  // 3. actor "app": the bot identity the workflow resolved.
  assert.deepEqual(identity(app, bot), BOT);
  assert.deepEqual(identity(app, { OMNI_QUEUE_BOT_NAME: bot.OMNI_QUEUE_BOT_NAME }), {
    ...botIdentity("omni-queue"),
  });
  // 4. Nothing in the env: derived from config.appSlug.
  assert.deepEqual(identity(app, {}), botIdentity("omni-queue"));
});

// ───────────────────────── PR gates and the adaptive batch window ─────────────────────────

/** Store `patch` into the saved state of BASE (a state written by an earlier tick). */
async function seedState(h, patch) {
  const { state, version } = await h.store.load(BASE);
  assert.equal((await h.store.save(BASE, { ...state, ...patch }, version, "seed")).ok, true);
}

const batchStarts = (state) => state.history.filter((e) => e.type === "batch-started");

test("the window halves after a confirmed red root batch, not after base-red or infra", async () => {
  // A red root batch blamed on its own PRs: 6 → 3, and the next root batch takes 3.
  const h = createHarness({ mode: "live" });
  await greenBase(h); // the tip the queue landed: a red batch on it is pr-red at once
  h.world.culprits.add(2);
  for (let n = 1; n <= 6; n++) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4, 5, 6]);
  assert.match(batchStarts(state)[0].detail, /; window 6$/);
  assert.equal(state.batchWindow, undefined, "nothing stored before the window moves");
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // red → bisection
  state = await h.state();
  assert.equal(state.batchWindow, 3);
  assert.ok(types(state).includes("bisect-split"));
  // The red bisection segments do not shrink it again; landing segments do not grow it.
  state = await h.drain();
  assert.equal(state.counters.culprits, 1);
  assert.equal(state.batchWindow, 3, "segments neither shrink nor grow the window");
  for (let n = 7; n <= 12; n++) h.addPr(n);
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [7, 8, 9]);
  assert.match(batchStarts(state).at(-1).detail, /; window 3$/);

  // Never below batch.minSize (1): 3 → 1 → 1.
  const low = createHarness({ mode: "live" });
  await greenBase(low);
  await seedState(low, { batchWindow: 3 });
  low.world.culprits.add(1);
  for (let n = 1; n <= 3; n++) low.addPr(n);
  await low.tick();
  let ls = await low.state();
  assert.deepEqual(nums(ls.inFlight.prs), [1, 2, 3]);
  low.runCi(ls.inFlight.candidateSha);
  await low.tick();
  assert.equal((await low.state()).batchWindow, 1, "floor(3 / 2)");
  ls = await low.drain();
  assert.equal(ls.counters.culprits, 1);
  const lone = createHarness({ mode: "live" });
  await greenBase(lone);
  await seedState(lone, { batchWindow: 1 });
  lone.world.culprits.add(1);
  const f = await startBatch(lone, [1]);
  lone.runCi(f.candidateSha);
  await lone.tick(); // a red batch of one: its PR is the culprit
  ls = await lone.state();
  assert.ok(types(ls).includes("culprit-found"));
  assert.equal(ls.batchWindow, 1, "max(minSize, floor(1 / 2))");

  // Base-red: the batch failed like the bare base, the window does not move.
  const red = createHarness();
  red.gh.issues.push({
    number: 500,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  red.world.brokenBases.add(BASE0);
  for (let n = 1; n <= 6; n++) red.addPr(n);
  await red.tick();
  let rs = await red.state();
  red.runCi(rs.inFlight.candidateSha);
  await red.tick(); // → base check
  red.runCi(BASE0, { kind: "base-check" });
  await red.tick();
  rs = await red.state();
  assert.equal(rs.paused.reason, "base-red");
  assert.equal(rs.batchWindow, undefined, "base-red leaves the window alone");

  // Infra: retried, then paused; the window does not move.
  const infra = createHarness({ infraRetries: 1 });
  const fi = await startBatch(infra, [1, 2, 3, 4, 5, 6]);
  infra.runCi(fi.candidateSha, { infra: true });
  await infra.tick();
  infra.runCi(fi.candidateSha, { infra: true });
  await infra.tick();
  const is = await infra.state();
  assert.equal(is.paused.reason, "infra");
  assert.equal(is.batchWindow, undefined, "infra leaves the window alone");
});

test("a red batch that passes its re-run does not shrink the window", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(1);
  const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
  h.runCi(f.candidateSha);
  await h.tick(); // → flaky-rerun
  let state = await h.state();
  assert.ok(types(state).includes("flaky-rerun"));
  assert.deepEqual(h.rerunCi(f.candidateSha, { pass: true }), ["Gate / CI"]);
  await h.tick(); // green after the re-run → lands, a full batch: grows
  state = await h.state();
  assert.ok(types(state).includes("landed"));
  assert.equal(state.batchWindow, 7, "never shrunk; a full batch that lands grows it");
});

test("a root batch classified as a suspected hang does not shrink the window", async () => {
  const h = hangHarness();
  h.world.hangs.add(3);
  await startBatch(h, [1, 2, 3, 4, 5, 6]);
  await ciTick(h); // timed out: retried once as infrastructure
  let state = await ciTick(h); // timed out again: hang-suspected → base check
  assert.ok(types(state).includes("hang-suspected"));
  assert.equal(state.inFlight.kind, "base-check");
  state = await ciTick(h); // the bare base passes: the parked root batch is bisected (hang)
  assert.ok(types(state).includes("bisect-split"));
  assert.equal(state.inFlight.bisect.hang, true);
  assert.equal(state.batchWindow, undefined, "a hang is not a confirmed red batch: window kept");
});

test("a base check that timed out after its retries settles its parked batch without halving the window", async () => {
  const h = createHarness({ mode: "live", infraRetries: 1 });
  h.world.culprits.add(1);
  const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
  h.runCi(f.candidateSha);
  await h.tick(); // red on a base with no verdict → base check
  assert.equal((await h.state()).inFlight.kind, "base-check");
  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick(); // no verdict, a retry left
  h.clock.advance(h.config.checksTimeoutMinutes + 1);
  await h.tick(); // no verdict again: timeout recorded, the parked batch goes the PR-red way
  const state = await h.state();
  assert.equal(state.baseChecks[0].status, "timeout");
  assert.ok(types(state).includes("bisect-split"), "bisected like a red batch");
  assert.equal(state.batchWindow, undefined, "no base verdict: not a confirmed red batch");

  // The same parked batch settled by a base check that finished green does halve it.
  const green = createHarness({ mode: "live", infraRetries: 1 });
  green.world.culprits.add(1);
  const g = await startBatch(green, [1, 2, 3, 4, 5, 6]);
  green.runCi(g.candidateSha);
  await green.tick(); // → base check
  const gs = await ciTick(green); // the bare base is green: the parked batch is PR-red
  assert.ok(types(gs).includes("bisect-split"));
  assert.equal(gs.batchWindow, 3);
});

test("a later root batch red on a base whose base check timed out does not halve the window", async () => {
  // The base check of BASE0 timed out (recorded), then a new root batch on the same base fails:
  // classifyRed says pr-red with no base-red evidence. Bisected, but the window is kept.
  const h = createHarness({ mode: "live" });
  await seedBaseCheck(h, "timeout");
  h.world.culprits.add(2);
  const f = await startBatch(h, [1, 2, 3, 4, 5, 6]);
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("bisect-split"), "bisected like a red batch");
  assert.equal(
    state.inFlight?.kind === "base-check",
    false,
    "a timed-out base check is not redone"
  );
  assert.equal(state.batchWindow, undefined, "no base-red evidence: not a confirmed red batch");
});

test("+1 after a full green batch, capped at 12", async () => {
  const h = createHarness({ mode: "live" });
  for (let n = 1; n <= 6; n++) h.addPr(n);
  let state = await h.drain();
  assert.equal(state.counters.landedBatches, 1);
  assert.equal(state.batchWindow, 7);
  for (let n = 7; n <= 20; n++) h.addPr(n);
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [7, 8, 9, 10, 11, 12, 13]);
  assert.match(batchStarts(state).at(-1).detail, /; window 7$/);
  state = await h.drain();
  assert.equal(state.batchWindow, 8);

  // At the ceiling a full batch keeps it there.
  const top = createHarness({ mode: "live" });
  await seedState(top, { batchWindow: 12 });
  for (let n = 1; n <= 14; n++) top.addPr(n);
  await top.tick();
  let ts = await top.state();
  assert.equal(ts.inFlight.prs.length, 12);
  ts = await top.drain();
  assert.equal(ts.batchWindow, 12, "min(maxSize, 12 + 1)");

  // Shadow: a full batch that would land grows it the same way.
  const shadow = createHarness({ mode: "shadow" });
  const f = await startBatch(shadow, [1, 2, 3, 4, 5, 6]);
  shadow.runCi(f.candidateSha);
  await shadow.tick();
  const ss = await shadow.state();
  assert.ok(types(ss).includes("would-land"));
  assert.equal(ss.batchWindow, 7);
});

test("a batch smaller than the window does not grow it", async () => {
  const h = createHarness({ mode: "live" });
  for (let n = 1; n <= 5; n++) h.addPr(n);
  const state = await h.drain();
  assert.equal(state.counters.landedPrs, 5);
  assert.equal(state.batchWindow, undefined, "5 < 6: the window stays at startSize");
  const shadow = createHarness({ mode: "shadow" });
  const f = await startBatch(shadow, [1, 2]);
  shadow.runCi(f.candidateSha);
  await shadow.tick();
  assert.equal((await shadow.state()).batchWindow, undefined);
});

test("the window persists across ticks", async () => {
  const h = createHarness({ mode: "live" });
  await seedState(h, { batchWindow: 4 });
  for (let n = 1; n <= 9; n++) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3, 4]);
  assert.match(batchStarts(state)[0].detail, /; window 4$/);
  await h.tick(); // pending: nothing moves, the window stays stored
  state = await h.state();
  assert.equal(state.batchWindow, 4);
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // lands 4 → 5, and the next batch starts with 5 in the same tick
  state = await h.state();
  assert.equal(state.batchWindow, 5);
  assert.deepEqual(nums(state.inFlight.prs), [5, 6, 7, 8, 9]);
  // a fresh tick (a new run, the state read back from the branch) sees the same window
  const loaded = await h.state();
  assert.equal(loaded.batchWindow, 5);
  assert.deepEqual(validateState(loaded), []);
});

test("a state without batchWindow starts at startSize", async () => {
  const h = createHarness({ mode: "live" });
  h.config.batch = { ...h.config.batch, startSize: 4 };
  const old = initialState(BASE, "2026-11-13T11:00:00.000Z");
  assert.equal(Object.hasOwn(old, "batchWindow"), false);
  const { version } = await h.store.load(BASE);
  assert.equal((await h.store.save(BASE, old, version, "an older state")).ok, true);
  for (let n = 1; n <= 8; n++) h.addPr(n);
  await h.tick();
  assert.deepEqual(nums((await h.state()).inFlight.prs), [1, 2, 3, 4]);

  // A window stored above a lowered maxSize is clamped when read.
  const lowered = createHarness({ mode: "live" });
  lowered.config.batch = { ...lowered.config.batch, maxSize: 5, startSize: 5 };
  await seedState(lowered, { batchWindow: 11 });
  for (let n = 1; n <= 8; n++) lowered.addPr(n);
  await lowered.tick();
  const ls = await lowered.state();
  assert.deepEqual(nums(ls.inFlight.prs), [1, 2, 3, 4, 5]);
  assert.match(batchStarts(ls)[0].detail, /; window 5$/);

  // Adaptive off: every batch is up to maxSize, nothing is stored, no window in the detail.
  const fixed = createHarness({ mode: "live" });
  fixed.config.batch = { ...fixed.config.batch, adaptive: false };
  await greenBase(fixed);
  fixed.world.culprits.add(1);
  for (let n = 1; n <= 14; n++) fixed.addPr(n);
  await fixed.tick();
  let fs = await fixed.state();
  assert.equal(fs.inFlight.prs.length, 12);
  assert.doesNotMatch(batchStarts(fs)[0].detail, /window/);
  fixed.runCi(fs.inFlight.candidateSha);
  await fixed.tick(); // red root batch
  fs = await fixed.state();
  assert.ok(types(fs).includes("bisect-split"));
  assert.equal(fs.batchWindow, undefined);
});

test("shadow: a PR with a red gate is not in would-land", async () => {
  const h = createHarness({ mode: "shadow" });
  const typecheck = { "API Route Typecheck": "success" }; // the shipped third gate, green
  h.world.prGates.set(2, { "Gate / CI": "failure", "Gate / Quality": "success", ...typecheck });
  h.world.prGates.set(3, { "Gate / CI": "success", "Gate / Quality": "pending", ...typecheck });
  h.world.prGates.set(4, { "Gate / CI": "success", "Gate / Quality": null, ...typecheck });
  for (const n of [1, 2, 3, 4, 5]) h.addPr(n);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 5]);
  const queue = h.world.renders.at(-1).queue;
  const reasonsOf = (n) => queue.find((e) => e.number === n).reasons;
  assert.deepEqual(reasonsOf(2), [{ code: "pr-checks-not-green", detail: "Gate / CI failure" }]);
  assert.deepEqual(reasonsOf(3), [
    { code: "pr-checks-not-green", detail: "Gate / Quality pending" },
  ]);
  assert.deepEqual(reasonsOf(4), [
    { code: "pr-checks-not-green", detail: "Gate / Quality missing" },
  ]);
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  const wouldLand = state.history.filter((e) => e.type === "would-land");
  assert.deepEqual(
    wouldLand.map((e) => e.prs),
    [[1, 5]]
  );
  assert.deepEqual(prWrites(h), [], "labels kept, no comment");
  assert.equal(types(state).includes("would-dequeue"), false);

  // The gate of #2 turns green: eligible on the next tick without anyone touching it.
  h.world.prGates.delete(2);
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [2]);
});

test("G3: a head on which API Route Typecheck never ran, or ran red, is not composed: pr-checks-not-green, no action", async () => {
  for (const mode of ["live", "shadow"]) {
    const h = createHarness({ mode });
    const both = { "Gate / CI": "success", "Gate / Quality": "success" };
    h.world.prGates.set(1, { ...both, "API Route Typecheck": null }); // never ran (a draft, say)
    h.world.prGates.set(2, { ...both, "API Route Typecheck": "failure" });
    for (const n of [1, 2, 3]) h.addPr(n);
    await h.tick();
    const state = await h.state();
    assert.deepEqual(nums(state.inFlight.prs), [3], mode);
    const queue = h.world.renders.at(-1).queue;
    const reasonsOf = (n) => queue.find((e) => e.number === n).reasons;
    assert.deepEqual(reasonsOf(1), [
      { code: "pr-checks-not-green", detail: "API Route Typecheck missing" },
    ]);
    assert.deepEqual(reasonsOf(2), [
      { code: "pr-checks-not-green", detail: "API Route Typecheck failure" },
    ]);
    assert.deepEqual(h.writesOf("removeLabel"), [], `${mode}: no label removed`);
  }
});

test("with every PR gate red nothing is selected and no PR is dequeued: labels kept, no comment", async () => {
  for (const mode of ["live", "shadow"]) {
    const h = createHarness({ mode });
    for (const n of [1, 2, 3]) {
      h.world.prGates.set(n, "failure");
      h.addPr(n);
    }
    const readsBefore = h.gh.reads.length;
    await h.tick();
    const state = await h.state();
    assert.equal(state.inFlight, null, mode);
    assert.deepEqual(h.world.pushes, [], mode);
    assert.deepEqual(prWrites(h), [], `${mode}: no label removal, no comment`);
    assert.deepEqual(h.writesOf("removeLabel"), [], mode);
    for (const n of [1, 2, 3]) assert.deepEqual(h.gh.pulls.get(n).labels, ["omni-queue"]);
    assert.equal(types(state).includes("would-dequeue"), false, mode);
    assert.equal(types(state).includes("pr-dequeued"), false, mode);
    assert.deepEqual(
      h.world.renders.at(-1).queue.map((e) => [e.number, e.reasons]),
      [1, 2, 3].map((n) => [
        n,
        [
          {
            code: "pr-checks-not-green",
            detail: "Gate / CI failure; Gate / Quality failure; API Route Typecheck failure",
          },
        ],
      ]),
      mode
    );
    // The gates come from the one check-run listing per PR head the snapshot makes.
    const listings = h.gh.reads
      .slice(readsBefore)
      .filter((r) => r.method === "listCheckRuns")
      .map((r) => r.args[0]);
    assert.deepEqual(
      listings,
      [1, 2, 3].map((n) => h.gh.pulls.get(n).headSha),
      mode
    );
    // One suite per gate: nothing ambiguous, so no workflow-run listing at all.
    assert.deepEqual(headListings(h, readsBefore, listings), [], mode);
  }
});

/** The workflow-run listings of the PR heads `heads` among the reads since `from` (gateSuites). */
const headListings = (h, from, heads) =>
  h.gh.reads
    .slice(from)
    .filter((r) => r.method === "listWorkflowRuns" && heads.includes(r.args[0].headSha))
    .map((r) => r.args[0].headSha);

test("a gate run superseded by a newer green run of the same workflow lets the PR in", async () => {
  for (const conclusion of ["failure", "cancelled"]) {
    const h = createHarness({ mode: "live" });
    for (const n of [1, 2]) h.addPr(n);
    // #2: ci.yml ran on its head, then a retarget (an `edited` event, cancel-in-progress) started
    // it again: the first run's `if: always()` gate concluded red in its own suite, the newer run
    // of the same workflow on the same head is green in another suite.
    const old = h.prGateRun(2, "Gate / CI", conclusion);
    const newer = h.prGateRun(2, "Gate / CI", "success");
    assert.notEqual(old.suiteId, newer.suiteId, "a new workflow run is a new check suite");
    const from = h.gh.reads.length;
    await h.tick();
    const state = await h.state();
    assert.deepEqual(nums(state.inFlight.prs), [1, 2], conclusion);
    // One listing of #2's head (its gate was ambiguous); #1's single suites need none.
    const heads = [1, 2].map((n) => h.gh.pulls.get(n).headSha);
    assert.deepEqual(headListings(h, from, heads), [heads[1]], conclusion);
  }
});

test("a PR title/body edit run after a retarget does not hide the real runs' gate", async () => {
  // ci.yml on a `pull_request` `edited` event without a base change: its own concurrency group,
  // every job skipped (the workflow run concludes `skipped`), the gate job named by its
  // unevaluated expression. It is the newest ci.yml run on the head, but validated nothing.
  const EDIT_GATE = "(github.event_name == 'pull_request' && …) && 'Gate / CI (PR metadata edit)'";
  for (const newer of ["success", "failure"]) {
    const h = createHarness({ mode: "live" });
    for (const n of [1, 2]) h.addPr(n);
    h.prGateRun(2, "Gate / CI", "cancelled"); // the run on the old base, cancelled by the retarget
    h.prGateRun(2, "Gate / CI", newer); // the run on the new base
    h.prGateRun(2, EDIT_GATE, "skipped", { workflow: "Gate / CI" }); // a bot edits the body
    await h.tick();
    const state = await h.state();
    if (newer === "success") {
      assert.deepEqual(nums(state.inFlight.prs), [1, 2], "the green run on the new base counts");
    } else {
      assert.deepEqual(nums(state.inFlight.prs), [1]);
      assert.deepEqual(
        h.world.renders.at(-1).queue.find((e) => e.number === 2).reasons,
        [{ code: "pr-checks-not-green", detail: "Gate / CI failure" }],
        "red, not missing: the edit run neither hides nor greens the real verdict"
      );
    }
  }
});

test("a green job of the same name in another workflow does not hide a red gate", async () => {
  const h = createHarness({ mode: "live" });
  for (const n of [1, 2, 3]) h.addPr(n);
  // #2: the real gate is red; a newer run of ANOTHER workflow has a green job of the same name.
  h.prGateRun(2, "Gate / CI", "failure");
  h.prGateRun(2, "Gate / CI", "success", { workflow: "lookalike" });
  // #3: a red suite the workflow-run listing does not show (cannot be mapped) stays in, next to
  // the newest green run of the gate's own workflow.
  h.prGateRun(3, "Gate / CI", "failure", { listed: false });
  h.prGateRun(3, "Gate / CI", "success");
  const from = h.gh.reads.length;
  await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1]);
  const queue = h.world.renders.at(-1).queue;
  for (const n of [2, 3]) {
    assert.deepEqual(queue.find((e) => e.number === n).reasons, [
      { code: "pr-checks-not-green", detail: "Gate / CI failure" },
    ]);
  }
  assert.deepEqual(prWrites(h), [], "labels kept, no comment");
  const heads = [1, 2, 3].map((n) => h.gh.pulls.get(n).headSha);
  assert.deepEqual(headListings(h, from, heads), [heads[1], heads[2]]);
});

test("a workflow_dispatch run does not supersede the pull_request run of the same workflow", async () => {
  const h = createHarness({ mode: "live" });
  for (const n of [1, 2, 3]) h.addPr(n);
  // #2: the PR run's gate is red; a maintainer dispatches ci.yml at the same SHA (a full-profile
  // E2E) and that run is green with a higher run id: another concurrency group, both count.
  h.prGateRun(2, "Gate / CI", "failure");
  h.prGateRun(2, "Gate / CI", "success", { event: "workflow_dispatch" });
  // #3: an old red dispatch superseded by a newer green dispatch, next to a green PR run.
  h.prGateRun(3, "Gate / CI", "failure", { event: "workflow_dispatch" });
  h.prGateRun(3, "Gate / CI", "success");
  h.prGateRun(3, "Gate / CI", "success", { event: "workflow_dispatch" });
  await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 3]);
  assert.deepEqual(h.world.renders.at(-1).queue.find((e) => e.number === 2).reasons, [
    { code: "pr-checks-not-green", detail: "Gate / CI failure" },
  ]);
});

test("the head's workflow runs are listed only for an ambiguous gate; a failed listing counts every suite", async () => {
  const h = createHarness({ mode: "live" });
  for (const n of [1, 2, 3, 4]) h.addPr(n);
  // #2: a re-run of the failed gate job in the SAME suite (same workflow run): newest per suite.
  h.prGateRun(2, "Gate / CI", "failure");
  h.prGateRun(2, "Gate / CI", "success", { rerun: true });
  // #3: two runs of the same workflow that agree (both green): the answer is the same either way.
  h.prGateRun(3, "Gate / CI", "success");
  h.prGateRun(3, "Gate / CI", "success");
  // #4: ambiguous (an old red run, a newer green run of the same workflow), but the listing fails.
  h.prGateRun(4, "Gate / CI", "failure");
  h.prGateRun(4, "Gate / CI", "success");
  const heads = [1, 2, 3, 4].map((n) => h.gh.pulls.get(n).headSha);
  const list = h.gh.listWorkflowRuns.bind(h.gh);
  h.gh.listWorkflowRuns = async (query) => {
    if (query.headSha === heads[3]) {
      h.gh.reads.push({ method: "listWorkflowRuns", args: [query] });
      throw new Error("GET /actions/runs → 502");
    }
    return list(query);
  };
  const from = h.gh.reads.length;
  await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3], "the tick went on");
  assert.deepEqual(
    h.world.renders.at(-1).queue.find((e) => e.number === 4).reasons,
    [{ code: "pr-checks-not-green", detail: "Gate / CI failure" }],
    "the stricter reading: the superseded red suite still counts"
  );
  assert.ok(
    h.logs.some((line) => /#4: workflow runs of head \w{12} not listed \(GET/.test(line)),
    h.logs.join("\n")
  );
  // Calls: one check-run listing per PR head; one workflow-run listing, only for #4's head.
  assert.deepEqual(headListings(h, from, heads), [heads[3]]);
  assert.deepEqual(
    h.gh.reads
      .slice(from)
      .filter((r) => r.method === "listCheckRuns")
      .map((r) => r.args[0]),
    heads
  );
});

test("a PR gate that turns red during CI does not drop the PR before landing", async () => {
  // revalidate reads no PR gate (absent prChecks never blocks): the candidate decides.
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.world.prGates.set(2, "failure");
  h.runCi(f.candidateSha);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands.at(-1).prs, [1, 2]);
  assert.equal(types(state).includes("pr-dequeued"), false);
});

// ─────────────────────────── lanes: hotfix and base-repair ───────────────────────────

/** Break the base and run a 2-PR batch into a base-red pause on BASE0. */
async function baseRedPause(h, prs = [1, 2]) {
  h.world.brokenBases.add(BASE0);
  const f = await startBatch(h, prs);
  h.runCi(f.candidateSha);
  await h.tick(); // red on a base with no verdict → base check
  h.runCi(BASE0, { kind: "base-check" });
  await h.tick(); // the base fails the same way → base-red pause
  const state = await h.state();
  assert.equal(state.paused?.reason, "base-red");
  assert.equal(state.inFlight, null);
  return state;
}

const pausedAs = (h, reason) => ({
  paused: { reason, since: h.clock.now(), baseSha: BASE0, detail: `test ${reason}`, issue: null },
});

test("base-red pause: a base-repair PR is composed alone, processed while paused, lands, and the pause lifts", async () => {
  const h = createHarness({ mode: "live" });
  const { baseRepairLabel } = h.config.lanes;
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  h.world.prGates.set(3, "failure"); // its own PR CI is red: the base is red
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused.reason, "base-red", "composing the repair does not lift the pause");
  const f = state.inFlight;
  assert.equal(f.lane, "base-repair");
  assert.deepEqual(nums(f.prs), [3], "alone, although #1 and #2 are eligible and older");
  assert.equal(f.baseSha, BASE0);
  assert.match(batchStarts(state).at(-1).detail, /^1 PR\(s\) on [0-9a-f]{12}; lane base-repair$/);
  // processed while paused: its checks are read (not "left as is")
  const waiting = await h.tick();
  assert.ok(waiting.decisions.includes(`${f.batchId} (${head12(f.candidateSha)}): checks pending`));
  assert.ok(!waiting.decisions.some((d) => d.includes("left as is")));
  h.runCi(f.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(h.gh.pulls.get(3).merged, true);
  assert.equal(h.gh.branches.get(BASE), f.candidateSha, "landed through the normal merge-ff path");
  assert.equal(state.paused, null, "the pause lifted");
  const resumed = state.history.filter((e) => e.type === "resumed");
  assert.deepEqual(
    resumed.map((e) => [e.sha, e.detail]),
    [[f.candidateSha, "base repaired by #3"]]
  );
  assert.ok(types(state).indexOf("landed") < types(state).indexOf("resumed"));
  // the same tick goes on with the queue on the repaired tip, as an ordinary batch
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.equal(state.inFlight.baseSha, f.candidateSha);
  assert.equal("lane" in state.inFlight, false);
  assert.equal(state.batchWindow, undefined, "the lane batch did not move the window");
});

test("shadow: a repair candidate's would-land keeps the base-red pause", async () => {
  const h = createHarness({ mode: "shadow" });
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, h.config.lanes.baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.lane, "base-repair");
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.ok(types(state).includes("would-land"));
  assert.deepEqual(h.world.lands, []);
  assert.equal(state.paused.reason, "base-red", "nothing landed: the base is still red");
  assert.equal(state.history.filter((e) => e.type === "resumed").length, 0);
  assert.equal(state.shadow.processed[3], h.gh.pulls.get(3).headSha);
  const pushes = h.world.pushes.length;
  await h.tick();
  assert.equal(h.world.pushes.length, pushes, "the would-land head is not composed again");
  // the base-red rule of a moved tip still applies
  h.gh.branches.set(BASE, fakeSha("base-1"));
  await h.tick();
  state = await h.state();
  assert.equal(state.paused, null);
  assert.match(state.history.findLast((e) => e.type === "resumed").detail, /^base moved /);
});

test("a repair candidate failing like the base is not recomposed at the same head; one comment", async () => {
  for (const mode of ["live", "shadow"]) {
    const h = createHarness({ mode });
    const { baseRepairLabel } = h.config.lanes;
    await baseRedPause(h, [1, 2]);
    const head = h.addPr(3);
    h.addLane(3, baseRepairLabel); // not a repair: it fails like the base
    await h.tick();
    let state = await h.state();
    const f = state.inFlight;
    assert.deepEqual([f.lane, nums(f.prs)], ["base-repair", [3]], mode);
    h.runCi(f.candidateSha);
    await h.tick();
    state = await h.state();
    assert.deepEqual(state.repairTried, { 3: head }, mode);
    assert.equal(state.paused.reason, "base-red", mode);
    assert.equal(state.inFlight, null, mode);
    assert.equal(state.counters.culprits, 0, `${mode}: not blamed`);
    assert.ok(!types(state).includes("culprit-found"), mode);
    assert.deepEqual(h.gh.pulls.get(3).labels, ["omni-queue", baseRepairLabel], `${mode}: kept`);
    const key = `repair-not-fixing:${head12(head)}`;
    assert.equal(commentsWithKey(h, 3, key).length, mode === "live" ? 1 : 0, mode);
    const pushes = h.world.pushes.length;
    await h.tick();
    await h.tick();
    assert.equal(h.world.pushes.length, pushes, `${mode}: the same head is never recomposed`);
    assert.equal(commentsWithKey(h, 3, key).length, mode === "live" ? 1 : 0, `${mode}: once`);
    assert.deepEqual((await h.state()).repairTried, { 3: head }, mode);

    // a new head is a new attempt: the entry goes, the repair is composed again
    const next = fakeSha("head-3b");
    h.gh.pulls.get(3).headSha = next;
    await h.tick();
    state = await h.state();
    assert.equal("repairTried" in state, false, `${mode}: entry dropped when the head changed`);
    assert.deepEqual(
      state.inFlight.prs.map((p) => [p.n, p.head]),
      [[3, next]],
      mode
    );
    h.runCi(state.inFlight.candidateSha);
    await h.tick();
    assert.deepEqual((await h.state()).repairTried, { 3: next }, mode);
    // the queue label removed: no longer a candidate, the entry goes
    h.gh.pulls.get(3).labels = [baseRepairLabel];
    await h.tick();
    assert.equal("repairTried" in (await h.state()), false, `${mode}: label removed`);
  }
});

test("a repair candidate red on its own under a base-red pause is re-run once, then takes the culprit path; the pause and the window stay", async () => {
  const h = rerunHarness();
  const { baseRepairLabel } = h.config.lanes;
  const { paused } = pausedAs(h, "base-red");
  await seedState(h, {
    paused,
    batchWindow: 4,
    baseChecks: [
      {
        baseSha: BASE0,
        ref: baseCheckRef(BASE, BASE0),
        status: "red",
        startedAt: "2026-11-13T11:00:00.000Z",
        // the base fails elsewhere: the repair's own failure is not on the base
        signatures: [{ check: "Gate / Quality", key: "lint", infra: false }],
      },
    ],
  });
  const head = h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.culprits.add(3);
  await h.tick();
  let state = await h.state();
  const f = state.inFlight;
  assert.deepEqual([f.lane, nums(f.prs)], ["base-repair", [3]]);
  h.runCi(f.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(state.history.at(-1).type, "flaky-rerun", "re-run before anyone is blamed");
  assert.equal(state.inFlight.rerun.ref, f.candidateRef);
  assert.deepEqual(h.gh.pulls.get(3).labels, ["omni-queue", baseRepairLabel]);
  h.rerunCi(f.candidateSha, { pass: false });
  await h.tick();
  state = await h.state();
  assert.deepEqual(rerunCalls(h), [pushRunOf(h, f).id], "exactly one rerun call");
  assert.deepEqual(types(state), [
    "batch-started",
    "checks-red",
    "flaky-rerun",
    "checks-red",
    "culprit-found",
  ]);
  assert.deepEqual(state.history.at(-1).prs, [3]);
  assert.equal(state.counters.culprits, 1);
  assert.deepEqual(h.gh.pulls.get(3).labels, [baseRepairLabel], "the queue label removed");
  assert.equal(commentsWithKey(h, 3, `culprit:${head12(head)}`).length, 1);
  assert.deepEqual(state.paused, paused, "the base-red pause stays");
  assert.equal(state.batchWindow, 4, "the window stays");
  assert.equal("repairTried" in state, false, "not a repair that failed like the base");
  assert.equal(state.inFlight, null);
});

test("a repair taken on an unpaused broken base goes through a base check that carries the lane, then is recorded as not fixing: repairTried, one comment, base-red pause", async () => {
  const h = createHarness({ mode: "live" });
  const { baseRepairLabel } = h.config.lanes;
  h.world.brokenBases.add(BASE0);
  const head = h.addPr(3);
  h.addLane(3, baseRepairLabel); // not a repair: it fails like the base
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused, null);
  const f = state.inFlight;
  assert.deepEqual([f.kind, f.lane, nums(f.prs)], ["batch", "base-repair", [3]]);
  h.runCi(f.candidateSha);
  await h.tick(); // red on a base with no verdict → base check
  state = await h.state();
  const check = state.inFlight;
  assert.equal(check.kind, "base-check");
  assert.equal(check.lane, "base-repair", "the base check carries the lane");
  assert.equal(check.pendingRed.lane, "base-repair");
  assert.deepEqual(nums(check.pendingRed.prs), [3]);
  h.runCi(BASE0, { kind: "base-check" });
  await h.tick();
  state = await h.state();
  assert.deepEqual(state.repairTried, { 3: head });
  const comments = commentsWithKey(h, 3, `repair-not-fixing:${head12(head)}`);
  assert.equal(comments.length, 1);
  // both ways out of a tried repair
  assert.match(comments[0].body, /push a fix \(a new head is tried again\)/);
  assert.ok(
    comments[0].body.includes(
      `remove the \`${baseRepairLabel}\` label: the PR goes back to the ordinary queue.`
    ),
    comments[0].body
  );
  // whoever can label the PR can remove the label: no approver is needed for that
  assert.match(comments[0].body, /Anyone who can label this PR can remove it;/);
  assert.match(comments[0].body, /it counts again only when an approver\napplies it\./);
  assert.doesNotMatch(comments[0].body, /approver remove/);
  assert.ok(types(state).includes("base-red-paused"));
  assert.deepEqual([state.paused.reason, state.paused.baseSha], ["base-red", BASE0]);
  assert.ok(!types(state).includes("culprit-found"));
  assert.equal(state.counters.culprits, 0);
  assert.deepEqual(h.gh.pulls.get(3).labels, ["omni-queue", baseRepairLabel], "labels kept");
  assert.equal(state.inFlight, null, "the tried head is not composed again");
});

test("a repair whose head moved after its candidate was composed is not told about the old head", async () => {
  const h = createHarness({ mode: "live" });
  const { baseRepairLabel } = h.config.lanes;
  await baseRedPause(h, [1, 2]);
  const head = h.addPr(3);
  h.addLane(3, baseRepairLabel); // not a repair: it fails like the base
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual([f.lane, nums(f.prs)], ["base-repair", [3]]);
  const next = fakeSha("head-3b");
  h.gh.pulls.get(3).headSha = next; // pushed while the candidate of `head` runs
  h.runCi(f.candidateSha);
  const result = await h.tick();
  let state = await h.state();
  assert.equal(commentsWithKey(h, 3, `repair-not-fixing:${head12(head)}`).length, 0);
  assert.ok(
    result.decisions.includes(
      `${f.batchId}: base repair #3 failed like the base; that head is not composed again`
    ),
    "the old head was recorded"
  );
  assert.ok(
    result.decisions.includes(
      `base repair #3 (${head12(head)}): head moved to ${head12(next)}, no comment`
    )
  );
  assert.equal(state.paused.reason, "base-red");
  assert.ok(!types(state).includes("culprit-found"));
  assert.deepEqual(h.gh.pulls.get(3).labels, ["omni-queue", baseRepairLabel], "labels kept");
  // the prune of the same tick drops the old head: the new head is a new attempt
  assert.deepEqual(
    state.inFlight.prs.map((p) => [p.n, p.head]),
    [[3, next]]
  );
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.deepEqual(state.repairTried, { 3: next });
  assert.equal(commentsWithKey(h, 3, `repair-not-fixing:${head12(next)}`).length, 1);
  assert.equal(commentsWithKey(h, 3, `repair-not-fixing:${head12(head)}`).length, 0);
});

test("manual, error and infra pauses: lanes do nothing", async () => {
  for (const reason of ["manual", "error", "infra", "tree-divergence"]) {
    const h = createHarness({ mode: "live" });
    const { hotfixLabel, baseRepairLabel } = h.config.lanes;
    h.addPr(1);
    h.addLane(1, baseRepairLabel);
    await h.tick(); // not paused: a base-repair PR goes before the FIFO
    const f = (await h.state()).inFlight;
    assert.equal(f.lane, "base-repair", reason);
    h.runCi(f.candidateSha); // green: it would land if processed
    await seedState(h, pausedAs(h, reason));
    h.addPr(2);
    h.addLane(2, hotfixLabel);
    h.addPr(3);
    h.addLane(3, baseRepairLabel);
    const result = await h.tick();
    const state = await h.state();
    assert.equal(state.paused.reason, reason);
    assert.deepEqual(h.world.lands, [], `${reason}: the lane batch in flight is not processed`);
    assert.deepEqual(state.inFlight, f, reason);
    assert.equal(h.world.pushes.length, 1, `${reason}: no lane batch starts`);
    assert.ok(result.decisions.includes(`paused: in-flight ${f.batchId} left as is`), reason);
    assert.ok(result.decisions.includes(`paused (${reason}): nothing composed`), reason);
    assert.equal(state.history.filter((e) => e.type === "resumed").length, 0, reason);
  }

  // Under a base-red pause only the base-repair lane runs: a hotfix in flight waits.
  const h = createHarness({ mode: "live" });
  h.addPr(1);
  h.addLane(1, h.config.lanes.hotfixLabel);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.equal(f.lane, "hotfix");
  h.runCi(f.candidateSha);
  await seedState(h, pausedAs(h, "base-red"));
  h.addPr(2);
  h.addLane(2, h.config.lanes.baseRepairLabel);
  const result = await h.tick();
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual((await h.state()).inFlight, f, "nothing replaces what is in flight");
  assert.ok(result.decisions.includes(`paused: in-flight ${f.batchId} left as is`));
});

test("a hotfix jumps the FIFO but never replaces an in-flight batch", async () => {
  const h = createHarness({ mode: "live" });
  const { hotfixLabel } = h.config.lanes;
  const f = await startBatch(h, [1, 2]);
  h.addPr(4); // approved before the hotfix
  h.addPr(5);
  h.addLane(5, hotfixLabel);
  h.world.prGates.set(5, "failure"); // a hotfix needs green PR gates
  h.addPr(3, { minute: 10 });
  h.addLane(3, hotfixLabel, { minute: 11 });
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.batchId, f.batchId, "the batch in flight stays");
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  h.runCi(f.candidateSha);
  await h.tick(); // lands b1, then the next batch start takes the hotfix first
  state = await h.state();
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 2]]
  );
  assert.deepEqual(nums(state.inFlight.prs), [3], "alone, ahead of #4");
  assert.equal(state.inFlight.lane, "hotfix");
  assert.match(batchStarts(state).at(-1).detail, /; lane hotfix$/);
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(h.gh.pulls.get(3).merged, true);
  assert.deepEqual(nums(state.inFlight.prs), [4], "then the FIFO; #5 waits for its gates");
  assert.equal("lane" in state.inFlight, false);
});

test("a release-freeze holds both lanes", async () => {
  const h = createHarness({ mode: "live" });
  const { hotfixLabel, baseRepairLabel } = h.config.lanes;
  h.addPr(1);
  h.addLane(1, hotfixLabel);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.equal(f.lane, "hotfix");
  h.gh.issues.push(freezeIssue());
  h.runCi(f.candidateSha);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(h.world.lands, [], "a green lane batch is held like any batch");
  assert.equal(state.inFlight.candidateSha, f.candidateSha);
  assert.ok(
    state.history.some((e) => e.type === "land-rejected" && e.detail.startsWith("base-frozen"))
  );

  // Nothing new starts on a frozen base, in either lane, paused base-red or not.
  const g = createHarness({ mode: "live" });
  g.gh.issues.push(freezeIssue());
  g.addPr(1);
  g.addLane(1, hotfixLabel);
  g.addPr(2);
  g.addLane(2, baseRepairLabel);
  await g.tick();
  assert.equal(g.world.pushes.length, 0);
  await seedState(g, pausedAs(g, "base-red"));
  await g.tick();
  state = await g.state();
  assert.equal(g.world.pushes.length, 0);
  assert.equal(state.paused.reason, "base-red");
});

test("a lane batch never moves the adaptive window", async () => {
  // Growth: a plain batch of one that fills a window of 1 grows it; a lane batch does not.
  const h = createHarness({ mode: "live" });
  await seedState(h, { batchWindow: 1 });
  h.addPr(1);
  h.addLane(1, h.config.lanes.hotfixLabel);
  let state = await h.drain();
  assert.equal(h.gh.pulls.get(1).merged, true);
  assert.equal(state.batchWindow, 1, "a lane batch that lands leaves the window");
  h.addPr(2);
  state = await h.drain();
  assert.equal(state.batchWindow, 2, "an ordinary full batch grows it");
  // Halving: a lane batch red on its own PR does not shrink it.
  const r = createHarness({ mode: "live" });
  await greenBase(r);
  await seedState(r, { batchWindow: 4 });
  r.world.culprits.add(1);
  r.addPr(1);
  r.addLane(1, r.config.lanes.hotfixLabel);
  await r.tick();
  const f = (await r.state()).inFlight;
  r.runCi(f.candidateSha);
  await r.tick();
  state = await r.state();
  assert.ok(types(state).includes("culprit-found"), "the normal culprit path");
  assert.equal(state.batchWindow, 4, "a red lane batch leaves the window");
});

test("without a lanes section the queue behaves exactly as before", async () => {
  // Outside a pause: lane labels mean nothing, the FIFO takes every eligible PR and the PR gates
  // apply to every one of them.
  const h = createHarness({ mode: "live" });
  h.config.lanes = null;
  h.addPr(1);
  h.addPr(2);
  h.addPr(3);
  h.addLane(3, "omni-queue-hotfix");
  h.addPr(4);
  h.addLane(4, "omni-queue-base-repair");
  h.world.prGates.set(4, "failure");
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3]);
  assert.equal("lane" in state.inFlight, false);
  assert.match(batchStarts(state).at(-1).detail, /; window 6$/);
  // Under a base-red pause nothing is composed, as before.
  const p = createHarness({ mode: "live" });
  p.config.lanes = null;
  await baseRedPause(p, [1, 2]);
  p.addPr(3);
  p.addLane(3, "omni-queue-base-repair");
  p.world.repairs.add(3);
  const pushes = p.world.pushes.length;
  const result = await p.tick();
  state = await p.state();
  assert.equal(p.world.pushes.length, pushes);
  assert.equal(state.paused.reason, "base-red");
  assert.ok(result.decisions.includes("paused (base-red): nothing composed"));
  assert.equal("repairTried" in state, false);
});

test("a state without repairTried loads", async () => {
  const h = createHarness({ mode: "live" });
  const state = await baseRedPause(h, [1, 2]);
  assert.equal("repairTried" in state, false, "written only when a repair was tried");
  assert.deepEqual(validateState(state), []);
  const head = "a".repeat(40);
  assert.deepEqual(validateState({ ...state, repairTried: { 3: head, 12: head } }), []);
  for (const bad of [null, [], "x", { 3: "abc" }, { 0: head }, { x: head }, { 3: 7 }]) {
    assert.ok(
      validateState({ ...state, repairTried: bad }).includes("repairTried"),
      JSON.stringify(bad)
    );
  }
  // inFlight.lane: absent (older documents) or one of the two lanes
  h.addPr(3);
  h.addLane(3, h.config.lanes.baseRepairLabel);
  await h.tick();
  const withLane = await h.state();
  assert.equal(withLane.inFlight.lane, "base-repair");
  assert.deepEqual(validateState(withLane), []);
  const older = structuredClone(withLane);
  delete older.inFlight.lane;
  assert.deepEqual(validateState(older), []);
  for (const lane of ["", "normal", null, 1]) {
    const errors = validateState({ ...withLane, inFlight: { ...withLane.inFlight, lane } });
    assert.ok(errors.includes("inFlight.lane"), JSON.stringify(lane));
  }
});

// ─────────────────────────── queue health: the stalled-queue alert ───────────────────────────

/** Invented approver logins: a stalled comment mentions them (a real login would be notified). */
const TEST_APPROVERS = ["octo-approver", "second-approver"];
/** The fake dashboard module's upsertDashboard answers issue #1. */
const DASHBOARD_ISSUE = 1;
const stalledEvents = (state) => state.history.filter((e) => e.type === "queue-stalled");
const stalledComments = (h) =>
  (h.gh.comments.get(DASHBOARD_ISSUE) ?? []).filter((c) => String(c.key).startsWith("stalled:"));

for (const mode of ["live", "shadow"]) {
  test(`a pause older than 2 h: one queue-stalled event and one comment, not repeated (${mode})`, async () => {
    const h = createHarness({ mode });
    h.config.approvers = [...TEST_APPROVERS];
    await h.tick({ action: "pause", reason: "release cut" });
    const since = (await h.state()).paused.since;
    h.clock.advance(120);
    await h.tick();
    let state = await h.state();
    assert.deepEqual(stalledEvents(state), [], "120 minutes paused is not stalled");
    assert.equal("stalled" in state, false);
    assert.deepEqual(stalledComments(h), []);

    h.clock.advance(1);
    await h.tick();
    state = await h.state();
    const reasons = [
      "paused manually since 2026-11-13 12:00Z, for more than 120 min: a manual pause lasts " +
        "until someone resumes the queue",
    ];
    const openedAt = h.clock.now();
    // Delivered: the comment is posted, so the episode says so (no later tick tries again).
    // The episode also records the kind of each cause (final fix follow-up, H2).
    assert.deepEqual(state.stalled, {
      since,
      reasons,
      openedAt,
      notified: true,
      kinds: ["paused:manual"],
    });
    const [event] = stalledEvents(state);
    assert.equal(stalledEvents(state).length, 1);
    assert.equal(event.detail, reasons[0]);
    assert.equal(event.at, openedAt);
    const comments = stalledComments(h);
    assert.equal(comments.length, 1, "one comment on the dashboard issue, in shadow mode too");
    assert.equal(comments[0].key, `stalled:${since}`);
    assert.ok(comments[0].body.includes("@octo-approver @second-approver"), comments[0].body);
    assert.ok(comments[0].body.includes(`- ${reasons[0]}`));

    for (let i = 0; i < 4; i++) {
      h.clock.advance(15);
      await h.tick();
    }
    state = await h.state();
    assert.equal(stalledEvents(state).length, 1, "the same episode raises nothing more");
    // The episode also records the kind of each cause (final fix follow-up, H2).
    assert.deepEqual(state.stalled, {
      since,
      reasons,
      openedAt,
      notified: true,
      kinds: ["paused:manual"],
    });
    assert.equal(
      h.writesOf("commentOnce").filter((w) => w.args[0] === DASHBOARD_ISSUE).length,
      1,
      "not even a second attempt"
    );
  });
}

test("recovery clears state.stalled; a later stall is a new episode", async () => {
  const h = createHarness({ mode: "live" });
  h.config.approvers = [...TEST_APPROVERS];
  await h.tick({ action: "pause" });
  const first = (await h.state()).paused.since;
  h.clock.advance(121);
  await h.tick();
  assert.equal((await h.state()).stalled.since, first);

  h.clock.advance(5);
  await h.tick({ action: "resume" });
  let state = await h.state();
  assert.equal("stalled" in state, false, "cleared by the tick that is no longer stalled");
  assert.equal(stalledEvents(state).length, 1, "a recovery is a note, not an event");
  assert.deepEqual(validateState(state), []);

  h.clock.advance(5);
  await h.tick({ action: "pause" });
  const second = (await h.state()).paused.since;
  h.clock.advance(121);
  await h.tick();
  state = await h.state();
  assert.equal(state.stalled.since, second);
  assert.equal(stalledEvents(state).length, 2);
  assert.deepEqual(
    stalledComments(h).map((c) => c.key),
    [`stalled:${first}`, `stalled:${second}`]
  );
});

test("a state without stalled loads", async () => {
  const h = createHarness({ mode: "live" });
  const older = initialState(BASE, h.clock.now());
  assert.equal("stalled" in older, false);
  assert.equal((await h.store.save(BASE, older, null, "written by older code")).ok, true);
  await h.tick();
  const state = await h.state();
  assert.equal("stalled" in state, false, "written only while the queue is stalled");
  assert.deepEqual(validateState(state), []);
  const since = "2026-11-13T09:00:00.000Z";
  assert.deepEqual(validateState({ ...state, stalled: { since, reasons: ["paused"] } }), []);
  assert.deepEqual(validateState({ ...state, stalled: { since, reasons: [] } }), []);
  for (const bad of [null, [], "x", { since: "never", reasons: [] }, { since, reasons: [1] }]) {
    assert.ok(validateState({ ...state, stalled: bad }).includes("stalled"), JSON.stringify(bad));
  }
  assert.ok(validateState({ ...state, stalled: { since } }).includes("stalled"));
  // openedAt (when the episode was recorded) and notified (its comment was posted) are optional.
  const full = { since, reasons: ["paused"], openedAt: since, notified: true };
  assert.deepEqual(validateState({ ...state, stalled: full }), []);
  for (const bad of [
    { ...full, openedAt: "never" },
    { ...full, openedAt: 5 },
    { ...full, notified: "yes" },
    { ...full, notified: false },
  ]) {
    assert.ok(validateState({ ...state, stalled: bad }).includes("stalled"), JSON.stringify(bad));
  }
});

test("a stalled alert that cannot be posted is retried by every completed tick until it is, then never again", async () => {
  const h = createHarness({ mode: "shadow" });
  h.config.approvers = [...TEST_APPROVERS];
  await h.tick({ action: "pause" });
  const since = (await h.state()).paused.since;
  const realCommentOnce = h.gh.commentOnce;
  let attempts = 0;
  h.gh.commentOnce = async (...args) => {
    attempts += 1;
    if (attempts <= 3) throw new Error("GitHub answered 502");
    return realCommentOnce(...args);
  };
  h.clock.advance(121);
  for (let tick = 1; tick <= 3; tick++) {
    const result = await h.tick();
    assert.equal(attempts, tick, `tick ${tick} tries to post the alert`);
    assert.ok(
      result.decisions.some((d) => /stalled alert .* not posted: GitHub answered 502/.test(d)),
      result.decisions
    );
    const state = await h.state();
    assert.equal(state.stalled.since, since);
    assert.equal("notified" in state.stalled, false, "not delivered yet");
    assert.deepEqual(stalledComments(h), []);
    h.clock.advance(15);
  }
  await h.tick();
  assert.equal(attempts, 4);
  let state = await h.state();
  assert.equal(state.stalled.notified, true, "delivered on the fourth tick");
  assert.equal(stalledComments(h).length, 1);
  assert.equal(stalledComments(h)[0].key, `stalled:${since}`);
  assert.equal(stalledEvents(state).length, 1, "one episode, one event");

  h.clock.advance(15);
  await h.tick();
  assert.equal(attempts, 4, "a delivered alert is never attempted again");
  state = await h.state();
  assert.equal(state.stalled.notified, true);
  assert.equal(stalledComments(h).length, 1);
});

test("a dry-run of a stalled queue writes nothing", async () => {
  const h = createHarness({ mode: "live" });
  await h.tick({ action: "pause" });
  h.clock.advance(121);
  const writes = h.gh.writes.length;
  const result = await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, writes, "no comment, no state save");
  assert.equal("stalled" in (await h.state()), false);
  assert.ok(
    result.decisions.some((d) => /would post the stalled alert/.test(d)),
    result.decisions
  );
});

/**
 * main() against the fake GitHub API, as the workflow runs it (--base), with a config whose
 * approvers are invented logins. `fake.inject` makes the PR listing of the snapshot fail, so the
 * tick throws after loading the state and before the end of run(). `dashboard: false` starts
 * with no dashboard issue (no tick of the base has completed yet). `mode` is pinned to `shadow`,
 * the mode these scenarios were written against, whatever the committed config ships.
 */
async function mainAgainstFake(t, { dashboard = true, mode = "shadow" } = {}) {
  const token = "ghs_tick_stalled";
  const fake = await startFakeGitHub({ token, actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  const runnerTemp = mkdtempSync(join(tmpdir(), "omni-queue-tick-stalled-"));
  t.after(() => rmSync(runnerTemp, { recursive: true, force: true }));
  const errors = [];
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "error", (line) => errors.push(String(line)));
  const configPath = join(runnerTemp, "omni-queue.config.json");
  writeFileSync(configPath, JSON.stringify({ ...loadConfig(), mode, approvers: TEST_APPROVERS }));
  const base = "release/v3.8.54";
  if (dashboard) {
    fake.addIssue({ number: 40, title: dashboardTitle(base), labels: [DASHBOARD_LABEL] });
  }
  const env = {
    OMNI_QUEUE_TOKEN: token,
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_API_URL: fake.url,
    RUNNER_TEMP: runnerTemp,
    OMNI_QUEUE_CONFIG: configPath,
  };
  const failNextSnapshot = () =>
    fake.inject({ method: "GET", path: "/pulls", status: 422, body: { message: "listing broke" } });
  const tick = () => main(["--base", base], env);
  const state = () => JSON.parse(fake.readFile(STATE_BRANCH, stateFilePath(base)));
  const dashboardComments = () => fake.comments.get(40) ?? [];
  return { fake, base, env, errors, failNextSnapshot, tick, state, dashboardComments };
}

test("three ticks that throw before the end of run(): one queue-stalled event and one comment", async (t) => {
  const q = await mainAgainstFake(t);
  for (let i = 1; i <= 2; i++) {
    q.failNextSnapshot();
    assert.equal(await q.tick(), 1, `tick ${i} failed`);
    assert.equal(stalledEvents(q.state()).length, 0, `${i} error(s): not stalled yet`);
  }
  assert.deepEqual(q.dashboardComments(), []);

  q.failNextSnapshot();
  assert.equal(await q.tick(), 1, "the alert never turns a failed tick into a successful one");
  let state = q.state();
  assert.deepEqual(
    types(state),
    ["error", "error", "error", "queue-stalled"],
    "the error of the failed tick is recorded first"
  );
  assert.match(state.history[2].detail, /listing broke/);
  const since = state.history[0].at;
  assert.deepEqual(state.stalled, {
    since,
    kinds: ["failed-ticks"], // the kind of each cause (final fix follow-up, H2)
    reasons: [
      `3 ticks in a row failed, the first at ${since.slice(0, 16).replace("T", " ")}Z: ` +
        "ticks are failing",
    ],
    openedAt: state.history[3].at,
    notified: true,
  });
  let comments = q.dashboardComments();
  assert.equal(comments.length, 1);
  assert.ok(comments[0].body.includes(commentMarker(`stalled:${since}`)));
  assert.ok(comments[0].body.includes("@octo-approver @second-approver"));
  assert.ok(!comments[0].body.includes("diegosouzapw"));

  assert.equal(state.failedTicks, 3);
  assert.equal(state.failedSince, since);
  q.failNextSnapshot();
  assert.equal(await q.tick(), 1);
  state = q.state();
  assert.deepEqual(types(state), ["error", "error", "error", "queue-stalled", "error"]);
  assert.equal(state.failedTicks, 4);
  assert.equal(stalledEvents(state).length, 1, "a fourth failing tick adds no alert");
  assert.equal(q.dashboardComments().length, 1);

  assert.equal(await q.tick(), 0, "a tick that completes");
  state = q.state();
  // An episode opened by failed ticks stays open for one more completed tick (final fix wave, M1).
  assert.equal(state.stalled.quietTicks, 1, "held: one completed tick so far");
  assert.equal("failedTicks" in state, false, "the count of failed ticks is cleared");
  assert.equal("failedSince" in state, false);
  assert.equal(await q.tick(), 0, "a second tick that completes");
  state = q.state();
  assert.equal("stalled" in state, false, "clears state.stalled");
  assert.equal(stalledEvents(state).length, 1);
  comments = q.dashboardComments();
  assert.equal(comments.length, 1);
  assert.ok(
    q.fake.issues.get(40).body.includes("Heartbeat: ticks completing as of "),
    "and refreshes the dashboard"
  );
});

test("a stalled alert that cannot be posted is logged; the tick still fails with its own error", async (t) => {
  const q = await mainAgainstFake(t);
  for (let i = 1; i <= 2; i++) {
    q.failNextSnapshot();
    assert.equal(await q.tick(), 1);
  }
  q.failNextSnapshot();
  q.fake.inject({ method: "POST", path: "/issues/40/comments", status: 422, body: {} });
  assert.equal(await q.tick(), 1);
  const state = q.state();
  assert.deepEqual(types(state), ["error", "error", "error", "queue-stalled"]);
  assert.match(state.history[2].detail, /listing broke/, "the tick's own error, not the alert's");
  assert.equal("notified" in state.stalled, false, "not delivered: the next tick tries again");
  assert.deepEqual(q.dashboardComments(), []);
  assert.ok(
    q.errors.some((line) => /stalled alert .* not posted/.test(line)),
    q.errors.join("\n")
  );
  assert.ok(!q.errors.some((line) => /could not record the error/.test(line)));
});

test("a dead queue is never silent: six throwing ticks and no dashboard issue yet", async (t) => {
  // The review's probe: one labeled PR, no dashboard issue (no tick of the base has ever
  // completed), every tick throws. The failure path creates the dashboard so the alert has
  // somewhere to go, and posts it once.
  const q = await mainAgainstFake(t, { dashboard: false });
  q.fake.addPull({ number: 7, labels: ["omni-queue"], base: { ref: q.base } });
  for (let i = 1; i <= 6; i++) {
    q.failNextSnapshot();
    assert.equal(await q.tick(), 1, `tick ${i} fails with its own error`);
  }
  const state = q.state();
  assert.equal(stalledEvents(state).length, 1);
  assert.equal(state.stalled.notified, true, "the alert was delivered");
  const dashboards = [...q.fake.issues.values()].filter(
    (i) => i.title === dashboardTitle(q.base) && i.labels.some((l) => l.name === DASHBOARD_LABEL)
  );
  assert.equal(dashboards.length, 1, "the failure path created the dashboard issue");
  const [dashboard] = dashboards;
  assert.match(dashboard.body, /Status: \*\*stalled\*\*/, "it shows the stall it reports");
  assert.match(dashboard.body, /not read/, "it does not claim an empty queue it could not read");
  assert.ok(dashboard.body.includes(NO_HEARTBEAT_LINE), "nor a heartbeat no tick gave");
  const comments = (q.fake.comments.get(dashboard.number) ?? []).filter((c) =>
    c.body.includes(commentMarker(`stalled:${state.stalled.since}`))
  );
  assert.equal(comments.length, 1, "exactly one stalled comment");
  assert.ok(comments[0].body.includes("@octo-approver @second-approver"));
  assert.equal(q.fake.comments.get(dashboard.number).length, 1, "and nothing else");
  assert.ok(!q.errors.some((line) => /could not record the error/.test(line)), q.errors.join("\n"));
});

test("a stalled alert whose comment fails three times is delivered on the fourth tick, once", async (t) => {
  const q = await mainAgainstFake(t);
  const posts = () =>
    q.fake.requests.filter((r) => r.method === "POST" && r.path === "/issues/40/comments").length;
  q.fake.inject({ method: "POST", path: "/issues/40/comments", status: 422, body: {}, times: 3 });
  // Ticks 1-2: errors. Tick 3 opens the episode; its comment and the next two fail.
  for (let i = 1; i <= 5; i++) {
    q.failNextSnapshot();
    assert.equal(await q.tick(), 1);
  }
  let state = q.state();
  assert.equal(stalledEvents(state).length, 1);
  assert.equal("notified" in state.stalled, false, "three attempts, none delivered");
  assert.equal(posts(), 3);
  assert.deepEqual(q.dashboardComments(), []);
  assert.equal(q.errors.filter((line) => /stalled alert .* not posted/.test(line)).length, 3);

  q.failNextSnapshot();
  assert.equal(await q.tick(), 1, "delivering the alert never turns the failed tick green");
  state = q.state();
  assert.equal(state.stalled.notified, true, "delivered on the fourth tick of the episode");
  assert.equal(posts(), 4);
  assert.equal(q.dashboardComments().length, 1);
  assert.match(state.history.at(-1).detail, /listing broke/, "the tick's own error is recorded");

  q.failNextSnapshot();
  assert.equal(await q.tick(), 1);
  assert.equal(posts(), 4, "a delivered alert is never posted again");
  assert.equal(q.dashboardComments().length, 1);
});

// ───────────── queue health: failed ticks in a row, and a batch held by a release freeze ─────────────

/** main()'s failure record of one tick that threw, on the harness's state and fakes. */
const failTick = (h, detail = "the tick threw") => recordTickFailure(h.deps, BASE, detail);

test("fail, complete, fail, fail: no alert; three failed ticks in a row: the alert", async () => {
  const h = createHarness({ mode: "live" });
  h.config.approvers = [...TEST_APPROVERS];
  await h.tick();
  await failTick(h);
  assert.equal((await h.state()).failedTicks, 1);
  h.clock.advance(5);
  await h.tick();
  let state = await h.state();
  assert.equal("failedTicks" in state, false, "a tick that completes clears the counter");
  assert.equal("failedSince" in state, false);
  h.clock.advance(5);
  await failTick(h);
  const firstOfRun = h.clock.now();
  h.clock.advance(5);
  await failTick(h);
  state = await h.state();
  assert.equal(state.failedTicks, 2);
  assert.equal(state.failedSince, firstOfRun);
  assert.equal("stalled" in state, false, "three failures, but not three in a row");
  assert.deepEqual(stalledEvents(state), []);

  h.clock.advance(5);
  await failTick(h);
  state = await h.state();
  assert.equal(state.failedTicks, 3);
  assert.equal(state.stalled.since, firstOfRun, "since = the first failed tick of the run");
  assert.deepEqual(state.stalled.reasons, [
    "3 ticks in a row failed, the first at 2026-11-13 12:10Z: ticks are failing",
  ]);
  assert.equal(stalledEvents(state).length, 1);
  // The harness's dashboard module creates no issue, so the failure path created the one the
  // alert is posted on.
  assert.equal(h.writesOf("createIssue").length, 1, "the failure path created the dashboard");
  assert.equal(state.stalled.notified, true, "the alert was posted on it");

  // A tick that completes clears the counter in its one save; the episode, opened by failed ticks,
  // is held for one more completed tick (final fix wave, M1), then cleared.
  h.clock.advance(5);
  await h.tick();
  state = await h.state();
  assert.equal("failedTicks" in state, false);
  assert.equal("failedSince" in state, false);
  assert.equal(state.stalled.quietTicks, 1);
  assert.deepEqual(validateState(state), []);
  h.clock.advance(5);
  await h.tick();
  state = await h.state();
  assert.equal("stalled" in state, false);
  assert.deepEqual(validateState(state), []);
});

test("an error event appended by a tick that completed (a landing pause) is not a failed tick", async () => {
  // Owner landing without its token: the tick completes, pauses with reason `error` and appends
  // an `error` event. Two failed ticks after it are two, not three.
  const h = createHarness({ mode: "live", actor: "owner", landToken: false });
  const f = await startBatch(h, [1]);
  h.runCi(f.candidateSha);
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused?.reason, "error");
  assert.equal(lastBeforeStall(state).type, "error", "the completed tick appended an error event");
  await failTick(h);
  await failTick(h);
  state = await h.state();
  assert.deepEqual(types(state).slice(-4), ["error", "queue-stalled", "error", "error"]);
  assert.equal(state.failedTicks, 2);
  // The episode is the error pause's, open since the pause (a stall at once, M4), not a streak of
  // three failed ticks.
  assert.deepEqual(state.stalled.reasons, [
    `paused (reason \`error\`) since ${formatTime(state.paused.since)}: waiting for the \`land-token-present\` probe`,
  ]);
});

test("a state without failedTicks loads; the field is validated when present", async () => {
  const h = createHarness({ mode: "live" });
  const older = initialState(BASE, h.clock.now());
  assert.equal((await h.store.save(BASE, older, null, "written by older code")).ok, true);
  await failTick(h);
  const state = await h.state();
  assert.equal(state.failedTicks, 1);
  assert.equal(state.failedSince, h.clock.now());
  assert.deepEqual(validateState(state), []);
  for (const bad of [0, -1, 1.5, "2", null]) {
    assert.ok(
      validateState({ ...state, failedTicks: bad }).includes("failedTicks"),
      JSON.stringify(bad)
    );
  }
  for (const bad of ["never", 5, null]) {
    assert.ok(
      validateState({ ...state, failedSince: bad }).includes("failedSince"),
      JSON.stringify(bad)
    );
  }
});

for (const mode of ["live", "shadow"]) {
  test(`a batch held by a release freeze for ten hours is waiting, with no queue-stalled (${mode})`, async () => {
    const h = createHarness({ mode });
    h.config.approvers = [...TEST_APPROVERS];
    const f = await startBatch(h, [1, 2]);
    h.runCi(f.candidateSha);
    const freeze = freezeIssue();
    h.gh.issues.push(freeze);
    await h.tick();
    const heldSince = h.clock.now();
    let state = await h.state();
    assert.deepEqual(state.inFlight.freezeHold, { since: heldSince });
    for (let hour = 1; hour <= 10; hour++) {
      h.clock.advance(60);
      await h.tick();
    }
    state = await h.state();
    assert.equal(state.inFlight.batchId, f.batchId, "still the same batch, held");
    assert.deepEqual(state.inFlight.freezeHold, { since: heldSince }, "one hold, its first tick");
    assert.deepEqual(stalledEvents(state), [], "no queue-stalled at a release freeze");
    assert.equal("stalled" in state, false);
    assert.deepEqual(stalledComments(h), [], "and no comment mentioning the approvers");
    const verdict = assessHealth({ state, queue: [], config: h.config, now: h.clock.now() });
    assert.equal(verdict.status, "waiting");
    assert.match(verdict.reasons[0], /held by a release freeze since/);
    assert.deepEqual(validateState(state), []);
  });
}

test("the freeze lifts and the batch then sits: the in-flight rule counts from the end of the hold", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const freeze = freezeIssue();
  h.gh.issues.push(freeze);
  await h.tick();
  const heldSince = h.clock.now();
  h.clock.advance(600);
  await h.tick();
  // The freeze lifts; the landing then fails after the landing stage was saved (the tick dies).
  freeze.state = "closed";
  h.clock.advance(5);
  const liftedAt = h.clock.now();
  h.world.landError = new Error("landing push refused");
  await assert.rejects(h.tick(), /landing push refused/);
  let state = await h.state();
  assert.equal(state.inFlight.stage, "landing");
  assert.deepEqual(
    state.inFlight.freezeHold,
    { since: heldSince, endedAt: liftedAt },
    "the landing stage closes the hold"
  );
  const limit = h.config.checksTimeoutMinutes + 60;
  const at = (minutes) => new Date(Date.parse(liftedAt) + minutes * 60_000).toISOString();
  const verdict = (minutes) =>
    assessHealth({ state, queue: [], config: h.config, now: at(minutes) });
  assert.equal(verdict(1).status, "ok", "not from the batch's start, ten hours ago");
  assert.equal(verdict(limit).status, "ok");
  assert.equal(verdict(limit + 1).status, "stalled");
  assert.equal(verdict(limit + 1).since, liftedAt);

  // The landing works again: the next tick lands the batch, and the closed hold goes with it.
  h.world.landError = null;
  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight, null, "it lands");
  assert.ok(types(state).includes("landed"));
});

test("a hold ends at the first tick that processes the batch without holding it", async () => {
  const h = createHarness({ mode: "live" });
  const f = await startBatch(h, [1, 2]);
  h.runCi(f.candidateSha);
  const freeze = freezeIssue();
  h.gh.issues.push(freeze);
  await h.tick();
  const heldSince = h.clock.now();
  // A manual pause: the tick leaves the batch as is; it is the pause, not the freeze, holding it.
  h.clock.advance(30);
  await h.tick({ action: "pause" });
  const pausedAt = h.clock.now();
  let state = await h.state();
  assert.deepEqual(state.inFlight.freezeHold, { since: heldSince, endedAt: pausedAt });
  // Resumed while the freeze is still open: a new hold starts.
  h.clock.advance(30);
  await h.tick({ action: "resume" });
  state = await h.state();
  assert.deepEqual(state.inFlight.freezeHold, { since: h.clock.now() });
});

// ───────────── queue health: an orphan episode, a stale run of failures, an unmanaged base ─────────────

test("an episode on a base that lost its work ends: visited twice, cleared, then dropped", async (t) => {
  // The re-review's probe 3: three failed ticks, then the label goes away. Before, no tick
  // visited the base again, and `stalled` and `failedTicks` stayed for ever.
  const q = await mainAgainstFake(t, { dashboard: false });
  q.fake.addPull({ number: 7, labels: ["omni-queue"], base: { ref: q.base } });
  for (let i = 1; i <= 3; i++) {
    q.failNextSnapshot();
    assert.equal(await q.tick(), 1);
  }
  let state = q.state();
  assert.equal(state.failedTicks, 3);
  assert.ok(state.stalled);
  q.fake.pulls.get(7).labels = [];
  const deps = createTickDeps(q.env, { log: () => {} });
  assert.deepEqual(await discoverBases(deps), [q.base], "still visited: its state says stalled");
  const stateWrites = () =>
    q.fake.requests.filter((r) => r.method === "PUT" && r.path.includes("/contents/")).length;
  let before = stateWrites();
  assert.equal(await main([], q.env), 0, "a scheduled tick completes on it");
  assert.equal(stateWrites() - before, 1, "and saves once");
  state = q.state();
  assert.equal("failedTicks" in state, false);
  assert.equal("failedSince" in state, false);
  // The episode, opened by failed ticks, is held for one more completed tick (M1): still visited.
  assert.equal(state.stalled.quietTicks, 1);
  assert.deepEqual(await discoverBases(deps), [q.base], "visited once more");
  before = stateWrites();
  assert.equal(await main([], q.env), 0, "a second scheduled tick completes on it");
  assert.equal(stateWrites() - before, 1, "and saves once");
  state = q.state();
  assert.equal("stalled" in state, false);
  assert.deepEqual(await discoverBases(deps), [], "then the base drops out");
  before = stateWrites();
  const posts = () => q.fake.requests.filter((r) => r.method === "POST").length;
  const postsBefore = posts();
  assert.equal(await q.tick(), 0, "a visit by --base");
  assert.equal(stateWrites() - before, 0, "writes no state");
  assert.equal(posts() - postsBefore, 0, "no issue, no comment");
});

for (const [gap, restarts] of [
  [WATCHDOG_LIMIT_MINUTES + 1, true],
  [WATCHDOG_LIMIT_MINUTES - 1, false],
]) {
  test(`two failed ticks, ${gap} minutes without a save, one more: ${restarts ? "a new run of 1, no alert" : "3 in a row, the alert"}`, async () => {
    assert.equal(WATCHDOG_LIMIT_MINUTES, 90);
    const h = createHarness({ mode: "live" });
    h.config.approvers = [...TEST_APPROVERS];
    await h.tick();
    await failTick(h);
    const first = h.clock.now();
    h.clock.advance(5);
    await failTick(h);
    h.clock.advance(gap);
    await failTick(h);
    const state = await h.state();
    if (restarts) {
      assert.equal(state.failedTicks, 1, "an old run of failures does not count");
      assert.equal(state.failedSince, h.clock.now());
      assert.equal("stalled" in state, false);
      assert.deepEqual(stalledEvents(state), []);
    } else {
      assert.equal(state.failedTicks, 3);
      assert.equal(state.failedSince, first);
      assert.equal(state.stalled.since, first);
      assert.equal(stalledEvents(state).length, 1);
    }
  });
}

test("a base the queue does not manage is refused before anything is loaded or written", async (t) => {
  // The re-review's probe 5: raw dispatches with --base main created a dashboard for `main`
  // and mentioned the approvers.
  const q = await mainAgainstFake(t);
  for (let i = 0; i < 3; i++) {
    assert.equal(await main(["--base", "main", "--action", "pause"], q.env), 1);
  }
  assert.equal(await main(["--base", "release/v3.8.54/../x"], q.env), 1);
  assert.deepEqual(
    q.fake.requests.map((r) => `${r.method} ${r.path}`),
    [],
    "no request at all: nothing loaded, nothing written"
  );
  assert.equal(q.fake.readFile(STATE_BRANCH, stateFilePath("main")), null);
  assert.equal(
    [...q.fake.issues.values()].filter((i) => i.title === dashboardTitle("main")).length,
    0
  );
  assert.equal(q.fake.comments.size, 0);
  const refusals = q.errors.filter((line) => /is not a base the queue manages/.test(line));
  assert.equal(refusals.length, 4, q.errors.join("\n"));
  assert.ok(refusals[0].includes('"main"'), refusals[0]);
  assert.ok(refusals[0].includes(loadConfig().bases), "names the managed pattern");
  assert.ok(!q.errors.some((line) => /could not record the error/.test(line)));
  // A managed base passed by --base still ticks.
  assert.equal(await main(["--base", q.base], q.env), 0);
  assert.ok(q.fake.readFile(STATE_BRANCH, stateFilePath(q.base)));
});

// ─────────── Task 13b: withdrawal gaps closed before live mode (M1, M4, pauses, landed) ───────────

/**
 * One tick that throws, recorded the way main() records it: recordTickFailure with the tick's own
 * record of what it did before throwing (failedTickRecord). Returns the error.
 */
async function recordedFailingTick(h, pattern, options = {}) {
  let thrown = null;
  await assert.rejects(h.tick(options), (error) => {
    thrown = error;
    return pattern.test(error.message);
  });
  const record = failedTickRecord(thrown);
  await recordTickFailure(h.deps, BASE, thrown.message.slice(0, 500), () => {}, record);
  h.clock.advance(10);
  return thrown;
}

/** Every candidate push of the fake origin throws (a push that gives no verdict). */
function failPushes(h) {
  h.modules.compose.pushCandidate = () => {
    throw new Error("push: the remote end hung up unexpectedly");
  };
}

test("M1 probe: a landing-stage batch whose base moved and whose recomposition push throws six times: withdrawn by the first tick, not stored as landing after it", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]); // blessed by a tick that died
  h.gh.branches.set(BASE, fakeSha("manual-merge")); // the base moved: the batch is recomposed
  failPushes(h);
  for (let tick = 1; tick <= 6; tick++) {
    await recordedFailingTick(h, /remote end hung up/);
    const state = await h.state();
    assert.deepEqual(
      statusCalls(h).map((c) => c.args),
      [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
      `tick ${tick}: withdrawn once, by the first failing tick`
    );
    assert.equal(newestLand(h, f.candidateSha), "failure");
    assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
    assert.equal(state.inFlight.stage, "testing", `tick ${tick}: no landing claimed`);
    assert.equal(state.inFlight.landAttempts, 1, "the count belongs to the candidate: kept (W3)");
    assert.equal(state.failedTicks, tick);
    assert.equal(
      state.history.findLast((e) => e.type === "error").detail.includes("hung up"),
      true
    );
    assert.equal("landWithdrawals" in state, false, "nothing refused, nothing stored");
  }
  assert.deepEqual(h.world.lands, []);
});

test("M1: a tick that throws before anything was blessed writes no status and records no landing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]); // never blessed: stage testing
  h.gh.branches.set(BASE, fakeSha("manual-merge"));
  failPushes(h);
  const thrown = await recordedFailingTick(h, /remote end hung up/);
  const state = await h.state();
  assert.deepEqual(statusCalls(h), [], "no land status read or written");
  assert.equal(landStatusReads(h, f.candidateSha), 0);
  assert.equal(state.inFlight.stage, "testing");
  assert.equal("landWithdrawals" in state, false);
  assert.equal(failedTickRecord(thrown), null, "nothing to add to the record");
});

test("M1: a read that fails before the tick decided anything still withdraws a stored blessing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.gh.getPull = async () => {
    throw new Error("GET /pulls/1 → 502: Bad Gateway");
  };
  await recordedFailingTick(h, /502/);
  const state = await h.state();
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })]
  );
  assert.equal(state.inFlight.stage, "testing", "saved with the error event");
  assert.equal(state.history.at(-1).type, "error");
  assert.deepEqual(h.world.lands, []);
});

test("M1: a dry-run that throws writes nothing, withdrawal included", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  const stored = h.gh.contents.get(`omni-queue-state:${stateFilePath(BASE)}`)?.content;
  const writes = h.gh.writes.length;
  h.gh.getPull = async () => {
    throw new Error("GET /pulls/1 → 502: Bad Gateway");
  };
  let thrown = null;
  await assert.rejects(h.tick({ action: "dry-run" }), (error) => {
    thrown = error;
    return /502/.test(error.message);
  });
  assert.equal(h.gh.writes.length, writes, "no GitHub write");
  assert.deepEqual(statusCalls(h), []);
  assert.equal(h.gh.contents.get(`omni-queue-state:${stateFilePath(BASE)}`)?.content, stored);
  assert.equal(failedTickRecord(thrown), null, "and nothing for main to save");
  assert.equal(newestLand(h, f.candidateSha), "success", "left for a real tick");
});

test("M1: a landing that throws and whose withdrawal GitHub refuses: the failure path stores the withdrawal; the attempt count stays", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  refuseWithdrawals(h, () => true);
  await recordedFailingTick(h, /not available from origin/);
  const state = await h.state();
  assert.equal(newestLand(h, f.candidateSha), "success", "the withdrawal was refused");
  assert.equal(state.inFlight.stage, "landing", "its own attempt: the count is the bound's record");
  assert.equal(state.inFlight.landAttempts, 1);
  assert.deepEqual(
    (state.landWithdrawals ?? []).map((w) => [w.sha, w.batchId, w.why, w.attempts]),
    [[f.candidateSha, f.batchId, "error", 1]],
    "stored by the failure path, retried by the next ticks"
  );
});

// ── M4: a full withdrawal list pauses instead of dropping an entry ──

/** 20 stored withdrawals of App-blessed commits, then a landing refused (base-moved). */
async function fullListThenRefusedLanding(h) {
  const f = await greenBatch(h, [1]);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  h.world.baseMovesOnLand = fakeSha("manual-merge"); // the landing is refused: base-moved
  return { f, old };
}

/** The entries of state.landWithdrawalsOverflow as [sha, batchId, attempts]. */
const overflowOf = (state) =>
  (state.landWithdrawalsOverflow ?? []).map((w) => [w.sha, w.batchId, w.attempts]);

test("M4: twenty stored withdrawals and a twenty-first refusal: the base pauses, nothing is dropped, the refusal is kept in the overflow", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { f, old } = await fullListThenRefusedLanding(h);
  refuseWithdrawals(h, () => true);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.landWithdrawals.map((e) => e.sha),
    old,
    "the twenty entries stay, in order; none made room"
  );
  assert.deepEqual(
    state.landWithdrawals.map((e) => e.attempts),
    Array(20).fill(2),
    "each retried (and refused) once more"
  );
  assert.deepEqual(
    overflowOf(state),
    [[f.candidateSha, f.batchId, 2]],
    "the refusal that did not fit is stored in the overflow (path + end-of-tick pass)"
  );
  assert.equal(state.paused?.reason, "error");
  assert.ok(
    state.paused.detail.startsWith(`${WITHDRAWALS_FULL_DETAIL} (20 of 20; `),
    state.paused.detail
  );
  assert.match(state.paused.detail, /landWithdrawalsOverflow holds 1 of 20/);
  assert.match(state.paused.detail, /resume/);
  assert.ok(!state.paused.detail.includes(f.candidateSha), "stored, so not named as unrecorded");
  assert.equal(lastBeforeStall(state).type, "error");
  assert.equal(lastBeforeStall(state).sha, f.candidateSha);
  assert.ok(
    !state.history.some((e) => /stored withdrawal of .* dropped/.test(e.detail ?? "")),
    "no entry dropped, so no dropped event"
  );
  assert.notEqual(state.inFlight?.stage, "landing", "a paused base holds no blessed batch");
});

test("M4: while paused for a full list both lists are still retried; a resume with room continues", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { f, old } = await fullListThenRefusedLanding(h);
  refuseWithdrawals(h, () => true);
  await h.tick();
  const pausedState = await h.state();
  assert.equal(pausedState.paused?.reason, "error");
  const recomposed = pausedState.inFlight;
  assert.notEqual(recomposed.candidateSha, f.candidateSha, "recomposed before the pause");

  h.gh.writeError = null; // GitHub accepts the App's status writes again
  h.clock.advance(5);
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused?.reason, "error", "still paused before the scheduled probe");
  assert.equal("landWithdrawals" in state, false, "every stored withdrawal was written");
  assert.equal("landWithdrawalsOverflow" in state, false, "the overflow too");
  for (const sha of old) assert.equal(newestLand(h, sha), "failure");
  assert.equal(newestLand(h, f.candidateSha), "failure");
  assert.deepEqual(state.inFlight, recomposed, "the batch in flight is left as is");

  await h.tick({ action: "resume" });
  state = await h.state();
  assert.equal(state.paused, null);
  assert.match(
    state.history.findLast((event) => event.type === "resumed").detail,
    /^manual resume/
  );
  h.runCi(recomposed.candidateSha);
  await h.tick();
  state = await h.state();
  assert.ok(types(state).includes("landed"), "the queue continues");
  assert.equal(state.paused, null);
});

test("M4 (review probe 3): after the drain and the resume, the twenty-first commit is withdrawn too and both lists are empty", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { f } = await fullListThenRefusedLanding(h);
  refuseWithdrawals(h, () => true);
  await h.tick();
  h.gh.writeError = null;
  for (let i = 0; i < 3; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  await h.tick({ action: "resume" });
  for (let i = 0; i < 3; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(newestLand(h, f.candidateSha), "failure", "never left with the App's success");
  assert.equal("landWithdrawals" in state, false);
  assert.equal("landWithdrawalsOverflow" in state, false);
});

test("M4: both lists full: the commit that fits nowhere is named in the pause detail and in the event's sha", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { f, old } = await fullListThenRefusedLanding(h);
  const spill = Array.from({ length: 20 }, (_, i) => fakeSha(`spill-${i}`));
  for (const sha of spill) setLand(h, sha, "success");
  const { state: stored, version } = await h.store.load(BASE);
  stored.landWithdrawalsOverflow = spill.map((sha) => storedWithdrawal(sha));
  assert.equal((await h.store.save(BASE, stored, version, "seed: overflow")).ok, true);
  refuseWithdrawals(h, () => true);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    state.landWithdrawals.map((w) => w.sha),
    old
  );
  assert.deepEqual(
    state.landWithdrawalsOverflow.map((w) => w.sha),
    spill
  );
  assert.equal(state.paused?.reason, "error");
  assert.match(state.paused.detail, /landWithdrawalsOverflow holds 20 of 20/);
  assert.ok(state.paused.detail.includes(`${f.candidateSha} (${f.batchId})`), "named in full");
  const event = state.history.findLast((e) => e.type === "error");
  assert.equal(event.sha, f.candidateSha);
  assert.ok(event.detail.includes(f.candidateSha));
});

test("M4: the failure path pauses too when a refused withdrawal finds the list full; the refusal is in the overflow", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  h.world.landError = notAvailable(1);
  refuseWithdrawals(h, () => true);
  await recordedFailingTick(h, /not available from origin/);
  const state = await h.state();
  assert.equal(state.paused?.reason, "error");
  assert.ok(state.paused.detail.startsWith(WITHDRAWALS_FULL_DETAIL), state.paused.detail);
  assert.equal(state.landWithdrawals.length, 20);
  assert.deepEqual(overflowOf(state), [[f.candidateSha, f.batchId, 1]]);
  assert.notEqual(state.inFlight?.stage, "landing", "a paused base holds no blessed batch");
});

test("M4 (review probe 6): a base already paused by hand keeps its pause when the list is full; one resume lifts that pause", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  await diedAfterBlessing(h, f, [f.candidateSha]);
  refuseWithdrawals(h, () => true);
  await h.tick({ action: "pause", reason: "before the mode change" });
  let state = await h.state();
  assert.equal(state.paused?.reason, "manual", "the operator's pause is kept");
  assert.equal(state.paused.detail, "before the mode change", "untouched");
  assert.deepEqual(overflowOf(state), [[f.candidateSha, f.batchId, 1]]);
  const full = state.history.findLast((e) => e.type === "error");
  assert.ok(full.detail.startsWith(WITHDRAWALS_FULL_DETAIL), full.detail);
  assert.equal(full.sha, f.candidateSha);

  h.gh.writeError = null;
  await h.tick({ action: "resume" });
  state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(
    state.history.findLast((e) => e.type === "resumed").detail,
    "manual resume (was manual)",
    "the pause lifted is the operator's own"
  );
  assert.equal("landWithdrawalsOverflow" in state, false, "the overflow was retried and written");
});

// ── a batch that did land, met by a pause or a shadow tick ──

/** The landing push went through and the tick lost its save: base = candidate, PRs merged. */
async function landedButNotSaved(h, f) {
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.gh.branches.set(BASE, f.candidateSha);
  for (const pr of f.prs) Object.assign(h.gh.pulls.get(pr.n), { merged: true, state: "closed" });
}

for (const meet of ["a manual pause", "a shadow tick"]) {
  test(`a batch that landed and lost its save, met first by ${meet}: landed recorded once, no status written on the tip`, async () => {
    const h = createHarness({ mode: "live", actor: "owner" });
    const f = await greenBatch(h, [1, 2]);
    await landedButNotSaved(h, f);
    if (meet === "a shadow tick") {
      h.config.mode = "shadow";
      await h.tick();
    } else {
      await h.tick({ action: "pause", reason: "incident" });
    }
    let state = await h.state();
    assert.deepEqual(statusCalls(h), [], "no status written, on the tip or anywhere");
    assert.equal(newestLand(h, f.candidateSha), "success", "the tip keeps its blessing");
    assert.equal(state.history.filter((e) => e.type === "landed").length, 1);
    assert.equal(state.history.find((e) => e.type === "landed").sha, f.candidateSha);
    assert.ok(!types(state).includes("would-land"));
    assert.equal(state.inFlight, null);
    assert.equal(state.counters.landedPrs, 2, "counters as after a normal landing");
    assert.equal(state.counters.landedBatches, 1);
    assert.deepEqual(
      state.baseChecks.map((b) => [b.baseSha, b.status]),
      [[f.candidateSha, "green"]]
    );
    if (meet === "a manual pause") assert.equal(state.paused?.reason, "manual");

    h.clock.advance(10);
    await h.tick(meet === "a manual pause" ? { action: "resume" } : {});
    state = await h.state();
    assert.equal(state.history.filter((e) => e.type === "landed").length, 1, "once");
    assert.deepEqual(statusCalls(h), []);
  });
}

test("a stored withdrawal of a candidate that did land is dropped, never written on the tip", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await landedButNotSaved(h, f);
  // the landing threw after the push went through and its withdrawal was refused and stored
  await storeWithdrawals(h, [
    storedWithdrawal(f.candidateSha, { batchId: f.batchId, why: "error" }),
  ]);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(statusCalls(h), []);
  assert.equal(newestLand(h, f.candidateSha), "success");
  assert.ok(types(state).includes("landed"));
  assert.equal("landWithdrawals" in state, false, "the landed commit leaves the list");
});

// ── a paused base never holds a blessed batch ──

test("base-red pause whose repair lane no longer runs: a base-repair batch at the landing stage goes back to testing and loses its status", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { baseRepairLabel } = h.config.lanes;
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.equal(f.lane, "base-repair");
  h.runCi(f.candidateSha);
  await diedAfterBlessing(h, f, [f.candidateSha]); // blessed under the pause, then died
  delete h.config.lanes; // lanes turned off: the repair lane no longer runs under the pause
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "base-red");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "left in flight");
  assert.equal(state.inFlight.stage, "testing");
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })]
  );
  assert.deepEqual(h.world.lands, []);
});

// ── the attempts bound and the withdrawal ──

test("an authentication failure on the second landing attempt pauses with the status withdrawn", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  await failingTick(h, /not available from origin/);
  assert.equal((await h.state()).inFlight.landAttempts, 1);
  h.world.landError = new Error(
    "landMergeFf: push gave no verdict: remote: Invalid username or token. | fatal: " +
      "Authentication failed for 'https://github.com/acme/widgets.git/'"
  );
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "error");
  assert.match(state.paused.detail, /OMNI_QUEUE_LAND_TOKEN/);
  assert.equal(state.inFlight, null);
  assert.deepEqual(statusStates(h), landPairs(2), "each attempt blessed, then withdrawn");
  assert.equal(newestLand(h, f.candidateSha), "failure");
});

test("an exhausted retry window withdraws a blessing still standing after a crashed tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  // The last retry's tick blessed it and died: no withdrawal ran.
  await diedAfterBlessing(h, f, [f.candidateSha]);
  await tamperInFlight(h, {
    landAttempts: LANDING_ATTEMPTS_LIMIT + LANDING_RETRY_TICKS,
    landingRetryTicks: LANDING_RETRY_TICKS,
  });
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.match(
    state.history.findLast((e) => e.type === "pr-parked").detail,
    /attempts-limit: landing ended without a verdict/
  );
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
    "not blessed again; the standing success withdrawn"
  );
  assert.deepEqual(h.world.lands, []);
});

// ── shadow → live ──

test("a PR that produced a would-land in shadow is batched again once the mode is live", async () => {
  const h = createHarness({ mode: "shadow" });
  const f = await greenBatch(h, [1]);
  await h.tick();
  let state = await h.state();
  assert.ok(types(state).includes("would-land"));
  assert.equal(state.shadow.processed[1], f.prs[0].head);
  await h.tick();
  assert.equal((await h.state()).inFlight, null, "shadow: the processed head is not batched again");

  h.config.mode = "live";
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight?.prs ?? []), [1], "live batches it again");
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  assert.ok(types(await h.state()).includes("landed"));
});

test("M1 through main(), shadow mode: a tick that throws after it left a stored landing withdraws the status and saves the batch at testing with its error", async (t) => {
  const q = await mainAgainstFake(t, { mode: "shadow" });
  assert.equal(JSON.parse(readFileSync(q.env.OMNI_QUEUE_CONFIG, "utf8")).mode, "shadow");
  const now = new Date().toISOString();
  const candidateSha = fakeSha("main-candidate");
  q.fake.refs.set(`heads/${q.base}`, fakeSha("main-tip"));
  const seeded = initialState(q.base, now);
  seeded.inFlight = {
    batchId: "b1",
    kind: "batch",
    candidateRef: candidateRef(q.base, "b1", candidateSha),
    candidateSha,
    baseSha: fakeSha("main-base"),
    treeSha: null,
    prs: [{ n: 7, head: fakeSha("main-head-7"), title: "PR 7", author: "dev7", labeledAt: now }],
    stage: "landing", // a live tick blessed it and died before its save
    landAttempts: 1,
    startedAt: now, // its checks have not reported: this tick finds them pending
    attempts: 0,
    bisect: null,
  };
  q.fake.commitFiles({
    branch: STATE_BRANCH,
    files: { [stateFilePath(q.base)]: `${JSON.stringify(seeded, null, 2)}\n` },
    message: "seed: a batch at the landing stage",
  });
  q.fake.statuses.set(candidateSha, [
    {
      context: "omni-queue/land",
      state: "success",
      description: "omni-queue b1: checks green",
      creator: { login: "omni-queue[bot]", type: "Bot" },
      created_at: now,
    },
  ]);
  q.failNextSnapshot(); // the tick throws after it handled the batch in flight
  assert.equal(await q.tick(), 1, "the tick still fails");
  const landStatusesOf = (sha) =>
    (q.fake.statuses.get(sha) ?? [])
      .filter((s) => s.context === "omni-queue/land")
      .map((s) => [s.state, s.creator?.login]);
  assert.deepEqual(landStatusesOf(candidateSha), [
    ["failure", "omni-queue[bot]"],
    ["success", "omni-queue[bot]"],
  ]);
  assert.equal(
    q.fake.statuses.get(candidateSha)[0].description,
    `omni-queue b1: landing withdrawn (${LEFT_LANDING})`
  );
  const state = q.state();
  assert.equal(state.inFlight.stage, "testing", "saved with the error event");
  assert.equal(state.inFlight.landAttempts, 1, "the failure path keeps the landing count (V1)");
  assert.equal(state.history.at(-1).type, "error");
  assert.match(state.history.at(-1).detail, /listing broke/);
  assert.equal(state.failedTicks, 1);
  assert.ok(!q.errors.some((line) => /could not record the error/.test(line)), q.errors.join("\n"));
});

// ─────────── Task 13b fix round 1 (V1, V4, V5) ───────────

const brokenGetPull = () => async () => {
  throw new Error("GET /pulls/1 → 502: Bad Gateway");
};

test("V1 (review probe 1): landings that throw, alternating with ticks that throw before landing, reach the retry window after three landings without a verdict", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  const getPull = h.gh.getPull;
  h.world.landError = notAvailable(1);
  for (let attempt = 1; attempt <= 3; attempt++) {
    h.gh.getPull = getPull;
    await recordedFailingTick(h, /not available from origin/);
    let state = await h.state();
    assert.deepEqual([state.inFlight.stage, state.inFlight.landAttempts], ["landing", attempt]);
    h.gh.getPull = brokenGetPull();
    await recordedFailingTick(h, /502/);
    state = await h.state();
    assert.equal(state.inFlight.stage, "testing", "the failure path left the landing stage");
    assert.equal(state.inFlight.landAttempts, attempt, "and kept the count");
    assert.equal(state.paused, null);
  }
  h.gh.getPull = getPull;
  assert.deepEqual(statusStates(h), landPairs(LANDING_ATTEMPTS_LIMIT));
  await exhaustNoVerdictRetries(h);
  const total = LANDING_ATTEMPTS_LIMIT + LANDING_RETRY_TICKS;
  assert.deepEqual(statusStates(h), noVerdictRetryStatuses(LANDING_ATTEMPTS_LIMIT));
  assert.equal(landCalls(h).length, total);
  assert.equal(newestLand(h, f.candidateSha), "failure");
});

test("W3 (was V1): a freeze hold between two failing landings keeps the count", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBatch(h, [1]);
  const getPull = h.gh.getPull;
  h.world.landError = notAvailable(1);
  await recordedFailingTick(h, /not available from origin/);
  h.gh.getPull = brokenGetPull();
  await recordedFailingTick(h, /502/);
  assert.equal((await h.state()).inFlight.landAttempts, 1, "kept by the failure path");
  h.gh.getPull = getPull;
  const freeze = freezeIssue();
  h.gh.issues.push(freeze);
  await h.tick();
  let state = await h.state();
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(state.inFlight.landAttempts, 1, "the hold keeps it");
  freeze.state = "closed";
  h.clock.advance(10);
  await recordedFailingTick(h, /not available from origin/);
  state = await h.state();
  assert.equal(state.inFlight.landAttempts, 2, "counted on");
});

test("V4: a batch loaded at the landing stage and recomposed has its status withdrawn before the queue snapshot", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.gh.branches.set(BASE, fakeSha("manual-merge"));
  let atSnapshot = null;
  h.gh.listOpenPulls = async () => {
    atSnapshot = statusCalls(h).map((c) => [c.args[0], c.args[1].state]);
    throw new Error("GET /pulls → 502: Bad Gateway (a snapshot that never answers)");
  };
  await recordedFailingTick(h, /Bad Gateway/);
  assert.deepEqual(
    atSnapshot,
    [[f.candidateSha, "failure"]],
    "written before the snapshot's first request"
  );
  assert.equal(statusCalls(h).length, 1, "and not again by the failure path");
});

test("V5: a markLanding save that fails (not a conflict) does not count as this tick's attempt: the stale blessing is withdrawn", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  let failed = false;
  h.gh.writeError = (method) =>
    method === "putFileContent" && !failed
      ? ((failed = true),
        Object.assign(new Error("PUT contents → 500: Server Error"), { status: 500 }))
      : null;
  await recordedFailingTick(h, /500/);
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })],
    "nothing blessed (the save failed first); the earlier tick's success withdrawn"
  );
  assert.equal((await h.state()).inFlight.stage, "testing");
});

test("V5: a manual pause whose base tip cannot be read still pauses and withdraws the stored blessing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  const getBranchSha = h.gh.getBranchSha;
  h.gh.getBranchSha = async (ref) => {
    if (ref === BASE) throw new Error("GET /git/ref/heads/release → 502: Bad Gateway");
    return getBranchSha(ref);
  };
  await h.tick({ action: "pause", reason: "incident" });
  const state = await h.state();
  assert.equal(state.paused?.reason, "manual");
  assert.equal(state.inFlight.stage, "testing");
  assert.equal(newestLand(h, f.candidateSha), "failure", "unknown tip: withdrawn");
});

test("V5: the same error object thrown by a later tick with nothing to record carries no stale record", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  const shared = new Error("GET /pulls/1 → 502: Bad Gateway");
  h.gh.getPull = async () => {
    throw shared;
  };
  await assert.rejects(h.tick(), (e) => e === shared);
  assert.ok(failedTickRecord(shared)?.leaveLanding, "the first tick left a record");
  // Not recorded by a failure path here: the stored batch is put at testing by hand, so the next
  // tick that throws the same object has nothing to record.
  await tamperInFlight(h, { stage: "testing" });
  await assert.rejects(h.tick(), (e) => e === shared);
  assert.equal(failedTickRecord(shared), null, "the earlier record is not handed on again");
});

test("V5: the failure path's own withdrawal refused: stored by the failure path and written by the next tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  const getPull = h.gh.getPull;
  h.gh.getPull = brokenGetPull();
  refuseWithdrawals(h, () => true);
  const thrown = await recordedFailingTick(h, /502/);
  assert.match(thrown.message, /was refused on [0-9a-f]{12} \(stored for retry\)/);
  let state = await h.state();
  assert.equal(state.inFlight.stage, "testing");
  assert.deepEqual(
    (state.landWithdrawals ?? []).map((w) => [w.sha, w.why, w.attempts]),
    [[f.candidateSha, LEFT_LANDING, 1]]
  );
  h.gh.writeError = null;
  h.gh.getPull = getPull;
  h.world.landError = notAvailable(1); // the next tick retries first, then its own landing throws
  await recordedFailingTick(h, /not available from origin/);
  state = await h.state();
  assert.equal("landWithdrawals" in state, false, "dropped by the landing's own blessing");
  assert.deepEqual(statusStates(h).slice(0, 1), ["failure"], "the retry wrote failure first");
});

test("V5: a live tick that throws after its end-of-tick pass: written once, the stored batch at testing", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  h.gh.branches.set(BASE, fakeSha("manual-merge"));
  h.modules.dashboard.renderDashboard = () => {
    throw new Error("dashboard: render failed");
  };
  await recordedFailingTick(h, /render failed/);
  assert.deepEqual(
    statusCalls(h).map((c) => c.args),
    [landStatus(f.batchId, f.candidateSha, { why: LEFT_LANDING })]
  );
  const state = await h.state();
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the recomposition was not saved");
  assert.equal(state.inFlight.stage, "testing");
});

test("V5: the failure path leaves a batch whose candidate is the base tip at the landing stage, with no write; the next tick records it", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await landedButNotSaved(h, f);
  const getBranchSha = h.gh.getBranchSha;
  let reads = 0;
  h.gh.getBranchSha = async (ref) => {
    // both reads of recordEarlierLanding fail (W4); the failure path's own read answers
    if (ref === BASE && reads++ < 2) throw new Error("GET /git/ref → 502: Bad Gateway");
    return getBranchSha(ref);
  };
  const listCheckRuns = h.gh.listCheckRuns;
  h.gh.listCheckRuns = async () => {
    throw new Error("GET check-runs → 502: Bad Gateway");
  };
  const thrown = await recordedFailingTick(h, /check-runs/);
  assert.equal(failedTickRecord(thrown), null, "nothing to leave, nothing withdrawn");
  assert.deepEqual(statusCalls(h), []);
  assert.equal((await h.state()).inFlight.stage, "landing");
  h.gh.listCheckRuns = listCheckRuns;
  await h.tick();
  const state = await h.state();
  assert.equal(state.history.filter((e) => e.type === "landed").length, 1);
  assert.deepEqual(statusCalls(h), []);
});

// ─────────── Task 13b fix round 2 (W1 to W4) ───────────

/** 20 + 20 stored withdrawals of App-blessed commits: both lists full. */
async function bothListsFull(h) {
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  const spill = Array.from({ length: 20 }, (_, i) => fakeSha(`spill-${i}`));
  for (const sha of [...old, ...spill]) setLand(h, sha, "success");
  const { state, version } = await h.store.load(BASE);
  state.landWithdrawals = old.map((sha) => storedWithdrawal(sha));
  state.landWithdrawalsOverflow = spill.map((sha) => storedWithdrawal(sha));
  assert.equal((await h.store.save(BASE, state, version, "seed: both lists full")).ok, true);
  return { old, spill };
}

test("W1 (re-review RR-8): a base paused by hand, both lists full: the commit kept nowhere is named in that pause's detail, its reason and since untouched", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await bothListsFull(h);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  refuseWithdrawals(h, () => true);
  const at = h.clock.now();
  await h.tick({ action: "pause", reason: "before the mode change" });
  const state = await h.state();
  assert.equal(state.paused.reason, "manual");
  assert.equal(state.paused.since, at, "the operator's pause time");
  assert.ok(state.paused.detail.startsWith("before the mode change"), state.paused.detail);
  assert.ok(
    state.paused.detail.includes(
      `Kept nowhere (both lists full): ${f.candidateSha} (${f.batchId})`
    ),
    state.paused.detail
  );
  const event = state.history.findLast((e) => e.type === "error");
  assert.equal(event.sha, f.candidateSha);
});

test("W1: more commits kept nowhere than an event detail holds: all in paused.detail, the event names what fits and how many more", () => {
  const heads = Array.from({ length: 12 }, (_, i) => ({
    sha: fakeSha(`head-nowhere-${i}`),
    batchId: "b12",
    list: null,
  }));
  const paused = {
    reason: "manual",
    since: "2026-11-13T11:00:00.000Z",
    baseSha: null,
    detail: "op",
    issue: null,
  };
  const next = recordFullWithdrawals({ ...initialState(BASE), paused }, heads, {
    at: "2026-11-13T12:00:00.000Z",
    statusContext: "omni-queue/land",
  });
  assert.equal(next.paused.reason, "manual");
  assert.equal(next.paused.since, paused.since);
  for (const head of heads) assert.ok(next.paused.detail.includes(head.sha), head.sha);
  const event = next.history.at(-1);
  assert.ok(event.detail.length <= 500);
  const named = heads.filter((head) => event.detail.includes(head.sha)).length;
  assert.ok(named >= 1 && named < 12, `named ${named}`);
  assert.ok(event.detail.includes(`and ${12 - named} more, named in paused.detail`), event.detail);
});

test("W2: a base-red pause with a repair in flight is replaced by the full-list pause: nothing is blessed under it and it does not lift when the tip moves", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { baseRepairLabel } = h.config.lanes;
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  const repair = (await h.state()).inFlight;
  assert.equal(repair.lane, "base-repair");
  h.runCi(repair.candidateSha);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  h.world.baseMovesOnLand = fakeSha("manual-merge"); // the repair's landing is refused
  refuseWithdrawals(h, () => true);
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused.reason, "error", "the base-red pause is replaced");
  assert.ok(state.paused.detail.startsWith(WITHDRAWALS_FULL_DETAIL), state.paused.detail);
  assert.match(state.paused.detail, /also paused as base-red/);
  const blessings = statusStates(h).filter((s) => s === "success").length;

  const next = state.inFlight;
  if (next) h.runCi(next.candidateSha);
  h.gh.branches.set(BASE, fakeSha("tip-moved-again"));
  for (let i = 0; i < 2; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  state = await h.state();
  assert.equal(state.paused?.reason, "error", "the tip moved: still paused");
  assert.equal(statusStates(h).filter((s) => s === "success").length, blessings, "nothing blessed");
});

test("W3 (re-review RR-2): landings that throw, alternating with checks back to pending, reach the retry window after three landings without a verdict", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  for (let attempt = 1; attempt <= 3; attempt++) {
    await recordedFailingTick(h, /not available from origin/);
    assert.equal((await h.state()).inFlight.landAttempts, attempt);
    rerunGate(h, f.candidateSha, "in_progress");
    await h.tick();
    const state = await h.state();
    assert.equal(state.inFlight.stage, "testing", "pending: back to testing");
    assert.equal(state.inFlight.landAttempts, attempt, "the count is the candidate's: kept");
    rerunGate(h, f.candidateSha, "completed");
  }
  assert.deepEqual(statusStates(h), landPairs(LANDING_ATTEMPTS_LIMIT));
  await exhaustNoVerdictRetries(h);
  assert.deepEqual(statusStates(h), noVerdictRetryStatuses(LANDING_ATTEMPTS_LIMIT));
});

test("W3 (re-review RR-10): a shadow tick never pauses on a kept count", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBatch(h, [1]);
  const getPull = h.gh.getPull;
  h.world.landError = notAvailable(1);
  for (let i = 0; i < 3; i++) {
    h.gh.getPull = getPull;
    await recordedFailingTick(h, /not available from origin/);
  }
  h.gh.getPull = brokenGetPull();
  await recordedFailingTick(h, /502/);
  h.gh.getPull = getPull;
  assert.equal((await h.state()).inFlight.landAttempts, 3);
  h.config.mode = "shadow";
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused, null, "shadow blesses nothing, so it never pauses for the limit");
  assert.ok(types(state).includes("would-land"));
});

test("W3: a recomposition starts the count again", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  await recordedFailingTick(h, /not available from origin/);
  h.world.landError = null;
  h.gh.branches.set(BASE, fakeSha("manual-merge"));
  await h.tick();
  const state = await h.state();
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha, "recomposed");
  assert.equal("landAttempts" in state.inFlight, false);
});

test("W3: an operator's pause, and an operator's resume, start the count again", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  await recordedFailingTick(h, /not available from origin/);
  await h.tick({ action: "pause", reason: "incident" });
  assert.equal("landAttempts" in (await h.state()).inFlight, false, "the pause resets it");
  // A resume of a pause the operator did not make (here: an infra pause) resets it too.
  const { state: stored, version } = await h.store.load(BASE);
  stored.paused = {
    reason: "infra",
    since: h.clock.now(),
    baseSha: null,
    detail: "x",
    issue: null,
  };
  stored.inFlight = { ...stored.inFlight, landAttempts: 2 };
  assert.equal((await h.store.save(BASE, stored, version, "seed")).ok, true);
  h.clock.advance(10);
  h.world.landError = notAvailable(2);
  await recordedFailingTick(h, /not available from origin/, { action: "resume" });
  assert.equal((await h.state()).inFlight.landAttempts, 1, "the resume's own landing is attempt 1");
});

test("W4 (re-review RR-9a): a refusal of a SHA already in the overflow, with room in the main list, is not a full list", () => {
  const sha = (n) => n.toString(16).padStart(40, "0");
  const entry = (n) => storedWithdrawal(sha(n), { candidateSha: sha(n) });
  const state = {
    ...initialState(BASE),
    landWithdrawals: [entry(1), entry(2)],
    landWithdrawalsOverflow: [entry(3)],
  };
  const refusal = {
    sha: sha(3),
    batchId: "b9",
    candidateSha: sha(3),
    why: "y",
    at: "2026-11-13T12:00:00.000Z",
  };
  const next = amendFailedTick(
    state,
    { leaveLanding: null, withdrawals: [refusal], retired: [] },
    { at: "2026-11-13T12:00:00.000Z", statusContext: "omni-queue/land" }
  );
  assert.equal(next.paused, null);
  assert.equal(next.landWithdrawalsOverflow[0].attempts, 2);
  assert.ok(!next.history.some((e) => e.type === "error"));
});

test("W4: stored retries stop at a rate limit: the rest of both lists waits for the next tick", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const [ok, limited, later, spilled] = ["ok", "limited", "later", "spilled"].map(fakeSha);
  for (const sha of [ok, limited, later, spilled]) setLand(h, sha, "success");
  const { state: stored, version } = await h.store.load(BASE);
  stored.landWithdrawals = [ok, limited, later].map((sha) => storedWithdrawal(sha));
  stored.landWithdrawalsOverflow = [storedWithdrawal(spilled)];
  assert.equal((await h.store.save(BASE, stored, version, "seed")).ok, true);
  const list = h.gh.listCommitStatuses;
  h.gh.listCommitStatuses = async (sha) => {
    if (sha === limited) {
      throw Object.assign(
        new Error("GET statuses → 403: API rate limit exceeded for installation"),
        {
          name: "GitHubError",
          status: 403,
        }
      );
    }
    return list(sha);
  };
  h.clock.advance(10);
  await h.tick();
  const state = await h.state();
  assert.equal(landStatusReads(h, later), 0, "not read after the rate limit");
  assert.equal(landStatusReads(h, spilled), 0, "the overflow neither");
  assert.equal(newestLand(h, ok), "failure", "the one before it was written");
  assert.deepEqual(
    state.landWithdrawals.map((w) => [w.sha, w.attempts]),
    [
      [limited, 2],
      [later, 1],
    ]
  );
  assert.deepEqual(
    state.landWithdrawalsOverflow.map((w) => [w.sha, w.attempts]),
    [[spilled, 1]]
  );
});

test("W4: one error event when a stored withdrawal has been refused for a day (WITHDRAWAL_ALERT_MINUTES), not on the ticks after", async () => {
  assert.equal(WITHDRAWAL_ALERT_MINUTES, 24 * 60);
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const sha = fakeSha("stubborn");
  setLand(h, sha, "success");
  // First refused 5 minutes short of a day before now. The count is not what the alert reads:
  // a tick whose only change is the count does not save it.
  const since = new Date(Date.parse(h.clock.now()) - (WITHDRAWAL_ALERT_MINUTES - 5) * 60_000);
  await storeWithdrawals(h, [storedWithdrawal(sha, { attempts: 3, since: since.toISOString() })]);
  refuseWithdrawals(h, () => true);
  const alerts = (state) =>
    state.history.filter(
      (e) =>
        e.type === "error" && e.sha === sha && /refused for more than 24 h/.test(e.detail ?? "")
    );
  h.clock.advance(4);
  await h.tick();
  let state = await h.state();
  assert.equal(alerts(state).length, 0, "23 h 59 min: no alert yet");
  h.clock.advance(1);
  await h.tick();
  state = await h.state();
  assert.equal(alerts(state).length, 1, "a day: one alert");
  assert.match(alerts(state)[0].detail, /\(landWithdrawals\)/);
  assert.match(alerts(state)[0].detail, new RegExp(`since ${since.toISOString()}`));
  assert.match(alerts(state)[0].detail, /keeps retrying/);
  for (let i = 0; i < 3; i++) {
    h.clock.advance(10);
    await h.tick();
  }
  state = await h.state();
  assert.equal(alerts(state).length, 1, "once per entry");
  assert.equal(state.landWithdrawals.length, 1, "the entry is kept: it never expires");
});

test("W4: the tip read of recordEarlierLanding is tried twice before falling back", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await landedButNotSaved(h, f);
  const getBranchSha = h.gh.getBranchSha;
  let reads = 0;
  h.gh.getBranchSha = async (ref) => {
    if (ref === BASE && reads++ === 0) throw new Error("GET /git/ref → 502: Bad Gateway");
    return getBranchSha(ref);
  };
  await h.tick({ action: "pause", reason: "incident" });
  const state = await h.state();
  assert.deepEqual(statusCalls(h), [], "no failure on the landed tip");
  assert.equal(state.history.filter((e) => e.type === "landed").length, 1);
});

// ─────────── Task 13b fix round 3 (X1 to X3) ───────────

const keptNowhere = (sha, batchId) => `Kept nowhere (both lists full): ${sha} (${batchId})`;

test("X1 (re-review P-1): an operator's pause keeps the commits kept nowhere of the pause it replaces", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await bothListsFull(h);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  refuseWithdrawals(h, () => true);
  h.gh.branches.set(BASE, fakeSha("moved")); // recomposed: the stored landing is abandoned
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.ok(state.paused.detail.includes(keptNowhere(f.candidateSha, f.batchId)));
  h.clock.advance(10);
  await h.tick({ action: "pause", reason: "before the mode change" });
  state = await h.state();
  assert.equal(state.paused.reason, "manual");
  assert.ok(state.paused.detail.startsWith("before the mode change"), state.paused.detail);
  assert.ok(
    state.paused.detail.includes(keptNowhere(f.candidateSha, f.batchId)),
    state.paused.detail
  );
  assert.equal(state.paused.detail.split(f.candidateSha).length - 1, 1, "named once");
});

/** A full-list pause, GitHub still refusing the App's writes (the M4 setup). */
async function pausedForFullList(h) {
  const { f } = await fullListThenRefusedLanding(h);
  refuseWithdrawals(h, () => true);
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "error");
  assert.equal(state.landWithdrawalsOverflow.length, 1);
  return { f, state };
}

test("X2 (RR-13): a resume while the overflow holds entries is refused: the pause stays, one error event, nothing blessed", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { state: before } = await pausedForFullList(h);
  h.runCi(before.inFlight.candidateSha);
  h.world.baseMovesOnLand = null;
  const blessings = statusStates(h).filter((s) => s === "success").length;
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.deepEqual(state.paused, before.paused, "the pause exactly as it was");
  const refusals = state.history.filter(
    (e) => e.type === "error" && (e.detail ?? "").startsWith(RESUME_REFUSED_PREFIX)
  );
  assert.equal(refusals.length, 1);
  assert.match(refusals[0].detail, /landWithdrawalsOverflow holds 1 entry/);
  assert.match(refusals[0].detail, /landWithdrawals 20/);
  assert.match(refusals[0].detail, /Paused: landWithdrawals is full/);
  assert.ok(!types(state).includes("resumed"));
  assert.equal(statusStates(h).filter((s) => s === "success").length, blessings, "nothing blessed");
});

test("X2: a resume in the tick whose own retry pass empties the overflow succeeds", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await pausedForFullList(h);
  h.gh.writeError = null; // the App's permission is back: this tick's retry pass drains both lists
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.equal("landWithdrawalsOverflow" in state, false);
  assert.ok(
    !state.history.some((e) => (e.detail ?? "").startsWith(RESUME_REFUSED_PREFIX)),
    "not refused"
  );
  assert.match(state.history.findLast((e) => e.type === "resumed").detail, /manual resume/);
});

test("X2: entries of the main list alone do not block a resume", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const sha = fakeSha("main-only");
  setLand(h, sha, "success");
  await storeWithdrawals(h, [storedWithdrawal(sha)]);
  refuseWithdrawals(h, () => true);
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(state.landWithdrawals.length, 1, "still stored, still retried");
});

test("X2: a dry-run tick on a base paused with overflow entries makes no GitHub write", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await pausedForFullList(h);
  const writes = h.gh.writes.length;
  h.clock.advance(10);
  await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, writes);
});

test('X3: the squash-api attempts-limit pause says what it counts (not "in a row")', async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  await greenBatch(h, [1]);
  h.world.landError = notAvailable(1);
  for (let i = 0; i < 3; i++) await failingTick(h, /not available from origin/);
  await h.tick();
  const { detail } = (await h.state()).paused;
  assert.match(
    detail,
    /ended without a verdict 3 times since its candidate was composed or the queue was last paused or resumed by hand/
  );
  assert.doesNotMatch(detail, /in a row/);
});

test("X3 (re-review P-6): a 403 the client marked as a rate limit stops the stored retries; a plain 403 does not", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const shas = ["a1", "a2", "a3"].map(fakeSha);
  for (const sha of shas) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    shas.map((sha) => storedWithdrawal(sha))
  );
  h.gh.writeError = (method) =>
    method === "createCommitStatus"
      ? Object.assign(new Error("POST statuses → 403: Resource not accessible by integration"), {
          status: 403,
        })
      : null;
  h.clock.advance(10);
  await h.tick();
  // Read per entry, not the stored counts: a refusal changes only the count, which a tick does not
  // save on its own (the heartbeat does).
  assert.deepEqual(
    shas.map((sha) => landStatusReads(h, sha)),
    [1, 1, 1],
    "a plain 403: every entry tried"
  );
  h.gh.writeError = (method) =>
    method === "createCommitStatus"
      ? Object.assign(
          new Error(
            "POST statuses → 403: retry after 120 s (over the 30000 ms retry cap): You have " +
              "triggered an abuse detection mechanism."
          ),
          { status: 403, rateLimited: true }
        )
      : null;
  h.clock.advance(10);
  await h.tick();
  assert.deepEqual(
    shas.map((sha) => landStatusReads(h, sha)),
    [2, 1, 1],
    "marked by the client: stopped at the first"
  );
  const state = await h.state();
  assert.equal(state.landWithdrawals.length, 3, "every entry kept");
});

test("X3: an infra retry keeps the candidate's landing count", async () => {
  const h = createHarness({ mode: "live", actor: "owner", infraRetries: 1 });
  const f = await greenBatch(h, [1]);
  await tamperInFlight(h, { landAttempts: 2 });
  h.runCi(f.candidateSha, { infra: true }); // the checks now fail for infrastructure
  await h.tick();
  const state = await h.state();
  assert.ok(types(state).includes("infra-retry"));
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the same candidate");
  assert.notEqual(state.inFlight.candidateRef, f.candidateRef, "under a new ref");
  assert.equal(state.inFlight.landAttempts, 2);
});

test("X3: a commit already named in a kept pause's detail is not appended again", () => {
  const sha = fakeSha("named-once");
  let state = {
    ...initialState(BASE),
    paused: {
      reason: "manual",
      since: "2026-11-13T11:00:00.000Z",
      baseSha: null,
      detail: "op",
      issue: null,
    },
  };
  for (let i = 0; i < 5; i++) {
    state = recordFullWithdrawals(state, [{ sha, batchId: "b9", list: null }], {
      at: "2026-11-13T12:00:00.000Z",
      statusContext: "omni-queue/land",
    });
  }
  assert.equal(state.paused.detail.split(sha).length - 1, 1);
  assert.equal(state.paused.detail, `op; ${keptNowhere(sha, "b9")}`);
});

test("X3: the day-old withdrawal alert comes from the in-tick store too", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await greenBatch(h, [1]);
  await diedAfterBlessing(h, f, [f.candidateSha]); // stored at the landing stage, App success
  const first = fakeSha("rate-limited-first");
  setLand(h, first, "success");
  await storeWithdrawals(h, [
    storedWithdrawal(first),
    storedWithdrawal(f.candidateSha, {
      batchId: f.batchId,
      since: new Date(Date.parse(h.clock.now()) - WITHDRAWAL_ALERT_MINUTES * 60_000).toISOString(),
    }),
  ]);
  // The retry pass stops at the first entry (a rate limit): the candidate's entry is not retried,
  // so its refusal of a day is the pause tick's own withdrawal (storeWithdrawal).
  const list = h.gh.listCommitStatuses;
  h.gh.listCommitStatuses = async (sha) => {
    if (sha === first) {
      throw Object.assign(new Error("GET statuses → 403: quota"), {
        status: 403,
        rateLimited: true,
      });
    }
    return list(sha);
  };
  refuseWithdrawals(h, () => true);
  await h.tick({ action: "pause", reason: "incident" });
  const state = await h.state();
  const entry = state.landWithdrawals.find((w) => w.sha === f.candidateSha);
  assert.equal(entry.attempts, 2);
  const alerts = state.history.filter(
    (e) =>
      e.type === "error" &&
      e.sha === f.candidateSha &&
      /refused for more than 24 h/.test(e.detail ?? "")
  );
  assert.equal(alerts.length, 1);
});

test("X3: the day-old withdrawal alert comes from the failure path too, once", () => {
  const sha = fakeSha("stubborn-amend");
  const state = {
    ...initialState(BASE),
    landWithdrawals: [storedWithdrawal(sha, { since: "2026-11-12T12:00:00.000Z" })],
  };
  const refusal = {
    sha,
    batchId: "b7",
    candidateSha: sha,
    why: "x",
    at: "2026-11-13T12:00:00.000Z",
  };
  const options = { at: "2026-11-13T12:00:00.000Z", statusContext: "omni-queue/land" };
  let next = amendFailedTick(
    state,
    { leaveLanding: null, withdrawals: [refusal], retired: [] },
    options
  );
  const alerts = (s) =>
    s.history.filter(
      (e) => e.type === "error" && /refused for more than 24 h/.test(e.detail ?? "")
    );
  assert.equal(next.landWithdrawals[0].attempts, 2);
  assert.equal(alerts(next).length, 1);
  assert.match(alerts(next)[0].detail, /landWithdrawals/);
  next = amendFailedTick(
    next,
    { leaveLanding: null, withdrawals: [refusal], retired: [] },
    options
  );
  assert.equal(alerts(next).length, 1, "not again on the next refusal");
});

test("X3: a replaced base-red pause gets one comment explaining automatic withdrawal recovery", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { baseRepairLabel } = h.config.lanes;
  h.gh.issues.push({
    number: 321,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  await baseRedPause(h, [1, 2]);
  assert.equal((await h.state()).paused.issue, 321);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  refuseWithdrawals(h, () => true);
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.match(state.paused.detail, /counts at the time of the pause/);
  const notes = (h.gh.comments.get(321) ?? []).filter((c) =>
    /resumes automatically after both withdrawal lists are empty/.test(c.body)
  );
  assert.equal(notes.length, 1);
  h.clock.advance(10);
  await h.tick();
  assert.equal(
    (h.gh.comments.get(321) ?? []).filter((c) =>
      /resumes automatically after both withdrawal lists are empty/.test(c.body)
    ).length,
    1,
    "once"
  );
});

// ─────────── Task 13b fix round 4 (Y1 to Y3) ───────────

/** A base paused for a full pair of lists whose detail names `f`'s candidate as kept nowhere. */
async function keptNowhereFullListPause(h) {
  const f = await greenBatch(h, [1]);
  await bothListsFull(h);
  await diedAfterBlessing(h, f, [f.candidateSha]);
  refuseWithdrawals(h, () => true);
  h.gh.branches.set(BASE, fakeSha("moved")); // recomposed: the stored landing is abandoned
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.deepEqual(keptNowhereCommits(state.paused.detail), [
    { sha: f.candidateSha, batchId: f.batchId },
  ]);
  return f;
}

test("Y1 (re-review Q-1): an operator's pause whose text names a commit kept nowhere still names it after the words, through a second pause", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await keptNowhereFullListPause(h);
  const named = [{ sha: f.candidateSha, batchId: f.batchId }];
  h.clock.advance(10);
  await h.tick({ action: "pause", reason: `checking ${f.candidateSha} by hand` });
  let state = await h.state();
  assert.equal(state.paused.reason, "manual");
  assert.equal(
    state.paused.detail,
    `checking ${f.candidateSha} by hand; ${keptNowhere(f.candidateSha, f.batchId)}`
  );
  assert.deepEqual(keptNowhereCommits(state.paused.detail), named);
  h.clock.advance(10);
  await h.tick({ action: "pause", reason: "before the mode change" });
  state = await h.state();
  assert.equal(
    state.paused.detail,
    `before the mode change; ${keptNowhere(f.candidateSha, f.batchId)}`
  );
  assert.deepEqual(keptNowhereCommits(state.paused.detail), named);
});

test("Y1: a kept pause whose text names a commit outside the words gets it appended after them", () => {
  const sha = fakeSha("named-in-text");
  let state = {
    ...initialState(BASE),
    paused: {
      reason: "manual",
      since: "2026-11-13T11:00:00.000Z",
      baseSha: null,
      detail: `checking ${sha} by hand`,
      issue: null,
    },
  };
  state = recordFullWithdrawals(state, [{ sha, batchId: "b9", list: null }], {
    at: "2026-11-13T12:00:00.000Z",
    statusContext: "omni-queue/land",
  });
  assert.equal(state.paused.detail, `checking ${sha} by hand; ${keptNowhere(sha, "b9")}`);
  assert.deepEqual(keptNowhereCommits(state.paused.detail), [{ sha, batchId: "b9" }]);
});

// Re-aimed by the final fix wave (T13b-b): a base-red pause loaded with overflow entries is no
// longer kept as base-red; it becomes the full-list pause.
test("Y2 (re-review Q-6): a base-red pause with overflow waits for the withdrawal probe even if the tip moves", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await baseRedPause(h, [1, 2]);
  const x = fakeSha("ov");
  setLand(h, x, "success");
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.landWithdrawalsOverflow = [storedWithdrawal(x)];
  assert.equal((await h.store.save(BASE, seeded, version, "seed: hand edit")).ok, true);
  refuseWithdrawals(h, () => true);
  const tip = fakeSha("moved-tip-2");
  h.gh.branches.set(BASE, tip);
  h.clock.advance(10);
  await h.tick();
  let state = await h.state();
  assert.equal(state.paused?.reason, "error", "the full-list pause replaces it");
  assert.match(
    state.paused.detail,
    /^landWithdrawals is full \(0 of 20; landWithdrawalsOverflow holds 1 of 20;/
  );
  assert.match(state.paused.detail, /the base was also paused as base-red/);
  assert.match(
    state.history.findLast((e) => e.type === "error").detail,
    /the base-red pause was replaced/
  );
  assert.equal(state.inFlight, null, "nothing composed");
  assert.ok(!types(state).includes("resumed"));
  h.gh.writeError = null; // this tick writes the overflow
  h.clock.advance(5);
  await h.tick();
  state = await h.state();
  assert.equal("landWithdrawalsOverflow" in state, false);
  assert.equal(state.paused?.reason, "error", "draining before the probe does not lift the pause");
  h.clock.advance(5);
  await h.tick();
  state = await h.state();
  assert.equal(state.paused, null, "the probe lifts the pause once the overflow is written");
  assert.match(
    state.history.findLast((event) => event.type === "resumed").detail,
    /^auto: withdrawals-empty/
  );
});

// Re-aimed by the final fix wave (T13b-b): the base-red pause loaded with overflow entries becomes
// the full-list pause before the repair lane runs, so the repair is not landed.
test("Y2: a repair in flight under a base-red pause loaded with overflow entries is not landed: the pause becomes the full-list pause", async () => {
  const h = createHarness({ mode: "live" });
  const { baseRepairLabel } = h.config.lanes;
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.equal(f.lane, "base-repair");
  const x = fakeSha("ov-repair");
  setLand(h, x, "success");
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.landWithdrawalsOverflow = [storedWithdrawal(x)];
  assert.equal((await h.store.save(BASE, seeded, version, "seed: hand edit")).ok, true);
  refuseWithdrawals(h, (sha) => sha === x);
  h.runCi(f.candidateSha);
  const tip = h.gh.branches.get(BASE);
  h.clock.advance(10);
  await h.tick();
  const state = await h.state();
  assert.equal(state.paused?.reason, "error", "the full-list pause");
  assert.ok(!types(state).includes("land-blessed"), "nothing blessed");
  assert.ok(!types(state).includes("landed"), "the repair is not landed");
  assert.equal(h.gh.branches.get(BASE), tip);
  assert.ok(!types(state).includes("resumed"));
  assert.equal(state.inFlight?.batchId, f.batchId, "left in flight, not processed");
});

test("Y3: a landing error the client marked as a rate limit is never an auth failure, whatever its text", async () => {
  const h = createHarness({ mode: "live", landing: "squash-api", actor: "owner" });
  await greenBatch(h, [1]);
  h.world.landError = Object.assign(
    new Error(
      "PUT /repos/acme/widgets/pulls/1/merge → 403: retry after 120 s (over the 30000 ms retry " +
        "cap): You have triggered an abuse detection mechanism."
    ),
    { name: "GitHubError", status: 403, rateLimited: true }
  );
  await failingTick(h, /abuse detection/);
  const state = await h.state();
  assert.equal(state.paused, null, "no auth-failed pause");
  assert.equal(state.inFlight.landAttempts, 1, "retried like any landing without a verdict");
  assert.ok(!state.history.some((e) => /OMNI_QUEUE_LAND_TOKEN/.test(e.detail ?? "")));
});

test("Y3: a refused comment on the replaced base-red issue does not fail the tick: one note, the full-list pause saved", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const { baseRepairLabel } = h.config.lanes;
  h.gh.issues.push({
    number: 321,
    title: baseRedTitle(BASE),
    body: "",
    labels: ["base-red"],
    state: "open",
  });
  await baseRedPause(h, [1, 2]);
  h.addPr(3);
  h.addLane(3, baseRepairLabel);
  h.world.repairs.add(3);
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  const old = Array.from({ length: 20 }, (_, i) => fakeSha(`old-${i}`));
  for (const sha of old) setLand(h, sha, "success");
  await storeWithdrawals(
    h,
    old.map((sha) => storedWithdrawal(sha))
  );
  h.world.baseMovesOnLand = fakeSha("manual-merge");
  h.gh.writeError = (method, args) =>
    method === "commentOnce" && args[0] === 321
      ? Object.assign(new Error("POST /repos/acme/widgets/issues/321/comments → 410: Gone"), {
          status: 410,
        })
      : method === "createCommitStatus" && args[1].state === "failure"
        ? refusedStatus()
        : null;
  const result = await h.tick();
  const state = await h.state();
  assert.equal(state.paused.reason, "error", "the full-list pause is saved");
  assert.match(state.paused.detail, /^landWithdrawals is full/);
  const notes = result.decisions.filter((d) => d.includes("#321") && d.includes("410: Gone"));
  assert.equal(notes.length, 1, result.decisions.join("\n"));
  assert.equal(
    (h.gh.comments.get(321) ?? []).filter((c) =>
      /resumes automatically after both withdrawal lists are empty/.test(c.body)
    ).length,
    0
  );
  assert.match(state.paused.detail, /the base was also paused as base-red \(issue #321\)/);
});

test("Y3: a base-red pause replaced by the full-list pause keeps its issue number in the detail", () => {
  const sha = fakeSha("refused");
  const base = (issue) => ({
    ...initialState(BASE),
    paused: {
      reason: "base-red",
      since: "2026-11-13T11:00:00.000Z",
      baseSha: fakeSha("red-tip"),
      detail: "base is red on Unit 2/8",
      issue,
    },
  });
  const options = { at: "2026-11-13T12:00:00.000Z", statusContext: "omni-queue/land" };
  const refusals = [{ sha, batchId: "b9", list: "landWithdrawalsOverflow" }];
  let state = recordFullWithdrawals(base(321), refusals, options);
  assert.equal(state.paused.reason, "error");
  assert.equal(state.paused.issue, null, "no new field: the number is in the text");
  assert.ok(
    state.paused.detail.endsWith(
      "; the base was also paused as base-red (issue #321): base is red on Unit 2/8"
    ),
    state.paused.detail
  );
  state = recordFullWithdrawals(base(null), refusals, options);
  assert.ok(
    state.paused.detail.endsWith("; the base was also paused as base-red: base is red on Unit 2/8"),
    state.paused.detail
  );
});

test("Y3: an allowed resume names, in its resumed event, the commits kept nowhere it clears from the pause", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  const f = await keptNowhereFullListPause(h);
  h.gh.writeError = null; // GitHub accepts the App's writes again: this tick drains both lists
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.equal(state.paused, null);
  assert.equal(
    state.history.findLast((e) => e.type === "resumed").detail,
    "manual resume (was error); the pause it cleared named commits kept nowhere (both lists " +
      `full), check their omni-queue/land by hand: ${f.candidateSha} (${f.batchId})`
  );
});

test("Y3: a resume clearing more commits kept nowhere than an event detail holds names what fits, then how many more", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  const commits = Array.from({ length: 12 }, (_, i) => ({
    sha: fakeSha(`nowhere-${i}`),
    batchId: `b${i + 10}`,
  }));
  const { state: seeded, version } = await h.store.load(BASE);
  seeded.paused = {
    ...seeded.paused,
    detail: `incident; Kept nowhere (both lists full): ${commits
      .map((c) => `${c.sha} (${c.batchId})`)
      .join(", ")}`,
  };
  assert.equal((await h.store.save(BASE, seeded, version, "seed: names")).ok, true);
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.equal(state.paused, null);
  const { detail } = state.history.findLast((e) => e.type === "resumed");
  assert.ok(detail.length <= 500, String(detail.length));
  const shown = commits.filter((c) => detail.includes(`${c.sha} (${c.batchId})`)).length;
  assert.ok(shown >= 1 && shown < 12, String(shown));
  assert.ok(detail.endsWith(`, and ${12 - shown} more`), detail);
  assert.ok(detail.startsWith("manual resume (was manual); the pause it cleared named"), detail);
});

test("Y3: a resume of a pause that names no commit kept nowhere keeps the plain resumed detail", async () => {
  const h = createHarness({ mode: "live", actor: "owner" });
  await h.tick({ action: "pause", reason: "incident" });
  h.clock.advance(10);
  await h.tick({ action: "resume" });
  const state = await h.state();
  assert.equal(
    state.history.findLast((e) => e.type === "resumed").detail,
    "manual resume (was manual)"
  );
});

function assertAutoPause(h, state, probe, attempts, minutes) {
  assert.deepEqual(state.paused?.auto, {
    probe,
    attempts,
    nextProbeAt: new Date(Date.parse(h.clock.now()) + minutes * 60_000).toISOString(),
  });
}

function assertAutoResumed(state, probe) {
  assert.equal(state.paused, null);
  const resumed = state.history.findLast((event) => event.type === "resumed");
  assert.ok(resumed?.detail.startsWith(`auto: ${probe}`), resumed?.detail);
  assert.equal(state.history.at(-1).type, "batch-started");
  assert.ok(state.inFlight);
}

/** An early tick leaves the schedule alone, without extra operator-visible writes. */
async function waitForAutoProbe(h, minutes) {
  const before = await h.state();
  const writes = h.gh.writes.length;
  h.clock.advance(minutes);
  const result = await h.tick();
  assert.deepEqual(result.state.paused, before.paused);
  assert.deepEqual(result.state.inFlight, before.inFlight);
  assert.ok(result.decisions.some((line) => line.includes(before.paused.auto.nextProbeAt)));
  assert.deepEqual(
    h.gh.writes.slice(writes).filter(({ method }) => method !== "putFileContent"),
    []
  );
}

test("auto resume: exhausted ordinary infra retries wait, then compose in the due tick", async () => {
  const h = createHarness({ infraRetries: 0 });
  const first = await startBatch(h, [1]);
  h.runCi(first.candidateSha, { infra: true });
  const paused = await h.tick();
  assert.equal(paused.state.paused.reason, "infra");
  assert.ok(types(paused.state).includes("infra-paused"));
  assertAutoPause(h, paused.state, "retry", 1, 10);
  await waitForAutoProbe(h, 9);
  h.clock.advance(1);
  const { state } = await h.tick();
  assertAutoResumed(state, "retry");
  assert.notEqual(state.inFlight.batchId, first.batchId);

  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  const next = await startBatch(h, [2]);
  h.runCi(next.candidateSha, { infra: true });
  const second = (await h.tick()).state;
  assertAutoPause(h, second, "retry", 1, 10);
  assert.equal(second.paused.since, h.clock.now(), "landing ends the episode");
});

for (const actor of ["owner", "app"]) {
  test(`auto resume: land-credential checks the ${actor} client`, async () => {
    const h = createHarness({ actor });
    await greenBatch(h, [1]);
    h.world.landError = new Error("fatal: Authentication failed");
    const paused = (await h.tick()).state;
    assertAutoPause(h, paused, "land-credential", 1, 10);
    if (actor === "owner") {
      let attempted = 0;
      let restored = false;
      h.landGh.getBranchSha = async (branch) => {
        assert.equal(branch, BASE);
        attempted++;
        if (!restored) throw Object.assign(new Error("Bad credentials"), { status: 401 });
        return BASE0;
      };
      await waitForAutoProbe(h, 9);
      assert.equal(attempted, 0);
      for (const [minutes, attempts, next] of [
        [1, 2, 20],
        [20, 3, 40],
        [40, 4, 60],
        [60, 5, 60],
      ]) {
        h.clock.advance(minutes);
        const failed = (await h.tick()).state;
        assertAutoPause(h, failed, "land-credential", attempts, next);
        assert.equal(failed.paused.since, paused.paused.since);
        assert.equal(failed.inFlight, null);
        assert.equal(attempted, attempts - 1);
        assert.equal(statusCalls(h).length, 2, "the probe never blesses or withdraws");
      }
      restored = true;
      h.clock.advance(60);
    } else {
      const getBranchSha = h.gh.getBranchSha;
      let failing = true;
      h.gh.getBranchSha = async (branch) => {
        if (failing) {
          failing = false;
          assert.equal(branch, BASE);
          throw Object.assign(new Error("Bad credentials"), { status: 401 });
        }
        return getBranchSha(branch);
      };
      await waitForAutoProbe(h, 9);
      assert.equal(failing, true);
      h.clock.advance(1);
      const { state } = await h.tick();
      assertAutoPause(h, state, "land-credential", 2, 20);
      assert.equal(failing, false, "the probe ran with the App credential");
      h.clock.advance(20);
    }
    h.world.landError = null;
    assertAutoResumed((await h.tick()).state, "land-credential");
  });
}

test("auto resume: missing owner land token waits, backs off, then resumes once supplied", async () => {
  const h = createHarness({ actor: "owner", landToken: false });
  await greenBatch(h, [1]);
  const { state } = await h.tick();
  assertAutoPause(h, state, "land-token-present", 1, 10);
  await waitForAutoProbe(h, 9);
  h.clock.advance(1);
  const failed = (await h.tick()).state;
  assertAutoPause(h, failed, "land-token-present", 2, 20);
  assert.equal(failed.paused.since, state.paused.since);
  assert.deepEqual(statusCalls(h), []);
  h.deps.landGitFor = () => h.landGit;
  h.deps.landGh = h.landGh;
  h.clock.advance(20);
  assertAutoResumed((await h.tick()).state, "land-token-present");
});

test("auto resume: queue refs probe rechecks the rejected candidate ref and the state branch", async () => {
  const h = createHarness();
  const f = await greenBatch(h, [1]);
  h.unprotect(f.candidateRef, "update");
  const { state } = await h.tick();
  assertAutoPause(h, state, "queue-refs-protected", 1, 10);
  await waitForAutoProbe(h, 9);
  assert.deepEqual(rulesReads(h), [STATE_BRANCH, f.candidateRef]);
  h.clock.advance(1);
  const failed = (await h.tick()).state;
  assertAutoPause(h, failed, "queue-refs-protected", 2, 20);
  assert.equal(failed.paused.since, state.paused.since);
  assert.deepEqual(rulesReads(h), [STATE_BRANCH, f.candidateRef, STATE_BRANCH, f.candidateRef]);
  assert.deepEqual(statusCalls(h), []);
  h.gh.branchRules.delete(f.candidateRef);
  h.clock.advance(20);
  assertAutoResumed((await h.tick()).state, "queue-refs-protected");
});

test("auto resume: full withdrawals wait for both lists to drain after the current tick's retries", async () => {
  const h = createHarness({ actor: "owner" });
  const { old } = await fullListThenRefusedLanding(h);
  refuseWithdrawals(h, () => true);
  const { state } = await h.tick();
  h.addPr(2);
  assertAutoPause(h, state, "withdrawals-empty", 1, 10);
  await waitForAutoProbe(h, 9);
  h.clock.advance(1);
  refuseWithdrawals(h, (sha) => sha === old[0]);
  const failed = (await h.tick()).state;
  assertAutoPause(h, failed, "withdrawals-empty", 2, 20);
  assert.equal(failed.paused.since, state.paused.since);
  assert.deepEqual(overflowOf(failed), []);
  assert.deepEqual(
    failed.landWithdrawals.map((w) => w.sha),
    [old[0]]
  );
  assert.deepEqual(failed.inFlight, state.inFlight, "the candidate is left at testing");
  h.gh.writeError = null;
  h.runCi(state.inFlight.candidateSha);
  h.clock.advance(20);
  const resumed = (await h.tick()).state;
  assertAutoResumed(resumed, "withdrawals-empty");
  assert.deepEqual(nums(resumed.inFlight.prs), [2]);
  assert.equal(resumed.landWithdrawals, undefined);
  assert.equal(resumed.landWithdrawalsOverflow, undefined);
});

test("a manual pause replaces a scheduled auto pause and keeps both lanes stopped after it was due", async () => {
  const h = createHarness({ actor: "owner", landToken: false });
  await greenBatch(h, [1]);
  const paused = (await h.tick()).state;
  assertAutoPause(h, paused, "land-token-present", 1, 10);
  h.addPr(2);
  h.addLane(2, h.config.lanes.hotfixLabel);
  h.addPr(3);
  h.addLane(3, h.config.lanes.baseRepairLabel);
  await waitForAutoProbe(h, 9);
  const manual = (await h.tick({ action: "pause" })).state;
  assert.equal(manual.paused.reason, "manual");
  assert.equal(manual.paused.auto, undefined);
  h.deps.landGitFor = () => h.landGit;
  h.deps.landGh = h.landGh;
  h.clock.advance(20);
  const later = (await h.tick()).state;
  assert.deepEqual(later.paused, manual.paused);
  assert.equal(later.inFlight, null);
  assert.ok(!types(later).includes("resumed"));
});

function captureEpisodeEmails(h, send = () => ({ sent: true })) {
  const alerts = [];
  h.deps.sendAlert = async (alert) => {
    alerts.push(alert);
    return send();
  };
  return alerts;
}

test("episode email: a live error pause alerts once using the dashboard link", async () => {
  const h = createHarness({ mode: "live", actor: "owner", landToken: false });
  const alerts = captureEpisodeEmails(h);
  const batch = await greenBatch(h, [1]);
  const { state } = await h.tick();
  assert.equal(state.paused.reason, "error");
  assert.deepEqual(state.alertedEpisodes, [`pause:error:${state.paused.since}`]);
  assert.deepEqual(alerts, [
    {
      subject: `omni-queue on ${BASE}: error`,
      text:
        `omni-queue on ${BASE}: batch ${batch.batchId} hit a problem (error). ` +
        "This is the only alert for this episode. Details and next steps: " +
        `https://github.com/${h.deps.repository}/issues/1`,
      now: h.clock.now(),
    },
  ]);
  assert.deepEqual((await h.state()).alertedEpisodes, state.alertedEpisodes);
  await h.tick();
  assert.equal(alerts.length, 1);
});

test("episode email: a recurring auto pause reuses the alert until a manual resume", async () => {
  const h = createHarness({ mode: "live" });
  const alerts = captureEpisodeEmails(h);
  const failLanding = async () => {
    h.world.landError = new Error("fatal: Authentication failed");
    return (await h.tick()).state.paused;
  };
  await greenBatch(h, [1]);
  const first = await failLanding();

  h.clock.advance(10);
  const { state } = await h.tick();
  assertAutoResumed(state, "land-credential");
  h.runCi(state.inFlight.candidateSha);
  const recurring = await failLanding();
  assert.equal(recurring.since, first.since);
  assert.equal(alerts.length, 1);

  const resumed = (await h.tick({ action: "resume" })).state;
  assert.equal(resumed.paused, null);
  h.runCi(resumed.inFlight.candidateSha);
  const newPause = await failLanding();
  assert.notEqual(newPause.since, first.since);
  assert.equal(alerts.length, 2);
  assert.deepEqual((await h.state()).alertedEpisodes, [
    `pause:error:${first.since}`,
    `pause:error:${newPause.since}`,
  ]);
});

for (const [mode, action] of [
  ["live", "pause"],
  ["shadow", "tick"],
  ["live", "dry-run"],
]) {
  test(`episode email: ${mode} / ${action} sends nothing and keeps no alert key`, async () => {
    const h = createHarness({ mode, infraRetries: 0 });
    const alerts = captureEpisodeEmails(h);
    const batch = await startBatch(h, [1]);
    h.runCi(batch.candidateSha, { infra: true });
    const { state } = await h.tick({ action });
    assert.equal(state.paused.reason, action === "pause" ? "manual" : "infra");
    assert.deepEqual(alerts, []);
    assert.equal(state.alertedEpisodes, undefined);
  });
}

test("episode email: a failed send notes the failure, uses the run link and keeps only the latest 50 keys", async () => {
  const h = createHarness({ mode: "live", infraRetries: 0 });
  const alerts = captureEpisodeEmails(h, () => ({
    sent: false,
    reason: "failed",
    detail: "exit 67: denied",
  }));
  h.modules.dashboard.upsertDashboard = async () => {
    throw new Error("unavailable");
  };
  const batch = await startBatch(h, [1]);
  const { state: seeded, version } = await h.store.load(BASE);
  const oldKeys = Array.from({ length: 50 }, (_, i) => `parked:old${i}`);
  seeded.alertedEpisodes = oldKeys;
  assert.equal((await h.store.save(BASE, seeded, version, "test seed")).ok, true);

  h.runCi(batch.candidateSha, { infra: true });
  const { decisions, state } = await h.tick();
  assert.equal(state.paused.reason, "infra");
  assert.ok(
    decisions.some((line) => line.includes("alert email failed") && line.includes("exit 67"))
  );
  assert.deepEqual((await h.state()).alertedEpisodes, [
    ...oldKeys.slice(1),
    `pause:infra:${state.paused.since}`,
  ]);
  assert.ok(alerts[0].text.endsWith(h.deps.runUrl), alerts[0].text);
  await h.tick();
  assert.equal(alerts.length, 1);
});

test("episode email: a withdrawal that pauses the queue in the failed tick record alerts once", async () => {
  const h = createHarness({ mode: "live" });
  const alerts = captureEpisodeEmails(h);
  const batch = await greenBatch(h, [1]);
  await bothListsFull(h);
  await diedAfterBlessing(h, batch, [batch.candidateSha]);
  h.gh.getPull = brokenGetPull();
  refuseWithdrawals(h, () => true);
  await recordedFailingTick(h, /502/);

  const state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.equal(alerts.length, 1);
  assert.ok(alerts[0].text.endsWith(h.deps.runUrl), alerts[0].text);
  assert.deepEqual(state.alertedEpisodes, [`pause:error:${state.paused.since}`]);
  await failTick(h);
  assert.equal(alerts.length, 1);
});
