// omni-queue pre-admission, the pure module (scripts/merge-queue/preflight.mjs): the verdict of
// one preflight run, the choice of the next entries for the free slots, expiry and the counters.
import assert from "node:assert/strict";
import test from "node:test";
import { PREFLIGHT_STAT_KEYS } from "../../../scripts/merge-queue/contracts.mjs";
import {
  countPreflight,
  emptyPreflightStats,
  nextPreflights,
  preflightExpiry,
  preflightFailures,
  preflightVerdict,
} from "../../../scripts/merge-queue/preflight.mjs";

const CHECKS = ["Lint", "Candidate Pre-flight (static)"];
const STATIC = "Candidate Pre-flight (static)";
const OWN_STEP = "ESLint (JSON report)";

let nextId = 1;
/** A check run of a real job of the preflight's push run, as tick.pushCheckRuns returns it. */
function run(name, conclusion = "success", extra = {}) {
  const id = nextId++;
  return {
    id,
    name,
    status: conclusion === null ? "in_progress" : "completed",
    conclusion,
    startedAt: null,
    completedAt: null,
    htmlUrl: `https://github.com/acme/widgets/actions/runs/900/job/${id}`,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    ...extra,
  };
}
/** failedSteps as the tick holds it: check run id → the names of the job's failed steps. */
const stepsOf = (...pairs) => new Map(pairs.map(([checkRun, steps]) => [checkRun.id, steps]));
const verdict = (checkRuns, extra = {}) =>
  preflightVerdict({ checkRuns, checks: CHECKS, ...extra });

test("green: every listed check is a success of a real GitHub Actions job", () => {
  const runs = [run("Change Classification"), run("Lint"), run(STATIC)];
  assert.deepEqual(verdict(runs), { status: "green" });
  // Only the listed checks decide: another job of the ref that still runs does not hold it.
  assert.deepEqual(verdict([...runs, run("Another job", null)]), { status: "green" });
  // A re-run that passed supersedes the attempt it replaced (checks.latestByName).
  const first = run("Lint", "cancelled", { completedAt: "2026-12-08T08:00:00Z" });
  const again = run("Lint", "success", { startedAt: "2026-12-08T08:01:00Z" });
  assert.deepEqual(verdict([first, again, run(STATIC)]), { status: "green" });
  // Names are compared as classify compares them, without a shard suffix.
  const shards = [run("Unit Tests (1/2)"), run("Unit Tests (2/2)")];
  assert.deepEqual(preflightVerdict({ checkRuns: shards, checks: ["Unit Tests"] }), {
    status: "green",
  });
});

test("red only through a deterministic failure of a listed check", () => {
  const lint = run("Lint", "failure");
  const red = {
    status: "red",
    failedChecks: [{ name: "Lint", conclusion: "failure", htmlUrl: lint.htmlUrl }],
  };
  const failedSteps = stepsOf([lint, [OWN_STEP]]);
  assert.deepEqual(
    verdict([run("Change Classification"), lint, run(STATIC)], { failedSteps }),
    red
  );
  // At once, as the queue classifies a deterministic red: the other job may still run.
  assert.deepEqual(verdict([lint, run(STATIC, null)], { failedSteps }), red);
  // A failure of a job that is not listed proves nothing about the PR.
  const changes = run("Change Classification", "failure");
  const skipped = [run("Lint", "skipped"), run(STATIC, "skipped")];
  const other = verdict([changes, ...skipped], { failedSteps: stepsOf([changes, [OWN_STEP]]) });
  assert.equal(other.status, "infra");
  assert.equal(other.failedChecks, undefined);
  // An infrastructure signature in the annotations of the failed job: not the job's verdict.
  const lost = {
    [lint.id]: [
      {
        path: ".github",
        title: null,
        level: "failure",
        message: "The hosted runner: GitHub Actions 12 lost communication with the server.",
      },
    ],
  };
  assert.equal(verdict([lint, run(STATIC)], { failedSteps, annotations: lost }).status, "infra");
});

test("a failed setup step, a cancelled run, a timed-out step and a missing check are infra, never red", () => {
  const lint = run("Lint", "failure");
  const others = [run("Change Classification"), run(STATIC)];
  const infra = (result, why) => {
    assert.deepEqual(result, { status: "infra", why, missing: [] });
  };
  // The job failed while it was being prepared (classify.isSetupStep).
  for (const step of ["Run actions/checkout@v4", "npm ci", "Post Setup Node"]) {
    const failedSteps = stepsOf([lint, [step]]);
    infra(verdict([lint, ...others], { failedSteps }), "Lint: failure, not deterministic");
  }
  // Its failed steps are not known: no proof.
  infra(verdict([lint, ...others]), "Lint: failure, not deterministic");
  infra(verdict([lint, ...others], { failedSteps: new Map() }), "Lint: failure, not deterministic");
  // A cancelled run, and a job that hit its time limit.
  for (const conclusion of ["cancelled", "timed_out", "startup_failure", "skipped"]) {
    const ended = run("Lint", conclusion);
    const failedSteps = stepsOf([ended, [OWN_STEP]]);
    infra(verdict([ended, ...others], { failedSteps }), `Lint: ${conclusion}`);
  }
  // A step of the job hit the step's own time limit (classify.isStepTimeout).
  const annotations = {
    [lint.id]: [
      {
        path: ".github",
        title: null,
        level: "failure",
        message: "The action 'ESLint (JSON report)' has timed out after 20 minutes.",
      },
    ],
  };
  const timedOut = verdict([lint, ...others], {
    failedSteps: stepsOf([lint, [OWN_STEP]]),
    annotations,
  });
  infra(timedOut, "Lint: failure, not deterministic");
  // A listed check with no check run once every check run of the ref completed.
  assert.deepEqual(verdict(others), {
    status: "infra",
    why: "Lint: no check run",
    missing: ["Lint"],
  });
  assert.deepEqual(verdict([run("Change Classification")]), {
    status: "infra",
    why: "Lint: no check run; Candidate Pre-flight (static): no check run",
    missing: CHECKS,
  });
  // A caller that names no check gets no green out of nothing.
  assert.equal(preflightVerdict({ checkRuns: others, checks: [] }).status, "infra");
});

test("pending while a run is queued or in progress", () => {
  const pending = { status: "pending" };
  assert.deepEqual(verdict([run("Lint", null), run(STATIC)]), pending);
  const queued = run("Lint", null, { status: "queued" });
  assert.deepEqual(verdict([queued, run(STATIC)]), pending);
  // The first job of the ref runs and the listed ones do not exist yet.
  assert.deepEqual(verdict([run("Change Classification", null)]), pending);
  // An ended job without a verdict does not decide while the other may still give a red.
  const lint = run("Lint", "failure");
  const setup = stepsOf([lint, ["Run actions/checkout@v4"]]);
  assert.deepEqual(verdict([lint, run(STATIC, null)], { failedSteps: setup }), pending);
  // No check run of the ref yet: GitHub has not listed the push run. The entry stays testing
  // and the bound of maxPendingMinutes (preflightExpiry) ends the wait, not this function.
  assert.deepEqual(verdict([]), pending);
  assert.deepEqual(verdict(undefined), pending);
});

test("a check run that is not from the github-actions app, or not a real job, does not count as green", () => {
  const others = [run("Change Classification"), run(STATIC)];
  const missingLint = { status: "infra", why: "Lint: no check run", missing: ["Lint"] };
  // Another app reports the listed name.
  assert.deepEqual(
    verdict([run("Lint", "success", { appSlug: "some-app" }), ...others]),
    missingLint
  );
  assert.deepEqual(verdict([run("Lint", "success", { appSlug: null }), ...others]), missingLint);
  // A check run created through the Checks API: its URL is not the URL of a job of a run.
  for (const htmlUrl of ["https://github.com/acme/widgets/runs/123", "not a url", null]) {
    assert.deepEqual(verdict([run("Lint", "success", { htmlUrl }), ...others]), missingLint);
  }
  // Such a check run is not read at all: it gives no red, holds nothing and supersedes nothing.
  const forged = run("Lint", "failure", { appSlug: "some-app" });
  const waiting = run("Lint", null, { htmlUrl: "https://github.com/acme/widgets/runs/124" });
  const real = [run("Lint"), ...others];
  const failedSteps = stepsOf([forged, [OWN_STEP]]);
  assert.deepEqual(verdict([...real, forged, waiting], { failedSteps }), { status: "green" });
});

test("preflightFailures: the failed runs of the listed checks, the ones whose annotations a verdict needs", () => {
  const lint = run("Lint", "failure");
  const cancelled = run(STATIC, "cancelled");
  const runs = [
    run("Change Classification", "failure"),
    lint,
    cancelled,
    run("Lint", "failure", { appSlug: "some-app" }),
  ];
  assert.deepEqual(preflightFailures({ checkRuns: runs, checks: CHECKS }), [lint, cancelled]);
  assert.deepEqual(
    preflightFailures({ checkRuns: [run("Lint"), run(STATIC, null)], checks: CHECKS }),
    []
  );
  assert.deepEqual(preflightFailures({ checkRuns: undefined, checks: CHECKS }), []);
});

// ───────────────────────────── the free slots ─────────────────────────────

const HEAD = "a".repeat(40);
const at = (time) => `2026-12-08T${time}:00.000Z`;
const entry = (status, since, extra = {}) => ({ head: HEAD, since, status, attempt: 1, ...extra });

test("the next entries: a lane PR first, hotfix before base-repair, then the oldest since, ties by the lowest PR number", () => {
  const preflight = {
    500: entry("queued", at("08:00")),
    400: entry("queued", at("08:05")),
    300: entry("queued", at("08:05")),
    200: entry("queued", at("08:30")),
    100: entry("queued", at("08:40")),
    50: entry("queued", at("08:50")),
    40: entry("queued", at("08:45")),
  };
  const lanes = { 200: "base-repair", 100: "hotfix", 50: "hotfix", 40: "base-repair" };
  assert.deepEqual(
    nextPreflights({ preflight, lanes, concurrency: 16 }),
    [100, 50, 200, 40, 500, 300, 400]
  );
  // Without lanes (config.lanes absent, or no lane PR waits) the order is since, then number.
  assert.deepEqual(
    nextPreflights({ preflight, concurrency: 16 }),
    [500, 300, 400, 200, 100, 40, 50]
  );
  assert.deepEqual(nextPreflights({ preflight, lanes: {}, concurrency: 3 }), [500, 300, 400]);
});

test("the next entries: only queued ones, and never more than concurrency minus the testing ones", () => {
  const preflight = {
    1: entry("testing", at("08:00")),
    2: entry("green", at("08:00")),
    3: entry("red", at("08:00")),
    4: entry("infra", at("08:00")),
    5: entry("queued", at("08:03")),
    6: entry("queued", at("08:02")),
    7: entry("queued", at("08:01")),
    8: entry("testing", at("08:00")),
  };
  assert.deepEqual(nextPreflights({ preflight, concurrency: 4 }), [7, 6]);
  assert.deepEqual(nextPreflights({ preflight, concurrency: 3 }), [7]);
  assert.deepEqual(nextPreflights({ preflight, concurrency: 2 }), []);
  assert.deepEqual(nextPreflights({ preflight, concurrency: 1 }), []);
  assert.deepEqual(nextPreflights({ preflight, concurrency: 16 }), [7, 6, 5]);
  // A lane PR goes first, and it does not get a slot that is not free.
  assert.deepEqual(nextPreflights({ preflight, lanes: { 5: "hotfix" }, concurrency: 3 }), [5]);
  assert.deepEqual(nextPreflights({ preflight, lanes: { 5: "hotfix" }, concurrency: 2 }), []);
  // No entry yet (the field is absent until the first one).
  assert.deepEqual(nextPreflights({ preflight: undefined, concurrency: 4 }), []);
  assert.deepEqual(nextPreflights({ preflight: {}, concurrency: 4 }), []);
});

// ───────────────────────────── expiry ─────────────────────────────

const TIP = "b".repeat(40);
const OLD_TIP = "c".repeat(40);
const LIMITS = { maxAgeMinutes: 60, maxPendingMinutes: 30 };
const expiry = (e, now, tip = TIP) => preflightExpiry(e, { tip, now, ...LIMITS });

test("a green verdict holds on its own tip without a time limit; on an older tip until maxAgeMinutes", () => {
  const green = (baseSha) => entry("green", at("07:00"), { baseSha, startedAt: at("08:00") });
  // The pair (head, baseSha) it ran on: no limit.
  assert.equal(expiry(green(TIP), "2026-12-09T08:00:00.000Z"), null);
  // The tip moved: the verdict admits until startedAt + maxAgeMinutes, that minute included.
  assert.equal(expiry(green(OLD_TIP), at("08:59")), null);
  assert.equal(expiry(green(OLD_TIP), "2026-12-08T09:00:00.000Z"), null);
  assert.deepEqual(expiry(green(OLD_TIP), "2026-12-08T09:00:00.001Z"), { to: "queued" });
  assert.deepEqual(expiry(green(OLD_TIP), at("09:01")), { to: "queued" });
  // The age is the age of the base it saw (startedAt), not of the wait (since).
  const waited = entry("green", at("05:00"), { baseSha: OLD_TIP, startedAt: at("08:30") });
  assert.equal(expiry(waited, at("09:00")), null);
  // A green whose age cannot be read vouches for nothing on another tip.
  assert.deepEqual(expiry(entry("green", at("07:00"), { baseSha: OLD_TIP }), at("07:01")), {
    to: "queued",
  });
});

test("a queued or testing entry older than maxPendingMinutes becomes infra: no verdict within <N> min", () => {
  const infra = { to: "infra", why: "no verdict within 30 min" };
  for (const status of ["queued", "testing"]) {
    const waiting = entry(status, at("08:00"), { baseSha: OLD_TIP, startedAt: at("08:20") });
    assert.equal(expiry(waiting, at("08:29")), null, status);
    assert.equal(expiry(waiting, "2026-12-08T08:30:00.000Z"), null, status);
    assert.deepEqual(expiry(waiting, "2026-12-08T08:30:00.001Z"), infra, status);
    assert.deepEqual(expiry(waiting, at("08:31")), infra, status);
    // Counted from since, on whatever tip: the bound is on the hold of the PR.
    assert.deepEqual(expiry(waiting, at("08:31"), OLD_TIP), infra, status);
    // A tick whose clock is behind the one that wrote the entry ends no wait.
    assert.equal(expiry(waiting, at("07:59")), null, status);
  }
  assert.deepEqual(
    preflightExpiry(entry("queued", at("08:00")), {
      tip: TIP,
      now: at("08:11"),
      maxAgeMinutes: 60,
      maxPendingMinutes: 10,
    }),
    { to: "infra", why: "no verdict within 10 min" }
  );
});

test("a red or infra entry never expires by the clock", () => {
  for (const status of ["red", "infra", "a-status-of-later-code"]) {
    const decided = entry(status, at("01:00"), { baseSha: OLD_TIP, startedAt: at("01:00") });
    assert.equal(expiry(decided, "2026-12-09T08:00:00.000Z"), null, status);
  }
});

// ───────────────────────────── the counters ─────────────────────────────

test("preflightStats: empty counters since a moment, and one increment per outcome", () => {
  const since = at("08:00");
  const empty = {
    since,
    started: 0,
    green: 0,
    red: 0,
    infra: 0,
    expired: 0,
    abandoned: 0,
    falseRed: 0,
    caught: 0,
    missed: 0,
  };
  assert.deepEqual(emptyPreflightStats(since), empty);
  assert.deepEqual(Object.keys(empty), ["since", ...PREFLIGHT_STAT_KEYS]);
  // The first count of a base starts the counters at the tick's clock.
  assert.deepEqual(countPreflight(undefined, "started", since), { ...empty, started: 1 });
  // Later counts keep `since`, change one counter and never the object they were given.
  let stats = Object.freeze(countPreflight(undefined, "started", since));
  for (const key of PREFLIGHT_STAT_KEYS) {
    const next = countPreflight(stats, key, at("09:00"));
    assert.equal(next.since, since, key);
    assert.equal(next[key], stats[key] + 1, key);
    assert.deepEqual({ ...next, [key]: stats[key] }, stats, key);
    stats = Object.freeze(next);
  }
  assert.deepEqual(stats, {
    since,
    started: 2,
    green: 1,
    red: 1,
    infra: 1,
    expired: 1,
    abandoned: 1,
    falseRed: 1,
    caught: 1,
    missed: 1,
  });
  // A field of later code is carried along; a counter this version does not have is a bug.
  assert.deepEqual(countPreflight({ ...empty, later: "x" }, "caught", since), {
    ...empty,
    later: "x",
    caught: 1,
  });
  for (const key of ["since", "landed", "", undefined]) {
    assert.throws(
      () => countPreflight(stats, key, since),
      /unknown preflight counter/,
      String(key)
    );
  }
});
