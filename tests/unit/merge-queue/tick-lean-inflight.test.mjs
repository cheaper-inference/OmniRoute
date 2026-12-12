// omni-queue tick: config.inFlightSnapshot "batch" (tick leanSnapshot). With a candidate in
// flight the tick reads only that candidate's PRs, withdraws and lands exactly as a tick that reads
// every labeled PR, and the dashboard keeps the queue table of the last full read.
import assert from "node:assert/strict";
import test from "node:test";
import {
  DASHBOARD_LABEL,
  candidateRef,
  dashboardTitle,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  MAX_BODY_CHARS,
  QUEUE_KEPT_TEXT,
  keepQueueSection,
  renderDashboard,
  upsertDashboard,
} from "../../../scripts/merge-queue/dashboard.mjs";
import {
  LINT_RED,
  decided,
  entryOf,
  greenBase as greenTip,
  harness as preflightHarness,
  report,
  store,
} from "./helpers/preflight-fakes.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const PRS = 10;
const pulled = (h) => h.gh.reads.filter((r) => r.method === "getPull").map((r) => r.args[0]);

async function composed(snapshot) {
  const h = createHarness();
  h.config.inFlightSnapshot = snapshot;
  for (let n = 1; n <= PRS; n++) h.addPr(n);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.ok(f && f.prs.length < PRS, "a batch of some of the labeled PRs is in flight");
  return { h, f };
}

test("with a candidate in flight, batch reads the candidate's PRs only; full reads them all", async () => {
  for (const [snapshot, expected] of [
    ["batch", (f) => f.prs.map((p) => p.n)],
    ["full", () => Array.from({ length: PRS }, (_, i) => i + 1)],
  ]) {
    const { h, f } = await composed(snapshot);
    h.gh.reads.length = 0;
    const result = await h.tick();
    assert.ok(
      result.decisions.some((line) => line.includes("checks pending")),
      snapshot
    );
    assert.deepEqual(
      [...pulled(h)].sort((a, b) => a - b),
      expected(f).sort((a, b) => a - b),
      snapshot
    );
  }
});

test("a tick that composes reads every labeled PR, batch or not", async () => {
  const h = createHarness();
  h.config.inFlightSnapshot = "batch";
  for (let n = 1; n <= PRS; n++) h.addPr(n);
  await h.tick();
  assert.deepEqual(pulled(h).length, PRS);
});

/**
 * Compose, then, with the candidate in flight: #a of the batch loses the queue label, #b is
 * closed, #c gets a new head; one tick with checks pending, then green CI and the landing tick.
 */
async function withdrawals(snapshot) {
  const { h, f } = await composed(snapshot);
  const [a, b, c] = f.prs.map((p) => p.n);
  const pull = (n) => h.gh.pulls.get(n);
  pull(a).labels = pull(a).labels.filter((l) => l !== h.config.label);
  pull(b).state = "closed";
  pull(c).headSha = fakeSha(`moved-${c}`);
  const pending = await h.tick();
  h.runCi(f.candidateSha);
  const landing = await h.tick();
  return {
    decisions: [pending.decisions, landing.decisions],
    state: await h.state(),
    writes: h.gh.writes.map(({ method, args }) => ({ method, args })),
    lands: h.world.lands,
  };
}

test("a removed label, a closed PR and a new head in the batch: batch handles them as full", async () => {
  const full = await withdrawals("full");
  const batch = await withdrawals("batch");
  assert.deepEqual(batch.decisions, full.decisions);
  assert.deepEqual(batch.state, full.state);
  assert.deepEqual(batch.writes, full.writes);
  assert.deepEqual(batch.lands, full.lands);
  // The scenario did what it says: the landing tick re-read the batch, left the three PRs out and
  // composed the rest again.
  const rejected = full.state.history.find((e) => e.type === "land-rejected");
  assert.ok(rejected, "the changed batch is not landed");
  assert.match(rejected.detail, /queue label removed; #\d+ closed; #\d+ head moved/);
  assert.equal(full.state.inFlight.prs.length, batch.state.inFlight.prs.length);
});

const STATE = {
  version: 1,
  base: BASE,
  paused: null,
  inFlight: null,
  baseChecks: [],
  shadow: { processed: {} },
  counters: {},
  history: [],
};
const CONFIG = { mode: "live", label: "omni-queue", landing: { mode: "merge-ff" }, batch: {} };
const NOW = "2026-11-13T12:00:00.000Z";
const render = (queue, extra = {}) =>
  renderDashboard({
    base: BASE,
    state: STATE,
    queue,
    config: CONFIG,
    now: NOW,
    runUrl: null,
    ...extra,
  });
// Not eligible: the waiting rule (nothing in flight, eligible PRs) does not fire, as with a
// candidate in flight, the only case a tick keeps the queue table.
const ENTRY = {
  number: 7,
  title: "PR seven",
  author: "dev7",
  eligible: false,
  reasons: [{ code: "draft", detail: "PR is a draft" }],
  labeledAt: NOW,
};

test("renderDashboard queueKept: a completed tick's body with a placeholder queue section", () => {
  const kept = render(null, { queueKept: true });
  assert.ok(kept.includes(QUEUE_KEPT_TEXT));
  // A completed tick: the heartbeat line, as with the queue read.
  const full = render([ENTRY]);
  const heartbeat = (body) => body.split("\n").find((line) => line.includes("eartbeat")) ?? null;
  assert.equal(heartbeat(kept), heartbeat(full));
  assert.ok(!render(null).includes(QUEUE_KEPT_TEXT), "the failure path keeps its own text");
});

test("keepQueueSection puts the previous queue table in place of the placeholder", () => {
  const previous = render([ENTRY]);
  const kept = render(null, { queueKept: true });
  const merged = keepQueueSection(kept, previous);
  assert.equal(merged, previous, "same state: the kept body is the full one");
  assert.ok(merged.includes("PR seven"));
  assert.equal(keepQueueSection(kept, "no sections here"), kept);
  assert.equal(keepQueueSection(kept, null), kept);
  const huge = previous.replace("PR seven", "x".repeat(MAX_BODY_CHARS));
  assert.equal(keepQueueSection(kept, huge), kept, "never over MAX_BODY_CHARS");
});

test("upsertDashboard keepQueue: no PATCH when only the queue table was not read", async () => {
  const previous = render([ENTRY]);
  const patches = [];
  const gh = {
    listIssues: async () => [
      { number: 42, title: dashboardTitle(BASE), labels: [DASHBOARD_LABEL], body: previous },
    ],
    updateIssue: async (n, patch) => patches.push([n, patch]),
    createIssue: async () => {
      throw new Error("no create expected");
    },
  };
  const body = render(null, { queueKept: true });
  assert.equal(await upsertDashboard({ gh, base: BASE, body, keepQueue: true }), 42);
  assert.deepEqual(patches, []);
  // Without keepQueue the placeholder would overwrite the table.
  await upsertDashboard({ gh, base: BASE, body });
  assert.equal(patches.length, 1);
});

// ── the suspects of a red batch (M14) and a pause, batch against full ──

const BASE0 = fakeSha("base-0");
const JOB = "Unit Tests (3/8)";
const ofType = (state, type) => state.history.filter((e) => e.type === type);

/** A node:test log whose failing file is `file`. */
function nodeLog(file) {
  return [
    `✖ ${file} (12ms)`,
    "  AssertionError",
    "",
    "✖ failing tests:",
    "",
    `test at ${file}:1:1`,
    `✖ ${file} (12ms)`,
    "##[error]Process completed with exit code 1.",
  ].join("\n");
}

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

/** One failed job with log `log` on the candidate `sha`, in its push run's suite. */
function failJob(h, sha, log) {
  const run = h.gh.workflowRuns.filter((r) => r.headSha === sha && r.event === "push").at(-1);
  const id = h.world.runSeq++;
  const at = h.clock.now();
  h.gh.checkRuns.get(sha).push({
    id,
    name: JOB,
    status: "completed",
    conclusion: "failure",
    startedAt: at,
    completedAt: at,
    htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/1/job/${id}`,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: run.checkSuiteId,
  });
  h.gh.jobLogs.set(id, log);
}

/**
 * A red batch whose failing test only its second PR touches. viaBaseCheck: no green base verdict,
 * so the red goes through a base check first; moveOutside: the batch's last PR gets a new head
 * before the red tick (no suspects: that PR is not in the snapshot at its head).
 */
async function redBatch(snapshot, { viaBaseCheck = false, moveOutside = false } = {}) {
  const h = createHarness({ mode: "live" });
  h.config.inFlightSnapshot = snapshot;
  if (!viaBaseCheck) await greenBase(h);
  for (let n = 1; n <= PRS; n++) {
    h.addPr(n);
    h.gh.files.set(n, [`src/lib/m${n}.ts`]);
  }
  await h.tick();
  const f = (await h.state()).inFlight;
  const culprit = f.prs[1].n;
  h.world.culprits.add(culprit);
  h.gh.files.set(culprit, [`src/lib/m${culprit}.ts`, "tests/unit/widget.test.ts"]);
  h.runCi(f.candidateSha);
  failJob(h, f.candidateSha, nodeLog("tests/unit/widget.test.ts"));
  if (moveOutside) h.gh.pulls.get(f.prs.at(-1).n).headSha = fakeSha("moved");
  const decisions = [...(await h.tick()).decisions];
  if (viaBaseCheck) {
    const check = (await h.state()).inFlight;
    assert.equal(check.kind, "base-check");
    h.runCi(check.candidateSha, { kind: "base-check" });
    decisions.push(...(await h.tick()).decisions);
  }
  const state = await h.state();
  return {
    culprit,
    suspects: ofType(state, "checks-red").map((e) => e.suspects ?? null),
    lines: decisions.filter((d) => /suspect/.test(d)).map((d) => d.replace(/\d+ ms/g, "N ms")),
    inFlight: state.inFlight,
  };
}

for (const options of [{}, { viaBaseCheck: true }, { moveOutside: true }]) {
  test(`the suspects of a red batch: batch names what full names ${JSON.stringify(options)}`, async () => {
    const full = await redBatch("full", options);
    const batch = await redBatch("batch", options);
    assert.deepEqual(batch.suspects, full.suspects);
    assert.deepEqual(batch.lines, full.lines);
    assert.deepEqual(batch.inFlight, full.inFlight);
    const named = full.suspects.at(-1);
    if (options.moveOutside) {
      assert.ok(
        full.lines.some((l) => /suspects not computed/.test(l)),
        full.lines.join("\n")
      );
    } else if (!options.viaBaseCheck) {
      assert.ok(
        named?.some((s) => s.prs.includes(full.culprit)),
        JSON.stringify(full.suspects)
      );
    } else {
      // Measured: a red that goes through a base check names no suspects today, in either mode.
      assert.deepEqual(full.suspects, [null]);
    }
  });
}

/** Compose, pause with the batch in flight, tick paused, green CI, resume, land. */
async function pausedCycle(snapshot) {
  const { h, f } = await composed(snapshot);
  const decisions = [];
  decisions.push((await h.tick({ action: "pause", reason: "maintenance" })).decisions);
  decisions.push((await h.tick()).decisions);
  h.runCi(f.candidateSha);
  decisions.push((await h.tick()).decisions);
  decisions.push((await h.tick({ action: "resume", reason: "done" })).decisions);
  decisions.push((await h.tick()).decisions);
  return {
    decisions,
    state: await h.state(),
    writes: h.gh.writes.map(({ method, args }) => ({ method, args })),
    lands: h.world.lands,
  };
}

test("a pause with a batch in flight: batch pauses, resumes and lands as full", async () => {
  const full = await pausedCycle("full");
  const batch = await pausedCycle("batch");
  assert.deepEqual(batch.decisions, full.decisions);
  assert.deepEqual(batch.state, full.state);
  assert.deepEqual(batch.writes, full.writes);
  assert.deepEqual(batch.lands, full.lands);
  assert.ok(
    full.decisions.flat().some((d) => /paused/.test(d)),
    full.decisions.flat().join("\n")
  );
  assert.equal(full.lands.length, 1, "landed after the resume");
});

// ── the pre-admission (config.preflight): what a lean tick reads besides the batch ──

/** A batch of #1..#3 (each with a green verdict) in flight, lean snapshots, two preflight slots. */
async function leanWithBatch() {
  const h = preflightHarness(true, { concurrency: 2 });
  h.config.inFlightSnapshot = "batch";
  await greenTip(h);
  const greens = {};
  for (const n of [1, 2, 3]) {
    h.addPr(n);
    greens[n] = decided(h, n, "green");
  }
  await store(h, greens);
  await h.tick();
  assert.deepEqual(
    (await h.state()).inFlight.prs.map((pr) => pr.n),
    [1, 2, 3]
  );
  /** One tick: the PRs it read besides the batch, in ascending order. */
  const readBy = async () => {
    h.gh.reads.length = 0;
    await h.tick();
    const all = pulled(h).sort((a, b) => a - b);
    assert.deepEqual(all.slice(0, 3), [1, 2, 3], "the batch is always read");
    return all.slice(3);
  };
  return { h, readBy };
}

test("the lean snapshot reads at most the free slots more PRs", async () => {
  const { h, readBy } = await leanWithBatch();
  // Seven more PRs are labeled while the batch is tested.
  for (let n = 4; n <= 10; n++) h.addPr(n);
  const statusOf = async (n) => (await entryOf(h, n))?.status;
  const withEntry = async () => {
    const found = [];
    for (let n = 4; n <= 10; n++) if (await entryOf(h, n)) found.push(n);
    return found;
  };
  // Two free slots: two PRs without an entry are read, and they start.
  const first = await readBy();
  assert.equal(first.length, 2);
  assert.ok(
    first.every((n) => n >= 4 && n <= 10),
    String(first)
  );
  assert.deepEqual(await withEntry(), first);
  assert.deepEqual([await statusOf(first[0]), await statusOf(first[1])], ["testing", "testing"]);
  // No free slot: the batch only.
  assert.deepEqual(await readBy(), []);
  // One ends green and one red: the red one is read (its label goes), and two slots are free.
  const [green, red] = first;
  report(h, await entryOf(h, green));
  report(h, await entryOf(h, red), LINT_RED);
  const second = await readBy();
  assert.equal(second.length, 3);
  assert.ok(second.includes(red), String(second));
  assert.ok(!h.gh.pulls.get(red).labels.includes(h.config.label), "the red PR lost its label");
  const started = second.filter((n) => n !== red);
  assert.ok(
    started.every((n) => !first.includes(n)),
    "PRs that had no entry yet"
  );
  assert.deepEqual(
    [await statusOf(started[0]), await statusOf(started[1])],
    ["testing", "testing"]
  );
  assert.deepEqual(
    await withEntry(),
    [...first, ...started].sort((a, b) => a - b)
  );
  assert.equal((await h.state()).inFlight.batchId, "b1", "the batch in flight is untouched");
});

/** #4..#9 wait for their own PR gates (no entry can be made for them); #10 is ready. */
async function gatedAndOneReady() {
  const { h, readBy } = await leanWithBatch();
  for (let n = 4; n <= 10; n++) h.addPr(n);
  for (let n = 4; n <= 9; n++) h.world.prGates.set(n, "pending");
  const ticks = [];
  for (let i = 0; i < 12; i++) {
    h.clock.advance(1);
    ticks.push(await readBy());
  }
  return { h, ticks };
}

test("over consecutive lean ticks every labeled PR without an entry is read", async () => {
  const { h, ticks } = await gatedAndOneReady();
  for (const read of ticks) assert.ok(read.length <= 2, `at most the free slots: ${read}`);
  const seen = [...new Set(ticks.flat())].sort((a, b) => a - b);
  assert.deepEqual(seen, [4, 5, 6, 7, 8, 9, 10]);
  assert.ok(new Set(ticks.map(String)).size > 1, "not the same PRs on every tick");
  // The one PR that could start did, behind six that cannot.
  assert.equal((await entryOf(h, 10)).status, "testing");
  for (let n = 4; n <= 9; n++) assert.equal(await entryOf(h, n), undefined, `#${n}`);
  // The same clock gives the same reads.
  assert.deepEqual((await gatedAndOneReady()).ticks, ticks);
});
