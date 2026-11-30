// omni-queue local CLI (scripts/merge-queue/cli.mjs) against the fake GitHub, with `gh` (the
// binary) and eligibility.mjs replaced by fakes.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { DEFAULT_CONFIG_PATH, loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  RESUME_REFUSED_PREFIX,
  initialState,
  STATE_BRANCH,
  stateFilePath,
} from "../../../scripts/merge-queue/contracts.mjs";
import { parseArgs, runCli, USAGE } from "../../../scripts/merge-queue/cli.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.54";
const BLESS_SHA = sha("hotfix-commit");
const NOW = "2026-11-13T12:00:00Z";
// protectedSurfaceFromBase pinned to today's rule (the PR's file list): these fixtures build PR
// snapshots without landingFiles; protected-surface-three-dot.test.mjs covers the shipped true.
const config = { ...loadConfig(), protectedSurfaceFromBase: false };

async function setup(t) {
  const fake = await startFakeGitHub({ token: "cli-token" });
  t.after(() => fake.close());
  const gh = createGitHubClient({
    token: "cli-token",
    repository: fake.repository,
    apiUrl: fake.url,
  });
  const lines = { out: [], err: [] };
  // Default `sleep` of the pause/resume confirmation loop: the workflow applies every dispatch
  // received so far, as the tick's handleAction would. Tests of lost dispatches override it.
  let applied = 0;
  const applyDispatches = async () => {
    for (; applied < fake.dispatches.length; applied++) {
      await applyAction(gh, fake, fake.dispatches[applied].inputs);
    }
  };
  const run = (argv, extra = {}) =>
    runCli(argv, {
      gh,
      config,
      now: () => NOW,
      out: (l) => lines.out.push(l),
      err: (l) => lines.err.push(l),
      sleep: applyDispatches,
      ...extra,
    });
  return { fake, gh, lines, run };
}

let eventClock = 0;
/** Server-side event times: strictly increasing, like the runner clock of successive ticks. */
const nextEventAt = () => new Date(Date.parse(NOW) + ++eventClock * 1000).toISOString();

/** What a tick does with a dispatched pause/resume/bless (tick.mjs), on the fake. */
async function applyAction(gh, fake, { base, action, reason, sha: blessed }) {
  const file = await gh.getFileContent(stateFilePath(base), STATE_BRANCH);
  const s = file ? JSON.parse(file.content) : initialState(base, NOW);
  const at = nextEventAt();
  if (action === "pause") {
    const detail = reason || "paused manually";
    s.paused = { reason: "manual", since: at, baseSha: null, detail, issue: null };
    s.history = [...s.history, { at, type: "paused", detail }];
  } else if (action === "resume" && s.paused) {
    const expected = String(reason ?? "").startsWith("expect-pause:")
      ? String(reason).slice("expect-pause:".length)
      : null;
    if (expected === null || s.paused.since === expected) {
      s.history = [...s.history, { at, type: "resumed", detail: `manual resume` }];
      s.paused = null;
    }
  } else if (action === "bless") {
    s.history = [
      ...s.history,
      { at, type: "manual-bless", sha: blessed, detail: `by @x: ${reason}` },
    ];
  }
  writeState(fake, s);
}

/** A workflow_dispatch run of omni-queue.yml as GET /actions/workflows/<file>/runs lists it. */
function dispatchRun(id, ref, status, conclusion) {
  return {
    id,
    name: "omni-queue",
    path: ".github/workflows/omni-queue.yml",
    event: "workflow_dispatch",
    head_branch: ref,
    head_sha: sha(`run${id}`),
    status,
    conclusion,
    html_url: `https://github.com/acme/widget/actions/runs/${id}`,
  };
}

function writeState(fake, state) {
  fake.commitFiles({
    branch: STATE_BRANCH,
    files: { [stateFilePath(state.base)]: JSON.stringify(state) },
  });
}

function sampleState() {
  const cand = sha("cand");
  return {
    ...initialState(BASE, "2026-11-13T10:00:00Z"),
    inFlight: {
      batchId: "b3",
      kind: "batch",
      candidateRef: `omni-queue/release-v3.8.54/b3-${cand.slice(0, 12)}`,
      candidateSha: cand,
      baseSha: sha("base"),
      treeSha: null,
      prs: [{ n: 7, head: sha("h7"), title: "feat: seven", author: "alice", labeledAt: NOW }],
      stage: "testing",
      startedAt: "2026-11-13T11:00:00Z",
      attempts: 0,
      bisect: null,
    },
    counters: { ...initialState(BASE).counters, batchSeq: 3, ciRuns: 4, landedPrs: 2 },
    history: [
      { at: "2026-11-13T10:00:00Z", type: "landed", prs: [5, 6], batchId: "b2" },
      { at: "2026-11-13T11:00:00Z", type: "batch-started", prs: [7], batchId: "b3", sha: cand },
    ],
  };
}

// ───────────────────────────── parsing / usage ─────────────────────────────

test("parseArgs splits commands, positionals and flags", () => {
  assert.deepEqual(parseArgs(["history", "--base", BASE, "--limit=5"]), {
    command: "history",
    positionals: [],
    flags: { base: BASE, limit: "5" },
  });
  assert.deepEqual(parseArgs(["add", "1", "#2"]).positionals, ["1", "#2"]);
  assert.throws(() => parseArgs(["status", "--bogus"]), /unknown option --bogus/);
  assert.throws(() => parseArgs(["status", "--base"]), /needs a value/);
});

test("usage errors exit 2 with the usage text on stderr", async (t) => {
  const { run, lines, fake } = await setup(t);
  for (const argv of [
    [],
    ["frobnicate"],
    ["add"],
    ["add", "abc"],
    ["add", "0"],
    ["why", "1", "2"],
    ["pause"],
    ["pause", "main"],
    ["resume", BASE, "extra"],
    ["status", "--limit", "3"],
    ["history", "--limit", "0"],
    ["status", "--nope"],
    ["status", "positional"],
    ["bless"],
    ["bless", BASE],
    ["bless", BASE, "--sha", BLESS_SHA],
    ["bless", BASE, "--reason", "hotfix"],
    ["bless", BASE, "--sha", "abc123", "--reason", "hotfix"],
    ["bless", BASE, "--sha", BLESS_SHA.toUpperCase(), "--reason", "hotfix"],
    ["bless", "main", "--sha", BLESS_SHA, "--reason", "hotfix"],
    ["bless", BASE, "extra", "--sha", BLESS_SHA, "--reason", "hotfix"],
    ["pause", BASE, "--sha", BLESS_SHA],
  ]) {
    lines.err.length = 0;
    assert.equal(await run(argv), 2, argv.join(" "));
    assert.match(lines.err[0], /^error: /, argv.join(" "));
    assert.ok(lines.err.includes(USAGE), argv.join(" "));
  }
  assert.equal(fake.dispatches.length, 0);
  assert.ok(!fake.requests.some((r) => r.method !== "GET"), "usage errors never write");
});

test("--help and help print the usage and exit 0", async (t) => {
  const { run, lines } = await setup(t);
  assert.equal(await run(["--help"]), 0);
  assert.equal(await run(["help"]), 0);
  assert.deepEqual(lines.out, [USAGE, USAGE]);
});

// ───────────────────────────── status / history ─────────────────────────────

test("status shows in-flight state and labeled PRs per discovered base", async (t) => {
  const { run, lines, fake } = await setup(t);
  writeState(fake, sampleState());
  fake.addPull({
    number: 7,
    title: "feat: seven",
    labels: ["omni-queue"],
    user: { login: "alice" },
  });
  fake.addPull({ number: 8, title: "fix: eight\u001b[31m", labels: ["omni-queue"], draft: true });
  fake.addPull({ number: 9, labels: [] });
  fake.addPull({ number: 10, labels: ["omni-queue"], base: { ref: "main" } });
  assert.equal(await run(["status"]), 0);
  const text = lines.out.join("\n");
  assert.match(text, /^repository acme\/widget · mode live · label omni-queue/);
  assert.match(text, /== release\/v3\.8\.54/);
  assert.match(text, /paused: no/);
  assert.match(
    text,
    new RegExp(`in flight: batch b3 · stage testing · candidate ${sha("cand").slice(0, 12)}`)
  );
  assert.match(text, /#7 feat: seven \(alice\)/);
  assert.match(text, /counters: landed 2 PRs \/ 0 batches · CI runs 4/);
  assert.match(text, /labeled PRs \(2\):/);
  assert.match(text, /#8 fix: eight \[31m \(contributor\) \[draft\]/, "control chars stripped");
  assert.ok(!text.includes("\u001b"));
  assert.ok(!text.includes("== main"), "unmanaged bases are skipped");
  assert.ok(!text.includes("#9 "));
  assert.equal(lines.err.length, 0);
});

test("status shows a parallel round and the links of a chain as in flight", async (t) => {
  const { run, lines, fake } = await setup(t);
  const at = "2026-11-13T09:00:00Z";
  const ref = (n) => ({ n, head: sha(`h${n}`), title: `t${n}`, author: "a", labeledAt: at });
  const probe = (id, size) => ({
    batchId: id,
    candidateRef: `omni-queue/release-v3.8.54/${id}-${sha(id).slice(0, 12)}`,
    candidateSha: sha(id),
    baseSha: sha("tip"),
    treeSha: null,
    prs: [ref(1), ref(2), ref(3)].slice(0, size),
    size,
    startedAt: at,
    status: "testing",
  });
  const segment = [ref(1), ref(2), ref(3)];
  writeState(fake, {
    ...sampleState(),
    inFlight: null,
    round: {
      rootBatchId: "b3",
      segment,
      bisect: { rootBatchId: "b3", segments: [segment], culprits: [], landed: [], steps: 1 },
      onto: null,
      startedAt: at,
      probes: [probe("b4", 1), probe("b5", 2)],
    },
  });
  assert.equal(await run(["status", "--base", BASE]), 0);
  const text = lines.out.join("\n");
  assert.match(text, /in flight: parallel round of b3 · 2 prefix\(es\) of 3 PRs/);
  assert.match(text, /b5 prefix 2 · testing/);
  assert.ok(!text.includes("in flight: nothing"), text);
  lines.out.length = 0;
  const state = sampleState();
  writeState(fake, {
    ...state,
    stack: [
      {
        ...probe("b9", 1),
        baseSha: state.inFlight.candidateSha,
        compareSha: state.inFlight.baseSha,
        prs: [ref(9)],
        chainPrs: state.inFlight.prs,
      },
    ],
  });
  assert.equal(await run(["status", "--base", BASE]), 0);
  assert.match(lines.out.join("\n"), /stacked b9 · testing · on [0-9a-f]{12} · #9/);
});

test("status counts the stored land-status withdrawals of each list when there are any", async (t) => {
  const { run, lines, fake } = await setup(t);
  const entry = (name) => ({
    sha: sha(name),
    batchId: "b7",
    candidateSha: sha("c"),
    why: "left the landing stage",
    since: "2026-11-13T09:00:00Z",
    attempts: 2,
  });
  writeState(fake, {
    ...sampleState(),
    landWithdrawals: [entry("w1"), entry("w2")],
    landWithdrawalsOverflow: [entry("w3")],
  });
  assert.equal(await run(["status", "--base", BASE]), 0);
  assert.ok(
    lines.out.includes("stored withdrawals: 2 in landWithdrawals, 1 in landWithdrawalsOverflow"),
    lines.out.join("\n")
  );
  lines.out.length = 0;
  writeState(fake, sampleState());
  assert.equal(await run(["status", "--base", BASE]), 0);
  assert.ok(!lines.out.some((line) => line.startsWith("stored withdrawals")), "none: no line");
});

test("status --base on a base without state, and with nothing labeled", async (t) => {
  const { run, lines } = await setup(t);
  assert.equal(await run(["status"]), 0);
  assert.match(lines.out.join("\n"), /no managed base has queue state or PRs with the queue label/);
  lines.out.length = 0;
  assert.equal(await run(["status", "--base", "release/v3.8.55"]), 0);
  assert.match(lines.out.join("\n"), /state: none yet/);
  assert.match(lines.out.join("\n"), /labeled PRs \(0\):/);
});

test("without --base, a paused base with no labeled PR still shows in status and history", async (t) => {
  const { run, lines, fake } = await setup(t);
  const paused = {
    ...initialState("release/v3.8.55", "2026-11-13T09:00:00Z"),
    paused: {
      reason: "base-red",
      since: "2026-11-13T09:30:00Z",
      baseSha: sha("tip"),
      detail: "Unit tests red on the base",
      issue: 77,
    },
    history: [{ at: "2026-11-13T09:30:00Z", type: "base-red-paused", detail: "red" }],
  };
  writeState(fake, paused);
  writeState(fake, sampleState()); // release/v3.8.54: in flight, nothing labeled either
  // Files that must not create a base: unmanaged base, stray name, junk, a sub-directory.
  writeState(fake, initialState("main", "2026-11-13T09:00:00Z"));
  fake.commitFiles({
    branch: STATE_BRANCH,
    files: {
      "state/impostor.json": JSON.stringify(initialState("release/v3.8.99")),
      "state/broken.json": "{not json",
      "state/archive/release-v3.8.1.json": JSON.stringify(initialState("release/v3.8.1")),
    },
  });
  assert.equal(await run(["status"]), 0);
  const text = lines.out.join("\n");
  assert.match(text, /== release\/v3\.8\.54/);
  assert.match(text, /== release\/v3\.8\.55\npaused: base-red since 2026-11-13 09:30Z/);
  assert.ok(text.indexOf("== release/v3.8.54") < text.indexOf("== release/v3.8.55"), "sorted");
  assert.ok(!/== (main|release\/v3\.8\.99|release\/v3\.8\.1)\b/.test(text), text);
  assert.ok(!text.includes("no managed base"));
  assert.deepEqual(lines.err, [
    "warning: state/broken.json on omni-queue-state is not valid JSON; skipped",
  ]);

  lines.out.length = 0;
  lines.err.length = 0;
  assert.equal(await run(["history"]), 0);
  assert.ok(lines.out.includes("== release/v3.8.55"));
  assert.ok(lines.out.includes("2026-11-13 09:30Z  base-red-paused  red"));
  assert.ok(lines.out.includes("== release/v3.8.54"));
});

test("status prints the heartbeat age and STALE", async (t) => {
  const { run, lines, fake } = await setup(t);
  // NOW is 12:00. In flight, saved at 10:00: work, 2 h old → STALE.
  writeState(fake, sampleState());
  // Saved 6 h ago, nothing in flight, no pause, nothing labeled: idle, so only the age.
  writeState(fake, initialState("release/v3.8.55", "2026-11-13T06:00:00Z"));
  // Labeled PRs, saved 90 min ago: not STALE yet (the limit is exclusive; an idle healthy base
  // saves every 60 to 65 minutes and scheduled runs are often late).
  writeState(fake, initialState("release/v3.8.56", "2026-11-13T10:30:00Z"));
  fake.addPull({ number: 21, labels: ["omni-queue"], base: { ref: "release/v3.8.56" } });
  // Labeled PRs, saved 91 min ago → STALE.
  writeState(fake, initialState("release/v3.8.57", "2026-11-13T10:29:00Z"));
  fake.addPull({ number: 22, labels: ["omni-queue"], base: { ref: "release/v3.8.57" } });
  // Paused, nothing labeled, saved 3 h ago: a pause is work → STALE.
  writeState(fake, {
    ...initialState("release/v3.8.58", "2026-11-13T09:00:00Z"),
    paused: {
      reason: "manual",
      since: "2026-11-13T08:00:00Z",
      baseSha: null,
      detail: "",
      issue: null,
    },
  });
  // Only a draft is labeled, saved 2 h ago: ticks visit a base with a labeled draft too
  // (discoverBases, the watchdog), so it is work → STALE.
  writeState(fake, initialState("release/v3.8.59", "2026-11-13T10:00:00Z"));
  fake.addPull({
    number: 23,
    labels: ["omni-queue"],
    draft: true,
    base: { ref: "release/v3.8.59" },
  });
  assert.equal(await run(["status"]), 0);
  const text = lines.out.join("\n");
  const section = (base) => text.split(`== ${base}\n`)[1].split("\n== ")[0];
  const stale = " · STALE: no tick has saved it for more than 90 min while the base has work";
  assert.ok(section("release/v3.8.54").includes(`state saved 2 h ago${stale}`), text);
  assert.ok(section("release/v3.8.55").includes("state saved 6 h ago\n"), text);
  assert.ok(section("release/v3.8.56").includes("state saved 1 h 30 min ago\n"), text);
  assert.ok(section("release/v3.8.57").includes(`state saved 1 h 31 min ago${stale}`), text);
  assert.ok(section("release/v3.8.58").includes(`state saved 3 h ago${stale}`), text);
  assert.ok(section("release/v3.8.59").includes(`state saved 2 h ago${stale}`), text);
  assert.equal(text.match(/STALE/g).length, 4);
  assert.equal(lines.err.length, 0);
});

test("status reports a corrupt state document as an error (exit 1)", async (t) => {
  const { run, lines, fake } = await setup(t);
  writeState(fake, { ...sampleState(), version: 99 });
  assert.equal(await run(["status", "--base", BASE]), 1);
  assert.match(lines.err[0], /^error: state of release\/v3\.8\.54 is invalid: version/);
});

test("history prints the newest events first, honoring --limit", async (t) => {
  const { run, lines, fake } = await setup(t);
  writeState(fake, sampleState());
  assert.equal(await run(["history", "--base", BASE, "--limit", "1"]), 0);
  assert.deepEqual(lines.out, [
    `== ${BASE}`,
    `2026-11-13 11:00Z  batch-started  b3  #7  ${sha("cand").slice(0, 12)}`,
  ]);
  lines.out.length = 0;
  assert.equal(await run(["history", "--base", BASE]), 0);
  assert.equal(lines.out.length, 3);
  assert.equal(lines.out[2], "2026-11-13 10:00Z  landed  b2  #5,#6");
});

// ───────────────────────────── add / remove ─────────────────────────────

test("add and remove apply the configured label", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.addPull({ number: 1 });
  fake.addPull({ number: 2 });
  assert.equal(await run(["add", "1", "#2"]), 0);
  assert.deepEqual(
    fake.pulls.get(1).labels.map((l) => l.name),
    ["omni-queue"]
  );
  assert.deepEqual(
    fake.pulls.get(2).labels.map((l) => l.name),
    ["omni-queue"]
  );
  assert.ok(lines.out.includes("#1: label omni-queue added"));
  assert.equal(await run(["remove", "2"]), 0);
  assert.deepEqual(fake.pulls.get(2).labels, []);
  assert.ok(lines.out.includes("#2: label omni-queue removed"));
});

test("add reports a partial failure with exit 1 and keeps going", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.addPull({ number: 1 });
  assert.equal(await run(["add", "404", "1"]), 1);
  assert.match(lines.err[0], /^#404: POST .*\/issues\/404\/labels → 404/);
  assert.deepEqual(
    fake.pulls.get(1).labels.map((l) => l.name),
    ["omni-queue"]
  );
});

// ───────────────────────────── pause / resume ─────────────────────────────

test("pause and resume dispatch omni-queue.yml on the default branch", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.repoInfo.default_branch = "release/v3.8.54";
  assert.equal(await run(["pause", BASE, "--reason", "deploy window"]), 0);
  assert.equal(await run(["resume", BASE]), 0);
  assert.equal(await run(["pause", BASE]), 0);
  // A resume names the pause it saw (`expect-pause:<since>`), so the tick clears only that one.
  const resumeReason = fake.dispatches[1].inputs.reason;
  assert.match(resumeReason, /^expect-pause:\d{4}-\d{2}-\d{2}T[\d:.]+Z$/);
  assert.deepEqual(fake.dispatches, [
    {
      workflow: "omni-queue.yml",
      ref: "release/v3.8.54",
      inputs: { base: BASE, action: "pause", reason: "deploy window" },
    },
    {
      workflow: "omni-queue.yml",
      ref: "release/v3.8.54",
      inputs: { base: BASE, action: "resume", reason: resumeReason },
    },
    {
      workflow: "omni-queue.yml",
      ref: "release/v3.8.54",
      inputs: { base: BASE, action: "pause", reason: "paused from the CLI" },
    },
  ]);
  assert.match(lines.out[0], /^pause requested for release\/v3\.8\.54/);
  assert.equal(await run(["resume", BASE, "--reason", "x"]), 2, "resume takes no reason");
});

test("cli bless dispatches the workflow with base, sha and reason; --reason is required", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.repoInfo.default_branch = BASE;
  assert.equal(await run(["bless", BASE, "--sha", BLESS_SHA]), 2, "no reason, no dispatch");
  assert.match(lines.err[0], /bless requires --reason/);
  assert.deepEqual(fake.dispatches, []);

  lines.err.length = 0;
  const argv = ["bless", BASE, "--sha", BLESS_SHA, "--reason", "sync-back"];
  assert.equal(await run(argv), 0, lines.err.join("\n"));
  assert.deepEqual(fake.dispatches, [
    {
      workflow: "omni-queue.yml",
      ref: BASE,
      inputs: { base: BASE, action: "bless", sha: BLESS_SHA, reason: "sync-back" },
    },
  ]);
  assert.match(lines.out[0], /^bless requested for release\/v3\.8\.54/);
  assert.match(lines.out.at(-1), new RegExp(`bless of ${BLESS_SHA.slice(0, 12)} applied`));

  // A second bless of the same SHA is confirmed by its own event, not by the first one.
  let polls = 0;
  const confirm = {
    sleep: async () => {
      polls += 1;
    },
    confirmTimeoutMs: 2000,
    confirmIntervalMs: 1000,
  };
  assert.equal(await run(argv, confirm), 1, "never applied: not confirmed");
  assert.equal(polls, 2);
  assert.match(lines.err.at(-1), /^error: bless of release\/v3\.8\.54 not confirmed/);
});

test("a bless refused by the tick ends the command with exit 1", async (t) => {
  const { run, lines, fake } = await setup(t);
  const confirm = {
    sleep: async () => {
      fake.workflowRuns.push(dispatchRun(5, "main", "completed", "failure"));
    },
    confirmTimeoutMs: 60_000,
    confirmIntervalMs: 1000,
  };
  assert.equal(await run(["bless", BASE, "--sha", BLESS_SHA, "--reason", "x"], confirm), 1);
  assert.match(
    lines.err.at(-1),
    /run 5 of omni-queue\.yml ended failure without applying the bless/
  );
});

test("pause reports success only once the state shows the new manual pause", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  // An older manual pause, already resumed, must not count as the confirmation.
  writeState(fake, {
    ...initialState(BASE, "2026-11-13T09:00:00Z"),
    history: [
      { at: "2026-11-13T09:00:00Z", type: "paused", detail: "old" },
      { at: "2026-11-13T09:10:00Z", type: "resumed", detail: "manual resume" },
    ],
  });
  let polls = 0;
  const sleep = async (ms) => {
    polls += 1;
    assert.equal(ms, 1000);
    if (polls === 3) await applyAction(gh, fake, fake.dispatches[0].inputs);
  };
  const confirm = { sleep, confirmTimeoutMs: 10_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["pause", BASE, "--reason", "deploy"], confirm), 0, lines.err.join("\n"));
  assert.equal(polls, 3, "kept polling until the pause was applied");
  assert.equal(fake.dispatches.length, 1);
  assert.match(lines.out[0], /^pause requested for release\/v3\.8\.54/);
  assert.ok(!lines.out[0].includes("applied"));
  assert.equal(lines.out.at(-1), `pause applied to ${BASE}`);
});

test("a dispatch cancelled in the tick's concurrency group is dispatched again", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  fake.repoInfo.default_branch = BASE;
  fake.workflowRuns.push(dispatchRun(1, BASE, "completed", "cancelled")); // before the request
  let polls = 0;
  const sleep = async () => {
    polls += 1;
    // Poll 1: our run is still pending. Poll 2: a newer tick replaced it (cancelled).
    if (polls === 1) fake.workflowRuns.push(dispatchRun(2, BASE, "queued", null));
    if (polls === 2)
      Object.assign(fake.workflowRuns[1], { status: "completed", conclusion: "cancelled" });
    // The re-dispatched run applies the pause.
    if (polls === 3 && fake.dispatches.length === 2) {
      fake.workflowRuns.push(dispatchRun(3, BASE, "completed", "success"));
      await applyAction(gh, fake, fake.dispatches[1].inputs);
    }
  };
  const confirm = { sleep, confirmTimeoutMs: 10_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["pause", BASE], confirm), 0, lines.err.join("\n"));
  assert.equal(fake.dispatches.length, 2, "re-dispatched after the cancellation");
  assert.deepEqual(fake.dispatches[1].inputs, fake.dispatches[0].inputs);
  assert.match(lines.err.join("\n"), /run 2 of omni-queue\.yml was cancelled/);
  assert.equal(lines.out.at(-1), `pause applied to ${BASE}`);
});

test("a pause that is never applied exits 1 after the timeout without claiming success", async (t) => {
  const { run, lines, fake } = await setup(t);
  let polls = 0;
  const confirm = {
    sleep: async () => {
      polls += 1;
    },
    confirmTimeoutMs: 3000,
    confirmIntervalMs: 1000,
  };
  assert.equal(await run(["pause", BASE], confirm), 1);
  assert.equal(polls, 3);
  assert.equal(fake.dispatches.length, 1);
  assert.match(lines.err.at(-1), /^error: pause of release\/v3\.8\.54 not confirmed within 3s/);
  assert.ok(!lines.out.some((l) => l.includes("applied")), lines.out.join("\n"));
});

test("a dispatched run that ends without applying the action exits 1 at once", async (t) => {
  const { run, lines, fake } = await setup(t);
  let polls = 0;
  const confirm = {
    sleep: async () => {
      polls += 1;
      if (polls === 1) fake.workflowRuns.push(dispatchRun(9, "main", "completed", "failure"));
    },
    confirmTimeoutMs: 60_000,
    confirmIntervalMs: 1000,
  };
  assert.equal(await run(["pause", BASE], confirm), 1);
  assert.equal(polls, 1);
  assert.equal(fake.dispatches.length, 1, "a failed run is not retried blindly");
  assert.match(lines.err.at(-1), /run 9 of omni-queue\.yml ended failure/);
  assert.match(lines.err.at(-1), /actions\/runs\/9/);
});

test("resume waits until the pause is cleared", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  await applyAction(gh, fake, { base: BASE, action: "pause", reason: "x" });
  let polls = 0;
  const sleep = async () => {
    polls += 1;
    if (polls === 2) await applyAction(gh, fake, fake.dispatches[0].inputs);
  };
  const confirm = { sleep, confirmTimeoutMs: 10_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["resume", BASE], confirm), 0, lines.err.join("\n"));
  assert.equal(polls, 2);
  assert.equal(lines.out.at(-1), `resume applied to ${BASE}`);
});

test("resume on a base that is not paused dispatches nothing", async (t) => {
  // A resume left pending in the tick's concurrency group would later clear a pause recorded
  // after the operator looked (a safety pause): with nothing to resume, nothing is sent.
  const { run, lines, fake } = await setup(t);
  assert.equal(await run(["resume", BASE]), 0, lines.err.join("\n"));
  assert.deepEqual(fake.dispatches, []);
  assert.match(lines.out.at(-1), /is not paused: nothing to resume/);
});

test("a resume names the pause it saw and never claims a newer pause was cleared", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  await applyAction(gh, fake, { base: BASE, action: "pause", reason: "x" });
  const seen = JSON.parse((await gh.getFileContent(stateFilePath(BASE), STATE_BRANCH)).content)
    .paused.since;
  let polls = 0;
  const sleep = async () => {
    polls += 1;
    if (polls === 1) {
      // Meanwhile a tick lifted that pause and recorded a newer one.
      await applyAction(gh, fake, { base: BASE, action: "resume" });
      await applyAction(gh, fake, { base: BASE, action: "pause", reason: "safety" });
      // The resume that was pending runs now: it must not touch the newer pause.
      await applyAction(gh, fake, fake.dispatches[0].inputs);
    }
  };
  const confirm = { sleep, confirmTimeoutMs: 10_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["resume", BASE], confirm), 0, lines.err.join("\n"));
  assert.deepEqual(fake.dispatches[0].inputs, {
    base: BASE,
    action: "resume",
    reason: `expect-pause:${seen}`,
  });
  const state = JSON.parse((await gh.getFileContent(stateFilePath(BASE), STATE_BRANCH)).content);
  assert.equal(state.paused.detail, "safety", "the newer pause stays");
  assert.match(lines.out.at(-1), /paused again/);
  assert.doesNotMatch(lines.out.join("\n"), /resume applied/);
});

test("resume is refused at once while the overflow holds entries: nothing dispatched", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  await applyAction(gh, fake, { base: BASE, action: "pause", reason: "x" });
  const s = JSON.parse((await gh.getFileContent(stateFilePath(BASE), STATE_BRANCH)).content);
  const entry = (name) => ({
    sha: sha(name),
    batchId: "b7",
    candidateSha: sha("c"),
    why: "left the landing stage",
    since: "2026-11-13T09:00:00Z",
    attempts: 2,
  });
  writeState(fake, {
    ...s,
    landWithdrawals: [entry("w1")],
    landWithdrawalsOverflow: [entry("w2")],
  });
  assert.equal(await run(["resume", BASE]), 1);
  assert.deepEqual(fake.dispatches, []);
  assert.ok(lines.err.at(-1).startsWith(`${BASE}: ${RESUME_REFUSED_PREFIX}`), lines.err.at(-1));
  assert.match(lines.err.at(-1), /landWithdrawalsOverflow holds 1 entry/);
});

test("the resume wait loop stops on the tick's refusal event, with its reason", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  await applyAction(gh, fake, { base: BASE, action: "pause", reason: "x" });
  let polls = 0;
  const sleep = async () => {
    polls += 1;
    if (polls === 1) {
      // The tick refused the resume: the overflow filled after the CLI read the state.
      const s = JSON.parse((await gh.getFileContent(stateFilePath(BASE), STATE_BRANCH)).content);
      const detail = `${RESUME_REFUSED_PREFIX}: landWithdrawalsOverflow holds 1 entry`;
      writeState(fake, {
        ...s,
        history: [...s.history, { at: nextEventAt(), type: "error", detail }],
      });
    }
  };
  const confirm = { sleep, confirmTimeoutMs: 60_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["resume", BASE], confirm), 1);
  assert.equal(polls, 1, "stopped at the refusal, not at the timeout");
  assert.match(
    lines.err.at(-1),
    new RegExp(`${RESUME_REFUSED_PREFIX}: landWithdrawalsOverflow holds 1 entry`)
  );
});

test("Y3 (re-review Q-CLI): a refusal event older than the dispatch does not stop the resume wait loop", async (t) => {
  const { run, lines, fake, gh } = await setup(t);
  await applyAction(gh, fake, { base: BASE, action: "pause", reason: "x" });
  // A refusal of an earlier attempt, already in the history when the command runs.
  const s0 = JSON.parse((await gh.getFileContent(stateFilePath(BASE), STATE_BRANCH)).content);
  const old = `${RESUME_REFUSED_PREFIX}: landWithdrawalsOverflow holds 1 entry (an earlier attempt)`;
  writeState(fake, {
    ...s0,
    history: [...s0.history, { at: nextEventAt(), type: "error", detail: old }],
  });
  let polls = 0;
  const sleep = async () => {
    polls += 1;
    if (polls === 2) await applyAction(gh, fake, fake.dispatches[0].inputs);
  };
  const confirm = { sleep, confirmTimeoutMs: 60_000, confirmIntervalMs: 1000 };
  assert.equal(await run(["resume", BASE], confirm), 0, lines.err.join("\n"));
  assert.equal(polls, 2, "waited past the old refusal");
  assert.equal(fake.dispatches.length, 1);
  assert.equal(lines.out.at(-1), `resume applied to ${BASE}`);
  assert.deepEqual(lines.err, []);
});

test("API failure during dispatch → exit 1", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.inject({
    method: "POST",
    path: /dispatches$/,
    status: 422,
    body: { message: "Unexpected inputs" },
  });
  assert.equal(await run(["pause", BASE]), 1);
  assert.match(lines.err[0], /Unexpected inputs/);
});

// ───────────────────────────── config ─────────────────────────────

test("without an injected config the CLI honors OMNI_QUEUE_CONFIG", async (t) => {
  const { fake, gh, lines } = await setup(t);
  fake.addPull({ number: 5 });
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-cli-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const sandbox = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
  sandbox.label = "sandbox-q";
  const path = join(dir, "config.json");
  writeFileSync(path, JSON.stringify(sandbox));
  const io = { out: (l) => lines.out.push(l), err: (l) => lines.err.push(l) };
  assert.equal(await runCli(["add", "5"], { gh, env: { OMNI_QUEUE_CONFIG: path }, ...io }), 0);
  assert.deepEqual(
    fake.pulls.get(5).labels.map((l) => l.name),
    ["sandbox-q"]
  );
  assert.ok(lines.out.includes("#5: label sandbox-q added"), lines.out.join("\n"));
  // Without the variable the checked-in config (label omni-queue) applies.
  assert.equal(await runCli(["remove", "5"], { gh, env: {}, ...io }), 0);
  assert.ok(lines.out.includes("#5: label omni-queue removed"), lines.out.join("\n"));
  assert.deepEqual(
    fake.pulls.get(5).labels.map((l) => l.name),
    ["sandbox-q"]
  );
});

// ───────────────────────────── why ─────────────────────────────

test("why assembles the PR snapshot and prints the eligibility verdict", async (t) => {
  const { run, lines, fake } = await setup(t);
  const pull = fake.addPull({ number: 50, title: "feat: x", labels: ["omni-queue", "hold"] });
  fake.files.set(50, [{ filename: "AGENTS.md" }]);
  fake.timeline.set(50, [
    {
      event: "labeled",
      actor: { login: "diegosouzapw" },
      created_at: "2026-11-13T11:00:00Z",
      label: { name: "omni-queue" },
    },
  ]);
  fake.checkRuns.set(pull.head.sha, [
    { id: 1, name: "Gate / Quality", status: "completed", conclusion: "failure" },
    { id: 2, name: "Gate / Quality", status: "completed", conclusion: "success" },
  ]);
  fake.addIssue({
    number: 60,
    title: `Freeze ${BASE}`,
    body: "frozen",
    labels: ["release-freeze"],
  });
  writeState(fake, sampleState());
  let seen;
  const eligibility = {
    evaluateEligibility(pr, ctx) {
      seen = { pr, ctx };
      return {
        eligible: false,
        reasons: [{ code: "blocked-label", detail: "hold" }],
        actions: [{ type: "comment", pr: 50, key: "approval-missing-abc", body: "x" }],
        approval: {
          valid: true,
          actor: "diegosouzapw",
          labeledAt: "2026-11-13T11:00:00Z",
          reason: null,
        },
        protectedSurface: true,
      };
    },
  };
  assert.equal(await run(["why", "50"], { eligibility }), 0);
  assert.equal(seen.pr.number, 50);
  assert.equal(seen.pr.headSha, pull.head.sha);
  assert.deepEqual(seen.pr.labels, ["omni-queue", "hold"]);
  assert.deepEqual(seen.pr.files, ["AGENTS.md"]);
  assert.equal(seen.pr.timeline[0].actor, "diegosouzapw");
  assert.equal(seen.pr.prGreenCheck, "success", "latest run per name wins");
  assert.equal(seen.pr.mergeable, true);
  assert.deepEqual(seen.ctx.freezeIssues, [
    { number: 60, title: `Freeze ${BASE}`, body: "frozen" },
  ]);
  assert.equal(seen.ctx.state.inFlight.batchId, "b3");
  assert.equal(seen.ctx.now, NOW);
  assert.equal(seen.ctx.config, config);
  const text = lines.out.join("\n");
  assert.match(text, /verdict: NOT eligible/);
  assert.match(text, /- blocked-label: hold/);
  assert.match(text, /approval: valid by diegosouzapw at 2026-11-13 11:00Z/);
  assert.match(text, /protected surface: yes/);
  assert.match(text, /next tick would comment \(approval-missing-abc\)/);
});

test("why on an unmanaged base skips the state and reports eligibility", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.addPull({ number: 51, base: { ref: "main" } });
  let ctxSeen;
  const eligibility = {
    evaluateEligibility(_pr, ctx) {
      ctxSeen = ctx;
      return {
        eligible: true,
        reasons: [],
        actions: [],
        approval: { valid: true, actor: "diegosouzapw", labeledAt: NOW, reason: null },
        protectedSurface: false,
      };
    },
  };
  assert.equal(await run(["why", "51"], { eligibility }), 0);
  assert.equal(ctxSeen.state, null);
  assert.match(lines.out.join("\n"), /verdict: ELIGIBLE/);
  assert.match(lines.out.join("\n"), /Gate \/ Quality on head: none/);
  assert.equal(await run(["why", "999"], { eligibility }), 1, "missing PR → API error");
});

test("why shows quarantine until the base moves, then holds a retried head", async (t) => {
  const { run, lines, fake } = await setup(t);
  const pull = fake.addPull({ number: 53, labels: [config.label, config.parkedLabel] });
  fake.timeline.set(53, [
    {
      event: "labeled",
      actor: { login: "diegosouzapw" },
      created_at: "2026-11-13T11:00:00Z",
      label: { name: config.label },
    },
  ]);
  fake.statuses.set(pull.head.sha, [
    {
      context: "omni-queue/approval",
      state: "success",
      creator: { login: "omni-queue[bot]" },
      created_at: "2026-11-13T11:00:05Z",
      description: "approved by diegosouzapw",
    },
  ]);
  const state = initialState(BASE, NOW);
  const baseSha = sha("quarantine-base");
  state.parked = {
    53: { head: pull.head.sha, baseSha, reason: "branch protection", at: NOW, retried: false },
  };
  writeState(fake, state);
  fake.refs.set(`heads/${BASE}`, baseSha);
  const why = async () => {
    lines.out.length = 0;
    assert.equal(await run(["why", "53"], { config: { ...config, prChecksRequired: [] } }), 0);
    return lines.out.join("\n");
  };

  assert.match(await why(), /parked: branch protection; will retry once when the base moves/);
  fake.refs.set(`heads/${BASE}`, sha("advanced-base"));
  assert.match(await why(), /verdict: ELIGIBLE/);
  state.parked[53].retried = true;
  writeState(fake, state);
  assert.match(await why(), /parked: until the head changes/);
});

test("G6 (T14-a): why judges the PR gates and the lane as the tick does (real eligibility)", async (t) => {
  const { run, lines, fake } = await setup(t);
  const labeled = (label, created_at = "2026-11-13T11:00:00Z") => ({
    event: "labeled",
    actor: { login: "diegosouzapw" },
    created_at,
    label: { name: label },
  });
  const pull = fake.addPull({ number: 52, labels: ["omni-queue"] });
  fake.timeline.set(52, [labeled("omni-queue")]);
  fake.statuses.set(pull.head.sha, [
    {
      context: "omni-queue/approval",
      state: "success",
      creator: { login: "omni-queue[bot]" },
      created_at: "2026-11-13T11:00:05Z",
      description: "approved",
    },
  ]);
  for (const name of config.prChecksRequired) {
    fake.addCheckRun(pull.head.sha, {
      name,
      conclusion: name === "API Route Typecheck" ? "failure" : "success",
    });
  }
  assert.equal(await run(["why", "52"]), 0);
  let text = lines.out.join("\n");
  assert.match(text, /verdict: NOT eligible/);
  assert.match(text, /- pr-checks-not-green: API Route Typecheck failure/);
  assert.match(
    text,
    /PR gates \(prChecksRequired\): Gate \/ CI success; Gate \/ Quality success; API Route Typecheck failure/
  );
  assert.match(text, /lane: none/);
  // An approver puts it in the base-repair lane: the PR gates no longer apply, as in the tick.
  fake.pulls.get(52).labels.push({ name: config.lanes.baseRepairLabel });
  fake.timeline.get(52).push(labeled(config.lanes.baseRepairLabel, "2026-11-13T11:01:00Z"));
  lines.out.length = 0;
  assert.equal(await run(["why", "52"]), 0);
  text = lines.out.join("\n");
  assert.ok(!/pr-checks-not-green/.test(text), text);
  assert.match(text, /lane: base-repair/);
});

// ───────────────────────────── gh token / repository discovery ─────────────────────────────

test("without an injected client the CLI asks `gh` for the repository and token", async (t) => {
  const fake = await startFakeGitHub({ token: "from-gh-cli" });
  t.after(() => fake.close());
  fake.addPull({ number: 3 });
  const calls = [];
  const out = [];
  const exec = async (cmd, args) => {
    calls.push([cmd, ...args]);
    if (args[0] === "repo") return { stdout: "acme/widget\n" };
    if (args[0] === "auth") return { stdout: "from-gh-cli\n" };
    throw new Error("unexpected");
  };
  const code = await runCli(["add", "3"], {
    exec,
    apiUrl: fake.url,
    config,
    out: (l) => out.push(l),
    err: (l) => out.push(l),
  });
  assert.equal(code, 0, out.join("\n"));
  assert.deepEqual(calls, [
    ["gh", "repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"],
    ["gh", "auth", "token"],
  ]);
  assert.equal(fake.requests.at(-1).headers.authorization, "Bearer from-gh-cli");
  assert.ok(!out.join("\n").includes("from-gh-cli"), "token never printed");

  calls.length = 0;
  assert.equal(
    await runCli(["add", "3", "--repo", "acme/widget"], {
      exec,
      apiUrl: fake.url,
      config,
      out() {},
      err() {},
    }),
    0
  );
  assert.deepEqual(calls, [["gh", "auth", "token"]], "--repo skips gh repo view");

  const errs = [];
  const noToken = async (_cmd, args) => ({ stdout: args[0] === "auth" ? "" : "acme/widget" });
  assert.equal(
    await runCli(["add", "3"], {
      exec: noToken,
      apiUrl: fake.url,
      config,
      out() {},
      err: (l) => errs.push(l),
    }),
    1
  );
  assert.match(errs[0], /returned no token/);
  assert.equal(
    await runCli(["status", "--repo", "not a repo"], { exec, config, out() {}, err() {} }),
    2
  );
});

test("status and why show the automatic pause probe and next check", async (t) => {
  const { run, lines, fake } = await setup(t);
  fake.addPull({ number: 50, labels: ["omni-queue"] });
  writeState(fake, {
    ...sampleState(),
    paused: {
      reason: "error",
      since: "2026-11-13T10:00:00Z",
      baseSha: null,
      detail: "landing credential rejected",
      issue: null,
      auto: { probe: "land-credential", attempts: 1, nextProbeAt: "2026-11-13T12:10:00Z" },
    },
  });
  for (const args of [
    ["status", "--base", BASE],
    ["why", "50"],
  ]) {
    lines.out.length = 0;
    assert.equal(await run(args), 0);
    assert.ok(
      lines.out.includes("auto-resumes: land-credential; next check 2026-11-13 12:10Z"),
      lines.out.join("\n")
    );
  }
});

test("why with protectedSurfaceFromBase judges the diff from the base tip it reads", async (t) => {
  const { run, lines, fake } = await setup(t);
  const pull = fake.addPull({ number: 54, labels: ["omni-queue"] });
  const tip = sha("why-tip");
  fake.refs.set(`heads/${pull.base.ref}`, tip);
  // The PR below changed AGENTS.md and landed; GitHub still lists it for this stacked PR.
  fake.files.set(54, [
    { filename: "AGENTS.md", status: "modified" },
    { filename: "src/a.ts", status: "modified" },
  ]);
  const path = `/compare/${tip}...${pull.head.sha}`;
  const answer = (files) => ({ base_commit: { sha: tip }, files });
  fake.inject({
    method: "GET",
    path,
    status: 200,
    body: answer([{ filename: "src/a.ts", status: "modified" }]),
  });
  const on = { ...config, protectedSurfaceFromBase: true };
  assert.equal(await run(["why", "54"], { config: on }), 0);
  let text = lines.out.join("\n");
  assert.match(text, /protected surface: no/);
  assert.match(text, /judged on the diff from the tip of .+ \(1 file\(s\)\)/);
  // GitHub cuts the comparison short: the surface is incomplete, so protected.
  const many = Array.from({ length: 300 }, (_, i) => ({ filename: `f/${i}`, status: "added" }));
  fake.inject({ method: "GET", path, status: 200, body: answer(many) });
  lines.out.length = 0;
  assert.equal(await run(["why", "54"], { config: on }), 0);
  text = lines.out.join("\n");
  assert.match(text, /protected surface: yes/);
  assert.match(text, /diff from the tip of .+ incomplete \(GitHub listed 300 files, its cap\)/);
  // The comparison cannot be read: why fails instead of judging another list.
  fake.inject({ method: "GET", path, status: 404, body: { message: "Not Found" } });
  assert.equal(await run(["why", "54"], { config: on }), 1);
  // Option off: no comparison read, no extra line.
  const before = fake.requests.filter((r) => r.path.startsWith("/compare/")).length;
  lines.out.length = 0;
  assert.equal(await run(["why", "54"]), 0);
  text = lines.out.join("\n");
  assert.match(text, /protected surface: yes/);
  assert.ok(!/judged on|incomplete/.test(text), text);
  assert.equal(fake.requests.filter((r) => r.path.startsWith("/compare/")).length, before);
});
