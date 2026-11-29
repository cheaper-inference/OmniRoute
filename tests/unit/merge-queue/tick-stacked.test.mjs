// Stacked batches (config.parallel.stacked, phase 3): up to K candidates in flight as one chain,
// each composed on the commit of the one below and naming the landed tip in Omni-Queue-Base, so
// its CI judges the whole chain against the tip. Links land in order, each through the usual
// landing once the tip is the commit it was composed on, with the composition check walking the
// whole chain. A red link abandons itself and the links above (decision 14: their runs are
// cancelled by a later tick); a candidate in flight that leaves without landing abandons the
// chain. A hotfix is the next link. Without the key (or with 1) nothing of this exists.
import assert from "node:assert/strict";
import test from "node:test";
import {
  STATE_BRANCH,
  candidateRef,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { serializeState } from "../../../scripts/merge-queue/state.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const nums = (prs) => prs.map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const merged = (h) =>
  [...h.gh.pulls.values()]
    .filter((p) => p.merged)
    .map((p) => p.number)
    .sort((a, b) => a - b);

async function greenBase(h, check = null) {
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    check ?? {
      baseSha: BASE0,
      ref: candidateRef(BASE, "b0", BASE0),
      status: "green",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.equal((await h.store.save(BASE, state, version, "seed: base green")).ok, true);
}

/** A live merge-ff harness, batches of `size`, chains of `stacked`, prs queued. */
async function queued(
  prs,
  culprits = [],
  { stacked = 3, size = 2, mode = "live", check = null } = {}
) {
  const h = createHarness({ mode });
  h.config.batch = { ...h.config.batch, startSize: size, maxSize: size };
  if (stacked) h.config.parallel = { prefixes: 1, stacked };
  await greenBase(h, check);
  for (const n of culprits) h.world.culprits.add(n);
  for (const n of prs) h.addPr(n);
  return h;
}

/**
 * Tick once, with the CI of the candidate in flight and of every link reported first (once per
 * commit; `skip`: batch ids whose CI stays pending; `ci: false`: none). Every saved document is
 * valid, and every landing so far landed a commit whose own run was green.
 */
async function step(h, { skip = [], ci = true } = {}) {
  h.ranShas ??= new Set();
  const before = await h.state();
  const flights = [before.inFlight, ...(before.stack ?? [])].filter(Boolean);
  for (const f of ci ? flights : []) {
    if (skip.includes(f.batchId) || h.ranShas.has(f.candidateSha)) continue;
    h.ranShas.add(f.candidateSha);
    h.runCi(f.candidateSha, { kind: f.kind ?? "batch" });
  }
  await h.tick();
  const after = await h.state();
  assert.deepEqual(validateState(after), [], "every saved document is valid");
  for (const land of h.world.lands) {
    const composition = h.world.compositions.get(land.candidateSha);
    assert.ok(h.ranShas.has(land.candidateSha), "the commit that lands had its own run");
    assert.ok(!composition.prs.some((n) => h.world.culprits.has(n)), "and that run was green");
  }
  return after;
}

async function drain(h, max = 40) {
  let state = await h.state();
  for (let i = 0; i < max && (i === 0 || state.inFlight || state.stack); i++) state = await step(h);
  assert.equal(state.inFlight, null, "the queue drained");
  return state;
}

/** The first tick: the root batch and the links above it, no CI yet. */
async function chained(h) {
  const state = await step(h, { ci: false });
  return { state, links: [state.inFlight, ...(state.stack ?? [])] };
}

// ─────────────────────────────── default = today ───────────────────────────────

test("without parallel.stacked (or with 1, or in shadow mode) one candidate is in flight", async () => {
  for (const [stacked, mode] of [
    [0, "live"],
    [1, "live"],
    [3, "shadow"],
  ]) {
    const h = await queued(range(1, 6), [], { stacked, mode });
    const state = await step(h, { ci: false });
    assert.equal(state.stack, undefined, `stacked ${stacked} in ${mode}`);
    assert.equal(h.world.pushes.length, 1);
    assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  }
});

// ─────────────────────────────── the chain ───────────────────────────────

test("K = 3, all green: three links at once, each on the one below, all naming the landed tip; they land in order", async () => {
  const h = await queued(range(1, 6));
  const { state, links } = await chained(h);
  assert.deepEqual(
    links.map((l) => nums(l.prs)),
    [
      [1, 2],
      [3, 4],
      [5, 6],
    ]
  );
  assert.equal(links[0].baseSha, BASE0);
  assert.equal(links[1].baseSha, links[0].candidateSha, "link 2 on link 1");
  assert.equal(links[2].baseSha, links[1].candidateSha, "link 3 on link 2");
  assert.deepEqual(
    state.stack.map((l) => l.compareSha),
    [BASE0, BASE0],
    "the base of comparison is the landed tip"
  );
  const trailers = h.world.composeCalls.map((c) => c.trailerBaseSha ?? c.baseSha);
  assert.deepEqual(trailers, [BASE0, BASE0, BASE0], "every merge commit names the landed tip");
  assert.deepEqual(nums(state.stack[1].chainPrs), [1, 2, 3, 4]);

  await step(h); // every CI at once: link 1 lands, link 2 is next
  assert.deepEqual(merged(h), [1, 2]);
  assert.equal(h.world.pushes.length, 3, "no run spent again");
  let s = await h.state();
  assert.equal(s.inFlight.batchId, links[1].batchId);
  assert.equal(s.inFlight.baseSha, links[0].candidateSha);
  assert.equal(s.inFlight.stackBase, BASE0);
  s = await step(h); // link 2 lands: its check walks the chain from the tip it names
  assert.deepEqual(merged(h), [1, 2, 3, 4]);
  const verified = h.world.verifications.at(-1);
  assert.equal(verified.expectedBaseSha, BASE0);
  assert.deepEqual(verified.prs, [1, 2, 3, 4]);
  s = await step(h);
  assert.deepEqual(merged(h), range(1, 6));
  assert.deepEqual(h.world.verifications.at(-1).prs, range(1, 6));
  assert.deepEqual(
    h.world.lands.map((l) => [l.expectedBaseSha, l.candidateSha]),
    [
      [BASE0, links[0].candidateSha],
      [links[0].candidateSha, links[1].candidateSha],
      [links[1].candidateSha, links[2].candidateSha],
    ],
    "in order, each on the tip the link below left"
  );
  assert.equal(s.stack, undefined);
  assert.equal(s.abandoned, undefined);
});

test("red at the bottom (#1): the chain is abandoned, its runs cancelled by the next tick", async () => {
  const h = await queued(range(1, 6), [1]);
  const { links } = await chained(h);
  for (const l of links.slice(1)) {
    h.workflowRun(l.candidateSha, { headBranch: l.candidateRef, status: "in_progress" });
  }
  let state = await step(h, { skip: [links[1].batchId, links[2].batchId] });
  assert.equal(state.stack, undefined);
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    [links[1].batchId, links[2].batchId]
  );
  assert.deepEqual(h.writesOf("cancelWorkflowRun"), [], "nothing cancelled before the save");
  state = await step(h);
  assert.equal(h.writesOf("cancelWorkflowRun").length, 2);
  assert.equal(state.abandoned, undefined);
  assert.equal(h.gh.branches.has(links[2].candidateRef), false);
  state = await drain(h);
  assert.deepEqual(merged(h), range(2, 6));
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[1]]
  );
});

test("red in the middle (#3), read while the bottom runs: link 2 and link 3 leave, link 1 lands", async () => {
  const h = await queued(range(1, 6), [3]);
  const { links } = await chained(h);
  let state = await step(h, { skip: [links[0].batchId] });
  assert.deepEqual(
    state.stack.map((l) => nums(l.prs)),
    [[5, 6]],
    "link 2 red abandons itself and link 3; [5, 6] is stacked again, [3, 4] waits"
  );
  assert.deepEqual(state.inFlight.stackRedPrs, [3, 4]);
  assert.match(ofType(state, "checks-red").at(-1).detail, /^link 2 of the chain: abandoned/);
  assert.equal(state.inFlight.batchId, links[0].batchId, "the bottom stays");
  state = await step(h);
  assert.deepEqual(merged(h), [1, 2]);
  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 4, 5, 6]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[3]]
  );
});

test("red at the top (#5): only link 3 leaves; links 1 and 2 land", async () => {
  const h = await queued(range(1, 6), [5]);
  const { links } = await chained(h);
  let state = await step(h, { skip: [links[0].batchId] });
  assert.deepEqual(
    state.stack.map((l) => [l.batchId, l.status]),
    [[links[1].batchId, "green"]]
  );
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    [links[2].batchId]
  );
  state = await drain(h);
  assert.deepEqual(merged(h), [1, 2, 3, 4, 6]);
  assert.deepEqual(
    ofType(state, "culprit-found").map((e) => e.prs),
    [[5]]
  );
});

test("a hotfix is the next link of the chain, never its head", async () => {
  const h = await queued(range(1, 4));
  const { links } = await chained(h);
  assert.equal(links.length, 2);
  h.addPr(5);
  h.addLane(5, h.config.lanes.hotfixLabel);
  let state = await step(h, { ci: false });
  assert.equal(state.inFlight.batchId, links[0].batchId, "the head stays");
  assert.deepEqual(
    state.stack.map((l) => [nums(l.prs), l.lane ?? null]),
    [
      [[3, 4], null],
      [[5], "hotfix"],
    ]
  );
  assert.equal(state.stack[1].baseSha, links[1].candidateSha);
  state = await drain(h);
  assert.deepEqual(merged(h), range(1, 5));
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 2], [3, 4], [5]]
  );
});

// ─────────────────────────────── inputs that change ───────────────────────────────

test("a PR of link 2 moves its head with the chain in flight: link 2 never lands, link 3 is abandoned", async () => {
  const h = await queued(range(1, 6));
  const { links } = await chained(h);
  h.gh.pulls.get(3).headSha = fakeSha("head-3-new");
  await step(h); // link 1 lands, link 2 next
  const state = await step(h); // link 2: #3 moved, not landed, recomposed
  assert.ok(!h.world.lands.some((l) => l.candidateSha === links[1].candidateSha));
  assert.match(ofType(state, "land-rejected").at(-1).detail, /#3/);
  assert.ok(state.abandoned.some((a) => a.batchId === links[2].batchId));
  await drain(h);
  for (const n of [1, 2, 4, 5, 6]) assert.ok(merged(h).includes(n), `#${n} landed`);
});

test("a link whose run is cancelled or fails on infrastructure counts as red: it leaves, nobody is blamed", async () => {
  const h = await queued(range(1, 6));
  const { links } = await chained(h);
  h.ranShas = new Set([links[1].candidateSha]);
  h.runCi(links[1].candidateSha, { infra: true });
  let state = await step(h, { skip: [links[0].batchId] });
  assert.ok(!state.stack?.some((l) => l.prs.some((p) => p.n === 3)), "[3, 4] waits");
  state = await drain(h);
  assert.deepEqual(merged(h), range(1, 6));
  assert.deepEqual(ofType(state, "culprit-found"), []);
});

// ─────────────────────────────── the stored document ───────────────────────────────

test("the chain is saved and re-read: a tick without verdicts keeps it as is", async () => {
  const h = await queued(range(1, 6));
  const { state } = await chained(h);
  const { state: stored } = await h.store.load(BASE);
  assert.deepEqual(stored.stack, state.stack);
  const again = await step(h, { ci: false });
  assert.deepEqual(again.stack, state.stack);
  assert.equal(h.world.pushes.length, 3);
});

test("validateState: links chained on the candidate in flight, each on the one below", async () => {
  const h = await queued(range(1, 8), [], { stacked: 4 });
  const { state } = await chained(h);
  assert.equal(state.stack.length, 3);
  const bad = (mutate) => {
    const copy = structuredClone(state);
    mutate(copy);
    return validateState(copy);
  };
  assert.deepEqual(
    bad((s) => (s.inFlight = null)),
    ["stack: without a candidate in flight"]
  );
  assert.ok(bad((s) => (s.stack[1].baseSha = fakeSha("x"))).includes("stack[1].baseSha"));
  assert.ok(bad((s) => (s.stack[0].status = "abandoned")).includes("stack[0].status"));
  assert.ok(bad((s) => s.stack.push(s.stack[2])).includes("stack"));
  assert.ok(bad((s) => (s.stack[0].chainPrs = [])).includes("stack[0].chainPrs"));
  assert.ok(bad((s) => (s.inFlight.stackBase = "x")).includes("inFlight.stackBase"));
});

/**
 * Store `state` as an older engine writes it: the raw document, past the new validation (the
 * older engine carries round / stack / abandoned along untouched while it changes inFlight).
 */
async function storeAsOlderEngine(h, mutate) {
  const { state, version } = await h.store.load(BASE);
  mutate(state);
  const result = await h.gh.putFileContent(stateFilePath(BASE), {
    branch: STATE_BRANCH,
    message: "older engine",
    content: serializeState(state),
    sha: version,
  });
  assert.ok(result?.ok, "stored");
}

/** A root batch an older engine composed: a candidate the new state does not know. */
function olderCandidate(prs) {
  const sha = fakeSha("older-engine");
  return {
    batchId: "b9",
    kind: "batch",
    candidateRef: candidateRef(BASE, "b9", sha),
    candidateSha: sha,
    baseSha: BASE0,
    treeSha: null,
    prs,
    stage: "testing",
    startedAt: "2026-11-13T12:30:00.000Z",
    attempts: 0,
    bisect: null,
  };
}

test("rollback and back: a chain an older engine carried while it changed the candidate is dropped on load", async () => {
  const h = await queued(range(1, 6), [1]);
  const { links } = await chained(h);
  await storeAsOlderEngine(h, (s) => {
    s.inFlight = olderCandidate([s.inFlight.prs[0]]); // it bisected the red bottom
  });
  const result = await h.tick();
  assert.ok(
    result.decisions.includes(
      "stored stack dropped: it no longer holds with the rest of the state"
    ),
    result.decisions.join("\n")
  );
  const after = await h.state();
  assert.equal(after.stack, undefined);
  assert.deepEqual(validateState(after), []);
  for (const l of links.slice(1)) assert.equal(h.gh.branches.has(l.candidateRef), false);
});

// ─────────────────────────────── pauses ───────────────────────────────

test("a base-red pause in the tick the bottom goes red abandons the chain, and the pause is saved", async () => {
  // A base check that found the base red, as a first queue on a broken base records it.
  const a = createHarness({ mode: "live" });
  a.config.batch = { ...a.config.batch, startSize: 2, maxSize: 2 };
  a.world.brokenBases.add(BASE0);
  a.addPr(1);
  a.addPr(2);
  for (let i = 0; i < 5; i++) await step(a);
  const red = (await a.state()).baseChecks.find((c) => c.baseSha === BASE0);
  assert.ok(red, "the base check of the broken base is recorded");

  const h = await queued(range(1, 6), [], { check: red });
  h.world.brokenBases.add(BASE0);
  const { links } = await chained(h);
  assert.equal(links.length, 3);
  const state = await step(h); // the bottom is red like its base: base-red pause
  assert.equal(state.paused?.reason, "base-red", "the pause is saved");
  assert.equal(state.inFlight, null);
  assert.equal(state.stack, undefined, "no chain without a candidate below it");
  assert.deepEqual(
    state.abandoned.map((x) => x.batchId),
    [links[1].batchId, links[2].batchId]
  );
  await h.tick(); // the next tick reads and saves the document
  assert.deepEqual(validateState(await h.state()), []);
});

test("a manual pause leaves the chain as is: no verdict read, nothing landed or extended", async () => {
  const h = await queued(range(1, 8));
  const { state: before } = await chained(h);
  const { state, version } = await h.store.load(BASE);
  state.paused = {
    reason: "manual",
    since: state.updatedAt,
    baseSha: null,
    detail: "x",
    issue: null,
  };
  assert.equal((await h.store.save(BASE, state, version, "pause")).ok, true);
  const after = await step(h);
  assert.deepEqual(after.stack, before.stack);
  assert.deepEqual(h.world.lands, []);
  assert.equal(h.world.pushes.length, 3);
});

test("a hotfix link counts in the hotfix streak: past lanes.maxConsecutive a FIFO link goes first", async () => {
  const h = await queued(range(1, 2), [], { stacked: 4 });
  h.config.lanes = { ...h.config.lanes, maxConsecutive: 1 };
  const { links } = await chained(h);
  assert.equal(links.length, 1);
  for (const n of [5, 6]) {
    h.addPr(n);
    h.addLane(n, h.config.lanes.hotfixLabel);
  }
  h.addPr(3);
  h.addPr(4);
  const state = await step(h, { ci: false });
  assert.deepEqual(
    state.stack.map((l) => [nums(l.prs), l.lane ?? null]),
    [
      [[5], "hotfix"],
      [[3, 4], null],
      [[6], "hotfix"],
    ],
    "hotfix, then the FIFO batch the cap lets first, then the next hotfix"
  );
  assert.equal(state.laneStreak, 1, "the last link was a hotfix");
});

// ──────────────────── with the lean tick (config.inFlightSnapshot "batch") ────────────────────

test("inFlightSnapshot batch extends the chain as full does: a link is composed with a candidate in flight", async () => {
  const trace = async (snapshot) => {
    const h = await queued(range(1, 10));
    h.config.inFlightSnapshot = snapshot;
    const chains = [];
    let state = await h.state();
    for (let i = 0; i < 40 && (i === 0 || state.inFlight || state.stack); i++) {
      state = await step(h);
      chains.push([state.inFlight, ...(state.stack ?? [])].filter(Boolean).map((f) => nums(f.prs)));
    }
    return { chains, merged: merged(h) };
  };
  const full = await trace("full");
  const batch = await trace("batch");
  assert.ok(
    full.chains.some((chain, i) => i > 0 && chain.length > 1),
    "the scenario extends the chain on a tick that starts with a candidate in flight"
  );
  assert.deepEqual(batch, full);
});
