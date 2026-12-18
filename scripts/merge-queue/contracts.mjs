// scripts/merge-queue/contracts.mjs — shared contracts of omni-queue, the OmniRoute merge queue.
//
// Every module under scripts/merge-queue/ agrees on the names, shapes and formats defined here.
// ZERO runtime dependencies (node built-ins only): the orchestrator runs inside
// .github/workflows/omni-queue.yml next to a GitHub App token with `contents: write`, and that
// job must never run `npm ci` (no third-party install scripts beside the token). Zod validation
// of the same shapes lives in the tests (tests/unit/merge-queue/), not at runtime.
//
// Changing anything exported here is a cross-WP contract change: only the lead edits this file.

/** Version of the persisted state document and of the config file. */
export const SCHEMA_VERSION = 1;

/**
 * Branch holding the queue state (`state/<sanitized-base>.json`, one file per base).
 * Deliberately OUTSIDE the `omni-queue/**` glob that triggers ci.yml/quality.yml: a state write
 * must never start the full CI matrix. No workflow in the repository triggers on this name.
 */
export const STATE_BRANCH = "omni-queue-state";

/** Prefix of every candidate branch; ci.yml/quality.yml run their full profile on `omni-queue/**`. */
export const CANDIDATE_PREFIX = "omni-queue/";

export const DASHBOARD_LABEL = "omni-queue-dashboard";
export const DASHBOARD_TITLE_PREFIX = "🚦 omni-queue: ";
export const BASE_RED_LABEL = "base-red";
export const BASE_RED_TITLE_PREFIX = "🔴 Release branch not green: ";
export const FREEZE_LABEL = "release-freeze";

/**
 * Temporary repository label that carries a class approval:
 * `omni-queue-class-<pull number>-<first 12 hex of the evaluated head>`.
 * The pull number keeps two pull requests that share a head from sharing a token.
 */
export const CLASS_TOKEN_LABEL = /^omni-queue-class-[1-9]\d*-[0-9a-f]{12}$/;
/** Round-2 shape `omni-queue-class-<head12>`. The CLI still reports one as stale. */
export const LEGACY_CLASS_TOKEN_LABEL = /^omni-queue-class-[0-9a-f]{12}$/;
export const classTokenLabel = (number, sha) =>
  `omni-queue-class-${number}-${String(sha).slice(0, 12)}`;

/** Number of history events kept in the state document (oldest dropped first). */
export const HISTORY_LIMIT = 200;
export const ALERTED_EPISODES_LIMIT = 50;
/** Base-check results kept in the state document (most recent first). */
export const BASE_CHECK_LIMIT = 10;
/**
 * Land-status withdrawals GitHub refused, kept for the next ticks to retry (state.landWithdrawals,
 * one per SHA), and the size of their overflow (state.landWithdrawalsOverflow, the refusals that
 * found the main list full). Nothing is dropped: a full main list pauses a base that is not paused
 * yet with reason `error`; a refusal that fits in neither list is named in the pause detail and in
 * an `error` event (tick recordFullWithdrawals).
 */
export const LAND_WITHDRAWALS_LIMIT = 20;

/**
 * Commit-status contexts that bind an approval to the EXACT head SHA. `approve.mjs` writes them
 * (App token) when an approver applies the label; a new push creates a new SHA without the
 * status, so "label applied after the last push" holds without trusting forgeable commit dates.
 * A label removal writes `failure` on the same context (approval withdrawn) in live mode only;
 * shadow mode writes nothing for a removal (the label's absence already makes the PR ineligible).
 */
export const APPROVAL_CONTEXTS = Object.freeze({
  queue: "omni-queue/approval",
  protected: "omni-queue/protected-approval",
});

/**
 * How long a queue label may wait for its approval status before the queue concludes that the
 * head changed after the label (comment + label removal). Until then the PR is simply ineligible
 * ("approval-missing", no action), so a large window costs only a later comment, while a short
 * one would strip legitimate labels whenever the Actions queue is backed up for hours.
 */
export const APPROVAL_STATUS_SKEW_SECONDS = 6 * 60 * 60;

/**
 * Start of the `error` event a tick records when it refuses a `resume` (resumeRefusal), and of
 * the CLI's message for it: the CLI's wait loop stops when it sees such an event.
 */
export const RESUME_REFUSED_PREFIX = "resume refused";

/**
 * The resume rule, shared by the tick (which enforces it after its retry pass, and on the
 * automatic lifts of a base-red pause), the CLI (which refuses early) and the dashboard (which
 * says to wait): a `resume` is refused while
 * state.landWithdrawalsOverflow holds entries; entries of state.landWithdrawals alone do not
 * block it. Returns how many overflow entries block it (0: a resume is allowed).
 * @param {QueueState|null} state
 */
export function resumeBlockers(state) {
  return Array.isArray(state?.landWithdrawalsOverflow) ? state.landWithdrawalsOverflow.length : 0;
}

/**
 * The refusal of a `resume` under the rule above, or null when a resume is allowed: the detail of
 * the tick's `error` event and the CLI's message. It names both counts and says how to get out.
 * @param {QueueState|null} state
 */
export function resumeRefusal(state) {
  const overflow = resumeBlockers(state);
  if (!overflow) return null;
  const main = Array.isArray(state?.landWithdrawals) ? state.landWithdrawals.length : 0;
  return (
    `${RESUME_REFUSED_PREFIX}: landWithdrawalsOverflow holds ${overflow} ` +
    `${overflow === 1 ? "entry" : "entries"} (landWithdrawals ${main}); the pause stays. Wait ` +
    "until the ticks of the paused base write them (both lists are retried on every tick), then " +
    "resume again; for an entry GitHub refuses for good, see docs/ops/OMNI_QUEUE.md, Incidents, " +
    '"Paused: landWithdrawals is full" (the last resort)'
  );
}

/** Kinds of work a candidate ref can carry. */
export const CANDIDATE_KINDS = Object.freeze(["batch", "base-check"]);

/** Stages of the in-flight candidate. `landing` = verdict green, landing not yet confirmed. */
export const STAGES = Object.freeze(["testing", "landing"]);

/**
 * Lanes of a batch of one, each selected by its label (config.lanes, eligibility.laneOf): a
 * `hotfix` goes ahead of the FIFO at the next batch start; a `base-repair` too, and it is the only
 * thing the queue processes while the base is paused as `base-red` (its landing lifts the pause).
 */
export const QUEUE_LANES = Object.freeze(["hotfix", "base-repair"]);

/**
 * Statuses of a pre-admission entry (PreflightEntry.status), as this version writes them
 * (validateState accepts any non-empty string): `queued` waits for a free slot, `testing` has a
 * run, `green` and `red` are its verdict on (head, baseSha), `infra` is no verdict the queue
 * trusts (the PR is admitted as without the pre-admission).
 */
export const PREFLIGHT_STATUSES = Object.freeze(["queued", "testing", "green", "red", "infra"]);

/** Bounds on the attribution evidence a red batch can carry through a base check. */
export const ROOT_HINT_ANNOTATION_LIMIT = 50;
export const ROOT_HINT_PATH_LIMIT = 1024;

/** The counters of state.rootHintStats. */
export const ROOT_HINT_STAT_KEYS = Object.freeze([
  "reds",
  "hinted",
  "culpritNamed",
  "culpritUnnamed",
  "namedLanded",
]);

/** The counters of state.preflightStats, next to its `since` (preflight.countPreflight). */
export const PREFLIGHT_STAT_KEYS = Object.freeze([
  "started", // runs pushed
  "green",
  "red",
  "infra", // PRs admitted without a verdict
  "expired", // green verdicts on an older tip that passed config.preflight.maxAgeMinutes
  "abandoned", // runs dropped before a verdict (label removed, new head, PR closed or composed)
  "falseRed", // a red head that landed, or that a new run of the same head found green
  "caught", // a red head the queue then blamed as a culprit on its own
  "missed", // a green head the queue blamed on a failure of a config.preflight.checks job
]);

/** Most entries state.preflight holds (one per labeled PR that needs a verdict). */
export const PREFLIGHT_LIMIT = 200;

/** Why the queue of a base is paused. */
export const PAUSE_REASONS = Object.freeze([
  "manual",
  "base-red",
  "infra",
  "tree-divergence",
  "error",
]);

/** Read-only checks that can lift an automatic pause. */
export const AUTO_PROBES = Object.freeze([
  "retry",
  "land-credential",
  "land-token-present",
  "queue-refs-protected",
  "withdrawals-empty",
]);

/** History event types (`state.history[].type`). */
export const EVENT_TYPES = Object.freeze([
  "batch-started", // candidate composed and pushed (detail: included/excluded PRs)
  "pr-skipped-conflict", // conflicts inside the batch only; stays queued
  "pr-parked", // batch could not land; PRs stay queued
  "pr-dequeued", // removed from the queue (label removed + comment); detail = reason code
  "checks-green",
  "checks-red",
  "flaky-rerun", // a red batch or bisection segment: its failed jobs are re-run once (same run)
  // before it is classified; detail = the jobs and what follows if the re-run fails too
  "checks-timeout",
  "land-blessed", // the App wrote the land status (landing.statusContext) on the commits about to
  // land: the candidate (merge-ff) or each PR head (squash-api); detail = how many, the context
  "manual-bless", // a maintainer's `bless` dispatch: the App wrote the land status on `sha` for a
  // hotfix / sync-back / base repair the maintainer lands himself; detail = "by @<login>: <why>"
  "landed", // merge-ff push or squash-api sequence succeeded
  "would-land", // shadow mode: green candidate that was NOT landed
  "would-dequeue", // shadow mode: live mode would have removed this PR from the queue (label
  // kept, no comment); detail = reason code(s), sha = the PR head it was decided for
  "composition-mismatch", // candidate discarded before blessing; a repeat pauses the queue
  "land-rejected", // base moved (fast-forward push refused) → recompose
  "bisect-split",
  "root-hint", // deterministic annotations name one to three PRs of a red root batch
  "culprit-found",
  "base-check-started",
  "base-red-paused",
  "hang-suspected", // a job timed out on every attempt (or inside a hang bisection): treated as
  // a hanging test (base check, then bisection) instead of an infra pause; detail = the job(s)
  "infra-retry",
  "infra-paused",
  "paused",
  "resumed",
  "tree-divergence",
  "error",
  "queue-stalled", // the queue stopped making progress (dashboard.assessHealth): one per episode,
  // with one comment on the dashboard issue mentioning the approvers; detail = the reasons
  "preflight-red", // pre-admission (config.preflight): one PR composed on the base tip failed a
  // check of config.preflight.checks deterministically, on a base with a green verdict; batchId =
  // "pf<N>", sha = the preflight commit, failedChecks, detail = the checks and the base
  "preflight-infra", // pre-admission: a PR is admitted without a verdict (a second infrastructure
  // outcome, a base without a green verdict, or no verdict in time); detail = the reason
]);

/**
 * `rerun` of a "checks-red" event, as this version writes it (validateState accepts any non-empty
 * string): what the queue did about re-running the failed jobs when it classified that red.
 *  - "requested": every failed run was asked to re-run (a "flaky-rerun" event follows);
 *  - "partly-refused": some were asked, GitHub refused others (a "flaky-rerun" follows too);
 *  - "refused": none was re-run: GitHub refused every call, or the candidate's workflow runs
 *    could not be listed;
 *  - "skipped-deterministic": a failure of config.deterministicChecks made it pointless;
 *  - "gave-up": a re-run was asked for (or found in flight) and the queue stopped waiting: it
 *    never started, or had not concluded by config.checksTimeoutMinutes. The failure classified
 *    is the one from before the re-run;
 *  - "none": nothing was asked now: no re-run was due (a base check, flakyReruns 0, an infra
 *    retry, a hang bisection, an infra or base-red verdict, a candidate whose runs were re-run
 *    already), or it was due and the candidate's other runs had not concluded by
 *    config.checksTimeoutMinutes.
 */
export const EVENT_RERUN_STATES = Object.freeze([
  "skipped-deterministic",
  "requested",
  "partly-refused",
  "refused",
  "gave-up",
  "none",
]);

/**
 * `kind` of a "batch-started" event: a root batch (cut from the queue, a lane batch included) or
 * a bisection segment (which names its root batch in `root`). An infra retry and a base check
 * have events of their own ("infra-retry", "base-check-started"), never a "batch-started".
 */
export const BATCH_EVENT_KINDS = Object.freeze(["root", "segment"]);

/** Reason codes returned by eligibility (`eligibility.mjs`). */
export const INELIGIBLE_REASONS = Object.freeze([
  "not-open",
  "draft",
  "base-mismatch", // base does not match config.bases
  "no-label",
  "blocked-label",
  "base-frozen", // open release-freeze issue citing the base (Hard Rule #21)
  "label-not-by-approver",
  "approval-missing", // label by an approver but no valid approval status on the current head
  "head-changed-after-label", // approval status exists for an older head only
  "protected-approval-missing",
  "conflicting",
  // GitHub reports a conflict and the local check of it (config.localConflictCheck) could not
  // run: no action, the PR waits for the next tick's check
  "conflict-unconfirmed",
  // a gate of config.prChecksRequired is not green on the head: no action, the PR waits; never
  // stored in the state (only on the dashboard), so an older version has nothing to clean
  "pr-checks-not-green",
  // pre-admission (config.preflight with enabled: true): the PR waits for the verdict of its
  // preflight run on the base tip: no action; never stored in the state
  "preflight-pending",
  // its preflight run failed a check of config.preflight.checks deterministically on a base with
  // a green verdict: label removed and one comment; never stored in the state
  "preflight-red",
  "shadow-processed", // shadow mode already settled this exact head (would-land / would-dequeue)
  "in-flight",
  "parked",
]);

/** Action types that pure modules ask the tick to execute. */
export const ACTION_TYPES = Object.freeze(["comment", "removeLabel"]);

/** Classifications of a red candidate (`classify.mjs`). */
export const RED_KINDS = Object.freeze(["infra", "base-red", "pr-red", "needs-base-check"]);

/** Trailer keys written into every queue merge commit (see buildMergeMessage). */
export const TRAILERS = Object.freeze({
  pr: "Omni-Queue-PR",
  head: "Omni-Queue-Head",
  author: "Omni-Queue-Author",
  base: "Omni-Queue-Base",
  target: "Omni-Queue-Target",
  batch: "Omni-Queue-Batch",
});

const SHA_RE = /^[0-9a-f]{40}$/;
const SAFE_SEGMENT_RE = /^[A-Za-z0-9._-]+$/;

/**
 * @typedef {object} PrRef  A PR as recorded in the state (the exact head that was approved).
 * @property {number} n           PR number
 * @property {string} head        40-hex head SHA that was approved and composed
 * @property {string} title       PR title (sanitized with sanitizeTitle before any git use)
 * @property {string} author      PR author login
 * @property {string} labeledAt   ISO time of the approving label event (FIFO key)
 */

/**
 * @typedef {object} Probe  One prefix of a parallel round (QueueState.round.probes).
 * @property {string} batchId
 * @property {string} candidateRef
 * @property {string} candidateSha
 * @property {string} baseSha        the tip every probe of the round was composed on
 * @property {string|null} treeSha
 * @property {PrRef[]} prs           round.segment.slice(0, size)
 * @property {number} size
 * @property {string} startedAt
 * @property {"testing"|"green"|"red"} status
 * @property {RerunRecord} [rerun]   config.flakyReruns: a red prefix whose failures were all
 *                                   config.confirmedRetryChecks without a `confirmed` retry
 *                                   verdict had its failed jobs re-run once (tick probeRerun); it
 *                                   stays `testing` until that re-run concludes. Absent otherwise
 *                                   and in documents written before it existed; an older engine
 *                                   ignores it (it reads the prefix's verdict as it is)
 */

/**
 * @typedef {object} Round  A parallel bisection round (tick startRound / processRound).
 * @property {string} rootBatchId
 * @property {PrRef[]} segment       the known-red set the round narrows (bisect.segments[0])
 * @property {BisectState} bisect
 * @property {{sha: string, refs: string[]}|null} onto  shadow stack the probes were composed on
 * @property {string} startedAt
 * @property {Probe[]} probes        ascending sizes, all below segment.length
 */

/**
 * @typedef {object} StackLink  One stacked candidate (QueueState.stack).
 * @property {string} batchId
 * @property {string} candidateRef
 * @property {string} candidateSha
 * @property {string} baseSha        the commit it was composed on: the candidate of the link below
 * @property {string} compareSha     the landed tip its merge commits name in Omni-Queue-Base
 * @property {string|null} treeSha
 * @property {PrRef[]} prs           its own PRs
 * @property {PrRef[]} chainPrs      the PRs of the links between compareSha and baseSha
 * @property {string} startedAt
 * @property {"testing"|"green"|"red"} status
 * @property {"hotfix"} [lane]       a hotfix composed as the next link
 */

/**
 * @typedef {object} Abandoned  A candidate taken out of the state; its runs are cancelled later.
 * @property {string} batchId
 * @property {string} candidateRef
 * @property {string} candidateSha
 * @property {string} at
 * @property {string} why
 */

/**
 * @typedef {object} BisectState
 * @property {string} rootBatchId   batch that first went red
 * @property {PrRef[][]} segments   pending segments in order; segments[0] is the one under test
 * @property {PrRef[]} culprits     PRs isolated as culprits (already dequeued)
 * @property {number[]} landed      PR numbers landed (or would-land in shadow) during this bisection
 * @property {number} steps         candidate runs spent on this bisection
 * @property {boolean} [hang]       started for a job timeout repeated on every attempt (suspected
 *                                  hanging test): a segment whose job times out is not retried
 * @property {number[]} [knownRed]  config.parallel only: the PR numbers of a set known red when
 *                                  composed on the current tip (a red segment, or the range a
 *                                  parallel round left between its green and its red prefix);
 *                                  absent otherwise and in documents written before it existed
 * @property {number[]} [secondRed] config.parallel.secondSignal only: the PR numbers of the range
 *                                  a round's second signal marked (a larger red prefix failed a
 *                                  check its first red prefix passed); known red once it comes up
 *                                  whole, spent by a culprit, a merge or a segment holding part of
 *                                  it (bisect.secondSignal); absent otherwise
 * @property {{prs: number[], batchId: string, sha: string, baseSha: string, checks: string[],
 *             tip: string, greens: {batchId: string, prs: number[]}[]}} [redProof]
 *                                  config.parallel.elimination only: the last red of this
 *                                  bisection when it was deterministic (`checks`): its PRs were red
 *                                  composed on `baseSha`; `greens` = the landings of PRs of that
 *                                  set since, each on the tip the one before left, `tip` = the tip
 *                                  the last one left. A PR of the set left alone on `tip` is a
 *                                  culprit without a run (bisect.eliminates); absent otherwise
 * @property {{named: number[], checks: string[], applied: boolean}} [rootHint] root attribution
 * @property {string[]} [rootRedChecks] config.parallel and config.flakyReruns only: the jobs (full
 *                                  names, shard suffix kept) of config.confirmedRetryChecks the root
 *                                  batch failed after the re-run of its failed jobs, or with an M11
 *                                  confirmed retry (which skipped that re-run); a round prefix
 *                                  red on one of them is not re-run (tick probeRerunRefused).
 *                                  Absent otherwise and in documents written before it existed; an
 *                                  older engine carries it along unread
 */

/**
 * @typedef {object} InFlight
 * @property {string} batchId        e.g. "b42" (state.counters.batchSeq) or "basecheck-<sha12>"
 * @property {"batch"|"base-check"} kind
 * @property {string} candidateRef   full branch name (candidateRef()/baseCheckRef()), e.g.
 *                                   omni-queue/release-v3.8.54/b42-0123456789ab
 * @property {string} candidateSha
 * @property {string} baseSha        base tip the candidate was composed on
 * @property {string|null} treeSha   tree of the candidate commit (squash-api divergence guard)
 * @property {PrRef[]} prs           PRs composed into this candidate, in merge order ([] for base-check)
 * @property {"testing"|"landing"} stage
 * @property {string} startedAt      ISO
 * @property {number} attempts       infra retries already spent on this candidate
 * @property {number} [timedOutRuns] runs of this candidate so far whose failures were all job
 *                                   timeouts, set only while that holds for EVERY run (=
 *                                   attempts); absent otherwise, and in documents written before
 *                                   it existed (= first run not known to be a timeout)
 * @property {number} [landingRetryTicks] attempts made in the batch's landing retry window
 * @property {number} [landAttempts] ticks that blessed this candidate for landing and reached
 *                                   no verdict, counted (and saved) before each blessing. It
 *                                   belongs to the candidate, at either stage: kept through a
 *                                   hold, pending checks, a re-run, an infra retry and main()'s
 *                                   failure path; a new candidate (recomposition, new batch) has
 *                                   none, and an operator's pause or resume deletes it. Absent in
 *                                   documents written before it existed (= 1 at the landing
 *                                   stage). See tick LANDING_ATTEMPTS_LIMIT (live mode only)
 * @property {RerunRecord} [rerun]  the failed jobs of this candidate were re-run once (tick
 *                                   onRed); absent before that, in documents written before it
 *                                   existed, and on an infra retry (a new ref)
 * @property {"hotfix"|"base-repair"} [lane]  a lane batch of one (QUEUE_LANES), kept through
 *                                   every copy of the record (infra retry, landing stage, re-run,
 *                                   back to testing, recomposition) and on the base check of a red
 *                                   lane batch (and its pendingRed); absent for an ordinary batch
 *                                   and in documents written before it existed
 * @property {FreezeHold} [freezeHold]  a green batch the tick holds because the base is under a
 *                                   release freeze (tick holdFrozen): set by the first held tick,
 *                                   closed (endedAt) by the first tick that processes the batch
 *                                   without holding it, and by the landing stage; kept by the
 *                                   other copies of the record (back to testing, re-run, manual
 *                                   pause), dropped by an infra retry (a new run, a new start);
 *                                   absent for a batch never held and in documents written before
 *                                   it existed
 * @property {BisectState|null} bisect
 * @property {PendingRed|null} [pendingRed]  kind "base-check" only: the red batch waiting for the
 *                                   verdict of the bare-base run (absent/null otherwise)
 */

/**
 * @typedef {object} FreezeHold  A release-freeze hold of the in-flight batch (InFlight.freezeHold).
 *   While it is open (no endedAt) the batch is waiting, not stalled (dashboard.assessHealth);
 *   once it ended, the in-flight rule counts from endedAt instead of the batch's startedAt.
 * @property {string} since       ISO time of the first tick that held the batch
 * @property {string} [endedAt]   ISO time of the first tick that no longer held it
 */

/**
 * @typedef {object} RerunRecord  A re-run of the failed jobs of the in-flight candidate.
 * @property {string} ref           the candidate ref whose push run(s) were re-run
 * @property {string} requestedAt   ISO time of the request (tick clock); the wait for the re-run
 *                                  to start is counted from it (tick RERUN_START_MINUTES)
 * @property {number} afterMs       newest GitHub timestamp (ms) of the red attempt: a failure that
 *                                  started at or before it is the old one, not the re-run's
 * @property {number[]} runIds      the workflow runs GitHub accepted to re-run
 * @property {string[]} jobs        names of the failed jobs of those runs
 */

/**
 * @typedef {object} RootHintEvidence
 * @property {string[]} checks   deterministic check names from the red candidate
 * @property {{check: string, path: string}[]} annotations   full paths by check name
 */

/**
 * @typedef {object} PendingRed  A red batch parked while its base is checked (classify →
 *   "needs-base-check"). After the base-check: green → the batch is PR-red (bisect / culprit);
 *   red with matching signatures → base-red pause; red otherwise → PR-red.
 * @property {string} batchId
 * @property {string} candidateSha
 * @property {PrRef[]} prs
 * @property {FailureSignature[]} signatures
 * @property {BisectState|null} bisect   bisection the red candidate belonged to, if any
 * @property {RootHintEvidence|{overflow: true}} [rootHintEvidence]  attribution saved while the
 *   base is tested, or only an overflow marker when that evidence would exceed the limit
 * @property {number} [timedOutRuns]     a parked hang only: how many runs of it timed out (the
 *                                       culprit comment states that number)
 * @property {"hotfix"|"base-repair"} [lane]  the lane of the parked batch, if it is a lane batch
 */

/**
 * @typedef {object} PauseInfo
 * @property {"manual"|"base-red"|"infra"|"tree-divergence"|"error"} reason
 * @property {string} since     ISO
 * @property {string|null} baseSha  base tip when paused (base-red auto-resumes when it moves)
 * @property {string} detail
 * @property {number|null} issue    related issue number (base-red / divergence), if any
 * @property {{probe: string, attempts: number, nextProbeAt: string}} [auto]
 * @property {string} [retryCause]  stable identity of a failure that requires a new batch
 * @property {string} [candidateRef]  branch name to recheck for queue-refs-protected
 */

/**
 * @typedef {object} FailureSignature  One failing check, normalized for base-red comparison.
 * @property {string} check   check-run name (e.g. "Unit Tests (3/8)")
 * @property {string} key     normalized failing test/gate identifier, "" when unknown
 * @property {boolean} infra  positive evidence of an infrastructure failure
 * @property {boolean} [hang] the job hit its time limit on every attempt (classify.hangSignatures):
 *                            key "", infra false, so it matches the base by check name only
 */

/**
 * @typedef {object} BaseCheck  Result of a CI run on the bare base SHA (same profile).
 * @property {string} baseSha
 * @property {string} ref
 * @property {"pending"|"green"|"red"|"timeout"} status
 * @property {string} startedAt
 * @property {FailureSignature[]} signatures
 */

/**
 * @typedef {object} HistoryEvent
 * @property {string} at        ISO
 * @property {string} type      one of EVENT_TYPES
 * @property {string} [batchId]
 * @property {number[]} [prs]
 * @property {string} [sha]
 * @property {string} [detail]
 * @property {string} [url]     run / issue / PR link
 * @property {number[]} [named]  "root-hint": the PR numbers named by the annotations
 * @property {string[]} [checks]  "root-hint": the deterministic checks that named them
 * @property {string[]} [paths]  "root-hint": the annotated files that named them
 * @property {Object<string, string>} [labeledAt]  "batch-started" only: PR number → ISO time of
 *                              its approving label (label→merge metrics on the dashboard)
 *
 * Structured fields, all optional (an event written before they existed has none, and a reader
 * must not require them); validateState refuses one of the wrong shape, never an unknown value:
 * @property {{name: string, conclusion: string}[]} [failedChecks]  "checks-red": the failed
 *                              checks, named without shard suffix (as a failure signature), each
 *                              name and conclusion once
 * @property {{name: string, conclusion: string}[]} [advisoryFailures]  "checks-green" /
 *                              "checks-red": the failed checks of config.advisoryChecks, which
 *                              the verdict ignored (named and listed as failedChecks); absent
 *                              when none failed
 * @property {string} [rerun]   "checks-red": one of EVENT_RERUN_STATES
 * @property {boolean} [afterRerun]  "checks-green" / "checks-red": the verdict read the result of
 *                              a re-run of the candidate's jobs (a concluded later attempt of one
 *                              of its push runs, whoever asked for it); green = they were flaky.
 *                              Never on a red classified after the queue gave up on the re-run
 * @property {string[]} [rerunChecks]  with afterRerun, when the queue knows which: the checks
 *                              that were re-run (no shard suffix, each once)
 * @property {string} [kind]    "batch-started": one of BATCH_EVENT_KINDS
 * @property {string} [root]    "batch-started" of a segment: the batch id of its root batch
 * @property {number} [window]  "batch-started" of a root batch of an adaptive queue: the batch
 *                              window in force when it was composed
 * @property {string} [lane]    "batch-started" of a lane batch: one of QUEUE_LANES
 * @property {boolean} [recomposed]  "batch-started": the same PRs composed again (the base moved,
 *                              the batch changed before landing, the candidate was lost); with
 *                              mergedAfter too (a lost segment composed again after a withdrawal)
 *                              the PRs differ: it holds the merged leftover
 * @property {number[]} [mergedAfter]  "batch-started" of a segment that holds everything a
 *                              bisection had left without a verdict, as ONE candidate: the PRs
 *                              whose withdrawal (label removed, closed, head moved: tick
 *                              withdrawalMergesLeftover) caused it (tick mergeLeftover, or the
 *                              re-read of the root batch when its bisection starts)
 * @property {boolean} [held]   "land-rejected": true when the candidate stays in flight (a green
 *                              batch held by a release freeze), false when it was dropped to be
 *                              composed again; absent in an event written before the field
 * @property {{job: string, rule: string, prs: number[], evidence?: string}[]} [suspects]
 *                              "checks-red" of a candidate classified red because of its PRs: per
 *                              failed job that points at someone, the rule of suspects.mjs that
 *                              answered, the PR(s) it names and a short evidence; [] = computed,
 *                              nobody named; absent = not computed (another verdict, an error, the
 *                              budget). A hint: nothing in the queue acts on it
 * @property {string} [head]    "preflight-red": the PR head the run tested (40 hex), so the event
 *                              names it after the entry is gone
 * @property {string} [outcome] "preflight-red": what the queue itself had decided about that head
 *                              earlier in the SAME tick, while the run was still testing: "landed"
 *                              or "culprit-found", the type of the event before this one that
 *                              names the PR (counted then as a false red, or as caught). Absent
 *                              when nothing was decided in that tick: a later landing or blame is
 *                              a later event
 */

/**
 * @typedef {object} PreflightEntry  The pre-admission of one PR head (QueueState.preflight): the
 *   PR composed alone on the base tip and tested by the jobs of config.preflight.checks.
 *   `batchId`, `candidateRef` and `candidateSha` are the fields of every candidate record, so an
 *   entry is handed as it is to the code that reads or cancels a candidate's runs.
 * @property {string} head             the PR head this entry is about (40 hex)
 * @property {string} since            ISO: when this head started to need a verdict (hold bound)
 * @property {"queued"|"testing"|"green"|"red"|"infra"} status  one of PREFLIGHT_STATUSES
 * @property {1|2} attempt             2 = the repeat after an infrastructure outcome
 * @property {string} [labeledAt]      ISO: the approval label the run belongs to
 * @property {string} [batchId]        "pf<N>" or "pf<N>-r1" (preflightIdFor)    (testing and later)
 * @property {string} [candidateRef]   "omni-queue/<base>/pf<N>-<sha12>"         (testing and later)
 * @property {string} [candidateSha]   the preflight commit                      (testing and later)
 * @property {string} [baseSha]        the base tip it was composed on           (testing and later)
 * @property {string} [startedAt]      ISO: when that tip was read               (testing and later)
 * @property {string} [decidedAt]      ISO
 * @property {{name: string, conclusion: string, htmlUrl?: string}[]} [failedChecks]  red only
 * @property {string} [error]          red only: first annotation of the first failed check
 * @property {string} [why]            infra only: one line
 * @property {boolean} [afterRed]      queued and testing only: the head's last verdict was red and
 *                                     an approver labeled it again; a green of this run counts
 *                                     as a false red
 */

/**
 * @typedef {object} RootHintStats
 * @property {string} since
 * @property {true|"shadow"} [mode] identifies the configuration value that opened this period
 * @property {number} reds
 * @property {number} hinted
 * @property {number} culpritNamed
 * @property {number} culpritUnnamed
 * @property {number} namedLanded
 */

/**
 * @typedef {object} PreflightStats  Counters of the pre-admission since `since`
 *   (QueueState.preflightStats, PREFLIGHT_STAT_KEYS): how its verdicts compare with what the queue
 *   found on its own, without filling the history.
 * @property {string} since     ISO
 * @property {number} started
 * @property {number} green
 * @property {number} red
 * @property {number} infra
 * @property {number} expired
 * @property {number} abandoned
 * @property {number} falseRed
 * @property {number} caught
 * @property {number} missed
 */

/**
 * @typedef {object} QueueState  Persisted as state/<sanitized-base>.json on STATE_BRANCH.
 * @property {number} version            SCHEMA_VERSION
 * @property {string} base               e.g. "release/v3.8.54"
 * @property {PauseInfo|null} paused
 * @property {Record<string, {since: string, attempts: number}>} [autoPauseEpisodes]
 *   automatically lifted pauses that can recur before a successful landing or manual resume
 * @property {string[]} [alertedEpisodes]  e-mail alert keys, oldest first, at most 50
 * @property {InFlight|null} inFlight
 * @property {Round|null} [round]        config.parallel only: a parallel bisection round, its
 *                                       prefixes in flight at once; never together with inFlight.
 *                                       Absent otherwise (older code ignores it: it starts a new
 *                                       root batch and its cleanup deletes the probe refs)
 * @property {StackLink[]} [stack]       config.parallel.stacked only: the links of the chain above
 *                                       inFlight, in order, each composed on the one below; absent
 *                                       otherwise (older code ignores it and its cleanup deletes
 *                                       their refs)
 * @property {Abandoned[]} [abandoned]   candidates that left the state without a verdict the queue
 *                                       uses (decision 14): a later tick cancels their runs, then
 *                                       drops the entry; absent when there is none
 * @property {BaseCheck[]} baseChecks    most recent first, at most BASE_CHECK_LIMIT
 * @property {{processed: Object<string, string>}} shadow  PR number (string) → head SHA already
 *                                       settled in shadow mode: it would have landed, or live
 *                                       mode would have dequeued it (skip until the head changes)
 * @property {{batchSeq: number, ciRuns: number, landedPrs: number, landedBatches: number,
 *             redBatches: number, bisections: number, culprits: number}} counters
 * @property {HistoryEvent[]} history    oldest first, at most HISTORY_LIMIT
 * @property {LandWithdrawal[]} [landWithdrawals]  oldest first, at most LAND_WITHDRAWALS_LIMIT,
 *                                       one per SHA; absent when there is none (and in documents
 *                                       written before it existed)
 * @property {LandWithdrawal[]} [landWithdrawalsOverflow]  the refusals that found landWithdrawals
 *                                       full, retried alike; oldest first, at most
 *                                       LAND_WITHDRAWALS_LIMIT, no SHA of landWithdrawals; absent
 *                                       when there is none (and in documents written before it
 *                                       existed; code before it carries it along and ignores it)
 * @property {number} [batchWindow]      config.batch.adaptive only: the size of the next root
 *                                       batch (eligibility.currentBatchWindow reads it, clamped to
 *                                       [windowFloor, maxSize]); absent until the window first moves
 *                                       (and in documents written before it existed): startSize.
 *                                       When present, validateState requires a positive integer
 *                                       (the clamp to the configured sizes happens on read)
 * @property {number} [laneStreak]       config.lanes.maxConsecutive only: the hotfix lane batches
 *                                       the tick started in a row since the last FIFO root batch
 *                                       started or the queue was last idle (tick startBatch; a
 *                                       retry, a recomposition and a bisection segment are not
 *                                       counted). Absent = 0 (and in documents
 *                                       written before it existed; older code carries it along
 *                                       and ignores it). When present, a non-negative integer
 * @property {{kind: "parked"|"composition-mismatch", reason: string, count: number}} [batchDiscard]
 *                                     run of consecutive batch discards with the same result
 * @property {Record<string, {head: string, baseSha: string, reason: string, at: string, retried: boolean}>} [parked]
 * @property {Object<string, string>} [repairTried]  PR number (string) → head SHA of a base-repair
 *                                       PR whose candidate failed like the base: that head is
 *                                       never composed again. An entry goes when the PR is no
 *                                       longer queued for base repair (closed, merged, a label
 *                                       removed) or its head changed; absent when empty (and in
 *                                       documents written before it existed)
 * @property {Object<string, {head: string, tip: string, result: "clean"|"conflict"|"error", waited?: boolean}>} [conflictChecked]
 *                                       PR number (string) → the local check of a conflict GitHub
 *                                       reports (config.localConflictCheck, tick
 *                                       confirmConflict) on that head and base tip; an entry goes
 *                                       when the PR leaves the queue or its head changes; absent
 *                                       when empty (and without the option)
 * @property {Object<string, {head: string, baseSha: string, drops: number}>} [repairInfraDrops]
 *                                       PR number (string) → infrastructure drops of that base
 *                                       repair head under a base-red pause, on base tip `baseSha`;
 *                                       at config.infraRetries + 1 the lane stops composing it until
 *                                       the head or the base moves. An entry goes when the PR is
 *                                       closed, retargeted or its head changes; absent when empty
 *                                       (and in documents written before it existed; older code
 *                                       ignores it)
 * @property {number} [failedTicks]     ticks in a row that threw (main()'s failure path counts
 *                                       them in the save of their `error` event; a tick that
 *                                       completes deletes it): the error-streak rule of
 *                                       dashboard.assessHealth. A positive integer when present;
 *                                       absent while ticks complete (and in documents written
 *                                       before it existed; older code ignores it)
 * @property {string} [failedSince]      ISO time of the first of those failed ticks: written and
 *                                       deleted together with failedTicks by the tick, but
 *                                       validateState checks each field on its own (it does not
 *                                       require the pair; a lone failedTicks counts from now)
 * @property {{count: number, since: string}} [landingsWithoutVerdict]  landings in a row of this
 *                                       base (any batch) that ended without a verdict: counted in
 *                                       the save before each blessing (tick markLanding), deleted
 *                                       by a landing that answers, by a `landed` batch and by an
 *                                       operator's pause or resume; `since` = the first of them.
 *                                       dashboard.assessHealth rule 6. Absent otherwise (and in
 *                                       documents written before it existed; older code ignores
 *                                       it and carries it along)
 * @property {string} [lastFullReadAt]  config.parallel.stackReadMinutes only (with
 *                                       config.inFlightSnapshot "batch"): ISO time of the last
 *                                       tick that read every labeled PR with a candidate in
 *                                       flight (tick trackFullRead); the next periodic full read
 *                                       counts from it (tick stackReadDue). Absent until such a
 *                                       tick, when nothing is in flight, and in documents written
 *                                       before it existed (older code ignores it and carries it
 *                                       along)
 * @property {StalledEpisode} [stalled]  the queue has stalled (dashboard.assessHealth): the
 *                                       episode the queue-stalled event and the dashboard comment
 *                                       were raised for. Present while it lasts, removed when the
 *                                       queue is no longer stalled; absent in documents written
 *                                       before it existed (older code ignores it)
 * @property {Object<string, PreflightEntry>} [preflight]  config.preflight only: PR number (string)
 *                                       → the pre-admission of its current head, at most
 *                                       PREFLIGHT_LIMIT entries. Absent without the option and in
 *                                       documents written before it existed (older code ignores it
 *                                       and carries it along, and its cleanup deletes the refs)
 * @property {RootHintStats} [rootHintStats]  counters from the first root red in this mode
 * @property {PreflightStats} [preflightStats]  config.preflight only: the counters of the
 *                                       pre-admission; absent until the first one (older code
 *                                       ignores it and carries it along)
 * @property {string} updatedAt          ISO
 */

/**
 * @typedef {object} StalledEpisode  One stalled-queue episode (QueueState.stalled).
 * @property {string} since       ISO instant the oldest stall condition began (the alert key)
 * @property {string[]} reasons   why the queue was stalled when the episode was raised
 * @property {string} [openedAt]  ISO time the tick recorded the episode (the watchdog's grace
 *                                counts from it); absent in an episode written before it existed
 *                                (the watchdog then counts from `since`)
 * @property {true} [notified]    the episode's comment is on the dashboard issue; absent until
 *                                then, and every tick (completed or failed) tries to post it
 *                                again meanwhile (the comment key makes the retry idempotent)
 * @property {string[]} [kinds]   the rules that held when the episode opened
 *                                (dashboard.assessHealthDetail `causes`): a cause of another kind
 *                                that begins later opens a new episode (tick.trackStall). Absent in
 *                                an episode written before it existed (older code ignores it)
 * @property {number} [quietTicks] an episode opened by failed ticks: the completed ticks in a row
 *                                that found no stall since (tick trackStall); it closes at
 *                                STALL_CLEAR_COMPLETED_TICKS, a failed tick deletes the count.
 *                                Absent otherwise (older code ignores it)
 */

/**
 * @typedef {object} LandWithdrawal  A `failure` land status GitHub refused to write: the commit
 *   may still carry the queue's `success`, so later ticks retry (tick retryWithdrawals).
 * @property {string} sha           the commit whose land status could not be withdrawn
 * @property {string} batchId       the batch that blessed it
 * @property {string} candidateSha  that batch's candidate (the status links to its checks)
 * @property {string} why           why the landing was withdrawn (the status description says it)
 * @property {string} since         ISO time of the first refusal
 * @property {number} attempts      failed attempts so far (a read that failed or a write that was
 *                                  refused; >= 1)
 */

/**
 * @typedef {object} Action  Side effect requested by a pure module, executed by the tick.
 * @property {"comment"|"removeLabel"} type
 * @property {number} pr
 * @property {string} [key]    comment dedupe key (see commentMarker); comment once per key
 * @property {string} [body]   comment markdown (the marker is appended by the executor)
 * @property {string} [label]  label to remove
 */

/**
 * How many land-status withdrawals the state stores for retry, both lists together
 * (state.landWithdrawals and state.landWithdrawalsOverflow); 0 when there is none.
 * @param {QueueState|null} state
 */
export function storedWithdrawalCount(state) {
  const count = (list) => (Array.isArray(list) ? list.length : 0);
  return count(state?.landWithdrawals) + count(state?.landWithdrawalsOverflow);
}

/**
 * Does a base have queue work? A candidate in flight, a pause, a stored land-status withdrawal
 * (either list: a commit that may still carry the App's `success` until a tick writes `failure`
 * on it), or (`labeled`) an open pull request carrying the queue label whose base is this base,
 * drafts included: ticks visit such a base (tick.discoverBases) and save its state at least
 * hourly. Shared by the CLI's STALE line and the watchdog's staleness signal.
 * @param {QueueState|null} state
 * @param {boolean} labeled
 */
export function hasQueueWork(state, labeled) {
  return Boolean(
    state?.inFlight || state?.round || state?.paused || storedWithdrawalCount(state) > 0 || labeled
  );
}

/** @returns {QueueState} */
export function initialState(base, now = new Date().toISOString()) {
  return {
    version: SCHEMA_VERSION,
    base,
    paused: null,
    inFlight: null,
    baseChecks: [],
    shadow: { processed: {} },
    counters: {
      batchSeq: 0,
      ciRuns: 0,
      landedPrs: 0,
      landedBatches: 0,
      redBatches: 0,
      bisections: 0,
      culprits: 0,
    },
    history: [],
    updatedAt: now,
  };
}

/**
 * Append one event, keeping the newest `limit`. Returns a NEW state object (input untouched).
 * @param {QueueState} state
 * @param {HistoryEvent} event
 */
export function appendEvent(state, event, limit = HISTORY_LIMIT) {
  if (!EVENT_TYPES.includes(event?.type)) throw new Error(`unknown event type: ${event?.type}`);
  const history = [...state.history, event];
  return { ...state, history: history.slice(Math.max(0, history.length - limit)) };
}

const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isIso = (v) => typeof v === "string" && !Number.isNaN(Date.parse(v));
const isIsoInstant = (v) =>
  isIso(v) && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(v);
const isProbeAttempt = (v) => Number.isSafeInteger(v) && v >= 1;
const isCount = (v) => Number.isSafeInteger(v) && v >= 0;

function prRefErrors(pr, where) {
  const errors = [];
  if (!isRecord(pr)) return [`${where}: not an object`];
  if (!Number.isSafeInteger(pr.n) || pr.n <= 0) errors.push(`${where}.n`);
  if (!SHA_RE.test(pr.head ?? "")) errors.push(`${where}.head`);
  if (typeof pr.title !== "string") errors.push(`${where}.title`);
  if (typeof pr.author !== "string" || !pr.author) errors.push(`${where}.author`);
  if (!isIso(pr.labeledAt)) errors.push(`${where}.labeledAt`);
  return errors;
}

const isPrNumber = (v) => Number.isSafeInteger(v) && v > 0;

/** inFlight.rerun (RerunRecord). */
function isRerunRecord(r) {
  return (
    isRecord(r) &&
    typeof r.ref === "string" &&
    isIso(r.requestedAt) &&
    isCount(r.afterMs) &&
    Array.isArray(r.runIds) &&
    r.runIds.every((id) => Number.isSafeInteger(id) && id > 0) &&
    Array.isArray(r.jobs) &&
    r.jobs.every((job) => typeof job === "string")
  );
}

const isStringList = (v) => Array.isArray(v) && v.every((s) => typeof s === "string");
const isName = (v) => typeof v === "string" && v !== "";
const isFlag = (v) => typeof v === "boolean";
const isFailedCheck = (c) =>
  isRecord(c) && typeof c.name === "string" && typeof c.conclusion === "string";
const isSuspect = (s) =>
  isRecord(s) &&
  isName(s.job) &&
  isName(s.rule) &&
  Array.isArray(s.prs) &&
  s.prs.every(isPrNumber) &&
  (s.evidence === undefined || typeof s.evidence === "string");

/**
 * The optional structured fields of a history event (HistoryEvent), each absent or of this SHAPE.
 * Shape only, and the same on every event type: never a closed list of values (EVENT_RERUN_STATES,
 * BATCH_EVENT_KINDS and QUEUE_LANES are what this version writes, not what it accepts). The
 * history keeps 200 events, so after a rollback this code loads what a newer version wrote: a
 * value it does not know must not make the state invalid, or every tick would fail until the
 * history was edited by hand.
 */
const EVENT_FIELD_CHECKS = Object.freeze({
  failedChecks: (v) => Array.isArray(v) && v.every(isFailedCheck),
  advisoryFailures: (v) => Array.isArray(v) && v.every(isFailedCheck),
  rerun: isName,
  afterRerun: isFlag,
  rerunChecks: isStringList,
  kind: isName,
  root: isName,
  window: (v) => Number.isSafeInteger(v) && v >= 1,
  lane: isName,
  recomposed: isFlag,
  mergedAfter: (v) => Array.isArray(v) && v.every(isPrNumber),
  held: isFlag,
  suspects: (v) => Array.isArray(v) && v.every(isSuspect),
  head: (v) => typeof v === "string" && SHA_RE.test(v),
  outcome: isName,
  named: isPrNumberList,
  checks: isStringList,
  paths: isStringList,
});

/**
 * `fields` without the structured fields validateState would refuse (and without those that are
 * undefined): what the tick passes every event through, so that no emitter can write an event
 * that makes the next save fail. Any other key is returned as it is.
 * @param {object} fields
 * @returns {object}
 */
export function validEventFields(fields) {
  return Object.fromEntries(
    Object.entries(fields).filter(
      ([key, value]) =>
        !Object.hasOwn(EVENT_FIELD_CHECKS, key) ||
        (value !== undefined && EVENT_FIELD_CHECKS[key](value))
    )
  );
}

/** inFlight.dependsOn (tick dependencyOrder): PR number → [{n, head}], head null = merged. */
function isDependsOnRecord(record) {
  return (
    isRecord(record) &&
    Object.entries(record).every(
      ([n, deps]) =>
        /^[1-9]\d{0,6}$/.test(n) &&
        Array.isArray(deps) &&
        deps.every(
          (d) => isRecord(d) && isPrNumber(d.n) && (d.head === null || SHA_RE.test(d.head ?? ""))
        )
    )
  );
}

/** One job of a ValidatedCandidate (reuse.jobsOf). */
const isValidatedJob = (j) =>
  isRecord(j) &&
  typeof j.name === "string" &&
  (j.conclusion === null || typeof j.conclusion === "string");

/** One entry of state.validated (reuse.mjs ValidatedCandidate). */
function isValidatedCandidate(v) {
  return (
    isRecord(v) &&
    typeof v.batchId === "string" &&
    SAFE_SEGMENT_RE.test(v.batchId) &&
    typeof v.candidateRef === "string" &&
    v.candidateRef.startsWith(CANDIDATE_PREFIX) &&
    [v.candidateSha, v.baseSha, v.treeSha].every((sha) => SHA_RE.test(sha ?? "")) &&
    Array.isArray(v.prs) &&
    v.prs.every((pr) => isRecord(pr) && isPrNumber(pr.n) && SHA_RE.test(pr.head ?? "")) &&
    isIso(v.startedAt) &&
    isIso(v.greenAt) &&
    Array.isArray(v.requiredChecks) &&
    v.requiredChecks.every((c) => typeof c === "string") &&
    Array.isArray(v.jobs) &&
    v.jobs.every(isValidatedJob)
  );
}

/** Most entries of state.validated (reuse.withValidated keeps the newest). */
export const VALIDATED_LIMIT = 8;

/**
 * History event: known type, ISO `at`, `prs` (when present) a list of PR numbers, and every
 * structured field it carries of its documented shape. Any other field is carried along unread.
 */
function isValidEvent(e) {
  if (!isRecord(e) || !EVENT_TYPES.includes(e.type) || !isIso(e.at)) return false;
  if (e.prs !== undefined && !(Array.isArray(e.prs) && e.prs.every(isPrNumber))) return false;
  return Object.entries(EVENT_FIELD_CHECKS).every(
    ([field, valid]) => e[field] === undefined || valid(e[field])
  );
}

/** Most entries state.abandoned holds (a round abandons at most its probes but one). */
export const ABANDONED_LIMIT = 20;
const PROBE_STATUSES = Object.freeze(["testing", "green", "red"]);

/**
 * A BisectState.redProof (config.parallel.elimination, bisect.redProofOf): the PRs, base and SHA
 * of a red candidate, its deterministic checks, the tip its chain of green landings left and
 * those landings.
 */
function isRedProof(proof) {
  return (
    isRecord(proof) &&
    isPrNumberList(proof.prs) &&
    proof.prs.length > 0 &&
    typeof proof.batchId === "string" &&
    proof.batchId.length > 0 &&
    SHA_RE.test(proof.sha ?? "") &&
    SHA_RE.test(proof.baseSha ?? "") &&
    SHA_RE.test(proof.tip ?? "") &&
    Array.isArray(proof.checks) &&
    proof.checks.length > 0 &&
    proof.checks.every(nonEmptyName) &&
    Array.isArray(proof.greens) &&
    proof.greens.every((g) => isRecord(g) && typeof g.batchId === "string" && isPrNumberList(g.prs))
  );
}

function isPrNumberList(list) {
  return Array.isArray(list) && list.every((n) => Number.isSafeInteger(n) && n > 0);
}

/** A non-empty string (a check name). */
function nonEmptyName(name) {
  return typeof name === "string" && name.length > 0;
}

/** A non-empty list of check names (BisectState.rootRedChecks). */
function isNameList(list) {
  return Array.isArray(list) && list.length > 0 && list.every(nonEmptyName);
}

function isRootHint(hint) {
  return (
    isRecord(hint) &&
    isPrNumberList(hint.named) &&
    isStringList(hint.checks) &&
    isFlag(hint.applied)
  );
}

function isRootHintEvidence(evidence) {
  if (!isRecord(evidence)) return false;
  if ("overflow" in evidence) {
    return evidence.overflow === true && Object.keys(evidence).length === 1;
  }
  return (
    isNameList(evidence.checks) &&
    Array.isArray(evidence.annotations) &&
    evidence.annotations.length <= ROOT_HINT_ANNOTATION_LIMIT &&
    evidence.annotations.every(
      (annotation) =>
        isRecord(annotation) &&
        evidence.checks.includes(annotation.check) &&
        nonEmptyName(annotation.path) &&
        annotation.path.length <= ROOT_HINT_PATH_LIMIT
    )
  );
}

function isCandidateRecord(c) {
  return (
    isRecord(c) &&
    typeof c.batchId === "string" &&
    SAFE_SEGMENT_RE.test(c.batchId) &&
    typeof c.candidateRef === "string" &&
    c.candidateRef.startsWith(CANDIDATE_PREFIX) &&
    SHA_RE.test(c.candidateSha ?? "")
  );
}

/**
 * Optional state.round (a parallel bisection round, tick startRound): never together with an
 * in-flight candidate; every probe a cumulative prefix of `segment` (its first `size` PRs, sizes
 * strictly increasing and below the segment's length), all composed on the same base.
 */
function roundErrors(state) {
  const r = state.round;
  if (!isRecord(r)) return ["round"];
  const errors = [];
  if (state.inFlight !== null) errors.push("round: together with inFlight");
  if (typeof r.rootBatchId !== "string" || !r.rootBatchId) errors.push("round.rootBatchId");
  if (!isIso(r.startedAt)) errors.push("round.startedAt");
  if (!Array.isArray(r.segment) || r.segment.length < 2) errors.push("round.segment");
  else r.segment.forEach((pr, i) => errors.push(...prRefErrors(pr, `round.segment[${i}]`)));
  if (!isRecord(r.bisect) || !Array.isArray(r.bisect.segments)) errors.push("round.bisect");
  else {
    if (r.bisect.secondRed !== undefined && !isPrNumberList(r.bisect.secondRed)) {
      errors.push("round.bisect.secondRed");
    }
    if (r.bisect.redProof !== undefined && !isRedProof(r.bisect.redProof)) {
      errors.push("round.bisect.redProof");
    }
    if (r.bisect.rootHint !== undefined && !isRootHint(r.bisect.rootHint)) {
      errors.push("round.bisect.rootHint");
    }
    if (r.bisect.rootRedChecks !== undefined && !isNameList(r.bisect.rootRedChecks)) {
      errors.push("round.bisect.rootRedChecks");
    }
  }
  if (!Array.isArray(r.probes) || r.probes.length < 1) return [...errors, "round.probes"];
  const segment = Array.isArray(r.segment) ? r.segment : [];
  let size = 0;
  r.probes.forEach((p, i) => {
    const at = `round.probes[${i}]`;
    if (!isCandidateRecord(p)) errors.push(at);
    if (!PROBE_STATUSES.includes(p?.status)) errors.push(`${at}.status`);
    if (!isIso(p?.startedAt)) errors.push(`${at}.startedAt`);
    if (!SHA_RE.test(p?.baseSha ?? "") || p.baseSha !== r.probes[0]?.baseSha) {
      errors.push(`${at}.baseSha`);
    }
    if (!Number.isSafeInteger(p?.size) || p.size <= size || p.size >= segment.length) {
      errors.push(`${at}.size`);
    } else size = p.size;
    // config.parallel.secondSignal: the check names a red prefix's second signal is read from.
    // Both or neither: a second signal compares what one prefix failed with what another passed.
    for (const key of ["failedChecks", "passedChecks"]) {
      const names = p?.[key];
      if (names !== undefined && !(Array.isArray(names) && names.every(nonEmptyName))) {
        errors.push(`${at}.${key}`);
      }
    }
    if ((p?.failedChecks === undefined) !== (p?.passedChecks === undefined)) {
      errors.push(`${at}.checks: failedChecks and passedChecks go together`);
    }
    // config.flakyReruns: the failed jobs of this prefix were re-run once (tick probeRerun).
    if (p?.rerun !== undefined && !(isRerunRecord(p.rerun) && p.rerun.ref === p.candidateRef)) {
      errors.push(`${at}.rerun`);
    }
    // config.parallel.elimination: the checks a red prefix failed deterministically.
    if (p?.deterministic !== undefined) {
      if (!(Array.isArray(p.deterministic) && p.deterministic.every(nonEmptyName))) {
        errors.push(`${at}.deterministic`);
      }
    }
    const prefix = segment.slice(0, p?.size ?? 0);
    const prs = Array.isArray(p?.prs) ? p.prs : [];
    if (prs.length !== prefix.length || prs.some((pr, j) => pr?.n !== prefix[j]?.n)) {
      errors.push(`${at}.prs`);
    }
  });
  return errors;
}

/** Optional state.abandoned: candidates whose runs a later tick cancels (tick cancelAbandoned). */
function abandonedErrors(list) {
  if (!Array.isArray(list) || list.length > ABANDONED_LIMIT) return ["abandoned"];
  return list.flatMap((a, i) =>
    isCandidateRecord(a) && isIso(a.at) && typeof a.why === "string" ? [] : [`abandoned[${i}]`]
  );
}

/** Most links state.stack holds (config.parallel.stacked 4 = the candidate in flight + 3). */
export const STACK_LIMIT = 3;

/**
 * Optional state.stack (tick extendStack): the links composed above the candidate in flight, each
 * on the commit of the one below (the first on inFlight.candidateSha), each naming in compareSha
 * the tip its merges name in Omni-Queue-Base, and the PRs between that tip and itself in chainPrs.
 */
function stackErrors(state) {
  const stack = state.stack;
  if (!Array.isArray(stack) || !stack.length || stack.length > STACK_LIMIT) return ["stack"];
  if (!isRecord(state.inFlight)) return ["stack: without a candidate in flight"];
  const errors = [];
  let below = state.inFlight.candidateSha;
  stack.forEach((link, i) => {
    const at = `stack[${i}]`;
    if (!isCandidateRecord(link)) errors.push(at);
    if (!PROBE_STATUSES.includes(link?.status)) errors.push(`${at}.status`);
    if (!isIso(link?.startedAt)) errors.push(`${at}.startedAt`);
    if (link?.baseSha !== below) errors.push(`${at}.baseSha`);
    if (!SHA_RE.test(link?.compareSha ?? "")) errors.push(`${at}.compareSha`);
    if (link?.lane !== undefined && !QUEUE_LANES.includes(link.lane)) errors.push(`${at}.lane`);
    for (const key of ["prs", "chainPrs"]) {
      const list = link?.[key];
      if (!Array.isArray(list) || !list.length) errors.push(`${at}.${key}`);
      else list.forEach((pr, j) => errors.push(...prRefErrors(pr, `${at}.${key}[${j}]`)));
    }
    below = link?.candidateSha;
  });
  return errors;
}

/**
 * The fields of the parallel rounds and the stacked chains (round, stack, abandoned and the
 * optional inFlight marks) that do not hold together with the rest of `state` are dropped, not
 * refused: an older engine carries them along untouched while it changes inFlight (a rollback
 * and back), and what they describe is then stale. Dropping them only loses runs: nothing is in
 * flight that the document does not name, and the cleanup deletes their refs. Never mutates its
 * input. The save still refuses an inconsistent document.
 * @returns {{state: object, dropped: string[]}}
 */
export function dropStaleParallelFields(state) {
  if (!isRecord(state)) return { state, dropped: [] };
  const copy = { ...state };
  const dropped = [];
  const stale = (check) => {
    try {
      return check().length > 0;
    } catch {
      return true;
    }
  };
  if (copy.round !== undefined && copy.round !== null && stale(() => roundErrors(copy))) {
    delete copy.round;
    dropped.push("round");
  }
  if (copy.stack !== undefined && stale(() => stackErrors(copy))) {
    delete copy.stack;
    dropped.push("stack");
  }
  if (copy.abandoned !== undefined && stale(() => abandonedErrors(copy.abandoned))) {
    delete copy.abandoned;
    dropped.push("abandoned");
  }
  const f = isRecord(copy.inFlight) ? { ...copy.inFlight } : null;
  const marks = [
    ["stackBase", () => !SHA_RE.test(f.stackBase ?? "") || !Array.isArray(f.chainPrs)],
    ["chainPrs", () => !Array.isArray(f.chainPrs) || !f.chainPrs.length],
    ["stackRedPrs", () => !isPrNumberList(f.stackRedPrs)],
  ];
  for (const [key, bad] of f ? marks : []) {
    if (f[key] !== undefined && bad()) {
      delete f[key];
      dropped.push(`inFlight.${key}`);
    }
  }
  for (const key of ["knownRed", "secondRed"]) {
    if (f?.bisect?.[key] !== undefined && !isPrNumberList(f.bisect[key])) {
      f.bisect = { ...f.bisect };
      delete f.bisect[key];
      dropped.push(`inFlight.bisect.${key}`);
    }
  }
  if (f?.bisect?.redProof !== undefined && !isRedProof(f.bisect.redProof)) {
    f.bisect = { ...f.bisect };
    delete f.bisect.redProof;
    dropped.push("inFlight.bisect.redProof");
  }
  if (f?.bisect?.rootRedChecks !== undefined && !isNameList(f.bisect.rootRedChecks)) {
    f.bisect = { ...f.bisect };
    delete f.bisect.rootRedChecks;
    dropped.push("inFlight.bisect.rootRedChecks");
  }
  if (f) copy.inFlight = f;
  return { state: copy, dropped };
}

/**
 * Structural validation of a state document read from STATE_BRANCH.
 * @returns {string[]} errors (empty = valid)
 */
export function validateState(state) {
  const errors = [];
  if (!isRecord(state)) return ["state: not an object"];
  if (state.version !== SCHEMA_VERSION) errors.push("version");
  if (typeof state.base !== "string" || !state.base) errors.push("base");
  if (state.paused !== null) {
    const p = state.paused;
    if (!isRecord(p) || !PAUSE_REASONS.includes(p.reason) || !isIso(p.since)) {
      errors.push("paused");
    } else {
      if (typeof p.detail !== "string") errors.push("paused.detail");
      if (
        p.auto !== undefined &&
        (!["error", "infra"].includes(p.reason) ||
          !isRecord(p.auto) ||
          !AUTO_PROBES.includes(p.auto.probe) ||
          !isProbeAttempt(p.auto.attempts) ||
          !isIsoInstant(p.auto.nextProbeAt))
      )
        errors.push("paused.auto");
      if (
        p.retryCause !== undefined &&
        (p.auto?.probe !== "retry" ||
          typeof p.retryCause !== "string" ||
          !p.retryCause.startsWith("retry:"))
      ) {
        errors.push("paused.retryCause");
      }
      if (
        p.candidateRef !== undefined &&
        (p.auto?.probe !== "queue-refs-protected" || !parseCandidateRef(p.candidateRef))
      ) {
        errors.push("paused.candidateRef");
      }
    }
  }
  if (
    state.autoPauseEpisodes !== undefined &&
    (!isRecord(state.autoPauseEpisodes) ||
      !Object.entries(state.autoPauseEpisodes).every(
        ([cause, episode]) =>
          (AUTO_PROBES.includes(cause) || cause.startsWith("retry:")) &&
          isRecord(episode) &&
          isIso(episode.since) &&
          isProbeAttempt(episode.attempts)
      ))
  )
    errors.push("autoPauseEpisodes");
  if (
    state.alertedEpisodes !== undefined &&
    (!Array.isArray(state.alertedEpisodes) ||
      state.alertedEpisodes.length > ALERTED_EPISODES_LIMIT ||
      !state.alertedEpisodes.every((key) => typeof key === "string" && key.length > 0))
  )
    errors.push("alertedEpisodes");
  if (state.inFlight !== null) {
    const f = state.inFlight;
    if (!isRecord(f)) errors.push("inFlight");
    else {
      if (typeof f.batchId !== "string" || !SAFE_SEGMENT_RE.test(f.batchId))
        errors.push("inFlight.batchId");
      if (!CANDIDATE_KINDS.includes(f.kind)) errors.push("inFlight.kind");
      if (typeof f.candidateRef !== "string" || !f.candidateRef.startsWith(CANDIDATE_PREFIX))
        errors.push("inFlight.candidateRef");
      if (!SHA_RE.test(f.candidateSha ?? "")) errors.push("inFlight.candidateSha");
      if (!SHA_RE.test(f.baseSha ?? "")) errors.push("inFlight.baseSha");
      if (f.treeSha !== null && !SHA_RE.test(f.treeSha ?? "")) errors.push("inFlight.treeSha");
      if (!Array.isArray(f.prs)) errors.push("inFlight.prs");
      else f.prs.forEach((pr, i) => errors.push(...prRefErrors(pr, `inFlight.prs[${i}]`)));
      if (!STAGES.includes(f.stage)) errors.push("inFlight.stage");
      if (!isIso(f.startedAt)) errors.push("inFlight.startedAt");
      if (!isCount(f.attempts)) errors.push("inFlight.attempts");
      if (f.timedOutRuns !== undefined && !isCount(f.timedOutRuns)) {
        errors.push("inFlight.timedOutRuns");
      }
      if (f.landingRetryTicks !== undefined && !isCount(f.landingRetryTicks)) {
        errors.push("inFlight.landingRetryTicks");
      }
      if (f.landAttempts !== undefined && !isCount(f.landAttempts)) {
        errors.push("inFlight.landAttempts");
      }
      if (f.rerun !== undefined && !isRerunRecord(f.rerun)) errors.push("inFlight.rerun");
      if (f.lane !== undefined && !QUEUE_LANES.includes(f.lane)) errors.push("inFlight.lane");
      if (f.freezeHold !== undefined && !isFreezeHold(f.freezeHold)) {
        errors.push("inFlight.freezeHold");
      }
      if (
        f.reusedFrom !== undefined &&
        !(typeof f.reusedFrom === "string" && SAFE_SEGMENT_RE.test(f.reusedFrom))
      ) {
        errors.push("inFlight.reusedFrom");
      }
      if (f.dependsOn !== undefined && !isDependsOnRecord(f.dependsOn)) {
        errors.push("inFlight.dependsOn");
      }
      if (f.bisect !== null) {
        const b = f.bisect;
        if (!isRecord(b) || !Array.isArray(b.segments) || !Array.isArray(b.culprits)) {
          errors.push("inFlight.bisect");
        } else {
          b.segments.forEach((seg, i) =>
            Array.isArray(seg)
              ? seg.forEach((pr, j) =>
                  errors.push(...prRefErrors(pr, `inFlight.bisect.segments[${i}][${j}]`))
                )
              : errors.push(`inFlight.bisect.segments[${i}]`)
          );
          if (!Array.isArray(b.landed)) errors.push("inFlight.bisect.landed");
          if (!isCount(b.steps)) errors.push("inFlight.bisect.steps");
        }
      }
    }
  }
  const rootHintEvidence = state.inFlight?.pendingRed?.rootHintEvidence;
  if (rootHintEvidence !== undefined && !isRootHintEvidence(rootHintEvidence)) {
    errors.push("inFlight.pendingRed.rootHintEvidence");
  }
  if (state.inFlight?.bisect?.knownRed !== undefined) {
    if (!isPrNumberList(state.inFlight.bisect.knownRed)) errors.push("inFlight.bisect.knownRed");
  }
  if (state.inFlight?.bisect?.secondRed !== undefined) {
    if (!isPrNumberList(state.inFlight.bisect.secondRed)) errors.push("inFlight.bisect.secondRed");
  }
  if (state.inFlight?.bisect?.redProof !== undefined) {
    if (!isRedProof(state.inFlight.bisect.redProof)) errors.push("inFlight.bisect.redProof");
  }
  if (
    state.inFlight?.bisect?.rootHint !== undefined &&
    !isRootHint(state.inFlight.bisect.rootHint)
  ) {
    errors.push("inFlight.bisect.rootHint");
  }
  if (state.inFlight?.bisect?.rootRedChecks !== undefined) {
    if (!isNameList(state.inFlight.bisect.rootRedChecks)) {
      errors.push("inFlight.bisect.rootRedChecks");
    }
  }
  if (state.round !== undefined && state.round !== null) errors.push(...roundErrors(state));
  if (state.abandoned !== undefined) errors.push(...abandonedErrors(state.abandoned));
  if (state.stack !== undefined) errors.push(...stackErrors(state));
  if (state.inFlight?.stackRedPrs !== undefined && !isPrNumberList(state.inFlight.stackRedPrs)) {
    errors.push("inFlight.stackRedPrs");
  }
  if (state.inFlight?.stackBase !== undefined || state.inFlight?.chainPrs !== undefined) {
    const f = state.inFlight;
    if (!SHA_RE.test(f.stackBase ?? "")) errors.push("inFlight.stackBase");
    if (!Array.isArray(f.chainPrs) || !f.chainPrs.length) errors.push("inFlight.chainPrs");
    else f.chainPrs.forEach((pr, i) => errors.push(...prRefErrors(pr, `inFlight.chainPrs[${i}]`)));
  }
  if (!Array.isArray(state.baseChecks)) errors.push("baseChecks");
  if (!isRecord(state.shadow) || !isRecord(state.shadow.processed)) errors.push("shadow");
  const c = state.counters;
  const counterKeys = [
    "batchSeq",
    "ciRuns",
    "landedPrs",
    "landedBatches",
    "redBatches",
    "bisections",
    "culprits",
  ];
  if (!isRecord(c) || counterKeys.some((k) => !isCount(c[k]))) errors.push("counters");
  if (!Array.isArray(state.history)) errors.push("history");
  else if (state.history.some((e) => !isValidEvent(e))) errors.push("history[]");
  if (state.landWithdrawals !== undefined) {
    errors.push(...withdrawalListErrors(state, "landWithdrawals"));
  }
  if (state.landWithdrawalsOverflow !== undefined) {
    errors.push(...withdrawalListErrors(state, "landWithdrawalsOverflow"));
  }
  if (
    state.batchWindow !== undefined &&
    !(Number.isSafeInteger(state.batchWindow) && state.batchWindow >= 1)
  ) {
    errors.push("batchWindow");
  }
  if (state.laneStreak !== undefined && !isCount(state.laneStreak)) errors.push("laneStreak");
  if (state.batchDiscard !== undefined && !isBatchDiscard(state.batchDiscard)) {
    errors.push("batchDiscard");
  }
  if (state.parked !== undefined && !isParkedMap(state.parked)) errors.push("parked");
  if (state.repairTried !== undefined && !isRepairTried(state.repairTried)) {
    errors.push("repairTried");
  }
  if (state.conflictChecked !== undefined && !isConflictChecked(state.conflictChecked)) {
    errors.push("conflictChecked");
  }
  if (state.repairInfraDrops !== undefined && !isRepairInfraDrops(state.repairInfraDrops)) {
    errors.push("repairInfraDrops");
  }
  if (
    state.validated !== undefined &&
    !(
      Array.isArray(state.validated) &&
      state.validated.length <= VALIDATED_LIMIT &&
      state.validated.every(isValidatedCandidate)
    )
  ) {
    errors.push("validated");
  }
  if (
    state.failedTicks !== undefined &&
    !(Number.isSafeInteger(state.failedTicks) && state.failedTicks >= 1)
  ) {
    errors.push("failedTicks");
  }
  if (state.failedSince !== undefined && !isIso(state.failedSince)) errors.push("failedSince");
  if (state.lastFullReadAt !== undefined && !isIso(state.lastFullReadAt)) {
    errors.push("lastFullReadAt");
  }
  if (state.stalled !== undefined && !isStalledEpisode(state.stalled)) errors.push("stalled");
  if (state.landingsWithoutVerdict !== undefined && !isLandingRun(state.landingsWithoutVerdict)) {
    errors.push("landingsWithoutVerdict");
  }
  if (state.preflight !== undefined) errors.push(...preflightErrors(state.preflight));
  if (state.preflightStats !== undefined) {
    errors.push(...preflightStatsErrors(state.preflightStats));
  }
  if (state.rootHintStats !== undefined) errors.push(...rootHintStatsErrors(state.rootHintStats));
  if (!isIso(state.updatedAt)) errors.push("updatedAt");
  return errors;
}

const isShaText = (v) => typeof v === "string" && SHA_RE.test(v);
const isText = (v) => typeof v === "string";

/** The optional fields of a PreflightEntry, each absent or of this shape. */
const PREFLIGHT_OPTIONAL_FIELDS = Object.freeze({
  labeledAt: isIso,
  batchId: (v) => typeof v === "string" && SAFE_SEGMENT_RE.test(v),
  candidateRef: (v) => typeof v === "string" && v.startsWith(CANDIDATE_PREFIX),
  candidateSha: isShaText,
  baseSha: isShaText,
  startedAt: isIso,
  decidedAt: isIso,
  failedChecks: (v) =>
    Array.isArray(v) &&
    v.every((c) => isFailedCheck(c) && (c.htmlUrl === undefined || isText(c.htmlUrl))),
  error: isText,
  why: isText,
});

/**
 * Optional state.preflight: PR number (decimal, no leading zero, at most 7 digits: a preflight id
 * names it, PREFLIGHT_ID_RE) → PreflightEntry, at most PREFLIGHT_LIMIT entries. Shape only, never
 * a value: `status` is any non-empty string and `attempt` any integer of at least 1
 * (PREFLIGHT_STATUSES and 1|2 are what this version writes, not what it accepts), so after a
 * rollback this code loads what a newer version wrote. A field it does not know is carried along.
 */
function preflightErrors(map) {
  if (!isRecord(map)) return ["preflight"];
  const entries = Object.entries(map);
  if (entries.length > PREFLIGHT_LIMIT || entries.some(([n]) => !/^[1-9]\d{0,6}$/.test(n))) {
    return ["preflight"];
  }
  const errors = [];
  for (const [n, entry] of entries) {
    const at = `preflight[${n}]`;
    if (!isRecord(entry)) {
      errors.push(at);
      continue;
    }
    if (!isShaText(entry.head)) errors.push(`${at}.head`);
    if (!isIso(entry.since)) errors.push(`${at}.since`);
    if (!isName(entry.status)) errors.push(`${at}.status`);
    if (!(Number.isSafeInteger(entry.attempt) && entry.attempt >= 1)) errors.push(`${at}.attempt`);
    for (const [field, valid] of Object.entries(PREFLIGHT_OPTIONAL_FIELDS)) {
      if (entry[field] !== undefined && !valid(entry[field])) errors.push(`${at}.${field}`);
    }
  }
  return errors;
}

function rootHintStatsErrors(stats) {
  if (!isRecord(stats)) return ["rootHintStats"];
  const errors = isIso(stats.since) ? [] : ["rootHintStats.since"];
  if (stats.mode !== undefined && stats.mode !== true && stats.mode !== "shadow") {
    errors.push("rootHintStats.mode");
  }
  for (const key of ROOT_HINT_STAT_KEYS) {
    if (!isCount(stats[key])) errors.push(`rootHintStats.${key}`);
  }
  return errors;
}

/** Optional state.preflightStats: {since: ISO, and a count for each of PREFLIGHT_STAT_KEYS}. */
function preflightStatsErrors(stats) {
  if (!isRecord(stats)) return ["preflightStats"];
  const errors = isIso(stats.since) ? [] : ["preflightStats.since"];
  for (const key of PREFLIGHT_STAT_KEYS) {
    if (!isCount(stats[key])) errors.push(`preflightStats.${key}`);
  }
  return errors;
}

function isBatchDiscard(entry) {
  return (
    isRecord(entry) &&
    ((entry.kind === "parked" && typeof entry.reason === "string" && entry.reason.length > 0) ||
      (entry.kind === "composition-mismatch" && entry.reason === "")) &&
    isCount(entry.count) &&
    entry.count > 0
  );
}

function isParkedMap(map) {
  return (
    isRecord(map) &&
    Object.entries(map).every(
      ([n, entry]) =>
        /^[1-9][0-9]*$/.test(n) &&
        isRecord(entry) &&
        isSha(entry.head) &&
        isSha(entry.baseSha) &&
        typeof entry.reason === "string" &&
        entry.reason.length > 0 &&
        isIso(entry.at) &&
        typeof entry.retried === "boolean"
    )
  );
}

/** Optional state.repairTried: PR number (decimal, no leading zero) → 40-hex head SHA. */
function isRepairTried(map) {
  return (
    isRecord(map) &&
    Object.entries(map).every(([n, sha]) => /^[1-9][0-9]*$/.test(n) && SHA_RE.test(sha ?? ""))
  );
}

/** The results state.conflictChecked records (tick confirmConflict). */
const CONFLICT_CHECK_RESULTS = new Set(["clean", "conflict", "error"]);

/**
 * Optional state.conflictChecked: PR number (decimal, no leading zero) → {head: 40-hex, tip:
 * 40-hex, result: clean | conflict | error, waited?: boolean}.
 */
function isConflictChecked(map) {
  return (
    isRecord(map) &&
    Object.entries(map).every(
      ([n, e]) =>
        /^[1-9][0-9]*$/.test(n) &&
        isRecord(e) &&
        SHA_RE.test(e.head ?? "") &&
        SHA_RE.test(e.tip ?? "") &&
        CONFLICT_CHECK_RESULTS.has(e.result) &&
        (e.waited === undefined || typeof e.waited === "boolean")
    )
  );
}

/**
 * Optional state.repairInfraDrops: PR number (decimal, no leading zero) → {head: 40-hex, baseSha:
 * 40-hex, drops: positive integer}.
 */
function isRepairInfraDrops(map) {
  return (
    isRecord(map) &&
    Object.entries(map).every(
      ([n, e]) =>
        /^[1-9][0-9]*$/.test(n) &&
        isRecord(e) &&
        SHA_RE.test(e.head ?? "") &&
        SHA_RE.test(e.baseSha ?? "") &&
        Number.isSafeInteger(e.drops) &&
        e.drops >= 1
    )
  );
}

/** Optional inFlight.freezeHold: {since: ISO, endedAt?: ISO}. */
function isFreezeHold(hold) {
  return isRecord(hold) && isIso(hold.since) && (hold.endedAt === undefined || isIso(hold.endedAt));
}

/**
 * Optional state.stalled: {since: ISO, reasons: string[], openedAt?: ISO, notified?: true,
 * quietTicks?: positive integer, kinds?: string[]}.
 */
function isStalledEpisode(episode) {
  return (
    isRecord(episode) &&
    isIso(episode.since) &&
    Array.isArray(episode.reasons) &&
    episode.reasons.every((r) => typeof r === "string") &&
    (episode.openedAt === undefined || isIso(episode.openedAt)) &&
    (episode.notified === undefined || episode.notified === true) &&
    (episode.quietTicks === undefined ||
      (Number.isSafeInteger(episode.quietTicks) && episode.quietTicks >= 1)) &&
    (episode.kinds === undefined ||
      (Array.isArray(episode.kinds) && episode.kinds.every((k) => typeof k === "string")))
  );
}

/** Optional state.landingsWithoutVerdict: {count: positive integer, since: ISO}. */
function isLandingRun(run) {
  return isRecord(run) && Number.isSafeInteger(run.count) && run.count >= 1 && isIso(run.since);
}

/**
 * Optional state.landWithdrawals and state.landWithdrawalsOverflow: each a bounded list of
 * LandWithdrawal, one entry per SHA across both lists (an overflow entry may not repeat a SHA of
 * the main list).
 */
function withdrawalListErrors(state, field) {
  const list = state[field];
  if (!Array.isArray(list) || list.length > LAND_WITHDRAWALS_LIMIT) return [field];
  const errors = [];
  const main = field === "landWithdrawals" || !Array.isArray(state.landWithdrawals);
  const seen = new Set(main ? [] : state.landWithdrawals.map((w) => w?.sha));
  list.forEach((w, i) => {
    const where = `${field}[${i}]`;
    if (!isRecord(w)) return errors.push(where);
    if (!SHA_RE.test(w.sha ?? "") || seen.has(w.sha)) errors.push(`${where}.sha`);
    seen.add(w.sha);
    if (typeof w.batchId !== "string" || !SAFE_SEGMENT_RE.test(w.batchId))
      errors.push(`${where}.batchId`);
    if (!SHA_RE.test(w.candidateSha ?? "")) errors.push(`${where}.candidateSha`);
    if (typeof w.why !== "string") errors.push(`${where}.why`);
    if (!isIso(w.since)) errors.push(`${where}.since`);
    if (!Number.isSafeInteger(w.attempts) || w.attempts < 1) errors.push(`${where}.attempts`);
  });
  return errors;
}

// ───────────────────────────── naming ─────────────────────────────

/** "release/v3.8.54" → "release-v3.8.54". Throws on anything unsafe for a ref segment. */
export function sanitizeBase(base) {
  const out = String(base ?? "").replaceAll("/", "-");
  if (!out || !SAFE_SEGMENT_RE.test(out) || out.startsWith(".") || out.includes(".."))
    throw new Error(`unsafe base branch name: ${JSON.stringify(base)}`);
  return out;
}

/**
 * Candidate branch for a batch: omni-queue/<sanitized-base>/<batchId>-<sha12>. The SHA suffix
 * makes every distinct candidate a NEW ref, so the queue never force-pushes anything: a
 * recomposition (new SHA) or an infra retry (new batch id) always creates a fresh branch.
 */
export function candidateRef(base, batchId, candidateSha) {
  if (!SAFE_SEGMENT_RE.test(String(batchId ?? ""))) throw new Error(`unsafe batch id: ${batchId}`);
  if (!SHA_RE.test(candidateSha ?? "")) throw new Error(`invalid candidate sha: ${candidateSha}`);
  return `${CANDIDATE_PREFIX}${sanitizeBase(base)}/${batchId}-${candidateSha.slice(0, 12)}`;
}

/**
 * Reason prefix of a `resume` sent by the CLI: `expect-pause:<paused.since>`. The tick clears the
 * pause only while it is still the one the operator saw, so a resume that waited in the tick's
 * concurrency group cannot clear a newer (safety) pause.
 */
export const RESUME_EXPECT_PREFIX = "expect-pause:";

/** Batch id for a sequence number: (42) → "b42"; with an infra retry: (42, 1) → "b42-r1". */
export function batchIdFor(seq, retry = 0) {
  if (!isCount(seq)) throw new Error(`invalid batch sequence: ${seq}`);
  return retry > 0 ? `b${seq}-r${retry}` : `b${seq}`;
}

/**
 * Batch id of a pre-admission run: one PR composed on the base tip, tested before it may enter a
 * batch. "pf<PR number>", or "pf<PR number>-r<n>" for a repeat. It can never be a batch id
 * (batchIdFor: "b…") nor a base-check id ("basecheck-…").
 */
export const PREFLIGHT_ID_RE = /^pf[1-9]\d{0,6}(?:-r[1-9])?$/;

/** Preflight id of a PR: (21345) → "pf21345"; attempt 2, the repeat: (21345, 2) → "pf21345-r1". */
export function preflightIdFor(prNumber, attempt = 1) {
  const id = attempt === 1 ? `pf${prNumber}` : `pf${prNumber}-r${attempt - 1}`;
  if (!isPrNumber(prNumber) || !Number.isSafeInteger(attempt) || !PREFLIGHT_ID_RE.test(id)) {
    throw new Error(`invalid preflight id: PR ${prNumber}, attempt ${attempt}`);
  }
  return id;
}

/** Whether `batchId` is a preflight id (the id alone, without the SHA suffix of a ref). */
export function isPreflightId(batchId) {
  return typeof batchId === "string" && PREFLIGHT_ID_RE.test(batchId);
}

/**
 * Candidate branch for a CI run on the bare base SHA (base-red discrimination):
 * basecheck-<sha12>, or basecheck-<sha12>-r<n> for infra retry n (the same SHA under a NEW ref).
 */
export function baseCheckRef(base, baseSha, retry = 0) {
  if (!SHA_RE.test(baseSha ?? "")) throw new Error(`invalid base sha: ${baseSha}`);
  if (!isCount(retry)) throw new Error(`invalid base-check retry: ${retry}`);
  const suffix = retry > 0 ? `-r${retry}` : "";
  return `${CANDIDATE_PREFIX}${sanitizeBase(base)}/basecheck-${baseSha.slice(0, 12)}${suffix}`;
}

/** SHA prefix a base-check id names: "basecheck-<sha12>[-r<n>]" → "<sha12>"; null otherwise. */
export function baseCheckSha12(id) {
  const match = /^basecheck-([0-9a-f]{12})(?:-r[1-9][0-9]*)?$/.exec(String(id ?? ""));
  return match ? match[1] : null;
}

/** "omni-queue/release-v3.8.54/b42-0123456789ab" → { sanitizedBase, id, kind } | null. */
export function parseCandidateRef(ref) {
  const name = String(ref ?? "").replace(/^refs\/heads\//, "");
  if (!name.startsWith(CANDIDATE_PREFIX)) return null;
  const parts = name.slice(CANDIDATE_PREFIX.length).split("/");
  if (parts.length !== 2 || !parts.every((p) => SAFE_SEGMENT_RE.test(p))) return null;
  const [sanitizedBase, id] = parts;
  return { sanitizedBase, id, kind: id.startsWith("basecheck-") ? "base-check" : "batch" };
}

/** Path of the state file of a base inside STATE_BRANCH. */
export function stateFilePath(base) {
  return `state/${sanitizeBase(base)}.json`;
}

export function dashboardTitle(base) {
  return `${DASHBOARD_TITLE_PREFIX}${base}`;
}

export function baseRedTitle(base) {
  return `${BASE_RED_TITLE_PREFIX}${base}`;
}

/** Hidden marker appended to every queue comment so each `key` is posted once per PR. */
export function commentMarker(key) {
  if (!/^[a-z0-9:._-]+$/i.test(String(key ?? ""))) throw new Error(`unsafe comment key: ${key}`);
  return `<!-- omni-queue:${key} -->`;
}

/** Git identity of the App bot ("<slug>[bot]"), used for queue merge commits. */
export function botIdentity(appSlug, appUserId) {
  const login = `${appSlug}[bot]`;
  return {
    name: login,
    email: appUserId
      ? `${appUserId}+${login}@users.noreply.github.com`
      : `${login}@users.noreply.github.com`,
  };
}

// ───────────────────────────── merge commit message ─────────────────────────────

/**
 * GitHub skips push workflows whose head commit message carries one of these markers. A PR title
 * lands in the subject of the candidate's top merge commit, so a contributor could otherwise stop
 * the candidate CI from ever running and stall the queue.
 */
const SKIP_MARKER_RE = /\[\s*(skip\s*ci|ci\s*skip|no\s*ci|skip\s*actions|actions\s*skip)\s*\]/gi;

/**
 * One-line, trailer-safe PR title: no control chars/newlines, collapsed spaces, GitHub skip
 * markers disarmed ("[skip ci]" → "(skip ci)"), ≤ 200 chars.
 */
export function sanitizeTitle(title) {
  const flat = String(title ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(SKIP_MARKER_RE, (_, marker) => `(${marker})`)
    .trim();
  return flat.length > 200 ? `${flat.slice(0, 197)}...` : flat;
}

/**
 * Message of the merge commit that brings one PR into a candidate. The subject carries `#N`,
 * the title and the author (release tooling maps commits to PRs from these merges); the
 * trailers are the machine-readable contract, read back with parseQueueTrailers. Every merge
 * of the batch carries Omni-Queue-Base, so the candidate's top commit always names its base.
 *
 * @param {{pr: PrRef, base: string, baseSha: string, batchId: string}} input
 */
export function buildMergeMessage({ pr, base, baseSha, batchId }) {
  if (!SHA_RE.test(baseSha ?? "")) throw new Error("buildMergeMessage: invalid baseSha");
  if (!SHA_RE.test(pr?.head ?? "")) throw new Error("buildMergeMessage: invalid head");
  const author = String(pr.author ?? "").replace(/[^A-Za-z0-9_[\]-]/g, "");
  return [
    `Merge PR #${pr.n}: ${sanitizeTitle(pr.title)} (@${author})`,
    "",
    `${TRAILERS.pr}: ${pr.n}`,
    `${TRAILERS.head}: ${pr.head}`,
    `${TRAILERS.author}: ${author}`,
    `${TRAILERS.base}: ${baseSha}`,
    `${TRAILERS.target}: ${base}`,
    `${TRAILERS.batch}: ${batchId}`,
    "",
  ].join("\n");
}

/**
 * Read the queue trailers back from a commit message. Only the LAST paragraph is a trailer
 * block (git semantics); values are validated, invalid ones are dropped.
 * @returns {{pr?: number, head?: string, author?: string, base?: string, target?: string,
 *            batch?: string}}
 */
export function parseQueueTrailers(message) {
  const paragraphs = String(message ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\s*\n/);
  const block = paragraphs.length > 1 ? paragraphs[paragraphs.length - 1] : "";
  const out = {};
  for (const line of block.split("\n")) {
    const m = /^([A-Za-z-]+):\s*(.+?)\s*$/.exec(line);
    if (!m) continue;
    const [, key, value] = m;
    if (key === TRAILERS.pr && /^[1-9][0-9]*$/.test(value)) out.pr = Number(value);
    else if (key === TRAILERS.head && SHA_RE.test(value)) out.head = value;
    else if (key === TRAILERS.author && /^[A-Za-z0-9_[\]-]+$/.test(value)) out.author = value;
    else if (key === TRAILERS.base && SHA_RE.test(value)) out.base = value;
    else if (key === TRAILERS.target && /^[A-Za-z0-9._/-]+$/.test(value)) out.target = value;
    else if (key === TRAILERS.batch && SAFE_SEGMENT_RE.test(value)) out.batch = value;
  }
  return out;
}

// ───────────────────────────── workflow jobs ─────────────────────────────

/** Path ending of a real job's html_url: /actions/runs/<run id>/job/<job id>. */
const WORKFLOW_JOB_PATH_RE = /\/actions\/runs\/(\d+)\/job\/(\d+)$/;

/**
 * Whether `job` (github.normalizeWorkflowJob), listed by GET /actions/runs/{runId}/jobs, is a REAL
 * job of workflow run `runId`: one GitHub Actions ran (or skipped) for that run, not a check run
 * somebody created through the Checks API.
 *
 * Measured on real GitHub, 2026-11-19 (rehearsal R3-e): a check run created through
 * POST /check-runs with any workflow token that has `checks: write` lands in one of the commit's
 * GitHub Actions check suites, and the jobs listing of the workflow run that owns that suite
 * LISTS it, with that run's `run_id` and `workflow_name`, but with `html_url`
 * https://github.com/<repo>/runs/<check run id>, `runner_id` null, no labels and no steps. A real
 * job's `html_url` is https://github.com/<repo>/actions/runs/<run id>/job/<job id> (also at a
 * re-run's later attempt), and its job id is its check run's id. A real job that never ran
 * (skipped) has no runner and no steps either, but keeps that URL form, so the runner alone does
 * not tell them apart; the URL does.
 *
 * So a job counts only when its `htmlUrl`, parsed as a URL, has a path ending in
 * `/actions/runs/<runId>/job/<job.id>`, its `runId` is `runId` and its check run is its own
 * (`checkRunId === id`). Defence in depth for green: a `success` with no runner (`runnerId` not a
 * positive integer) is not counted either. Anything else, a missing or unparsable `html_url`
 * included, is not a job (fail closed). Pure.
 * @param {{id?: unknown, runId?: unknown, checkRunId?: unknown, htmlUrl?: unknown,
 *          runnerId?: unknown, conclusion?: unknown}|null|undefined} job
 * @param {number} runId  the workflow run whose jobs were listed
 * @returns {boolean}
 */
export function isRealWorkflowJob(job, runId) {
  if (!job || typeof job !== "object") return false;
  if (!Number.isSafeInteger(runId) || runId <= 0) return false;
  const { id } = job;
  if (!Number.isSafeInteger(id) || id <= 0) return false;
  if (job.runId !== runId || job.checkRunId !== id) return false;
  if (typeof job.htmlUrl !== "string" || !job.htmlUrl) return false;
  let path;
  try {
    path = new URL(job.htmlUrl).pathname;
  } catch {
    return false;
  }
  const match = WORKFLOW_JOB_PATH_RE.exec(path);
  if (!match || match[1] !== String(runId) || match[2] !== String(id)) return false;
  if (job.conclusion === "success") {
    return Number.isSafeInteger(job.runnerId) && job.runnerId > 0;
  }
  return true;
}

/**
 * The id of the workflow run a GitHub Actions check run belongs to, read from the check run's
 * `html_url` (…/actions/runs/<run id>/job/<job id>, the URL form isRealWorkflowJob reads), or null
 * for any other URL: a check run created through the Checks API (…/runs/<id>), another app's, a
 * missing or unparsable one. A hint and no more: the run it names counts only once GitHub answers
 * GET /actions/runs/{id} with it as the run the caller looks for (tick.pushRunsOf). Pure.
 * @param {unknown} htmlUrl
 * @returns {number|null}
 */
export function workflowRunIdOfJobUrl(htmlUrl) {
  if (typeof htmlUrl !== "string" || !htmlUrl) return null;
  let path;
  try {
    path = new URL(htmlUrl).pathname;
  } catch {
    return null;
  }
  const match = WORKFLOW_JOB_PATH_RE.exec(path);
  if (!match) return null;
  const runId = Number(match[1]);
  return Number.isSafeInteger(runId) && runId > 0 ? runId : null;
}

// ───────────────────────────── paths ─────────────────────────────

/**
 * Minimal glob → RegExp: `**` (any depth, incl. zero dirs when followed by `/`), `*` (one
 * segment), `?` (one char). Patterns are anchored to the repository root.
 */
export function globToRegExp(glob) {
  let re = "";
  const g = String(glob);
  for (let i = 0; i < g.length; i++) {
    const ch = g[i];
    if (ch === "*" && g[i + 1] === "*") {
      if (g[i + 2] === "/") {
        re += "(?:.*/)?";
        i += 2;
      } else {
        re += ".*";
        i += 1;
      }
    } else if (ch === "*") re += "[^/]*";
    else if (ch === "?") re += "[^/]";
    else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  // "s": `.` must also cross newlines — git allows them in file names, and a protected file
  // whose path contains one must still match (fail closed).
  return new RegExp(`^${re}$`, "s");
}

export function matchesGlob(path, glob) {
  return globToRegExp(glob).test(String(path ?? "").replace(/^\.?\//, ""));
}

/** True when `path` is a protected surface (config.protectedPaths). */
export function isProtectedPath(path, globs) {
  return globs.some((g) => matchesGlob(path, g));
}

export const isSha = (v) => SHA_RE.test(String(v ?? ""));
