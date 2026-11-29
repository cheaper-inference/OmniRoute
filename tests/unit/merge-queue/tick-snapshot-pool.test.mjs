// omni-queue tick: the labeled PRs read side by side (config.snapshotConcurrency, pool.mjs) give
// the same tick as reading them one at a time: same decisions, same saved state, same writes in
// the same order, same log, whatever order the reads finish in.
import assert from "node:assert/strict";
import test from "node:test";
import { validateConfig, loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  SNAPSHOT_CONCURRENCY_DEFAULT,
  SNAPSHOT_CONCURRENCY_MAX,
  settleWithLimit,
} from "../../../scripts/merge-queue/pool.mjs";
import { createHarness } from "./helpers/tick-fakes.mjs";

const PRS = 14;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * One tick over PRS labeled PRs, read `concurrency` at once (undefined = the default). Reads of
 * a PR answer after a delay that makes later PRs finish first; #7's read fails; #4 carries a
 * block label; every third PR gets an eligibility comment and #10 loses its label.
 */
async function tickWith(concurrency) {
  const h = createHarness();
  if (concurrency !== undefined) h.config.snapshotConcurrency = concurrency;
  for (let n = 1; n <= PRS; n++) h.addPr(n);
  h.gh.pulls.get(4).labels.push(h.config.blockLabels[0]);
  h.world.eligibilityActions = (pr) => {
    if (pr.number === 10) return [{ type: "removeLabel", pr: 10, label: h.config.label }];
    if (pr.number % 3 === 0) {
      return [{ type: "comment", pr: pr.number, key: "note", body: `note for #${pr.number}` }];
    }
    return [];
  };
  let running = 0;
  let widest = 0;
  const slow = (name) => {
    const original = h.gh[name].bind(h.gh);
    h.gh[name] = async (n, ...rest) => {
      running += 1;
      widest = Math.max(widest, running);
      try {
        await pause((PRS - n) % 5);
        if (name === "getPull" && n === 7) throw new Error("boom on #7");
        return await original(n, ...rest);
      } finally {
        running -= 1;
      }
    };
  };
  slow("getPull");
  slow("listIssueTimeline");
  const result = await h.tick();
  return {
    widest,
    decisions: result.decisions,
    state: await h.state(),
    writes: h.gh.writes.map(({ method, args }) => ({ method, args })),
    logs: [...h.logs],
  };
}

test("reading the labeled PRs side by side gives the tick of reading them one at a time", async () => {
  const serial = await tickWith(1);
  const pooled = await tickWith(8);
  assert.equal(serial.widest, 1, "concurrency 1 reads one PR at a time");
  assert.ok(pooled.widest > 1, `concurrency 8 overlaps the reads (widest ${pooled.widest})`);
  assert.ok(pooled.widest <= 8);
  assert.deepEqual(pooled.decisions, serial.decisions);
  assert.deepEqual(pooled.state, serial.state);
  assert.deepEqual(pooled.writes, serial.writes);
  assert.deepEqual(pooled.logs, serial.logs);
  // The scenario did what it says: a failed read, a comment, a label removal, a batch.
  assert.ok(serial.decisions.some((line) => line.includes("#7: snapshot failed (boom on #7)")));
  assert.ok(serial.writes.some((w) => w.method === "removeLabel"));
  assert.ok(serial.writes.some((w) => w.method === "commentOnce"));
  assert.ok(serial.state.inFlight, "a batch was composed");
});

test("without config.snapshotConcurrency the tick reads SNAPSHOT_CONCURRENCY_DEFAULT at once", async () => {
  const run = await tickWith(undefined);
  assert.equal(SNAPSHOT_CONCURRENCY_DEFAULT, 8);
  assert.ok(run.widest > 1 && run.widest <= SNAPSHOT_CONCURRENCY_DEFAULT);
  assert.deepEqual(run.decisions, (await tickWith(1)).decisions);
});

test("config.snapshotConcurrency is an integer from 1 to SNAPSHOT_CONCURRENCY_MAX", () => {
  const shipped = { ...loadConfig() };
  assert.equal(SNAPSHOT_CONCURRENCY_MAX, 10);
  for (const ok of [1, 8, 10]) {
    assert.equal(validateConfig({ ...shipped, snapshotConcurrency: ok }).ok, true, String(ok));
  }
  for (const bad of [0, 11, 2.5, "8", null]) {
    const result = validateConfig({ ...shipped, snapshotConcurrency: bad });
    assert.equal(result.ok, false, String(bad));
    assert.ok(result.errors.some((e) => e.startsWith("snapshotConcurrency:")));
  }
});

test("settleWithLimit keeps the input order, bounds the width and settles every item", async () => {
  let running = 0;
  let widest = 0;
  const results = await settleWithLimit([5, 1, 4, 2, 3, 0], 3, async (ms, i) => {
    running += 1;
    widest = Math.max(widest, running);
    await pause(ms);
    running -= 1;
    if (i === 2) throw new Error("third");
    return ms * 10;
  });
  assert.equal(widest, 3);
  assert.deepEqual(
    results.map((r) => (r.ok ? r.value : r.error.message)),
    [50, 10, "third", 20, 30, 0]
  );
  assert.deepEqual(await settleWithLimit([], 8, async () => 1), []);
});
