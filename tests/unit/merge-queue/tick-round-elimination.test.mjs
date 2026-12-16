// Culprit by elimination and suspect-first order in a bisection (config.parallel.elimination and
// config.parallel.suspectFirst, M6c). Seen live on b127 of 2026-11-30: the round (2, 3, 5) over
// six PRs said "no prefix green; the culprit is within #20885, #21696"; #20885 alone went green
// and landed (b136), and the queue still spent b137 (~12 min of CI) on #21696 alone. With
// elimination, a red that was deterministic (a check of
// config.deterministicChecks that failed in a step of its own; never a test M11 saw fail twice,
// whose two runs shared one runner) plus green landings of every other PR of that red set, each on
// the tip the one before left, blame the PR left alone if they rebuild the original order. With
// suspectFirst, a known-red range of 2-3 PRs whose suspect (M14) is named tests the other PRs first.
// A suspect moved out of its original order gets its own run. Both off: unchanged history, cycles
// and runs.
import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import {
  eliminates,
  proofAfterGreen,
  redProofOf,
  suspectLast,
} from "../../../scripts/merge-queue/bisect.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  candidateRef,
  dropStaleParallelFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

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
  { elimination, suspectFirst, deterministic = [LINT, BOUNDARY], mode = "live" } = {}
) {
  const h = createHarness({ mode });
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

// Job-log reads carry a fresh abort signal and a timeout computed from the current clock.
function readSequence(reads) {
  const stable = reads.map(({ method, args }) => [
    method,
    method === "readJobLogTail" ? args.slice(0, 1) : args,
  ]);
  return createHash("sha256").update(JSON.stringify(stable)).digest("hex");
}

const SUSPECTS = [
  [LINT, A],
  [BOUNDARY, B],
  [BOUNDARY, B2],
];

// The three green prefixes end at #6, #9 and #12. The root's suspects are available when the
// round narrows the known-red range to [#1, #2, #3].
const LEADING_PRS = [4, 5, 6, 7, 8, 9, 10, 11, 12];
const ORDER_BATCH = [...LEADING_PRS, 1, 2, 3];
const ORDER_PROBES = [ORDER_BATCH.join(), ...[3, 6, 9].map((n) => LEADING_PRS.slice(0, n).join())];

test("suspect-first: a middle suspect that passes in the new order runs alone and lands", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [] },
    { elimination: true, suspectFirst: true }
  );
  const checkFile = "tests/unit/order-dependent.test.ts";
  h.gh.files.set(2, [checkFile]);
  h.world.culpritChecks.set(2, LINT);
  const runCi = h.runCi;
  h.runCi = (sha, options) => {
    const order = [];
    for (let c = h.world.compositions.get(sha); c; c = h.world.compositions.get(c.baseSha)) {
      order.unshift(...c.prs);
    }
    // #1 and #3 set x to 1, #2 resets it to 0 and adds a check for x = 0.
    const edits = order.filter((n) => n <= 3);
    if (edits.includes(2) && edits.at(-1) !== 2) h.world.culprits.add(2);
    try {
      runCi(sha, options);
      if (h.world.culprits.has(2)) {
        const job = h.gh.checkRuns.get(sha).find((run) => run.name === LINT);
        h.gh.jobLogs.set(job.id, `test at ${checkFile}:1:1\n✖ ${checkFile} (12ms)`);
      }
    } finally {
      h.world.culprits.delete(2);
    }
  };

  const { state } = await measure(h, ORDER_BATCH);
  assert.ok(
    ofType(state, "bisect-split").some((e) =>
      e.detail?.includes("known red range of 3: #2 named by the suspects; testing #1, #3 first")
    ),
    ofType(state, "bisect-split")
      .map((e) => e.detail)
      .join("\n")
  );
  assert.deepEqual(
    {
      composed: composed(h),
      eliminated: eliminated(state),
      merged: merged(h),
    },
    { composed: [...ORDER_PROBES, "1,3", "2"], eliminated: [], merged: [1, 2, 3, ...LEADING_PRS] }
  );
  assert.deepEqual(culpritsOf(state), []);
});

test("suspect-first: a middle suspect that fails alone is blamed by its own run", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [[2, LINT]] },
    { elimination: true, suspectFirst: true }
  );
  const tick = h.tick;
  const { removeLabel } = h.gh;
  const decisions = [];
  let lastReadBeforeRemoval;
  let culpritTickReads;
  let readStart;
  h.tick = async () => {
    readStart = h.gh.reads.length;
    const result = await tick();
    decisions.push(...result.decisions);
    return result;
  };
  h.gh.removeLabel = (n, label) => {
    if (n === 2 && label === h.config.label) {
      lastReadBeforeRemoval = h.gh.reads.at(-1);
      culpritTickReads = h.gh.reads.slice(readStart);
    }
    return removeLabel(n, label);
  };

  const { state } = await measure(h, [1, 3, ...LEADING_PRS], { suspects: [[LINT, 2]] });
  assert.deepEqual(composed(h), [...ORDER_PROBES, "1,3", "2"]);
  assert.deepEqual(merged(h), [1, 3, ...LEADING_PRS]);
  assert.deepEqual(eliminated(state), []);
  assert.deepEqual(culpritsOf(state), [2]);
  assert.equal(ofType(state, "culprit-found")[0].sha, h.world.pushes.at(-1).sha);
  assert.ok(!h.gh.pulls.get(2).labels.includes(h.config.label), "#2 dequeued");
  assert.deepEqual(lastReadBeforeRemoval, { method: "getPull", args: [2] });
  // Reads recorded before removal at 366f4f021531, including the red candidate's CI reads.
  const { ref, sha } = h.world.pushes.at(-1);
  assert.deepEqual(culpritTickReads, [
    { method: "getFileContent", args: ["state/release-v9.9.9.json", "omni-queue-state"] },
    { method: "listCheckRuns", args: [sha] },
    { method: "listWorkflowRuns", args: [{ branch: ref, headSha: sha, event: "push" }] },
    { method: "listWorkflowRunJobs", args: [32] },
    { method: "listCheckRunAnnotations", args: [33] },
    { method: "listCheckRunAnnotations", args: [36] },
    { method: "getPull", args: [2] },
  ]);
  assert.match(
    decisions.join("\n"),
    /#2: no culprit by elimination \(b1 red on [0-9a-f]{12}, tip now [0-9a-f]{12}, green landings followed by the remaining PR are in a different order than the red set\): continuing on the ordinary bisection path/
  );
});

test("b127: the order note describes the ordinary path when the head moves before fetching", async () => {
  const h = await queued(B127, { elimination: true, suspectFirst: true });
  const { fetchInputs } = h.modules.compose;
  const { tick } = h;
  const decisions = [];
  let readsThroughFetch;
  let readStart;
  h.tick = async () => {
    readStart = h.gh.reads.length;
    const result = await tick();
    decisions.push(...result.decisions);
    return result;
  };
  h.modules.compose.fetchInputs = (input) => {
    if (nums(input.prs).join() === String(A)) {
      readsThroughFetch = h.gh.reads.slice(readStart);
      h.gh.pulls.get(A).headSha = fakeSha("pushed-before-fetch");
    }
    return fetchInputs(input);
  };

  const { state } = await measure(h, INNOCENTS, { suspects: SUSPECTS });
  assert.ok(readsThroughFetch, "#21610 reached the ordinary composition path");
  assert.ok(
    !ofType(state, "batch-started").some((event) => event.batchId === "b6"),
    "the moved head left no candidate for b6"
  );
  assert.equal(
    readsThroughFetch.filter(({ method, args }) => method === "getBranchSha" && args[0] === BASE)
      .length,
    1,
    "order mismatch does not reread the tip before the ordinary path"
  );
  assert.equal(
    readsThroughFetch.filter((r) => r.method === "getEliminationSnapshot").length,
    0,
    "an order mismatch does not issue the combined read"
  );
  assert.match(
    decisions.join("\n"),
    /#21610: no culprit by elimination \([^\n]+different order than the red set\): continuing on the ordinary bisection path/
  );
});

test("suspect-first: a suspect already last is eliminated without its own run", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true }
  );

  const { state } = await measure(h, [1, 2, ...LEADING_PRS], { suspects: [[LINT, 3]] });
  assert.ok(
    ofType(state, "bisect-split").some(
      (e) =>
        e.detail === "known red range of 3: #3 named by the suspects; testing #1, #2 first, #3 last"
    )
  );
  assert.deepEqual(composed(h), [...ORDER_PROBES, "1,2"]);
  assert.deepEqual(merged(h), [1, 2, ...LEADING_PRS]);
  assert.deepEqual(eliminated(state), [3]);
  assert.deepEqual(culpritsOf(state), [3]);
  assert.ok(!h.gh.pulls.get(3).labels.includes(h.config.label), "#3 dequeued");
});

test("live elimination reads the tip, then the tip and PR together, then removes the label", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true }
  );
  let beforeRemoval;
  const { removeLabel } = h.gh;
  h.gh.removeLabel = (n, label) => {
    if (n === 3 && label === h.config.label) beforeRemoval = [...h.gh.reads];
    return removeLabel(n, label);
  };

  const { state } = await measure(h, [1, 2, ...LEADING_PRS], { suspects: [[LINT, 3]] });
  assert.deepEqual(eliminated(state), [3]);
  const lastHeadRead = beforeRemoval.findLastIndex(
    ({ method, args }) => method === "getEliminationSnapshot" && args[1] === 3
  );
  assert.ok(lastHeadRead >= 0, "the culprit head was rechecked");
  assert.deepEqual(beforeRemoval.slice(lastHeadRead - 1), [
    { method: "getBranchSha", args: [BASE] },
    { method: "getEliminationSnapshot", args: [BASE, 3] },
  ]);
});

// The one read that returns the tip and pull request #3 together, after #1 and #2 have landed.
// `mutate` runs inside that read, before the answer is taken, and may throw. Returning null
// makes the answer's tip missing without moving the branch.
function onCombinedEliminationRead(h, mutate) {
  const { getEliminationSnapshot } = h.gh;
  let injected = false;
  h.gh.getEliminationSnapshot = (branch, n) => {
    if (
      !injected &&
      branch === BASE &&
      n === 3 &&
      h.gh.pulls.get(1).merged &&
      h.gh.pulls.get(2).merged
    ) {
      injected = true;
      const observed = mutate(h.gh.branches.get(BASE));
      if (observed === null) {
        const pull = h.gh.pulls.get(n);
        h.gh.reads.push({ method: "getEliminationSnapshot", args: [branch, n] });
        return {
          tip: null,
          headSha: pull.headSha,
          state: pull.state,
          baseRef: pull.baseRef,
        };
      }
    }
    return getEliminationSnapshot(branch, n);
  };
}

// The first tip read of the elimination, the one that checks the chain. A change here is
// visible to that check, before the combined read.
function onFirstEliminationTipRead(h, onRead) {
  const { getBranchSha } = h.gh;
  let injected = false;
  h.gh.getBranchSha = (branch) => {
    if (branch === BASE && h.gh.pulls.get(1).merged && h.gh.pulls.get(2).merged && !injected) {
      injected = true;
      onRead(h.gh.branches.get(BASE));
    }
    return getBranchSha(branch);
  };
}

test("a head push during the final tip read takes the existing head-moved path and keeps the label", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true }
  );
  const pull = h.gh.pulls.get(3);
  const newHead = fakeSha("new-head-for-3");
  onCombinedEliminationRead(h, () => {
    pull.headSha = newHead;
  });

  await step(h);
  let state = await step(h);
  await nameSuspects(h, [[LINT, 3]]);
  // Stop at the tick that sees the push. The new head may get its own run after that.
  for (let i = 0; i < 40 && pull.headSha !== newHead && (state.inFlight || state.round); i++) {
    state = await step(h);
  }
  assert.equal(pull.headSha, newHead, "#3's head changed during the final tip read");
  assert.ok(pull.labels.includes(h.config.label), "the new head keeps the queue label");
  assert.ok(!h.writesOf("removeLabel").some(({ args }) => args[0] === 3));
  assert.ok(
    ofType(state, "culprit-found").some(
      (e) =>
        e.prs.includes(3) && e.detail.endsWith(`head moved to ${newHead.slice(0, 12)}, label kept`)
    )
  );
  const snap = h.gh.reads.findLastIndex(
    (r) => r.method === "getEliminationSnapshot" && r.args[1] === 3
  );
  assert.deepEqual(h.gh.reads.slice(snap - 1, snap + 1), [
    { method: "getBranchSha", args: [BASE] },
    { method: "getEliminationSnapshot", args: [BASE, 3] },
  ]);
  // The label stays, so the same tick's queue snapshot still reads #3. That read is the
  // snapshot (listOpenPulls first), not a second pull read inside the removal decision.
  assert.equal(h.gh.reads[snap + 1]?.method, "listOpenPulls");
});

for (const [when, inject] of [
  ["combined read", onCombinedEliminationRead],
  ["first tip read", onFirstEliminationTipRead],
]) {
  test(`a base advance during the ${when} keeps the PR queued for its ordinary run`, async () => {
    const h = await queued(
      { prs: ORDER_BATCH, culprits: [[3, LINT]] },
      { elimination: true, suspectFirst: true }
    );
    const externalTip = fakeSha("base-with-fix-for-3");
    const { tick } = h;
    const decisions = [];
    let proofTip;
    h.tick = async () => {
      const result = await tick();
      decisions.push(...result.decisions);
      return result;
    };
    inject(h, (tip) => {
      proofTip = tip;
      h.gh.branches.set(BASE, externalTip);
      h.world.culprits.delete(3);
    });

    let candidate;
    const { state } = await measure(h, ORDER_BATCH, {
      suspects: [[LINT, 3]],
      hook: ({ inFlight }) => {
        if (nums(inFlight?.prs ?? []).join() === "3") candidate = inFlight;
      },
    });
    assert.ok(proofTip, "the base advanced at the selected read");
    assert.deepEqual(eliminated(state), [], "#3 was not eliminated on the old tip");
    assert.deepEqual(culpritsOf(state), []);
    assert.equal(
      h.writesOf("removeLabel").filter(({ args }) => args[0] === 3 && args[1] === h.config.label)
        .length,
      1,
      "#3's queue label was removed only when it landed"
    );
    const ownRun = h.world.compositions.get(h.world.pushes.at(-1).sha);
    assert.deepEqual(ownRun.prs, [3]);
    assert.equal(ownRun.baseSha, externalTip);
    assert.deepEqual(merged(h), [1, 2, 3, ...LEADING_PRS]);
    if (when === "combined read")
      assert.ok(
        decisions.includes(
          `#3: no culprit by elimination (base tip moved from ${proofTip.slice(0, 12)} to ${externalTip.slice(0, 12)} before label removal): continuing on the ordinary bisection path`
        )
      );
    assert.equal(candidate.bisect.redProof, undefined, "the ordinary run carries no stale proof");
  });
}

for (const unavailable of ["missing ref", "request failed"]) {
  test(`an unreadable final tip (${unavailable}) drops the red proof and #3 runs alone`, async () => {
    const h = await queued(
      { prs: ORDER_BATCH, culprits: [[3, LINT]] },
      { elimination: true, suspectFirst: true }
    );
    onCombinedEliminationRead(h, () => {
      if (unavailable === "request failed") throw new Error("combined read failed");
      return null;
    });
    const { tick } = h;
    const decisions = [];
    h.tick = async () => {
      const result = await tick();
      decisions.push(...result.decisions);
      return result;
    };

    let candidate;
    const { state } = await measure(h, [1, 2, ...LEADING_PRS], {
      suspects: [[LINT, 3]],
      hook: ({ inFlight }) => {
        if (nums(inFlight?.prs ?? []).join() === "3") candidate = inFlight;
      },
    });
    assert.ok(
      decisions.includes(
        "#3: no culprit by elimination (base tip could not be read before label removal): continuing on the ordinary bisection path"
      )
    );
    assert.deepEqual(eliminated(state), []);
    assert.deepEqual(culpritsOf(state), [3], "only #3's own run blamed it");
    assert.equal(candidate.bisect.redProof, undefined, "the ordinary run carries no stale proof");
  });
}

for (const { shape, status, headers, errors, pauseMs } of [
  {
    shape: "HTTP 200 with RATE_LIMITED",
    status: 200,
    errors: [{ type: "RATE_LIMITED" }],
    pauseMs: 60_000,
  },
  {
    shape: "HTTP 200 with RATE_LIMIT",
    status: 200,
    errors: [{ type: "RATE_LIMIT" }],
    pauseMs: 60_000,
  },
  {
    shape: "HTTP 200 with an exhausted primary limit",
    status: 200,
    headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1120" },
    pauseMs: 121_000,
  },
  {
    shape: "HTTP 200 with Retry-After",
    status: 200,
    headers: { "retry-after": "120" },
    pauseMs: 120_000,
  },
  {
    shape: "HTTP 403 with only an errors message",
    status: 403,
    errors: [{ message: "You have exceeded a secondary rate limit" }],
    pauseMs: 60_000,
  },
  {
    shape: "HTTP 200 with a secondary limit and an expired primary reset",
    status: 200,
    headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": "990" },
    errors: [{ message: "You have exceeded a secondary rate limit" }],
    pauseMs: 60_000,
  },
  {
    shape: "HTTP 403 with Retry-After shorter than the primary reset",
    status: 403,
    headers: {
      "retry-after": "5",
      "x-ratelimit-remaining": "0",
      "x-ratelimit-reset": "1060",
    },
    errors: [{ message: "You have exceeded a secondary rate limit" }],
    pauseMs: 61_000,
  },
]) {
  test(`elimination abandons the proof and pauses the client on ${shape}`, async () => {
    const h = await queued(
      { prs: ORDER_BATCH, culprits: [[3, LINT]] },
      { elimination: true, suspectFirst: true }
    );
    const requests = [];
    let now = 1_000_000;
    let snapshotError;
    const client = createGitHubClient({
      token: "test-queue-installation-token",
      repository: REPOSITORY,
      nowMs: () => now,
      sharedRateLimitPause: true,
      sleep: async () => assert.fail("the elimination read must not retry a rate limit"),
      fetchImpl: async (url, { method }) => {
        requests.push({ method, path: new URL(url).pathname });
        const tip = h.gh.branches.get(BASE);
        if (method === "GET") return Response.json({ object: { sha: tip } });
        return Response.json(
          status === 403
            ? { errors }
            : {
                data: {
                  repository: {
                    ref: { target: { oid: tip } },
                    pullRequest: {
                      state: "OPEN",
                      headRefOid: h.gh.pulls.get(3).headSha,
                      baseRefName: BASE,
                    },
                  },
                },
                errors,
              },
          { status, headers }
        );
      },
    });
    h.gh.getEliminationSnapshot = async (branch, n) => {
      try {
        return await client.getEliminationSnapshot(branch, n);
      } catch (error) {
        snapshotError = error;
        throw error;
      }
    };
    const { tick } = h;
    const decisions = [];
    h.tick = async () => {
      const result = await tick();
      decisions.push(...result.decisions);
      return result;
    };

    await step(h);
    let state = await step(h);
    await nameSuspects(h, [[LINT, 3]]);
    for (let i = 0; i < 40 && !requests.length && (state.inFlight || state.round); i++) {
      state = await step(h);
    }

    assert.equal(client.rateLimitHits(), 1);
    assert.equal(snapshotError?.rateLimited, true);
    assert.deepEqual(requests, [{ method: "POST", path: "/graphql" }]);
    assert.deepEqual(nums(state.inFlight?.prs ?? []), [3], "#3 takes the ordinary path");
    assert.equal(state.inFlight.bisect.redProof, undefined);
    assert.deepEqual(culpritsOf(state), []);
    assert.ok(h.gh.pulls.get(3).labels.includes(h.config.label));
    assert.ok(decisions.some((note) => note.includes("base tip could not be read")));

    const restPath = `/repos/${REPOSITORY}/git/ref/heads/${BASE}`;
    now += pauseMs - 1;
    await assert.rejects(
      client.request("GET", restPath, { retry: false }),
      (error) => error.rateLimited === true && error.message.includes("not sent")
    );
    assert.equal(requests.length, 1, "no REST request was sent during the pause");
    now += 1;
    await client.request("GET", restPath, { retry: false });
    assert.deepEqual(requests.at(-1), { method: "GET", path: restPath });
    assert.equal(client.rateLimitHits(), 1);
  });
}

for (const change of ["both tip and head moved", "PR retargeted"]) {
  test(`elimination keeps the label when the combined read finds ${change}`, async () => {
    const h = await queued(
      { prs: ORDER_BATCH, culprits: [[3, LINT]] },
      { elimination: true, suspectFirst: true }
    );
    const pull = h.gh.pulls.get(3);
    const originalHead = pull.headSha;
    const externalTip = fakeSha("external-tip-and-pushed-head");
    const otherBase = "release/v9.9.8";
    let proofTip;
    let compositionsBeforeRetarget;
    let pushesBeforeRetarget;
    onCombinedEliminationRead(h, (tip) => {
      proofTip = tip;
      if (change === "both tip and head moved") {
        h.gh.branches.set(BASE, externalTip);
        pull.headSha = fakeSha("head-at-moved-tip");
      } else {
        compositionsBeforeRetarget = h.world.composeCalls.length;
        pushesBeforeRetarget = h.world.pushes.length;
        pull.baseRef = otherBase;
      }
    });
    const decisions = [];
    const { tick } = h;
    h.tick = async () => {
      const result = await tick();
      decisions.push(...result.decisions);
      return result;
    };

    await step(h);
    let state = await step(h);
    await nameSuspects(h, [[LINT, 3]]);
    while (!proofTip && (state.inFlight || state.round)) state = await step(h);

    assert.ok(proofTip, "the change happened during the last read");
    assert.ok(pull.labels.includes(h.config.label));
    assert.ok(!h.writesOf("removeLabel").some(({ args }) => args[0] === 3));
    assert.deepEqual(culpritsOf(state), []);
    if (change === "both tip and head moved") {
      assert.notEqual(pull.headSha, originalHead);
      assert.ok(
        decisions.some((note) =>
          note.includes(
            `base tip moved from ${proofTip.slice(0, 12)} to ${externalTip.slice(0, 12)}`
          )
        )
      );
    } else if (change === "PR retargeted") {
      assert.equal(pull.headSha, originalHead);
      assert.ok(
        decisions.some((note) => note.includes(`PR base changed from ${BASE} to ${otherBase}`))
      );
      assert.equal(state.inFlight?.bisect?.redProof, undefined);
      state = await step(h); // If the old base published #3, its red CI reports on this tick.
      assert.deepEqual(
        {
          composed: h.world.composeCalls
            .slice(compositionsBeforeRetarget)
            .filter(({ base, prs }) => base === BASE && prs.includes(3)),
          published: h.world.pushes
            .slice(pushesBeforeRetarget)
            .filter(({ sha }) => h.world.compositions.get(sha).prs.includes(3)),
          culprits: culpritsOf(state),
          labelKept: pull.labels.includes(h.config.label),
          labelRemoved: h.writesOf("removeLabel").some(({ args }) => args[0] === 3),
        },
        { composed: [], published: [], culprits: [], labelKept: true, labelRemoved: false }
      );
    }
  });
}

for (const roundTrip of [false, true]) {
  const scenario = roundTrip ? "a retarget back to the old base" : "a stale REST snapshot";
  test(`a confirmed retarget stays out for the tick even with ${scenario}`, async () => {
    const h = await queued(
      { prs: ORDER_BATCH, culprits: [[3, LINT]] },
      { elimination: true, suspectFirst: true }
    );
    const pull = h.gh.pulls.get(3);
    const otherBase = "release/v9.9.8";
    const { listOpenPulls, getPull } = h.gh;
    const oldSummary = (await listOpenPulls({ base: BASE })).find(({ number }) => number === 3);
    let staleRest = false;
    h.gh.listOpenPulls = async ({ base } = {}) => {
      const listed = await listOpenPulls({ base });
      return staleRest && base === BASE ? [...listed, oldSummary] : listed;
    };
    h.gh.getPull = async (n) => {
      const result = await getPull(n);
      return staleRest && n === 3 ? { ...result, baseRef: BASE } : result;
    };

    let beforeRetarget;
    onCombinedEliminationRead(h, () => {
      beforeRetarget = { compositions: h.world.composeCalls.length, pushes: h.world.pushes.length };
      pull.baseRef = otherBase;
    });
    const { getEliminationSnapshot } = h.gh;
    h.gh.getEliminationSnapshot = async (base, n) => {
      const snapshot = await getEliminationSnapshot(base, n);
      if (n === 3 && snapshot.baseRef === otherBase) {
        if (roundTrip) pull.baseRef = BASE;
        else staleRest = true;
      }
      return snapshot;
    };

    await step(h);
    let state = await step(h);
    await nameSuspects(h, [[LINT, 3]]);
    while (!beforeRetarget && (state.inFlight || state.round)) state = await step(h);
    assert.ok(beforeRetarget, "the combined read saw the retarget");
    const afterRetarget = {
      composed: h.world.composeCalls
        .slice(beforeRetarget.compositions)
        .filter(({ base, prs }) => base === BASE && prs.includes(3))
        .map(({ prs }) => prs),
      published: h.world.pushes
        .slice(beforeRetarget.pushes)
        .map(({ sha }) => h.world.compositions.get(sha).prs)
        .filter((prs) => prs.includes(3)),
      culprits: culpritsOf(state),
      labelKept: pull.labels.includes(h.config.label),
    };

    staleRest = false;
    const next = await step(h);
    assert.deepEqual(
      {
        afterRetarget,
        nextCulprits: culpritsOf(next),
        labelKept: pull.labels.includes(h.config.label),
        labelRemoved: h.writesOf("removeLabel").some(({ args }) => args[0] === 3),
      },
      {
        afterRetarget: { composed: [], published: [], culprits: [], labelKept: true },
        nextCulprits: [],
        labelKept: true,
        labelRemoved: false,
      }
    );
    assert.deepEqual(nums(next.inFlight?.prs ?? []), roundTrip ? [3] : []);
  });
}

test("a pull request closed during the combined read is dequeued as any other closed culprit", async () => {
  const h = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true }
  );
  const pull = h.gh.pulls.get(3);
  let proofTip;
  let readsAtRemoval;
  const { removeLabel } = h.gh;
  h.gh.removeLabel = (n, label) => {
    if (n === 3 && label === h.config.label && !readsAtRemoval) readsAtRemoval = [...h.gh.reads];
    return removeLabel(n, label);
  };
  onCombinedEliminationRead(h, (tip) => {
    proofTip = tip;
    pull.state = "closed";
  });

  await step(h);
  let state = await step(h);
  await nameSuspects(h, [[LINT, 3]]);
  while (!proofTip && (state.inFlight || state.round)) state = await step(h);

  assert.ok(proofTip, "the close happened during the combined read");
  assert.ok(!pull.labels.includes(h.config.label), "a closed pull request loses the label");
  assert.deepEqual(eliminated(state), [3]);
  assert.ok(
    ofType(state, "culprit-found").some(
      (e) => e.prs.includes(3) && /by elimination/.test(e.detail) && !/label kept/.test(e.detail)
    )
  );
  const snap = readsAtRemoval.findLastIndex(
    (r) => r.method === "getEliminationSnapshot" && r.args[1] === 3
  );
  assert.deepEqual(readsAtRemoval.slice(snap - 1), [
    { method: "getBranchSha", args: [BASE] },
    { method: "getEliminationSnapshot", args: [BASE, 3] },
  ]);
});

test("shadow and dry-run elimination make no combined read", async () => {
  const shadow = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true, mode: "shadow" }
  );
  const shadowed = await measure(shadow, [1, 2, ...LEADING_PRS], { suspects: [[LINT, 3]] });
  assert.deepEqual(eliminated(shadowed.state), [3], "shadow still decides the elimination");
  assert.equal(shadow.gh.reads.filter((r) => r.method === "getEliminationSnapshot").length, 0);
  assert.ok(
    shadow.gh.reads.some((r) => r.method === "getPull" && r.args[0] === 3),
    "shadow still reads the pull request from dequeueCulprit"
  );

  // A dry-run does not save, and it returns at "would land" before the landing tick can
  // compose the next segment. Seed the pair already in flight as a landing whose save was
  // lost: that tick records the landing first and composes #3 through eliminate().
  const dry = await queued(
    { prs: ORDER_BATCH, culprits: [[3, LINT]] },
    { elimination: true, suspectFirst: true }
  );
  await step(dry);
  let state = await step(dry);
  await nameSuspects(dry, [[LINT, 3]]);
  for (let i = 0; i < 40 && nums(state.inFlight?.prs ?? []).join() !== "1,2"; i++) {
    state = await step(dry);
  }
  assert.deepEqual(nums(state.inFlight?.prs ?? []), [1, 2]);
  assert.ok(state.inFlight.bisect?.redProof, "the pair carries the proof that blames #3");
  const loaded = await dry.store.load(BASE);
  loaded.state.inFlight = { ...loaded.state.inFlight, stage: "landing" };
  assert.equal(
    (await dry.store.save(BASE, loaded.state, loaded.version, "seed: landing save lost")).ok,
    true
  );
  dry.gh.branches.set(BASE, loaded.state.inFlight.candidateSha);
  const before = dry.gh.reads.length;
  const result = await dry.tick({ action: "dry-run" });
  const during = dry.gh.reads.slice(before);
  assert.equal(during.filter((r) => r.method === "getEliminationSnapshot").length, 0);
  assert.ok(
    during.some((r) => r.method === "getPull" && r.args[0] === 3),
    "dry-run still reads the pull request from dequeueCulprit"
  );
  assert.deepEqual(eliminated(result.state), [3]);
  assert.ok(result.decisions.some((line) => /would remove label "omni-queue" from #3/.test(line)));
});

test("shipped config runs the last PR alone before deciding whether to dequeue it", async (t) => {
  const shipped = loadConfig();
  assert.equal(shipped.parallel.elimination, false);

  const rest = [1, 2, 3, 4, 5];
  const suspect = 6;
  const prs = [...rest, suspect];
  for (const { title, config, soloRed } of [
    { title: "shipped off: the solo red dequeues the PR", config: shipped, soloRed: true },
    { title: "shipped off: the solo green lands the PR", config: shipped, soloRed: false },
    {
      title: "on in memory: the PR is dequeued without a solo candidate",
      config: { ...shipped, parallel: { ...shipped.parallel, elimination: true } },
      soloRed: false,
    },
  ]) {
    await t.test(title, async () => {
      const h = createHarness({ actor: config.landing.actor });
      Object.assign(h.config, config);
      await greenBase(h);
      for (const n of prs) {
        const head = h.addPr(n);
        h.gh.compares.set(head, { files: [`src/pr-${n}.ts`] });
      }
      h.modules.land.landingChangedPaths = ({ candidateSha }) => {
        const { prs: landed, heads } = h.world.compositions.get(candidateSha);
        return landed.map((n, i) => ({
          sha: fakeSha(`merge:${candidateSha}:${n}`),
          pr: n,
          head: heads[i],
          paths: [`src/pr-${n}.ts`],
        }));
      };
      h.world.culprits.add(suspect);
      h.world.culpritChecks.set(suspect, LINT);

      const { inFlight: root } = await step(h);
      assert.ok(root, h.logs.join("\n"));
      assert.deepEqual(nums(root.prs), prs);
      const narrowed = await step(h);
      const rootRed = ofType(narrowed, "checks-red").find((e) => e.sha === root.candidateSha);
      assert.ok(rootRed?.failedChecks.some((check) => check.name === LINT));
      assert.equal(rootRed.rerun, "skipped-deterministic");
      await nameSuspects(h, [[LINT, suspect]]);

      const afterGreen = await step(h);
      assert.deepEqual(
        h.world.lands.map((land) => land.prs),
        [rest]
      );
      const [prefix] = h.world.lands;
      assert.equal(prefix.expectedBaseSha, root.baseSha);
      assert.ok(!h.gh.pulls.get(suspect).merged);
      if (config.parallel.elimination) {
        assert.equal(afterGreen.inFlight, null);
        assert.ok(!composed(h).includes(String(suspect)));
        assert.deepEqual(eliminated(afterGreen), [suspect]);
        assert.equal(ofType(afterGreen, "culprit-found")[0].sha, root.candidateSha);
        assert.ok(!h.gh.pulls.get(suspect).labels.includes(config.label));
        return;
      }

      const solo = afterGreen.inFlight;
      assert.deepEqual(nums(solo.prs), [suspect]);
      assert.equal(solo.baseSha, prefix.candidateSha);
      assert.deepEqual(culpritsOf(afterGreen), []);
      assert.ok(h.gh.pulls.get(suspect).labels.includes(config.label));
      assert.ok(!h.ranShas.has(solo.candidateSha));

      // Model a check that passes when it compares against the new base after the green landing.
      if (!soloRed) h.world.culprits.delete(suspect);
      const settled = await step(h);
      assert.deepEqual(eliminated(settled), []);
      const verdict = soloRed ? "checks-red" : "checks-green";
      assert.ok(ofType(settled, verdict).some((e) => e.sha === solo.candidateSha));
      if (soloRed) {
        assert.deepEqual(culpritsOf(settled), [suspect]);
        assert.equal(ofType(settled, "culprit-found")[0].sha, solo.candidateSha);
      } else {
        assert.deepEqual(culpritsOf(settled), []);
        assert.equal(h.world.lands.at(-1).candidateSha, solo.candidateSha);
        assert.ok(h.gh.pulls.get(suspect).merged);
      }
      assert.ok(!h.gh.pulls.get(suspect).labels.includes(config.label));
    });
  }
});

// ─────────────────────────────── pure functions ───────────────────────────────

const SHA_T = fakeSha("tip-T");
const redSet = {
  prs: [pr(1), pr(2), pr(3)],
  batchId: "b7",
  candidateSha: fakeSha("c7"),
  baseSha: SHA_T,
};

test("redProofOf: only a deterministic red is a proof", () => {
  assert.equal(redProofOf(redSet, []), null);
  assert.equal(redProofOf(redSet, undefined), null);
  assert.deepEqual(redProofOf(redSet, [LINT]), {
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
  const proof = redProofOf(redSet, [LINT]);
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
  const alone = redProofOf({ ...redSet, prs: [pr(3)] }, [LINT]);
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

test("b127 measured: elimination saves 2 cycles and 2 runs, suspect-first still runs a reordered suspect", async () => {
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
  assert.deepEqual([both.cycles, both.runs, eliminated(both.state)], [10, 15, [B, B2]]);
  // #20885 runs first, so #21610 needs its own run in this order.
  assert.ok(
    ofType(both.state, "bisect-split").some(
      (e) =>
        e.detail ===
        "known red range of 2: #21610 named by the suspects; testing #20885 first, #21610 last"
    )
  );
  assert.ok(composed(both.h).includes(String(A)), "#21610 alone ran");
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
  // Complete ordered trace recorded by replaying this fixture on c99dcd69fab7.
  assert.deepEqual(
    off.h.gh.reads.map(({ method }) => method),
    absent.h.gh.reads.map(({ method }) => method)
  );
  for (const h of [absent.h, off.h]) {
    assert.equal(
      readSequence(h.gh.reads),
      "208844ab15c7227bb5b75a127b113960a25d9842ea4cdde43ae096fdf0ede03d"
    );
  }
});

test("elimination off or absent with suspect-first preserves the base's ordered requests", async () => {
  for (const elimination of [false, undefined]) {
    const { h, cycles, runs } = await measure(
      await queued(B127, { elimination, suspectFirst: true }),
      INNOCENTS,
      { suspects: SUSPECTS }
    );
    // Captured on c99dcd69fab7 with suspect-first enabled.
    assert.deepEqual([cycles, runs, h.gh.reads.length], [12, 17, 651]);
    assert.equal(
      readSequence(h.gh.reads),
      "8fc4565621b41338c9c102b4393e1c3167c3f91631111d0808b1d8602ead3b0a"
    );
  }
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

// ─────────────────────────────── review cases ───────────────────────────────

/** A run that failed twice in its job, as scripts/ci/run-tests-with-retry.mjs reports it (M11). */
const CONFIRMED = {
  retried: true,
  exitCode: 1,
  failedFiles: ["tests/unit/a.test.ts"],
  verdict: "confirmed",
  failedTwice: [{ file: "tests/unit/a.test.ts", name: "a", line: 3, column: 1 }],
  passedOnRetry: [],
  failedOnRetryOnly: [],
  unproven: [],
};
const CONFIRMED_LOG = [
  "2026-11-29T11:59:30.0000000Z ##[error]tests/unit/a.test.ts › a",
  `2026-11-29T12:00:00.0000000Z [test-retry] result: ${JSON.stringify(CONFIRMED)}`,
  "##[error]Process completed with exit code 1.",
].join("\n");
const FAILED_TWICE = {
  path: ".github",
  title: "Test failed twice",
  message: "tests/unit/a.test.ts › a",
  level: "failure",
};

/**
 * Batch #1, #2, #3 with no broken PR; the root batch's unit job fails a.test.ts twice on one
 * runner (a port held by an orphan process), so M11 confirms it and skips the re-run. Every later
 * candidate runs on a new runner and is green.
 */
async function runnerFault(elimination) {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.deterministicChecks = [LINT];
  h.config.confirmedRetryChecks = ["Unit Tests"];
  h.config.batch = { ...h.config.batch, startSize: 3, maxSize: 3 };
  h.config.parallel = { prefixes: 3, elimination };
  await greenBase(h);
  [1, 2, 3].forEach((n, i) => h.addPr(n, { minute: i + 1 }));
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual(nums(f.prs), [1, 2, 3]);
  h.clock.advance(1);
  const at = h.clock.now();
  const suite = h.workflowRun(f.candidateSha, { headBranch: f.candidateRef, event: "push" });
  h.gh.workflowRuns.at(-1).conclusion = "failure";
  const job = (name, conclusion) => {
    const id = h.world.runSeq++;
    return {
      id,
      name,
      status: "completed",
      conclusion,
      startedAt: at,
      completedAt: at,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/1/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId: suite,
    };
  };
  const unit = job("Unit Tests (3/8)", "failure");
  h.gh.annotations.set(unit.id, [FAILED_TWICE]);
  h.gh.jobLogs.set(unit.id, CONFIRMED_LOG);
  const others = h.config.requiredChecks.filter((n) => n !== "Gate / CI");
  h.gh.checkRuns.set(f.candidateSha, [
    unit,
    job("Gate / CI", "failure"),
    ...others.map((n) => job(n, "success")),
  ]);
  h.clock.advance(1);
  h.ranShas = new Set([f.candidateSha]);
  let state = await step(h);
  for (let i = 0; i < 20 && (state.inFlight || state.round); i++) state = await step(h);
  return { h, state };
}

test("a red M11 confirmed (failed twice on one runner) is no proof: #3 runs alone and lands", async () => {
  for (const elimination of [false, true]) {
    const { h, state } = await runnerFault(elimination);
    assert.ok(
      state.history.some((e) => /re-run skipped/.test(e.detail ?? "")),
      "M11 skipped the re-run"
    );
    assert.equal(state.history.find((e) => e.type === "bisect-split")?.prs.length, 3);
    assert.deepEqual(culpritsOf(state), [], `nobody blamed (elimination ${elimination})`);
    assert.ok(composed(h).includes("3"), "#3 ran alone on a new runner");
    assert.deepEqual(merged(h), [1, 2, 3]);
  }
});

test("a landing from outside the red set (a hotfix merged by another path) drops the proof", async () => {
  // The queue lands nothing else while a bisection runs (no stacked link on a segment, the lanes
  // wait for the candidate in flight): a foreign landing is a merge by another path.
  const h = await queued(B127, { elimination: true });
  h.addPr(99, { minute: 99 });
  let hotfix = null;
  const { state } = await measure(h, INNOCENTS, {
    hook: (s) => {
      if (hotfix || nums(s.inFlight?.prs ?? []).join() !== String(INNOCENT)) return;
      // #99 (a hotfix) lands on the tip the proof expects, before #20885 does
      const tip = h.gh.branches.get(BASE);
      hotfix = fakeSha("hotfix-99");
      h.world.compositions.set(hotfix, { baseSha: tip, trailerBaseSha: tip, prs: [99], heads: [] });
      h.gh.pulls.get(99).labels = [];
      Object.assign(h.gh.pulls.get(99), { state: "closed", merged: true });
      h.world.baseMovesOnLand = hotfix;
    },
  });
  assert.ok(hotfix, "the hotfix landed while #20885 was in flight");
  assert.ok(!eliminated(state).includes(B), "#21696 not blamed by elimination");
  assert.ok(composed(h).includes(String(B)), "#21696 alone ran on the tip holding the hotfix");
  assert.ok(culpritsOf(state).includes(B), "and was found by its own red run");
  // the pure rule: a green landing that holds a PR outside the red set breaks the chain
  const proof = redProofOf(redSet, [LINT]);
  const withHotfix = { batchId: "b8", prs: [pr(1), pr(99)], baseSha: SHA_T };
  assert.equal(proofAfterGreen(proof, withHotfix, fakeSha("tip-1")), null);
});

test("option turned off with a proof stored, then on again: never a stale elimination", async () => {
  // on → off while #20885 (the proof's last innocent) is in flight → on again
  const h = await queued(B127, { elimination: true });
  let phase = "on";
  const { state } = await measure(h, INNOCENTS, {
    hook: (s) => {
      if (phase === "off") {
        phase = "on again";
        h.config.parallel.elimination = true;
      }
      if (phase !== "on" || nums(s.inFlight?.prs ?? []).join() !== String(INNOCENT)) return;
      assert.ok(s.inFlight.bisect.redProof, "a proof is stored");
      phase = "off";
      h.config.parallel.elimination = false;
    },
  });
  assert.equal(phase, "on again");
  assert.ok(!eliminated(state).includes(B), "off at that tick: #21696 not eliminated");
  assert.ok(composed(h).includes(String(B)), "#21696 alone ran");
  assert.deepEqual(
    culpritsOf(state).sort((a, b) => a - b),
    [A, B, B2]
  );
  assert.deepEqual(eliminated(state), [B2], "on again: a fresh proof eliminates #21700");

  // off while the round over #20885, #21696 is decided (no proof stored), then on
  const late = await queued(B127, { elimination: false });
  let switched = false;
  const after = await measure(late, INNOCENTS, {
    hook: (s) => {
      if (switched || nums(s.inFlight?.prs ?? []).join() !== String(INNOCENT)) return;
      assert.equal(s.inFlight.bisect.redProof, undefined, "no proof was stored while off");
      switched = true;
      late.config.parallel.elimination = true;
    },
  });
  assert.ok(switched);
  assert.ok(!eliminated(after.state).includes(B), "no proof for #20885, #21696: #21696 ran");
  assert.ok(composed(late).includes(String(B)));
  assert.deepEqual(
    culpritsOf(after.state).sort((a, b) => a - b),
    [A, B, B2]
  );
});

test("suspect-first on a known-red range of one PR (a round prefix of one): the PR runs alone, no throw", async () => {
  // Round (2, 3, 5) over six PRs, #3 the culprit and named by the suspects: prefix 2 green,
  // prefix 3 red, so the known-red range is #3 alone. Without elimination (or with a red that is
  // no proof: a check outside deterministicChecks) it runs alone, as today; it is never
  // "reordered" (suspectLast refuses a range with nothing but the suspect).
  for (const options of [
    { elimination: false, suspectFirst: true },
    { elimination: true, suspectFirst: true, deterministic: [] },
  ]) {
    const h = await queued({ prs: [1, 2, 3, 4, 5, 6], culprits: [[3, LINT]] }, options);
    const { state } = await measure(h, [1, 2, 4, 5, 6], { suspects: [[LINT, 3]] });
    assert.deepEqual(culpritsOf(state), [3], JSON.stringify(options));
    assert.deepEqual(eliminated(state), [], JSON.stringify(options));
    assert.deepEqual(merged(h), [1, 2, 4, 5, 6], JSON.stringify(options));
  }
});
