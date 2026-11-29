// omni-queue tick: config.inFlightSnapshot "batch" (tick leanSnapshot). With a candidate in
// flight the tick reads only that candidate's PRs, withdraws and lands exactly as a tick that reads
// every labeled PR, and the dashboard keeps the queue table of the last full read.
import assert from "node:assert/strict";
import test from "node:test";
import { DASHBOARD_LABEL, dashboardTitle } from "../../../scripts/merge-queue/contracts.mjs";
import {
  MAX_BODY_CHARS,
  QUEUE_KEPT_TEXT,
  keepQueueSection,
  renderDashboard,
  upsertDashboard,
} from "../../../scripts/merge-queue/dashboard.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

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
