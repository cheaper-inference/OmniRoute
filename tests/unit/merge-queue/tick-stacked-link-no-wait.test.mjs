// A link of a stacked chain (config.parallel.stacked) never waits for batch.maxWaitMinutes: it can
// only form on a tick that reads every labeled PR (the one that opens the root batch, or a
// promotion), so a wait there is never resolved before the next landing (b195, 2026-12-03: 10
// eligible, window 8, the 2 left over approved 4 and 1 min before; no link was stacked and the
// tick log said nothing). A root batch on an idle queue still waits (the next tick re-reads
// everything), and a chain the tick does not extend says why ("chain not extended: ...").
// The harness's fake selectBatch never waits: these scenarios run the real one.
import assert from "node:assert/strict";
import test from "node:test";
import { candidateRef, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import { selectBatch } from "../../../scripts/merge-queue/eligibility.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const nums = (prs) => prs.map((p) => p.n);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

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
 * A live merge-ff harness as the queue runs today: stacked 2, inFlightSnapshot "batch", the
 * adaptive window starting at `window`, batch.maxWaitMinutes 10, the real selectBatch. `prs`:
 * [number, minute of its approval after 11:00] (the clock reads 12:00).
 */
async function queue(prs, { window = 8, minSize = 1, stacked = 2, snapshot = "batch" } = {}) {
  const h = createHarness({ mode: "live" });
  h.config.batch = {
    ...h.config.batch,
    adaptive: true,
    startSize: window,
    maxSize: 12,
    minSize,
    windowFloor: minSize,
    maxWaitMinutes: 10,
  };
  h.config.parallel = { prefixes: 1, stacked };
  h.config.inFlightSnapshot = snapshot;
  h.modules.eligibility.selectBatch = selectBatch;
  await greenBase(h);
  for (const [n, minute] of prs) h.addPr(n, { minute });
  return h;
}

/** Tick once, the CI of the candidate in flight and of every link reported first when `ci`. */
async function step(h, { ci = true } = {}) {
  h.ranShas ??= new Set();
  const before = await h.state();
  for (const f of ci ? [before.inFlight, ...(before.stack ?? [])].filter(Boolean) : []) {
    if (h.ranShas.has(f.candidateSha)) continue;
    h.ranShas.add(f.candidateSha);
    h.runCi(f.candidateSha, { kind: f.kind ?? "batch" });
  }
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(validateState(state), [], "every saved document is valid");
  return { result, state };
}

test("selectBatch with noWait takes the eligible PRs at once; batch.minSize still applies", () => {
  const config = { batch: { maxSize: 12, minSize: 1, maxWaitMinutes: 10 } };
  const now = "2026-11-13T12:00:00.000Z";
  const cand = (n, at) => ({
    pr: { number: n, headSha: fakeSha(n), title: `#${n}`, author: "dev" },
    eligibility: { eligible: true, approval: { labeledAt: at } },
  });
  const pool = [cand(10, "2026-11-13T11:59:00.000Z"), cand(9, "2026-11-13T11:56:00.000Z")];
  const waits = selectBatch(pool, { config, now, batchSize: 8 });
  assert.equal(waits.waiting, true, "a root batch waits for the window");
  assert.deepEqual(waits.batch, []);
  const link = selectBatch(pool, { config, now, batchSize: 8, noWait: true });
  assert.equal(link.waiting, false);
  assert.deepEqual(nums(link.batch), [9, 10], "FIFO, at once");
  const below = selectBatch(pool, {
    config: { batch: { ...config.batch, minSize: 3 } },
    now,
    batchSize: 8,
    noWait: true,
  });
  assert.equal(below.waiting, true);
  assert.deepEqual(below.batch, []);
  assert.match(below.reason, /below batch\.minSize 3/);
});

test("b195: 10 eligible, window 8, the 2 left over approved 4 and 1 min ago: the root takes 8 and a link takes the 2 in the same tick", async () => {
  const h = await queue([...range(1, 8).map((n) => [n, n]), [9, 56], [10, 59]]);
  const { result, state } = await step(h, { ci: false });
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8));
  assert.equal(state.stack?.length, 1, `a link is stacked: ${result.decisions.join(" | ")}`);
  const [link] = state.stack;
  assert.deepEqual(nums(link.prs), [9, 10]);
  assert.equal(link.baseSha, state.inFlight.candidateSha, "on the root's candidate commit");
  assert.equal(link.compareSha, BASE0, "naming the landed tip");
  assert.equal(h.world.pushes.length, 2);
});

test("a root batch on an idle queue still waits for the window while the oldest approval is younger than batch.maxWaitMinutes", async () => {
  const h = await queue([
    [1, 55],
    [2, 56],
    [3, 57],
  ]);
  let { result, state } = await step(h, { ci: false });
  assert.equal(state.inFlight, null, "nothing composed");
  assert.equal(h.world.pushes.length, 0);
  assert.ok(
    result.decisions.some((line) => /^waiting: 3\/8 eligible; oldest approval waited/.test(line)),
    result.decisions.join(" | ")
  );
  h.clock.advance(10);
  ({ state } = await step(h, { ci: false }));
  assert.deepEqual(nums(state.inFlight.prs), [1, 2, 3], "past the wait the smaller batch starts");
});

test("a chain the tick does not extend says why: the leftovers below batch.minSize", async () => {
  const h = await queue(
    range(1, 10).map((n) => [n, n]),
    { minSize: 3 }
  );
  const { result, state } = await step(h, { ci: false });
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8));
  assert.equal(state.stack, undefined, "no link");
  assert.ok(
    result.decisions.some((line) =>
      /^chain not extended: 2 eligible PR\(s\), below batch\.minSize 3/.test(line)
    ),
    result.decisions.join(" | ")
  );
});

test("promotion: the root lands, the link is promoted, and a new link takes a young leftover at once", async () => {
  const h = await queue(
    range(1, 4).map((n) => [n, n]),
    { window: 2 }
  );
  let { state } = await step(h, { ci: false });
  assert.deepEqual(nums(state.inFlight.prs), [1, 2]);
  assert.deepEqual(nums(state.stack[0].prs), [3, 4]);
  const promoted = state.stack[0];
  h.addPr(5, { minute: 60 }); // approved now: far younger than batch.maxWaitMinutes
  let result;
  ({ result, state } = await step(h));
  assert.equal(h.gh.pulls.get(1).merged, true, "the root landed");
  assert.equal(state.inFlight.batchId, promoted.batchId, "the link is promoted");
  assert.equal(state.stack?.length, 1, `a new link: ${result.decisions.join(" | ")}`);
  assert.deepEqual(nums(state.stack[0].prs), [5]);
  assert.equal(state.stack[0].baseSha, promoted.candidateSha);
  assert.equal(state.stack[0].compareSha, BASE0, "the chain rolls on: the tip it started from");
});

test('inFlightSnapshot "full": every tick reads every PR, so a link waits like a root batch and a later tick stacks it', async () => {
  const h = await queue([...range(1, 8).map((n) => [n, n]), [9, 56], [10, 59]], {
    snapshot: "full",
  });
  let { result, state } = await step(h, { ci: false });
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8));
  assert.equal(state.stack, undefined, "no link this tick");
  assert.ok(
    result.decisions.some((line) =>
      /^chain not extended: 2\/8 eligible; oldest approval waited/.test(line)
    ),
    result.decisions.join(" | ")
  );
  h.clock.advance(10);
  ({ result, state } = await step(h, { ci: false }));
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8), "the root still under test");
  assert.equal(state.stack?.length, 1, `past the wait: ${result.decisions.join(" | ")}`);
  assert.deepEqual(nums(state.stack[0].prs), [9, 10]);
  assert.equal(state.stack[0].baseSha, state.inFlight.candidateSha);
  assert.equal(state.stack[0].compareSha, BASE0);
});
