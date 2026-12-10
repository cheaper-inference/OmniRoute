// scripts/merge-queue/preflight.mjs — the pure core of the pre-admission ("preflight").
//
// A preflight is ONE pull request composed on the base tip (contracts.preflightIdFor), tested by
// the static jobs of config.preflight.checks before the PR may enter a batch. This module holds
// its decisions and nothing else: no GitHub client, no file system and no clock of its own (the
// caller passes `now`). The tick reads GitHub, calls these and applies what they answer.

import { FAILING_CONCLUSIONS, REQUIRED_CHECK_APP, latestByName } from "./checks.mjs";
import { deterministicFailures, extractSignatures, normalizeCheckName } from "./classify.mjs";
import { PREFLIGHT_STAT_KEYS, QUEUE_LANES, isSha, workflowRunIdOfJobUrl } from "./contracts.mjs";

/**
 * @typedef {import("./checks.mjs").CheckRun} CheckRun
 * @typedef {import("./classify.mjs").Annotation} Annotation
 */

// ───────────────────────────── the verdict ─────────────────────────────

/**
 * The check runs a verdict reads: the latest attempt (checks.latestByName) of each job GitHub
 * Actions ran. The tick already passes only the real jobs of the push runs of the preflight ref
 * (tick.pushCheckRuns); this is the same lock at the check run's own level: the app is
 * checks.REQUIRED_CHECK_APP and the URL is the URL of a job of a workflow run
 * (contracts.workflowRunIdOfJobUrl), which a check run created through the Checks API does not
 * have. Any other check run is not read at all: it gives no green and no red, holds nothing and
 * supersedes nothing.
 * @param {CheckRun[]|null|undefined} checkRuns
 * @returns {CheckRun[]}
 */
function jobRuns(checkRuns) {
  return latestByName(
    (checkRuns ?? []).filter(
      (run) => run?.appSlug === REQUIRED_CHECK_APP && workflowRunIdOfJobUrl(run.htmlUrl) !== null
    )
  );
}

const hasEnded = (run) =>
  run.status === "completed" && run.conclusion !== null && run.conclusion !== undefined;
const isSuccess = (run) => hasEnded(run) && run.conclusion === "success";
const uniqueNames = (checks) => [...new Set((checks ?? []).map(normalizeCheckName))];

/**
 * The failed runs of the listed checks (`checks`: config.preflight.checks, compared without a
 * shard suffix) among `checkRuns`: the runs whose annotations preflightVerdict needs, so the
 * tick reads the annotations of these and of no other.
 * @param {{checkRuns: CheckRun[]|null|undefined, checks: string[]}} input
 * @returns {CheckRun[]}
 */
export function preflightFailures({ checkRuns, checks }) {
  const listed = new Set(uniqueNames(checks));
  return jobRuns(checkRuns).filter(
    (run) =>
      listed.has(normalizeCheckName(run.name)) &&
      hasEnded(run) &&
      FAILING_CONCLUSIONS.includes(run.conclusion)
  );
}

/**
 * The verdict of one preflight run, from the check runs of its ref (tick.pushCheckRuns):
 *  - "red": classify.deterministicFailures over `checks` names at least one: a `failure` in a
 *    step of the job's own (`failedSteps`), not a setup step, not a step that hit its time limit,
 *    not an infrastructure signature. The last two are visible only in the annotations, so a
 *    failed run proves a red only when its annotations were READ: `annotations` holds a list
 *    under the run's own id (an empty list is "read, nothing found"). And only when every run of
 *    that check's name has ended: a newer attempt that still runs may pass. Read first, as the
 *    queue classifies a deterministic red at once: a job of another name may still run.
 *    `failedChecks` names each proven check once, as a PreflightEntry stores them;
 *  - "green": every name of `checks` has a check run and each one concluded `success`;
 *  - "pending": no verdict yet, and one may still come. A check run of the ref has not ended; or
 *    the ref has no check run yet (GitHub lists the push run of a new ref a little after the
 *    push), whatever `runsCompleted` says; or, everything listed having ended, a failure that
 *    could be a red waits for its annotations (`why`: "<check>: annotations not read"); or a
 *    listed check has no check run and `runsCompleted` is not `true` (`why`: "<check>: no check
 *    run yet", and `missing`): a job that waits for another (`needs:`) is created only when that
 *    one ends. The wait is bounded by the tick, with preflightExpiry;
 *  - "infra": everything else, all ended: a failure that cannot be a red, any other conclusion
 *    (cancelled, timed out, skipped…), and, once `runsCompleted` is `true`, a listed check with
 *    no check run (`missing`). `why` says it on one line. Never a reason to take a PR out.
 * Two rules of the design are NOT applied here, because they need the state: a red counts only
 * on a base with a green verdict, and the first infra outcome of a head is repeated once.
 * @param {{checkRuns: CheckRun[]|null|undefined, checks: string[],
 *          failedSteps?: Map<number, string[]>,
 *          annotations?: Object<number, Annotation[]>|null,
 *          runsCompleted?: boolean}} input  `annotations`: check run id → the annotations read
 *          for it, for the runs of preflightFailures; a run whose read failed has NO key (never
 *          an empty list). `runsCompleted`: `true` only when the ref has at least one push run
 *          and every push run of the ref has completed; left out = not known
 * @returns {{status: "pending"|"green"|"red"|"infra",
 *            failedChecks?: {name: string, conclusion: string, htmlUrl: string}[],
 *            why?: string, missing?: string[]}}
 */
export function preflightVerdict({ checkRuns, checks, failedSteps, annotations, runsCompleted }) {
  const names = uniqueNames(checks);
  if (!names.length) return { status: "infra", why: "no check to read", missing: [] };
  const runs = jobRuns(checkRuns);
  const runsOf = (name) => runs.filter((run) => normalizeCheckName(run.name) === name);
  // A check can be red only when every run of its name has ended: a newer attempt that still
  // runs may pass, whether or not its timestamps prove it a re-run (checks.latestByName).
  const failures = preflightFailures({ checkRuns, checks }).filter((run) =>
    runsOf(normalizeCheckName(run.name)).every(hasEnded)
  );
  const read = failures.filter((run) => wasRead(annotations, run));
  const proven = deterministicNames(read, names, failedSteps, annotations);
  if (proven.length) return { status: "red", failedChecks: failedChecksOf(read, proven) };
  if (names.every((name) => runsOf(name).length > 0 && runsOf(name).every(isSuccess))) {
    return { status: "green" };
  }
  if (!runs.length || runs.some((run) => !hasEnded(run))) return { status: "pending" };
  // A failure that only its annotations could clear, and they were not read: no verdict yet.
  const unread = failures.filter((run) => !wasRead(annotations, run));
  const unproven = deterministicNames(unread, names, failedSteps, {});
  if (unproven.length) {
    const why = unproven.map((name) => `${name}: annotations not read`);
    return { status: "pending", why: why.join("; ") };
  }
  const missing = names.filter((name) => runsOf(name).length === 0);
  // A job that waits for another (`needs:`) has no check run until that one ends.
  if (missing.length && runsCompleted !== true) {
    const why = missing.map((name) => `${name}: no check run yet`);
    return { status: "pending", why: why.join("; "), missing };
  }
  const ended = names.flatMap((name) =>
    runsOf(name)
      .filter((run) => !isSuccess(run))
      .map((run) => (run.conclusion === "failure" ? "failure, not deterministic" : run.conclusion))
      .map((outcome) => `${name}: ${outcome}`)
  );
  const why = [...new Set([...ended, ...missing.map((name) => `${name}: no check run`)])];
  return { status: "infra", why: why.join("; "), missing };
}

/**
 * True when the annotations of failed run `run` were read: `annotations` holds a list under the
 * run's own id. An empty list is "read, nothing found"; no key (the read failed, or was never
 * made) is not.
 */
function wasRead(annotations, run) {
  return (
    annotations !== null &&
    annotations !== undefined &&
    Object.hasOwn(annotations, run.id) &&
    Array.isArray(annotations[run.id])
  );
}

/** classify.deterministicFailures over `names` for failed runs `failures` and their annotations. */
function deterministicNames(failures, names, failedSteps, annotations) {
  return deterministicFailures({
    failures,
    signatures: extractSignatures(failures, annotations),
    checks: names,
    failedSteps,
    annotations,
  });
}

/** One {name, conclusion, htmlUrl} per check of `names`, from its first run that failed. */
function failedChecksOf(failures, names) {
  return names.map((name) => {
    const run = failures.find(
      (failure) => normalizeCheckName(failure.name) === name && failure.conclusion === "failure"
    );
    return { name, conclusion: run.conclusion, htmlUrl: run.htmlUrl };
  });
}

/** Most characters of PreflightEntry.error. */
const ERROR_CHARS = 300;

/**
 * PreflightEntry.error of a red verdict: what the first failed check of `failedChecks` (the
 * verdict's, preflightVerdict) said first. The message (else the title) of that run's first
 * annotation of level "failure", else of its first annotation, on one line and cut to 300
 * characters; null when its annotations hold no text. The text is printed by the PR's own code:
 * whoever shows it shows it as untrusted text.
 * @param {{checkRuns: CheckRun[]|null|undefined, checks: string[],
 *          failedChecks: {name: string, htmlUrl: string}[]|null|undefined,
 *          annotations?: Object<number, Annotation[]>|null}} input  as preflightVerdict takes them
 * @returns {string|null}
 */
export function preflightError({ checkRuns, checks, failedChecks, annotations }) {
  const first = failedChecks?.[0];
  if (!first) return null;
  const run = preflightFailures({ checkRuns, checks }).find(
    (failure) =>
      failure.conclusion === "failure" &&
      normalizeCheckName(failure.name) === first.name &&
      failure.htmlUrl === first.htmlUrl &&
      wasRead(annotations, failure)
  );
  const list = run ? annotations[run.id] : [];
  const annotation = list.find((a) => a?.level === "failure") ?? list[0];
  const text = String(annotation?.message || annotation?.title || "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.slice(0, ERROR_CHARS) : null;
}

const toMs = (iso) => {
  const ms = Date.parse(String(iso ?? ""));
  return Number.isNaN(ms) ? null : ms;
};

// ───────────────────────────── an entry and its head ─────────────────────────────

/**
 * How `entry` (state.preflight[<PR number>], or nothing) stands for PR head `head` under the
 * approval label applied at `labeledAt` (ISO, or null when it is not known):
 *  - "none": no entry, or the entry of another head: this head has no verdict and no wait yet;
 *  - "queued", "testing", "green", "infra": the entry's status;
 *  - "red": a red verdict under the label it ran under;
 *  - "relabeled": a red verdict, and the approval label is newer than the entry's `labeledAt` (or
 *    the entry does not say which label it ran under): an approver asked again, so the head needs
 *    a new run. A label whose time cannot be read is never newer;
 *  - "unknown": a status this version does not write, or a red that names no base or no commit:
 *    it holds nothing and proves nothing.
 * @param {import("./contracts.mjs").PreflightEntry|null|undefined} entry
 * @param {string} head
 * @param {string|null|undefined} labeledAt
 * @returns {"none"|"queued"|"testing"|"green"|"infra"|"red"|"relabeled"|"unknown"}
 */
export function preflightStanding(entry, head, labeledAt) {
  if (!entry || entry.head !== head) return "none";
  if (entry.status === "red") {
    const label = toMs(labeledAt);
    const ran = toMs(entry.labeledAt);
    if (label !== null && (ran === null || label > ran)) return "relabeled";
    return isSha(entry.baseSha) && isSha(entry.candidateSha) ? "red" : "unknown";
  }
  return ["queued", "testing", "green", "infra"].includes(entry.status) ? entry.status : "unknown";
}

// ───────────────────────────── the free slots ─────────────────────────────

/** Position of `lane` in the line for a slot: contracts.QUEUE_LANES in order, then no lane. */
function laneRank(lane) {
  const rank = QUEUE_LANES.indexOf(lane);
  return rank === -1 ? QUEUE_LANES.length : rank;
}

/**
 * The PRs whose `queued` entry gets a run now, in the order to start them: a lane PR first
 * (hotfix, then base-repair), then the oldest `since`, ties by the lowest PR number. Never more
 * than `concurrency` (config.preflight.concurrency) minus the entries that are `testing`.
 * @param {{preflight: Object<string, {status: string, since: string}>|null|undefined,
 *          lanes?: Object<string, string|null>|null,
 *          concurrency: number}} input  `preflight`: state.preflight; `lanes`: a plain object
 *          (NOT a Map: a Map would give every PR no lane, without an error), PR number → its
 *          lane (eligibility.laneOf), a PR without one left out or null
 * @returns {number[]} PR numbers
 */
export function nextPreflights({ preflight, lanes, concurrency }) {
  const entries = Object.entries(preflight ?? {});
  const testing = entries.filter(([, e]) => e?.status === "testing").length;
  return entries
    .filter(([, e]) => e?.status === "queued")
    .map(([n, e]) => ({
      n: Number(n),
      rank: laneRank(lanes?.[n]),
      since: toMs(e.since) ?? Number.MAX_SAFE_INTEGER,
    }))
    .sort((a, b) => a.rank - b.rank || a.since - b.since || a.n - b.n)
    .slice(0, Math.max(0, concurrency - testing))
    .map((e) => e.n);
}

// ───────────────────────────── the lean reads ─────────────────────────────

/** A 32-bit mix of integer `n` (the finalizer of MurmurHash3): near values give far results. */
function mix32(n) {
  let h = Math.trunc(n);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/**
 * PR numbers `numbers` in ascending order, turned so that the first one is chosen by the clock
 * `now` (to the second). It is the order in which a tick that reads only a few of the labeled
 * PRs without an entry takes them: a PR that can get no entry (its own PR gates still run, say)
 * is still without one at the next tick, and with a fixed order the same lowest numbers would
 * be read on every tick while a PR that could start waits. The start is a mix of the clock, not
 * a count of minutes, so ticks that come at a fixed pace do not keep landing on the same PRs.
 * No state: the same clock gives the same order, and a clock that cannot be read gives one
 * fixed order. A new list; `numbers` is not changed.
 * @param {number[]} numbers
 * @param {string|null|undefined} now  ISO: the tick's clock
 * @returns {number[]}
 */
export function rotatedByClock(numbers, now) {
  const sorted = [...(numbers ?? [])].sort((a, b) => a - b);
  if (sorted.length < 2) return sorted;
  const seconds = Math.floor((toMs(now) ?? 0) / 1000);
  const start = mix32(seconds) % sorted.length;
  return [...sorted.slice(start), ...sorted.slice(0, start)];
}

// ───────────────────────────── admitted without a verdict ─────────────────────────────

/**
 * Why a PR is admitted without a verdict: the causes, in the order a report lists them.
 *  - "could-not-start": the composition or the push of its run threw;
 *  - "not-composable": the composition left the PR out (NOT_COMPOSABLE_CAUSES): no run, no
 *    event, no counter, and the rule that owns the case decides;
 *  - "in-time": no verdict within config.preflight.maxPendingMinutes (preflightExpiry);
 *  - "base-not-green": a red on a base tip without a green verdict;
 *  - "run-outcome": anything else, which is the outcome of a run that ended without a verdict
 *    (preflightVerdict's `why`).
 */
export const NO_VERDICT_CAUSES = Object.freeze([
  "could-not-start",
  "not-composable",
  "in-time",
  "base-not-green",
  "run-outcome",
]);

/** How the reason of each cause but the last starts and ends, around what the writer adds. */
const NO_VERDICT_TEXT = Object.freeze({
  "could-not-start": ["could not start: ", ""],
  "not-composable": ["not composable on ", ""],
  "in-time": ["no verdict within ", " min"],
  "base-not-green": ["base ", " has no green verdict"],
});
const noVerdictText = (cause, middle) => {
  const [start, end] = NO_VERDICT_TEXT[cause];
  return `${start}${middle}${end}`;
};

/**
 * The one-line reason of a PR admitted without a verdict, as it is stored (PreflightEntry.why)
 * and written on a preflight-infra event. Every writer builds its reason here and every reader
 * tells the causes apart with noVerdictCause, from the same table: a reason that is reworded
 * cannot be counted under another cause.
 */
export const noVerdictReason = Object.freeze({
  /** @param {string} cause  what was thrown, on one line */
  couldNotStart: (cause) => noVerdictText("could-not-start", cause),
  /** @param {string} tip12  the base tip (12 hex) @param {string} why  one of NOT_COMPOSABLE_CAUSES */
  notComposable: (tip12, why) => noVerdictText("not-composable", `${tip12}: ${why}`),
  /** @param {number} minutes  config.preflight.maxPendingMinutes */
  inTime: (minutes) => noVerdictText("in-time", minutes),
  /** @param {string} base12  the base tip the run was composed on (12 hex) */
  baseNotGreen: (base12) => noVerdictText("base-not-green", base12),
});

/** What a composition that leaves the PR out says of it (noVerdictReason.notComposable). */
export const NOT_COMPOSABLE_CAUSES = Object.freeze({
  conflict: "it conflicts with the tip",
  inBase: "its head is already in the base",
  headMoved: "its head moved",
  nothing: "nothing was composed",
});

/**
 * The cause (one of NO_VERDICT_CAUSES) of `reason`, the reason of a PR admitted without a
 * verdict. A reason no builder of noVerdictReason gives, or none at all, is "run-outcome".
 * @param {string|null|undefined} reason
 * @returns {string}
 */
export function noVerdictCause(reason) {
  const text = String(reason ?? "");
  const found = Object.entries(NO_VERDICT_TEXT).find(
    ([, [start, end]]) => text.startsWith(start) && text.endsWith(end)
  );
  return found ? found[0] : "run-outcome";
}

// ───────────────────────────── expiry ─────────────────────────────

/**
 * True when `iso` is more than `minutes` before `now`. An instant that cannot be read counts as
 * older; one after `now` (two ticks on runners whose clocks differ) as not.
 */
function olderThan(iso, now, minutes) {
  const nowMs = toMs(now);
  if (nowMs === null) return false;
  const thenMs = toMs(iso);
  return thenMs === null || nowMs - thenMs > minutes * 60 * 1000;
}

/**
 * What the clock does to `entry` (a PreflightEntry), or null when it stays as it is. A decision
 * carries the entry to store in its place, a NEW object (`entry` is never changed):
 *  - `{to: "queued", entry}`: a `green` entry whose `baseSha` is not `tip` and whose `startedAt`
 *    (when that base was read) is more than `maxAgeMinutes` ago: the PR needs a new run on the
 *    tip. The replacement is a new wait of the same head: `since` is `now`, `attempt` 1,
 *    `labeledAt` kept, and no field of the old run. With the old `since` it would be older than
 *    `maxPendingMinutes` at once, and be admitted without the run it was re-queued for. On its
 *    own `baseSha` a green holds without a time limit;
 *  - `{to: "infra", why, entry}`: a `queued` or `testing` entry whose `since` is more than
 *    `maxPendingMinutes` ago: the PR is admitted without a verdict. The replacement is the same
 *    entry with `status: "infra"`, `decidedAt: now` and `why`; a `testing` one keeps the fields
 *    of its run, which the caller still has to abandon.
 * A `red` or `infra` entry never expires by the clock.
 * @param {import("./contracts.mjs").PreflightEntry} entry
 * @param {{tip: string, now: string, maxAgeMinutes: number, maxPendingMinutes: number}} context
 *        `tip`: the base tip; `now`: the tick's clock (ISO); the limits of config.preflight
 * @returns {null | {to: "queued", entry: import("./contracts.mjs").PreflightEntry} |
 *           {to: "infra", why: string, entry: import("./contracts.mjs").PreflightEntry}}
 */
export function preflightExpiry(entry, { tip, now, maxAgeMinutes, maxPendingMinutes }) {
  if (entry?.status === "green") {
    const expired = entry.baseSha !== tip && olderThan(entry.startedAt, now, maxAgeMinutes);
    if (!expired) return null;
    const labeledAt = entry.labeledAt === undefined ? {} : { labeledAt: entry.labeledAt };
    return {
      to: "queued",
      entry: { head: entry.head, since: now, status: "queued", attempt: 1, ...labeledAt },
    };
  }
  if (entry?.status === "queued" || entry?.status === "testing") {
    if (!olderThan(entry.since, now, maxPendingMinutes)) return null;
    const why = noVerdictReason.inTime(maxPendingMinutes);
    return { to: "infra", why, entry: { ...entry, status: "infra", decidedAt: now, why } };
  }
  return null;
}

// ───────────────────────────── the counters ─────────────────────────────

/**
 * state.preflightStats with nothing counted yet: `since` and every counter of
 * contracts.PREFLIGHT_STAT_KEYS at 0.
 * @param {string} now  ISO: the tick's clock
 * @returns {import("./contracts.mjs").PreflightStats}
 */
export function emptyPreflightStats(now) {
  return { since: now, ...Object.fromEntries(PREFLIGHT_STAT_KEYS.map((key) => [key, 0])) };
}

/**
 * `stats` (state.preflightStats, or nothing before the first count: then they start at `now`)
 * with counter `key` one higher. Returns a NEW object. What each counter counts:
 *  - `started`: a run was pushed; `green`, `red`: its verdict; `infra`: a PR was admitted without
 *    a verdict; `expired`: a green on an older tip passed maxAgeMinutes; `abandoned`: a run was
 *    dropped before a verdict, or a wait for a slot ended because its PR went into a candidate;
 *  - `falseRed`: a PR landed whose entry is `red` for the landed head, or a new run of a red
 *    head ended green;
 *  - `caught`: the queue blamed, on its own, a PR whose entry is `red` for that head;
 *  - `missed`: the queue blamed a PR on a failure of a config.preflight.checks job while its
 *    entry is `green` for that head.
 * @param {import("./contracts.mjs").PreflightStats|null|undefined} stats
 * @param {string} key  one of contracts.PREFLIGHT_STAT_KEYS; any other throws
 * @param {string} now  ISO: the tick's clock
 * @returns {import("./contracts.mjs").PreflightStats}
 */
export function countPreflight(stats, key, now) {
  if (!PREFLIGHT_STAT_KEYS.includes(key)) throw new Error(`unknown preflight counter: ${key}`);
  const current = stats ?? emptyPreflightStats(now);
  return { ...current, [key]: current[key] + 1 };
}
