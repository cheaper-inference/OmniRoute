// config.parallel.stackReadMinutes (tick leanSnapshot): with config.inFlightSnapshot "batch" a
// chain of stacked candidates grew only on the tick that opened the root batch or on a promotion,
// the two ticks that read every labeled PR, so a PR approved during the flight waited for the next
// landing (measured: one chain in two days). With the key, a tick whose chain can take one more
// link reads every labeled PR again once that many minutes passed since the last full read.
// Without the key nothing changes: no read more, no state field.
// The harness's fake selectBatch never waits: these scenarios run the real one.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { candidateRef, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import { selectBatch } from "../../../scripts/merge-queue/eligibility.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
/** The PR approved while the root batch is in flight. */
const LATE = 109;
const nums = (prs) => prs.map((p) => p.n);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** How many times the ticks read PR #n (a PR outside the chain is read by a full read only). */
const readsOf = (h, n) =>
  h.gh.reads.filter((r) => r.method === "getPull" && r.args[0] === n).length;
/** The line of a tick that makes the periodic full read (tick leanSnapshot), with the key at 5. */
const PERIODIC =
  "periodic full read: the chain can take one more link (parallel.stackReadMinutes 5)";
/** The lines of a tick's log about a periodic full read: [PERIODIC] when it made one, else []. */
const periodic = (result) => result.decisions.filter((line) => /periodic full read/.test(line));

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
 * A live merge-ff harness as the queue runs today (stacked 2, inFlightSnapshot "batch", adaptive
 * window 8, batch.maxWaitMinutes 10, the real selectBatch) with `count` PRs approved from 11:01
 * on, one a minute (the clock reads 12:00). `stackReadMinutes` undefined leaves the key out.
 */
async function queue(count, options = {}) {
  const {
    stackReadMinutes,
    stacked = 2,
    prefixes = 1,
    snapshot = "batch",
    baseGreen = true,
  } = options;
  const h = createHarness({ mode: "live" });
  h.config.batch = {
    ...h.config.batch,
    adaptive: true,
    startSize: 8,
    maxSize: 12,
    minSize: 1,
    windowFloor: 1,
    maxWaitMinutes: 10,
  };
  h.config.parallel = {
    prefixes,
    stacked,
    ...(stackReadMinutes === undefined ? {} : { stackReadMinutes }),
  };
  h.config.inFlightSnapshot = snapshot;
  h.modules.eligibility.selectBatch = selectBatch;
  if (baseGreen) await greenBase(h);
  for (const n of range(1, count)) h.addPr(n);
  return h;
}

/** Tick once, the CI of the candidate in flight and of every link reported first when `ci`. */
async function step(h, { ci = false } = {}) {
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

/** The root batch of #1 to #8 opened at 12:00, nothing else labeled: no link. */
async function rootInFlight(options) {
  const h = await queue(8, options);
  const { state } = await step(h);
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8));
  assert.equal(state.stack, undefined, "nothing left over to stack");
  return h;
}

/** `minutes` later, #LATE is approved at that very minute. */
function approveLate(h, minutes) {
  h.clock.advance(minutes);
  const sinceEleven = (Date.parse(h.clock.now()) - Date.parse("2026-11-13T11:00:00.000Z")) / 60_000;
  h.addPr(LATE, { minute: sinceEleven });
}

test("a PR labeled during the flight is stacked once stackReadMinutes passed", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  approveLate(h, 6);
  const { result, state } = await step(h);
  assert.deepEqual(nums(state.inFlight.prs), range(1, 8), "the root still under test");
  assert.equal(state.stack?.length, 1, `a link is stacked: ${result.decisions.join(" | ")}`);
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
  assert.equal(state.stack[0].baseSha, state.inFlight.candidateSha, "on the root's commit");
  assert.equal(state.stack[0].compareSha, BASE0, "naming the landed tip");
  assert.equal(state.lastFullReadAt, h.clock.now(), "the full read is timed");
  assert.deepEqual(periodic(result), [PERIODIC], "the tick log names the periodic read");
});

test("before stackReadMinutes the tick stays lean and stacks nothing", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  approveLate(h, 2);
  let { result, state } = await step(h);
  assert.equal(state.stack, undefined);
  assert.equal(readsOf(h, LATE), 0, "the PR outside the chain is not read");
  assert.deepEqual(periodic(result), [], "a lean tick logs no periodic read");
  h.clock.advance(2); // 4 min after the tick that opened the root batch
  ({ result, state } = await step(h));
  assert.equal(state.stack, undefined);
  assert.equal(readsOf(h, LATE), 0);
  assert.deepEqual(periodic(result), []);
  h.clock.advance(1); // 5 min: due
  ({ result, state } = await step(h));
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
  assert.deepEqual(periodic(result), [PERIODIC]);
});

test("the next periodic read counts from the last full read, not from the root batch", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  h.clock.advance(6);
  let { state } = await step(h); // a full read with nothing to stack
  assert.equal(state.stack, undefined);
  assert.equal(state.lastFullReadAt, h.clock.now());
  const readAt = h.clock.now();
  approveLate(h, 4); // 10 min after the root, 4 after the full read
  ({ state } = await step(h));
  assert.equal(state.stack, undefined, "4 min after the last full read: lean");
  assert.equal(readsOf(h, LATE), 0);
  assert.equal(state.lastFullReadAt, readAt, "a lean tick leaves the time as it is");
  h.clock.advance(1);
  ({ state } = await step(h));
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
});

/** #1 to #8 and the link of #9 and #10 in flight; the root batch lands and the link is promoted. */
async function promoted(options) {
  const h = await queue(10, options);
  let { state } = await step(h);
  assert.deepEqual(nums(state.stack[0].prs), [9, 10]);
  const link = state.stack[0];
  h.runCi(state.inFlight.candidateSha);
  let result;
  ({ result, state } = await step(h));
  assert.equal(h.gh.pulls.get(1).merged, true, "the root landed");
  assert.equal(state.inFlight.batchId, link.batchId, "the link is promoted, still under test");
  assert.equal(state.stack, undefined);
  return { h, state, result };
}

test("a promotion that reads every labeled PR is a full read: the next periodic one counts from it", async () => {
  const { h, state: atPromotion, result: promotion } = await promoted({ stackReadMinutes: 5 });
  const readAt = h.clock.now();
  assert.equal(atPromotion.lastFullReadAt, readAt);
  assert.deepEqual(periodic(promotion), [], "the read of a promotion is not logged as periodic");
  approveLate(h, 4);
  let { state } = await step(h);
  assert.equal(state.stack, undefined, "4 min after the promotion: lean");
  assert.equal(readsOf(h, LATE), 0);
  h.clock.advance(1);
  ({ state } = await step(h));
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
  assert.equal(state.stack[0].baseSha, state.inFlight.candidateSha, "on the promoted link");
});

test("without the key the chain grows only on the opening tick or a promotion", async () => {
  const h = await rootInFlight();
  approveLate(h, 6);
  let { result, state } = await step(h);
  assert.equal(state.stack, undefined);
  assert.deepEqual(periodic(result), [], "nothing is logged without the key");
  h.clock.advance(20);
  ({ result, state } = await step(h));
  assert.equal(state.stack, undefined);
  assert.equal(readsOf(h, LATE), 0, "no request more than today");
  assert.equal("lastFullReadAt" in state, false, "no state field");
  assert.deepEqual(periodic(result), []);
  // The PR was there to take: once the root batch lands it opens the next one.
  ({ state } = await step(h, { ci: true }));
  assert.equal(h.gh.pulls.get(1).merged, true, "the root landed");
  assert.deepEqual(nums(state.inFlight.prs), [LATE]);
  assert.equal("lastFullReadAt" in state, false);
  // A promotion reads every labeled PR as before, and times nothing.
  const { state: atPromotion, result: promotion } = await promoted();
  assert.equal("lastFullReadAt" in atPromotion, false);
  assert.deepEqual(periodic(promotion), []);
});

test("no full read while the chain cannot grow (round, base check, chain full)", async (t) => {
  await t.test("chain full: the root batch and its link", async () => {
    const h = await queue(10, { stackReadMinutes: 5 });
    let { state } = await step(h);
    assert.deepEqual(nums(state.inFlight.prs), range(1, 8));
    assert.deepEqual(nums(state.stack[0].prs), [9, 10]);
    approveLate(h, 6);
    ({ state } = await step(h));
    assert.equal(readsOf(h, LATE), 0);
    assert.equal(state.stack.length, 1);
  });

  await t.test("a bisection segment in flight", async () => {
    const h = await rootInFlight({ stackReadMinutes: 5 });
    h.world.culprits.add(3);
    approveLate(h, 6);
    let { state } = await step(h, { ci: true });
    assert.ok(state.inFlight.bisect, "the red root batch is bisected");
    h.clock.advance(6);
    ({ state } = await step(h));
    assert.ok(state.inFlight.bisect);
    assert.equal(readsOf(h, LATE), 0);
    assert.equal(state.stack, undefined);
  });

  await t.test("a base check in flight", async () => {
    const h = await rootInFlight({ stackReadMinutes: 5, baseGreen: false });
    h.world.culprits.add(3);
    approveLate(h, 6);
    let { state } = await step(h, { ci: true });
    assert.equal(state.inFlight.kind, "base-check", "no green verdict of the base: checked first");
    h.clock.advance(6);
    ({ state } = await step(h));
    assert.equal(state.inFlight.kind, "base-check");
    assert.equal(readsOf(h, LATE), 0);
    assert.equal(state.stack, undefined);
  });

  await t.test("a parallel round: the key adds no read to the ones a round makes", async () => {
    const reads = {};
    for (const stackReadMinutes of [undefined, 5]) {
      const h = await rootInFlight({ stackReadMinutes, prefixes: 3 });
      h.world.culprits.add(3);
      approveLate(h, 6);
      let { state } = await step(h, { ci: true });
      assert.ok(state.round, "the red root batch goes to a round");
      h.clock.advance(6);
      ({ state } = await step(h));
      assert.ok(state.round);
      assert.equal(state.stack, undefined);
      reads[stackReadMinutes ?? "none"] = readsOf(h, LATE);
    }
    assert.equal(reads[5], reads.none);
  });
});

test("a tick that hit the rate limit stays lean", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  h.hits = 0;
  // The App's client counts its rate-limited answers (github.rateLimitHits).
  h.gh.rateLimitHits = () => h.hits;
  const listOpenPulls = h.gh.listOpenPulls.bind(h.gh);
  h.gh.listOpenPulls = async (...args) => {
    h.hits += 1; // the listing met a secondary limit and waited it out
    return listOpenPulls(...args);
  };
  approveLate(h, 6);
  let { result, state } = await step(h);
  assert.equal(state.stack, undefined);
  assert.equal(readsOf(h, LATE), 0);
  assert.deepEqual(periodic(result), []);
  // The next run starts a new client, whose count is 0 again.
  h.gh.listOpenPulls = listOpenPulls;
  h.hits = 0;
  ({ state } = await step(h));
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
});

test("a rate limit met earlier in the run, in another base's tick, keeps this tick lean", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  // One client serves every base a run visits, and its count (github.rateLimitHits) is the
  // run's: the hit came before this tick was built, and the tick itself meets none.
  h.gh.rateLimitHits = () => 1;
  approveLate(h, 6);
  let { result, state } = await step(h);
  assert.equal(state.stack, undefined, "due and able to grow, but the run was rate-limited");
  assert.equal(readsOf(h, LATE), 0);
  assert.deepEqual(periodic(result), []);
  // The next run starts a new client, whose count is 0 again.
  h.gh.rateLimitHits = () => 0;
  ({ result, state } = await step(h));
  assert.deepEqual(nums(state.stack[0].prs), [LATE]);
  assert.deepEqual(periodic(result), [PERIODIC]);
});

test('inFlightSnapshot "full" reads every PR on every tick: the key writes no state', async () => {
  const h = await rootInFlight({ stackReadMinutes: 5, snapshot: "full" });
  approveLate(h, 1);
  const { state } = await step(h);
  assert.equal(readsOf(h, LATE), 1);
  assert.equal("lastFullReadAt" in state, false);
});

test("lastFullReadAt goes when nothing is in flight", async () => {
  const h = await rootInFlight({ stackReadMinutes: 5 });
  h.clock.advance(6);
  let { state } = await step(h);
  assert.equal(state.lastFullReadAt, h.clock.now());
  ({ state } = await step(h, { ci: true }));
  assert.equal(state.inFlight, null, "the root landed and nothing else is labeled");
  assert.equal("lastFullReadAt" in state, false);
});

test("the shipped config makes the periodic full read every 5 minutes (owner, 2026-12-04)", () => {
  const shipped = loadConfig();
  assert.equal(shipped.parallel.stackReadMinutes, 5);
  // The key acts only on a chain whose ticks are lean, which the shipped config has.
  assert.ok(shipped.parallel.stacked > 1, "a chain of stacked candidates");
  assert.equal(shipped.inFlightSnapshot, "batch");
});

test("validateState: lastFullReadAt is an ISO time when present", async () => {
  const state = await createHarness().state();
  assert.deepEqual(validateState({ ...state, lastFullReadAt: "2026-11-13T12:00:00.000Z" }), []);
  for (const bad of ["soon", 5, null]) {
    assert.deepEqual(validateState({ ...state, lastFullReadAt: bad }), ["lastFullReadAt"]);
  }
});
