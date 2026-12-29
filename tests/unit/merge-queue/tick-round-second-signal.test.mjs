// Second culprit signal of a parallel round (config.parallel.secondSignal, M6b). A round is
// decided by its first red prefix; a LARGER red prefix that failed a check the first red one ran
// and passed marks a second culprit between the two prefixes. With the option the range is kept
// as its own segment and, once the first culprit is out, is known red on the tip (a round narrows
// it at once) instead of being merged into the leftover and found red again by a run of its own.
// Nothing lands untested, a PR is blamed only after its own red run, and anything doubtful (a
// timeout, a check the first red prefix had not concluded) settles the round as without it.
// The scenario is b127 of 2026-11-30: 10 PRs, prefixes 3, 5, 8; culprit A in (3, 5] broke Lint,
// culprits B in (5, 8] broke the module-boundary gate; 5 and 8 were red, 3 green.
import assert from "node:assert/strict";
import test from "node:test";
import {
  advanceBisection,
  markSecondRed,
  secondSignal,
  withoutSecondRed,
} from "../../../scripts/merge-queue/bisect.mjs";
import {
  STATE_BRANCH,
  candidateRef,
  dropStaleParallelFields,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { serializeState } from "../../../scripts/merge-queue/state.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const LINT = "Lint";
const BOUNDARY = "Module Boundaries";
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const pr = (n) => ({ n, head: fakeSha(`head-${n}`), title: `t${n}`, author: "a", labeledAt: "x" });
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);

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
 * A live harness on a green base, `prs` queued as one root batch, rounds of 3 prefixes;
 * `culprits` maps each culprit to the job it breaks.
 */
async function queued(prs, culprits, { secondSignal: on, jobs = [] }) {
  const h = createHarness({ mode: "live" });
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  h.config.parallel = on === undefined ? { prefixes: 3 } : { prefixes: 3, secondSignal: on };
  await greenBase(h);
  for (const [n, job] of culprits) {
    h.world.culprits.add(n);
    h.world.culpritChecks.set(n, job);
  }
  // jobs reported on every composition and never failing on their own (see flakeOn)
  for (const [n, job] of jobs) h.world.culpritChecks.set(n, job);
  for (const n of prs) h.addPr(n);
  return h;
}

/** `names` fail (a flake) on the first composition whose PRs are exactly `prs`. */
function flakeOn(h, prs, names) {
  const runCi = h.runCi.bind(h);
  let done = false;
  h.runCi = (sha, opts) => {
    runCi(sha, opts);
    const composed = h.world.compositions.get(sha)?.prs ?? [];
    if (done || composed.join() !== prs.join()) return;
    done = true;
    for (const name of names) {
      h.gh.checkRuns.get(sha).findLast((r) => r.name === name).conclusion = "failure";
    }
  };
}

/**
 * One CI cycle: the CI of everything in flight reports (the candidate, or the round's prefixes
 * of sizes `only`, all when left out), then a tick. Every saved document is valid, and every
 * landing is a candidate whose own run was green.
 */
async function step(h, { only = null } = {}) {
  h.ranShas ??= new Set();
  const before = await h.state();
  const report = (sha, kind) => {
    if (h.ranShas.has(sha)) return;
    h.ranShas.add(sha);
    h.runCi(sha, { kind });
  };
  if (before.inFlight) report(before.inFlight.candidateSha, before.inFlight.kind);
  for (const p of before.round?.probes ?? []) {
    if (!only || only.includes(p.size)) report(p.candidateSha, "batch");
  }
  await h.tick();
  const after = await h.state();
  assert.deepEqual(validateState(after), [], "every saved document is valid");
  for (const land of h.world.lands) {
    const composition = h.world.compositions.get(land.candidateSha);
    assert.ok(h.ranShas.has(land.candidateSha), "landed a candidate whose CI never ran");
    assert.ok(
      !composition.prs.some((n) => h.world.culprits.has(n)),
      "landed a candidate holding a culprit"
    );
    const failed = (h.gh.checkRuns.get(land.candidateSha) ?? []).filter(
      (r) => r.conclusion === "failure"
    );
    assert.deepEqual(failed, [], "landed a candidate with a failed check");
  }
  return after;
}

/**
 * Drive the queue to idle, one CI cycle per step, and measure: `cycles` = the steps until every
 * innocent PR landed, `total` = the steps until the queue was idle, `runs` = candidates pushed.
 */
async function measure(h, innocents) {
  let state = await step(h); // the root batch composed
  let total = 1;
  let cycles = null;
  for (let i = 0; i < 40 && (i === 0 || state.inFlight || state.round); i++) {
    state = await step(h);
    total += 1;
    if (cycles === null && innocents.every((n) => merged(h).includes(n))) cycles = total;
  }
  return { state, cycles, total, runs: h.world.pushes.length };
}

const B127 = {
  prs: range(1, 10),
  culprits: [
    [4, LINT],
    [6, BOUNDARY],
    [8, BOUNDARY],
  ],
  innocents: [1, 2, 3, 5, 7, 9, 10],
};

// ─────────────────────────────── pure functions ───────────────────────────────

const probe = (size, status, failedChecks, passedChecks) => ({
  size,
  status,
  ...(failedChecks ? { failedChecks, passedChecks } : {}),
});

test("secondSignal: a larger red prefix failing a check the first red one passed", () => {
  const probes = [
    probe(3, "green"),
    probe(5, "red", [LINT], [BOUNDARY, "Unit Tests"]),
    probe(8, "red", [BOUNDARY, LINT], ["Unit Tests"]),
  ];
  assert.deepEqual(secondSignal(probes, 5), { size: 8, checks: [BOUNDARY] });
  // the same failures: one culprit explains both
  assert.equal(secondSignal([probes[0], probes[1], probe(8, "red", [LINT], [BOUNDARY])], 5), null);
  // the first red prefix had not concluded the check: doubtful
  assert.equal(secondSignal([probes[0], probe(5, "red", [LINT], []), probes[2]], 5), null);
  // a larger red prefix without readable checks (a timeout, an infrastructure failure): doubtful
  assert.equal(secondSignal([probes[0], probes[1], probe(8, "red")], 5), null);
  // the first red prefix without readable checks: nothing to compare with
  assert.equal(secondSignal([probes[0], probe(5, "red"), probes[2]], 5), null);
  // the larger prefix still testing or green: no signal
  assert.equal(secondSignal([probes[0], probes[1], probe(8, "testing")], 5), null);
  assert.equal(secondSignal([probes[0], probes[1], probe(8, "green")], 5), null);
  // the smallest larger prefix with a new check wins; a doubtful one before it stops the read
  const four = [
    probe(2, "red", [LINT], [BOUNDARY, "E2E"]),
    probe(4, "red", [LINT], [BOUNDARY, "E2E"]),
    probe(6, "red", [LINT, "E2E"], [BOUNDARY]),
    probe(8, "red", [LINT, BOUNDARY, "E2E"], []),
  ];
  assert.deepEqual(secondSignal(four, 2), { size: 6, checks: ["E2E"] });
  assert.equal(secondSignal([four[0], probe(4, "red"), four[2]], 2), null);
});

test("markSecondRed cuts the segment after the range; a culprit leaves it known red", () => {
  const bisect = {
    rootBatchId: "b1",
    segments: [[pr(1), pr(2), pr(3)], [pr(4), pr(5)], range(6, 10).map(pr)],
    culprits: [],
    landed: [],
    steps: 4,
    knownRed: [4, 5],
  };
  const marked = markSecondRed(bisect, [pr(6), pr(7), pr(8)]);
  assert.deepEqual(marked.segments.map(nums), [
    [1, 2, 3],
    [4, 5],
    [6, 7, 8],
    [9, 10],
  ]);
  assert.deepEqual(marked.secondRed, [6, 7, 8]);
  assert.equal(withoutSecondRed(marked).secondRed, undefined);
  assert.equal(withoutSecondRed(bisect), bisect, "no mark: the same object");

  // #4 red alone (the culprit): what is left up to #8 is known red, the rest one segment
  const atFour = {
    ...marked,
    segments: [[pr(4)], [pr(5)], [pr(6), pr(7), pr(8)], [pr(9), pr(10)]],
  };
  const after = advanceBisection(atFour, "red");
  assert.deepEqual(after.culprit, pr(4));
  assert.deepEqual(after.bisect.segments.map(nums), [
    [5, 6, 7, 8],
    [9, 10],
  ]);
  assert.deepEqual(after.bisect.knownRed, [5, 6, 7, 8]);
  assert.equal("secondRed" in after.bisect, false, "the mark is spent");

  // a PR of the range gone from the leftover: the signal no longer holds, one segment as today
  const lost = { ...atFour, segments: [[pr(4)], [pr(5)], [pr(6), pr(8)], [pr(9), pr(10)]] };
  const whole = advanceBisection(lost, "red");
  assert.deepEqual(whole.bisect.segments.map(nums), [[5, 6, 8, 9, 10]]);
  assert.equal("knownRed" in whole.bisect, false);
  assert.equal("secondRed" in whole.bisect, false);

  // without a mark the culprit path is today's (the leftover merged, the input's fields kept)
  const today = advanceBisection(withoutSecondRed(atFour), "red");
  assert.deepEqual(today.bisect.segments.map(nums), [[5, 6, 7, 8, 9, 10]]);
});

// ─────────────────────────────── the b127 scenario ───────────────────────────────

test("b127 timing: 5 and 8 red first, 3 green later; the range 6-8 is kept and marked", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  await step(h); // root batch composed
  let state = await step(h); // root red: a round of 3, 5, 8
  assert.deepEqual(
    state.round.probes.map((p) => p.size),
    [3, 5, 8]
  );
  state = await step(h, { only: [5, 8] }); // 11 min: 5 and 8 red, 3 still testing
  const [, five, eight] = state.round.probes;
  assert.deepEqual([five.status, five.failedChecks], ["red", [LINT]]);
  assert.ok(five.passedChecks.includes(BOUNDARY));
  assert.deepEqual([eight.status, eight.failedChecks], ["red", [LINT, BOUNDARY]]);
  state = await step(h); // 21 min: 3 green, the round is decided
  assert.deepEqual(merged(h), [1, 2, 3]);
  const split = ofType(state, "bisect-split").at(-1).detail;
  assert.match(split, /the culprit is within #4, #5/);
  assert.match(
    split,
    /a second culprit is within #6, #7, #8 \(failed only at prefix 8: Module Boundaries\)/
  );
  assert.deepEqual(state.inFlight.bisect.secondRed, [6, 7, 8]);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[4], [5], [6, 7, 8], [9, 10]]);
});

test("b127, all prefixes reporting at once: the larger red prefix is read once before it is abandoned", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  await step(h);
  await step(h);
  const state = await step(h); // 3 green, 5 red decides; 8 not read by the decision
  assert.match(
    ofType(state, "bisect-split").at(-1).detail,
    /a second culprit is within #6, #7, #8/
  );
  assert.deepEqual(state.abandoned?.map((a) => a.batchId).length, 1, "prefix 8 still abandoned");
});

test("b127 measured: with the option every innocent lands 2 CI cycles sooner, with 2 runs fewer", async () => {
  const off = await measure(await queued(B127.prs, B127.culprits, {}), B127.innocents);
  const on = await measure(
    await queued(B127.prs, B127.culprits, { secondSignal: true }),
    B127.innocents
  );
  for (const { state } of [off, on]) {
    assert.deepEqual(
      ofType(state, "culprit-found").flatMap((e) => e.prs),
      [4, 6, 8],
      "the same culprits, each after its own red run"
    );
  }
  // off: after #4, [5..10] runs red, a round over it, then #5 and #6 alone
  // on: after #4, [5..8] is known red, a round over it lands #5 and leaves #6 alone
  assert.deepEqual([off.cycles, off.runs], [12, 17]);
  assert.deepEqual([on.cycles, on.runs], [10, 15]);
});

test("option off (and left out): the same history, cycles and runs as without the key", async () => {
  const absent = await measure(await queued(B127.prs, B127.culprits, {}), B127.innocents);
  const off = await measure(
    await queued(B127.prs, B127.culprits, { secondSignal: false }),
    B127.innocents
  );
  assert.deepEqual([off.cycles, off.total, off.runs], [absent.cycles, absent.total, absent.runs]);
  const shape = (state) => state.history.map((e) => [e.type, e.detail ?? null]);
  assert.deepEqual(shape(off.state), shape(absent.state));
  assert.ok(!off.state.history.some((e) => /second culprit/.test(e.detail ?? "")));
});

test("one culprit only (the larger red prefix fails the same check): no signal, today's path", async () => {
  const culprits = [[4, LINT]];
  const innocents = B127.prs.filter((n) => n !== 4);
  const off = await measure(await queued(B127.prs, culprits, {}), innocents);
  const on = await measure(await queued(B127.prs, culprits, { secondSignal: true }), innocents);
  assert.deepEqual([on.cycles, on.total, on.runs], [off.cycles, off.total, off.runs]);
  assert.ok(!on.state.history.some((e) => /second culprit/.test(e.detail ?? "")));
});

test("two culprits breaking the same check: no signal (the jobs alone cannot tell them apart)", async () => {
  const culprits = [
    [4, LINT],
    [7, LINT],
  ];
  const innocents = B127.prs.filter((n) => n !== 4 && n !== 7);
  const off = await measure(await queued(B127.prs, culprits, {}), innocents);
  const on = await measure(await queued(B127.prs, culprits, { secondSignal: true }), innocents);
  assert.deepEqual([on.cycles, on.runs], [off.cycles, off.runs]);
});

test("the first red prefix had not concluded the check: read again at the decision", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  await step(h);
  let state = await step(h);
  const five = state.round.probes.find((p) => p.size === 5);
  state = await step(h, { only: [5, 8] });
  // when prefix 5 was read its boundary job was still running
  const boundary = h.gh.checkRuns.get(five.candidateSha).find((r) => r.name === BOUNDARY);
  Object.assign(boundary, { status: "in_progress", conclusion: null, completedAt: null });
  const { state: stored, version } = await h.store.load(BASE);
  const p5 = stored.round.probes.find((p) => p.size === 5);
  p5.passedChecks = p5.passedChecks.filter((n) => n !== BOUNDARY);
  assert.equal((await h.store.save(BASE, stored, version, "boundary unread")).ok, true);
  // it concludes before the decision: success, so the signal holds
  Object.assign(boundary, {
    status: "completed",
    conclusion: "success",
    completedAt: boundary.startedAt,
  });
  state = await step(h);
  assert.deepEqual(state.inFlight.bisect.secondRed, [6, 7, 8]);
});

test("the check still running in the first red prefix at the decision: doubtful, today's path", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  await step(h);
  let state = await step(h);
  const five = state.round.probes.find((p) => p.size === 5);
  state = await step(h, { only: [5, 8] });
  const boundary = h.gh.checkRuns.get(five.candidateSha).find((r) => r.name === BOUNDARY);
  Object.assign(boundary, { status: "in_progress", conclusion: null, completedAt: null });
  const { state: stored, version } = await h.store.load(BASE);
  const p5 = stored.round.probes.find((p) => p.size === 5);
  p5.passedChecks = p5.passedChecks.filter((n) => n !== BOUNDARY);
  assert.equal((await h.store.save(BASE, stored, version, "boundary unread")).ok, true);
  state = await step(h);
  assert.equal(state.inFlight.bisect.secondRed, undefined);
  assert.ok(!ofType(state, "bisect-split").at(-1).detail.includes("second culprit"));
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[4], [5], [6, 7, 8, 9, 10]]);
});

test("a wrong signal (6-8 green once #4 is out) costs runs, never lands untested or blames", async () => {
  // #6 breaks the boundary gate only together with #4 (an interaction): prefix 8 fails it, prefix
  // 5 passes it, so 6-8 is marked; once #4 is out the range is green on the new tip
  const h = await queued(B127.prs, [[4, LINT]], { secondSignal: true });
  h.world.interactions.push([4, 6]);
  h.world.culpritChecks.set(6, BOUNDARY);
  const runCi = h.runCi.bind(h);
  h.runCi = (sha, opts) => {
    runCi(sha, opts);
    const prs = h.world.compositions.get(sha)?.prs ?? [];
    const run = h.gh.checkRuns.get(sha).findLast((r) => r.name === BOUNDARY);
    if (prs.includes(4) && prs.includes(6)) run.conclusion = "failure";
  };
  const innocents = B127.prs.filter((n) => n !== 4);
  const { state } = await measure(h, innocents);
  assert.ok(
    ofType(state, "bisect-split").some((e) =>
      /a second culprit is within #6, #7, #8/.test(e.detail)
    ),
    "the signal was read"
  );
  assert.deepEqual(
    ofType(state, "culprit-found").flatMap((e) => e.prs),
    [4],
    "only the PR red on its own run is blamed"
  );
  assert.deepEqual(merged(h), innocents);
});

test("a withdrawal that merges the pending segments spends the mark", async () => {
  // A = #5 this time: #4 runs alone first and is green
  const culprits = [
    [5, LINT],
    [6, BOUNDARY],
    [8, BOUNDARY],
  ];
  const h = await queued(B127.prs, culprits, { secondSignal: true });
  await step(h);
  await step(h);
  let state = await step(h);
  assert.deepEqual(state.inFlight.bisect.secondRed, [6, 7, 8]);
  assert.deepEqual(nums(state.inFlight.prs), [4]);
  h.gh.pulls.get(5).labels = []; // #5's author takes it out while #4 runs
  state = await step(h); // #4 lands; [5] lost its PR: the pending segments merge into one
  assert.deepEqual(nums(state.inFlight.prs), [6, 7, 8, 9, 10]);
  assert.equal(state.inFlight.bisect.secondRed, undefined);
  assert.equal(state.inFlight.bisect.knownRed, undefined);
});

test("the range comes up whole without a culprit before it (prefix 5 red by a flake): known red", async () => {
  // prefix 5 fails Lint once (a flake), #6 and #8 break the boundary gate: no culprit in 4-5,
  // and 6-8 is the next segment, known red at once
  const culprits = [
    [6, BOUNDARY],
    [8, BOUNDARY],
  ];
  const h = await queued(B127.prs, culprits, { secondSignal: true, jobs: [[999, LINT]] });
  flakeOn(h, range(1, 5), [LINT]);
  await step(h);
  await step(h);
  let state = await step(h);
  assert.deepEqual(state.inFlight.bisect.secondRed, [6, 7, 8]);
  let round = null;
  for (let i = 0; i < 40 && (state.inFlight || state.round); i++) {
    state = await step(h);
    round ??= state.round && nums(state.round.segment).join() === "6,7,8" ? state.round : null;
  }
  assert.ok(round, "6-8 narrowed by a round, without a run of its own first");
  assert.ok(
    !h.world.pushes.some((p) => h.world.compositions.get(p.sha)?.prs.join() === "6,7,8"),
    "6-8 never composed whole"
  );
  assert.deepEqual(
    ofType(state, "culprit-found").flatMap((e) => e.prs),
    [6, 8]
  );
  for (const e of ofType(state, "culprit-found")) {
    assert.deepEqual(h.world.compositions.get(e.sha).prs, e.prs, "blamed on its own run");
  }
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 7, 9, 10]);
});

test("a segment holding only part of the range spends the mark (#7 held while 4-5 run)", async () => {
  const culprits = [
    [6, BOUNDARY],
    [8, BOUNDARY],
  ];
  const h = await queued(B127.prs, culprits, { secondSignal: true, jobs: [[999, LINT]] });
  flakeOn(h, range(1, 5), [LINT]);
  await step(h);
  await step(h);
  let state = await step(h);
  assert.deepEqual(state.inFlight.bisect.secondRed, [6, 7, 8]);
  h.gh.pulls.get(7).labels.push("hold");
  let spent = null;
  for (let i = 0; i < 40 && (state.inFlight || state.round); i++) {
    state = await step(h);
    if (spent === null && state.inFlight && nums(state.inFlight.prs).join() === "6,8") {
      spent = state.inFlight.bisect;
    }
  }
  assert.ok(spent, "6 and 8 composed together: the held #7 left the range");
  assert.equal(spent.secondRed, undefined, "the mark is spent");
  assert.equal(spent.knownRed, undefined, "6, 8 gets a run of its own");
  assert.deepEqual(
    ofType(state, "culprit-found").flatMap((e) => e.prs),
    [6, 8]
  );
  assert.deepEqual(merged(h), [1, 2, 3, 4, 5, 9, 10]);
});

test("a larger prefix red only by cancelled jobs (no plain failure) stores no checks: no signal", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  const runCi = h.runCi.bind(h);
  h.runCi = (sha, opts) => {
    runCi(sha, opts);
    if ((h.world.compositions.get(sha)?.prs ?? []).join() !== range(1, 8).join()) return;
    for (const r of h.gh.checkRuns.get(sha))
      if (r.conclusion === "failure") r.conclusion = "cancelled";
  };
  await step(h);
  await step(h);
  let state = await step(h, { only: [5, 8] });
  const eight = state.round.probes.find((p) => p.size === 8);
  assert.equal(eight.status, "red");
  assert.equal("failedChecks" in eight, false);
  assert.equal("passedChecks" in eight, false);
  state = await step(h);
  assert.equal(state.inFlight.bisect.secondRed, undefined);
  assert.deepEqual(state.inFlight.bisect.segments.map(nums), [[4], [5], [6, 7, 8, 9, 10]]);
});

test("a probe with failedChecks but no passedChecks is refused, and dropped on load: no stall", async () => {
  const h = await queued(B127.prs, B127.culprits, { secondSignal: true });
  await step(h);
  await step(h);
  await step(h, { only: [5, 8] });
  const { state, version } = await h.store.load(BASE);
  const five = state.round.probes.findIndex((p) => p.size === 5);
  delete state.round.probes[five].passedChecks;
  assert.ok(
    validateState(state).includes(
      `round.probes[${five}].checks: failedChecks and passedChecks go together`
    )
  );
  // stored raw (past the validation), as an older or hand-edited engine could leave it
  const result = await h.gh.putFileContent(stateFilePath(BASE), {
    branch: STATE_BRANCH,
    message: "hand edit",
    content: serializeState(state),
    sha: version,
  });
  assert.ok(result?.ok, "stored");
  const after = await step(h);
  assert.equal(after.round, undefined, "the round is dropped, not thrown on");
  const final = await measure(h, []);
  assert.equal(final.state.inFlight, null);
  assert.equal(final.state.round, undefined);
});

test("state: secondRed and the probes' check names are validated; a malformed mark is dropped on load", () => {
  const f = {
    batchId: "b2",
    kind: "batch",
    candidateRef: candidateRef(BASE, "b2", fakeSha("c")),
    candidateSha: fakeSha("c"),
    baseSha: BASE0,
    treeSha: null,
    prs: [pr(4)],
    stage: "testing",
    startedAt: "2026-11-13T12:30:00.000Z",
    attempts: 0,
    bisect: {
      rootBatchId: "b1",
      segments: [[pr(4)], [pr(6)]],
      culprits: [],
      landed: [],
      steps: 2,
      secondRed: ["x"],
    },
  };
  const { state, dropped } = dropStaleParallelFields({ inFlight: f });
  assert.deepEqual(dropped, ["inFlight.bisect.secondRed"]);
  assert.equal("secondRed" in state.inFlight.bisect, false);
  assert.ok(validateState({ inFlight: f }).includes("inFlight.bisect.secondRed"));
});
