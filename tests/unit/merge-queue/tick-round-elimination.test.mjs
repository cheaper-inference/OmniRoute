// Culprit by elimination and suspect-first order in a bisection (config.parallel.elimination and
// config.parallel.suspectFirst, M6c). Seen live on b127 of 2026-11-30: the round (2, 3, 5) over
// six PRs said "no prefix green; the culprit is within #20885, #21696"; #20885 alone went green
// and landed (b136), and the queue still spent b137 (~12 min of CI) on #21696 alone to confirm
// what the two runs already proved. With elimination, a red that was deterministic (a check of
// config.deterministicChecks that failed in a step of its own, or a test confirmed by M11) plus
// green landings of every other PR of that red set, each on the tip the one before left, blame
// the PR left alone without a run. With suspectFirst, a known-red range of 2-3 PRs whose suspect
// (M14) is named tests the other PRs first, so the suspect falls out by elimination. Both off:
// today's history, cycles and runs.
import assert from "node:assert/strict";
import test from "node:test";
import {
  eliminates,
  proofAfterGreen,
  redProofOf,
  suspectLast,
} from "../../../scripts/merge-queue/bisect.mjs";
import {
  candidateRef,
  dropStaleParallelFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const LINT = "Lint";
const BOUNDARY = "Module Boundaries";
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const pr = (n) => ({ n, head: fakeSha(`head-${n}`), title: `t${n}`, author: "a", labeledAt: "x" });
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);
/** The PR sets the queue composed, in order (one entry per candidate pushed). */
const composed = (h) =>
  h.world.pushes.map(({ sha }) => h.world.compositions.get(sha).prs.join(","));

// b127: A = #21610 broke Lint, the pair #21696 / #21700 broke the module-boundary gate, #20885
// innocent; the others are innocents around them. The batch holds them in this order (labeled
// one minute apart), the order that gave the live rounds: 3 green, the culprit within #21610 and
// #20885, then (2, 3, 5) over the six left: the culprit within #20885, #21696.
const A = 21610;
const B = 21696;
const B2 = 21700;
const INNOCENT = 20885;
const B127 = {
  prs: [21501, 21502, 21503, A, INNOCENT, B, 21702, B2, 21704, 21705],
  culprits: [
    [A, LINT],
    [B, BOUNDARY],
    [B2, BOUNDARY],
  ],
};
const INNOCENTS = B127.prs.filter((n) => ![A, B, B2].includes(n));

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
 * A live harness on a green base, `prs` queued as one root batch, rounds of 3 prefixes.
 * `deterministic` = config.deterministicChecks; `options` = the M6c keys of config.parallel
 * (left out when undefined).
 */
async function queued(
  { prs, culprits },
  { elimination, suspectFirst, deterministic = [LINT, BOUNDARY] } = {}
) {
  const h = createHarness({ mode: "live" });
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  h.config.parallel = { prefixes: 3 };
  if (elimination !== undefined) h.config.parallel.elimination = elimination;
  if (suspectFirst !== undefined) h.config.parallel.suspectFirst = suspectFirst;
  h.config.deterministicChecks = deterministic;
  await greenBase(h);
  for (const [n, job] of culprits) {
    h.world.culprits.add(n);
    h.world.culpritChecks.set(n, job);
  }
  prs.forEach((n, i) => h.addPr(n, { minute: i + 1 }));
  return h;
}

/**
 * The suspects of the root batch's checks-red event, as attachSuspects records them (M14): the
 * job logs name `named` (job → PR). The fake GitHub serves no job log, so the tick computes none.
 */
async function nameSuspects(h, named) {
  const { state, version } = await h.store.load(BASE);
  const red = state.history.find((e) => e.type === "checks-red" && e.batchId === "b1");
  assert.ok(red, "the root batch is red");
  red.suspects = named.map(([job, n]) => ({ job, rule: "R2", prs: [n] }));
  assert.equal((await h.store.save(BASE, state, version, "seed: suspects")).ok, true);
}

/**
 * One CI cycle: the CI of everything in flight reports, then a tick. Every saved document is
 * valid, and every landing is a candidate whose own run was green and holds no culprit.
 */
async function step(h, { before: hook = null } = {}) {
  h.ranShas ??= new Set();
  const before = await h.state();
  const report = (sha, kind) => {
    if (h.ranShas.has(sha)) return;
    h.ranShas.add(sha);
    h.runCi(sha, { kind });
  };
  if (before.inFlight) report(before.inFlight.candidateSha, before.inFlight.kind);
  for (const p of before.round?.probes ?? []) report(p.candidateSha, "batch");
  hook?.(before);
  await h.tick();
  const after = await h.state();
  assert.deepEqual(validateState(after), [], "every saved document is valid");
  h.sawProof ||= JSON.stringify(after).includes('"redProof"');
  for (const land of h.world.lands) {
    const composition = h.world.compositions.get(land.candidateSha);
    assert.ok(h.ranShas.has(land.candidateSha), "landed a candidate whose CI never ran");
    assert.ok(
      !composition.prs.some((n) => h.world.culprits.has(n)),
      "landed a candidate holding a culprit"
    );
  }
  return after;
}

/**
 * Drive the queue to idle, one CI cycle per step: `cycles` = steps until every innocent landed,
 * `total` = steps until idle, `runs` = candidates pushed. `hook(state, i)` runs before each tick.
 */
async function measure(h, innocents, { suspects = null, hook = null } = {}) {
  let state = await step(h); // the root batch composed
  let total = 1;
  let cycles = null;
  for (let i = 0; i < 40 && (i === 0 || state.inFlight || state.round); i++) {
    state = await step(h, { before: hook ? (s) => hook(s, i) : null });
    if (i === 0 && suspects) await nameSuspects(h, suspects);
    total += 1;
    if (cycles === null && innocents.every((n) => merged(h).includes(n))) cycles = total;
  }
  return { h, state, cycles, total, runs: h.world.pushes.length };
}

const culpritsOf = (state) => ofType(state, "culprit-found").flatMap((e) => e.prs);
const eliminated = (state) =>
  ofType(state, "culprit-found")
    .filter((e) => /by elimination/.test(e.detail ?? ""))
    .flatMap((e) => e.prs);

const SUSPECTS = [
  [LINT, A],
  [BOUNDARY, B],
  [BOUNDARY, B2],
];

// ─────────────────────────────── pure functions ───────────────────────────────

const SHA_T = fakeSha("tip-T");
const red = {
  prs: [pr(1), pr(2), pr(3)],
  batchId: "b7",
  candidateSha: fakeSha("c7"),
  baseSha: SHA_T,
};

test("redProofOf: only a deterministic red is a proof", () => {
  assert.equal(redProofOf(red, []), null);
  assert.equal(redProofOf(red, undefined), null);
  assert.deepEqual(redProofOf(red, [LINT]), {
    prs: [1, 2, 3],
    batchId: "b7",
    sha: fakeSha("c7"),
    baseSha: SHA_T,
    checks: [LINT],
    tip: SHA_T,
    greens: [],
  });
});

test("eliminates: the other PRs landed green on the proof's chain, the tip it left", () => {
  const proof = redProofOf(red, [LINT]);
  const tip1 = fakeSha("tip-1");
  const tip2 = fakeSha("tip-2");
  const once = proofAfterGreen(proof, { batchId: "b8", prs: [pr(1)], baseSha: SHA_T }, tip1);
  assert.deepEqual(once.greens, [{ batchId: "b8", prs: [1] }]);
  assert.equal(once.tip, tip1);
  assert.equal(eliminates(once, pr(3), tip1), false, "#2 has not landed yet");
  const twice = proofAfterGreen(once, { batchId: "b9", prs: [pr(2)], baseSha: tip1 }, tip2);
  assert.equal(eliminates(twice, pr(3), tip2), true);
  assert.equal(eliminates(twice, pr(3), tip1), false, "the tip moved since the last landing");
  assert.equal(eliminates(twice, pr(2), tip2), false, "#2 landed green: never blamed");
  assert.equal(eliminates(twice, pr(4), tip2), false, "#4 is not in the red set");
  // a landing on another tip, or of a PR outside the red set, breaks the chain
  assert.equal(proofAfterGreen(once, { batchId: "b9", prs: [pr(2)], baseSha: SHA_T }, tip2), null);
  assert.equal(proofAfterGreen(once, { batchId: "b9", prs: [pr(9)], baseSha: tip1 }, tip2), null);
  // red alone: its own red prefix, on the same tip
  const alone = redProofOf({ ...red, prs: [pr(3)] }, [LINT]);
  assert.equal(eliminates(alone, pr(3), SHA_T), true);
  assert.equal(eliminates(null, pr(3), SHA_T), false);
});

test("suspectLast: the range's other PRs first, the suspect alone after them", () => {
  const bisect = {
    rootBatchId: "b1",
    segments: [[pr(1), pr(2), pr(3)], [pr(4)]],
    culprits: [],
    landed: [],
    steps: 3,
    knownRed: [1, 2, 3],
  };
  const ordered = suspectLast(bisect, pr(1));
  assert.deepEqual(ordered.segments.map(nums), [[2, 3], [1], [4]]);
  assert.equal("knownRed" in ordered, false, "the rest is not known red");
  assert.throws(() => suspectLast(bisect, pr(9)), /one PR of the range/);
});

// ─────────────────────────────── the b127 scenario ───────────────────────────────

test("b127 live: #20885 lands green, #21696 is the culprit by elimination, no run of its own", async () => {
  const { h, state } = await measure(await queued(B127, { elimination: true }), INNOCENTS);
  assert.ok(composed(h).includes(String(INNOCENT)), "#20885 alone ran (b136)");
  assert.ok(!composed(h).includes(String(B)), "#21696 alone never ran (b137 saved)");
  const found = ofType(state, "culprit-found").find((e) => e.prs[0] === B);
  assert.match(
    found.detail,
    /^Module Boundaries; by elimination: b\d+ \(#20885, #21696\) red on [0-9a-f]{12}, deterministic \(Module Boundaries\); every other PR landed green on that chain: b\d+ \(#20885\); #21696 on [0-9a-f]{12} rebuilds that set, no run of its own$/
  );
  const comment = h.gh.comments.get(B).at(-1).body;
  assert.match(comment, /- Found by elimination: /);
  assert.deepEqual(
    culpritsOf(state).sort((a, b) => a - b),
    [A, B, B2]
  );
  assert.ok(!h.gh.pulls.get(B).labels.includes(h.config.label), "#21696 dequeued");
});

test("b127 measured: elimination saves 2 cycles and 2 runs, suspect-first one more of each", async () => {
  const off = await measure(await queued(B127), INNOCENTS, { suspects: SUSPECTS });
  const elim = await measure(await queued(B127, { elimination: true }), INNOCENTS, {
    suspects: SUSPECTS,
  });
  const both = await measure(
    await queued(B127, { elimination: true, suspectFirst: true }),
    INNOCENTS,
    { suspects: SUSPECTS }
  );
  for (const { state } of [off, elim, both]) {
    assert.deepEqual(
      culpritsOf(state).sort((a, b) => a - b),
      [A, B, B2],
      "the same culprits"
    );
  }
  assert.deepEqual([off.cycles, off.runs, eliminated(off.state)], [12, 17, []]);
  assert.deepEqual([elim.cycles, elim.runs, eliminated(elim.state)], [10, 15, [B, B2]]);
  assert.deepEqual([both.cycles, both.runs, eliminated(both.state)], [9, 14, [A, B, B2]]);
  // suspect first: the range #21610, #20885 tests #20885 first, #21610 falls out by elimination
  assert.ok(
    ofType(both.state, "bisect-split").some(
      (e) =>
        e.detail ===
        "known red range of 2: #21610 named by the suspects; testing #20885 first, #21610 last"
    )
  );
  assert.ok(!composed(both.h).includes(String(A)), "#21610 alone never ran");
});

test("options off (and left out): the same history, cycles and runs as without the keys", async () => {
  const absent = await measure(await queued(B127), INNOCENTS, { suspects: SUSPECTS });
  const off = await measure(
    await queued(B127, { elimination: false, suspectFirst: false }),
    INNOCENTS,
    { suspects: SUSPECTS }
  );
  assert.deepEqual([off.cycles, off.total, off.runs], [absent.cycles, absent.total, absent.runs]);
  const shape = (state) => state.history.map((e) => [e.type, e.detail ?? null]);
  assert.deepEqual(shape(off.state), shape(absent.state));
  assert.deepEqual(composed(off.h), composed(absent.h));
  assert.equal(off.h.sawProof, false, "no proof is ever stored");
  assert.equal(absent.h.sawProof, false);
});

test("an unstable red (not deterministic) is no proof: the PR runs alone, as today", async () => {
  // the boundary gate is not in config.deterministicChecks: its red may be a flake
  const opts = { elimination: true, deterministic: [LINT] };
  const today = await measure(await queued(B127, { deterministic: [LINT] }), INNOCENTS);
  const on = await measure(await queued(B127, opts), INNOCENTS);
  assert.deepEqual(eliminated(on.state), []);
  assert.ok(composed(on.h).includes(String(B)), "#21696 alone ran");
  assert.ok(composed(on.h).includes(String(B2)), "#21700 alone ran");
  assert.deepEqual([on.cycles, on.runs], [today.cycles, today.runs]);
});

test("the tip moved between the red prefix and the green run: no elimination, the PR runs alone", async () => {
  const h = await queued(B127, { elimination: true });
  let moved = false;
  const { state } = await measure(h, INNOCENTS, {
    hook: (s) => {
      // #20885 alone is green: somebody merges into the base before it lands
      if (moved || nums(s.inFlight?.prs ?? []).join() !== String(INNOCENT)) return;
      moved = true;
      h.world.baseMovesOnLand = fakeSha("merged-by-another-path");
    },
  });
  assert.ok(moved, "the base moved while #20885 was in flight");
  assert.ok(!eliminated(state).includes(B), "#21696 not blamed by elimination");
  assert.ok(composed(h).includes(String(B)), "#21696 alone ran on the moved tip");
  assert.ok(culpritsOf(state).includes(B), "and was found by its own red run");
});

test("suspect-first without a suspect named in the range: today's order", async () => {
  const elim = await measure(await queued(B127, { elimination: true }), INNOCENTS);
  const unnamed = await measure(
    await queued(B127, { elimination: true, suspectFirst: true }),
    INNOCENTS
  );
  assert.deepEqual(composed(unnamed.h), composed(elim.h));
  assert.ok(!unnamed.state.history.some((e) => /named by the suspects/.test(e.detail ?? "")));
  // two PRs of the range named: no single suspect, today's order too
  const two = await measure(
    await queued(B127, { elimination: true, suspectFirst: true }),
    INNOCENTS,
    {
      suspects: [
        [LINT, A],
        [LINT, INNOCENT],
        [BOUNDARY, B],
        [BOUNDARY, B2],
      ],
    }
  );
  assert.ok(!two.state.history.some((e) => /named by the suspects/.test(e.detail ?? "")));
});

test("state: a malformed redProof is refused, and dropped on load", async () => {
  const h = await queued(B127, { elimination: true });
  await step(h);
  await step(h); // root red: a round, the root's proof on the round's bisection
  const state = await h.state();
  const proof = state.round.bisect.redProof;
  assert.equal(proof.batchId, "b1");
  assert.ok(proof.checks.includes(LINT), "the root batch failed Lint deterministically");
  assert.deepEqual(proof.greens, []);
  const bad = structuredClone(state);
  bad.round.bisect.redProof = { ...proof, checks: [] };
  assert.ok(validateState(bad).includes("round.bisect.redProof"));
  assert.ok(dropStaleParallelFields(bad).dropped.includes("round"));
  // the same mark on a candidate in flight: refused, and only the mark is dropped on load
  const flight = {
    ...structuredClone(state),
    round: null,
    inFlight: {
      batchId: "b9",
      kind: "batch",
      candidateRef: candidateRef(BASE, "b9", fakeSha("c9")),
      candidateSha: fakeSha("c9"),
      baseSha: BASE0,
      treeSha: null,
      prs: [pr(INNOCENT)],
      stage: "testing",
      startedAt: "2026-11-13T12:00:00.000Z",
      attempts: 0,
      bisect: {
        ...state.round.bisect,
        segments: [[pr(INNOCENT)]],
        redProof: { ...proof, tip: "x" },
      },
    },
  };
  assert.ok(validateState(flight).includes("inFlight.bisect.redProof"));
  const loaded = dropStaleParallelFields(flight);
  assert.deepEqual(loaded.dropped, ["inFlight.bisect.redProof"]);
  assert.equal(loaded.state.inFlight.bisect.redProof, undefined);
});
