// The base check without quality.yml's base-check-unit shards (C4, 2026-11-30).
//
// Those shards ran the whole unit suite on the bare base under the check name of
// "Fast Quality Gates (N/4)", which the classifier reads as "Fast Quality Gates": they mirrored
// the impacted unit tests that ran inside that job. With the impacted subset moved to a shadow
// job, "Fast Quality Gates" runs gates only, and a unit failure of the bare base must explain a
// batch only through ci.yml's own unit check ("Unit Tests (N/16)"), never through a gate job.
//
// Each case runs real ticks (real classify, real checks verdict) against the in-memory fakes: a
// red batch whose CI reported `jobs`, on a base whose recorded base check failed `baseJobs`
// (the signatures the tick extracts from the bare base's check runs, with the real extractor).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";
import * as realChecks from "../../../scripts/merge-queue/checks.mjs";
import { extractSignatures, normalizeCheckName } from "../../../scripts/merge-queue/classify.mjs";
import { baseCheckRef } from "../../../scripts/merge-queue/contracts.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const ROOT = new URL("../../../", import.meta.url);
const workflow = (name) => load(readFileSync(new URL(`.github/workflows/${name}`, ROOT), "utf8"));
const quality = workflow("quality.yml");
const ci = workflow("ci.yml");
const BASE0 = fakeSha("base-0");

/** The check names of a job for each matrix shard, as GitHub reports them. */
function checkNames(job) {
  const shards = job.strategy?.matrix?.shard ?? [null];
  return shards.map((shard) =>
    String(job.name).replaceAll(/\$\{\{\s*matrix\.shard\s*\}\}/g, String(shard))
  );
}

const FAST_GATES = quality.jobs["fast-gates"].name;
const UNIT = checkNames(ci.jobs["test-unit"]);
// The removed shards' check name (what a base check reported until C4), for the control.
const OLD_SHARD = "Fast Quality Gates (2/4)";
// The gates step's own failure line (an annotation with no path and no title).
const GATE_FAILED = (gate) => ({
  path: null,
  title: null,
  message: `1 gate(s) failed: ${gate}`,
  level: "failure",
});

/** A live harness with the real checks verdict and no re-run of failed jobs. */
function harness() {
  const h = createHarness({ mode: "live", flakyReruns: 0 });
  h.deps.modules = { ...h.modules, checks: realChecks };
  h.config.deterministicChecks = [];
  return h;
}

/** Record a red base check on BASE0 whose bare base failed `baseJobs` ({name, annotations}). */
async function redBase(h, baseJobs) {
  const runs = baseJobs.map(({ name }, i) => ({ id: 9000 + i, name, conclusion: "failure" }));
  const annotations = Object.fromEntries(
    baseJobs.map(({ annotations = [] }, i) => [9000 + i, annotations])
  );
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [
    {
      baseSha: BASE0,
      ref: baseCheckRef(BASE, BASE0),
      status: "red",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: extractSignatures(runs, annotations),
    },
  ];
  assert.equal((await h.store.save(BASE, state, version, "seed: base red")).ok, true);
}

/** Start a batch of PR 1 on BASE0, report `jobs` and the required checks, then tick. */
async function redBatch(h, jobs) {
  h.gh.branches.set(BASE, BASE0);
  h.addPr(1);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.ok(f, "a batch is in flight");
  assert.equal(f.baseSha, BASE0);
  h.clock.advance(1);
  const at = h.clock.now();
  const checkSuiteId = h.workflowRun(f.candidateSha, {
    headBranch: f.candidateRef,
    status: "completed",
    conclusion: "failure",
  });
  // The aggregate gates fail with the job they need; the other required checks pass.
  const aggregate = new Set(h.config.aggregateChecks);
  const all = [
    ...jobs,
    ...h.config.requiredChecks.map((name) => ({
      name,
      conclusion: aggregate.has(name) ? "failure" : "success",
    })),
  ];
  h.gh.checkRuns.set(
    f.candidateSha,
    all.map(({ name, annotations = [], conclusion = "failure" }) => {
      const id = h.world.runSeq++;
      if (annotations.length) h.gh.annotations.set(id, annotations);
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
        checkSuiteId,
      };
    })
  );
  h.clock.advance(1);
  await h.tick();
  return h.state();
}

const isBaseRed = (state) => state.paused?.reason === "base-red";
const blamed = (h, state) =>
  state.paused === null && state.counters.culprits === 1 && h.gh.pulls.get(1).labels.length === 0;

test("the workflows: a gate job and a unit job are different checks for the classifier", () => {
  assert.equal(FAST_GATES, "Fast Quality Gates");
  assert.equal(quality.jobs["base-check-unit"], undefined, "no unit shards in quality.yml");
  assert.ok(UNIT.length > 1, "ci.yml's unit suite is sharded");
  const unitCheck = normalizeCheckName(UNIT[0]);
  for (const name of UNIT) assert.equal(normalizeCheckName(name), unitCheck, name);
  assert.notEqual(unitCheck, FAST_GATES);
  // What made the removed shards load-bearing: their name read as the gate job.
  assert.equal(normalizeCheckName(OLD_SHARD), FAST_GATES);
});

test("a gate failure of a batch is not explained by a base whose unit suite fails", async () => {
  // The batch's Fast Quality Gates failed without a test-level key (a step outside the gates
  // loop, say the scanner preparation); the bare base fails unit tests only.
  const h = harness();
  await redBase(h, [{ name: UNIT[4] }, { name: "Gate / CI" }]);
  const state = await redBatch(h, [{ name: FAST_GATES }]);
  assert.equal(isBaseRed(state), false, JSON.stringify(state.paused));
  assert.ok(blamed(h, state), "the PR is blamed and dequeued");

  // Control: the same bare base when it still reported the shards (before C4) would have
  // explained it by check name alone, and the PR would have stayed queued behind a base-red.
  const before = harness();
  await redBase(before, [{ name: OLD_SHARD }, { name: "Gate / Quality" }]);
  const old = await redBatch(before, [{ name: FAST_GATES }]);
  assert.equal(isBaseRed(old), true);
  assert.deepEqual(before.gh.pulls.get(1).labels, ["omni-queue"]);
});

test("a unit failure of a batch is base-red when the bare base fails ci.yml's unit check", async () => {
  // node:test emits no failure annotation: both keys empty, matched by check name across shards.
  const h = harness();
  await redBase(h, [{ name: UNIT.at(-1) }, { name: "Gate / CI" }]);
  const state = await redBatch(h, [{ name: UNIT[2] }]);
  assert.equal(isBaseRed(state), true, JSON.stringify(state));
  assert.match(state.paused.detail, /matched by check name only/);
  assert.equal(state.counters.culprits, 0);
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"], "the PR stays queued");
});

test("a gate failure of a batch is base-red when the bare base fails the same gate", async () => {
  const h = harness();
  await redBase(h, [{ name: FAST_GATES, annotations: [GATE_FAILED("cycles")] }]);
  const state = await redBatch(h, [{ name: FAST_GATES, annotations: [GATE_FAILED("cycles")] }]);
  assert.equal(isBaseRed(state), true, JSON.stringify(state));
  assert.deepEqual(h.gh.pulls.get(1).labels, ["omni-queue"]);

  // Another gate, or only the unit suite, on the bare base: the PR is blamed.
  for (const baseJobs of [
    [{ name: FAST_GATES, annotations: [GATE_FAILED("deps")] }],
    [{ name: UNIT[0] }],
  ]) {
    const other = harness();
    await redBase(other, baseJobs);
    const red = await redBatch(other, [{ name: FAST_GATES, annotations: [GATE_FAILED("cycles")] }]);
    assert.equal(isBaseRed(red), false, JSON.stringify(baseJobs));
    assert.ok(blamed(other, red), JSON.stringify(baseJobs));
  }
});
