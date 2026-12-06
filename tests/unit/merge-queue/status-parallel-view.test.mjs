// What `status` (cli.mjs) and the dashboard (dashboard.mjs) show of a parallel bisection round
// (state.round, M6) and of a chain of stacked candidates (state.stack): the red batch of origin,
// each prefix or link with its batch id, size, PRs, candidate and status (testing, green, red or
// abandoned), and the decision. The states are the ones the tick saves (the M6 harness of
// tick-parallel-round.test.mjs and tick-stacked.test.mjs); display only, the tick is not touched.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  STATE_BRANCH,
  candidateRef,
  initialState,
  stateFilePath,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import {
  parallelView,
  renderDashboard,
  roundDecisionText,
} from "../../../scripts/merge-queue/dashboard.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const NOW = "2026-11-13T12:00:00Z";
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const cliConfig = { ...loadConfig(), protectedSurfaceFromBase: false };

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

/** A live harness on a green base, `prs` queued as one root batch (M6 fixture). */
async function queued(prs, culprits, parallel) {
  const h = createHarness({ mode: "live" });
  const size = parallel.stacked ? 2 : prs.length;
  h.config.batch = { ...h.config.batch, startSize: size, maxSize: size };
  h.config.parallel = parallel;
  await greenBase(h);
  for (const n of culprits) h.world.culprits.add(n);
  for (const n of prs) h.addPr(n);
  return h;
}

/** One tick, with the CI of the candidates whose batch id is in `report` (all when null). */
async function step(h, report = null) {
  h.ranShas ??= new Set();
  const before = await h.state();
  const flights = [before.inFlight, ...(before.round?.probes ?? []), ...(before.stack ?? [])];
  for (const f of flights.filter(Boolean)) {
    if ((report && !report.includes(f.batchId)) || h.ranShas.has(f.candidateSha)) continue;
    h.ranShas.add(f.candidateSha);
    h.runCi(f.candidateSha, { kind: f.kind ?? "batch" });
  }
  await h.tick();
  const after = await h.state();
  assert.deepEqual(validateState(after), [], "every saved document is valid");
  return after;
}

/** A batch of 8 (culprit #7) gone red, its round of prefixes 2, 4, 6 in flight. */
async function roundState(report = []) {
  const h = await queued(range(1, 8), [7], { prefixes: 3 });
  await step(h, []); // b1 composed
  let state = await step(h); // b1 red: the round starts
  assert.ok(state.round, "a round is in flight");
  if (report.length) state = await step(h, report);
  return { h, state };
}

/** `npm run queue -- status --base <state.base>` on a fake GitHub holding `state`. */
async function statusOf(t, state) {
  const fake = await startFakeGitHub({ token: "t" });
  t.after(() => fake.close());
  const gh = createGitHubClient({ token: "t", repository: fake.repository, apiUrl: fake.url });
  fake.commitFiles({
    branch: STATE_BRANCH,
    files: { [stateFilePath(state.base)]: JSON.stringify(state) },
  });
  const out = [];
  const err = [];
  const code = await runCli(["status", "--base", state.base], {
    gh,
    config: cliConfig,
    now: () => NOW,
    out: (l) => out.push(l),
    err: (l) => err.push(l),
    sleep: async () => {},
  });
  assert.equal(code, 0, err.join("\n"));
  return out;
}

const dashboardOf = (state) =>
  renderDashboard({
    base: state.base,
    state,
    queue: [],
    config: { ...loadConfig(), mode: "live" },
    now: NOW,
    runUrl: null,
    repository: "acme/widget",
  });

/** The lines of the In flight section of a dashboard body. */
function inFlightSection(body) {
  const lines = body.split("\n");
  const start = lines.indexOf("### In flight");
  const end = lines.findIndex((l, i) => i > start && l.startsWith("### "));
  return lines.slice(start + 2, end - 1);
}

const short = (s) => s.slice(0, 12);

// ─────────────────────────────── the view ───────────────────────────────

test("parallelView: the round of a red batch of 8, its prefixes 2, 4, 6 testing, the decision pending", async () => {
  const { state } = await roundState();
  const view = parallelView(state);
  const r = view.round;
  assert.equal(r.rootBatchId, "b1");
  assert.deepEqual(r.root.prs, range(1, 8));
  assert.ok(/^[0-9a-f]{40}$/.test(r.root.candidateSha), "the red candidate of the root batch");
  assert.ok(r.root.redAt);
  assert.deepEqual(
    r.probes.map((p) => [p.batchId, p.size, p.of, p.status, p.prs.length]),
    [
      ["b2", 2, 8, "testing", 2],
      ["b3", 4, 8, "testing", 4],
      ["b4", 6, 8, "testing", 6],
    ]
  );
  assert.deepEqual(r.decision, { decided: false, waiting: ["b2", "b3", "b4"] });
  assert.equal(roundDecisionText(r), "pending, waiting for b2, b3, b4");
  assert.deepEqual(view.stack, []);
  assert.deepEqual(view.abandoned, []);
});

test("parallelView: prefix 2 green, 4 and 6 still testing → green shown, waiting for b3 only below a red", async () => {
  const { state } = await roundState(["b2"]);
  const r = parallelView(state).round;
  assert.deepEqual(
    r.probes.map((p) => p.status),
    ["green", "testing", "testing"]
  );
  assert.equal(roundDecisionText(r), "pending, waiting for b3, b4");
  // a red prefix 6 read first (4 still testing): only 4 is waited for
  const red = { ...state, round: { ...state.round } };
  red.round.probes = state.round.probes.map((p) => (p.size === 6 ? { ...p, status: "red" } : p));
  assert.equal(roundDecisionText(parallelView(red).round), "pending, waiting for b3");
  const decided = { ...state, round: { ...state.round } };
  decided.round.probes = state.round.probes.map((p) =>
    p.size === 4 ? { ...p, status: "red" } : p
  );
  assert.equal(
    roundDecisionText(parallelView(decided).round),
    "prefix 2 green, lands first; the culprit is within PRs 3-4 of 8"
  );
});

test("parallelView: a prefix whose candidate state.abandoned names reads as abandoned", async () => {
  const { state } = await roundState();
  const p = state.round.probes[2];
  const withGone = {
    ...state,
    abandoned: [
      {
        batchId: p.batchId,
        candidateRef: p.candidateRef,
        candidateSha: p.candidateSha,
        at: NOW,
        why: "round decided at prefix 4",
      },
    ],
  };
  const view = parallelView(withGone);
  assert.equal(view.round.probes[2].status, "abandoned");
  // no verdict: the decision still waits for the prefixes below, never reads it as green
  assert.deepEqual(view.round.decision, { decided: false, waiting: ["b2", "b3"] });
  assert.equal(view.abandoned.length, 1);
});

// ─────────────────────────────── status ───────────────────────────────

test("status shows the round: red batch, each prefix with batch, size, status, candidate and PRs, the decision", async (t) => {
  const { state } = await roundState(["b2"]);
  const out = await statusOf(t, state);
  const text = out.join("\n");
  const [p2, p4, p6] = state.round.probes;
  assert.ok(!text.includes("in flight: nothing"), text);
  assert.match(text, /in flight: parallel round of b1 · 3 prefix\(es\) of 8 PRs · started /);
  assert.match(
    text,
    new RegExp(`  red batch b1 · 8 PRs · candidate [0-9a-f]{12} · red [0-9-]+ [0-9:]+Z · failed `)
  );
  assert.ok(
    out.includes(`  b2 prefix 2 · green · candidate ${short(p2.candidateSha)} · 2 of 8 · #1 #2`),
    text
  );
  assert.ok(
    out.includes(
      `  b3 prefix 4 · testing · candidate ${short(p4.candidateSha)} · 4 of 8 · #1 #2 #3 #4`
    ),
    text
  );
  assert.ok(
    out.includes(
      `  b4 prefix 6 · testing · candidate ${short(p6.candidateSha)} · 6 of 8 · ` +
        "#1 #2 #3 #4 #5 #6"
    ),
    text
  );
  assert.ok(out.includes("  decision: pending, waiting for b3, b4"), text);
  assert.match(text, /  bisecting b1: 1 segment\(s\) pending, \d+ step\(s\), culprits -/);
});

test("status shows the chain: each link with its position, status, PRs and candidate", async (t) => {
  const h = await queued(range(1, 6), [], { prefixes: 1, stacked: 3 });
  const state = await step(h, []);
  assert.equal(state.stack.length, 2, "two links above the candidate in flight");
  const out = await statusOf(t, state);
  const [l1, l2] = state.stack;
  assert.match(out.join("\n"), /in flight: batch b1 · stage testing/);
  assert.ok(
    out.includes(
      `  stacked ${l1.batchId} · testing · on ${short(l1.baseSha)} · #3 #4 · link 1 · ` +
        `candidate ${short(l1.candidateSha)} · started 2026-11-13 ${l1.startedAt.slice(11, 16)}Z`
    ),
    out.join("\n")
  );
  assert.ok(
    out.some((l) =>
      l.startsWith(`  stacked ${l2.batchId} · testing · on ${short(l1.candidateSha)}`)
    ),
    "the second link sits on the first"
  );
});

test("status lists the abandoned candidates whose runs a later tick cancels", async (t) => {
  const h = await queued(range(1, 8), [1], { prefixes: 3 });
  await step(h, []);
  await step(h); // b1 red: round 2, 4, 6
  const state = await step(h, ["b2"]); // prefix 2 red decides: 4 and 6 abandoned
  assert.equal(state.round, undefined);
  assert.deepEqual(
    state.abandoned.map((a) => a.batchId),
    ["b3", "b4"]
  );
  const out = await statusOf(t, state);
  assert.ok(
    out.includes(
      `  abandoned b3 · candidate ${short(state.abandoned[0].candidateSha)} · ` +
        "round decided at prefix 2 · runs cancelled by a later tick"
    ),
    out.join("\n")
  );
});

test("status without a round, a chain or an abandoned candidate prints the same lines as before", async (t) => {
  const cand = sha("cand");
  const idle = { ...initialState(BASE, "2026-11-13T10:00:00Z"), updatedAt: NOW };
  const busy = {
    ...idle,
    inFlight: {
      batchId: "b3",
      kind: "batch",
      candidateRef: candidateRef(BASE, "b3", cand),
      candidateSha: cand,
      baseSha: sha("base"),
      treeSha: null,
      prs: [{ n: 7, head: sha("h7"), title: "feat: seven", author: "alice", labeledAt: NOW }],
      stage: "testing",
      startedAt: "2026-11-13T11:00:00Z",
      attempts: 0,
      bisect: null,
    },
  };
  const tail = [
    "Preflight: 0 testing · 0 queued",
    "counters: landed 0 PRs / 0 batches · CI runs 0 · red batches 0 · bisections 0 · culprits 0",
  ];
  const head = [
    `repository acme/widget · mode ${cliConfig.mode} · label ${cliConfig.label}`,
    "",
    `== ${BASE}`,
    "paused: no",
  ];
  const idleOut = await statusOf(t, idle);
  assert.deepEqual(idleOut.slice(0, 7), [...head, "in flight: nothing", ...tail]);
  const busyOut = await statusOf(t, busy);
  assert.deepEqual(busyOut.slice(0, 9), [
    ...head,
    `in flight: batch b3 · stage testing · candidate ${short(cand)} · base ${short(sha("base"))} ` +
      "· started 2026-11-13 11:00Z · retries 0",
    `  ref ${candidateRef(BASE, "b3", cand)}`,
    "  #7 feat: seven (alice)",
    ...tail,
  ]);
});

// ─────────────────────────────── dashboard ───────────────────────────────

test("dashboard shows the round, not one flattened candidate: red batch, prefix table, decision", async () => {
  const { state } = await roundState(["b2"]);
  const section = inFlightSection(dashboardOf(state));
  const [p2, p4, p6] = state.round.probes;
  const commit = (s) => `[\`${short(s)}\`](https://github.com/acme/widget/commit/${s})`;
  const checks = (s) => ` · [checks](https://github.com/acme/widget/commit/${s}/checks)`;
  const cell = (s) => commit(s) + checks(s);
  assert.match(
    section[0],
    /^- \*\*Parallel round\*\* of red batch `b1` — 3 prefix\(es\) of 8 PRs tested at once, started /
  );
  assert.match(section[1], /^- Red batch `b1` \(8 PRs\): candidate \[`[0-9a-f]{12}`\]/);
  assert.match(section[1], /, red at [0-9-]+ [0-9:]+Z, failed: /);
  assert.match(section[2], /^- Set narrowed \(8\): #1 PR number 1 \(dev1\); #2 PR number 2/);
  assert.deepEqual(section.slice(3, 9), [
    "",
    "| Prefix | Batch | PRs | Candidate | Status |",
    "| --- | --- | --- | --- | --- |",
    `| 2 of 8 | \`b2\` | #1, #2 | ${cell(p2.candidateSha)} | \`green\` |`,
    `| 4 of 8 | \`b3\` | #1, #2, #3, #4 | ${cell(p4.candidateSha)} | \`testing\` |`,
    `| 6 of 8 | \`b4\` | #1, #2, #3, #4, #5, #6 | ${cell(p6.candidateSha)} | \`testing\` |`,
  ]);
  assert.deepEqual(section.slice(9, 11), ["", "- Decision: pending, waiting for b3, b4"]);
  assert.ok(!section.some((l) => l.startsWith("- **Batch**")), "no flattened candidate");
});

test("dashboard lists the chain above the candidate in flight and the abandoned candidates", async () => {
  const h = await queued(range(1, 6), [], { prefixes: 1, stacked: 3 });
  const state = await step(h, []);
  const [l1, l2] = state.stack;
  const section = inFlightSection(dashboardOf(state));
  const at = section.indexOf("**Stacked above** — 2 link(s), each composed on the one below");
  assert.ok(at > 0, section.join("\n"));
  assert.match(
    section[at + 1],
    new RegExp(`^1\\. Batch \`${l1.batchId}\`\\s— \`testing\`, candidate `)
  );
  assert.match(section[at + 1], /: #3 PR number 3 \(dev3\); #4 PR number 4 \(dev4\)$/);
  assert.match(section[at + 2], new RegExp(`^2\\. Batch \`${l2.batchId}\``));
  const gone = {
    ...state,
    abandoned: [
      {
        batchId: "b9",
        candidateRef: candidateRef(BASE, "b9", sha("gone")),
        candidateSha: sha("gone"),
        at: NOW,
        why: "round decided at prefix 2 <b>",
      },
    ],
  };
  const withGone = inFlightSection(dashboardOf(gone));
  assert.equal(withGone.at(-4), "**Abandoned**, runs cancelled by a later tick (1):");
  assert.match(
    withGone.at(-3),
    /^- `b9` \[`[0-9a-f]{12}`\]\(.+\): round decided at prefix 2 &lt;b&gt;$/
  );
  assert.deepEqual(withGone.slice(-2), ["", "Preflight: 0 testing · 0 queued"]);
});

test("dashboard without a round, a chain or an abandoned candidate keeps the In flight section as is", async () => {
  const idle = { ...initialState(BASE, "2026-11-13T10:00:00Z") };
  assert.deepEqual(inFlightSection(dashboardOf(idle)), [
    "_Nothing in flight._",
    "",
    "Preflight: 0 testing · 0 queued",
  ]);
  const h = await queued(range(1, 4), [], { prefixes: 3 });
  const state = await step(h, []);
  assert.equal(state.round, undefined);
  assert.equal(state.stack, undefined);
  const section = inFlightSection(dashboardOf(state));
  assert.match(section[0], /^- \*\*Batch\*\* `b1` — stage `testing`/);
  assert.ok(
    !section.some((l) => /Parallel round|Stacked above|Abandoned/.test(l)),
    section.join("\n")
  );
});
