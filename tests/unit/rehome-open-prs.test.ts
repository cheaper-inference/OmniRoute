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

const HOUR = 3_600_000;
const NOON = Date.parse("2026-12-24T12:00:00Z");
const MAIN_TIP = "d".repeat(40);
const FROZEN_TIP = "f".repeat(40);
const NEXT_TIP = "e".repeat(40);

type Merge = { sha: string; at: number; parents: string[] };
type FakeOptions = {
  queued?: number[];
  nextExists?: boolean;
  stuck?: number[];
  now?: () => number;
  /** Hours since GitHub built each PR's test merge (default 48). null = it never had one. */
  mergeAgeH?: Record<number, number | null>;
  /** The bases each PR conflicts with: GitHub builds no new test merge there, the old ref stays. */
  conflicts?: Record<number, string[]>;
  /** PRs whose test merge GitHub leaves as it is, whatever its age. */
  neverRebuilt?: number[];
  /** PRs whose test-merge commit cannot be read. */
  unreadable?: number[];
  /** How many reads of a PR answer UNKNOWN before GitHub has computed it. */
  computing?: Record<number, number>;
  /** How many reads of a PR, after its retarget, still answer about the base it came from. */
  late?: Record<number, number>;
};

/**
 * A fake gh and git over an in-memory repo. queued is the sequence of queued-run totals, last one
 * repeats. Test merges (refs/pull/N/merge) follow GitHub's rule: retargeting a PR, or asking the
 * API whether it is mergeable, rebuilds the merge only if it is older than 12 hours, on the base
 * the PR has at that moment. Listing refs or reading a commit rebuilds nothing.
 */
function fakeRepo(prs: Pr[], options: FakeOptions = {}) {
  const { queued = [0], nextExists = true, stuck = [], now = () => 0 } = options;
  const { mergeAgeH = {}, conflicts = {}, neverRebuilt = [], unreadable = [], late = {} } = options;
  const computing = { ...options.computing };
  const calls: string[][] = [];
  let queuedPolls = 0;
  const bases = new Map(prs.map((pr) => [pr.number, pr.baseRefName]));

  // The commits of each branch, oldest first. The next base was cut from the frozen one.
  const history: Record<string, string[]> = {
    main: [MAIN_TIP],
    [FROZEN]: [FROZEN_TIP],
    [NEXT]: [FROZEN_TIP, NEXT_TIP],
  };
  let commits = 0;
  const newSha = () => (++commits).toString(16).padStart(40, "0");
  const tip = (base: string) => history[base][history[base].length - 1];
  const compare = (base: string, sha: string) => {
    if (sha === tip(base)) return "IDENTICAL";
    return history[base].includes(sha) ? "BEHIND" : "DIVERGED";
  };

  const merges = new Map<number, Merge>();
  const bySha = new Map<string, Merge>();
  const build = (n: number, at = now()) => {
    const parents = [tip(bases.get(n) as string), "c".repeat(40)];
    const merge = { sha: newSha(), at, parents };
    merges.set(n, merge);
    bySha.set(merge.sha, merge);
  };
  /** The merge GitHub has for the PR on its base of now; null = in conflict. */
  const current = (n: number) =>
    conflicts[n]?.includes(bases.get(n) as string) ? null : (merges.get(n) ?? null);
  const recompute = (n: number) => {
    if (conflicts[n]?.includes(bases.get(n) as string) || neverRebuilt.includes(n)) return;
    const merge = merges.get(n);
    if (!merge || now() - merge.at > 12 * HOUR) build(n);
  };
  for (const { number: n } of prs) {
    const age = mergeAgeH[n] === undefined ? 48 : mergeAgeH[n];
    if (age !== null) build(n, now() - age * HOUR);
  }

  const lagging = new Map<number, { reads: number; merge: Merge | null }>();
  const graphql = (query: string) => {
    const [, side = "first", count = "2"] = query.match(/parents\((first|last):\s*(\d+)\)/) ?? [];
    const asCommit = ({ at, parents }: Merge) => {
      const asked = side === "first" ? parents.slice(0, +count) : parents.slice(-count);
      const nodes = asked.map((oid) => ({ oid }));
      return { committedDate: new Date(at).toISOString(), parents: { nodes } };
    };
    const readPr = (n: number) => {
      recompute(n);
      if ((computing[n] ?? 0) > 0) {
        computing[n]--;
        return { mergeable: "UNKNOWN", potentialMergeCommit: null };
      }
      const lag = lagging.get(n);
      const merge = lag && lag.reads-- > 0 ? lag.merge : current(n);
      return merge
        ? { mergeable: "MERGEABLE", potentialMergeCommit: asCommit(merge) }
        : { mergeable: "CONFLICTING", potentialMergeCommit: null };
    };
    const repository: Record<string, unknown> = {};
    for (const [, alias, sha] of query.matchAll(/(\w+):\s*object\(oid:\s*"(\w+)"\)/g)) {
      const hidden = unreadable.some((n) => merges.get(n)?.sha === sha);
      const merge = bySha.get(sha);
      repository[alias] = merge && !hidden ? asCommit(merge) : null;
    }
    for (const [, alias, n] of query.matchAll(/(\w+):\s*pullRequest\(number:\s*(\d+)\)/g)) {
      repository[alias] = readPr(Number(n));
    }
    for (const [, alias, base, fields] of query.matchAll(
      /(\w+):\s*ref\(qualifiedName:\s*"refs\/heads\/([^"]+)"\)\s*\{((?:[^{}]*\{[^{}]*\})*)/g
    )) {
      const compared = [...fields.matchAll(/(\w+):\s*compare\(headRef:\s*"(\w+)"\)/g)];
      repository[alias] = history[base]
        ? Object.fromEntries(
            compared.map(([, name, sha]) => [name, { status: compare(base, sha) }])
          )
        : null;
    }
    return JSON.stringify({ data: { repository } });
  };

  /** gh pr list / view: asking for the mergeability makes GitHub compute it, like graphql above. */
  const computeIfAsked = (args: string[], numbers: number[]) => {
    const fields = args[args.indexOf("--json") + 1];
    if (/mergeable|mergeStateStatus|potentialMergeCommit/.test(fields)) numbers.forEach(recompute);
  };
  const gh = (args: string[], _opts: GhOpts = {}): string | null => {
    calls.push(args);
    const [a, b] = args;
    if (a === "api" && b === "graphql") return graphql(args[args.indexOf("-f") + 1]);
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
      computeIfAsked(
        args,
        all.map((pr) => pr.number)
      );
      return JSON.stringify(all.slice(0, limit).map((pr) => ({ ...pr, baseRefName: base })));
    }
    if (a === "pr" && b === "edit") {
      const n = Number(args[2]);
      if (!stuck.includes(n)) {
        lagging.set(n, { reads: late[n] ?? 0, merge: current(n) });
        bases.set(n, args[args.indexOf("--base") + 1]);
        recompute(n);
      }
      return "";
    }
    if (a === "pr" && b === "view") {
      computeIfAsked(args, [Number(args[2])]);
      return bases.get(Number(args[2])) ?? null;
    }
    if (a === "pr" && b === "comment") return "";
    throw new Error("unexpected gh call " + args.join(" "));
  };
  const git = (args: string[]): string => {
    const [command, , ...refs] = args;
    // Without a ref, the real command lists every ref of the repository.
    if (command !== "ls-remote" || refs.length === 0) {
      throw new Error("unexpected git call " + args.join(" "));
    }
    return [...merges]
      .filter(([n]) => refs.includes("refs/pull/" + n + "/merge"))
      .map(([n, merge]) => merge.sha + "\trefs/pull/" + n + "/merge")
      .join("\n");
  };
  const comments = () => calls.filter((c) => c[0] === "pr" && c[1] === "comment");
  return {
    gh,
    git,
    deps: { gh, git },
    calls,
    bases,
    /** A push to a base branch. */
    land: (base: string) => history[base].push(newSha()),
    /** main is merged into the next base, as after a release. */
    syncBack: () => history[NEXT].push(...history.main, newSha()),
    /** Someone retargets PRs to the next base without the script. */
    moveByHand: (...numbers: number[]) =>
      numbers.forEach((n) => gh(["pr", "edit", String(n), "--base", NEXT])),
    edits: () => calls.filter((c) => c[0] === "pr" && c[1] === "edit").map((c) => Number(c[2])),
    comments,
    commentOn: (n: number) => {
      const call = comments().find((c) => Number(c[2]) === n) as string[];
      return call[call.indexOf("--body") + 1];
    },
    /** The author pushes to the PR: GitHub builds a new test merge at once. */
    push: (n: number) => build(n),
    mergeOf: (n: number) => merges.get(n),
    queuedPolls: () => queuedPolls,
  };
}

function harness(start = 0) {
  const out: string[] = [];
  const err: string[] = [];
  const sleeps: number[] = [];
  let clock = start;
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
    "--recheck",
  ]);
  assert.equal(o.dryRun, true);
  assert.equal(o.batch, 10);
  assert.equal(o.maxQueued, -1);
  assert.equal(o.waitTimeoutMin, 5);
  assert.deepEqual(o.first, [7, 3, 9]);
  assert.equal(o.maxBatches, 2);
  assert.equal(o.recheck, true);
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
    ["3.8.49", "3.8.50", "--recheck=1"],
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
  const code = await run(opts(), { ...h.deps, ...repo.deps });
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
  await run(opts({ maxQueued: -1 }), { ...harness().deps, ...repo.deps });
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
    ...repo.deps,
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
    ...repo.deps,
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
  const code2 = await run(opts({ batch: 4, maxQueued: -1 }), { ...h2.deps, ...repo.deps });
  assert.equal(code2, EXIT.OK);
  assert.deepEqual(repo.edits(), range(1, 10), "idempotent: the second run only touches 9 and 10");
  assert.match(h2.out.join("\n"), /Reminder \(0a\.0b\)/);
});

test("run: a busy queue is waited out and the batch starts once it drains", async () => {
  const repo = fakeRepo(mkPrs(range(1, 4)), { queued: [200, 90, 50] });
  const h = harness();
  const code = await run(opts({ batch: 4 }), { ...h.deps, ...repo.deps });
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
  const code = await run(opts({ batch: 30, waitTimeoutMin: 3 }), { ...h.deps, ...repo.deps });
  assert.equal(code, EXIT.WAIT_TIMEOUT);
  assert.equal(code, 3);
  assert.equal(repo.edits().length, 0);
  assert.match(h.err.join("\n"), /70 PR\(s\) still on release\/v3\.8\.49/);
  assert.match(h.err.join("\n"), /run the same command again/);
});

test("run: the wait timing out mid-run keeps what was done and counts the rest", async () => {
  const repo = fakeRepo(mkPrs(range(1, 70)), { queued: [0, 999] });
  const h = harness();
  const code = await run(opts({ batch: 30, waitTimeoutMin: 2 }), { ...h.deps, ...repo.deps });
  assert.equal(code, EXIT.WAIT_TIMEOUT);
  assert.deepEqual(repo.edits(), range(1, 30));
  assert.match(h.out.join("\n"), /30 re-homed, 0 skipped, 0 failed, 40 remaining/);
  assert.match(h.err.join("\n"), /before batch 2\/3\. 40 PR\(s\) still on/);
});

test("run: --max-queued=-1 never reads the run queue", async () => {
  const repo = fakeRepo(mkPrs(range(1, 5)), { queued: [999] });
  const h = harness();
  assert.equal(await run(opts({ batch: 2, maxQueued: -1 }), { ...h.deps, ...repo.deps }), EXIT.OK);
  assert.equal(repo.queuedPolls(), 0);
  assert.deepEqual(h.sleeps, []);
});

test("run: --batch=0 is the old single pass, with the wait before it", async () => {
  const repo = fakeRepo(mkPrs(range(1, 40)));
  const h = harness();
  assert.equal(await run(opts({ batch: 0 }), { ...h.deps, ...repo.deps }), EXIT.OK);
  assert.equal(repo.edits().length, 40);
  assert.equal(repo.queuedPolls(), 1);
  assert.match(h.out.join("\n"), /no batching/);
});

test("run: --dry-run writes nothing, never waits, and shows the batch plan", async () => {
  const repo = fakeRepo(mkPrs(range(1, 65)), { queued: [999] });
  const h = harness();
  const code = await run(opts({ dryRun: true, batch: 30, first: [65, 2] }), {
    ...h.deps,
    ...repo.deps,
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
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  assert.equal(code, EXIT.FAILED);
  assert.match(h.out.join("\n"), /2 re-homed, 0 skipped, 1 failed, 0 remaining/);
  assert.match(h.out.join("\n"), /Re-homed: #1 #3/);
  assert.match(h.err.join("\n"), /#2 STILL on release\/v3\.8\.49/);
  assert.equal(repo.comments().length, 2, "no comment on a PR that did not move");
});

test("run: a missing next branch stops before touching anything", async () => {
  const repo = fakeRepo(mkPrs([1]), { nextExists: false });
  const h = harness();
  assert.equal(await run(opts(), { ...h.deps, ...repo.deps }), EXIT.FAILED);
  assert.equal(repo.edits().length, 0);
  assert.match(h.err.join("\n"), /does not exist on origin/);
});

test("run: nothing on the frozen base is a clean no-op", async () => {
  const repo = fakeRepo([]);
  const h = harness();
  assert.equal(await run(opts(), { ...h.deps, ...repo.deps }), EXIT.OK);
  assert.match(h.out.join("\n"), /0 re-homed, 0 skipped, 0 failed, 0 remaining/);
  assert.equal(repo.queuedPolls(), 0);
});

// ---------------------------------------------------------------------------
// The test merge (incident 2026-12-24, v3.8.56 -> v3.8.57): GitHub kept the test merge of 56 PRs
// on the frozen base after the retarget, because it was younger than 12 hours. Their CI ran on the
// old code: 36 went from green to red. The rule is modelled in fakeRepo.
// Clock: noon UTC on 2026-12-24. "Ready" = the test merge is 12 h 15 min old.
// ---------------------------------------------------------------------------

test("run: a PR whose test merge is too young stays put, with the time to come back", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2, 3]), { now: h.deps.now, mergeAgeH: { 1: 20, 2: 3, 3: 11 } });
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  assert.deepEqual(repo.edits(), [1]);
  assert.equal(repo.bases.get(2), FROZEN);
  assert.equal(repo.comments().length, 1, "no comment on a PR that did not move");
  assert.equal(code, 4);
  const text = [...h.out, ...h.err].join("\n");
  assert.match(text, /1 re-homed, 0 skipped, 0 failed, 2 remaining/);
  assert.match(
    text,
    /#3 \(2026-12-24T13:15Z\), #2 \(2026-12-24T21:15Z\)/,
    "merges of 01:00Z, 09:00Z"
  );
});

test("run: a PR that waits is ready at the time printed for it", async () => {
  const h = harness(NOON);
  const mergeAgeH = { 1: 3 - 20 / 3600 }; // built at 09:00:20Z
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, mergeAgeH });
  await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  const [, printed] = h.out.join("\n").match(/#1 \((\S+)\)/) as RegExpMatchArray;
  await h.deps.sleep(Date.parse(printed) - h.deps.now());
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.deepEqual(repo.edits(), [1]);
});

test("run: 12 h 15 min is enough, 12 h 14 min is not", async () => {
  const h = harness(NOON);
  const mergeAgeH = { 1: 12 + 15 / 60, 2: 12 + 14 / 60 };
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, mergeAgeH });
  await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  assert.deepEqual(repo.edits(), [1]);
});

test("run: every PR it moves gets its test merge on the next base", async () => {
  // Reading a PR before moving it would make GitHub rebuild the old merge on the FROZEN base and
  // restart the 12 hours, so the age has to come from the ref.
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2, 3]), { now: h.deps.now });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.deepEqual(
    [1, 2, 3].map((n) => repo.mergeOf(n)?.parents[0]),
    [NEXT_TIP, NEXT_TIP, NEXT_TIP]
  );
});

test("run: a push to the PR after the plan was made restarts its wait", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2, 3]), { now: h.deps.now });
  let reads = 0;
  const git = (args: string[]) => {
    const answer = repo.git(args);
    if (++reads === 1) repo.push(2);
    return answer;
  };
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps, git });
  assert.deepEqual(repo.edits(), [1, 3]);
  assert.equal(code, 4);
  assert.match([...h.out, ...h.err].join("\n"), /#2 \(2026-12-25T00:15Z\)/);
});

test("run: PRs that have to wait take no slot in a batch", async () => {
  const h = harness(NOON);
  const mergeAgeH = { 1: 2, 2: 2 };
  const repo = fakeRepo(mkPrs(range(1, 5)), { now: h.deps.now, mergeAgeH });
  const once = opts({ batch: 2, maxQueued: -1, maxBatches: 1 });
  assert.equal(await run(once, { ...h.deps, ...repo.deps }), 0, "PR 5 is ready: run it again now");
  assert.deepEqual(repo.edits(), [3, 4]);
  assert.match(h.out.join("\n"), /2 re-homed, 0 skipped, 0 failed, 3 remaining/);
  assert.equal(
    await run(once, { ...h.deps, ...repo.deps }),
    4,
    "only PRs that have to wait are left"
  );
  assert.deepEqual(repo.edits(), [3, 4, 5]);
});

test("run: stops at the first PR whose test merge stays on the frozen base", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2, 3]), { now: h.deps.now, neverRebuilt: [2] });
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  assert.equal(code, 5);
  assert.deepEqual(repo.edits(), [1, 2], "PR 3 is not touched");
  assert.match(h.out.join("\n"), /2 re-homed, 0 skipped, 0 failed, 1 remaining/);
  assert.match(h.err.join("\n"), /#2/);
  assert.doesNotMatch(repo.commentOn(2), /CI will re-run/, "that would be false for this PR");
});

test("run: stops when GitHub never says where the new test merge is", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, computing: { 1: 1000 } });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 5);
  assert.deepEqual(repo.edits(), [1], "PR 2 is not touched");
  assert.match(repo.commentOn(1), /conflict/, "nobody knows whether it has any");
  assert.doesNotMatch(repo.commentOn(1), /No action needed/);
});

test("run: an earlier retarget that failed does not hide why the run stopped", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2, 3]), { now: h.deps.now, stuck: [1], neverRebuilt: [2] });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 5);
  assert.deepEqual(repo.edits(), [1, 2]);
  assert.match(h.err.join("\n"), /stopped at #2/);
});

test("run: a test merge GitHub is still computing is read again, not taken as stale", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, computing: { 1: 2 } });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.equal(h.sleeps.length, 2, "one pause per UNKNOWN answer");
});

test("run: the old merge, seen right after the retarget, is read again", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, late: { 1: 2 } });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.match(repo.commentOn(1), /CI will re-run/);
});

test("run: a conflict with the old base, seen right after the retarget, is not published", async () => {
  const h = harness(NOON);
  const conflicts = { 1: [FROZEN] };
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, conflicts, late: { 1: 1 } });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.doesNotMatch(repo.commentOn(1), /conflict/);
});

test("run: a landing on the next base during the retarget is not taken as a stale merge", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now });
  const gh = (args: string[], o?: GhOpts) => {
    const answer = repo.gh(args, o);
    if (args[1] === "edit") repo.land(NEXT);
    return answer;
  };
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps, gh }), 0);
  assert.equal(
    repo.mergeOf(1)?.parents[0],
    NEXT_TIP,
    "built on a next-base commit that is not its tip"
  );
});

test("run: a PR in conflict moves at once and its comment does not promise CI", async () => {
  const h = harness(NOON);
  const mergeAgeH = { 1: 48, 2: null };
  const conflicts = { 1: [FROZEN, NEXT], 2: [FROZEN, NEXT] };
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, mergeAgeH, conflicts });
  assert.equal(await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps }), 0);
  assert.deepEqual(repo.edits(), [1, 2]);
  assert.match(repo.commentOn(1), /merge conflicts/);
  assert.doesNotMatch(repo.commentOn(1), /CI will re-run/);
});

test("run: a PR whose test merge cannot be read is left where it is", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, unreadable: [2] });
  const code = await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
  assert.deepEqual(repo.edits(), [1]);
  assert.equal(code, 4);
  assert.match(h.out.join("\n"), /could not be read, run this again now: #2/);
  assert.doesNotMatch(h.out.join("\n"), /from the times/, "there is no time to wait for");
});

test("run: nothing moves when git cannot list the test merges", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now });
  const deps = { ...h.deps, ...repo.deps, git: () => null };
  assert.equal(await run(opts({ maxQueued: -1 }), deps), 4);
  assert.deepEqual(repo.edits(), []);
});

test("run: --dry-run says which PRs would wait, until when, and restarts no wait", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, mergeAgeH: { 2: 3 } });
  const before = [repo.mergeOf(1), repo.mergeOf(2)];
  assert.equal(await run(opts({ dryRun: true }), { ...h.deps, ...repo.deps }), 0);
  const text = h.out.join("\n");
  assert.match(text, /#1 would retarget/);
  assert.doesNotMatch(text, /#2 would retarget/);
  assert.match(text, /#2 \(2026-12-24T21:15Z\)/);
  assert.deepEqual([repo.mergeOf(1), repo.mergeOf(2)], before);
});

test("run: the default-branch reminder does not wait for the PRs that have to wait", async () => {
  const someWait = { 2: 3 };
  const allWait = { 1: 3, 2: 3 };
  for (const mergeAgeH of [someWait, allWait]) {
    const h = harness(NOON);
    const repo = fakeRepo(mkPrs([1, 2]), { now: h.deps.now, mergeAgeH });
    await run(opts({ maxQueued: -1 }), { ...h.deps, ...repo.deps });
    assert.match(h.out.join("\n"), /Reminder \(0a\.0b\)/);
  }
});

test("run: --recheck lists the PRs whose test merge is not on the next base", async () => {
  const h = harness(NOON);
  // 1 kept its merge; 2 got a new one; 3 is in conflict; 4 was opened on the next base; 5 came from main.
  const repo = fakeRepo([...mkPrs([1, 2, 3]), ...mkPrs([4], NEXT), ...mkPrs([5], "main")], {
    now: h.deps.now,
    mergeAgeH: { 1: 3, 2: 48, 3: 48, 4: 5, 5: 3 },
    conflicts: { 3: [FROZEN, NEXT] },
  });
  repo.moveByHand(1, 2, 3, 5);
  repo.land(FROZEN);
  repo.syncBack();
  const writesBefore = repo.edits().length;
  assert.equal(await run(opts({ recheck: true }), { ...h.deps, ...repo.deps }), 5);
  const text = [...h.out, ...h.err].join("\n");
  assert.match(text, /5 open PR\(s\) .*: 2 with the test merge on it, 1 in conflict, 2 to look at/);
  assert.match(text, /#1 \(2026-12-24T21:15Z\), #5 \(2026-12-24T21:15Z\)/, "merges of 09:00Z");
  assert.doesNotMatch(text, /#[234]\b/);
  assert.equal(repo.edits().length, writesBefore);
  assert.equal(repo.comments().length, 0);
});

test("run: --recheck still lists a PR when its own read makes GitHub rebuild the merge", async () => {
  // The merge is on the next base after that read, but no CI ran on it: CI last ran on the old one.
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, mergeAgeH: { 1: 3 } });
  repo.moveByHand(1);
  await h.deps.sleep(10 * HOUR);
  assert.equal(await run(opts({ recheck: true }), { ...h.deps, ...repo.deps }), 5);
  assert.equal(repo.mergeOf(1)?.parents[0], NEXT_TIP);
  assert.match(h.err.join("\n"), /draft and then ready is enough: #1\b/);
});

test("run: --recheck compares many base commits in a few calls", async () => {
  // On 2026-12-24, 270 PRs had 87 different base commits. One call for each took over 8 minutes.
  const h = harness(NOON);
  const numbers = range(1, 120);
  const repo = fakeRepo(mkPrs(numbers, NEXT), { now: h.deps.now });
  for (const n of numbers) {
    repo.land(NEXT);
    repo.push(n);
  }
  assert.equal(await run(opts({ recheck: true }), { ...h.deps, ...repo.deps }), 0);
  assert.ok(repo.calls.length < 12, repo.calls.length + " calls");
});

test("run: --recheck is clean when every test merge is on the next base or in conflict", async () => {
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1, 2], NEXT), {
    now: h.deps.now,
    mergeAgeH: { 2: null },
    conflicts: { 2: [NEXT] },
  });
  assert.equal(await run(opts({ recheck: true }), { ...h.deps, ...repo.deps }), 0);
});

test("run: --recheck lists a PR its ref shows on the old base, even if GitHub never answers", async () => {
  // The read may have made GitHub rebuild the merge, and then the next --recheck cannot tell.
  const h = harness(NOON);
  const mergeAgeH = { 1: 3 };
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, mergeAgeH, computing: { 1: 1000 } });
  repo.moveByHand(1);
  assert.equal(await run(opts({ recheck: true }), { ...h.deps, ...repo.deps }), 5);
  assert.match(h.err.join("\n"), /tested on the old base[^]*#1 \(2026-12-24T21:15Z\)/);
});

test("run: --recheck does not call a PR clean, nor stale, when nobody could tell", async () => {
  type Gh = ReturnType<typeof fakeRepo>["gh"];
  const noCompare =
    (gh: Gh): Gh =>
    (args, o) =>
      args.some((arg) => arg.includes("compare(")) ? null : gh(args, o);
  const cases = [
    { name: "it never had a merge and GitHub never answers", age: null, computing: { 1: 1000 } },
    { name: "the commit cannot be read", unreadable: [1] },
    { name: "git cannot list the refs", git: () => null },
    { name: "the history cannot be compared", wrap: noCompare },
    { name: "there is no such <current> branch", current: "3.8.48" },
  ];
  for (const { name, age = 3, computing, unreadable, git, wrap, current = "3.8.49" } of cases) {
    const h = harness(NOON);
    const repo = fakeRepo(mkPrs([1], age === null ? NEXT : FROZEN), {
      now: h.deps.now,
      mergeAgeH: { 1: age },
      computing,
      unreadable,
    });
    if (age !== null) repo.moveByHand(1);
    const deps = { ...h.deps, git: git ?? repo.git, gh: wrap ? wrap(repo.gh) : repo.gh };
    assert.equal(await run(opts({ recheck: true, current }), deps), 5, name);
    assert.match(h.err.join("\n"), /not read: #1/, name);
    assert.doesNotMatch(h.err.join("\n"), /old base/, name);
  }
});

test("run: --recheck asks GitHub nothing about a PR whose ref it could not read", async () => {
  // Asking could rebuild the merge, and the next --recheck would not know there was an old one.
  const h = harness(NOON);
  const repo = fakeRepo(mkPrs([1]), { now: h.deps.now, mergeAgeH: { 1: 3 } });
  repo.moveByHand(1);
  await h.deps.sleep(10 * HOUR);
  await run(opts({ recheck: true }), { ...h.deps, ...repo.deps, git: () => null });
  assert.equal(repo.mergeOf(1)?.parents[0], FROZEN_TIP);
});
