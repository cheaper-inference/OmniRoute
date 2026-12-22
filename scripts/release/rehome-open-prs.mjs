#!/usr/bin/env node
// scripts/release/rehome-open-prs.mjs
//
// Parallel-cycle PR re-home (generate-release Phase 0a.0b, step 3).
// Retargets every open PR whose base is the FROZEN release/v<CURRENT> onto the
// freshly cut release/v<NEXT>, so development keeps flowing while the captain
// owns the frozen branch. Design: _tasks/release-flow/2026-07-04_proposta-ciclo-paralelo-v2.md
//
// Usage:
//   node scripts/release/rehome-open-prs.mjs <current> <next> [flags]
//   e.g. node scripts/release/rehome-open-prs.mjs 3.8.49 3.8.50
//
// Flags (all optional; the defaults are the paced behaviour):
//   --dry-run              Write nothing, wait for nothing: list the PRs and print the batch plan.
//   --batch=<n>            Re-home in batches of n PRs (default 30). 0 = no batches, one pass.
//   --max-queued=<n>       Before EVERY batch (the first included) wait until the repository has
//                          at most n queued workflow runs (default 50), polling every 60 s and
//                          printing one line per poll. -1 turns the wait off.
//   --wait-timeout-min=<n> Longest wait per batch, in minutes (default 120). When it runs out the
//                          script stops with exit code 3 and says how many PRs are left.
//   --first=<n,n,...>      Re-home these PRs first, in the order given (merge-ready PRs, the
//                          owner's own PRs). Numbers not open on the frozen base are ignored
//                          with a warning; a repeated number counts once.
//   --max-batches=<n>      Stop after n batches and print how many PRs are left.
//
// Exit codes: 0 done (or stopped on --max-batches), 1 a PR did not take the retarget or the next
// branch is missing, 2 usage error, 3 the run queue did not drain within --wait-timeout-min.
// Every stop is safe to resume: the script is idempotent, run the same command again.
//
// WHY THIS EXISTS AS A SCRIPT AND NOT A `gh pr edit` LOOP IN THE SKILL:
//
//   1. `gh pr edit --base` FAILS SILENTLY (v3.8.42 lesson). It exits 0 while
//      leaving the base untouched — so every edit MUST be read back with
//      `gh pr view --json baseRefName`. A hand-run loop skips that under
//      fatigue; this does not.
//   2. Volume. At the v3.8.49 freeze there were 148 open PRs on the release
//      branch — ~450 API calls between edit, verify and comment. That is not a
//      thing a human does reliably at 2am mid-release.
//   3. `gh pr list` defaults to **30 results**. A loop written without
//      `--limit` silently re-homes the first 30 and reports success. A fixed
//      `--limit 300` did the same at v3.8.55 (597 open PRs, 300 listed, "success"),
//      so the list now uses a high limit and FAILS LOUD if it comes back full.
//   4. Pacing (2026-12-06, v3.8.55 -> v3.8.56). 239 PRs were re-homed in 25 minutes with no
//      pause. Every re-home triggers ~3 workflow runs (CI, Quality Gates, API Route
//      Typecheck): ~330 runs sat queued at ~1.3 runs/min, and the merge queue, which shares
//      the same runners, stood still for about an hour. Hence batches (--batch), a wait for
//      the run queue before each batch (--max-queued), and an order (--first) so the PRs
//      that need CI right away (merge-ready, the owner's) do not land in the middle.
//
// Idempotent: a PR already based on release/v<next> is skipped, so a resumed
// release re-runs this safely.
//
// NOT covered here (by design): PRs opened AFTER this runs. Those are handled
// by flipping the repo's default_branch to release/v<next> at 0a.0b — see the
// skill. Contributors open PRs against the default branch; if that still points
// at `main`, they never target a release branch at all.

import { execFileSync } from "node:child_process";

import { realpathSync } from "node:fs";

const REPO = "cheaper-inference/OmniRoute";

export const EXIT = Object.freeze({ OK: 0, FAILED: 1, USAGE: 2, WAIT_TIMEOUT: 3 });
export const DEFAULTS = Object.freeze({ batch: 30, maxQueued: 50, waitTimeoutMin: 120 });
/** How often the run queue is polled while waiting. */
export const POLL_MS = 60_000;
/** Pause between two batches, so the runs the last batch triggered show up in the queue count. */
export const SETTLE_MS = 30_000;
/** Ceiling of the PR listing. Hitting it is an error, never a silent truncation. */
export const LIST_LIMIT = 5000;

const USAGE =
  "Usage: node scripts/release/rehome-open-prs.mjs <current> <next> [--dry-run] [--batch=<n>]\n" +
  "         [--max-queued=<n>] [--wait-timeout-min=<n>] [--first=<n,n,...>] [--max-batches=<n>]\n" +
  "   e.g. node scripts/release/rehome-open-prs.mjs 3.8.49 3.8.50 --first=22001,22002\n" +
  "   defaults: --batch=30 --max-queued=50 (-1 = no wait) --wait-timeout-min=120; --batch=0 = no batches";

export class UsageError extends Error {}

export function gh(args, { allowFail = false } = {}) {
  try {
    return execFileSync("gh", args, { encoding: "utf8" }).trim();
  } catch (err) {
    if (allowFail) return null;
    throw new Error("gh " + args.join(" ") + " failed: " + (err.stderr || err.message));
  }
}

/**
 * Pure: classify what should happen to a PR given its current base.
 * Split out so the decision is unit-testable without touching the network.
 */
export function classify(pr, currentBase, nextBase) {
  if (pr.baseRefName === nextBase) return { action: "skip", reason: "already re-homed" };
  if (pr.baseRefName !== currentBase) {
    return { action: "skip", reason: "base is " + pr.baseRefName + ", not the frozen branch" };
  }
  if (pr.isDraft)
    return { action: "retarget", reason: "draft — retarget anyway, it still needs a home" };
  return { action: "retarget", reason: "open PR on the frozen branch" };
}

function parseInteger(flag, value, min) {
  if (value === undefined || !/^-?\d+$/.test(value)) {
    throw new UsageError(flag + " needs an integer value, got " + JSON.stringify(value ?? ""));
  }
  const n = Number(value);
  if (n < min) throw new UsageError(flag + " must be >= " + min + ", got " + n);
  return n;
}

function parseFirst(value) {
  if (value === undefined || value === "") {
    throw new UsageError("--first needs a comma-separated list of PR numbers");
  }
  return value.split(",").map((part) => {
    if (!/^\d+$/.test(part) || Number(part) < 1) {
      throw new UsageError("--first: " + JSON.stringify(part) + " is not a PR number");
    }
    return Number(part);
  });
}

/** Pure: argv (without node and the script) -> options. Throws UsageError. */
export function parseArgs(argv) {
  const opts = {
    current: undefined,
    next: undefined,
    dryRun: false,
    batch: DEFAULTS.batch,
    maxQueued: DEFAULTS.maxQueued,
    waitTimeoutMin: DEFAULTS.waitTimeoutMin,
    first: [],
    maxBatches: undefined,
  };
  const positional = [];
  for (const arg of argv) {
    if (!arg.startsWith("--")) {
      positional.push(arg);
      continue;
    }
    const eq = arg.indexOf("=");
    const flag = eq === -1 ? arg : arg.slice(0, eq);
    const value = eq === -1 ? undefined : arg.slice(eq + 1);
    switch (flag) {
      case "--dry-run":
        if (value !== undefined) throw new UsageError("--dry-run takes no value");
        opts.dryRun = true;
        break;
      case "--batch":
        opts.batch = parseInteger(flag, value, 0);
        break;
      case "--max-queued":
        opts.maxQueued = parseInteger(flag, value, -1);
        break;
      case "--wait-timeout-min":
        opts.waitTimeoutMin = parseInteger(flag, value, 0);
        break;
      case "--max-batches":
        opts.maxBatches = parseInteger(flag, value, 1);
        break;
      case "--first":
        opts.first = parseFirst(value);
        break;
      default:
        throw new UsageError("unknown flag " + flag);
    }
  }
  if (positional.length !== 2) {
    throw new UsageError(
      "expected <current> and <next>, got " + positional.length + " argument(s)"
    );
  }
  [opts.current, opts.next] = positional;
  return opts;
}

/**
 * Pure: put the --first PRs at the head, in the order given, then the rest by number.
 * ignored = --first numbers that are not in prs; duplicates = numbers repeated in --first.
 */
export function prioritize(prs, first = []) {
  const byNumber = new Map(prs.map((pr) => [pr.number, pr]));
  const head = [];
  const ignored = [];
  const duplicates = [];
  const seen = new Set();
  for (const n of first) {
    if (seen.has(n)) {
      duplicates.push(n);
      continue;
    }
    seen.add(n);
    if (byNumber.has(n)) head.push(byNumber.get(n));
    else ignored.push(n);
  }
  const rest = prs.filter((pr) => !seen.has(pr.number)).sort((a, b) => a.number - b.number);
  return { ordered: [...head, ...rest], ignored, duplicates };
}

/** Pure: split items into batches of size; size 0 (or less) means a single batch. */
export function splitBatches(items, size) {
  if (items.length === 0) return [];
  if (!(size > 0)) return [items.slice()];
  const batches = [];
  for (let i = 0; i < items.length; i += size) batches.push(items.slice(i, i + size));
  return batches;
}

/** Pure: must we keep waiting, given the queued-run total? maxQueued < 0 disables the wait. */
export function shouldWait(queued, maxQueued) {
  if (maxQueued < 0) return false;
  return queued > maxQueued;
}

/**
 * Waits until the queued-run count is <= maxQueued. getQueued, sleep, now and log are injected.
 * A failed read counts as "unknown": it is logged and retried until the deadline.
 * Resolves { ok, queued, polls }; ok is false when timeoutMs ran out first.
 */
export async function waitForQueue({
  getQueued,
  sleep,
  now = Date.now,
  log = () => {},
  maxQueued,
  timeoutMs,
  pollMs = POLL_MS,
}) {
  if (maxQueued < 0) return { ok: true, queued: null, polls: 0 };
  const deadline = now() + timeoutMs;
  let polls = 0;
  let queued = null;
  for (;;) {
    polls++;
    try {
      queued = await getQueued();
      log("  ⏳ queued runs: " + queued + " (limit " + maxQueued + ")");
      if (!shouldWait(queued, maxQueued)) return { ok: true, queued, polls };
    } catch (err) {
      log("  ⏳ could not read the run queue: " + (err.message || err));
    }
    if (now() + pollMs > deadline) return { ok: false, queued, polls };
    await sleep(pollMs);
  }
}

/** Lists every open PR on base. Fails loud when the answer reaches the limit (truncated). */
export function listOpenPrs(ghFn, base, { limit = LIST_LIMIT } = {}) {
  const raw = ghFn([
    "pr",
    "list",
    "--repo",
    REPO,
    "--state",
    "open",
    "--limit",
    String(limit),
    "--base",
    base,
    "--json",
    "number,title,isDraft,baseRefName",
  ]);
  const prs = JSON.parse(raw);
  if (prs.length >= limit) {
    throw new Error(
      "the PR list came back with " +
        prs.length +
        " entries, which is the --limit (" +
        limit +
        "): " +
        "it may be truncated. Raise LIST_LIMIT before re-homing anything."
    );
  }
  return prs;
}

/** Reads the repository's queued workflow-run total. */
export function queuedRuns(ghFn) {
  const raw = ghFn([
    "api",
    "repos/" + REPO + "/actions/runs?status=queued&per_page=1",
    "--jq",
    ".total_count",
  ]);
  const n = Number(raw);
  if (raw === null || raw === "" || !Number.isInteger(n) || n < 0) {
    throw new Error("unexpected queued-run count " + JSON.stringify(raw));
  }
  return n;
}

function rehomeOne(ghFn, pr, current, nextBase) {
  ghFn(["pr", "edit", String(pr.number), "--repo", REPO, "--base", nextBase], { allowFail: true });

  // The read-back is the whole point: `gh pr edit --base` exits 0 on failure.
  const actual = ghFn(
    [
      "pr",
      "view",
      String(pr.number),
      "--repo",
      REPO,
      "--json",
      "baseRefName",
      "--jq",
      ".baseRefName",
    ],
    { allowFail: true }
  );
  if (actual !== nextBase) return { ok: false, actual };

  ghFn(
    [
      "pr",
      "comment",
      String(pr.number),
      "--repo",
      REPO,
      "--body",
      "Re-homed to `" +
        nextBase +
        "`: v" +
        current +
        " entered its release freeze, so the branch now belongs " +
        "to the release captain and development continues on the next cycle. Nothing is wrong with this " +
        "PR — it just needed a live base. No action needed from you; CI will re-run against the new base.",
    ],
    { allowFail: true }
  );
  return { ok: true };
}

function describeBatch(batch) {
  const shown = batch.slice(0, 6).map((pr) => "#" + pr.number);
  return (
    shown.join(", ") + (batch.length > shown.length ? ", … #" + batch[batch.length - 1].number : "")
  );
}

/**
 * The whole run. deps (all injectable): gh, sleep, now, log, error. Resolves the exit code.
 * Throws only on an unexpected gh failure while listing; the caller prints it.
 */
export async function run(opts, deps = {}) {
  const ghFn = deps.gh ?? gh;
  const sleep = deps.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const now = deps.now ?? Date.now;
  const log = deps.log ?? ((line) => console.log(line));
  const error = deps.error ?? ((line) => console.error(line));
  const { current, next, dryRun } = opts;
  const currentBase = "release/v" + current;
  const nextBase = "release/v" + next;

  // The next branch MUST exist before we point anything at it, or every edit
  // 422s and we have re-homed nothing while reporting progress.
  const exists = ghFn(["api", "repos/" + REPO + "/branches/" + nextBase, "--jq", ".name"], {
    allowFail: true,
  });
  if (!exists) {
    error("✖ " + nextBase + " does not exist on origin — cut it first (0a.0b step 1).");
    return EXIT.FAILED;
  }

  const prs = listOpenPrs(ghFn, currentBase);
  const { ordered, ignored, duplicates } = prioritize(prs, opts.first);
  for (const n of ignored) {
    error("  ! --first #" + n + " is not open on " + currentBase + " — ignored");
  }
  for (const n of duplicates) error("  ! --first #" + n + " given more than once — counted once");

  let skipped = 0;
  const todo = [];
  for (const pr of ordered) {
    const { action, reason } = classify(pr, currentBase, nextBase);
    if (action === "skip") {
      log("  ·  #" + pr.number + " skipped — " + reason);
      skipped++;
    } else todo.push({ pr, reason });
  }

  const batches = splitBatches(todo, opts.batch);
  const planned = opts.maxBatches ? Math.min(batches.length, opts.maxBatches) : batches.length;
  log(
    prs.length +
      " open PR(s) on " +
      currentBase +
      " → " +
      nextBase +
      (dryRun ? "  [DRY RUN]" : "") +
      "\n"
  );
  log(
    "Plan: " +
      todo.length +
      " PR(s) to re-home in " +
      batches.length +
      " batch(es)" +
      (opts.batch > 0 ? " of up to " + opts.batch : " (no batching)") +
      (opts.maxQueued >= 0
        ? ", waiting for <= " +
          opts.maxQueued +
          " queued run(s) before each batch (timeout " +
          opts.waitTimeoutMin +
          " min)"
        : ", no wait for the run queue") +
      (opts.maxBatches ? ", stopping after " + planned + " batch(es)" : "")
  );
  const firstShown = ordered.filter((pr) => opts.first.includes(pr.number)).map((pr) => pr.number);
  if (firstShown.length) log("Priority (--first): " + firstShown.map((n) => "#" + n).join(", "));
  batches.forEach((batch, i) => {
    log(
      "  batch " +
        (i + 1) +
        "/" +
        batches.length +
        ": " +
        batch.length +
        " PR(s) — " +
        describeBatch(batch.map((item) => item.pr)) +
        (i >= planned ? "  [not in this run]" : "")
    );
  });
  log("");

  const moved = [];
  const failed = [];
  let timedOut = false;
  let batchesDone = 0;

  for (let i = 0; i < planned; i++) {
    if (!dryRun && opts.maxQueued >= 0) {
      if (i > 0) await sleep(SETTLE_MS);
      log("batch " + (i + 1) + "/" + batches.length + ": waiting for the run queue");
      const waited = await waitForQueue({
        getQueued: () => queuedRuns(ghFn),
        sleep,
        now,
        log,
        maxQueued: opts.maxQueued,
        timeoutMs: opts.waitTimeoutMin * 60_000,
      });
      if (!waited.ok) {
        timedOut = true;
        break;
      }
    }
    if (!dryRun) {
      log(
        "batch " + (i + 1) + "/" + batches.length + ": re-homing " + batches[i].length + " PR(s)"
      );
    }
    for (const { pr, reason } of batches[i]) {
      if (dryRun) {
        log("  →  #" + pr.number + " would retarget — " + reason);
        moved.push(pr.number);
        continue;
      }
      const result = rehomeOne(ghFn, pr, current, nextBase);
      if (!result.ok) {
        error(
          "  ✖  #" + pr.number + " STILL on " + (result.actual ?? "?") + " — retarget did not take"
        );
        failed.push({ number: pr.number, actual: result.actual });
        continue;
      }
      log("  ✔  #" + pr.number + " → " + nextBase);
      moved.push(pr.number);
    }
    batchesDone++;
  }

  const attempted = batches.slice(0, batchesDone).reduce((sum, b) => sum + b.length, 0);
  const remaining = todo.length - attempted;
  log(
    "\n" +
      moved.length +
      " re-homed, " +
      skipped +
      " skipped, " +
      failed.length +
      " failed, " +
      remaining +
      " remaining" +
      (dryRun ? "  [DRY RUN: nothing written]" : "")
  );
  log(
    (dryRun ? "Would re-home: " : "Re-homed: ") +
      (moved.length ? moved.map((n) => "#" + n).join(" ") : "none")
  );

  if (timedOut) {
    error(
      "\n✖ the run queue did not drop to " +
        opts.maxQueued +
        " within " +
        opts.waitTimeoutMin +
        " min before batch " +
        (batchesDone + 1) +
        "/" +
        batches.length +
        ". " +
        remaining +
        " PR(s) still on " +
        currentBase +
        ". Nothing is lost: run the same command again (idempotent)."
    );
    return EXIT.WAIT_TIMEOUT;
  }
  if (failed.length) {
    error(
      "\n✖ " +
        failed.length +
        " PR(s) did not take the retarget: " +
        failed.map((f) => "#" + f.number).join(", ") +
        "\n  Re-run this script (it is idempotent) or retarget those by hand and verify with" +
        "\n  gh pr view <N> --json baseRefName"
    );
    return EXIT.FAILED;
  }
  if (remaining > 0) {
    log(
      "\nStopped after " +
        batchesDone +
        " batch(es) (--max-batches=" +
        opts.maxBatches +
        "): " +
        remaining +
        " PR(s) still on " +
        currentBase +
        ". Run the same command again to continue."
    );
  }
  if (!dryRun && moved.length > 0 && remaining === 0) {
    log(
      "\nReminder (0a.0b): flip the repo default_branch so PRs opened from now on are born on the\n" +
        "right base — this script cannot reach PRs that do not exist yet:\n" +
        "  gh api -X PATCH repos/" +
        REPO +
        ' -f default_branch="' +
        nextBase +
        '"'
    );
  }
  return EXIT.OK;
}

async function main(argv) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (err) {
    if (!(err instanceof UsageError)) throw err;
    console.error("✖ " + err.message);
    console.error(USAGE);
    return EXIT.USAGE;
  }
  try {
    return await run(opts);
  } catch (err) {
    console.error("✖ " + (err.message || err));
    return EXIT.FAILED;
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  process.exit(await main(process.argv.slice(2)));
}
