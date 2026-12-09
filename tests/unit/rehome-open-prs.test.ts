// Guard for scripts/release/rehome-open-prs.mjs — the parallel-cycle PR re-home
// (generate-release Phase 0a.0b step 3).
//
// The script exists because `gh pr edit --base` fails SILENTLY (v3.8.42): it exits 0
// while leaving the base untouched. The network side of that is verified by a read-back
// in the script itself; what is testable here is the decision — which PRs get retargeted
// and which are left alone. Getting that wrong in either direction is expensive:
//   - retargeting a PR that was never on the frozen branch drags unrelated work into the cycle
//   - skipping one strands a contributor on a branch the captain has taken over

import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULTS,
  EXIT,
  LIST_LIMIT,
  POLL_MS,
  SETTLE_MS,
  UsageError,
  classify,
  listOpenPrs,
  parseArgs,
  prioritize,
  run,
  shouldWait,
  splitBatches,
  waitForQueue,
} from "../../scripts/release/rehome-open-prs.mjs";

const FROZEN = "release/v3.8.49";
const NEXT = "release/v3.8.50";

test("retargets an open PR sitting on the frozen release branch", () => {
  const { action } = classify({ number: 1, baseRefName: FROZEN, isDraft: false }, FROZEN, NEXT);
  assert.equal(action, "retarget");
});

test("retargets a DRAFT on the frozen branch — a draft still needs a live base", () => {
  const { action } = classify({ number: 2, baseRefName: FROZEN, isDraft: true }, FROZEN, NEXT);
  assert.equal(action, "retarget");
});

test("skips a PR already re-homed — the script must be idempotent for a resumed release", () => {
  const { action, reason } = classify(
    { number: 3, baseRefName: NEXT, isDraft: false },
    FROZEN,
    NEXT
  );
  assert.equal(action, "skip");
  assert.match(reason, /already re-homed/);
});

test("never touches a PR based on main — that is the release PR's own lane", () => {
  const { action, reason } = classify(
    { number: 4, baseRefName: "main", isDraft: false },
    FROZEN,
    NEXT
  );
  assert.equal(action, "skip");
  assert.match(reason, /not the frozen branch/);
});

test("never touches a PR based on an older, already-shipped release", () => {
  const { action } = classify(
    { number: 5, baseRefName: "release/v3.8.47", isDraft: false },
    FROZEN,
    NEXT
  );
  assert.equal(action, "skip");
});

// ---------------------------------------------------------------------------
// Pacing (incident 2026-12-06, v3.8.55 -> v3.8.56): 597 open PRs, a --limit 300 list that said
// "success" after 300, 239 re-homes in 25 minutes and ~330 queued workflow runs that stalled the
// merge queue. These tests pin the batching, the run-queue wait and the ordering. No network:
// gh, sleep and the clock are injected.
// ---------------------------------------------------------------------------

type Pr = { number: number; title: string; isDraft: boolean; baseRefName: string };
type GhOpts = { allowFail?: boolean };

const mkPrs = (numbers: number[], base = FROZEN): Pr[] =>
  numbers.map((number) => ({ number, title: "t" + number, isDraft: false, baseRefName: base }));
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** A fake gh over an in-memory repo. queued is the sequence of queued-run totals, last one repeats. */
function fakeRepo(prs: Pr[], { queued = [0], nextExists = true, stuck = [] as number[] } = {}) {
  const calls: string[][] = [];
  let queuedPolls = 0;
  const bases = new Map(prs.map((pr) => [pr.number, pr.baseRefName]));
  const gh = (args: string[], _opts: GhOpts = {}): string | null => {
    calls.push(args);
    const [a, b] = args;
    if (a === "api" && b.includes("/branches/")) return nextExists ? NEXT : null;
    if (a === "api" && b.includes("/actions/runs")) {
      const v = queued[Math.min(queuedPolls, queued.length - 1)];
      queuedPolls++;
      return String(v);
    }
    if (a === "pr" && b === "list") {
      const limit = Number(args[args.indexOf("--limit") + 1]);
      const base = args[args.indexOf("--base") + 1];
      const all = prs.filter((pr) => bases.get(pr.number) === base);
      return JSON.stringify(all.slice(0, limit).map((pr) => ({ ...pr, baseRefName: base })));
    }
    if (a === "pr" && b === "edit") {
      const n = Number(args[2]);
      if (!stuck.includes(n)) bases.set(n, args[args.indexOf("--base") + 1]);
      return "";
    }
    if (a === "pr" && b === "view") return bases.get(Number(args[2])) ?? null;
    if (a === "pr" && b === "comment") return "";
    throw new Error("unexpected gh call " + args.join(" "));
  };
  return {
    gh,
    calls,
    bases,
    edits: () => calls.filter((c) => c[0] === "pr" && c[1] === "edit").map((c) => Number(c[2])),
    comments: () => calls.filter((c) => c[0] === "pr" && c[1] === "comment"),
    queuedPolls: () => queuedPolls,
  };
}

function harness() {
  const out: string[] = [];
  const err: string[] = [];
  const sleeps: number[] = [];
  let clock = 0;
  return {
    out,
    err,
    sleeps,
    deps: {
      log: (l: string) => out.push(l),
      error: (l: string) => err.push(l),
      sleep: async (ms: number) => {
        sleeps.push(ms);
        clock += ms;
      },
      now: () => clock,
    },
  };
}

const opts = (over: Record<string, unknown> = {}) => ({
  ...parseArgs(["3.8.49", "3.8.50"]),
  ...over,
});

test("parseArgs: defaults are 30 per batch, 50 queued runs, 120 min wait", () => {
  const o = parseArgs(["3.8.49", "3.8.50"]);
  assert.equal(o.current, "3.8.49");
  assert.equal(o.next, "3.8.50");
  assert.equal(o.dryRun, false);
  assert.equal(o.batch, 30);
  assert.equal(o.maxQueued, 50);
  assert.equal(o.waitTimeoutMin, 120);
  assert.deepEqual(o.first, []);
  assert.equal(o.maxBatches, undefined);
  assert.deepEqual(
    {
      batch: DEFAULTS.batch,
      maxQueued: DEFAULTS.maxQueued,
      waitTimeoutMin: DEFAULTS.waitTimeoutMin,
    },
    { batch: 30, maxQueued: 50, waitTimeoutMin: 120 }
  );
});

test("parseArgs: reads every flag, in any position", () => {
  const o = parseArgs([
    "--dry-run",
    "--batch=10",
    "3.8.49",
    "--max-queued=-1",
    "--wait-timeout-min=5",
    "3.8.50",
    "--first=7,3,9",
    "--max-batches=2",
  ]);
  assert.equal(o.dryRun, true);
  assert.equal(o.batch, 10);
  assert.equal(o.maxQueued, -1);
  assert.equal(o.waitTimeoutMin, 5);
  assert.deepEqual(o.first, [7, 3, 9]);
  assert.equal(o.maxBatches, 2);
  assert.equal(parseArgs(["a", "b", "--batch=0"]).batch, 0);
});

test("parseArgs: usage errors", () => {
  const bad: string[][] = [
    ["3.8.49"],
    ["3.8.49", "3.8.50", "3.8.51"],
    ["3.8.49", "3.8.50", "--batch=abc"],
    ["3.8.49", "3.8.50", "--batch=-1"],
    ["3.8.49", "3.8.50", "--batch"],
    ["3.8.49", "3.8.50", "--batch=1.5"],
    ["3.8.49", "3.8.50", "--max-queued=-2"],
    ["3.8.49", "3.8.50", "--max-queued="],
    ["3.8.49", "3.8.50", "--wait-timeout-min=-1"],
    ["3.8.49", "3.8.50", "--max-batches=0"],
    ["3.8.49", "3.8.50", "--first="],
    ["3.8.49", "3.8.50", "--first=1,x"],
    ["3.8.49", "3.8.50", "--first=1,,2"],
    ["3.8.49", "3.8.50", "--first=0"],
    ["3.8.49", "3.8.50", "--dry-run=1"],
    ["3.8.49", "3.8.50", "--nope"],
  ];
  for (const argv of bad) {
    assert.throws(() => parseArgs(argv), UsageError, argv.join(" "));
  }
});

test("prioritize: --first leads in the order given, the rest follows by number", () => {
  const { ordered, ignored, duplicates } = prioritize(mkPrs([5, 1, 9, 3, 7]), [9, 3]);
  assert.deepEqual(
    ordered.map((p) => p.number),
    [9, 3, 1, 5, 7]
  );
  assert.deepEqual(ignored, []);
  assert.deepEqual(duplicates, []);
});

test("prioritize: a --first number that is absent is ignored, a repeated one counts once", () => {
  const { ordered, ignored, duplicates } = prioritize(mkPrs([1, 2, 3, 4]), [3, 99, 3, 2, 99]);
  assert.deepEqual(
    ordered.map((p) => p.number),
    [3, 2, 1, 4]
  );
  assert.deepEqual(ignored, [99]);
  assert.deepEqual(duplicates, [3, 99]);
});

test("prioritize: without --first only the order by number is applied", () => {
  assert.deepEqual(
    prioritize(mkPrs([3, 1, 2])).ordered.map((p) => p.number),
    [1, 2, 3]
  );
  assert.deepEqual(prioritize([], [1]).ordered, []);
});

test("splitBatches: sizes that divide, do not divide, exceed and are 1", () => {
  const items = range(1, 10);
  assert.deepEqual(
    splitBatches(items, 5).map((b) => b.length),
    [5, 5]
  );
  assert.deepEqual(
    splitBatches(items, 4).map((b) => b.length),
    [4, 4, 2]
  );
  assert.deepEqual(
    splitBatches(items, 30).map((b) => b.length),
    [10]
  );
  assert.equal(splitBatches(items, 1).length, 10);
  assert.deepEqual(splitBatches([], 5), []);
});

test("splitBatches: --batch=0 means one batch with everything, in order", () => {
  const items = range(1, 7);
  const batches = splitBatches(items, 0);
  assert.equal(batches.length, 1);
  assert.deepEqual(batches[0], items);
  assert.notEqual(batches[0], items, "must be a copy");
});

test("shouldWait: waits only above the limit; -1 never waits", () => {
  assert.equal(shouldWait(51, 50), true);
  assert.equal(shouldWait(50, 50), false);
  assert.equal(shouldWait(0, 50), false);
  assert.equal(shouldWait(100000, -1), false);
  assert.equal(shouldWait(1, 0), true);
});

test("waitForQueue: releases on the 2nd poll and prints one line per poll", async () => {
  const lines: string[] = [];
  const answers = [120, 40];
  const sleeps: number[] = [];
  let clock = 0;
  const res = await waitForQueue({
    getQueued: async () => answers.shift() as number,
    sleep: async (ms: number) => {
      sleeps.push(ms);
      clock += ms;
    },
    now: () => clock,
    log: (l: string) => lines.push(l),
    maxQueued: 50,
    timeoutMs: 10 * 60_000,
  });
  assert.deepEqual(res, { ok: true, queued: 40, polls: 2 });
  assert.deepEqual(sleeps, [POLL_MS]);
  assert.equal(lines.length, 2);
  assert.match(lines[0], /120/);
  assert.match(lines[1], /40/);
});

test("waitForQueue: gives up when the timeout runs out", async () => {
  let clock = 0;
  const sleeps: number[] = [];
  const res = await waitForQueue({
    getQueued: async () => 300,
    sleep: async (ms: number) => {
      sleeps.push(ms);
      clock += ms;
    },
    now: () => clock,
    maxQueued: 50,
    timeoutMs: 3 * 60_000,
  });
  assert.equal(res.ok, false);
  assert.equal(res.queued, 300);
  assert.equal(res.polls, 4, "polls at 0, 1, 2 and 3 minutes");
  assert.equal(sleeps.length, 3);
});

test("waitForQueue: a failed read is retried, not taken as an empty queue", async () => {
  const lines: string[] = [];
  const steps: Array<number | Error> = [new Error("boom"), 10];
  let clock = 0;
  const res = await waitForQueue({
    getQueued: async () => {
      const s = steps.shift() as number | Error;
      if (s instanceof Error) throw s;
      return s;
    },
    sleep: async (ms: number) => {
      clock += ms;
    },
    now: () => clock,
    log: (l: string) => lines.push(l),
    maxQueued: 50,
    timeoutMs: 5 * 60_000,
  });
  assert.equal(res.ok, true);
  assert.equal(res.polls, 2);
  assert.match(lines[0], /could not read/);
});

test("waitForQueue: -1 neither reads nor sleeps", async () => {
  const res = await waitForQueue({
    getQueued: async () => {
      throw new Error("must not be called");
    },
    sleep: async () => {
      throw new Error("must not sleep");
    },
    maxQueued: -1,
    timeoutMs: 1,
  });
  assert.equal(res.ok, true);
  assert.equal(res.polls, 0);
});

test("listOpenPrs: more than 300 PRs come back whole (the v3.8.55 truncation)", () => {
  const repo = fakeRepo(mkPrs(range(1, 597)));
  const prs = listOpenPrs(repo.gh, FROZEN);
  assert.equal(prs.length, 597);
  const list = repo.calls.find((c) => c[0] === "pr" && c[1] === "list") as string[];
  assert.equal(Number(list[list.indexOf("--limit") + 1]), LIST_LIMIT);
  assert.ok(LIST_LIMIT > 597);
});

test("listOpenPrs: fails loud when the answer reaches the limit", () => {
  const repo = fakeRepo(mkPrs(range(1, 50)));
  assert.throws(() => listOpenPrs(repo.gh, FROZEN, { limit: 50 }), /may be truncated/);
  assert.equal(listOpenPrs(repo.gh, FROZEN, { limit: 51 }).length, 50);
});

test("run: 597 PRs are all re-homed, in 20 batches of 30, waiting before each", async () => {
  const repo = fakeRepo(mkPrs(range(1, 597)), { queued: [0] });
  const h = harness();
  const code = await run(opts(), { ...h.deps, gh: repo.gh });
  assert.equal(code, EXIT.OK);
  assert.equal(repo.edits().length, 597);
  assert.equal(repo.comments().length, 597);
  assert.equal(repo.queuedPolls(), 20, "one queue read before each batch");
  assert.equal(h.sleeps.filter((ms) => ms === SETTLE_MS).length, 19, "settle between batches only");
  assert.ok([...repo.bases.values()].every((b) => b === NEXT));
  assert.match(h.out.join("\n"), /597 re-homed, 0 skipped, 0 failed, 0 remaining/);
  assert.match(h.out.join("\n"), /20 batch\(es\) of up to 30/);
});

test("run: the published comment text is unchanged", async () => {
  const repo = fakeRepo(mkPrs([1]));
  await run(opts({ maxQueued: -1 }), { ...harness().deps, gh: repo.gh });
  const body = repo.comments()[0][repo.comments()[0].indexOf("--body") + 1];
  assert.equal(
    body,
    "Re-homed to " +
      "\x60" +
      NEXT +
      "\x60" +
      ": v3.8.49 entered its release freeze, so the branch now belongs " +
      "to the release captain and development continues on the next cycle. Nothing is wrong with this " +
      "PR — it just needed a live base. No action needed from you; CI will re-run against the new base."
  );
});

test("run: --first PRs are re-homed first, in order; absent and repeated numbers warn", async () => {
  const repo = fakeRepo(mkPrs(range(1, 8)));
  const h = harness();
  const code = await run(opts({ batch: 3, maxQueued: -1, first: [8, 5, 99, 8] }), {
    ...h.deps,
    gh: repo.gh,
  });
  assert.equal(code, EXIT.OK);
  assert.deepEqual(repo.edits(), [8, 5, 1, 2, 3, 4, 6, 7]);
  assert.match(h.err.join("\n"), /#99 is not open/);
  assert.match(h.err.join("\n"), /#8 given more than once/);
  assert.match(h.out.join("\n"), /Priority \(--first\): #8, #5/);
});

test("run: --max-batches stops early, says how many are left, and a rerun continues", async () => {
  const repo = fakeRepo(mkPrs(range(1, 10)));
  const h = harness();
  const code = await run(opts({ batch: 4, maxQueued: -1, maxBatches: 2 }), {
    ...h.deps,
    gh: repo.gh,
  });
  assert.equal(code, EXIT.OK);
  assert.deepEqual(repo.edits(), range(1, 8));
  assert.match(h.out.join("\n"), /8 re-homed, 0 skipped, 0 failed, 2 remaining/);
  assert.match(h.out.join("\n"), /Stopped after 2 batch\(es\)/);
  assert.doesNotMatch(
    h.out.join("\n"),
    /Reminder \(0a\.0b\)/,
    "default-branch reminder waits for the end"
  );

  const h2 = harness();
  const code2 = await run(opts({ batch: 4, maxQueued: -1 }), { ...h2.deps, gh: repo.gh });
  assert.equal(code2, EXIT.OK);
  assert.deepEqual(repo.edits(), range(1, 10), "idempotent: the second run only touches 9 and 10");
  assert.match(h2.out.join("\n"), /Reminder \(0a\.0b\)/);
});

test("run: a busy queue is waited out and the batch starts once it drains", async () => {
  const repo = fakeRepo(mkPrs(range(1, 4)), { queued: [200, 90, 50] });
  const h = harness();
  const code = await run(opts({ batch: 4 }), { ...h.deps, gh: repo.gh });
  assert.equal(code, EXIT.OK);
  assert.equal(repo.queuedPolls(), 3);
  assert.equal(h.sleeps.filter((ms) => ms === POLL_MS).length, 2);
  assert.equal(repo.edits().length, 4);
  const firstEdit = repo.calls.findIndex((c) => c[1] === "edit");
  const lastPoll = repo.calls
    .map((c) => c[1] ?? "")
    .map((s, i) => (s.includes("/actions/runs") ? i : -1))
    .pop() as number;
  assert.ok(lastPoll < firstEdit, "no PR is touched before the queue is low enough");
  assert.equal(h.out.filter((l) => l.includes("queued runs:")).length, 3);
});

test("run: the wait timing out stops with its own exit code and says how many are left", async () => {
  const repo = fakeRepo(mkPrs(range(1, 70)), { queued: [999] });
  const h = harness();
  const code = await run(opts({ batch: 30, waitTimeoutMin: 3 }), { ...h.deps, gh: repo.gh });
  assert.equal(code, EXIT.WAIT_TIMEOUT);
  assert.equal(code, 3);
  assert.equal(repo.edits().length, 0);
  assert.match(h.err.join("\n"), /70 PR\(s\) still on release\/v3\.8\.49/);
  assert.match(h.err.join("\n"), /run the same command again/);
});

test("run: the wait timing out mid-run keeps what was done and counts the rest", async () => {
  const repo = fakeRepo(mkPrs(range(1, 70)), { queued: [0, 999] });
  const h = harness();
  const code = await run(opts({ batch: 30, waitTimeoutMin: 2 }), { ...h.deps, gh: repo.gh });
  assert.equal(code, EXIT.WAIT_TIMEOUT);
  assert.deepEqual(repo.edits(), range(1, 30));
  assert.match(h.out.join("\n"), /30 re-homed, 0 skipped, 0 failed, 40 remaining/);
  assert.match(h.err.join("\n"), /before batch 2\/3\. 40 PR\(s\) still on/);
});

test("run: --max-queued=-1 never reads the run queue", async () => {
  const repo = fakeRepo(mkPrs(range(1, 5)), { queued: [999] });
  const h = harness();
  assert.equal(await run(opts({ batch: 2, maxQueued: -1 }), { ...h.deps, gh: repo.gh }), EXIT.OK);
  assert.equal(repo.queuedPolls(), 0);
  assert.deepEqual(h.sleeps, []);
});

test("run: --batch=0 is the old single pass, with the wait before it", async () => {
  const repo = fakeRepo(mkPrs(range(1, 40)));
  const h = harness();
  assert.equal(await run(opts({ batch: 0 }), { ...h.deps, gh: repo.gh }), EXIT.OK);
  assert.equal(repo.edits().length, 40);
  assert.equal(repo.queuedPolls(), 1);
  assert.match(h.out.join("\n"), /no batching/);
});

test("run: --dry-run writes nothing, never waits, and shows the batch plan", async () => {
  const repo = fakeRepo(mkPrs(range(1, 65)), { queued: [999] });
  const h = harness();
  const code = await run(opts({ dryRun: true, batch: 30, first: [65, 2] }), {
    ...h.deps,
    gh: repo.gh,
  });
  assert.equal(code, EXIT.OK);
  assert.equal(repo.edits().length, 0);
  assert.equal(repo.comments().length, 0);
  assert.equal(repo.queuedPolls(), 0);
  assert.deepEqual(h.sleeps, []);
  const text = h.out.join("\n");
  assert.match(text, /\[DRY RUN\]/);
  assert.match(text, /Plan: 65 PR\(s\) to re-home in 3 batch\(es\) of up to 30/);
  assert.match(text, /batch 1\/3: 30 PR\(s\) — #65, #2, #1/);
  assert.match(text, /batch 3\/3: 5 PR\(s\)/);
  assert.match(text, /nothing written/);
  assert.ok(
    repo.calls.every((c) => c[0] === "api" || (c[0] === "pr" && c[1] === "list")),
    "read-only calls"
  );
});

test("run: a retarget that does not take is counted as failed and exits 1", async () => {
  const repo = fakeRepo(mkPrs([1, 2, 3]), { stuck: [2] });
  const h = harness();
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, gh: repo.gh });
  assert.equal(code, EXIT.FAILED);
  assert.match(h.out.join("\n"), /2 re-homed, 0 skipped, 1 failed, 0 remaining/);
  assert.match(h.out.join("\n"), /Re-homed: #1 #3/);
  assert.match(h.err.join("\n"), /#2 STILL on release\/v3\.8\.49/);
  assert.equal(repo.comments().length, 2, "no comment on a PR that did not move");
});

test("run: a missing next branch stops before touching anything", async () => {
  const repo = fakeRepo(mkPrs([1]), { nextExists: false });
  const h = harness();
  assert.equal(await run(opts(), { ...h.deps, gh: repo.gh }), EXIT.FAILED);
  assert.equal(repo.edits().length, 0);
  assert.match(h.err.join("\n"), /does not exist on origin/);
});

test("run: nothing on the frozen base is a clean no-op", async () => {
  const repo = fakeRepo([]);
  const h = harness();
  assert.equal(await run(opts(), { ...h.deps, gh: repo.gh }), EXIT.OK);
  assert.match(h.out.join("\n"), /0 re-homed, 0 skipped, 0 failed, 0 remaining/);
  assert.equal(repo.queuedPolls(), 0);
});
