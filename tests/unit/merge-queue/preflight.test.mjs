// omni-queue pre-admission, the pure module (scripts/merge-queue/preflight.mjs): the verdict of
// one preflight run, the choice of the next entries for the free slots, expiry and the counters.
import assert from "node:assert/strict";
import test from "node:test";
import {
  PREFLIGHT_STAT_KEYS,
  initialState,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  NOT_COMPOSABLE_CAUSES,
  NO_VERDICT_CAUSES,
  countPreflight,
  emptyPreflightStats,
  nextPreflights,
  noVerdictCause,
  noVerdictReason,
  preflightError,
  preflightExpiry,
  preflightFailures,
  preflightStanding,
  preflightVerdict,
  rotatedByClock,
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
  // Its annotations were read and name no infrastructure and no step time limit.
  const annotations = { [lint.id]: [] };
  assert.deepEqual(
    verdict([run("Change Classification"), lint, run(STATIC)], { failedSteps, annotations }),
    red
  );
  // At once, as the queue classifies a deterministic red: the other job may still run.
  assert.deepEqual(verdict([lint, run(STATIC, null)], { failedSteps, annotations }), red);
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

test("a failed job whose annotations were not read is not red: the verdict waits for the read", () => {
  const lint = run("Lint", "failure");
  const runs = [run("Change Classification"), lint, run(STATIC)];
  const failedSteps = stepsOf([lint, [OWN_STEP]]);
  const waits = { status: "pending", why: "Lint: annotations not read" };
  // The infrastructure signature and the step time limit are visible only in the annotations:
  // without the run's own key nothing proves the failure is the job's verdict.
  for (const annotations of [
    undefined,
    null,
    {},
    { [lint.id + 1000]: [] },
    { [lint.id]: undefined },
    { [lint.id]: null },
  ]) {
    const result = verdict(runs, { failedSteps, annotations });
    assert.deepEqual(result, waits, JSON.stringify(annotations) ?? "undefined");
  }
  // Read, nothing found: an empty list under the run's own key is the proof.
  assert.equal(verdict(runs, { failedSteps, annotations: { [lint.id]: [] } }).status, "red");
  // A failure that could not be red anyway does not wait for its annotations.
  const setup = stepsOf([lint, ["npm ci"]]);
  assert.equal(verdict(runs, { failedSteps: setup }).status, "infra");
  assert.equal(verdict([run("Lint", "cancelled"), run(STATIC)]).status, "infra");
  // One check proven red is a red, whatever the read of the other; only the proven one is named.
  const fast = run(STATIC, "failure");
  const both = stepsOf([lint, [OWN_STEP]], [fast, ["typecheck:core"]]);
  assert.deepEqual(verdict([lint, fast], { failedSteps: both, annotations: { [fast.id]: [] } }), {
    status: "red",
    failedChecks: [{ name: STATIC, conclusion: "failure", htmlUrl: fast.htmlUrl }],
  });
});

test("a failed run with a newer run of the same check that has not ended is pending, not red", () => {
  const failed = run("Lint", "failure", { completedAt: "2026-12-08T08:00:00Z" });
  const failedSteps = stepsOf([failed, [OWN_STEP]]);
  const annotations = { [failed.id]: [] };
  const extra = { failedSteps, annotations, runsCompleted: false };
  assert.equal(verdict([failed, run(STATIC)], extra).status, "red");
  // Somebody re-ran the job: whether or not the timestamps prove it a re-run of the failed
  // one, a check is red only when every run of its name has ended.
  for (const newer of [
    { startedAt: "2026-12-08T08:01:00Z" },
    { startedAt: null },
    { status: "queued", startedAt: null },
    { startedAt: "2026-12-08T07:59:00Z" },
  ]) {
    const again = run("Lint", null, newer);
    const result = verdict([failed, again, run(STATIC)], extra);
    assert.deepEqual(result, { status: "pending" }, JSON.stringify(newer));
  }
  // The re-run ended green and is a re-run by its timestamps: it supersedes the failure.
  const passed = run("Lint", "success", { startedAt: "2026-12-08T08:01:00Z" });
  assert.deepEqual(verdict([failed, passed, run(STATIC)], extra), { status: "green" });
  // A run of the other listed check that has not ended still holds no proven red back.
  assert.equal(verdict([failed, run(STATIC, null)], extra).status, "red");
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
  // A listed check with no check run once every push run of the ref completed.
  assert.deepEqual(verdict(others, { runsCompleted: true }), {
    status: "infra",
    why: "Lint: no check run",
    missing: ["Lint"],
  });
  assert.deepEqual(verdict([run("Change Classification")], { runsCompleted: true }), {
    status: "infra",
    why: "Lint: no check run; Candidate Pre-flight (static): no check run",
    missing: CHECKS,
  });
  // The runs completed, one listed job ended without a verdict and the other never existed.
  assert.deepEqual(verdict([run("Lint", "cancelled")], { runsCompleted: true }), {
    status: "infra",
    why: "Lint: cancelled; Candidate Pre-flight (static): no check run",
    missing: [STATIC],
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
  // Not even when the caller says the runs completed: no check run proves no run of the ref.
  assert.deepEqual(verdict([], { runsCompleted: true }), pending);
});

test("a listed check with no check run is pending until every push run of the ref completed", () => {
  // Both listed jobs need Change Classification: when it ends they do not exist yet, in every
  // preflight. Only the caller knows whether the push runs of the ref are over (runsCompleted).
  const early = [run("Change Classification")];
  const notYet = {
    status: "pending",
    why: "Lint: no check run yet; Candidate Pre-flight (static): no check run yet",
    missing: CHECKS,
  };
  // Without the input, or with anything but true, a missing check is never infra.
  for (const runsCompleted of [undefined, false, null, "true", 1]) {
    assert.deepEqual(verdict(early, { runsCompleted }), notYet, String(runsCompleted));
  }
  assert.deepEqual(verdict(early), notYet);
  assert.deepEqual(verdict([...early, run(STATIC)]), {
    status: "pending",
    why: "Lint: no check run yet",
    missing: ["Lint"],
  });
  // A listed job that ended without a verdict does not decide while the other may still come.
  assert.deepEqual(verdict([...early, run("Lint", "cancelled")], { runsCompleted: false }), {
    status: "pending",
    why: "Candidate Pre-flight (static): no check run yet",
    missing: [STATIC],
  });
  // With every listed check reported, the input changes nothing.
  for (const runsCompleted of [undefined, false, true]) {
    const all = [...early, run("Lint", "cancelled"), run(STATIC)];
    assert.deepEqual(verdict(all, { runsCompleted }), {
      status: "infra",
      why: "Lint: cancelled",
      missing: [],
    });
    assert.deepEqual(verdict([...early, run("Lint"), run(STATIC)], { runsCompleted }), {
      status: "green",
    });
  }
});

test("a check run that is not from the github-actions app, or not a real job, does not count as green", () => {
  const others = [run("Change Classification"), run(STATIC)];
  // The listed name counts as not reported: infra once the push runs of the ref completed.
  const over = { runsCompleted: true };
  const missingLint = { status: "infra", why: "Lint: no check run", missing: ["Lint"] };
  // Another app reports the listed name.
  assert.deepEqual(
    verdict([run("Lint", "success", { appSlug: "some-app" }), ...others], over),
    missingLint
  );
  assert.deepEqual(
    verdict([run("Lint", "success", { appSlug: null }), ...others], over),
    missingLint
  );
  // A check run created through the Checks API: its URL is not the URL of a job of a run.
  for (const htmlUrl of ["https://github.com/acme/widgets/runs/123", "not a url", null]) {
    assert.deepEqual(verdict([run("Lint", "success", { htmlUrl }), ...others], over), missingLint);
    assert.equal(verdict([run("Lint", "success", { htmlUrl }), ...others]).status, "pending");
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
  const requeued = (now) => ({ to: "queued", entry: entry("queued", now) });
  const late = "2026-12-08T09:00:00.001Z";
  assert.deepEqual(expiry(green(OLD_TIP), late), requeued(late));
  assert.deepEqual(expiry(green(OLD_TIP), at("09:01")), requeued(at("09:01")));
  // The age is the age of the base it saw (startedAt), not of the wait (since).
  const waited = entry("green", at("05:00"), { baseSha: OLD_TIP, startedAt: at("08:30") });
  assert.equal(expiry(waited, at("09:00")), null);
  // A green whose age cannot be read vouches for nothing on another tip.
  assert.deepEqual(
    expiry(entry("green", at("07:00"), { baseSha: OLD_TIP }), at("07:01")),
    requeued(at("07:01"))
  );
});

test("an expired green that is re-queued is not infra in the same pass", () => {
  // The verdict of a run: the repeat of a head that waited since 06:00 under the label of 05:55.
  const green = {
    head: HEAD,
    since: at("06:00"),
    status: "green",
    attempt: 2,
    labeledAt: at("05:55"),
    batchId: "pf21345-r1",
    candidateRef: `omni-queue/release-v9.9.9/pf21345-r1-${"d".repeat(12)}`,
    candidateSha: "d".repeat(40),
    baseSha: OLD_TIP,
    startedAt: at("06:10"),
    decidedAt: at("06:20"),
  };
  const now = at("09:00");
  const decision = expiry(green, now);
  // The replacement is a new wait: its clock starts now, its attempt is the first again, and
  // nothing of the old run stays. The label it belongs to is the same one.
  assert.deepEqual(decision, {
    to: "queued",
    entry: { head: HEAD, since: now, status: "queued", attempt: 1, labeledAt: at("05:55") },
  });
  assert.notEqual(decision.entry, green);
  assert.equal(green.status, "green", "the entry it was given is untouched");
  // The hold bound of the same pass sees the new clock, not the old since (3 hours ago).
  assert.equal(expiry(decision.entry, now), null);
  assert.equal(expiry(decision.entry, at("09:30")), null);
  assert.equal(expiry(decision.entry, at("09:31")).to, "infra");
  // Kept as it was, it would have been admitted without the new run it needs.
  assert.equal(expiry({ ...green, status: "queued" }, now).to, "infra");
  // Both replacements are entries the state document accepts.
  const timedOut = expiry({ ...green, status: "testing" }, now).entry;
  assert.equal(timedOut.status, "infra");
  for (const replacement of [decision.entry, timedOut]) {
    const state = { ...initialState("release/v9.9.9", now), preflight: { 21345: replacement } };
    assert.deepEqual(validateState(state), []);
  }
});

test("a queued or testing entry older than maxPendingMinutes becomes infra: no verdict within <N> min", () => {
  const why = "no verdict within 30 min";
  for (const status of ["queued", "testing"]) {
    const waiting = entry(status, at("08:00"), { baseSha: OLD_TIP, startedAt: at("08:20") });
    // The entry to store: the same one (its run, if it had one, stays named), decided now.
    const infra = (now) => ({
      to: "infra",
      why,
      entry: { ...waiting, status: "infra", decidedAt: now, why },
    });
    const late = "2026-12-08T08:30:00.001Z";
    assert.equal(expiry(waiting, at("08:29")), null, status);
    assert.equal(expiry(waiting, "2026-12-08T08:30:00.000Z"), null, status);
    assert.deepEqual(expiry(waiting, late), infra(late), status);
    assert.deepEqual(expiry(waiting, at("08:31")), infra(at("08:31")), status);
    assert.equal(waiting.status, status, "the entry it was given is untouched");
    // Counted from since, on whatever tip: the bound is on the hold of the PR.
    assert.deepEqual(expiry(waiting, at("08:31"), OLD_TIP), infra(at("08:31")), status);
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
    {
      to: "infra",
      why: "no verdict within 10 min",
      entry: {
        ...entry("queued", at("08:00")),
        status: "infra",
        decidedAt: at("08:11"),
        why: "no verdict within 10 min",
      },
    }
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

test("how an entry stands for a head and an approval label", () => {
  const head = "a".repeat(40);
  const other = "b".repeat(40);
  const at = "2026-12-08T09:00:00.000Z";
  const later = "2026-12-08T09:30:00.000Z";
  const ran = { baseSha: "c".repeat(40), candidateSha: "d".repeat(40) };
  const entry = (status, extra = {}) => ({ head, since: at, status, attempt: 1, ...ran, ...extra });
  assert.equal(preflightStanding(undefined, head, at), "none");
  assert.equal(preflightStanding(null, head, at), "none");
  // An entry of another head says nothing about this one.
  assert.equal(preflightStanding(entry("green"), other, at), "none");
  for (const status of ["queued", "testing", "green", "infra"]) {
    assert.equal(preflightStanding(entry(status, { labeledAt: at }), head, later), status);
  }
  // A red belongs to the approval label it ran under: the same label, or one that cannot be read.
  assert.equal(preflightStanding(entry("red", { labeledAt: at }), head, at), "red");
  assert.equal(preflightStanding(entry("red", { labeledAt: later }), head, at), "red");
  assert.equal(preflightStanding(entry("red", { labeledAt: at }), head, null), "red");
  assert.equal(preflightStanding(entry("red", { labeledAt: at }), head, "not a date"), "red");
  // A newer label, or a red that does not say which label it ran under: a new run.
  assert.equal(preflightStanding(entry("red", { labeledAt: at }), head, later), "relabeled");
  assert.equal(preflightStanding(entry("red"), head, at), "relabeled");
  // A status this version does not write holds nothing and reds nothing; nor does a red that
  // names no base or no commit.
  assert.equal(preflightStanding(entry("later-status"), head, at), "unknown");
  for (const field of ["baseSha", "candidateSha"]) {
    const bare = entry("red", { labeledAt: at, [field]: undefined });
    assert.equal(preflightStanding(bare, head, at), "unknown");
  }
});

test("the error of a red: the first failure annotation of the first failed check, one line, cut", () => {
  const lint = run("Lint", "failure");
  const fixed = run(STATIC, "failure");
  const checkRuns = [lint, fixed];
  const failedSteps = stepsOf([lint, [OWN_STEP]], [fixed, ["typecheck:core"]]);
  const annotations = {
    [lint.id]: [
      { path: ".github", title: null, message: "a notice first", level: "notice" },
      {
        path: "a.ts",
        title: "boundary",
        message: "RATCHET FAIL\n  775 > 774\t(ceiling)",
        level: "failure",
      },
      { path: "b.ts", title: null, message: "second failure", level: "failure" },
    ],
    [fixed.id]: [{ path: "c.ts", title: null, message: "of the other check", level: "failure" }],
  };
  const red = preflightVerdict({ checkRuns, checks: CHECKS, failedSteps, annotations });
  assert.equal(red.status, "red");
  const errorOf = (extra) =>
    preflightError({
      checkRuns,
      checks: CHECKS,
      failedChecks: red.failedChecks,
      annotations,
      ...extra,
    });
  assert.equal(errorOf(), "RATCHET FAIL 775 > 774 (ceiling)");
  // No failure annotation: the first annotation. No message: its title. None at all: no error.
  const noticeOnly = { ...annotations, [lint.id]: annotations[lint.id].slice(0, 1) };
  assert.equal(errorOf({ annotations: noticeOnly }), "a notice first");
  const titled = {
    ...annotations,
    [lint.id]: [{ path: null, title: "only a title", message: "" }],
  };
  assert.equal(errorOf({ annotations: titled }), "only a title");
  assert.equal(errorOf({ annotations: { ...annotations, [lint.id]: [] } }), null);
  assert.equal(errorOf({ annotations: null }), null);
  assert.equal(errorOf({ failedChecks: [] }), null);
  assert.equal(errorOf({ failedChecks: undefined }), null);
  // At most 300 characters.
  const long = { ...annotations, [lint.id]: [{ message: "x".repeat(900), level: "failure" }] };
  assert.equal(errorOf({ annotations: long }).length, 300);
});

test("the order of the lean reads turns with the clock, and is the same for the same clock", () => {
  const numbers = [40, 7, 19, 3, 28, 11, 52];
  const sorted = [3, 7, 11, 19, 28, 40, 52];
  const at = (minute) =>
    new Date(Date.parse("2026-12-08T09:00:00.000Z") + minute * 60_000).toISOString();
  const starts = new Set();
  for (let minute = 0; minute < 120; minute++) {
    const order = rotatedByClock(numbers, at(minute));
    // Always the ascending numbers, turned: nothing is left out and nothing comes twice.
    const from = sorted.indexOf(order[0]);
    assert.deepEqual(order, [...sorted.slice(from), ...sorted.slice(0, from)], at(minute));
    assert.deepEqual(rotatedByClock([...numbers].reverse(), at(minute)), order, "same clock");
    starts.add(order[0]);
  }
  assert.deepEqual(
    [...starts].sort((a, b) => a - b),
    sorted,
    "every PR comes first at some tick"
  );
  // Ticks that come at a fixed pace (the 5-minute schedule) do not keep landing on one start,
  // also when the pace divides the number of PRs.
  for (const size of [5, 10]) {
    const five = Array.from({ length: size }, (_, i) => i + 1);
    const seen = new Set();
    for (let tick = 0; tick < 60; tick++) seen.add(rotatedByClock(five, at(tick * 5))[0]);
    assert.equal(seen.size, size, `${size} PRs at a 5-minute pace`);
  }
  assert.deepEqual(numbers, [40, 7, 19, 3, 28, 11, 52], "the list given is not changed");
  assert.deepEqual(rotatedByClock([], at(0)), []);
  assert.deepEqual(rotatedByClock([9], at(3)), [9]);
  // A clock that cannot be read still gives every PR, in one fixed order.
  assert.deepEqual(
    [...rotatedByClock(numbers, "not a date")].sort((a, b) => a - b),
    sorted
  );
  assert.deepEqual(rotatedByClock(numbers, "not a date"), rotatedByClock(numbers, null));
});

// ───────────────────────────── admitted without a verdict ─────────────────────────────

test("the reasons of a PR admitted without a verdict are built and told apart by one table", () => {
  assert.deepEqual(
    [...NO_VERDICT_CAUSES],
    ["could-not-start", "not-composable", "in-time", "base-not-green", "run-outcome"]
  );
  const tip = "0123456789ab";
  // The texts as they are stored, printed and documented (docs/ops/OMNI_QUEUE.md, "Preflight").
  assert.equal(noVerdictReason.couldNotStart("push declined"), "could not start: push declined");
  assert.equal(noVerdictReason.inTime(30), "no verdict within 30 min");
  assert.equal(noVerdictReason.baseNotGreen(tip), `base ${tip} has no green verdict`);
  assert.deepEqual(Object.values(NOT_COMPOSABLE_CAUSES), [
    "it conflicts with the tip",
    "its head is already in the base",
    "its head moved",
    "nothing was composed",
  ]);
  assert.equal(
    noVerdictReason.notComposable(tip, NOT_COMPOSABLE_CAUSES.conflict),
    `not composable on ${tip}: it conflicts with the tip`
  );
  // Every reason a builder gives is recognized as its own cause, also cut short by its writer.
  const built = {
    "could-not-start": [
      noVerdictReason.couldNotStart("git merge-tree failed (exit 128)"),
      noVerdictReason.couldNotStart("x".repeat(400)).slice(0, 200),
    ],
    "not-composable": Object.values(NOT_COMPOSABLE_CAUSES).map((why) =>
      noVerdictReason.notComposable(tip, why)
    ),
    "in-time": [noVerdictReason.inTime(10), noVerdictReason.inTime(240)],
    "base-not-green": [noVerdictReason.baseNotGreen(tip)],
  };
  for (const [cause, reasons] of Object.entries(built)) {
    for (const reason of reasons) assert.equal(noVerdictCause(reason), cause, reason);
  }
  // Anything else is the outcome of a run: what preflightVerdict says of one that ended without
  // a verdict, and a reason that is missing.
  const ended = preflightVerdict({
    checkRuns: [run("Lint", "cancelled"), run(STATIC)],
    checks: CHECKS,
    annotations: {},
    runsCompleted: true,
  });
  assert.equal(ended.status, "infra");
  for (const reason of [ended.why, "Lint: failure, not deterministic", "Lint: no check run", ""]) {
    assert.equal(noVerdictCause(reason), "run-outcome", JSON.stringify(reason));
  }
  for (const reason of [undefined, null]) assert.equal(noVerdictCause(reason), "run-outcome");
  // A text that only looks like one of them is not taken for it.
  assert.equal(noVerdictCause("base check: cancelled"), "run-outcome");
  assert.equal(noVerdictCause("could not startle"), "run-outcome");
  // The clock writes its reason with the same builder.
  const waited = preflightExpiry(
    { head: "1".repeat(40), since: "2026-12-08T08:00:00.000Z", status: "queued", attempt: 1 },
    { tip: null, now: "2026-12-08T09:00:00.000Z", maxAgeMinutes: 60, maxPendingMinutes: 30 }
  );
  assert.equal(waited.why, noVerdictReason.inTime(30));
  assert.equal(noVerdictCause(waited.entry.why), "in-time");
});
