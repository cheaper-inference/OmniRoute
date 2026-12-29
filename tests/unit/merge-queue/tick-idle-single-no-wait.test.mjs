import assert from "node:assert/strict";
import test from "node:test";
import { selectBatch } from "../../../scripts/merge-queue/eligibility.mjs";
import { createHarness } from "./helpers/tick-fakes.mjs";

const NO_WAIT_NOTE = "idle queue with one eligible PR: skipped batch.maxWaitMinutes";

function queue({ minSize = 1 } = {}) {
  const h = createHarness({ mode: "live" });
  h.config.batch = {
    ...h.config.batch,
    adaptive: true,
    startSize: 8,
    minSize,
    maxWaitMinutes: 3,
  };
  // The fake selector never waits. Use the real selector to exercise the batch window.
  h.modules.eligibility.selectBatch = selectBatch;
  return h;
}

test("an idle queue starts a batch with one freshly approved FIFO PR", async () => {
  const h = queue();
  h.addPr(1, { minute: 60 });

  const { decisions, state } = await h.tick();

  assert.deepEqual(state.inFlight?.prs.map((p) => p.n) ?? [], [1], decisions.join(" | "));
  assert.equal(h.world.composeCalls.length, 1);
  assert.ok(decisions.includes(NO_WAIT_NOTE), decisions.join(" | "));
});

test("an idle queue waits for the window with two freshly approved FIFO PRs", async () => {
  const h = queue();
  h.addPr(1, { minute: 60 });
  h.addPr(2, { minute: 60 });

  const { decisions, state } = await h.tick();

  assert.equal(state.inFlight, null);
  assert.equal(h.world.composeCalls.length, 0);
  assert.ok(
    decisions.includes("waiting: 2/8 eligible; oldest approval waited 0 of 3 min"),
    decisions.join(" | ")
  );
});

test("a candidate in flight keeps one more eligible FIFO PR from starting a batch", async () => {
  const h = queue();
  h.addPr(1, { minute: 56 });
  const { state: before } = await h.tick();
  assert.deepEqual(
    before.inFlight?.prs.map((p) => p.n),
    [1]
  );
  const compositions = h.world.composeCalls.length;
  h.addPr(2, { minute: 60 });

  const { state } = await h.tick();

  assert.equal(state.inFlight?.batchId, before.inFlight.batchId);
  assert.equal(h.world.composeCalls.length, compositions);
});

test('a single freshly approved FIFO PR waits before stacking with inFlightSnapshot "full"', async () => {
  const h = queue();
  h.config.parallel.stacked = 2;
  h.config.inFlightSnapshot = "full";
  h.addPr(1, { minute: 56 });
  const { state: before } = await h.tick();
  assert.deepEqual(
    before.inFlight?.prs.map((p) => p.n),
    [1]
  );

  h.addPr(2, { minute: 60 });
  const { decisions, state } = await h.tick();

  assert.equal(state.inFlight?.batchId, before.inFlight.batchId);
  assert.deepEqual(state.stack ?? [], [], decisions.join(" | "));
  assert.ok(
    decisions.includes("chain not extended: 1/8 eligible; oldest approval waited 0 of 3 min"),
    decisions.join(" | ")
  );
});

test("an idle queue with one eligible FIFO PR still honours batch.minSize", async () => {
  const h = queue({ minSize: 2 });
  h.addPr(1, { minute: 60 });

  const { decisions, state } = await h.tick();

  assert.equal(state.inFlight, null);
  assert.equal(h.world.composeCalls.length, 0);
  assert.ok(
    decisions.includes("waiting: 1 eligible PR(s), below batch.minSize 2"),
    decisions.join(" | ")
  );
});

test("an idle queue starts the eligible FIFO PR when another queued PR fails its gates", async () => {
  const h = queue();
  h.addPr(1, { minute: 60 });
  h.addPr(2, { minute: 60 });
  h.world.prGates.set(2, "failure");

  const { decisions, state } = await h.tick();

  assert.deepEqual(state.inFlight?.prs.map((p) => p.n) ?? [], [1], decisions.join(" | "));
  assert.equal(h.world.composeCalls.length, 1);
});

test("an idle queue starts an older FIFO PR without logging a skipped wait", async () => {
  const h = queue();
  h.addPr(1, { minute: 56 });

  const { decisions, state } = await h.tick();

  assert.deepEqual(state.inFlight?.prs.map((p) => p.n) ?? [], [1], decisions.join(" | "));
  assert.ok(!decisions.includes(NO_WAIT_NOTE), decisions.join(" | "));
});
