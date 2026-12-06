#!/usr/bin/env node
// scripts/merge-queue/tick.mjs — WP3. Plan §3.1: ONE idempotent tick of the queue.
//
// Entry point of .github/workflows/omni-queue.yml (the only writer of queue state):
//   node scripts/merge-queue/tick.mjs [--base <branch>] [--action tick|pause|resume|dry-run]
//                                     [--reason <text>]
//   node scripts/merge-queue/tick.mjs --base <branch> --action bless --sha <40 hex> --reason <text>
// Environment (set by the workflow; never logged):
//   OMNI_QUEUE_TOKEN       GitHub App installation token, minted by the tick job of
//                          .github/workflows/omni-queue.yml with contents, workflows,
//                          pull-requests, issues, statuses and actions: write, and checks: read.
//                          workflows: the pushes carry workflow-file changes of batched PRs;
//                          actions: rerun-failed-jobs, and the workflow-run and job listings;
//                          pull-requests: write is used by a squash-api landing (mergePull) only:
//                          labels and comments on a PR go through the issues endpoints
//   GITHUB_REPOSITORY      owner/repo
//   OMNI_QUEUE_LAND_TOKEN  the repository owner's token, used by the landing itself (the
//                          merge-ff push or the squash-api merges) when landing.actor is "owner",
//                          and, when config.voice is "owner", by the queue's human-visible writes
//                          (voice.mjs: comments, label removals, the dashboard and other issues;
//                          its GET /user names the owner's login). Everything else, the land
//                          status included, uses OMNI_QUEUE_TOKEN. Optional: without it shadow
//                          mode runs, a live landing pauses and the voice falls back to the App.
//   OMNI_QUEUE_GIT_NAME, OMNI_QUEUE_GIT_EMAIL   TESTS/SANDBOX ONLY: identity for queue merge
//                          commits, over everything else. Without it: landing.identity when
//                          landing.actor is "owner", else OMNI_QUEUE_BOT_NAME +
//                          OMNI_QUEUE_BOT_EMAIL (the App's bot user, resolved by the workflow),
//                          else contracts.botIdentity(config.appSlug)
//   GITHUB_ACTOR, GITHUB_TRIGGERING_ACTOR   who dispatched the run, and who triggered this run of
//                          it (the re-runner of a re-run, whose inputs stay the dispatcher's): a
//                          bless is honoured only when BOTH are logins of config.approvers
//   OMNI_QUEUE_CONFIG      optional path to an alternative config file (sandbox)
//   RUNNER_TEMP            scratch directory for the bare compose repository; with
//                          config.landing.signing "ssh", the merge-commit signing key is read
//                          from compose.signingKeyPath(RUNNER_TEMP), written there by the
//                          workflow from the OMNI_QUEUE_SIGNING_KEY secret (never this process's
//                          environment); no file = the batch is composed unsigned, one `error` event
//   GITHUB_SERVER_URL, GITHUB_RUN_ID   for run links in history/dashboard
//   GITHUB_API_URL         REST API root (default https://api.github.com; GHES / tests)
//   OMNI_QUEUE_REMOTE_URL  TESTS/SANDBOX ONLY: git remote of the repository instead of
//                          <GITHUB_SERVER_URL>/<repo>.git (e.g. the path of a local bare
//                          repository; a non-http remote is fetched without a partial-clone
//                          filter). The workflow never sets it.
//
// Tick algorithm (per base): load state (CAS) → a batch stored at the landing stage whose
// candidate is already the base tip is recorded as landed (merge-ff, every mode:
// recordEarlierLanding; the next segment of its bisection is composed after the action, never
// under a pause: composeDeferredSegments) → handle action (pause/resume) → a base-red pause loaded with overflow
// entries becomes the full-list pause (replaceBaseRedForOverflow) → if paused:
// auto-resume a base-red pause when the base tip moved (not while the overflow holds entries:
// the resume rule) → retry the stored land-status
// withdrawals (every mode, paused or not; never in a dry-run) → in shadow, a batch stored at the
// landing stage goes back to "testing" and its land status is withdrawn → if paused: stop →
// if inFlight: read checks of
// candidateSha (checks.evaluateChecks) → pending: nothing; green: land (or would-land in shadow)
// / advance bisection; red: classify (classify.classifyRed) → infra retry / base-check / bisect /
// culprit; timeout: infra path → if nothing in flight: snapshot labeled PRs, run eligibility,
// execute its actions, select a batch, compose, push the candidate → health (dashboard
// assessHealth: on the first stalled verdict of an episode state.stalled, a queue-stalled event
// and, after the dashboard, one comment on the dashboard issue, retried by every tick until it is
// posted (state.stalled.notified); cleared when no longer stalled, an episode opened by failed
// ticks only after STALL_CLEAR_COMPLETED_TICKS completed ticks in a row; a cause of another kind
// that begins inside an open episode opens a new one: trackStall)
// → render dashboard → save (only when the state changed, or as an hourly heartbeat:
// STATE_HEARTBEAT_MINUTES; the `attempts` count of a stored withdrawal alone is no change).
// Stored withdrawals are queue work (contracts.hasQueueWork): discoverBases keeps visiting their
// base, the watchdog judges it, and one older than dashboard.STALL_WITHDRAWAL_MINUTES is a stall. A tick that throws is recorded by main() (recordTickFailure): an
// `error` event and one more failed tick in a row (state.failedTicks, deleted by the next tick
// that completes), then the same health verdict on the stored state, which raises the same alert
// (three failed ticks in a row, a pause too old) and retries an undelivered one, creating the
// dashboard issue when there is none, without changing the failed tick's outcome. The same save
// records what the failed tick did before it threw (Tick.settleFailure → failedTickRecord →
// amendFailedTick): a batch it loaded at the landing stage and did not land had its land status
// withdrawn by the tick and goes back to "testing", and the withdrawals GitHub refused are stored.
// With config.batch.adaptive the batch size is state.batchWindow (eligibility.currentBatchWindow):
// halved when a root batch is red on its own PRs (onPrRed), never below config.batch.windowFloor
// (eligibility.batchWindowFloor), one more when a root batch that filled it lands or would land
// (growBatchWindow). With config.batch.onRed "step" the red batch takes one off the window instead
// of halving it (eligibility.batchWindowAfterRed); nothing else about the window depends on it.
// LANES (config.lanes; eligibility.laneOf / selectLane): at a batch start an eligible PR whose
// lane label an approver applied is composed ALONE ahead of the FIFO (inFlight.lane), a hotfix
// first, then a base repair; a lane batch never waits and never moves the window, and a hotfix
// never replaces what is in flight. Under a base-red pause only the base-repair lane runs (the
// "if paused: stop" above has that one exception, run; a repair dropped for infrastructure
// repairInfraLimit(config) times on the same base tip is not composed again until its head or the
// base moves: state.repairInfraDrops, stoppedRepair): its candidate lands through the normal
// path and, live, lifts the pause (`resumed`, "base repaired by #n"); one that fails like the
// base is recorded in state.repairTried and never recomposed at that head (repairNotFixing).
// Every other pause reason processes nothing, lanes included. The hotfix lane has a cap
// (config.lanes.maxConsecutive; left out: none): after that many hotfix batches in a row
// (state.laneStreak; a FIFO batch that starts or an idle queue ends the run) the next hotfix is
// held while a FIFO batch of the PRs in no lane can start, and goes after it
// (startBeforeHeldHotfix). The cap neither holds nor promotes a base repair.
// Network side effects before a state save are safe to repeat when the save loses the CAS race
// (the next tick re-observes GitHub), except that an episode e-mail can be sent again:
//   - candidate refs are unique per SHA (never force-pushed) and orphans are deleted by cleanup;
//     the refs of the STORED in-flight work are deleted only after the save that supersedes them,
//     and the ref of a commit a stored withdrawal names stays while the entry does;
//   - a push whose ref already holds the SHA is skipped; a candidate whose object is gone from
//     origin (every ref deleted, SHA not served) is recomposed instead of wedging the queue;
//   - comments go through gh.commentOnce, label removal of an absent label is a no-op;
//   - a merge-ff landing that already happened is recognized (base tip == candidate SHA), and an
//     open tree-divergence issue re-pauses squash-api landings whose pause was lost;
//   - the land status is the one write recorded BEFORE it happens: the in-flight stage "landing"
//     is saved first (markLanding), so a tick that dies after the blessing leaves a record, and
//     any later tick that drops, recomposes or pauses that batch turns the App's `success` land
//     status on its commits into `failure` (withdrawAbandoned; only statuses created by the App
//     count, as for the release ruleset). That save also counts the attempt
//     (inFlight.landAttempts, the candidate's: kept at either stage, started again only by a new
//     candidate, by an explicit rejection or by an operator's pause or resume). After
//     LANDING_ATTEMPTS_LIMIT attempts without a verdict, merge-ff begins a bounded retry window
//     before parking the batch. Squash-api pauses with reason "error". A batch HELD at
//     the landing stage (release-freeze, checks back to pending, manual pause) goes back to stage
//     "testing" (leaveLandingStage), so the same tick withdraws its status and later held ticks
//     read nothing; it is blessed again only right before it lands. A paused base that does not
//     process its batch sends it back to "testing" too (a paused base holds no blessed batch). A
//     tick that throws withdraws the status of a batch it loaded at the landing stage before
//     rethrowing (settleFailure), unless it landed it or made its own landing attempt (that
//     attempt handles its own blessing and keeps its count). A `failure` GitHub refuses to write
//     is kept in state.landWithdrawals and retried by the next ticks (retryWithdrawals); when that
//     list is full (LAND_WITHDRAWALS_LIMIT) nothing is dropped: the refusal goes to
//     state.landWithdrawalsOverflow, retried alike, and a base that is not paused (or paused as
//     base-red, which blesses its repair lane and lifts by itself) pauses with reason "error"
//     (recordFullWithdrawals); only a refusal that fits in neither list is named, in full, in
//     paused.detail whatever the pause, and in an `error` event.
// Before landing (or composing a bisection segment) every PR is re-read and re-run through the
// eligibility rules: block labels, approval status on the head, protected approval and an open
// release-freeze (which holds the green batch in flight instead of landing it). Then the candidate
// must be exactly the composition of the stored PRs (land.verifyComposition, each merge commit's
// tree recomposed from its parents included), or nothing is blessed or landed (nor recorded as
// would-land) and the queue pauses with reason "error". Last, GitHub must enforce the queue-refs
// ruleset on the state branch and on the candidate ref (refs-guard.readQueueRefsProtection, read
// once per tick): in live mode nothing is blessed without it and the queue pauses ("error"); in
// shadow mode the would-land event says live mode would pause. A check of these two that cannot
// run (a git error while recomposing, a failed rules read) fails a live tick, which blesses
// nothing; in shadow mode it does not fail the tick: the would-land event says which check could
// not run and why (a composition mismatch still pauses in shadow). In live mode the base tip read by
// the tick must also be the stored baseSha, or nothing is blessed: a moved base recomposes the PRs
// on the tip (land-rejected "base moved"), a missing base pauses the queue ("error").
//
// The PR snapshot + eligibility run on EVERY tick (dashboard queue, eligibility comments and
// label removals); the batch selection/composition waits for an idle queue (nothing in flight)
// that is not paused, with one exception: under a base-red pause (config.lanes set) a
// base-repair batch of one is still composed (LANES above).
//
// BLESS (--action bless, the explicit emergency exit for a hotfix, sync-back or base repair): the
// App writes landing.statusContext (success) on ONE commit named by the dispatcher, records a
// `manual-bless` event with who asked and why, saves the state and stops (no in-flight work, no
// batch, no dashboard). The maintainer then pushes or merges that commit himself. Refused, with
// nothing written (no status, no event, no error record), unless the dispatcher and the triggering
// actor are both approvers, the SHA is a full 40-hex SHA GitHub resolves and a reason is given.
//
// SHADOW MODE is inert for pull requests: no label is removed and no comment is posted on a PR,
// on any path (removeLabel / commentPr are the only two ways the tick writes to one). What live
// mode would have done is recorded instead: `culprit-found` (with a shadow note) and
// `would-dequeue` events, and the head is remembered in state.shadow.processed so it is not
// batched again. Issues the queue owns (dashboard, base-red notice) are still written.
//
// OWNER VOICE (config.voice "owner", voice.mjs): those two, every issue comment (comment) and the
// dashboard and divergence issues go out with the owner's token, each retried with the App's on a
// missing token or a 401/403, recorded once per tick (voiceFallback). Statuses, refs, the state
// branch, re-runs and every read stay the App's.

import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { ALERT_EMAIL_ENV_KEYS, buildAlert, sendAlertEmail } from "./alert.mjs";
import * as bisectModule from "./bisect.mjs";
import * as checksModule from "./checks.mjs";
import * as classifyModule from "./classify.mjs";
import * as composeModule from "./compose.mjs";
import { DEFAULT_CONFIG_PATH, PREFLIGHT_DEFAULTS, isManagedBase, loadConfig } from "./config.mjs";
import {
  ABANDONED_LIMIT,
  ALERTED_EPISODES_LIMIT,
  BASE_CHECK_LIMIT,
  BASE_RED_LABEL,
  CANDIDATE_PREFIX,
  DASHBOARD_LABEL,
  DASHBOARD_TITLE_PREFIX,
  FREEZE_LABEL,
  LAND_WITHDRAWALS_LIMIT,
  PREFLIGHT_LIMIT,
  RESUME_EXPECT_PREFIX,
  STATE_BRANCH,
  appendEvent,
  appendPreflightEvent,
  baseCheckRef,
  baseRedTitle,
  batchIdFor,
  botIdentity,
  candidateRef,
  dropStaleParallelFields,
  hasQueueWork,
  isPreflightId,
  isPreflightEvent,
  isRealWorkflowJob,
  isSha,
  preflightIdFor,
  parseCandidateRef,
  resumeBlockers,
  resumeRefusal,
  sanitizeBase,
  stateFilePath,
  storedWithdrawalCount,
  validEventFields,
  validateState,
  workflowRunIdOfJobUrl,
} from "./contracts.mjs";
import * as dashboardModule from "./dashboard.mjs";
import * as dependsOnModule from "./depends-on.mjs";
import {
  FAILED_TICKS_REASON,
  assessHealthDetail,
  createDashboard,
  findDashboard,
  renderDashboard,
  stalledComment,
} from "./dashboard.mjs";
import * as eligibilityModule from "./eligibility.mjs";
import { createGit } from "./gitexec.mjs";
import {
  createGitHubClient,
  diffApiCalls,
  formatApiCalls,
  readLandingFiles,
  sumApiCalls,
} from "./github.mjs";
import * as landModule from "./land.mjs";
import { SNAPSHOT_CONCURRENCY_DEFAULT, settleWithLimit } from "./pool.mjs";
import {
  NOT_COMPOSABLE_CAUSES,
  countPreflight,
  nextPreflights,
  noVerdictReason,
  preflightError,
  preflightExpiry,
  preflightFailures,
  preflightStanding,
  preflightVerdict,
  rotatedByClock,
} from "./preflight.mjs";
import { readQueueRefsProtection } from "./refs-guard.mjs";
import * as reuseModule from "./reuse.mjs";
import { StateConflictError, createStateStore, updateStateWithRetry } from "./state.mjs";
import { SUSPECT_BUDGET, collectSuspects } from "./suspects.mjs";
import {
  VOICE_FALLBACK_PREFIX,
  createOwnerLoginReader,
  createOwnerVoice,
  voiceFallbackDetail,
  voiceFallbackNote,
} from "./voice.mjs";
import { WATCHDOG_LIMIT_MINUTES } from "./watchdog.mjs";

/** M11: most job logs one red candidate reads for a confirmed retry (confirmedRetryFailures). */
const RETRY_EVIDENCE_LOGS = 2;
/** M11: the time limit of each of those reads. */
const RETRY_EVIDENCE_TIMEOUT_MS = 60_000;

export { StateConflictError };

/** A bless the tick refused (actor, SHA, reason or commit): nothing was written. */
export class BlessRefusedError extends Error {}

/**
 * A `--base` the queue does not manage (config.bases) or whose name is unsafe (sanitizeBase):
 * refused by main() before anything is loaded or written (no state file, no error record, no
 * dashboard, no alert).
 */
export class UnmanagedBaseError extends Error {}

/**
 * @typedef {import("./contracts.mjs").QueueState} QueueState
 * @typedef {import("./contracts.mjs").InFlight} InFlight
 * @typedef {import("./contracts.mjs").PrRef} PrRef
 * @typedef {import("./contracts.mjs").BisectState} BisectState
 * @typedef {import("./config.mjs").QueueConfig} QueueConfig
 */

/**
 * @typedef {object} TickDeps
 * @property {QueueConfig} config
 * @property {object} gh                      github.mjs client
 * @property {import("./state.mjs").StateStore} store
 * @property {import("./state.mjs").StateStore} [shadowSaveStore]  bounded CAS after a rate limit
 * @property {(cwd: string) => import("./gitexec.mjs").Git} gitFor  git runner factory
 * @property {((cwd: string) => import("./gitexec.mjs").Git)|null} landGitFor  git runner factory
 *   of the landing push: gitFor itself when landing.actor is "app"; with "owner", one carrying
 *   OMNI_QUEUE_LAND_TOKEN, or null when that token is not set
 * @property {object|null} landGh             client of the squash-api landing: gh itself when
 *   landing.actor is "app"; with "owner", one with OMNI_QUEUE_LAND_TOKEN, or null without it
 * @property {object|null} [voiceGh]          config.voice "owner": the client with
 *   OMNI_QUEUE_LAND_TOKEN that performs the human-visible writes (voice.mjs); null otherwise or
 *   without the token (the App writes, the fallback is recorded)
 * @property {(() => Promise<string>)|null} [ownerLogin]  the owner's login read from that token
 *   (voice.createOwnerLoginReader); null without voiceGh
 * @property {{keyPath: string|null}|null} [signing]  config.landing.signing "ssh": the signing
 *   key file of every merge commit (compose.composeCandidate `signing`); null = no signing
 * @property {string} repoDir                 scratch dir for the bare compose repository
 * @property {string} remoteUrl               https://github.com/<owner>/<repo>.git
 * @property {string|null} [fetchFilter]      partial-clone filter for the scratch repository
 *   (undefined = compose.prepareRepo default "blob:none"; null = full fetch, local remotes)
 * @property {{name: string, email: string}} identity
 * @property {() => string} now               ISO clock (injected for tests)
 * @property {(ms: number) => Promise<void>} [sleep]  landing status retry wait (injected for tests)
 * @property {(msg: string) => void} log
 * @property {string|null} runUrl
 * @property {(mail: {subject: string, text: string, now: string}) => ReturnType<typeof sendAlertEmail>} [sendAlert]
 * @property {string} repository              owner/repo (dashboard and comment links)
 * @property {object} [modules]               optional overrides of the imported modules
 *   ({eligibility, checks, classify, compose, land, bisect, dashboard}) — tests inject fakes;
 *   main() uses the real ones
 */

export const TICK_ACTIONS = Object.freeze(["tick", "pause", "resume", "dry-run", "bless"]);

/** GitHub's limit for a commit status description. */
const STATUS_DESCRIPTION_MAX = 140;

/**
 * How often a tick that changed nothing still saves the state. Most ticks change nothing (idle
 * queue, candidate checks pending), and a save stamps `updatedAt`, so saving on every tick was
 * one commit on the state branch per tick: 288 a day per base from the cron alone. An unchanged
 * state is written only as a heartbeat, at most once per this interval, so the age of
 * `updatedAt` still tells an idle queue (under the interval plus one tick) from a dead one.
 */
export const STATE_HEARTBEAT_MINUTES = 60;

/**
 * How many ticks in a row may bless and land the same batch and end without a verdict (the
 * landing threw, or the tick died after the blessing) before the merge-ff retry window (or a squash-api pause). Without a bound,
 * such an error repeats on every tick, forever: a success/failure land status pair per commit and
 * one `error` event each time, and nobody is told the queue is stuck. Counted in
 * `inFlight.landAttempts` (markLanding), saved before each blessing.
 */
export const LANDING_ATTEMPTS_LIMIT = 3;

/** Number of ticks in a merge-ff landing retry window, including the first explicit refusal. */
export const LANDING_RETRY_TICKS = 3;

/** Time for the newly written land status to become visible to the release ruleset. */
export const LAND_STATUS_RETRY_DELAY_MS = 5000;

/**
 * How long a red candidate whose failed jobs were re-run (inFlight.rerun) waits for the re-run
 * to show up as a second attempt of its push run. Until then its old failure is not read as the
 * re-run's verdict (Tick.waitForRerun); after this long the re-run is taken as never started and
 * the old failure is classified. An attempt that shows and is not completed is waited for up to
 * config.checksTimeoutMinutes from the candidate's start instead.
 */
export const RERUN_START_MINUTES = 30;

/** GitHub client methods that write; refused (and reported) during a dry-run. */
export const GH_WRITE_METHODS = Object.freeze([
  "addLabels",
  "removeLabel",
  "createIssueComment",
  "commentOnce",
  "createIssue",
  "updateIssue",
  "createCommitStatus",
  "mergePull",
  "putFileContent",
  "createOrphanBranch",
  "deleteBranch",
  "dispatchWorkflow",
  "rerunFailedJobs",
  "cancelWorkflowRun",
  "createRuleset",
  "updateRuleset",
]);

/** Local ref (inside the bare scratch repository) used to bring an existing candidate in. */
const INFLIGHT_LOCAL_REF = "refs/omni-queue/inflight";
const FAILED_CONCLUSIONS = new Set([
  "failure",
  "cancelled",
  "timed_out",
  "action_required",
  "startup_failure",
  "stale",
]);

/**
 * A landing credential refused by GitHub: git over https (expired, revoked or underprivileged
 * token; the push gives no porcelain verdict, so land.mjs throws) or the REST API (GitHubError
 * 401/403). Retrying that every tick would bless the same commits again and again: it pauses.
 */
const AUTH_FAILURE_RE =
  /Authentication failed|could not read (?:Username|Password)|Invalid username or (?:password|token)|Permission to \S+ denied|Write access to repository not granted|returned error: 40[13]\b|→ 40[13]\b|Bad credentials/i;

/**
 * GitHub also answers 403 when a rate limit is hit ("API rate limit exceeded", "You have
 * exceeded a secondary rate limit"): the credential is fine, so it is not an auth failure. The
 * landing is retried like any error without a verdict, within LANDING_ATTEMPTS_LIMIT.
 */
const RATE_LIMIT_RE = /rate limit/i;

/**
 * A GitHub error the client classified as a rate limit (`rateLimited`, set by github.mjs from
 * github.isRateLimited: a 429, a Retry-After or `x-ratelimit-remaining: 0` on a 403, or the words
 * "rate limit"); an error without the mark (a test double) still counts by its status 429 or those
 * words. Retried no further this tick.
 */
function isRateLimitError(error) {
  return (
    error?.rateLimited === true ||
    error?.status === 429 ||
    RATE_LIMIT_RE.test(String(error?.message ?? ""))
  );
}

/** An error the client marked as a rate limit is never an authentication failure. */
function isAuthFailure(error) {
  if (error?.rateLimited === true) return false;
  if (error?.status === 401) return true;
  const message = String(error?.message ?? "");
  if (RATE_LIMIT_RE.test(message)) return false;
  return error?.status === 403 || AUTH_FAILURE_RE.test(message);
}

/** The same rule for a failure known only by its text (a landing verdict's detail). */
function isAuthFailureText(text) {
  return !RATE_LIMIT_RE.test(text) && AUTH_FAILURE_RE.test(text);
}

/** Delay before the first probe, then after consecutive failures, capped at one hour. */
export const AUTO_PROBE_BACKOFF_MINUTES = Object.freeze([10, 20, 40, 60]);

function scheduleProbe(probe, attempts, now) {
  const minutes =
    AUTO_PROBE_BACKOFF_MINUTES[Math.min(attempts, AUTO_PROBE_BACKOFF_MINUTES.length) - 1];
  return {
    probe,
    attempts,
    nextProbeAt: new Date(Date.parse(now) + minutes * 60_000).toISOString(),
  };
}

function automaticPause(state, paused, probe) {
  const previous = state.autoPauseEpisodes?.[paused.retryCause ?? probe];
  const auto = scheduleProbe(probe, (previous?.attempts ?? 0) + 1, paused.since);
  return { ...paused, since: previous?.since ?? paused.since, auto };
}

const DEFAULT_MODULES = Object.freeze({
  eligibility: eligibilityModule,
  checks: checksModule,
  classify: classifyModule,
  compose: composeModule,
  land: landModule,
  bisect: bisectModule,
  dashboard: dashboardModule,
});

/**
 * Read-only view of the GitHub client for dry-runs: every write method (and any non-GET raw
 * request) is refused and recorded in `violations`, so a write attempt fails the tick even when
 * the calling code catches the error.
 */
export function readOnlyGitHub(gh, violations) {
  return new Proxy(gh, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (typeof prop === "string" && GH_WRITE_METHODS.includes(prop)) {
        return () => {
          violations.push(prop);
          throw new Error(`dry-run: refused GitHub write ${prop}()`);
        };
      }
      if (prop === "request" && typeof value === "function") {
        return (method, ...rest) => {
          if (String(method).toUpperCase() !== "GET") {
            violations.push(`request ${method}`);
            throw new Error(`dry-run: refused GitHub write request ${method}`);
          }
          return value.call(target, method, ...rest);
        };
      }
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}

/**
 * Suffix of a shadow would-land event for a pre-blessing check that threw instead of answering:
 * which check, and why on one line, clipped (Tick.landOrWouldLand).
 */
function couldNotRun(check, error) {
  const why = String(error?.message ?? error)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
  return `; ${check} could not run (${why}): live mode would fail the tick`;
}

/** Eligibility reasons caused by the batch itself: never a reason to drop one of its PRs. */
const SELF_REASONS = new Set(["in-flight", "shadow-processed", "parked"]);

/**
 * revalidate's tolerated reasons with config.localConflictCheck: SELF_REASONS and "conflicting".
 * The PRs it re-reads are composed already, or about to be, and the composition is the conflict
 * check: verifyComposition recomposes every merge commit of a candidate before it lands, and
 * composeCandidate leaves out a PR that does not merge into the base. GitHub's mergeability
 * reads one merge base, so a head with several (a criss-cross of merge trains that merged the
 * tip and one another) reads as dirty while git merges it cleanly.
 */
const SELF_REASONS_LOCAL_CONFLICT = new Set([...SELF_REASONS, "conflicting"]);

/**
 * Most conflicts GitHub reports that one tick confirms locally (confirmConflict, one fetch and
 * one git merge-tree each); a PR past it waits, label kept, for a later tick's check. A head and
 * tip pair already checked (state.conflictChecked) reuses its verdict and is not counted, so the
 * PRs not checked yet on their pair come first on the next tick.
 */
const LOCAL_CONFLICT_CHECKS_PER_TICK = 8;

/**
 * The withdrawals (revalidate `dropped[].code`) that merge what a bisection has left without a
 * verdict into one segment: the author took the PR out (queue label removed, PR closed unmerged)
 * or pushed to it (head moved since it joined the batch). Those are how a known culprit leaves; in
 * the red batches recorded so far every culprit withdrawn on the way left by one of them. Any
 * other reason (a block label, a re-label by a non-approver, a conflict, a retarget, a merge by
 * another path, another eligibility rule) only drops the PR from its segment, as before.
 */
const LEFTOVER_MERGING_WITHDRAWALS = new Set(["queue-label-removed", "closed", "head-moved"]);

/** @param {string|null|undefined} code  a revalidate `dropped[].code` @returns {boolean} */
export function withdrawalMergesLeftover(code) {
  return LEFTOVER_MERGING_WITHDRAWALS.has(code);
}

const head12 = (sha) => String(sha ?? "").slice(0, 12);
const prNumbers = (prs) => (prs ?? []).map((pr) => pr.n);
const formatNumbers = (numbers) => numbers.map((n) => `#${n}`).join(", ");
const formatPrs = (prs) =>
  prNumbers(prs)
    .map((n) => `#${n}`)
    .join(", ") || "none";

/**
 * Inline code span for untrusted text (check-run names come from workflows of the PR under
 * test): GitHub renders no @mention, autolink or markdown inside a code span.
 */
const codeSpan = (text) =>
  `\`${
    String(text ?? "")
      .replace(/[`\r\n]+/g, "'")
      .trim()
      .slice(0, 200) || "?"
  }\``;

/** classifyRed detail of a base-red verdict, naming the hanging job(s) it matched on the base. */
function redDetail(verdict) {
  const hung = [...new Set((verdict.matched ?? []).filter((s) => s.hang).map((s) => s.check))];
  if (!hung.length) return verdict.detail;
  return `${verdict.detail}; suspected hang in ${hung.join(", ")}: the bare base fails the same job`;
}

/** What the culprit comment says about the base, by its recorded verdict; nothing without one. */
const BASE_CLAUSES = Object.freeze({
  green: "the base passes the same job",
  red: "the bare base fails other checks, not this job in the same way",
  timeout: "the base check gave no result to compare with",
});

/**
 * Culprit comment wording for a hang: the job(s) by their run names (shard included; the check
 * names when the runs could not be re-read), how many runs of this PR alone timed out
 * (`timedOutRuns`; no number when unknown), and only what the base verdict (`baseStatus`) shows.
 * @param {{failures: object[], hang: import("./contracts.mjs").FailureSignature[],
 *          timedOutRuns?: number,
 *          baseStatus?: string}} input
 */
export function hangSentence({ failures, hang, timedOutRuns, baseStatus }) {
  const checks = new Set(hang.map((s) => s.check));
  const names = [
    ...new Set(
      (failures ?? [])
        .filter((run) => checks.has(classifyModule.normalizeCheckName(run.name)))
        .map((run) => run.name)
    ),
  ];
  const jobs = names.length ? names : [...checks];
  const subject = `the job${jobs.length > 1 ? "s" : ""} ${jobs.map(codeSpan).join(", ")}`;
  const runs = timedOutRuns ?? 0;
  const often = runs === 1 ? " once" : runs === 2 ? " twice" : runs > 2 ? ` ${runs} times` : "";
  const base = Object.hasOwn(BASE_CLAUSES, baseStatus) ? `; ${BASE_CLAUSES[baseStatus]}` : "";
  return `${subject} timed out${often} on this PR alone${base}`;
}

/**
 * Most job names a `flaky-rerun` or `checks-green` detail lists: a red candidate can fail dozens
 * of jobs, and the history keeps 200 events.
 */
const RERUN_JOBS_SHOWN = 5;

/** "a, b, c, d, e, +3 more": the first RERUN_JOBS_SHOWN job names, then how many are left out. */
function jobList(jobs) {
  const shown = jobs.slice(0, RERUN_JOBS_SHOWN).join(", ") || "unknown";
  const more = jobs.length - RERUN_JOBS_SHOWN;
  return more > 0 ? `${shown}, +${more} more` : shown;
}

/** Check names without their shard suffix (as a failure signature names a check), each once. */
function checkNames(names) {
  return [...new Set(names.map((name) => classifyModule.normalizeCheckName(name)))];
}

/**
 * `failedChecks` of a checks-red event: the failed checks of `failures`, named without shard
 * suffix, each name and conclusion once (two shards of one check that failed alike are one entry).
 */
function failedChecksOf(failures) {
  const seen = new Map();
  for (const run of failures) {
    const name = classifyModule.normalizeCheckName(run?.name);
    const conclusion = String(run?.conclusion ?? "failed");
    seen.set(`${name}\n${conclusion}`, { name, conclusion });
  }
  return [...seen.values()];
}

/**
 * The `advisoryFailures` field of a verdict event (checks-green, checks-red): the failed checks
 * of config.advisoryChecks the verdict ignored (`advisory`, checks.evaluateChecks), as
 * failedChecksOf names them; no field when none failed.
 */
function advisoryFields(advisory) {
  return advisory?.length ? { advisoryFailures: failedChecksOf(advisory) } : {};
}

/**
 * `detail` of a verdict event followed by the failed advisory checks the verdict ignored
 * ("…; advisory failure ignored: a, b"), or `detail` as it is when none failed.
 */
function withAdvisory(detail, advisory) {
  if (!advisory?.length) return detail;
  const names = [...new Set(advisory.map((run) => run.name))];
  const ignored = `advisory failure ignored: ${jobList(names)}`;
  return detail ? `${detail}; ${ignored}` : ignored;
}

/**
 * `rerun` of a checks-red event (contracts.EVENT_RERUN_STATES) from what onRed did about the
 * re-run: asked for it (`flaky`; with a refusal next to it, partly refused), had it refused,
 * skipped it for a deterministic failure, or asked for nothing.
 */
function rerunState(rerun) {
  if (rerun?.flaky) return rerun.refused ? "partly-refused" : "requested";
  if (rerun?.refused) return "refused";
  return rerun?.skipped ? "skipped-deterministic" : "none";
}

/**
 * The fields of a verdict event (checks-green, checks-red) that read the result of a re-run:
 * `afterRerun`, and `rerunChecks` when `jobs` (the job names that were re-run) are known.
 */
function afterRerunFields(jobs) {
  return { afterRerun: true, ...(jobs?.length ? { rerunChecks: checkNames(jobs) } : {}) };
}

/**
 * Start of the `error` event that names check runs in the candidate's own check suites that are
 * no job of its push runs (Tick.noteForeignChecks): how a later tick finds it, once per batch.
 */
export const FOREIGN_CHECKS_DETAIL =
  "check runs on the candidate that are not jobs of its push runs, ignored for the verdict";

/** Most characters of the reason a `checks-red` detail gives for a refused re-run. */
const RERUN_REFUSAL_CHARS = 100;

/**
 * "403" or "403, 404" (one per refused run: GitHub's status, else the error's message), on one
 * line and at most RERUN_REFUSAL_CHARS characters, for the `checks-red` detail.
 */
function refusalReason(reasons) {
  const line = reasons.join(", ").replace(/\s+/g, " ").trim();
  return line.length > RERUN_REFUSAL_CHARS ? `${line.slice(0, RERUN_REFUSAL_CHARS - 1)}…` : line;
}

/** Title of the issue opened when a squash-api landing leaves a tree CI did not validate. */
const divergenceTitle = (base) => `🛑 omni-queue tree divergence: ${base}`;

/**
 * Infrastructure drops of one base-repair head on one base tip after which the base-repair lane
 * stops composing it (Tick.stoppedRepair): config.infraRetries + 1, so a repair costs at most
 * (infraRetries + 1) candidates, each with its own retries, until its head or the base moves.
 */
export function repairInfraLimit(config) {
  return (Number.isSafeInteger(config?.infraRetries) ? config.infraRetries : 0) + 1;
}

/** Most characters of an operator's pause reason kept in paused.detail (as a bless reason). */
export const OPERATOR_REASON_CHARS = 200;

/** Most paths of one PR a landing protected refusal names. */
const PROTECTED_PATHS_SHOWN = 5;

/**
 * Characters of an author-chosen path replaced before it is shown: C0 and C1 controls, DEL, the
 * direction marks (U+200E, U+200F) and the bidi embedding, override and isolate controls
 * (U+202A–U+202E, U+2066–U+2069), which can make a path read as another one.
 */
const PATH_CONTROL_RE = /[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;

/**
 * One refusal of the landing protected check, as a land-rejected / would-land detail reads it:
 * the tested head, the protected paths (control characters replaced, at most
 * PROTECTED_PATHS_SHOWN, PATH_CONTROL_RE replaced, each cut at 120 characters; the dashboard
 * escapes the detail) with the
 * config globs they match, and why the protected approval does not hold.
 */
function protectedRefusalText(refusal, config) {
  const shown = refusal.paths
    .slice(0, PROTECTED_PATHS_SHOWN)
    .map((p) => String(p).replace(PATH_CONTROL_RE, "?").slice(0, 120));
  const more = refusal.paths.length - shown.length;
  return (
    `(head ${head12(refusal.pr.head)}) changes ${refusal.paths.length} protected path(s) ` +
    `matching ${refusal.globs.join(", ")}: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}; ` +
    `${config.protectedApprovalLabel} ${refusal.why}`
  );
}

/** A refusal named on a shadow would-land event: what live mode would refuse, and why. */
function describeProtectedRefusal(refusal, config) {
  return `#${refusal.pr.n} (protected surface at landing: ${protectedRefusalText(refusal, config)})`;
}

/**
 * An operator's `--reason` for a pause, as paused.detail stores it: one line (every run of
 * whitespace becomes one space), the words of a `Kept nowhere (both lists full)` clause escaped
 * ("Kept-nowhere", any case) so the text can neither plant nor re-label a commit kept nowhere
 * (keptNowhereCommits reads only the code's own clause), then cut at OPERATOR_REASON_CHARS.
 */
export function operatorReason(reason) {
  return String(reason ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/(kept)[\s-]*(nowhere)/gi, "$1-$2")
    .slice(0, OPERATOR_REASON_CHARS);
}

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** Normalize a GitHub rejection without the candidate-specific push output. */
function landingRejectionReason(detail) {
  const text = String(detail ?? "")
    .replace(/\b[0-9a-f]{7,40}\b/gi, "<sha>")
    .replace(/https?:\/\/[^\s|]+/gi, "<url>");
  if (!text.includes("GH013")) return operatorReason(text) || "push rejected";
  const rules = text
    .split(/\n| \| /)
    .flatMap((line) => line.match(/^(?:remote:\s*)?\s*-\s+(.+)$/)?.[1]?.trim() ?? []);
  return operatorReason([...new Set(rules)].sort(byCodeUnit).join(" / ")) || "GH013";
}

function stripUndefined(object) {
  return Object.fromEntries(Object.entries(object).filter(([, v]) => v !== undefined));
}

function pauseEmail(previous, paused, batch) {
  if (!paused || paused.reason === "manual") return null;
  const { reason, since } = paused;
  if (previous?.reason === reason && previous.since === since) return null;
  return { key: `pause:${reason}:${since}`, batch, reason };
}

// A lost CAS can repeat the e-mail if the next attempt has to make the same decision again.
async function deliverEpisodeEmail(deps, state, episode, link, note) {
  if (!episode || deps.config.mode !== "live" || !deps.sendAlert) return;
  const { key, batch, reason } = episode;
  const alerted = state.alertedEpisodes ?? [];
  if (alerted.includes(key)) return;
  const mail = buildAlert({ base: state.base, batch, reason, link });
  let result;
  try {
    result = await deps.sendAlert({ ...mail, now: deps.now() });
  } catch {
    result = { sent: false, reason: "failed" };
  }
  if (!result.sent && result.reason === "not-configured") return;
  if (!result.sent) note(`alert email failed${result.detail ? `: ${result.detail}` : ""}`);
  state.alertedEpisodes = [...alerted, key].slice(-ALERTED_EPISODES_LIMIT);
}

const toMs = (raw) => {
  const ms = raw ? Date.parse(raw) : Number.NaN;
  return Number.isNaN(ms) ? null : ms;
};

/** Timestamp of a check run, for "is this result from the current attempt?" */
function resultTime(run) {
  return toMs(run.startedAt ?? run.completedAt ?? null);
}

/** Newest GitHub-side timestamp among check runs (ms), null when none. */
function newestResultTime(runs) {
  let newest = null;
  for (const run of runs) {
    for (const raw of [run.startedAt, run.completedAt]) {
      const ms = toMs(raw);
      if (ms !== null && (newest === null || ms > newest)) newest = ms;
    }
  }
  return newest;
}

function prGreenCheckState(runs, name) {
  const matching = (runs ?? []).filter((run) => run.name === name);
  if (!matching.length) return null;
  const latest = matching.reduce((a, b) => (b.id > a.id ? b : a));
  if (latest.status !== "completed") return "pending";
  if (latest.conclusion === "success") return "success";
  if (FAILED_CONCLUSIONS.has(latest.conclusion)) return "failure";
  return "pending";
}

/** Most candidates one chain holds (config.parallel.stacked), the candidate in flight included. */
const MAX_STACK_DEPTH = 4;

/** The number of batch id "b<n>", -1 for any other id. */
function batchNumber(batchId) {
  const match = /^b(\d{1,12})$/.exec(String(batchId ?? ""));
  return match ? Number(match[1]) : -1;
}

/** True when one of `prs` is among the PR numbers `numbers`. */
function overlapsPrs(numbers, prs) {
  return prs.some((pr) => numbers.includes(pr.n));
}

/** `bisect` with redProof `proof` (config.parallel.elimination), without one when null. */
function withRedProof(bisect, proof) {
  const copy = { ...bisect };
  if (proof) copy.redProof = proof;
  else delete copy.redProof;
  return copy;
}

/** `bisect` without its knownRed mark (a composed segment is no longer known red). */
function withoutKnownRed(bisect) {
  if (!bisect || bisect.knownRed === undefined) return bisect;
  const copy = { ...bisect };
  delete copy.knownRed;
  return copy;
}

class Tick {
  /**
   * @param {TickDeps} deps
   * @param {{sha?: string|null, actor?: string|null, triggeringActor?: string|null}} [bless]
   *   the commit, the dispatcher (GITHUB_ACTOR) and the triggering actor (GITHUB_TRIGGERING_ACTOR)
   *   of a bless (action "bless" only)
   */
  constructor(deps, base, action, reason, bless = {}) {
    this.deps = deps;
    this.base = base;
    this.action = action;
    this.reason = reason;
    this.bless = bless;
    this.dryRun = action === "dry-run";
    this.config = deps.config;
    /** Anything but live observes only: nothing lands, nothing is written on a pull request. */
    this.shadow = this.config.mode !== "live";
    this.violations = [];
    this.gh = this.dryRun ? readOnlyGitHub(deps.gh, this.violations) : deps.gh;
    /** Rate-limited responses before this tick: one more makes readSnapshots read in series. */
    this.rateLimitHitsAtStart = this.rateLimitHits();
    /** landing.actor "owner": the landing itself runs with the owner's token, the rest with the App's. */
    this.ownerLands = this.config.landing?.actor === "owner";
    const landGh = this.ownerLands ? (deps.landGh ?? null) : null;
    /** Client of the squash-api landing (the App's own client unless the owner lands). */
    this.landGh = !this.ownerLands
      ? this.gh
      : landGh && this.dryRun
        ? readOnlyGitHub(landGh, this.violations)
        : landGh;
    this.landGit = null;
    /**
     * The client of the human-visible writes: the App's own (config.voice "app"), or the owner
     * voice (voice.mjs), whose fallbacks to the App's token are recorded by voiceFallback.
     */
    this.voice =
      this.config.voice === "owner"
        ? createOwnerVoice({
            app: this.gh,
            owner: deps.voiceGh
              ? this.dryRun
                ? readOnlyGitHub(deps.voiceGh, this.violations)
                : deps.voiceGh
              : null,
            ownerLogin: deps.ownerLogin ?? null,
            onFallback: (cause, what) => this.voiceFallback(cause, what),
          })
        : this.gh;
    /** True once this tick recorded a fallback of the owner voice (voiceFallback). */
    this.voiceFellBack = false;
    this.m = { ...DEFAULT_MODULES, ...(deps.modules ?? {}) };
    this.decisions = [];
    this.episodeEmails = [];
    /** PRs whose queue label this tick removed (GitHub may still list them for a while). */
    this.touched = new Set();
    /** Conflicts GitHub reported that this tick checked with git (confirmConflict). */
    this.conflictChecks = 0;
    /** The base tip confirmConflict read this tick (once, at its first reported conflict). */
    this.conflictTip = null;
    this.git = null;
    /** Scratch repository of the landing diffs (landingDiffFiles), created on first use */
    this.landingDiffGit = null;
    /** Newest GitHub timestamp among the results of the in-flight attempt read this tick. */
    this.inFlightObservedMs = null;
    /**
     * Check run id → the names of the failed steps of its job, for every real job the tick
     * listed (pushCheckRuns): what tells a job that failed on its own command from one that
     * failed while it was being prepared (classify.deterministicFailures).
     */
    this.failedSteps = new Map();
    /**
     * The deterministic checks onRed read for the red candidate it classified this tick
     * ({ref, checks}): onPrRed turns them into the bisection's redProof (config.parallel.elimination).
     */
    this.redDeterministic = null;
    this.redAfterRerun = null;
    this.redConfirmed = null;
    /**
     * Candidate refs with a push run that concluded a later attempt (a re-run, whoever asked
     * for it), as the tick listed them (pushCheckRuns): the verdict read this tick is after a
     * re-run even when no `inFlight.rerun` record says so (verdictAfterRerun).
     */
    this.rerunConcluded = new Set();
    /**
     * Candidate refs with at least one push run, every one of them completed, as the tick listed
     * them (pushCheckRuns): what lets a preflight whose listed job never got a check run end
     * without a verdict instead of waiting (preflight.preflightVerdict, `runsCompleted`).
     */
    this.pushesCompleted = new Set();
    /**
     * True once a step of the pre-admission threw in this tick (preflightStep): the feature is
     * off for the rest of the tick, the eligibility rule included (fail open).
     */
    this.preflightFailed = false;
    /** PRs whose preflight this tick read as red: leanSnapshot reads them (their label goes). */
    this.preflightReds = new Set();
    /**
     * For the log line of a lean tick (noteLeanPreflights), and for nothing else: the PRs this
     * tick read for a free slot (null: no lean tick, or nothing could start), and the PRs whose
     * run it started.
     */
    this.preflightSlotReads = null;
    this.preflightStarted = [];
    /**
     * What this tick itself decided about a PR head while the pre-admission was on: PR number →
     * head, for the PRs it landed (afterLanded) and for the ones it blamed (dequeueCulprit). A red
     * read later in the same tick is compared with these (preflightRed): at the landing or the
     * blame its entry was still testing, so the hooks counted nothing.
     */
    this.preflightOutcomes = { falseRed: new Map(), caught: new Map() };
    /** The base tip readPreflights read for the expiry of a green verdict (once, when needed). */
    this.preflightTipSha = undefined;
    /**
     * Workflow run id → what this tick read of it by id (pushRunsOf): its event, branch and SHA,
     * which never change, or null when GitHub has no such run. A run already known to be no
     * push run of a given ref and SHA is not read again in the same tick.
     */
    this.runIdentities = new Map();
    /** PR number → {head, files} of every PR this tick read (snapshotPull): attachSuspects. */
    this.pullFiles = new Map();
    /** PR number → its "Depends-On" numbers, as read this tick (config.dependsOn only). */
    this.dependsOnRead = new Map();
    /** The red candidate whose suspects attachSuspects computes this tick (requestSuspects). */
    this.suspectRequest = null;
    this.freezeCache = null;
    this.repoWeb = String(deps.remoteUrl ?? "").startsWith("http")
      ? String(deps.remoteUrl).replace(/\.git$/, "")
      : `https://github.com/${deps.repository}`;
    /** @type {QueueState} */
    this.s = null;
    /** @type {{state: QueueState, version: string|null}|null} the stored document (run) */
    this.loaded = null;
    /** In-flight batch at the landing stage whose land status may stand (withdrawAbandoned). */
    this.landing = null;
    /** batchId of the batch this tick landed (its land status stays). */
    this.landedBatch = null;
    this.discardedBatch = false;
    /** batchId of the batch this tick stored at the landing stage itself (markLanding). */
    this.attemptedBatch = null;
    /** The landing record (this.landing) withdrawAbandoned already handled this tick. */
    this.withdrawnLanding = null;
    /** True once this tick read the base tip for the stored landing batch (recordEarlierLanding). */
    this.tipChecked = false;
    /**
     * Withdrawals GitHub refused this tick ({sha, batchId, candidateSha, why, at}, in order), and
     * SHAs whose stored withdrawal retryWithdrawals settled: a tick that throws saves neither, so
     * main()'s failure path records them (failedTickRecord, amendFailedTick).
     */
    this.refused = [];
    this.retired = [];
    /** Refusals that found landWithdrawals full, {…, list} (recordIfFull). */
    this.fullRefusals = [];
    /** {ref, result} of this tick's queue-refs protection read (queueRefsProtection). */
    this.queueRefs = null;
    /** True while recordEarlierLanding records a landing (afterSegmentGreen defers). */
    this.deferSegments = false;
    /** {bisect, onto} of the next bisection segment to compose (composeDeferredSegments). */
    this.deferredBisect = null;
    /**
     * True once this tick made another candidate of the chain the candidate in flight (a link
     * promoted, promoteStack, or landed with the batch below it, landOverInfra): the one tick
     * with a candidate in flight whose snapshot reads every labeled PR to grow the chain.
     */
    this.promoted = false;
    /** True once this tick promoted a link already red: nothing is stacked on it (chainCanGrow). */
    this.promotedRed = false;
  }

  now() {
    return this.deps.now();
  }

  note(message) {
    const line = this.dryRun ? `[dry-run] ${message}` : message;
    this.decisions.push(line);
    this.deps.log?.(`[omni-queue ${this.base}] ${line}`);
  }

  /**
   * Record one history event. A structured field whose value validateState would refuse is left
   * out (contracts.validEventFields) and said in the log: an event must never make the save that
   * stores it fail, whatever a stored record (edited by hand, or corrupted) handed its emitter.
   * Returns the event as stored (attachSuspects adds its field to a checks-red one later).
   */
  event(type, fields = {}) {
    const url = fields.url ?? this.deps.runUrl ?? undefined;
    const asked = stripUndefined({ at: this.now(), type, ...fields, url });
    const kept = validEventFields(asked);
    const dropped = Object.keys(asked).filter((key) => !Object.hasOwn(kept, key));
    if (dropped.length) this.note(`${type}: ${dropped.join(", ")} left out (invalid value)`);
    this.s = isPreflightEvent(kept)
      ? appendPreflightEvent(this.s, kept)
      : appendEvent(this.s, kept);
    return kept;
  }

  checksUrl(sha) {
    return `${this.repoWeb}/commit/${sha}/checks`;
  }

  // ─────────────────────────── side effects (all skipped in dry-run) ───────────────────────────

  gitRepo() {
    if (!this.git) {
      this.git = this.deps.gitFor(this.deps.repoDir);
      this.m.compose.prepareRepo({
        git: this.git,
        remoteUrl: this.deps.remoteUrl,
        ...(this.deps.fetchFilter !== undefined ? { filter: this.deps.fetchFilter } : {}),
      });
    }
    return this.git;
  }

  /**
   * Git of the landing push: the same scratch repository (prepared and fetched into with the
   * App's token), run with the owner's token when landing.actor is "owner".
   */
  landGitRepo() {
    const git = this.gitRepo();
    if (!this.ownerLands) return git;
    if (!this.landGit) this.landGit = this.deps.landGitFor(this.deps.repoDir);
    return this.landGit;
  }

  /**
   * Make sure commit `sha` is in the scratch repository (a fresh one every tick). Tries each
   * remote branch of `refs` (one holding `sha` or a descendant of it), then the SHA itself, so a
   * candidate ref deleted by a lost state save or by hand never wedges the queue.
   * @returns {boolean} false when the object could not be fetched from anywhere
   */
  fetchObject(sha, refs = []) {
    const git = this.gitRepo();
    const present = () =>
      git.run(["cat-file", "-e", `${sha}^{commit}`], { allowFail: true }).code === 0;
    if (present()) return true;
    const sources = [...new Set((refs ?? []).filter(Boolean))].map((ref) => `refs/heads/${ref}`);
    sources.push(sha);
    for (const source of sources) {
      const fetched = git.run(
        [
          "fetch",
          "--no-tags",
          "--no-write-fetch-head",
          "origin",
          `+${source}:${INFLIGHT_LOCAL_REF}`,
        ],
        { allowFail: true }
      );
      if (fetched.code === 0 && present()) return true;
      this.note(`fetch of ${source} did not bring ${head12(sha)}`);
    }
    return false;
  }

  /**
   * The diff from `mergeBase` (of the base tip and the head) to the head of PR `pull`, read with
   * git (compose.landingDiffFiles) in a scratch repository of its own next to the compose one
   * (landing-diff.git): its commits are fetched shallow, which the compose repository must never
   * be. Created on first use, prepared like the compose repository (partial clone).
   */
  landingDiffFiles(pull, mergeBase, headSha) {
    if (!this.landingDiffGit) {
      const dir = join(dirname(this.deps.repoDir), "landing-diff.git");
      const git = this.deps.gitFor(dir);
      this.m.compose.prepareRepo({
        git,
        remoteUrl: this.deps.remoteUrl,
        ...(this.deps.fetchFilter !== undefined ? { filter: this.deps.fetchFilter } : {}),
      });
      this.landingDiffGit = git;
    }
    return this.m.compose.landingDiffFiles({
      git: this.landingDiffGit,
      mergeBase,
      headSha,
      sources: [`refs/pull/${pull.number}/head`],
    });
  }

  /** Open issue left by a tree divergence on this base, if any (survives a lost state save). */
  async openDivergenceIssue() {
    const title = divergenceTitle(this.base);
    const issues = await this.gh.listIssues({ labels: [DASHBOARD_LABEL], state: "open" });
    return issues.find((issue) => issue.title === title) ?? null;
  }

  async freezeIssues() {
    if (!this.freezeCache) {
      const issues = await this.gh.listIssues({ labels: [FREEZE_LABEL], state: "open" });
      this.freezeCache = issues.map((i) => ({
        number: i.number,
        title: i.title,
        body: i.body ?? "",
      }));
    }
    return this.freezeCache;
  }

  /** Candidate refs a state document keeps alive (in-flight candidate + parked red batch). */
  refsOf(f) {
    const refs = new Set();
    if (!f) return refs;
    refs.add(f.candidateRef);
    const parked = f.pendingRed ? this.parkedRef(f.pendingRed) : null;
    if (parked) refs.add(parked);
    return refs;
  }

  /**
   * Every candidate ref `state` names: the in-flight candidate and its parked red (refsOf), the
   * probes of a parallel round and the abandoned candidates whose runs are not cancelled yet.
   */
  stateRefs(state) {
    const refs = this.refsOf(state?.inFlight);
    for (const probe of state?.round?.probes ?? []) refs.add(probe.candidateRef);
    for (const gone of state?.abandoned ?? []) refs.add(gone.candidateRef);
    for (const link of state?.stack ?? []) refs.add(link.candidateRef);
    // The pre-admission: only an entry still `testing` has a run to read. The ref of a decided
    // entry (it may still name one) is a stray for cleanupRefs.
    for (const entry of Object.values(state?.preflight ?? {})) {
      if (entry?.status === "testing" && this.isPreflightRun(entry)) refs.add(entry.candidateRef);
    }
    return refs;
  }

  parkedRef(parked) {
    try {
      return candidateRef(this.base, parked.batchId, parked.candidateSha);
    } catch {
      return null; // malformed parked batch: no ref to keep or read
    }
  }

  /** History already holds an event matching `predicate` (dedupe of repeated observations). */
  hasEvent(predicate) {
    return this.s.history.some(predicate);
  }

  /**
   * Comment on an issue the queue owns (base-red notice, divergence, dashboard): written in every
   * mode, with the configured voice (this.voice).
   */
  async comment(n, key, body) {
    if (this.dryRun) return this.note(`would comment on #${n} (${key})`);
    await this.voice.commentOnce(n, key, body);
  }

  /**
   * The owner voice wrote `what` with the App's token for `cause` (voice.mjs: no owner token, or
   * GitHub refused it). Every fallback is a note; the first of the tick is also an `error` event,
   * unless the newest such event already says exactly this (a token missing for days must not
   * add an event, and with it a dashboard change and one more fallback, on every tick).
   */
  voiceFallback(cause, what) {
    this.note(voiceFallbackNote(what, cause));
    if (this.voiceFellBack || !this.s) return;
    this.voiceFellBack = true;
    const detail = voiceFallbackDetail(cause);
    const last = this.s.history.findLast(
      (e) => e.type === "error" && String(e.detail ?? "").startsWith(VOICE_FALLBACK_PREFIX)
    );
    if (last?.detail !== detail) this.event("error", { detail });
  }

  /** Comment on a PULL REQUEST: never in shadow mode. */
  async commentPr(n, key, body) {
    if (this.shadow) return this.note(`shadow: comment ${key} on #${n} not posted`);
    await this.comment(n, key, body);
  }

  /** Remove a label from a PULL REQUEST: never in shadow mode. */
  async removeLabel(n, label) {
    if (this.shadow) return this.note(`shadow: label "${label}" kept on #${n}`);
    this.touched.add(n);
    if (this.dryRun) return this.note(`would remove label "${label}" from #${n}`);
    await this.voice.removeLabel(n, label);
  }

  /**
   * Shadow mode: live mode would have removed `pr` from the queue (label + comment). Record it
   * and remember the head like a validated one, so it is not batched again until it changes.
   * @param {PrRef} pr
   */
  wouldDequeue(pr, detail, batchId) {
    this.s.shadow.processed[String(pr.n)] = pr.head;
    this.event("would-dequeue", { batchId, prs: [pr.n], sha: pr.head, detail });
    this.note(`shadow: #${pr.n} would be dequeued (${detail}); label kept, no comment`);
  }

  /**
   * Push `sha` to the NEW candidate ref `ref` (never forced). `sources` = remote branches that may
   * hold the object when this tick did not compose it (infra retry, base-check).
   * @returns {Promise<"pushed"|"existed"|"lost">} existed = a previous tick (whose state save was
   *   lost) already pushed it; lost = the object is gone from origin
   */
  async pushRef(sha, ref, sources = null) {
    if (this.dryRun) {
      this.note(`would push ${head12(sha)} to ${ref}`);
      return "pushed";
    }
    const existing = await this.gh.getBranchSha(ref);
    if (existing === sha) {
      this.note(`${ref} already points at ${head12(sha)}: not pushed again`);
      return "existed";
    }
    if (existing) {
      throw new Error(`${ref} exists at ${head12(existing)}, not ${head12(sha)}: never forced`);
    }
    const git = this.gitRepo();
    if (sources && !this.fetchObject(sha, sources)) return "lost";
    this.m.compose.pushCandidate({ git, sha, ref });
    return "pushed";
  }

  async deleteRef(ref) {
    if (this.dryRun) return this.note(`would delete ${ref}`);
    await this.gh.deleteBranch(ref);
  }

  // ─────────────────────────── main sequence ───────────────────────────

  async run() {
    if (this.action === "bless") return this.runBless();
    const { store } = this.deps;
    const { state, version, dropped = [] } = await store.load(this.base);
    this.s = structuredClone(state);
    for (const field of dropped) {
      this.note(`stored ${field} dropped: it no longer holds with the rest of the state`);
    }
    /** The stored document and its CAS version (markLanding saves once mid-tick). */
    this.loaded = { state, version };
    // A batch stored at the landing stage may carry the land status: the tick that blessed it
    // may have died before its final save (see markLanding / withdrawAbandoned).
    this.landing = state.inFlight?.stage === "landing" ? structuredClone(state.inFlight) : null;
    // Refs of the stored in-flight work stay on origin until the save that supersedes them
    // succeeds: if this save loses the CAS race, the redo still finds them.
    const loadedRefs = this.stateRefs(state);
    let result;
    try {
      result = await this.runLoaded(loadedRefs);
    } catch (error) {
      await this.settleFailure(error);
      throw error;
    }
    return result;
  }

  /** run() once the state is loaded: everything a failing tick hands to settleFailure. */
  async runLoaded(loadedRefs) {
    // First: a batch stored at the landing stage whose candidate is already the base tip landed
    // (its tick lost the save). Recorded before anything withdraws or turns it into anything else.
    await this.recordEarlierLanding();
    this.handleAction();
    // A base-red pause never stands together with overflow entries (a hand-edited state): it
    // becomes the full-list pause before anything could lift it or bless its repair lane.
    await this.replaceBaseRedForOverflow();
    await this.maybeAutoResume();
    // Before the in-flight work: a commit this tick blesses for landing is never un-blessed by a
    // stale withdrawal (markLanding drops the entries of the commits it is about to bless).
    await this.retryWithdrawals();
    // After the retry pass: a resume dispatched once GitHub accepts the App's writes again
    // succeeds when this very tick drains the overflow (resumeRefusal).
    this.applyResume();
    await this.maybeProbePause();
    await this.leaveLandingInShadow();
    // The next segment of a bisection whose segment recordEarlierLanding found landed: composed
    // only now that the action is applied, and never under a pause.
    await this.composeDeferredSegments();
    // Candidates a saved state abandoned (decision 14): their runs are cancelled only now that
    // the save which took them out of the in-flight state went through.
    await this.cancelAbandoned(loadedRefs);

    // A paused base processes nothing, with one exception: under a base-red pause (config.lanes
    // set) the base-repair lane runs, a repair in flight and a new repair batch of one.
    const f = this.s.inFlight;
    if (f && (!this.s.paused || (this.repairOnlyPause() && f.lane === "base-repair"))) {
      await this.processInFlight();
      // A batch that left flight for any other outcome breaks both runs of discards.
      if (!this.discardedBatch && this.s.inFlight?.batchId !== f.batchId) {
        delete this.s.batchDiscard;
      }
    } else if (f) {
      // A paused base never keeps a batch at the landing stage (a base-repair batch blessed under
      // a base-red pause whose lane no longer runs, say): back to testing, its status withdrawn
      // by this tick, as a manual pause does.
      this.leaveLandingStage(f);
      this.note(`paused: in-flight ${f.batchId} left as is`);
    }
    // A parallel bisection round (config.parallel): never together with an in-flight candidate.
    if (this.s.round && !this.s.paused) await this.processRound();
    else if (this.s.round) this.note(`paused: round of ${this.s.round.rootBatchId} left as is`);
    // Now, before anything that can hang until the job's timeout (the snapshot, a composition): a
    // batch this tick loaded at the landing stage and no longer keeps there loses its blessing.
    // The end-of-tick pass below is the same call (once per batch), for what the rest changes.
    await this.withdrawAbandoned();

    // The chain of stacked candidates (config.parallel.stacked) follows the verdict above.
    // Under a pause too: a pause that took the candidate in flight away (base-red) abandons it.
    if (this.s.stack?.length) await this.settleStack();
    // The pre-admission (config.preflight): the verdicts read here decide eligibility in this
    // same tick. Under a pause too: nothing new starts there, but what runs is still read.
    if (!this.observesPreflights) await this.readPreflights();
    const queue = await this.snapshotQueue();
    await this.attachSuspects();
    const idle = !this.s.inFlight && !this.s.round;
    if (!this.s.paused && idle) await this.startBatch(queue);
    else if (this.repairOnlyPause() && idle) {
      await this.startBatch(queue, { repairOnly: true });
    } else if (this.s.paused) this.note(`paused (${this.s.paused.reason}): nothing composed`);

    if (!this.s.paused) await this.extendStack(queue);
    // The pre-admission (config.preflight): a PR this tick put in a candidate no longer waits
    // for a slot, and a lane PR's candidate is its verdict.
    if (!this.observesPreflights) this.dropIdlePreflights();
    this.keepChainsConsistent();
    await this.withdrawAbandoned();
    await this.recordIfFull();
    if (this.preflightMode() === true) {
      await this.readPreflightSlots(queue);
      await this.startPreflights(queue);
    }
    if (!this.observesPreflights) this.guardPreflightState();
    await this.cleanupRefs(loadedRefs);
    this.endFreezeHold();
    // A partial snapshot (leanSnapshot) lists only the batch: the dashboard keeps its queue table.
    const entries = queue.partial ? null : queue.entries;
    const undelivered = this.trackHealth(entries);
    const dashboard = await this.updateDashboard(entries, { keepQueue: queue.partial });
    if (undelivered) await this.alertStalled(dashboard, undelivered);

    if (this.violations.length) {
      throw new Error(`dry-run attempted GitHub writes: ${this.violations.join(", ")}`);
    }
    if (!this.dryRun) {
      const link = dashboard ? `${this.repoWeb}/issues/${dashboard}` : this.deps.runUrl;
      for (const episode of this.episodeEmails) {
        await deliverEpisodeEmail(this.deps, this.s, episode, link, (line) => this.note(line));
      }
      await this.saveState(this.loaded.state, this.loaded.version);
    }
    await this.deleteSuperseded(loadedRefs);
    return { base: this.base, decisions: this.decisions, state: this.s };
  }

  /** Save the tick's state with compare-and-swap, unless there is nothing to write. */
  async saveState(loaded, version) {
    if (!this.saveNeeded(loaded, version)) {
      this.note(`state unchanged: not saved (heartbeat every ${STATE_HEARTBEAT_MINUTES} min)`);
      return;
    }
    const message = `omni-queue: tick ${this.base}`;
    const result = await this.saveOrdinaryState(loaded, version, message);
    if (!result.ok) {
      throw new StateConflictError(`state of ${this.base} changed during the tick`);
    }
    if (result.state) this.s = result.state;
    this.loaded = { state: this.s, version: result.version };
  }

  /** Keep a concurrent shadow observation without replaying any ordinary queue decisions. */
  async saveOrdinaryState(loaded, version, message) {
    const { store } = this.deps;
    const result = await store.save(this.base, this.s, version, message);
    if (result.ok || !this.observesPreflights) return result;
    const latest = await store.load(this.base);
    if (latest.version === version) return result;
    const split = ({ preflight, preflightStats, preflightEvents, ...ordinary }) => {
      const refs = ordinary.abandoned?.filter((entry) => this.isPreflightRun(entry)) ?? [];
      if (refs.length) {
        ordinary.abandoned = ordinary.abandoned.filter((entry) => !this.isPreflightRun(entry));
        if (!ordinary.abandoned.length) delete ordinary.abandoned;
      }
      return { ordinary, observations: { preflight, preflightStats, preflightEvents }, refs };
    };
    const { ordinary, observations, refs } = split(latest.state);
    if (JSON.stringify(ordinary) !== JSON.stringify(split(loaded).ordinary)) return result;
    const pending = split(this.s).ordinary;
    const abandoned = [...(pending.abandoned ?? []), ...refs].slice(-ABANDONED_LIMIT);
    const merged = {
      ...pending,
      ...stripUndefined(observations),
      ...(abandoned.length ? { abandoned } : {}),
    };
    return store.save(this.base, merged, latest.version, message);
  }

  async runOffPreflightCleanup() {
    const { state, version } = await this.deps.store.load(this.base);
    this.s = structuredClone(state);
    this.loaded = { state, version };
    const refs = this.stateRefs(state);
    this.turnPreflightsOff();
    // Save the retirements first, so a failed cancel or delete is retried by the next tick.
    await this.saveState(state, version);
    this.s = structuredClone(this.loaded.state);
    await this.cancelAbandoned(refs);
    if (withoutStamp(this.loaded.state) !== withoutStamp(this.s)) {
      await this.saveState(this.loaded.state, this.loaded.version);
    }
    return { base: this.base, decisions: this.decisions, state: this.s };
  }

  /** Observe a fresh snapshot in the separate job; this never runs queue decisions. */
  async runShadowPreflights(pulls, refs) {
    const { store, shadowSaveStore = store } = this.deps;
    const { state, version, dropped } = await store.load(this.base);
    this.shadowPhase = true;
    this.s = structuredClone(state);
    let limited = false;
    try {
      await this.observeQueueOutcomes();
      await this.readPreflights();
      this.prunePreflights(pulls);
      await this.cleanupPreflightRefs(refs);
      if (!this.preflightFailed) {
        const queue = {
          pulls,
          partial: true,
          judged: [],
          ctx: { config: this.config, now: this.now() },
        };
        const batchId = this.s.inFlight?.batchId;
        const newBatch = Boolean(batchId && batchId !== this.s.preflightStats?.shadowBatchId);
        await this.readPreflightSlots(queue, { newBatch });
        await this.startPreflights(queue);
        if (newBatch && this.s.preflightStats) this.s.preflightStats.shadowBatchId = batchId;
      }
    } catch (error) {
      limited = error?.rateLimited === true;
      this.note(`preflight: shadow phase stopped (${error.message})`);
    }
    this.guardPreflightState();
    // A stopped client sends no more work. Use one bounded attempt to save completed observations.
    // A normalized legacy stack must only be rewritten by the ordinary engine.
    if (
      !dropped?.length &&
      (!limited || version !== null) &&
      withoutStamp(state) !== withoutStamp(this.s)
    ) {
      try {
        const writer = limited ? shadowSaveStore : store;
        const result = await writer.save(
          this.base,
          this.s,
          version,
          `omni-queue: preflight ${this.base}`,
          {
            preserveUpdatedAt: true,
          }
        );
        if (!result.ok)
          throw new StateConflictError(`state of ${this.base} changed during preflight`);
        this.s = result.state ?? this.s;
      } catch (error) {
        limited ||= error?.rateLimited === true;
        this.s = state;
        this.note(`preflight: shadow save dropped (${error.message})`);
      }
    } else {
      this.s = state;
    }
    return { base: this.base, decisions: this.decisions, state: this.s, limited };
  }

  /**
   * False when the tick left the stored document exactly as it loaded it (`updatedAt` aside)
   * and the last save is younger than STATE_HEARTBEAT_MINUTES: nothing to write.
   *
   * Skipping the save is safe for the compare-and-swap and for the refs:
   *  - the CAS protects a write from overwriting a concurrent one. A tick with nothing to write
   *    cannot lose an update, and the version it loaded is discarded with it: the next tick
   *    loads its own;
   *  - what an unchanged tick does on GitHub (dashboard, eligibility comments, stray-ref
   *    cleanup) happens BEFORE the save in every tick and is not recorded in the state, so a
   *    save never guarded it; a concurrent change is seen by the next tick instead of by a redo;
   *  - deleteSuperseded removes the loaded in-flight refs the new state no longer names. With
   *    an identical document those two sets are equal, so it deletes nothing: no ref ever goes
   *    away on the strength of a save that did not happen.
   * A missing document (version null) is always written, and so is anything whose age cannot
   * be read (invalid or future `updatedAt`).
   * @param {QueueState} loaded   the document store.load returned
   * @param {string|null} version its CAS version (null = no document yet)
   */
  saveNeeded(loaded, version) {
    if (version === null || version === undefined) return true;
    if (withoutStamp(loaded) !== withoutStamp(this.s)) return true;
    const age = Date.parse(this.now()) - Date.parse(loaded.updatedAt);
    return !(age >= 0 && age < STATE_HEARTBEAT_MINUTES * 60_000);
  }

  /**
   * A bless tick: validate the request, write landing.statusContext on the commit, record
   * `manual-bless`, save. Every refusal throws BlessRefusedError before any write.
   */
  async runBless() {
    const { sha, actor, triggeringActor } = this.bless;
    const reason = String(this.reason ?? "")
      .replace(/\s+/g, " ")
      .trim();
    const refuse = (why) => {
      throw new BlessRefusedError(`bless refused: ${why}`);
    };
    // A re-run keeps the original dispatcher's inputs (sha, reason) and changes only the
    // triggering actor: both must be approvers, and neither stands in for a missing other.
    const login = String(actor ?? "").trim();
    const trigger = String(triggeringActor ?? "").trim();
    if (!login) refuse("no actor (GITHUB_ACTOR) to check");
    if (!trigger) refuse("no triggering actor (GITHUB_TRIGGERING_ACTOR) to check");
    const approvers = new Set(this.config.approvers.map((a) => a.toLowerCase()));
    for (const who of [login, trigger]) {
      if (!approvers.has(who.toLowerCase()))
        refuse(`@${who} is not an approver (config.approvers)`);
    }
    const by =
      login.toLowerCase() === trigger.toLowerCase()
        ? `@${login}`
        : `@${login} (re-run by @${trigger})`;
    if (!isSha(sha)) refuse(`${JSON.stringify(String(sha ?? ""))} is not a full 40-hex commit SHA`);
    if (!reason) refuse("a reason is required");
    let commit;
    try {
      commit = await this.gh.getCommit(sha);
    } catch (error) {
      refuse(`commit ${head12(sha)} could not be read from the repository (${error.message})`);
    }
    if (commit?.sha !== sha) refuse(`commit ${head12(sha)} is not in the repository`);

    const { state, version } = await this.deps.store.load(this.base);
    this.s = structuredClone(state);
    const { statusContext } = this.config.landing;
    await this.gh.createCommitStatus(sha, {
      state: "success",
      context: statusContext,
      description: `manual bless by ${by}: ${reason}`.slice(0, STATUS_DESCRIPTION_MAX),
      ...(this.deps.runUrl ? { targetUrl: this.deps.runUrl } : {}),
    });
    this.event("manual-bless", { sha, detail: `by ${by}: ${reason}`.slice(0, 500) });
    this.note(`blessed ${head12(sha)} (${statusContext}) for ${by}: ${reason}`);
    // An approver blesses this commit on purpose: a stored withdrawal of it (retryWithdrawals)
    // would otherwise turn this blessing into failure on the next tick.
    this.dropWithdrawals([sha]);
    await this.saveState(state, version);
    return { base: this.base, decisions: this.decisions, state: this.s };
  }

  handleAction() {
    if (this.action === "pause") {
      const detail = operatorReason(this.reason) || "paused manually";
      this.setPaused({
        reason: "manual",
        since: this.now(),
        baseSha: null,
        detail,
        issue: null,
      });
      this.event("paused", { detail });
      this.note(`paused manually: ${detail}`);
      // The operator's fresh start (as for the landing count below).
      delete this.s.landingsWithoutVerdict;
      // Withdrawn by withdrawAbandoned; blessed again only when it lands after the resume. An
      // operator's pause starts the landing count again (as the resume does).
      if (this.s.inFlight) this.leaveLandingStage(this.s.inFlight, { resetCount: true });
    }
  }

  /**
   * The `resume` action, decided after this tick's retry pass (runLoaded): nothing when the queue
   * is not paused or the pause is not the one the CLI saw (RESUME_EXPECT_PREFIX); refused while
   * state.landWithdrawalsOverflow holds entries (contracts.resumeRefusal, the rule the CLI and the
   * dashboard share): the pause stays exactly as it was and one `error` event says why and how to
   * get out. Otherwise the pause is lifted and the landing count of the batch in flight starts
   * again (the operator's fresh start).
   */
  applyResume() {
    if (this.action !== "resume") return;
    if (!this.s.paused) return this.note("resume: the queue was not paused");
    const reason = String(this.reason ?? "");
    if (reason.startsWith(RESUME_EXPECT_PREFIX)) {
      // A resume from the CLI names the pause it saw (contracts.RESUME_EXPECT_PREFIX).
      const expected = reason.slice(RESUME_EXPECT_PREFIX.length);
      if (this.s.paused.since !== expected) {
        return this.note(
          `resume ignored: it targeted the pause of ${expected}, ` +
            `the queue is paused (${this.s.paused.reason}) since ${this.s.paused.since}`
        );
      }
    }
    const refusal = resumeRefusal(this.s);
    if (refusal) {
      this.event("error", { detail: refusal.slice(0, 500) });
      return this.note(refusal);
    }
    const previous = this.s.paused.reason;
    // The commits kept nowhere this pause names leave the state with it: the resumed event names
    // them (resumedDetail), so the earlier `error` event's "named in paused.detail" has a trace.
    const cleared = keptNowhereCommits(this.s.paused.detail);
    this.s.paused = null;
    delete this.s.landingsWithoutVerdict;
    delete this.s.batchDiscard;
    delete this.s.autoPauseEpisodes;
    // The operator's fresh start: the landing count of the batch in flight starts again.
    if (this.s.inFlight) this.leaveLandingStage(this.s.inFlight, { resetCount: true });
    this.event("resumed", {
      detail: resumedDetail(
        `manual resume (was ${previous})`,
        cleared,
        this.config.landing.statusContext
      ),
    });
    this.note(`resumed (was ${previous})`);
  }

  /**
   * Set the pause to `paused`, carrying every commit a `Kept nowhere (both lists full)` clause of
   * the current pause names (keptNowhereCommits) into its detail, once each: such a commit is
   * recorded nowhere else for good (recordFullWithdrawals). A commit counts as already named only
   * when such a clause of the new detail names it, never because its SHA appears elsewhere in the
   * text (an operator's reason may quote it). A resume (applyResume, whose `resumed` event names
   * them) or the base-red auto-resume clears the pause instead.
   */
  setPaused(paused, batch = this.s.inFlight?.batchId) {
    this.episodeEmails.push(pauseEmail(this.s.paused, paused, batch));
    const detail = String(paused.detail ?? "");
    const named = new Set(keptNowhereCommits(detail).map((c) => c.sha));
    const carried = keptNowhereCommits(this.s.paused?.detail).filter((c) => !named.has(c.sha));
    this.s.paused = carried.length
      ? { ...paused, detail: `${detail}; ${KEPT_NOWHERE}: ${namedCommits(carried)}` }
      : paused;
  }

  /**
   * Lift a base-red pause when the base tip moved. Its one caller (runLoaded) runs it right after
   * replaceBaseRedForOverflow, which leaves no base-red pause while state.landWithdrawalsOverflow
   * holds entries, and nothing between the two adds an entry: the resume rule needs no check here
   * (the one of afterLanded stays: recordEarlierLanding runs before the replacement).
   */
  async maybeAutoResume() {
    const paused = this.s.paused;
    if (!paused || paused.reason !== "base-red") return;
    const tip = await this.gh.getBranchSha(this.base);
    if (tip && tip !== paused.baseSha) {
      this.s.paused = null;
      this.event("resumed", {
        sha: tip,
        detail: `base moved ${head12(paused.baseSha)} → ${head12(tip)} after a base-red pause`,
      });
      this.note(`base-red pause lifted: base moved to ${head12(tip)}`);
    } else {
      this.note(`base-red pause kept: base still at ${head12(tip)}`);
    }
  }

  async maybeProbePause() {
    const paused = this.s.paused;
    const auto = paused?.auto;
    // A manual resume has already had its chance. Keep a refused or stale action separate from
    // a scheduled tick so the CLI can report the result of the action it dispatched.
    if (!auto || this.action === "resume") return;
    const now = this.now();
    if (Date.parse(now) < Date.parse(auto.nextProbeAt)) {
      this.note(`auto: ${auto.probe} waiting until ${auto.nextProbeAt}`);
      return;
    }
    let passed = false;
    try {
      if (!resumeBlockers(this.s)) passed = await this.probePause(paused);
    } catch {
      // An unavailable read is not evidence of recovery. Keep the pause and try again later.
      this.note(`auto: ${auto.probe} could not complete its read`);
    }
    if (!passed) {
      paused.auto = scheduleProbe(auto.probe, auto.attempts + 1, now);
      this.note(`auto: ${auto.probe} still blocked; next check ${paused.auto.nextProbeAt}`);
      return;
    }

    this.s.autoPauseEpisodes ??= {};
    this.s.autoPauseEpisodes[paused.retryCause ?? auto.probe] = {
      since: paused.since,
      attempts: auto.attempts,
    };
    this.s.paused = null;
    const detail = `auto: ${auto.probe} (was ${paused.reason})`;
    this.event("resumed", {
      detail: resumedDetail(
        detail,
        keptNowhereCommits(paused.detail),
        this.config.landing.statusContext
      ),
    });
    this.note(detail);
  }

  async probePause(paused) {
    switch (paused.auto.probe) {
      case "retry":
        return true;
      case "land-credential":
        if (!this.landGh) return false;
        await this.landGh.getBranchSha(this.base);
        return true;
      case "land-token-present":
        return this.hasLandingCredential();
      case "queue-refs-protected": {
        // Pauses made by a landing remember the exact branch name. The rules endpoint can
        // evaluate a candidate name after the discarded branch has been deleted.
        const ref = paused.candidateRef ?? candidateRef(this.base, "b0", "0".repeat(40));
        return (await this.queueRefsProtection(ref)).ok;
      }
      case "withdrawals-empty":
        return storedWithdrawalCount(this.s) === 0;
    }
  }

  hasLandingCredential() {
    return !this.ownerLands || Boolean(this.deps.landGitFor && this.landGh);
  }

  /**
   * A base-red pause loaded together with entries in state.landWithdrawalsOverflow (the code never
   * writes both: a full list replaces a base-red pause, recordFullWithdrawals; a hand-edited state
   * can hold them, and the runbook's last resort is a hand edit) becomes the full-list pause, as
   * when the list fills under a base-red pause: reason `error`, one `error` event, one comment on
   * the base-red issue (tellBaseRedReplaced), a batch at the landing stage back to testing (its
   * status withdrawn by this tick). The full-list pause waits for both lists to empty and
   * blocks the base-repair lane while it waits.
   */
  async replaceBaseRedForOverflow() {
    const was = this.s.paused;
    if (was?.reason !== "base-red" || !resumeBlockers(this.s)) return;
    const refusals = this.s.landWithdrawalsOverflow.map((w) => ({
      sha: w.sha,
      batchId: w.batchId,
      list: "landWithdrawalsOverflow",
    }));
    this.s = recordFullWithdrawals(this.s, refusals, {
      at: this.now(),
      url: this.deps.runUrl ?? undefined,
      statusContext: this.config.landing.statusContext,
    });
    this.episodeEmails.push(pauseEmail(was, this.s.paused, this.s.history.at(-1).batchId));
    this.note(this.s.history.at(-1).detail);
    await this.tellBaseRedReplaced(was);
  }

  /**
   * The lift of a base-red pause by a repair landing (afterLanded) honours the resume rule
   * (contracts.resumeBlockers): while state.landWithdrawalsOverflow holds entries the pause stays,
   * and this returns true after one note. It is reached: recordEarlierLanding (the first step of a
   * tick) records a repair whose landing save was lost BEFORE replaceBaseRedForOverflow turns a
   * base-red pause loaded with overflow entries into the full-list pause; without this check the
   * pause would lift there and the replacement would find nothing to replace. No event: the
   * dashboard already shows the pause and the overflow count.
   * @param {string} why what would have lifted the pause
   */
  overflowKeepsBaseRed(why) {
    const blockers = resumeBlockers(this.s);
    if (!blockers) return false;
    this.note(
      `base-red pause kept (${why}): landWithdrawalsOverflow holds ${blockers} ` +
        `${blockers === 1 ? "entry" : "entries"} (the resume rule)`
    );
    return true;
  }

  /**
   * True while the base is paused as `base-red` and config.lanes is set: then the base-repair
   * lane is the only thing the tick processes (run). Every other pause reason, and a base-red
   * pause without lanes, processes nothing.
   */
  repairOnlyPause() {
    return this.s.paused?.reason === "base-red" && Boolean(this.config.lanes);
  }

  // ─────────────────────────── in-flight candidate ───────────────────────────

  /**
   * Check runs on `sha` that the push of candidate ref `ref` produced: the runs of the check
   * suites of the push-event workflow runs of that branch and SHA (pushRunsOf). Every other
   * run on the SHA is not ours and never enters the verdict:
   *  - the base's own push of a base-check SHA, and the other ref of an infra retry;
   *  - a pull request opened on the candidate commit. The SHA is public, so anybody can publish
   *    it in a fork (the suite then has no head_branch) or, with a branch in this repository,
   *    under any name, the candidate ref included; that PR's CI reports on the same SHA, and by
   *    re-pushing or cancelling its author could turn the candidate red, pending or "infra", or
   *    supersede the candidate's own result with a later run of the same name. A check suite
   *    only says which branch, never which event, so the workflow run is what decides.
   * Fail closed: without a ref, or while no push run is found, no check run counts (the verdict
   * stays pending and checks.NO_RUN_TIMEOUT_MINUTES applies).
   * Inside those suites only the check runs of the runs' REAL jobs count
   * (github.listWorkflowRunJobs, every attempt: a re-run's attempt 2 adds jobs to the same suite,
   * and they count). Any token with checks: write (the GITHUB_TOKEN of any workflow run in the
   * repository) can create a check run on the candidate's SHA, which GitHub files in one of its
   * Actions suites AND lists among the jobs of that suite's run (measured 2026-11-19), so being
   * listed proves nothing: contracts.isRealWorkflowJob decides (the job URL form for that run and
   * that job id, and a runner for a success). Every other check run in the suites is no job of
   * the push runs: ignored for the verdict (neither green nor red: absent), and noted once per
   * batch (noteForeignChecks). One job listing per push run of the ref; a listing that fails
   * fails the tick, as any other read here.
   * @param {string} sha
   * @param {string|null} ref
   * @param {string|null} [batchId]  the batch whose candidate this is (the note's key)
   */
  async pushCheckRuns(sha, ref, batchId = null) {
    if (!ref) return [];
    const runs = await this.gh.listCheckRuns(sha);
    if (!runs.length) return [];
    const pushes = await this.pushRunsOf(sha, ref, runs);
    if (pushes.length > 0 && pushes.every((run) => run.status === "completed")) {
      this.pushesCompleted.add(ref);
    }
    const suites = new Set();
    const jobs = new Set();
    for (const run of pushes) {
      if (run.checkSuiteId === null || run.checkSuiteId === undefined) continue;
      suites.add(run.checkSuiteId);
      if (run.runAttempt > 1 && run.status === "completed") this.rerunConcluded.add(ref);
      for (const job of await this.gh.listWorkflowRunJobs(run.id)) {
        // A listed entry is no proof: GitHub lists a check run created through the Checks API
        // among the jobs of the run whose suite holds it. Only a real job of THIS run counts.
        if (!isRealWorkflowJob(job, run.id)) continue;
        jobs.add(job.checkRunId);
        this.failedSteps.set(job.checkRunId, job.failedSteps ?? []);
      }
    }
    const inSuites = runs.filter((run) => suites.has(run.checkSuiteId));
    const foreign = inSuites.filter((run) => !jobs.has(run.id));
    if (foreign.length) this.noteForeignChecks(foreign, sha, batchId);
    return inSuites.filter((run) => jobs.has(run.id));
  }

  /**
   * The push workflow runs of candidate ref `ref` at `sha`, the runs whose suites hold the
   * candidate's verdict (pushCheckRuns) and whose failed jobs are re-run (candidatePushRuns).
   * GET /actions/runs filtered by branch, head_sha or event reads a delayed index: on b176
   * (2026-12-02) it listed none of the candidate's push runs for 30+ minutes while every job was
   * green, the tick said "checks pending" for 22 minutes and, past
   * checks.NO_RUN_TIMEOUT_MINUTES, would have taken the infra path. So the runs named by the
   * SHA's GitHub Actions check runs `checkRuns` (a job's html_url names its run,
   * contracts.workflowRunIdOfJobUrl) are added to that listing, each read by id
   * (github.getWorkflowRun: the run as GitHub holds it now). A check run whose suite reports
   * another branch names no run of `ref`: not read. Whatever its source, a run is kept only when
   * GitHub answers it as a push run of `ref` at `sha` (the filters re-checked: a listing that
   * ignored one, or a check run naming a foreign run, must not widen what is read). The trust
   * model is unchanged: a forged html_url can only name a run GitHub itself returns as a push
   * run of this ref and SHA. A read that fails fails the caller, as the listing does. A run read
   * this tick as no run, or as another event, branch or SHA, is not read again (runIdentities).
   * @param {string} sha
   * @param {string} ref
   * @param {import("./checks.mjs").CheckRun[]} checkRuns  the check runs listed on `sha`
   * @returns {Promise<import("./github.mjs").WorkflowRun[]>} the listed runs first, in order
   */
  async pushRunsOf(sha, ref, checkRuns) {
    const listed = await this.gh.listWorkflowRuns({ branch: ref, headSha: sha, event: "push" });
    const byId = new Map(listed.map((run) => [run.id, run]));
    const ours = (run) => run.event === "push" && run.headBranch === ref && run.headSha === sha;
    const named = new Set();
    for (const checkRun of checkRuns) {
      if (checkRun.headBranch && checkRun.headBranch !== ref) continue;
      const runId = workflowRunIdOfJobUrl(checkRun.htmlUrl);
      if (runId === null || byId.has(runId)) continue;
      // Read this tick already as no run, or as another event, branch or SHA: never ours.
      const known = this.runIdentities.get(runId);
      if (known === null || (known && !ours(known))) continue;
      named.add(runId);
    }
    for (const runId of named) {
      const run = await this.gh.getWorkflowRun(runId);
      this.runIdentities.set(
        runId,
        run ? { event: run.event, headBranch: run.headBranch, headSha: run.headSha } : null
      );
      if (run) byId.set(runId, run);
    }
    return [...byId.values()].filter(ours);
  }

  /**
   * Check runs in the candidate's own suites that are no real job of its push runs (pushCheckRuns,
   * contracts.isRealWorkflowJob), whether GitHub lists them among the runs' jobs or not: one
   * `error` event per batch (per SHA when the batch is unknown) naming each such check and its app
   * on one line, so an operator sees the attempt. Never a verdict.
   */
  noteForeignChecks(foreign, sha, batchId) {
    const told = this.hasEvent(
      (e) =>
        e.type === "error" &&
        String(e.detail ?? "").startsWith(FOREIGN_CHECKS_DETAIL) &&
        (batchId ? e.batchId === batchId : e.sha === sha)
    );
    if (told) return;
    const named = [
      ...new Set(
        foreign.map((run) => `${codeSpan(run.name)} (app ${codeSpan(run.appSlug ?? "?")})`)
      ),
    ].join(", ");
    const detail = `${FOREIGN_CHECKS_DETAIL}: ${named}`.replace(/\s+/g, " ").slice(0, 500);
    this.event("error", { batchId: batchId ?? undefined, sha, detail });
    this.note(detail);
  }

  /**
   * Check runs of `sha` for ONE candidate ref (see pushCheckRuns for which runs are the
   * candidate's). `since` additionally drops runs older than the attempt. Commit statuses are not
   * read: whoever wrote them, they never decide a candidate's verdict (checks.evaluateChecks).
   */
  async readChecks(sha, { since = null, ref = null, batchId = null } = {}) {
    let runs = await this.pushCheckRuns(sha, ref, batchId);
    if (since) {
      // Same SHA tested before (infra retry, or a base-check on the base's own SHA): ignore
      // results that predate this attempt so an old verdict is never re-read as the new one.
      const cutoff = Date.parse(since);
      runs = runs.filter((run) => {
        const at = resultTime(run);
        return at === null || at >= cutoff;
      });
    }
    return runs;
  }

  async evaluate(sha, startedAt, options) {
    const runs = await this.readChecks(sha, options);
    const verdict = this.m.checks.evaluateChecks({
      checkRuns: runs,
      config: this.config,
      startedAt,
      now: this.now(),
    });
    return { verdict, observedMs: newestResultTime(runs), runs };
  }

  async processInFlight() {
    const f = this.s.inFlight;
    const reusedSha = f.attempts > 0 || f.kind === "base-check";
    const { verdict, observedMs, runs } = await this.evaluate(f.candidateSha, f.startedAt, {
      ref: f.candidateRef,
      since: reusedSha ? f.startedAt : null,
      batchId: f.batchId,
    });
    this.inFlightObservedMs = observedMs;
    switch (verdict.verdict) {
      case "pending":
        this.note(`${f.batchId} (${head12(f.candidateSha)}): checks pending`);
        // A batch stored at the landing stage whose checks run again (a re-run): not landable
        // now, so it keeps no blessing while it waits (blessed again when it is green and lands).
        this.leaveLandingStage(f);
        return;
      case "green":
        // config.reuse: kept for recordValidated, once landOrWouldLand verified the composition.
        this.greenRuns = runs;
        return this.onGreen(f, verdict.advisoryFailures ?? []);
      case "red":
        return this.onRed(f, verdict.failures ?? [], verdict.advisoryFailures ?? []);
      case "timeout": {
        // "no-ci-run": GitHub never started CI for the candidate (skip marker, nothing triggered).
        const noRun = verdict.reason === "no-ci-run";
        const detail = noRun
          ? `no CI run for candidate after ${checksModule.NO_RUN_TIMEOUT_MINUTES} min`
          : `no verdict after ${this.config.checksTimeoutMinutes} min`;
        this.event("checks-timeout", {
          batchId: f.batchId,
          prs: prNumbers(f.prs),
          sha: f.candidateSha,
          detail,
        });
        if (f.kind === "base-check" && f.attempts >= this.config.infraRetries) {
          // The base only moves through the queue: pausing here would repeat after every resume
          // (a skip marker on the tip never gets a run). Its parked batch is settled instead.
          this.note(`base-check ${head12(f.baseSha)}: no verdict after its retries (${detail})`);
          return this.settleBaseCheck(f, [], "timeout");
        }
        return this.infraPath(
          f,
          noRun ? detail : `checks timed out after ${this.config.checksTimeoutMinutes} min`
        );
      }
      default:
        throw new Error(`unknown checks verdict: ${verdict.verdict}`);
    }
  }

  recordBaseCheck(baseCheck) {
    this.s.baseChecks = [
      baseCheck,
      ...this.s.baseChecks.filter((b) => b.baseSha !== baseCheck.baseSha),
    ].slice(0, BASE_CHECK_LIMIT);
  }

  async onGreen(f, advisory = []) {
    const seen = this.hasEvent(
      (e) => e.type === "checks-green" && e.batchId === f.batchId && e.sha === f.candidateSha
    );
    if (!seen) {
      // Green only after its failed jobs were re-run: the jobs that failed first were flaky.
      const flaky = f.rerun && f.rerun.ref === f.candidateRef;
      this.event("checks-green", {
        batchId: f.batchId,
        prs: prNumbers(f.prs),
        sha: f.candidateSha,
        detail: withAdvisory(
          flaky ? `green after re-running ${jobList(f.rerun.jobs)} (flaky)` : undefined,
          advisory
        ),
        ...advisoryFields(advisory),
        ...this.verdictAfterRerun(f, flaky ? f.rerun.jobs : null),
      });
    }
    if (f.kind === "base-check") {
      this.recordBaseCheck({
        baseSha: f.baseSha,
        ref: f.candidateRef,
        status: "green",
        startedAt: f.startedAt,
        signatures: [],
      });
      this.s.inFlight = null;
      this.note(`base-check ${head12(f.baseSha)} green: the parked batch is PR-red`);
      const parked = f.pendingRed;
      if (!parked) return;
      const ref = this.parkedRef(parked);
      const failures = await this.failuresOf(parked.candidateSha, f.startedAt, ref, parked.batchId);
      return this.onPrRed({ ...parked, failures, baseSha: f.baseSha, candidateRef: ref });
    }
    return this.landOrWouldLand(f);
  }

  async failuresOf(sha, startedAt, ref, batchId = null) {
    try {
      const { verdict } = await this.evaluate(sha, startedAt, { ref, batchId });
      return verdict.failures ?? [];
    } catch (error) {
      this.note(`could not re-read the failures of ${head12(sha)}: ${error.message}`);
      return [];
    }
  }

  /**
   * Re-read every PR right before landing it (or composing it into a bisection segment) and run
   * the full eligibility rules on fresh data: approval status on the head, block labels,
   * protected approval, release-freeze. Reasons caused by the batch itself are tolerated.
   * Read errors propagate (the tick fails and the next one retries; nothing is dropped blindly).
   * @param {PrRef[]} prs
   * @returns {Promise<{valid: PrRef[], frozen: string|null,
   *   dropped: {pr: PrRef, why: string, code: string, mergedAtHead: boolean}[],
   *   snapshots: Map<number, object>}>}
   *   frozen = the base is under an open release-freeze; mergedAtHead = another path merged the
   *   PR at exactly the head this batch tested; code = why as a code ("already-merged", "closed",
   *   "head-moved", "base-changed", "queue-label-removed", or the eligibility codes as in why);
   *   snapshots = the snapshot read of each PR, by number (the landing protected check reads the
   *   labels, timeline and head statuses it judged)
   */
  async revalidate(prs) {
    const valid = [];
    const dropped = [];
    const snapshots = new Map();
    let frozen = null;
    if (!prs.length) return { valid, dropped, frozen, snapshots };
    const ctx = {
      // The PRs read here were admitted already: the pre-admission rule asks nothing of them.
      config: this.configWithoutPreflightRule(),
      freezeIssues: await this.freezeIssues(),
      state: this.s,
      now: this.now(),
    };
    for (const pr of prs) {
      const snap = await this.snapshotPull(pr.n, { greenCheck: false, readErrorsThrow: true });
      snapshots.set(pr.n, snap);
      let why = null;
      let code = null;
      if (snap.merged) {
        why = "already merged";
        code = "already-merged";
      } else if (snap.state !== "open") {
        why = "closed";
        code = "closed";
      } else if (snap.headSha !== pr.head) {
        why = `head moved to ${head12(snap.headSha)}`;
        code = "head-moved";
      } else if (snap.baseRef !== this.base) {
        // Retargeted mid-CI: eligibility (managed base, freeze) would judge the NEW base.
        why = `base changed to ${snap.baseRef}`;
        code = "base-changed";
      } else if (!snap.labels.includes(this.config.label)) {
        why = "queue label removed";
        code = "queue-label-removed";
      } else {
        const verdict = this.m.eligibility.evaluateEligibility(snap, ctx);
        const tolerated = this.config.localConflictCheck
          ? SELF_REASONS_LOCAL_CONFLICT
          : SELF_REASONS;
        const reasons = (verdict.reasons ?? []).filter((r) => !tolerated.has(r.code));
        const freeze = reasons.find((r) => r.code === "base-frozen");
        if (freeze) frozen = frozen ?? (freeze.detail || "release-freeze open");
        const blocking = reasons.filter((r) => r.code !== "base-frozen");
        if (blocking.length) why = blocking.map((r) => r.code).join(", ");
        code = why;
      }
      if (why) {
        dropped.push({ pr, why, code, mergedAtHead: snap.merged && snap.headSha === pr.head });
      } else valid.push(pr);
    }
    if (this.config.dependsOn && valid.length) {
      // The chains stored at composition, read again: a dependent leaves with its dependency.
      const { kept, left } = await this.recheckDependencies(valid);
      for (const { pr, why, code } of left) dropped.push({ pr, why, code, mergedAtHead: false });
      return { valid: kept, dropped, frozen, snapshots };
    }
    return { valid, dropped, frozen, snapshots };
  }

  /** Shadow bisection: would-land segments are not on the base; keep composing on top of them. */
  shadowStack(bisect, sha, refs) {
    if (this.config.mode !== "shadow" || !bisect?.landed?.length || !sha) return null;
    return { sha, refs: refs ?? [] };
  }

  /**
   * Green batch on a frozen base (Hard Rule #21): keep it in flight, land after the freeze. The
   * record carries the hold (inFlight.freezeHold, its `since` from the first held tick): the
   * health check reports it as waiting, not stalled, while the hold lasts (endFreezeHold).
   */
  holdFrozen(f, detail) {
    const message = `base-frozen: ${detail}; ${f.batchId} waits for the freeze to lift`;
    const seen = this.hasEvent(
      (e) =>
        e.type === "land-rejected" &&
        e.batchId === f.batchId &&
        String(e.detail ?? "").startsWith("base-frozen")
    );
    if (!seen) {
      this.event("land-rejected", {
        batchId: f.batchId,
        prs: prNumbers(f.prs),
        sha: f.candidateSha,
        detail: message,
        held: true, // the candidate stays in flight; the other land-rejected events drop theirs
      });
    }
    this.note(message);
    // A freeze can last days: a batch stored at the landing stage (a tick blessed it and died, or
    // its withdrawal failed) must not stay mergeable by hand into the frozen branch meanwhile.
    this.leaveLandingStage(f);
    const held = this.s.inFlight;
    const open = held.freezeHold && held.freezeHold.endedAt === undefined;
    if (!open) this.s.inFlight = { ...held, freezeHold: { since: this.now() } };
    this.heldFrozen = true;
  }

  /**
   * End of a tick: a release-freeze hold this tick did not renew (the freeze lifted, the checks
   * run again, a pause leaves the batch as is) is over; its end is recorded, and the in-flight
   * rule of the health check counts from it. The landing stage closes it too (markLanding).
   */
  endFreezeHold() {
    const f = this.s.inFlight;
    if (this.heldFrozen || !f?.freezeHold || f.freezeHold.endedAt !== undefined) return;
    this.s.inFlight = { ...f, freezeHold: { ...f.freezeHold, endedAt: this.now() } };
    this.note(`${f.batchId}: no longer held by a release freeze`);
  }

  /**
   * Store the in-flight batch `f`, held instead of landed, at stage "testing" when it was at the
   * landing stage. Nothing is written here: this tick's withdrawAbandoned sees the batch is no
   * longer kept at the landing stage and turns a `success` land status on its commits into
   * `failure` (one read per commit, once: later ticks find it stored at "testing"). The landing
   * count (inFlight.landAttempts) belongs to the candidate and stays (a hold, checks back to
   * pending, a re-run, a paused base leaving it as is); only a new candidate and an operator's
   * pause (`resetCount`) or resume start it again, the latter at any stage.
   */
  leaveLandingStage(f, { resetCount = false } = {}) {
    if (f.stage !== "landing") {
      if (!resetCount || this.s.inFlight !== f) return;
      if (f.landAttempts === undefined && f.landingRetryTicks === undefined) return;
      const rest = { ...f };
      delete rest.landAttempts;
      delete rest.landingRetryTicks;
      this.s.inFlight = rest;
      return this.note(`${f.batchId}: its landing attempts count starts again`);
    }
    const rest = { ...f, stage: "testing", landAttempts: storedLandAttempts(f) };
    if (resetCount) {
      delete rest.landAttempts;
      delete rest.landingRetryTicks;
    }
    this.s.inFlight = rest;
    // A dry-run withdraws nothing (withdrawAbandoned returns early): say what would happen.
    const goes = this.dryRun ? "would go" : "goes";
    this.note(`${f.batchId}: held at the landing stage, back to testing (its land status ${goes})`);
  }

  /**
   * A queue switched from live to shadow: shadow never lands, so a batch stored at the landing
   * stage (a live tick blessed it and died, or its withdrawal failed) goes back to "testing" and
   * its land status is withdrawn now, before this tick records it as would-land, drops,
   * recomposes or leaves it on a paused base. A no-op in live mode and for any other stage, so a
   * queue that was never live reads no status here.
   */
  async leaveLandingInShadow() {
    const f = this.s.inFlight;
    if (!this.shadow || f?.stage !== "landing") return;
    this.leaveLandingStage(f);
    // Withdrawn once: the end-of-tick pass skips it (withdrawnLanding), and a tick that throws
    // later still knows the stored batch left the landing stage (settleFailure).
    await this.withdrawAbandoned();
  }

  /**
   * First step of every tick (every mode, merge-ff): a batch stored at the landing stage whose
   * candidate is already the base tip did land; its tick lost the state save. It is recorded as
   * landed (afterLanded: `landed` event, counters, green base verdict, labels and comments in
   * live mode) before a pause, a shadow tick or a withdrawal can treat it as abandoned and write
   * `failure` on the tip. Shadow mode lands nothing, but records a landing an earlier live tick
   * made. One tip read, only for a batch stored at the landing stage.
   */
  async recordEarlierLanding() {
    const f = this.s.inFlight;
    if (f?.stage !== "landing" || this.config.landing.mode !== "merge-ff") return;
    let tip;
    for (let read = 1; ; read++) {
      try {
        tip = await this.gh.getBranchSha(this.base);
        break;
      } catch (error) {
        // Two reads: the fall-back below can write `failure` on a tip that did land.
        if (read < 2) continue;
        // Unknown: the batch is treated as not landed (withdrawn if this tick leaves it), the
        // security-first choice of settleFailure too; the tick goes on (a pause is still applied).
        this.note(`base tip unreadable, ${f.batchId} taken as not landed: ${error.message}`);
        return;
      }
    }
    this.tipChecked = true;
    if (tip !== f.candidateSha) return;
    this.note(`${f.batchId} is already the tip of ${this.base}: it landed, its save was lost`);
    // Before the action: a bisection's next segment waits for composeDeferredSegments.
    this.deferSegments = true;
    try {
      await this.afterLanded(f, f.candidateSha);
    } finally {
      this.deferSegments = false;
    }
  }

  /**
   * Compose the bisection segment recordEarlierLanding left for later (afterSegmentGreen under
   * `deferSegments`), unless the base is paused now (this tick's pause, or one it loaded): then
   * nothing is composed and the bisection ends there; its PRs keep their labels and come back
   * through the FIFO once the queue resumes.
   */
  async composeDeferredSegments() {
    const deferred = this.deferredBisect;
    if (!deferred) return;
    this.deferredBisect = null;
    if (this.s.paused) {
      return this.note(
        `paused (${this.s.paused.reason}): the next segment of the bisection of ` +
          `${deferred.bisect.rootBatchId} is not composed; its PRs stay queued`
      );
    }
    await this.composeSegments(deferred.bisect, { onto: deferred.onto });
  }

  async landOrWouldLand(f) {
    const live = this.config.mode === "live";
    const mergeFf = this.config.landing.mode === "merge-ff";

    // Live: the base tip, read once. merge-ff's "already landed" shortcut and the stored-base
    // check before the blessing both use it.
    const tip = live ? await this.gh.getBranchSha(this.base) : null;
    if (live && mergeFf && tip === f.candidateSha) {
      // A previous tick landed it and then lost the state save: record it, do not re-land.
      this.note(`${f.batchId} is already the tip of ${this.base}`);
      return this.afterLanded(f, f.candidateSha);
    }
    if (live && !mergeFf) {
      // A divergence whose pause was lost with a state save must not be landed over.
      const issue = await this.openDivergenceIssue();
      if (issue) return this.pauseForDivergence(f, issue);
    }

    const { valid, dropped, frozen, snapshots } = await this.revalidate(f.prs);
    if (frozen) return this.holdFrozen(f, frozen);
    // Shadow lands nothing, and during shadow another path (Mergify) keeps merging the same PRs:
    // one merged at the tested head while the candidate CI ran does not make the green verdict
    // worthless, so it is named on the would-land event instead of discarding the batch.
    const mergedMeanwhile = live ? [] : dropped.filter((d) => d.mergedAtHead).map((d) => d.pr);
    if (dropped.length > mergedMeanwhile.length) {
      const detail = dropped.map((d) => `#${d.pr.n} ${d.why}`).join("; ");
      this.event("land-rejected", {
        batchId: f.batchId,
        prs: dropped.map((d) => d.pr.n),
        sha: f.candidateSha,
        detail: `batch changed before landing: ${detail}`,
        held: false,
      });
      this.note(`not landing ${f.batchId}: ${detail}`);
      return this.recompose(valid, f.bisect, {
        checked: true,
        onto: this.shadowStack(f.bisect, f.baseSha, [f.candidateRef]),
        lane: f.lane,
      });
    }

    // Defence in depth: bless (or record as would-land) only a candidate that IS the composition
    // of the stored PRs. The record comes from the state branch; a planted or corrupted one
    // (no PR, a PR the candidate does not merge, an extra commit) would otherwise get the land
    // status on a commit nobody composed, whose own CI it controls.
    if (!f.prs.length) return this.compositionMismatch(f, "the batch names no pull request");
    if (!this.fetchObject(f.candidateSha, [f.candidateRef])) return this.candidateLost(f);
    // A check that cannot run (a git error while recomposing, a failed rules read) is not a
    // verdict. Live fails the tick closed: the error propagates and nothing is blessed. Shadow,
    // which production runs and which blesses nothing, says on the would-land event which check
    // could not run and why instead of failing every tick after the expensive steps.
    const unrun = [];
    const orUnrun = async (check, run) => {
      try {
        return await run();
      } catch (error) {
        if (live) throw error;
        unrun.push(couldNotRun(check, error));
        return null;
      }
    };
    const composition = await orUnrun("composition check", () =>
      this.m.land.verifyComposition({
        git: this.gitRepo(),
        // a stacked link: the whole chain from the tip its merges name (Omni-Queue-Base), the
        // links already landed included, so every PR of what lands is checked
        expectedBaseSha: f.stackBase ?? f.baseSha,
        candidateSha: f.candidateSha,
        prs: f.chainPrs ? [...f.chainPrs, ...f.prs] : f.prs,
        // squash-api lands the PR heads and then compares the base tree with the stored one
        ...(mergeFf ? {} : { treeSha: f.treeSha }),
        // each merge commit must carry the tree its two parents merge to: right parents and
        // trailers on any other tree would otherwise pass (shadow too, to measure it before live)
        trees: true,
      })
    );
    // A mismatch is a verdict, including in shadow mode.
    if (composition && !composition.ok)
      return this.compositionMismatch(f, composition.detail, valid);
    // config.reuse: only a candidate that IS the composition of its PRs is kept for reuse.
    if (composition && this.greenRuns) this.recordValidated(f, this.greenRuns);
    // Second lock: the record and the candidate are only as trustworthy as the refs holding them.
    // Live blesses nothing while GitHub does not enforce the queue-refs ruleset on both; shadow
    // only says what live would do. Before the attempts limit: an unprotected ref stops the
    // landing whatever the count. A failed read throws in live (the next tick reads again).
    const refs = (await orUnrun("queue refs check", () =>
      this.queueRefsProtection(f.candidateRef)
    )) ?? {
      ok: true,
    };
    if (live && !refs.ok) {
      return this.pauseLanding(
        f,
        `queue refs are not protected (${refs.detail}): not blessed, not landed; ` +
          "apply apply-ruleset.mjs --kind queue-refs, then resume",
        { probe: "queue-refs-protected" }
      );
    }
    // Third: bless only on the base the candidate was composed on. The stored baseSha comes from
    // the state branch too, and verifyComposition walks back to it, so a commit E that is not the
    // base tip (planted, or rewound away) passes the tree check with an honest candidate on top;
    // blessed, that candidate could be pushed by hand as a fast-forward that carries E. Live only
    // (shadow never lands and its base moves all the time), before the attempts limit and
    // markLanding: a batch already at the landing stage is not blessed again either.
    if (live && tip !== f.baseSha) {
      if (!tip) {
        return this.pauseLanding(f, `base ${this.base} not found: not blessed, not landed`);
      }
      return this.baseMoved(f, `base ${this.base} is at ${tip}, expected ${f.baseSha}`);
    }
    // config.landingProtectedCheck: what each PR's merge commit changes in this candidate, judged
    // against protectedPaths and the protected approval of the tested head (the PR file lists
    // GitHub gave eligibility are not what lands). Live keeps a refused PR out (parked) and
    // recomposes the rest; shadow names it on the would-land event. A listing that cannot run
    // fails a live tick closed (orUnrun): nothing is blessed. After the base-tip check: a batch
    // whose base moved is recomposed first, so a park never records a tip that is gone.
    const protectedRefusals = this.config.landingProtectedCheck
      ? await orUnrun("landing protected check", () =>
          this.landingProtectedRefusals(f, snapshots, {
            compositionVerified: composition?.ok === true,
          })
        )
      : null;
    if (live && protectedRefusals?.length) {
      return this.refuseProtectedAtLanding(f, protectedRefusals, valid);
    }

    // Earlier ticks blessed this batch and none of them reached a verdict (stored at the landing
    // stage, or sent back to testing by main()'s failure path with its count kept). After
    // LANDING_ATTEMPTS_LIMIT of them, merge-ff enters its bounded retry window.
    // Live only: shadow blesses nothing, so a count carried from live mode never pauses it.
    const landAttempts = storedLandAttempts(f);
    if (live && !mergeFf && landAttempts >= LANDING_ATTEMPTS_LIMIT) {
      const lastError = this.s.history.findLast((e) => e.type === "error")?.detail || "unknown";
      return this.pauseLanding(
        f,
        `landing of ${f.batchId} ended without a verdict ${landAttempts} times since its ` +
          "candidate was composed or the queue was last paused or resumed by hand " +
          `(last error: ${lastError}); not blessed again`
      );
    }

    if (!live) {
      for (const pr of f.prs) this.s.shadow.processed[String(pr.n)] = pr.head;
      this.event("would-land", {
        batchId: f.batchId,
        prs: prNumbers(f.prs),
        sha: f.candidateSha,
        detail:
          `shadow mode: would ${this.config.landing.mode} onto ${head12(f.baseSha)}` +
          (mergedMeanwhile.length
            ? `; merged meanwhile by another path: ${formatPrs(mergedMeanwhile)}`
            : "") +
          (refs.ok ? "" : `; live mode would pause: queue refs unprotected (${refs.detail})`) +
          (protectedRefusals?.length
            ? `; live mode would refuse ${protectedRefusals.map((r) => describeProtectedRefusal(r, this.config)).join("; ")}`
            : "") +
          unrun.join(""),
      });
      this.note(`shadow: ${f.batchId} would land ${formatPrs(f.prs)}`);
      this.growBatchWindow(f);
      if (f.bisect) {
        // The next segment is stacked on this commit (shadowStack), as live stacks on the landed
        // tip: green on the profile that just ran, so a red segment on it needs no base check.
        this.recordBaseCheck({
          baseSha: f.candidateSha,
          ref: f.candidateRef,
          status: "green",
          startedAt: f.startedAt,
          signatures: [],
        });
      }
      return this.afterSegmentGreen(f);
    }

    if (this.dryRun) {
      this.note(`would land ${f.batchId} (${head12(f.candidateSha)}) on ${this.base}`);
      return;
    }

    if (!this.hasLandingCredential()) {
      // Nothing is blessed that cannot be landed.
      return this.pauseLanding(
        f,
        'landing needs OMNI_QUEUE_LAND_TOKEN (landing.actor is "owner")',
        {
          probe: "land-token-present",
        }
      );
    }
    const retries = f.landingRetryTicks ?? 0;
    if (mergeFf && retries >= LANDING_RETRY_TICKS) {
      // The previous tick died or failed after saving the last attempt. The base and batch
      // have been rechecked above, and withdrawAbandoned will settle any standing status.
      return this.parkBatch(f, "attempts-limit", "landing ended without a verdict");
    }
    const retryTick =
      mergeFf && (retries > 0 || landAttempts >= LANDING_ATTEMPTS_LIMIT) ? retries + 1 : undefined;
    await this.markLanding(f, retryTick);
    try {
      await this.blessForLanding(f);
    } catch (error) {
      // Partway (one squash-api head blessed, the next refused): withdraw what was written, then
      // fail the tick like any unknown failure. It is the App's credential, never the land token.
      await this.revokeOrNote(f, error);
      throw error;
    }
    let result;
    try {
      result = mergeFf
        ? await this.landMergeFf(f)
        : await this.m.land.landSquashApi({
            gh: this.landGh,
            base: this.base,
            prs: f.prs,
            expectedBaseSha: f.baseSha,
            candidateTreeSha: f.treeSha,
          });
    } catch (error) {
      if (!isAuthFailure(error)) {
        if (retryTick !== undefined && !isRateLimitError(error)) {
          // A merge-ff retry keeps its blessing while another retry is available. On the last
          // attempt, re-read the base before discarding a push whose outcome is unknown.
          if (retryTick === LANDING_RETRY_TICKS) return this.settleLastLandingAttempt(f, error);
          throw error;
        }
        await this.revokeOrNote(f, error);
        throw error;
      }
      result = {
        ok: false,
        reason: "auth-failed",
        merged: [],
        detail: String(error.message).slice(0, 1000),
      };
    }

    if (result.rateLimited && !(result.merged ?? []).length) {
      // A rate limit on a squash-api merge call (land.landSquashApi carries the client's mark): no
      // verdict on the PR, so no merge-failed pause and no land-token hint. Retried as an error
      // without a verdict: the blessing is withdrawn, the tick fails, the attempt stays counted.
      // Only when nothing was merged: after a partial merge the base holds part of the batch, and
      // the merge-failed pause below names the merged PRs (without the token hint: a rate limit).
      const error = Object.assign(
        new Error(`landing ${f.batchId} hit a rate limit (${result.detail ?? result.reason})`),
        { rateLimited: true }
      );
      await this.revokeOrNote(f, error);
      throw error;
    }
    // A landing that answered: the run of landings without a verdict is over.
    delete this.s.landingsWithoutVerdict;
    if (result.ok) return this.afterLanded(f, result.newBaseSha ?? f.candidateSha);
    if (mergeFf && result.reason === "rejected" && !isAuthFailureText(result.detail ?? "")) {
      const tried = retryTick ?? 1;
      const reason = landingRejectionReason(result.detail);
      if (tried < LANDING_RETRY_TICKS) {
        this.s.inFlight.landingRetryTicks = tried;
        this.s.inFlight.landAttempts = 0;
        this.note(`${f.batchId}: landing rejected (${reason}); retrying on the next tick`);
        return;
      }
      await this.revokeLanding(f, "rejected");
      return this.parkBatch(f, reason);
    }
    // A blessed commit of a batch that did not land could otherwise be merged by hand.
    await this.revokeLanding(f, result.reason);
    if (result.reason === "base-moved") return this.baseMoved(f, result.detail);
    if (result.reason === "tree-divergence") return this.onTreeDivergence(f, result);

    let detail = `landing ${f.batchId} failed (${result.reason}): ${result.detail ?? ""}`.trim();
    const authHint =
      result.reason === "auth-failed" || (!result.rateLimited && isAuthFailureText(detail));
    if (this.ownerLands && authHint) {
      detail += ' (check OMNI_QUEUE_LAND_TOKEN: landing.actor is "owner")';
    }
    return this.pauseLanding(f, detail, {
      merged: result.merged ?? [],
      probe: authHint && result.reason !== "merge-failed" ? "land-credential" : undefined,
    });
  }

  async settleLastLandingAttempt(f, error) {
    let tip;
    try {
      tip = await this.gh.getBranchSha(this.base);
    } catch {
      await this.revokeOrNote(f, error);
      throw error;
    }
    if (tip === f.candidateSha) return this.afterLanded(f, tip);
    await this.revokeOrNote(f, error);
    if (!tip) throw error;
    if (tip !== f.baseSha)
      return this.baseMoved(f, `base ${this.base} is at ${tip}, expected ${f.baseSha}`);
    return this.parkBatch(
      f,
      "attempts-limit",
      `landing ended without a verdict: ${operatorReason(error.message)}`
    );
  }

  async parkBatch(f, reason, detail = reason) {
    for (const pr of f.prs) {
      await this.parkPr(
        pr,
        f.baseSha,
        reason,
        `parked:${head12(pr.head)}`,
        `This batch did not land (${reason}). The queue will continue and retry this PR once when the base moves.`
      );
    }
    this.s.inFlight = null;
    this.event("pr-parked", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: detail === reason ? reason : `${reason}: ${detail}`,
    });
    this.episodeEmails.push({ key: `parked:${f.batchId}`, batch: f.batchId, reason });
    this.note(`${f.batchId}: parked ${formatPrs(f.prs)} (${reason})`);
    if (this.countBatchDiscard("parked", reason) >= 2) {
      this.pauseLanding(f, `two batches in a row parked for the same reason: ${reason}`, {
        probe: "retry",
        retryCause: `retry:parked:${reason}`,
      });
    }
  }

  /**
   * Park one PR at `head` (state.parked, the parked label, one comment under `key`): it stays
   * out of the batches until the base moves, comes back once, and after a second park at the same
   * head waits for a new head (eligibility.parkedReason).
   */
  async parkPr({ n, head }, baseSha, reason, key, body) {
    const parked = (this.s.parked ??= {});
    const previous = parked[String(n)];
    parked[String(n)] = {
      head,
      baseSha,
      reason,
      at: this.now(),
      retried: previous?.head === head && previous.retried,
    };
    await this.gh.addLabels(n, [this.config.parkedLabel]);
    await this.commentPr(n, key, body);
  }

  /**
   * config.landingProtectedCheck: the PRs of `f` whose merge commit in the candidate changes a
   * protected path without a protected approval bound to the tested head
   * (eligibility.protectedAtLanding on the snapshot revalidate just read). Every merge commit of
   * the first-parent chain f.baseSha..f.candidateSha (what this landing adds to the base) is
   * listed (land.landingChangedPaths). A PR without a merge commit of its own is a stacked PR
   * (ComposeResult.alreadyContained): it lands inside the merge commit of the PR that contains
   * it, whose paths and approval are judged. verifyComposition proved that of every such PR
   * (`compositionVerified`); without that proof (a shadow tick whose composition check could
   * not run) a PR without a merge commit throws. Anything else that does not add up throws too
   * (the caller fails the tick closed): a merge commit of a PR the batch does not name, at another
   * head or twice, a PR without a snapshot or whose snapshot is at another head.
   * @returns {{pr: PrRef, paths: string[], globs: string[], why: string}[]}
   */
  landingProtectedRefusals(f, snapshots, { compositionVerified = false } = {}) {
    const merges = this.m.land.landingChangedPaths({
      git: this.gitRepo(),
      expectedBaseSha: f.baseSha,
      candidateSha: f.candidateSha,
    });
    const byNumber = new Map(f.prs.map((pr) => [pr.n, pr]));
    const seen = new Set();
    const ctx = { config: this.config, state: this.s, now: this.now() };
    const refusals = [];
    for (const merge of merges) {
      const pr = byNumber.get(merge.pr);
      if (!pr || merge.head !== pr.head || seen.has(merge.pr)) {
        throw new Error(
          `landing protected check: merge commit ${head12(merge.sha)} merges #${merge.pr} at ` +
            `${head12(merge.head)}, which ${f.batchId} does not name`
        );
      }
      seen.add(merge.pr);
      const snap = snapshots?.get(pr.n);
      if (!snap || snap.headSha !== pr.head) {
        throw new Error(`landing protected check: #${pr.n} was not read at its tested head`);
      }
      const refusal = eligibilityModule.protectedAtLanding(snap, merge.paths, ctx);
      if (refusal) refusals.push({ pr, ...refusal });
    }
    // A stacked PR is judged under the containing PR's paths and approval: the approver approved
    // the containing head, which includes the stacked PR's commits, so its protected files are in
    // that merge commit's list and need that PR's protected-approved.
    const missing = f.prs.filter((pr) => !seen.has(pr.n));
    if (missing.length && !compositionVerified) {
      throw new Error(
        `landing protected check: no merge commit of ${formatPrs(missing)} on the candidate`
      );
    }
    return refusals;
  }

  /**
   * Live, config.landingProtectedCheck: the PRs of `refusals` change protected paths at landing
   * without a protected approval bound to their tested head. Nothing was blessed. They are parked
   * with PROTECTED_LANDING_PARK_REASON (out of the batches until protectedApprovalLabel is valid
   * on that head, or a new head: eligibility.parkedReason), one land-rejected event names them
   * and their paths, and the other PRs still valid are recomposed, as a batch that changed before
   * landing is. A dry-run only says so.
   */
  async refuseProtectedAtLanding(f, refusals, valid) {
    const refused = new Set(refusals.map((r) => r.pr.n));
    const detail = `protected surface at landing: ${refusals
      .map((r) => `#${r.pr.n} ${protectedRefusalText(r, this.config)}`)
      .join("; ")}`;
    this.event("land-rejected", {
      batchId: f.batchId,
      prs: [...refused],
      sha: f.candidateSha,
      detail: `${detail}; the other PRs are recomposed`,
      held: false,
    });
    if (this.dryRun) return this.note(`would not land ${f.batchId}: ${detail}`);
    this.note(`not landing ${f.batchId}: ${detail}`);
    const label = this.config.protectedApprovalLabel;
    for (const r of refusals) {
      // Paths are chosen by the PR author: the comment names only the count and the config globs.
      const globs = r.globs.map((g) => `\`${g}\``).join(", ");
      await this.parkPr(
        r.pr,
        f.baseSha,
        eligibilityModule.PROTECTED_LANDING_PARK_REASON,
        `protected-landing:${head12(r.pr.head)}`,
        `This PR was not landed: in the candidate it was tested in, its merge commit changes ` +
          `protected files (matching ${globs}) and \`${label}\` is not valid on its head ` +
          `(${head12(r.pr.head)}). It stays out of the queue until a maintainer applies ` +
          `\`${label}\` to this head; the queue then picks it up at its next tick. A new ` +
          `head clears this too (and needs the queue label again).`
      );
    }
    return this.recompose(
      valid.filter((pr) => !refused.has(pr.n)),
      f.bisect,
      { checked: true, lane: f.lane }
    );
  }

  countBatchDiscard(kind, reason = "") {
    const previous = this.s.batchDiscard;
    const count = previous?.kind === kind && previous.reason === reason ? previous.count + 1 : 1;
    this.s.batchDiscard = { kind, reason, count };
    this.discardedBatch = true;
    return count;
  }

  async landMergeFf(f) {
    const input = {
      git: this.landGitRepo(),
      base: this.base,
      candidateSha: f.candidateSha,
      expectedBaseSha: f.baseSha,
      prs: f.prs, // stacked PRs (alreadyContained) count as merged too
    };
    const result = await this.m.land.landMergeFf(input);
    const { statusContext } = this.config.landing;
    if (
      result.ok === false &&
      result.reason === "rejected" &&
      result.detail?.includes("GH013") &&
      result.detail.includes(`Required status check "${statusContext}"`)
    ) {
      this.note(`${f.batchId}: land status ${statusContext} is not yet visible; retrying the push`);
      await (this.deps.sleep ?? sleep)(LAND_STATUS_RETRY_DELAY_MS);
      return this.m.land.landMergeFf(input);
    }
    return result;
  }

  /**
   * The base is not where `f` was composed: record it and recompose the same PRs on the current
   * tip (they were revalidated by landOrWouldLand just before). Whatever an earlier attempt
   * blessed is withdrawn by the caller (revokeLanding) or, for a batch stored at the landing
   * stage, by withdrawAbandoned at the end of the tick.
   */
  baseMoved(f, detail) {
    this.event("land-rejected", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: `base moved${detail ? `: ${detail}` : ""}; recomposing`,
      held: false,
    });
    this.note(`${f.batchId}: base moved, recomposing ${formatPrs(f.prs)}`);
    return this.recompose(f.prs, f.bisect, { checked: true, lane: f.lane });
  }

  /**
   * Whether GitHub enforces the queue-refs ruleset on the state branch and on `f`'s candidate ref
   * (refs-guard). Read at most once per tick (two GETs) and never stored in the state: the
   * ruleset can be disabled between two ticks. A read error propagates: it fails a live tick, and
   * a shadow tick names it on the would-land event (landOrWouldLand); it is never taken for
   * "protected".
   * @returns {Promise<{ok: boolean, missing: string[], detail: string}>}
   */
  async queueRefsProtection(ref) {
    if (this.queueRefs?.ref !== ref) {
      const result = await readQueueRefsProtection({ gh: this.gh, candidateRef: ref });
      this.queueRefs = { ref, result };
    }
    return this.queueRefs.result;
  }

  /**
   * Reject a mismatched candidate before blessing. The first mismatch discards the old
   * composition and rebuilds from revalidated heads and the current base. A repeated mismatch
   * pauses, since the freshly assembled candidate also failed the integrity check.
   */
  async compositionMismatch(f, detail, valid = []) {
    // A refused candidate is never reused (config.reuse): its stored validation goes with it.
    if (this.s.validated) {
      this.s.validated = this.s.validated.filter((v) => v.candidateSha !== f.candidateSha);
    }
    const count = this.countBatchDiscard("composition-mismatch");
    const mismatch =
      `the stored in-flight batch ${f.batchId} does not match its candidate ` +
      `${head12(f.candidateSha)}: ${detail} (state tampering or corruption)`;
    const action = count === 1 ? "discarded; recomposing" : "second consecutive mismatch; paused";
    this.event("composition-mismatch", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: `${mismatch}; ${action}`,
    });
    if (count >= 2) {
      return this.pauseLanding(f, `${mismatch}; ${action}`, {
        probe: "retry",
        retryCause: "retry:composition-mismatch",
      });
    }

    this.note(`${mismatch}; ${action}`);
    this.s.inFlight = null;
    await this.withdrawAbandoned();
    // Revalidate already checked the exact heads against GitHub. Do not reuse the stored
    // bisection or stack, and deduplicate PRs from the suspect record. With no usable PRs
    // runLoaded selects from the fresh queue snapshot. The new candidate is recorded as what it
    // is, the discarded one composed again: recomposed, and a segment of the same root when the
    // discarded one was a segment (the history then shows where its bisection went).
    const prs = [...new Map(valid.map((pr) => [pr.n, pr])).values()];
    if (prs.length) {
      const segmentOf = f.bisect ? { rootBatchId: f.bisect.rootBatchId } : null;
      await this.composeAndPush(prs, null, { lane: f.lane, recomposed: true, segmentOf });
    }
  }

  /** The landing cannot go on: pause with reason "error" (a resume recomposes the batch). */
  pauseLanding(f, detail, { merged = [], probe, retryCause } = {}) {
    const paused = {
      reason: "error",
      since: this.now(),
      baseSha: f.baseSha,
      detail,
      issue: null,
      ...(retryCause && { retryCause }),
      ...(probe === "queue-refs-protected" && { candidateRef: f.candidateRef }),
    };
    this.setPaused(probe ? automaticPause(this.s, paused, probe) : paused, f.batchId);
    this.s.inFlight = null;
    this.event("error", { batchId: f.batchId, prs: merged, detail });
    this.note(`paused: ${detail}`);
  }

  /** Commits that need the land status: the candidate (merge-ff) or each PR head (squash-api). */
  landShas(f) {
    if (this.config.landing.mode === "merge-ff") return [f.candidateSha];
    return [...new Set(f.prs.map((pr) => pr.head))];
  }

  /**
   * Store the landing stage of `f` BEFORE its land status is written: a tick that dies between
   * the blessing and its final save leaves a record the next tick reads (withdrawAbandoned). A
   * lost compare-and-swap throws before anything is blessed (the tick is redone).
   *
   * Each attempt is counted in `landAttempts` and saved before its blessing, so a tick that dies
   * mid-landing still counts (LANDING_ATTEMPTS_LIMIT). A batch already at the landing stage was
   * blessed by an earlier tick that reached no verdict: this is its next attempt, and so is a
   * batch the failure path sent back to "testing" with its count kept. A document of the code
   * before the count has no `landAttempts` at the landing stage: that stored attempt counts as 1.
   */
  async markLanding(f, retryTick) {
    const landAttempts = storedLandAttempts(f) + 1;
    this.s.inFlight = {
      ...f,
      stage: "landing",
      landAttempts,
      ...(retryTick === undefined ? {} : { landingRetryTicks: retryTick }),
    };
    // Landing now: a release-freeze hold is over (saved here, in case the landing dies).
    if (f.freezeHold && f.freezeHold.endedAt === undefined) {
      this.s.inFlight.freezeHold = { ...f.freezeHold, endedAt: this.now() };
    }
    // One more landing in the base's run of landings without a verdict (state.landingsWithoutVerdict:
    // dashboard.assessHealth rule 6), saved before the blessing; a landing that answers, a
    // `landed` batch, or an operator's pause or resume ends the run.
    const run = this.s.landingsWithoutVerdict;
    this.s.landingsWithoutVerdict = {
      count: (Number.isSafeInteger(run?.count) ? run.count : 0) + 1,
      since: run?.since ?? this.now(),
    };
    // Its commits are blessed on purpose now: a stored withdrawal of one of them is void. Dropped
    // in this save, so a tick that dies after the blessing leaves the landing stage (which
    // withdrawAbandoned reads) and no stale entry that would un-bless a commit the batch lands.
    this.dropWithdrawals(this.landShas(f));
    const message =
      `omni-queue: landing ${f.batchId} on ${this.base}` +
      (landAttempts > 1 ? ` (attempt ${landAttempts})` : "");
    const result = await this.saveOrdinaryState(this.loaded.state, this.loaded.version, message);
    if (!result.ok) {
      throw new StateConflictError(`state of ${this.base} changed during the tick`);
    }
    this.loaded = { state: result.state, version: result.version };
    this.s = structuredClone(result.state);
    this.landing = structuredClone(this.s.inFlight);
    // This tick's own attempt, once its record is saved (a save that throws leaves a stale stored
    // landing as it was: settleFailure withdraws it): a failure after this keeps the landing stage
    // and its count (the attempts bound), and its refused withdrawals go to main()'s failure path.
    this.attemptedBatch = f.batchId;
  }

  async writeLandStatus(f, state, description) {
    for (const sha of this.landShas(f)) {
      await this.gh.createCommitStatus(sha, {
        state,
        context: this.config.landing.statusContext,
        description,
        targetUrl: this.checksUrl(f.candidateSha),
      });
    }
  }

  /**
   * Right before landing, the App (this.gh, never the landing client) writes the land status the
   * base's ruleset requires: the landing push or merge is accepted only with it.
   */
  async blessForLanding(f) {
    const shas = this.landShas(f);
    const { statusContext } = this.config.landing;
    await this.writeLandStatus(f, "success", `omni-queue ${f.batchId}: checks green`);
    this.event("land-blessed", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: `${statusContext} success on ${shas.length} commit(s)`,
    });
    this.note(`${f.batchId}: ${statusContext} success on ${shas.map(head12).join(", ")}`);
  }

  /**
   * The landing did not complete: turn the land status of the same commits into failure. Best
   * effort per commit: every SHA is attempted and nothing is thrown, so the caller's pause or
   * rethrow always happens. @returns {Promise<string|null>} the failed withdrawals, or null
   */
  async revokeLanding(f, why) {
    return this.withdrawLandStatus(f, this.landShas(f), why);
  }

  /** revokeLanding before a rethrow: a failed withdrawal is named in the error it rethrows. */
  async revokeOrNote(f, error) {
    const failed = await this.revokeLanding(f, "error");
    if (failed && error instanceof Error) error.message = `${error.message}; ${failed}`;
  }

  /**
   * Write `failure` in landing.statusContext on each of `shas`, attempting every one. A refused
   * write is recorded (an `error` event and a note), stored in state.landWithdrawals for the next
   * ticks to retry (storeWithdrawal), and returned; nothing is thrown. A tick that then throws
   * does not save its state: main()'s failure path stores the refused withdrawals instead
   * (failedTickRecord, amendFailedTick).
   * @returns {Promise<string|null>}
   */
  async withdrawLandStatus(f, shas, why) {
    const { statusContext } = this.config.landing;
    const failed = [];
    for (const sha of shas) {
      try {
        await this.gh.createCommitStatus(sha, {
          state: "failure",
          context: statusContext,
          description: `omni-queue ${f.batchId}: landing withdrawn (${why})`,
          targetUrl: this.checksUrl(f.candidateSha),
        });
      } catch (error) {
        failed.push(`${head12(sha)} (${String(error?.message ?? error).slice(0, 200)})`);
        this.storeWithdrawal(f, sha, why);
      }
    }
    if (!failed.length) {
      this.note(`${f.batchId}: ${statusContext} withdrawn (${why})`);
      return null;
    }
    const detail = `${f.batchId}: could not withdraw ${statusContext} (${why}) on ${failed.join(", ")}`;
    this.event("error", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: detail.slice(0, 500),
    });
    this.note(detail);
    return detail;
  }

  /**
   * A batch stored (or marked this tick) at the landing stage that this tick neither landed nor
   * kept at that stage: dropped, recomposed, retried, isolated as culprit, lost, paused. Its land
   * status may still be `success` (a tick that died after the blessing, a withdrawal that
   * failed): read the land status that decides a withdrawal on each of its commits
   * (newestAppLandStatus) and write `failure` where it is `success`. Only a batch at the landing
   * stage pays these reads.
   * Every mode (a batch stored at the landing stage in shadow was blessed by live mode before a
   * switch; only live stores one), never in a dry-run. Once per landing record and tick.
   * `force` (settleFailure: the tick threw, so it lands nothing more) withdraws a batch still kept
   * at the landing stage in memory too.
   */
  async withdrawAbandoned({ force = false } = {}) {
    const f = this.landing;
    if (!f || this.dryRun || this.landedBatch === f.batchId || this.withdrawnLanding === f) return;
    const now = this.s.inFlight;
    const kept =
      now?.stage === "landing" && now.batchId === f.batchId && now.candidateSha === f.candidateSha;
    if (kept && !force) return;
    this.withdrawnLanding = f;
    const blessed = [];
    for (const sha of this.landShas(f)) {
      try {
        const newest = await this.newestAppLandStatus(sha);
        if (newest?.state === "success") blessed.push(sha);
      } catch (error) {
        this.note(`could not read the land status of ${head12(sha)}: ${error.message}`);
        blessed.push(sha); // unknown: withdraw it anyway
      }
    }
    // True of every batch this reaches: dropped, recomposed, paused, held, or a failed tick's.
    if (blessed.length) await this.withdrawLandStatus(f, blessed, "left the landing stage");
  }

  /**
   * run() threw `error`: everything here is best effort, never throws and never replaces the
   * error (main() records and rethrows it as it is). Skipped for a dry-run (it writes nothing)
   * and for a lost compare-and-swap (main() redoes the tick on the stored state).
   *  - The batch this tick loaded at the landing stage (or stored there itself) and did not land
   *    may carry the land status: a tick that throws lands nothing more, so its blessing is
   *    withdrawn now (withdrawAbandoned, forced), unless its candidate is the base tip (it
   *    landed; the next tick records it). Not when this tick made its own landing attempt
   *    (markLanding): the landing path decides whether to keep or withdraw its own blessing,
   *    and its landing stage with `landAttempts` records the attempts bound.
   *  - What the stored state must learn from this tick is handed to main()'s failure path, which
   *    saves it with the `error` event (failedTickRecord, amendFailedTick): the landing stage of
   *    a batch withdrawn here is left (back to testing), the withdrawals GitHub refused are
   *    stored, and the stored withdrawals this tick settled are dropped.
   */
  async settleFailure(error) {
    // The same error object thrown again (a reused instance) never hands on an older record.
    if (error !== null && (typeof error === "object" || typeof error === "function")) {
      FAILED_TICKS.delete(error);
    }
    if (this.dryRun || error instanceof StateConflictError) return;
    let leaveLanding = null;
    try {
      const f = this.landing;
      const settled = !f || this.landedBatch === f.batchId || this.attemptedBatch === f.batchId;
      if (!settled && !(await this.isBaseTip(f))) {
        const before = this.refused.length;
        await this.withdrawAbandoned({ force: true });
        leaveLanding = { batchId: f.batchId, candidateSha: f.candidateSha };
        const refused = this.refused.slice(before);
        if (refused.length && error instanceof Error) {
          error.message +=
            `; the tick's withdrawal of ${f.batchId} was refused on ` +
            `${refused.map((w) => head12(w.sha)).join(", ")} (stored for retry)`;
        }
      }
    } catch (failure) {
      this.note(`after the failure: ${String(failure?.message ?? failure).slice(0, 200)}`);
    }
    if (!leaveLanding && !this.refused.length && !this.retired.length) return;
    if (error === null || (typeof error !== "object" && typeof error !== "function")) return;
    FAILED_TICKS.set(error, {
      leaveLanding,
      withdrawals: this.refused.map((w) => ({ ...w })),
      retired: [...this.retired],
    });
  }

  /**
   * merge-ff: whether `f`'s candidate is the base tip (it landed). Never throws: an unreadable tip
   * is false (the withdrawal goes ahead). Not read again when recordEarlierLanding read it.
   */
  async isBaseTip(f) {
    if (this.config.landing.mode !== "merge-ff" || this.tipChecked) return false;
    try {
      return (await this.gh.getBranchSha(this.base)) === f.candidateSha;
    } catch {
      return false;
    }
  }

  /**
   * End of a tick: the withdrawals GitHub refused this tick while landWithdrawals was full
   * (storeWithdrawal: kept in the overflow, or nowhere) are recorded by the pure
   * recordFullWithdrawals: a base that is not paused (or paused as base-red) pauses with reason
   * `error`, one paused for another reason keeps its reason (a commit kept nowhere is appended to
   * its detail), and an `error` event says which commits. A new pause leaves a landing stage (a
   * paused base holds no blessed batch), so withdrawAbandoned runs once more; a refusal there is
   * recorded the same way.
   */
  async recordIfFull() {
    for (let pass = 0; pass < 2 && this.fullRefusals.length; pass++) {
      const refusals = this.fullRefusals;
      this.fullRefusals = [];
      const was = this.s.paused;
      this.s = recordFullWithdrawals(this.s, refusals, {
        at: this.now(),
        url: this.deps.runUrl ?? undefined,
        statusContext: this.config.landing.statusContext,
      });
      this.episodeEmails.push(pauseEmail(was, this.s.paused, this.s.history.at(-1).batchId));
      this.note(this.s.history.at(-1).detail);
      if (was?.reason === "base-red" && this.s.paused?.reason === "error") {
        await this.tellBaseRedReplaced(was);
      }
      await this.withdrawAbandoned();
    }
  }

  /**
   * A base-red pause was replaced by the full-list pause: its issue said the queue resumes by
   * itself when the base moves, which is no longer true. One comment there says so (commentOnce,
   * one per replaced pause); nothing when the pause names no issue. Best effort: a comment GitHub
   * refuses (a deleted issue, a 5xx) is one note and the tick completes; the pause detail names
   * the issue anyway (recordFullWithdrawals).
   */
  async tellBaseRedReplaced(was) {
    if (!Number.isSafeInteger(was.issue)) return;
    try {
      await this.comment(
        was.issue,
        `base-red-replaced:${was.since}`,
        [
          `⏸️ **omni-queue**: \`${this.base}\` is now paused because its list of land-status ` +
            "withdrawals is full (`landWithdrawals is full`), not only because the base is red.",
          "",
          "The queue resumes automatically after both withdrawal lists are empty, on the next",
          "scheduled check. Use `npm run queue -- resume <base>` for a manual resume once",
          "`landWithdrawalsOverflow` is empty. See the dashboard issue of the base.",
        ].join("\n")
      );
    } catch (error) {
      this.note(`comment on base-red issue #${was.issue} not posted: ${error.message}`);
    }
  }

  /**
   * The land status (landing.statusContext) on `sha` that decides a withdrawal, or null. The
   * release ruleset counts only the App's statuses (`<appSlug>[bot]`, the `creator`
   * github.normalizeStatus carries), as eligibility counts only the App's approval status, so a
   * status by a readable other creator is ignored: it neither hides the App's `success` nor
   * stands for one. A status whose creator cannot be read (missing, null or empty) may be the
   * App's, and may only ADD a reason to withdraw, never remove one (a withdrawal only ever writes
   * `failure`):
   *  - the newest status created by the App, when it is `success`;
   *  - else the newest among the App's and the unknown-creator ones, when it is `success`;
   *  - else (nothing to withdraw) the App's newest status, or the newest unknown-creator one, or
   *    null when there is neither, for the log lines of the callers.
   */
  async newestAppLandStatus(sha) {
    const { statusContext } = this.config.landing;
    const app = `${this.config.appSlug}[bot]`.toLowerCase();
    const statuses = (await this.gh.listCommitStatuses(sha)).filter(
      (status) => status.context === statusContext
    );
    const creatorOf = (status) =>
      typeof status.creator === "string" ? status.creator.trim().toLowerCase() : "";
    const byApp = statuses.find((status) => creatorOf(status) === app) ?? null;
    const appOrUnknown = statuses.find((status) => [app, ""].includes(creatorOf(status))) ?? null;
    if (byApp?.state === "success") return byApp;
    if (appOrUnknown?.state === "success") return appOrUnknown;
    return byApp ?? appOrUnknown;
  }

  /**
   * Keep a `failure` GitHub refused to write on `sha` for the next ticks (retryWithdrawals), by
   * the pure storeWithdrawalIn: one entry per SHA, in state.landWithdrawals while it has room,
   * else in state.landWithdrawalsOverflow. Nothing is ever dropped. A refusal that did not go to
   * the main list as a new entry (overflow, or nowhere when both are full) is held in
   * this.fullRefusals for the end of the tick (recordIfFull). Every refusal is also kept in
   * this.refused for main()'s failure path.
   */
  storeWithdrawal(f, sha, why) {
    const refusal = { sha, batchId: f.batchId, candidateSha: f.candidateSha, why, at: this.now() };
    this.refused.push(refusal);
    const result = storeWithdrawalIn(this.s, refusal);
    const { state, list } = result;
    for (const field of WITHDRAWAL_LISTS) this.setWithdrawalList(field, state[field] ?? []);
    this.alertAttempts(result.entry, list);
    if (!isFullListRefusal(result)) return;
    this.fullRefusals.push({ ...refusal, list });
    this.note(
      `${f.batchId}: withdrawal of ${head12(sha)} ` +
        (list ? "kept in landWithdrawalsOverflow" : "kept nowhere: both lists are full") +
        "; the full list is recorded at the end of the tick"
    );
  }

  /** this.s[field] = `list`; an empty list leaves no field (documents stay as before). */
  setWithdrawalList(field, list) {
    if (list.length) this.s[field] = list;
    else delete this.s[field];
  }

  /**
   * The stored withdrawals of `shas` go, from both lists: those commits are blessed on purpose
   * (markLanding, a manual bless) or landed (afterLanded), so withdrawing them would be wrong.
   */
  dropWithdrawals(shas) {
    const drop = new Set(shas);
    for (const field of WITHDRAWAL_LISTS) {
      this.setWithdrawalList(
        field,
        (this.s[field] ?? []).filter((w) => !drop.has(w.sha))
      );
    }
  }

  /**
   * Retry each stored withdrawal of both lists (storeWithdrawal; the main list, then the overflow,
   * by the same code): read the land status that decides a
   * withdrawal on its commit (newestAppLandStatus); `success` → write `failure` again. The entry
   * goes once that write succeeds, or when that status is not `success` (withdrawn since, or none:
   * nothing of the queue's to withdraw; a status by a readable other creator changes nothing, and
   * one without a readable creator can only add a reason to withdraw); a refused write keeps it
   * and counts an attempt, and so does a failed read. The count never drops an entry:
   * the queue never gives up on withdrawing a blessing. No event: the error was recorded when the
   * entry was stored, and the entry with its `since` is the record of the retries since (its
   * `attempts` is saved only with a save the tick makes for another reason or the heartbeat,
   * withoutStamp; after a day one `error` event, withRefusalAlert; after an hour the health check
   * reports the queue stalled, dashboard.STALL_WITHDRAWAL_MINUTES). Runs
   * on a paused queue too (a pause must not keep a stray `success` alive) and in every mode
   * (entries stored by live mode survive a switch to shadow; a queue that was never live has none,
   * so it reads nothing); never in a dry-run (which writes nothing).
   */
  async retryWithdrawals() {
    if (this.dryRun) return;
    for (const field of WITHDRAWAL_LISTS) {
      const stored = this.s[field] ?? [];
      if (!stored.length) continue;
      const { kept, stopped } = await this.retryList(stored, field);
      this.setWithdrawalList(field, kept);
      if (stopped) return; // a rate limit: the rest of both lists waits for the next tick
    }
  }

  /**
   * retryWithdrawals for one list: returns the entries kept (each failed one with its attempts
   * counted; an entry refused for WITHDRAWAL_ALERT_MINUTES records one `error` event). A read or
   * a write that fails with a rate limit (isRateLimitError) stops the list there: the entries
   * after it are kept as they are, and `stopped` tells the caller to leave the next list too.
   */
  async retryList(stored, field) {
    const { statusContext } = this.config.landing;
    const kept = [];
    const failed = (w, error) => {
      const next = { ...w, attempts: w.attempts + 1 };
      kept.push(next);
      this.alertAttempts(next, field);
      return isRateLimitError(error);
    };
    for (const [i, w] of stored.entries()) {
      let newest;
      try {
        newest = await this.newestAppLandStatus(w.sha);
      } catch (error) {
        const limited = failed(w, error);
        this.note(
          `could not read the land status of ${head12(w.sha)} (stored withdrawal of ` +
            `${w.batchId}, at least ${w.attempts + 1} failed attempts since ${w.since}): ` +
            error.message
        );
        if (limited) return this.rateLimited(kept, stored.slice(i + 1));
        continue;
      }
      if (newest?.state !== "success") {
        this.note(
          `${w.batchId}: stored withdrawal of ${head12(w.sha)} dropped ` +
            `(the App's ${statusContext} is ${newest?.state ?? "absent"})`
        );
        this.retired.push(w.sha);
        continue;
      }
      try {
        await this.gh.createCommitStatus(w.sha, {
          state: "failure",
          context: statusContext,
          description: `omni-queue ${w.batchId}: landing withdrawn (${w.why})`,
          targetUrl: this.checksUrl(w.candidateSha),
        });
        this.note(
          `${w.batchId}: ${statusContext} withdrawn on ${head12(w.sha)} (${w.why}; ` +
            `at least ${w.attempts} failed attempt(s) since ${w.since})`
        );
        this.retired.push(w.sha);
      } catch (error) {
        const limited = failed(w, error);
        this.note(
          `${w.batchId}: withdrawal of ${statusContext} on ${head12(w.sha)} refused again ` +
            `(at least ${w.attempts + 1} failed attempts since ${w.since}): ` +
            String(error?.message ?? error).slice(0, 200)
        );
        if (limited) return this.rateLimited(kept, stored.slice(i + 1));
      }
    }
    return { kept, stopped: false };
  }

  /** retryList stopped by a rate limit: what it kept, then the untouched rest of the list. */
  rateLimited(kept, rest) {
    this.note("stored withdrawals: rate limited, the rest waits for the next tick");
    return { kept: [...kept, ...rest], stopped: true };
  }

  /** One `error` event when a stored withdrawal has been refused for WITHDRAWAL_ALERT_MINUTES. */
  alertAttempts(entry, field) {
    const before = this.s.history.length;
    this.s = withRefusalAlert(this.s, entry, field, {
      at: this.now(),
      url: this.deps.runUrl ?? undefined,
      statusContext: this.config.landing.statusContext,
    });
    if (this.s.history.length !== before) this.note(this.s.history.at(-1).detail);
  }

  async afterLanded(f, sha) {
    const { label, protectedApprovalLabel } = this.config;
    this.landedBatch = f.batchId; // its land status stays: the commits are on the base
    // config.reuse: a validation of the base that was just left behind can never be reused.
    if (this.s.validated) this.s.validated = this.s.validated.filter((v) => v.baseSha === sha);
    this.landedTip = sha; // the commit a stacked link may have been composed on (settleStack)
    delete this.s.landingsWithoutVerdict; // a landing: the run without a verdict is over
    delete this.s.batchDiscard;
    delete this.s.autoPauseEpisodes;
    // A stored withdrawal of a landed commit (its landing threw after the push went through and
    // the withdrawal was refused) must not write `failure` on the base.
    this.dropWithdrawals(this.landShas(f));
    // The new tip is the candidate (merge-ff) or a squash of the same tree (squash-api, checked by
    // tree-divergence), green on the profile that just ran: a red batch on it blames its PRs
    // without a base check. Recorded like any verdict, it replaces an older one for this SHA.
    this.recordBaseCheck({
      baseSha: sha,
      ref: f.candidateRef,
      status: "green",
      startedAt: f.startedAt,
      signatures: [],
    });
    this.s.counters.landedPrs += f.prs.length;
    this.s.counters.landedBatches += 1;
    this.countPreflightOutcome(f.prs, "falseRed");
    this.event("landed", { batchId: f.batchId, prs: prNumbers(f.prs), sha });
    this.note(`landed ${f.batchId} (${formatPrs(f.prs)}) at ${head12(sha)}`);
    this.growBatchWindow(f);
    if (
      f.lane === "base-repair" &&
      this.s.paused?.reason === "base-red" &&
      !this.overflowKeepsBaseRed(`base repaired by ${formatPrs(f.prs)}`)
    ) {
      // The repair is on the base (live only: a shadow would-land leaves the base red, and its
      // pause lifts only when the tip moves, maybeAutoResume).
      const by = formatPrs(f.prs);
      this.s.paused = null;
      this.event("resumed", { sha, detail: `base repaired by ${by}` });
      this.note(`base-red pause lifted: base repaired by ${by}`);
    }
    for (const pr of f.prs) {
      await this.removeLabel(pr.n, label);
      await this.removeLabel(pr.n, protectedApprovalLabel);
      if (this.s.parked?.[String(pr.n)]) await this.removeLabel(pr.n, this.config.parkedLabel);
      await this.commentPr(
        pr.n,
        `landed:${head12(pr.head)}`,
        [
          `✅ **omni-queue** landed this PR in \`${this.base}\`.`,
          "",
          `- Head: \`${pr.head}\``,
          `- Batch: \`${f.batchId}\` (${f.prs.length} PR(s)), base tip now \`${sha}\``,
          `- Tested candidate: ${this.checksUrl(f.candidateSha)}`,
        ].join("\n")
      );
    }
    return this.afterSegmentGreen(f, sha);
  }

  /** A green (landed or would-land) candidate: continue a bisection, else become idle. */
  async afterSegmentGreen(f, tipAfter = f.candidateSha) {
    this.s.inFlight = null;
    if (!f.bisect) return;
    // config.parallel.elimination: a green landing of PRs of the red set extends the proof's chain;
    // anything else breaks it.
    const bisect =
      f.bisect.redProof === undefined
        ? f.bisect
        : withRedProof(f.bisect, bisectModule.proofAfterGreen(f.bisect.redProof, f, tipAfter));
    const advanced = this.m.bisect.advanceBisection(bisect, "green");
    if (advanced.bisect) {
      const onto = this.shadowStack(advanced.bisect, f.candidateSha, [f.candidateRef]);
      if (this.deferSegments) {
        // recordEarlierLanding runs before the action: composeDeferredSegments decides later.
        this.deferredBisect = { bisect: advanced.bisect, onto };
        return;
      }
      return this.composeSegments(advanced.bisect, { onto });
    }
    this.note(`bisection of ${f.bisect.rootBatchId} finished`);
  }

  /** The candidate's commit is gone from origin (ref deleted, object unreachable): start over. */
  async candidateLost(f) {
    const parked = f.kind === "base-check" ? f.pendingRed : null;
    const prs = parked ? parked.prs : f.prs;
    const bisect = parked ? (parked.bisect ?? null) : f.bisect;
    const detail = `candidate ${f.candidateRef} (${head12(f.candidateSha)}) is gone from origin`;
    this.event("error", {
      batchId: f.batchId,
      prs: prNumbers(prs),
      sha: f.candidateSha,
      detail: `${detail}; recomposing ${formatPrs(prs)}`,
    });
    this.note(`${detail}: recomposing ${formatPrs(prs)}`);
    return this.recompose(prs, bisect, {
      onto: this.shadowStack(bisect, f.baseSha, []),
      lane: parked ? parked.lane : f.lane,
    });
  }

  /** An open divergence issue exists although the state has no pause: restore the pause. */
  pauseForDivergence(f, issue) {
    this.setPaused({
      reason: "tree-divergence",
      since: this.now(),
      baseSha: f.baseSha,
      detail: `divergence issue #${issue.number} is open: close it, then resume the queue`,
      issue: issue.number,
    });
    this.s.inFlight = null;
    this.event("tree-divergence", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: `issue #${issue.number} still open: ${f.batchId} not landed`,
    });
    this.note(`paused: tree divergence issue #${issue.number} is open`);
  }

  async onTreeDivergence(f, result) {
    const title = divergenceTitle(this.base);
    const body = [
      `omni-queue paused \`${this.base}\`: after the squash-api landing of batch \`${f.batchId}\` the`,
      "tree of the base differs from the tree that CI validated.",
      "",
      `- Candidate: \`${f.candidateSha}\` (tree \`${f.treeSha}\`)`,
      `- Base tree after landing: \`${result.actualTree ?? "unknown"}\``,
      `- PRs merged: ${(result.merged ?? []).map((n) => `#${n}`).join(", ") || "none"}`,
      `- Batch: ${formatPrs(f.prs)}`,
      this.deps.runUrl ? `- Run: ${this.deps.runUrl}` : null,
      "",
      "Investigate and fix the base if needed, close this issue, then resume the queue",
      "(`workflow_dispatch` action `resume`). While this issue is open, squash-api landings stay",
      "paused.",
    ]
      .filter((line) => line !== null)
      .join("\n");
    // The issue is labeled so the next tick can find it even if this tick's state save is lost.
    const existing = await this.openDivergenceIssue();
    let issue = existing?.number ?? null;
    if (existing) await this.comment(existing.number, `divergence:${f.batchId}`, body);
    else if (this.dryRun) this.note(`would open issue "${title}"`);
    else issue = (await this.voice.createIssue({ title, body, labels: [DASHBOARD_LABEL] })).number;
    this.setPaused({
      reason: "tree-divergence",
      since: this.now(),
      baseSha: f.baseSha,
      detail: `squash-api landing of ${f.batchId} produced tree ${result.actualTree ?? "?"}`,
      issue,
    });
    this.s.inFlight = null;
    this.event("tree-divergence", {
      batchId: f.batchId,
      prs: result.merged ?? [],
      sha: f.candidateSha,
      detail: `expected tree ${f.treeSha}, got ${result.actualTree ?? "unknown"}`,
    });
    this.note(`paused: tree divergence after landing ${f.batchId}`);
  }

  async annotationsFor(failures) {
    const byRun = {};
    for (const run of failures) {
      try {
        byRun[run.id] = await this.gh.listCheckRunAnnotations(run.id);
      } catch (error) {
        this.note(`annotations of check run ${run.id} unavailable: ${error.message}`);
        byRun[run.id] = [];
      }
    }
    return byRun;
  }

  async findBaseRedIssue() {
    const title = baseRedTitle(this.base);
    const issues = await this.gh.listIssues({ labels: [BASE_RED_LABEL], state: "open" });
    return issues.find((issue) => issue.title === title) ?? null;
  }

  /**
   * The re-run fields of a verdict on candidate `f` (afterRerunFields), or none: the verdict is
   * after a re-run when `jobs` says which jobs were re-run (the record of the re-run, or the runs
   * found re-run already), or when the tick listed a concluded later attempt of one of the
   * candidate's push runs (a re-run by a tick that died before its save, or by a person).
   */
  verdictAfterRerun(f, jobs) {
    if (jobs?.length) return afterRerunFields(jobs);
    return this.rerunConcluded.has(f.candidateRef) ? afterRerunFields(null) : {};
  }

  /**
   * `rerun` and the re-run fields of the checks-red event of batch `f`. `waited` is what
   * waitForRerun answered and `rerun` what the re-run step did. A red classified after the queue
   * gave up on a re-run (it never started, or did not conclude in time) is the failure from
   * BEFORE the re-run: `gave-up`, and never `afterRerun`.
   */
  redRerunFields(f, waited, rerun) {
    if (waited === "gave-up" || rerun.gaveUp) return { rerun: "gave-up" };
    const jobs = waited === "concluded" ? f.rerun.jobs : rerun.rerunJobs;
    return { rerun: rerunState(rerun), ...this.verdictAfterRerun(f, jobs) };
  }

  async onRed(f, failures, advisory = []) {
    const waited = await this.waitForRerun(f, failures);
    if (waited === "wait") return;
    const names = failures.map((run) => run.name).join(", ") || "unknown";
    const annotations = await this.annotationsFor(failures);
    const signatures = this.m.classify.extractSignatures(failures, annotations);

    if (f.kind === "base-check") {
      const own = this.m.classify.classifyRed({
        signatures,
        baseSha: f.baseSha,
        baseCheck: null,
        aggregateChecks: this.config.aggregateChecks,
      });
      if (own.kind === "infra") {
        return this.infraPath(f, `base-check infra failure: ${own.detail}`, failures);
      }
      this.event("checks-red", {
        batchId: f.batchId,
        sha: f.candidateSha,
        detail: withAdvisory(`base-check red: ${names}`, advisory),
        failedChecks: failedChecksOf(failures),
        ...advisoryFields(advisory),
        rerun: rerunState(null),
      });
      // A job that hits its time limit on the bare base is a failure of that job on the base,
      // even next to other failures: recorded as a hang, a batch that hangs on the same job
      // matches it by check name instead of being blamed for what the base cannot pass.
      const hangOnBase = this.m.classify.hangSignatures(failures, annotations);
      return this.settleBaseCheck(f, [...signatures, ...hangOnBase], "red");
    }

    const verdict = this.m.classify.classifyRed({
      signatures,
      baseSha: f.baseSha,
      baseCheck: this.baseVerdict(f.baseSha),
      aggregateChecks: this.config.aggregateChecks,
    });
    let deterministic = classifyModule.deterministicFailures({
      failures,
      signatures,
      checks: this.config.deterministicChecks,
      failedSteps: this.failedSteps,
      annotations,
    });
    // config.parallel.elimination: only these may prove a red set; the M11 retry below only with
    // config.confirmedRetryProof.
    const listedDeterministic = deterministic;
    // M11: a test job that already ran its failed files again, and saw each fail again.
    if (!deterministic.length && this.rerunApplies(f, verdict)) {
      deterministic = await this.confirmedRetryFailures(f, failures, signatures, annotations);
      // A red an M11 confirmed retry decided: onPrRed keeps the root batch's checks too.
      this.redConfirmed = deterministic.length ? f.candidateRef : null;
    }
    const rerun = this.rerunApplies(f, verdict, deterministic)
      ? await this.rerunFailed(f, failures, verdict)
      : { wait: false, skipped: this.rerunSkipped(f, verdict, deterministic) };
    if (rerun.wait) return; // nothing classified yet: the candidate's runs have not concluded
    // config.parallel.elimination: a red of config.deterministicChecks proves this candidate's PRs
    // red (onPrRed). An M11 confirmed retry does only with config.confirmedRetryProof: its two runs
    // shared one runner, and only the run of the PR alone on a new runner rules out a fault of
    // that runner, the run elimination skips.
    this.redDeterministic = {
      ref: f.candidateRef,
      checks: this.confirmedRetryProofOn() ? deterministic : listedDeterministic,
    };
    // A batch red again after its failed jobs were re-run is the same red batch: counted once.
    if (!f.rerun) this.s.counters.redBatches += 1;
    const noRerun = rerun.refused ? `re-run refused (${rerun.refused})` : rerun.skipped;
    // config.parallel.stacked: the green link above holds every PR of f, tested on the same tip.
    // That is a flake signal for this red, named on the event; it lands nothing (the PRs of f
    // land on the link above only after an infrastructure red, landOverInfra).
    const above = verdict.kind === "pr-red" && !rerun.flaky ? this.greenLinkAbove(f) : null;
    const flake = above
      ? `flake signal: ${above.batchId} above it, with these PRs and ${formatPrs(above.prs)}, ` +
        "is green (not landed on it)"
      : null;
    const what = [names, noRerun, flake].filter(Boolean).join("; ");
    const rerunFields = this.redRerunFields(f, waited, rerun);
    // A red read after the re-run of its failed jobs: onPrRed keeps the root batch's checks.
    this.redAfterRerun = rerunFields.afterRerun ? f.candidateRef : null;
    const red = this.event("checks-red", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail: withAdvisory(what, advisory),
      failedChecks: failedChecksOf(failures),
      ...advisoryFields(advisory),
      ...rerunFields,
    });
    if (rerun.skipped) this.note(`${f.batchId}: ${rerun.skipped}`);
    this.note(`${f.batchId} red (${names}): ${verdict.kind}`);
    // Blamed on its PRs, and no re-run still to wait for: the suspects, a hint (attachSuspects).
    if (verdict.kind === "pr-red" && !rerun.flaky) {
      this.requestSuspects(f, failures, annotations, red);
    }
    if (rerun.flaky) {
      this.event("flaky-rerun", rerun.flaky); // the verdict waits for the re-run (waitForRerun)
      return;
    }
    return this.followRedVerdict(f, failures, signatures, verdict, names);
  }

  /**
   * M14: remember red candidate `f` (classified red because of its PRs, after the re-run) for
   * attachSuspects, with its failed jobs (`failures`): only the real jobs that concluded
   * `failure`, never an aggregate gate (config.aggregateChecks: its log only names the jobs it
   * waited on), each with the text of its annotations (`annotations`, already read). `event` is
   * the checks-red event the suspects go into. No such job, or a candidate of one PR (a batch of
   * one, the last segment of a bisection: it is the culprit already): nothing to read, nothing
   * remembered.
   */
  requestSuspects(f, failures, annotations, event) {
    if ((f.prs ?? []).length < 2) return;
    const aggregate = new Set(this.config.aggregateChecks ?? []);
    const jobs = failures
      .filter(
        (run) =>
          run?.conclusion === "failure" &&
          Number.isSafeInteger(run.id) &&
          (run.appSlug ?? "github-actions") === "github-actions" &&
          !aggregate.has(classifyModule.normalizeCheckName(run.name))
      )
      .map((run) => ({
        id: run.id,
        name: String(run.name),
        annotations: (annotations[run.id] ?? [])
          .map((a) => `${a.title ?? ""}\n${a.message ?? ""}`)
          .join("\n"),
      }));
    if (!jobs.length) return;
    this.suspectRequest = {
      event,
      batchId: f.batchId,
      sha: f.candidateSha,
      prs: (f.prs ?? []).map((pr) => ({ n: pr.n, head: pr.head })),
      jobs,
    };
  }

  /**
   * M14: the suspects of the candidate requestSuspects remembered (suspects.collectSuspects),
   * written into its checks-red event as `suspects` ([] = nobody named). Runs after
   * snapshotQueue, whose PR snapshots carry each PR's files: no read of its own for them. Reads
   * within config-free fixed limits (suspects.SUSPECT_BUDGET; deps.suspectBudget in tests): the
   * failed jobs' logs, the failing tests' sources at the candidate SHA, the src/app tree for a
   * Playwright spec, each read once (no retry) with the time left before the deadline, aborted
   * when it passes: no read outlives this call. A hint and nothing else: no label, no withdrawal,
   * no change to the bisection. A PR not in this tick's snapshot at the candidate's head, a failed
   * read, the budget or the time limit: no field, one line in the log, the tick goes on as before.
   * A src/app tree that cannot be read only skips R4 (the line says so).
   */
  async attachSuspects() {
    const request = this.suspectRequest;
    this.suspectRequest = null;
    if (!request) return;
    const { event, batchId, sha } = request;
    const prs = [];
    for (const pr of request.prs) {
      const known = this.pullFiles.get(pr.n);
      if (known?.head !== pr.head) {
        this.note(
          `${batchId}: suspects not computed (hint only): #${pr.n} is not in this tick's queue ` +
            `snapshot at head ${head12(pr.head)} (it left the queue, or its head moved)`
        );
        return;
      }
      prs.push({ number: pr.n, files: known.files });
    }
    const budget = { ...SUSPECT_BUDGET, ...(this.deps.suspectBudget ?? {}) };
    let found;
    try {
      found = await collectSuspects({
        jobs: request.jobs,
        prs,
        budget,
        // Each read gets the time left and the abort of the deadline, and is tried once.
        readLog: (job, { signal, timeoutMs }) =>
          this.gh.readJobLogTail(job.id, {
            maxBytes: budget.logBytes,
            tailBytes: budget.tailBytes,
            timeoutMs,
            signal,
          }),
        readSource: async (file, { signal, timeoutMs }) =>
          (await this.gh.getFileContent(file, sha, { retry: false, timeoutMs, signal }))?.content ??
          null,
        readAppFiles: ({ signal, timeoutMs }) =>
          this.gh.listTreeFiles("src/app", sha, { retry: false, timeoutMs, signal }),
      });
    } catch (error) {
      this.note(`${batchId}: suspects not computed (hint only): ${error?.message ?? error}`);
      return;
    }
    const kept = validEventFields({ suspects: found.suspects });
    if (!("suspects" in kept) || !this.s.history.includes(event)) {
      this.note(`${batchId}: suspects not recorded (hint only): no valid field or no event`);
      return;
    }
    event.suspects = kept.suspects;
    const named = kept.suspects
      .map((s) => `${s.prs.map((n) => `#${n}`).join(", ")} (${s.rule}) in ${s.job}`)
      .join("; ");
    const { logs, sources, appTree } = found.reads;
    const skipped = found.skipped?.length ? `; ${found.skipped.join("; ")}` : "";
    this.note(
      `${batchId}: suspects (hint only): ${named || "nobody named"}; read ${logs} log(s), ` +
        `${sources} source(s), ${appTree} src/app tree(s)${skipped}`
    );
  }

  /**
   * Whether red candidate `f`, classified `verdict`, has its failed jobs re-run once before
   * anyone is blamed: only a batch or an ordinary bisection segment (never a base check, an infra
   * retry or a segment of a hang bisection), only when the verdict would blame a PR or test the
   * base (`pr-red`, `needs-base-check`), once per candidate (no `rerun` record for its ref), and
   * only with config.flakyReruns. An `infra` verdict keeps the infra path (a job that hit its
   * time limit included); `base-red` blames nobody. Never when one of its failures is
   * `deterministic` (classify.deterministicFailures, config.deterministicChecks: a listed check
   * that failed in a step of its own): that failure alone makes the candidate red and a re-run
   * cannot change it, so the candidate is classified at once, without waiting for its other jobs.
   */
  rerunApplies(f, verdict, deterministic = []) {
    return (
      deterministic.length === 0 &&
      this.config.flakyReruns > 0 &&
      f.kind === "batch" &&
      f.attempts === 0 &&
      !f.bisect?.hang &&
      f.rerun?.ref !== f.candidateRef &&
      (verdict.kind === "pr-red" || verdict.kind === "needs-base-check")
    );
  }

  /**
   * M11: the check, as one name without shard suffix, of the first failure of red candidate `f`
   * whose job (a check of config.confirmedRetryChecks) ran its failed test files once more and
   * saw every one of them fail again: classify.retryEvidenceRuns picks the runs worth a read
   * (annotations already read, `annotations`), and classify.confirmedRetryIn reads the verdict
   * that scripts/ci/run-tests-with-retry.mjs left in this attempt's job log, after its
   * annotations. Only for a candidate that is not a lane batch, of two PRs or more (of one PR
   * too with config.confirmedRetryProof). That failure is deterministic for rerunApplies: the
   * re-run would repeat what the job did already. No list, no such job, a log that cannot be read
   * or any other verdict: [] and today's path (wait for the candidate's runs, re-run its failed
   * jobs).
   * @returns {Promise<string[]>}
   */
  async confirmedRetryFailures(f, failures, signatures, annotations) {
    // The second run of the failed files ran on the SAME runner: a fault of that runner (a port
    // held by an orphan process, a slow or full disk, a shared TMPDIR) fails them again. Only a
    // candidate of several PRs, out of the lanes, may skip the re-run: its bisection runs every
    // segment again on new runners. A batch of one would be dequeued at once: only when
    // config.confirmedRetryProof accepts that risk. A lane batch never.
    if (f.lane) return [];
    if ((f.prs ?? []).length < 2 && !this.confirmedRetryProofOn()) return [];
    return this.readConfirmedRetry(f.batchId, failures, signatures, annotations);
  }

  /**
   * M11: the check (one name, without shard suffix) of the first failure among `failures` whose
   * job, a check of config.confirmedRetryChecks, printed the verdict `confirmed`
   * (classify.retryEvidenceRuns picks the runs worth a read, classify.confirmedRetryIn reads the
   * verdict). At most RETRY_EVIDENCE_LOGS logs, each read once within RETRY_EVIDENCE_TIMEOUT_MS.
   * No list, no such job, an unreadable log or another verdict: []. `batchId` names the log lines.
   * @returns {Promise<string[]>}
   */
  async readConfirmedRetry(batchId, failures, signatures, annotations) {
    const checks = this.config.confirmedRetryChecks ?? [];
    if (!checks.length) return [];
    const runs = classifyModule.retryEvidenceRuns({
      failures,
      signatures,
      checks,
      failedSteps: this.failedSteps,
      annotations,
    });
    for (const run of runs.slice(0, RETRY_EVIDENCE_LOGS)) {
      let log;
      try {
        log = await this.gh.readJobLogTail(run.id, { timeoutMs: RETRY_EVIDENCE_TIMEOUT_MS });
      } catch (error) {
        this.note(
          `${batchId}: log of ${run.name} unreadable, its retry verdict unknown: ` +
            `${error?.message ?? error}`
        );
        continue;
      }
      if (classifyModule.confirmedRetryIn(log, annotations?.[run.id] ?? [])) {
        this.note(`${batchId}: every failed test of ${run.name} failed twice in its job`);
        return [classifyModule.normalizeCheckName(run.name)];
      }
    }
    return [];
  }

  /**
   * Why red candidate `f` is classified without the re-run that was due (rerunApplies but for
   * its `deterministic` failures): the text of the log line and of the `checks-red` detail.
   * Undefined when no re-run was due anyway, or when no failure is deterministic.
   */
  rerunSkipped(f, verdict, deterministic) {
    if (!deterministic.length || !this.rerunApplies(f, verdict)) return undefined;
    return `re-run skipped: deterministic failure in ${jobList(deterministic)}`;
  }

  /**
   * The push workflow runs of candidate `f`'s own ref and commit (pushRunsOf: the lagging
   * filtered listing, plus the runs its check runs name, the filters re-checked so that neither
   * widens what the re-run reads).
   */
  async candidatePushRuns(f) {
    const checkRuns = await this.gh.listCheckRuns(f.candidateSha);
    return this.pushRunsOf(f.candidateSha, f.candidateRef, checkRuns);
  }

  /** True once config.checksTimeoutMinutes have passed since candidate `f` started (tick clock). */
  pastChecksTimeout(f) {
    const elapsed = Date.parse(this.now()) - Date.parse(f.startedAt);
    return elapsed >= this.config.checksTimeoutMinutes * 60_000;
  }

  /**
   * The re-run step of red candidate `f`, which rerunApplies, before it is classified. GitHub
   * re-runs the failed jobs of a completed workflow run only, and a candidate turns red at its
   * first failed job while its runs still go on, so:
   *  - a push run of the ref at attempt 2 or later that is not completed is a re-run in flight,
   *    whoever asked for it (a tick that died after its call and before its save, a person):
   *    adopted as `inFlight.rerun` without a call or a `flaky-rerun` event, and waited for;
   *  - another push run of the ref not completed: waited for, nothing stored;
   *  - both waits end at config.checksTimeoutMinutes from the candidate's start: then the
   *    candidate is classified without a re-run;
   *  - every run completed: the failed ones at their first attempt are re-run (the App's client,
   *    this.gh), `inFlight.rerun` is stored and the `flaky-rerun` event is returned for onRed to
   *    record after `checks-red`. A run at a later attempt is never re-run again.
   * A wait takes a batch stored at the landing stage back to testing (no blessing while it is
   * red). A failed listing or a refused call is returned as `refused` for the `checks-red`
   * detail. A dry-run plans the re-run without calling GitHub (like a push).
   * A re-run in flight that is past that bound and not waited for is answered as `gaveUp`; failed
   * runs that were all re-run already as `rerunJobs` (the jobs of those runs that still fail).
   * @returns {Promise<{wait: boolean, refused?: string, flaky?: object, gaveUp?: boolean,
   *                    rerunJobs?: string[]}>}
   */
  async rerunFailed(f, failures, verdict) {
    let runs;
    try {
      runs = await this.candidatePushRuns(f);
    } catch (error) {
      this.note(`${f.batchId}: workflow runs unreadable, failed jobs not re-run: ${error.message}`);
      return { wait: false, refused: "workflow runs unreadable" };
    }
    const open = runs.filter((run) => run.status !== "completed");
    const inFlight = open.filter((run) => run.runAttempt > 1);
    if (open.length && this.pastChecksTimeout(f)) {
      this.note(
        inFlight.length
          ? `${f.batchId}: the re-run of its failed jobs has not concluded after ` +
              `${this.config.checksTimeoutMinutes} min: classifying the failure`
          : `${f.batchId}: ${open.length} run(s) of ${f.candidateRef} not concluded after ` +
              `${this.config.checksTimeoutMinutes} min: failed jobs not re-run`
      );
      // A re-run in flight that is not waited for any longer: the old failure is classified.
      return { wait: false, gaveUp: inFlight.length > 0 };
    }
    if (inFlight.length) {
      const rerun = this.rerunRecord(f, failures, inFlight);
      this.s.inFlight = { ...f, rerun };
      this.leaveLandingStage(this.s.inFlight);
      // The red batch is counted here: when it is classified, onRed finds the record and does
      // not count it again (the tick that asked for this re-run, if any, died before its save).
      this.s.counters.redBatches += 1;
      this.note(
        `${f.batchId}: a re-run of its failed jobs is in flight (workflow run ` +
          `${rerun.runIds.join(", ")}): waiting for it, not re-run again`
      );
      return { wait: true };
    }
    if (open.length) {
      this.note(
        `${f.batchId}: waiting for ${open.length} run(s) of ${f.candidateRef} to conclude ` +
          "before re-running the failed jobs"
      );
      this.leaveLandingStage(f);
      return { wait: true };
    }
    const failed = runs.filter((run) => FAILED_CONCLUSIONS.has(run.conclusion));
    const fresh = failed.filter((run) => !(run.runAttempt > 1));
    if (!fresh.length) {
      this.note(
        failed.length
          ? `${f.batchId}: its failed push run(s) were re-run already: not re-run again`
          : `${f.batchId}: no failed push run to re-run`
      );
      // Re-run already (a tick that died after asking, or a person): this red is the re-run's.
      if (!failed.length) return { wait: false };
      return { wait: false, rerunJobs: this.rerunRecord(f, failures, failed).jobs };
    }
    const accepted = [];
    const refusals = [];
    for (const run of fresh) {
      if (this.dryRun) {
        this.note(`would re-run the failed jobs of workflow run ${run.id}`);
        accepted.push(run);
        continue;
      }
      try {
        await this.gh.rerunFailedJobs(run.id);
        accepted.push(run);
      } catch (error) {
        const status = error?.status ? ` (${error.status})` : "";
        this.note(
          `${f.batchId}: re-run of workflow run ${run.id} refused${status}: ${error.message}`
        );
        refusals.push(error?.status ? String(error.status) : String(error?.message ?? error));
      }
    }
    const refused = refusals.length ? refusalReason(refusals) : undefined;
    if (!accepted.length) return { wait: false, refused };
    const rerun = this.rerunRecord(f, failures, accepted);
    const next = { ...f, rerun };
    this.s.inFlight = next;
    // A batch stored at the landing stage keeps no blessing while its jobs run again.
    this.leaveLandingStage(next);
    const segment = f.bisect?.segments?.[0] ?? f.prs;
    const then =
      verdict.kind === "needs-base-check"
        ? "a base check"
        : segment.length === 1
          ? `dequeuing #${segment[0].n}`
          : "bisecting";
    const jobs = jobList(rerun.jobs);
    this.note(`${f.batchId}: failed jobs re-run once (${jobs}) before ${then}`);
    return {
      wait: false,
      refused,
      flaky: {
        batchId: f.batchId,
        prs: prNumbers(f.prs),
        sha: f.candidateSha,
        detail: `re-running the failed jobs of ${f.batchId} once (${jobs}) before ${then}`,
      },
    };
  }

  /**
   * `inFlight.rerun` for candidate `f` whose push runs `runs` re-run their failed jobs: the jobs
   * are the failures whose check suite belongs to one of those runs (all of them when none can be
   * matched, so waitForRerun still has the old failures to wait on); `afterMs` the newest GitHub
   * timestamp this tick read of `f`'s checks (`observedMs`, the in-flight candidate's by default):
   * a result after it belongs to the re-run.
   */
  rerunRecord(f, failures, runs, observedMs = this.inFlightObservedMs) {
    const suites = new Set(runs.map((run) => run.checkSuiteId));
    const names = (list) => [...new Set(list.map((run) => run.name))];
    const matched = names(failures.filter((run) => suites.has(run.checkSuiteId)));
    return {
      ref: f.candidateRef,
      requestedAt: this.now(),
      afterMs: observedMs ?? Date.parse(this.now()),
      runIds: runs.map((run) => run.id),
      jobs: matched.length ? matched : names(failures),
    };
  }

  /**
   * Whether red candidate `f`, whose failed jobs were re-run (inFlight.rerun on this ref), still
   * waits for the re-run's verdict: "wait", "concluded" (the failures read are the re-run's),
   * "gave-up" (the queue stops waiting: the failures read are the ones from before the re-run),
   * or null for a candidate with no re-run on its ref. Only the runs in `rerun.runIds` (the runs
   * it re-ran or adopted) are looked at:
   *  - one of them at attempt 2 or later is not completed: waited for up to
   *    config.checksTimeoutMinutes from the candidate's start (never cut short by
   *    RERUN_START_MINUTES), then given up;
   *  - such an attempt is completed: concluded, its verdict is the one read;
   *  - none of them shows a later attempt yet (or the runs cannot be read): waited for while
   *    every failure of a re-run job started at or before `rerun.afterMs` (the old failure, not
   *    the re-run's verdict), at most RERUN_START_MINUTES after the request; then the re-run is
   *    taken as never started and given up, and the old failure is classified.
   * A wait takes a batch stored at the landing stage back to testing.
   * @returns {Promise<"wait"|"concluded"|"gave-up"|null>}
   */
  async waitForRerun(f, failures) {
    const rerun = f.rerun;
    if (!rerun || rerun.ref !== f.candidateRef) return null;
    let runs = null;
    try {
      runs = await this.candidatePushRuns(f);
    } catch (error) {
      this.note(
        `${f.batchId}: workflow runs unreadable while its re-run is awaited: ${error.message}`
      );
    }
    if (runs) {
      // Only the runs this record re-ran (or adopted): another run of the ref that a person
      // re-ran earlier says nothing about whether this re-run has started or concluded.
      runs = runs.filter((run) => rerun.runIds.includes(run.id));
      const inFlight = runs.filter((run) => run.runAttempt > 1 && run.status !== "completed");
      if (inFlight.length) {
        if (this.pastChecksTimeout(f)) {
          this.note(
            `${f.batchId}: the re-run of its failed jobs has not concluded after ` +
              `${this.config.checksTimeoutMinutes} min: classifying the failure`
          );
          return "gave-up";
        }
        this.note(
          `${f.batchId}: waiting for the re-run of its failed jobs (${jobList(rerun.jobs)}): ` +
            `${inFlight.length} run(s) of ${f.candidateRef} not concluded`
        );
        this.leaveLandingStage(f);
        return "wait";
      }
      if (runs.some((run) => run.runAttempt > 1)) return "concluded"; // read its verdict
    }
    const watched = failures.filter((run) => rerun.jobs.includes(run.name));
    const old = (run) => {
      const at = resultTime(run);
      return at === null || at <= rerun.afterMs;
    };
    // A re-run job that no longer fails, or fails with a newer result: the re-run's verdict.
    if (!watched.length || !watched.every(old)) return "concluded";
    const waited = Date.parse(this.now()) - Date.parse(rerun.requestedAt);
    if (waited >= RERUN_START_MINUTES * 60_000) {
      this.note(
        `${f.batchId}: the re-run of its failed jobs has not started after ` +
          `${RERUN_START_MINUTES} min: classifying the old failure`
      );
      return "gave-up";
    }
    this.note(`${f.batchId}: waiting for the re-run of its failed jobs (${jobList(rerun.jobs)})`);
    this.leaveLandingStage(f);
    return "wait";
  }

  /**
   * The finished verdict on `baseSha` that decides a red batch on it: green, red, or timeout (a
   * base check that never produced a result; it cannot be redone for the same SHA, so a red batch
   * on that base is PR-red rather than the start of another base check).
   */
  baseVerdict(baseSha) {
    return (
      this.s.baseChecks.find(
        (b) => b.baseSha === baseSha && ["green", "red", "timeout"].includes(b.status)
      ) ?? null
    );
  }

  /** Act on the classification of red batch `f` (from onRed, or onRepeatedHang for a hang). */
  async followRedVerdict(f, failures, signatures, verdict, names) {
    switch (verdict.kind) {
      case "infra":
        return this.infraPath(f, verdict.detail || names, failures);
      case "needs-base-check":
        return this.startBaseCheck(f, signatures);
      case "base-red":
        return this.onBaseRed(f, redDetail(verdict));
      case "pr-red":
        // A pr-red resting on a base check that timed out (verdict.baseTimedOut: no base-red
        // evidence) is bisected like any red batch but is not a confirmed red batch: the
        // adaptive window does not shrink.
        return this.onPrRed({ ...f, failures, signatures }, { confirmed: !verdict.baseTimedOut });
      default:
        throw new Error(`unknown red classification: ${verdict.kind}`);
    }
  }

  /**
   * Record the verdict of base check `f` (`status` "red" with the base's `signatures`, or
   * "timeout": no result after its retries), clear it, and settle the batch parked behind it:
   * base-red pause when its failures match the base's, otherwise PR-red (bisection / culprit). A
   * timed-out base check gives no base-red evidence (classifyRed → pr-red).
   */
  async settleBaseCheck(f, signatures, status) {
    const baseCheck = {
      baseSha: f.baseSha,
      ref: f.candidateRef,
      status,
      startedAt: f.startedAt,
      signatures,
    };
    this.recordBaseCheck(baseCheck);
    this.s.inFlight = null;
    const parked = f.pendingRed;
    if (!parked) return;
    const verdict = this.m.classify.classifyRed({
      signatures: parked.signatures,
      baseSha: f.baseSha,
      baseCheck,
      aggregateChecks: this.config.aggregateChecks,
    });
    this.note(`base-check ${head12(f.baseSha)} ${status}: the parked batch is ${verdict.kind}`);
    if (verdict.kind === "base-red") {
      // commented on the base-red issue when one is open (pauseBaseRed)
      return this.onBaseRed({ ...parked, baseSha: f.baseSha }, redDetail(verdict));
    }
    const ref = this.parkedRef(parked);
    const parkedFailures = await this.failuresOf(
      parked.candidateSha,
      f.startedAt,
      ref,
      parked.batchId
    );
    // A timed-out base check gave no evidence either way: the parked batch goes the PR-red way
    // (bisection / culprit) but is not a confirmed red batch, so the window does not shrink.
    return this.onPrRed(
      { ...parked, failures: parkedFailures, baseSha: f.baseSha, candidateRef: ref },
      { confirmed: status !== "timeout" }
    );
  }

  /**
   * Signatures of the hanging jobs when every failure of `failures` is hang-shaped
   * (classify.isHangShaped), else null. An aggregate gate with no test-level key next to other
   * failures only repeats them (as in classifyRed) and is left out.
   */
  async repeatedHang(failures) {
    if (!failures.length) return null;
    const annotations = await this.annotationsFor(failures);
    const signatures = this.m.classify.extractSignatures(failures, annotations);
    const aggregate = new Set(this.config.aggregateChecks ?? []);
    const own = failures.filter((_, i) => signatures[i].key || !aggregate.has(signatures[i].check));
    if (!own.length) return null;
    const hang = this.m.classify.hangSignatures(own, annotations);
    return hang.length === own.length ? hang : null;
  }

  /**
   * The same job timed out on every attempt of `f` (or once inside a hang bisection): a
   * suspected hanging test, not the machine. A base check settles its parked batch with the hang
   * as the base's failure; a batch is classified like any red batch with the hang signatures
   * (base check first when the base has no verdict, then bisection with `hang: true`).
   */
  async onRepeatedHang(f, failures, hang) {
    const checks = new Set(hang.map((s) => s.check));
    const jobs =
      failures
        .filter((run) => checks.has(classifyModule.normalizeCheckName(run.name)))
        .map((run) => run.name)
        .join(", ") || [...checks].join(", ");
    const runs = f.attempts + 1;
    this.event("hang-suspected", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail:
        `${jobs} timed out on ${runs} run(s) of this candidate` +
        `${f.bisect?.hang ? " (hang bisection: not retried)" : ""}: suspected hanging test`,
    });
    if (f.kind === "base-check") {
      this.note(`base-check ${head12(f.baseSha)}: ${jobs} timed out on the bare base too`);
      return this.settleBaseCheck(f, hang, "red");
    }
    const verdict = this.m.classify.classifyRed({
      signatures: hang,
      baseSha: f.baseSha,
      baseCheck: this.baseVerdict(f.baseSha),
      aggregateChecks: this.config.aggregateChecks,
    });
    this.note(`${f.batchId}: ${jobs} timed out on every run, suspected hang: ${verdict.kind}`);
    // the count travels with the red batch (and its parked copy) to the culprit comment
    return this.followRedVerdict({ ...f, timedOutRuns: runs }, failures, hang, verdict, jobs);
  }

  /**
   * Start of a retry whose ref a lost tick already pushed: results newer than the failed attempt
   * (GitHub clock, not the runner's) belong to the retry. Falls back to now when none was read.
   */
  retryCutoff() {
    if (this.inFlightObservedMs === null) return this.now();
    return new Date(Math.min(this.inFlightObservedMs + 1, Date.parse(this.now()))).toISOString();
  }

  /**
   * Infrastructure failure of `f` (`failures`: its failing runs, [] for a queue-level timeout):
   * retry the same SHA under a new ref while retries are left, then pause. Exception: when the
   * retries are used up (or `f` is a segment of a hang bisection) and every failure of every run
   * of `f` was a job that hit its time limit, the job hangs on this code: onRepeatedHang, not a
   * pause. A retry carries `timedOutRuns` only while that still holds.
   */
  async infraPath(f, detail, failures = []) {
    const retryLeft = f.attempts < this.config.infraRetries;
    // A hang needs EVERY run of this candidate to have been only job timeouts: this one, and each
    // earlier one counted in timedOutRuns (absent in an older document: not known, no hang).
    const hang = await this.repeatedHang(failures);
    const everyRunTimedOut = Boolean(hang) && (f.timedOutRuns ?? 0) === f.attempts;
    if (everyRunTimedOut && (!retryLeft || f.bisect?.hang)) {
      return this.onRepeatedHang(f, failures, hang);
    }
    // config.parallel.stacked: the link above holds every PR of f and is already green.
    const above = this.greenLinkAbove(f);
    if (above) return this.landOverInfra(f, above, detail);
    if (retryLeft) {
      const attempts = f.attempts + 1;
      // A base-check ref names its SHA once (basecheck-<sha12>-r<n>); a batch ref appends it.
      const baseCheck = f.kind === "base-check";
      const batchId = baseCheck
        ? `basecheck-${head12(f.baseSha)}-r${attempts}`
        : retryBatchId(f.batchId, attempts);
      const ref = baseCheck
        ? baseCheckRef(this.base, f.baseSha, attempts)
        : candidateRef(this.base, batchId, f.candidateSha);
      const pushedAt = this.now();
      const sources = baseCheck ? [f.candidateRef, this.base] : [f.candidateRef];
      const pushed = await this.pushRef(f.candidateSha, ref, sources);
      if (pushed === "lost") return this.candidateLost(f);
      const startedAt = pushed === "existed" ? this.retryCutoff() : pushedAt;
      const rest = { ...f };
      delete rest.timedOutRuns; // carried only while every run so far timed out
      // landAttempts stays: the same candidate SHA is tested again (only a new candidate or an
      // operator's pause or resume starts the count again).
      delete rest.rerun; // a new ref: its runs are not the re-run's (the retry is never re-run)
      delete rest.freezeHold; // a new run, a new startedAt: the in-flight clock starts again
      this.s.inFlight = {
        ...rest,
        batchId,
        candidateRef: ref,
        attempts,
        startedAt,
        stage: "testing",
        ...(storedLandAttempts(f) > 0 ? { landAttempts: storedLandAttempts(f) } : {}),
        ...(everyRunTimedOut ? { timedOutRuns: attempts } : {}),
      };
      this.s.counters.ciRuns += 1;
      this.event("infra-retry", {
        batchId,
        prs: prNumbers(f.prs),
        sha: f.candidateSha,
        detail: `retry ${attempts}/${this.config.infraRetries}: ${detail}`,
      });
      this.note(`infra failure on ${f.batchId}: retrying the same SHA as ${batchId}`);
      return;
    }
    if (f.lane === "base-repair" && this.s.paused?.reason === "base-red") {
      // A base repair whose CI fails for infrastructure says nothing about the base: the batch is
      // dropped and the base-red pause stays, with what its issue says (it resumes when the base
      // moves). The repair PR keeps its labels: its lane composes it again, a new candidate, until
      // that head has been dropped repairInfraLimit(config) times on this base tip
      // (countRepairInfraDrop); then the lane stops composing it (stoppedRepair).
      this.s.inFlight = null;
      const repairPrs = f.kind === "base-check" ? (f.pendingRed?.prs ?? []) : f.prs;
      const why =
        `${f.batchId}: base repair ${formatPrs(repairPrs)} failed for infrastructure after ` +
        `${f.attempts} retry(ies) (${detail}): dropped; the base-red pause stays`;
      this.event("error", {
        batchId: f.batchId,
        prs: prNumbers(repairPrs),
        sha: f.candidateSha,
        detail: why.slice(0, 500),
      });
      this.note(why);
      for (const pr of repairPrs) await this.countRepairInfraDrop(pr, f.baseSha);
      return;
    }
    this.setPaused(
      automaticPause(
        this.s,
        {
          reason: "infra",
          since: this.now(),
          baseSha: f.baseSha,
          detail: `${f.batchId}: ${detail}`,
          issue: null,
          retryCause: "retry:infra",
        },
        "retry"
      )
    );
    this.s.inFlight = null;
    this.event("infra-paused", {
      batchId: f.batchId,
      prs: prNumbers(f.prs),
      sha: f.candidateSha,
      detail,
    });
    this.note(`paused (infra): ${f.batchId} failed again after ${f.attempts} retry(ies)`);
  }

  async startBaseCheck(f, signatures) {
    const ref = baseCheckRef(this.base, f.baseSha);
    const batchId = `basecheck-${head12(f.baseSha)}`;
    const pushedAt = this.now();
    const pushed = await this.pushRef(f.baseSha, ref, [f.candidateRef, this.base]);
    if (pushed === "lost") return this.candidateLost(f);
    // Already pushed by a tick whose save was lost: its runs started after the red batch did.
    const startedAt = pushed === "existed" ? f.startedAt : pushedAt;
    this.s.inFlight = {
      batchId,
      kind: "base-check",
      candidateRef: ref,
      candidateSha: f.baseSha,
      baseSha: f.baseSha,
      treeSha: null,
      prs: [],
      stage: "testing",
      startedAt,
      attempts: 0,
      bisect: null,
      pendingRed: {
        batchId: f.batchId,
        candidateSha: f.candidateSha,
        prs: f.prs,
        signatures,
        bisect: f.bisect ?? null,
        ...(signatures.some((s) => s.hang) && f.timedOutRuns
          ? { timedOutRuns: f.timedOutRuns }
          : {}),
        ...(f.lane ? { lane: f.lane } : {}),
      },
      // The base check of a red lane batch belongs to its lane: a base-red pause keeps processing
      // the base check of a base-repair candidate.
      ...(f.lane ? { lane: f.lane } : {}),
    };
    this.s.counters.ciRuns += 1;
    this.event("base-check-started", {
      batchId,
      prs: prNumbers(f.prs),
      sha: f.baseSha,
      detail: `${f.batchId} red on a base with no verdict: testing the bare base`,
    });
    this.note(`${f.batchId}: base-check of ${head12(f.baseSha)} pushed to ${ref}`);
  }

  /**
   * Red batch `batch` failed like the bare base (classify "base-red"). A base-repair candidate
   * does not fix the base (repairNotFixing); any other batch pauses the base (pauseBaseRed).
   */
  async onBaseRed(batch, detail) {
    if (batch.lane === "base-repair") return this.repairNotFixing(batch, detail);
    return this.pauseBaseRed(batch, await this.findBaseRedIssue(), detail);
  }

  /**
   * A base-repair candidate failed like the base: the repair does not fix it. Its head is
   * recorded in state.repairTried (selectLane never composes that head again; the entry goes when
   * the head changes or the PR leaves the repair lane, pruneRepairTried), the PR is told once per
   * head (comment key `repair-not-fixing:<h12>`, never in shadow mode, not when the PR's head
   * moved after the candidate was composed) and keeps its labels. The base is red: a base that
   * was not paused yet pauses as base-red, like for any batch; a base-red pause stays as it is.
   */
  async repairNotFixing(batch, detail) {
    this.s.inFlight = null;
    const tried = { ...(this.s.repairTried ?? {}) };
    for (const pr of batch.prs) {
      tried[String(pr.n)] = pr.head;
      const current = await this.gh.getPull(pr.n);
      if (current.state === "open" && current.headSha !== pr.head) {
        // A newer head was pushed after this candidate (as for a culprit, dequeueCulprit): the
        // comment would speak of a head that is no longer the PR's. The entry stays; the next
        // prune (pruneRepairTried) drops it and the new head is a new attempt.
        this.note(
          `base repair #${pr.n} (${head12(pr.head)}): head moved to ` +
            `${head12(current.headSha)}, no comment`
        );
        continue;
      }
      await this.commentPr(
        pr.n,
        `repair-not-fixing:${head12(pr.head)}`,
        [
          `🔴 **omni-queue**: this PR is in the base-repair lane of \`${this.base}\`, but its`,
          `candidate failed with the same failures as the base, so it does not repair it. This`,
          "head is not composed again. Two ways out: push a fix (a new head is tried again), or",
          `remove the \`${this.config.lanes.baseRepairLabel}\` label: the PR goes back to the ordinary queue.`,
          "Anyone who can label this PR can remove it; it counts again only when an approver",
          "applies it.",
          "",
          `- Head: \`${pr.head}\``,
          `- Candidate: ${this.checksUrl(batch.candidateSha)} (batch \`${batch.batchId}\`)`,
          detail ? `- Verdict: ${codeSpan(detail)}` : null,
        ]
          .filter((line) => line !== null)
          .join("\n")
      );
    }
    this.s.repairTried = tried;
    this.note(
      `${batch.batchId}: base repair ${formatPrs(batch.prs)} failed like the base; ` +
        "that head is not composed again"
    );
    if (this.s.paused?.reason === "base-red") return;
    return this.pauseBaseRed(batch, await this.findBaseRedIssue(), detail);
  }

  async pauseBaseRed(batch, issue, detail) {
    // A shadow-stacked segment is composed on a would-land candidate, never the base tip: the
    // pause must wait for the real tip to move, not resume on the next tick.
    const stacked = this.shadowStack(batch.bisect, batch.baseSha, []);
    const pauseSha = stacked ? await this.gh.getBranchSha(this.base) : batch.baseSha;
    this.setPaused(
      {
        reason: "base-red",
        since: this.now(),
        baseSha: pauseSha,
        detail: detail || `${batch.batchId} failed like the bare base`,
        issue: issue?.number ?? null,
      },
      batch.batchId
    );
    this.s.inFlight = null;
    this.event("base-red-paused", {
      batchId: batch.batchId,
      prs: prNumbers(batch.prs),
      sha: batch.baseSha,
      detail: detail || "same failures as the base",
    });
    if (issue) {
      await this.comment(
        issue.number,
        `base-red:${batch.batchId}`,
        [
          `🔴 **omni-queue** paused \`${this.base}\`: batch \`${batch.batchId}\``,
          `(${formatPrs(batch.prs)}) failed with the same signatures as the bare base`,
          `\`${batch.baseSha}\`. The PRs stay queued; the queue resumes by itself when the base moves.`,
          "",
          `- Candidate: ${this.checksUrl(batch.candidateSha)}`,
          detail ? `- Verdict: ${codeSpan(detail)}` : null,
          this.deps.runUrl ? `- Run: ${this.deps.runUrl}` : null,
        ]
          .filter((line) => line !== null)
          .join("\n")
      );
    }
    this.note(`paused (base-red) at ${head12(batch.baseSha)}; batch returned to the queue`);
  }

  /**
   * PR-red verdict for `red` (a batch, a bisection segment or a parked batch). `red.signatures`
   * with `hang` entries (a suspected hanging test) start a hang bisection and word the culprit
   * comment around the job that timed out. `confirmed: false` (a parked batch settled by a base
   * check that timed out, or a later batch classified pr-red on that base: no base verdict) keeps
   * the adaptive window as it is.
   */
  async onPrRed(red, { confirmed = true } = {}) {
    const { prs, bisect, batchId, candidateSha, failures } = red;
    const hang = (red.signatures ?? []).filter((s) => s.hang);
    const culpritContext = { hang, timedOutRuns: red.timedOutRuns, baseSha: red.baseSha };
    this.s.inFlight = null;
    // config.parallel.elimination: this red, when deterministic, is the bisection's new proof.
    const proof = this.eliminationOn() ? this.redProofOf(red) : null;
    if (bisect && this.roundApplies(prs, bisect.hang)) {
      // config.parallel: the red segment is known red; a round of its prefixes narrows it.
      const known = withRedProof(
        {
          ...bisect,
          segments: [prs, ...bisect.segments.slice(1)],
          steps: bisect.steps + 1,
          knownRed: prNumbers(prs),
        },
        proof
      );
      this.event("bisect-split", {
        batchId,
        prs: prNumbers(prs),
        sha: candidateSha,
        detail: `segment of ${prs.length} red: a round of its prefixes next`,
      });
      return this.composeSegments(known, {
        onto: this.shadowStack(known, red.baseSha, [red.candidateRef]),
      });
    }
    if (bisect) {
      const advanced = this.m.bisect.advanceBisection(bisect, "red");
      // A culprit spends the proof (the leftover is merged); a split keeps this red as the proof.
      if (advanced.bisect && this.eliminationOn()) {
        advanced.bisect = withRedProof(advanced.bisect, advanced.culprit ? null : proof);
      }
      if (advanced.culprit) {
        await this.dequeueCulprit(
          advanced.culprit,
          failures,
          candidateSha,
          batchId,
          culpritContext
        );
      } else {
        this.event("bisect-split", {
          batchId,
          prs: prNumbers(prs),
          sha: candidateSha,
          detail: `segment of ${prs.length} red: testing ${formatPrs(advanced.next)} next`,
        });
      }
      if (advanced.bisect) {
        return this.composeSegments(advanced.bisect, {
          onto: this.shadowStack(advanced.bisect, red.baseSha, [red.candidateRef]),
        });
      }
      this.note(`bisection of ${bisect.rootBatchId} finished`);
      return;
    }
    // A root batch confirmed red by its own PRs (a base-red verdict, an infra failure and a
    // flaky job that passed its re-run never reach here; bisection segments returned above): the
    // next root batches are smaller, down to batch.windowFloor. A suspected hang (a job that timed
    // out, not a failing test) and an unconfirmed verdict (a base check that timed out, for the
    // parked batch it settles and for any later batch on that base) leave the window as it is.
    // A lane batch (always one PR) never moves the window either. How much smaller is
    // config.batch.onRed's to say (eligibility.batchWindowAfterRed): half, or one less.
    if (!hang.length && confirmed && !red.lane) {
      this.moveBatchWindow(
        (w) => eligibilityModule.batchWindowAfterRed(this.config, w),
        `${batchId} red on its own PRs`
      );
    }
    if (prs.length === 1) {
      return this.dequeueCulprit(prs[0], failures, candidateSha, batchId, culpritContext);
    }
    // Before the first split the whole batch is re-read, once: its verdict took a CI run and maybe
    // a re-run, time enough for an author to take a known culprit out. A PR that left is out of
    // the bisection. When one left by its author's hand (withdrawalMergesLeftover: label removed,
    // closed, pushed to), it may be what made the batch red: the rest is tested whole first, as
    // one segment. Otherwise (nobody left, or only for another reason) the rest starts in halves
    // as before, and the first half is not read a second time.
    const { valid, dropped } = await this.revalidate(prs);
    const withdrawn = dropped.map((d) => d.pr);
    const merging = dropped.filter((d) => withdrawalMergesLeftover(d.code)).map((d) => d.pr);
    // config.parallel: a root batch nobody left is known red as a whole, and a round of its
    // prefixes starts at once (the serial path splits it in halves).
    const round = dropped.length === 0 && this.roundApplies(valid, hang.length > 0);
    const started = valid.length
      ? this.m.bisect.startBisection(valid, batchId, {
          hang: hang.length > 0,
          split: !round && merging.length === 0 && valid.length > 1,
        })
      : null;
    if (round) started.knownRed = prNumbers(valid);
    // config.parallel: the confirmedRetryChecks jobs this root batch failed after the re-run of its
    // failed jobs (probeRerunRefused: a round prefix red on one of them is not re-run).
    const rootRed = this.rootRedChecksOf(red);
    if (started && rootRed.length && this.parallelPrefixes() > 1) started.rootRedChecks = rootRed;
    // config.parallel.elimination: the root batch's red proves the PRs nobody withdrew.
    if (started && proof && dropped.length === 0) started.redProof = proof;
    this.s.counters.bisections += 1;
    const gone = withdrawn.length ? `${formatPrs(withdrawn)} withdrawn, ` : "";
    let next = "nothing left to test";
    if (round) next = "a round of its prefixes next";
    else if (started) next = `testing ${formatPrs(started.segments[0])} first`;
    this.event("bisect-split", {
      batchId,
      prs: prNumbers(prs),
      sha: candidateSha,
      detail: `batch of ${prs.length} red: ${gone}${next}`,
    });
    this.recordWithdrawn(dropped, batchId);
    if (!started) return this.note(`bisection of ${batchId} finished`);
    return this.composeSegments(started, {
      checked: true,
      mergedAfter: merging.length ? merging : null,
    });
  }

  async dequeueCulprit(
    pr,
    failures,
    candidateSha,
    batchId,
    { hang = [], timedOutRuns, baseSha, elimination = null } = {}
  ) {
    const names = failures.map((run) => run.name).join(", ") || "red candidate";
    // config.parallel.elimination: the proof that blames the PR without a run of its own.
    const failed = elimination ? `${names}; ${elimination}` : names;
    this.countPreflightOutcome([pr], "caught", failures);
    const current = await this.gh.getPull(pr.n);
    if (current.state === "open" && current.headSha !== pr.head) {
      // A newer head was pushed (and maybe re-approved) after this candidate: the label now
      // belongs to that head, so it stays and the normal eligibility rules decide about it.
      this.s.counters.culprits += 1;
      this.event("culprit-found", {
        batchId,
        prs: [pr.n],
        sha: candidateSha,
        detail: `${failed}; head moved to ${head12(current.headSha)}, label kept`,
      });
      this.note(`culprit #${pr.n} (${head12(pr.head)}): head moved, label kept`);
      return;
    }
    if (this.shadow) {
      // Observed only: the label stays and nothing is posted; the head is settled for shadow.
      this.s.shadow.processed[String(pr.n)] = pr.head;
      this.s.counters.culprits += 1;
      this.event("culprit-found", {
        batchId,
        prs: [pr.n],
        sha: candidateSha,
        detail: `${failed}; shadow mode: label kept, no comment`,
      });
      this.note(`shadow: culprit #${pr.n} would be dequeued; label kept, no comment`);
      return;
    }
    const lines = failures.length
      ? failures.map(
          (run) =>
            `  - ${run.htmlUrl ? `[${codeSpan(run.name)}](${run.htmlUrl})` : codeSpan(run.name)}` +
            ` — ${codeSpan(run.conclusion ?? "failed")}`
        )
      : ["  - (no failing check could be read; see the candidate checks)"];
    const hangLine = hang.length
      ? `- Suspected hanging test: ${hangSentence({
          failures,
          hang,
          timedOutRuns,
          baseStatus: this.baseVerdict(baseSha)?.status,
        })}.`
      : null;
    await this.removeLabel(pr.n, this.config.label);
    await this.commentPr(
      pr.n,
      `culprit:${head12(pr.head)}`,
      [
        `❌ **omni-queue** isolated this PR as the cause of a red candidate and removed it from the`,
        `queue of \`${this.base}\`.`,
        "",
        `- Head: \`${pr.head}\``,
        `- Candidate: \`${candidateSha}\` (batch \`${batchId}\`) — ${this.checksUrl(candidateSha)}`,
        hangLine,
        elimination ? `- Found ${elimination}.` : null,
        "- Failed checks:",
        ...lines,
        "",
        `Fix the failure, push, and apply the \`${this.config.label}\` label again to re-queue it.`,
      ]
        .filter((line) => line !== null)
        .join("\n")
    );
    this.s.counters.culprits += 1;
    this.event("culprit-found", {
      batchId,
      prs: [pr.n],
      sha: candidateSha,
      detail: failed,
    });
    this.note(`culprit #${pr.n} dequeued`);
  }

  // ─────────────────────────── parallel bisection rounds ───────────────────────────

  /** config.parallel.prefixes: the prefixes one bisection round tests at once (1 = serial). */
  parallelPrefixes() {
    const k = this.config.parallel?.prefixes ?? 1;
    return Number.isSafeInteger(k) && k > 1 ? k : 1;
  }

  /**
   * config.parallel.secondSignal (off when left out): a decided round also reads its larger red
   * prefixes for a second culprit (bisect.secondSignal). Only with rounds (prefixes above 1).
   */
  secondSignalOn() {
    return this.parallelPrefixes() > 1 && this.config.parallel?.secondSignal === true;
  }

  /**
   * config.parallel.elimination (off when left out): a PR left alone in a red set whose other PRs
   * all landed green after a deterministic red is dequeued without a run of its own (M6c,
   * bisect.eliminates).
   */
  eliminationOn() {
    return this.config.parallel?.elimination === true;
  }

  /**
   * config.confirmedRetryProof (off when left out): a red whose failure is an M11 confirmed retry
   * (a check of config.confirmedRetryChecks whose job saw every failed test fail twice) is a proof
   * like a config.deterministicChecks red (onRed, probeDeterministic: the bisection's redProof
   * under config.parallel.elimination), and a candidate of one PR with that red is dequeued
   * without the re-run of its failed jobs (confirmedRetryFailures). Both runs of that verdict
   * shared one runner: a fault of that runner can blame an innocent PR.
   */
  confirmedRetryProofOn() {
    return this.config.confirmedRetryProof === true;
  }

  /**
   * The checks of redProof `proof` that config.deterministicChecks does not list (names without
   * shard suffix): only an M11 confirmed retry, with config.confirmedRetryProof on, puts one there.
   */
  checksBeyondDeterministic(proof) {
    const listed = new Set(
      (this.config.deterministicChecks ?? []).map(classifyModule.normalizeCheckName)
    );
    return (proof.checks ?? []).filter(
      (name) => !listed.has(classifyModule.normalizeCheckName(name))
    );
  }

  /**
   * config.parallel.suspectFirst (off when left out): a known-red range of 2 or 3 PRs with one
   * PR named by the suspects (M14) tests the other PRs first, the suspect last (M6c).
   */
  suspectFirstOn() {
    // config.dependsOn orders a batch by its dependencies: the suspect is not moved behind them.
    return (
      this.parallelPrefixes() > 1 &&
      this.config.parallel?.suspectFirst === true &&
      !this.config.dependsOn
    );
  }

  /**
   * The redProof red candidate `red` gives when config.parallel.elimination is on: its checks
   * that failed deterministically (`checks`) prove its PRs red on its base. Null otherwise.
   */
  redProofFor(red, checks) {
    return this.eliminationOn() ? bisectModule.redProofOf(red, checks) : null;
  }

  /** The redProof of red candidate `red`, from the deterministic checks onRed read for it. */
  redProofOf(red) {
    const read = this.redDeterministic;
    const checks = read?.ref === red.candidateRef ? read.checks : [];
    return this.redProofFor(red, checks);
  }

  /**
   * The checks of round prefix `batchId` that failed deterministically (`failures`, its red
   * runs): classify.deterministicFailures over config.deterministicChecks. The confirmed retry of
   * M11 (readConfirmedRetry) only with config.confirmedRetryProof: both of its runs were on the
   * same runner, and a fault of that runner (a port held by an orphan process, a full disk) fails
   * them both; the PR's own run on a new runner is what rules that out, and elimination would skip
   * it. [] = no proof.
   */
  async probeDeterministic(failures, batchId) {
    if (!failures.length) return [];
    const annotations = await this.annotationsFor(failures);
    const signatures = this.m.classify.extractSignatures(failures, annotations);
    const listed = classifyModule.deterministicFailures({
      failures,
      signatures,
      checks: this.config.deterministicChecks,
      failedSteps: this.failedSteps,
      annotations,
    });
    if (listed.length || !this.confirmedRetryProofOn()) return listed;
    return this.readConfirmedRetry(batchId, failures, signatures, annotations);
  }

  /**
   * The PR of known-red `segment` (2 or 3 PRs) that the suspects of this bisection name alone
   * (config.parallel.suspectFirst): the newest checks-red event of the bisection (its root batch
   * or a later candidate) that held the whole segment and has suspects computed. Null when it
   * names nobody in the segment, or more than one PR.
   */
  suspectIn(bisect, segment) {
    const root = batchNumber(bisect.rootBatchId);
    const inSegment = new Set(segment.map((pr) => pr.n));
    for (let i = this.s.history.length - 1; i >= 0; i--) {
      const e = this.s.history[i];
      if (e.type !== "checks-red" || !Array.isArray(e.suspects)) continue;
      if (root < 0 || batchNumber(e.batchId) < root) continue;
      if (!segment.every((pr) => (e.prs ?? []).includes(pr.n))) continue;
      const named = new Set(e.suspects.flatMap((s) => s.prs ?? []).filter((n) => inSegment.has(n)));
      return named.size === 1 ? segment.find((pr) => named.has(pr.n)) : null;
    }
    return null;
  }

  /**
   * config.parallel.elimination: dequeue `pr` (segments[0] of `bisect`, alone) without a run when
   * the bisection's redProof blames it on the tip it would be composed on (`onto`, else the base
   * tip). Returns the bisection after the culprit (null when it is over), or undefined when the
   * proof does not hold and the PR is composed as today.
   */
  async eliminate(bisect, pr, onto) {
    const proof = bisect.redProof;
    if (!this.eliminationOn() || !proof) return undefined;
    // config.confirmedRetryProof off: only config.deterministicChecks may prove a red set, so a
    // stored proof that names any other check (one a confirmed retry gave while the option was
    // on) is no more, whatever config.confirmedRetryChecks lists now. Code from before the option
    // trusts any stored proof: a code rollback waits until none of these is stored (runbook).
    const retried = this.confirmedRetryProofOn() ? [] : this.checksBeyondDeterministic(proof);
    if (retried.length) {
      this.note(
        `#${pr.n}: no culprit by elimination (${proof.batchId} red on ${checkNames(retried)}, ` +
          "proven by a confirmed retry, confirmedRetryProof is off): composed alone"
      );
      return undefined;
    }
    const tip = onto?.sha ?? (await this.gh.getBranchSha(this.base));
    if (!bisectModule.eliminates(proof, pr, tip)) {
      this.note(
        `#${pr.n}: no culprit by elimination (${proof.batchId} red on ${head12(proof.baseSha)}, ` +
          `tip now ${head12(tip)}): composed alone`
      );
      return undefined;
    }
    const failures = proof.checks.map((name) => ({ name, conclusion: "failure" }));
    const greens = proof.greens.map(
      (g) => `${g.batchId} (${formatPrs(g.prs.map((n) => ({ n })))})`
    );
    const red = `${proof.batchId} (${formatPrs(proof.prs.map((n) => ({ n })))}) red on ${head12(proof.baseSha)}`;
    const rest = greens.length
      ? `every other PR landed green on that chain: ${greens.join(", ")}`
      : "it was red alone, on the same tip";
    const evidence =
      `by elimination: ${red}, deterministic (${checkNames(proof.checks)}); ${rest}; ` +
      `#${pr.n} on ${head12(tip)} rebuilds that set, no run of its own`;
    await this.dequeueCulprit(pr, failures, proof.sha, proof.batchId, { elimination: evidence });
    const advanced = this.m.bisect.advanceBisection(withoutKnownRed(bisect), "red");
    return advanced.bisect
      ? { ...bisectModule.withoutRedProof(advanced.bisect), steps: bisect.steps }
      : null;
  }

  /**
   * The check names of a red prefix a second signal is read from (bisect.secondSignal):
   * `failedChecks` = the non-advisory checks that failed with a plain `failure`, `passedChecks` =
   * the checks concluded with `success` (latest attempt per name); aggregate gates
   * (config.aggregateChecks) are in neither, they fail with any job. A timeout, or a red prefix
   * without a plain failure (cancelled, startup failure, a skipped required check...), gives
   * neither: that prefix is no evidence.
   */
  probeChecks(verdict, runs) {
    const aggregate = new Set(this.config.aggregateChecks ?? []);
    const failed = new Set(
      (verdict.failures ?? [])
        .filter((run) => run.conclusion === "failure" && !aggregate.has(run.name))
        .map((run) => run.name)
    );
    if (verdict.verdict !== "red" || failed.size === 0) {
      return { failedChecks: undefined, passedChecks: undefined };
    }
    const passed = new Set();
    for (const run of checksModule.latestByName(runs ?? [])) {
      const ok = run.status === "completed" && run.conclusion === "success";
      if (ok && !aggregate.has(run.name) && !failed.has(run.name)) passed.add(run.name);
    }
    const byName = (a, b) => a.localeCompare(b);
    return { failedChecks: [...failed].sort(byName), passedChecks: [...passed].sort(byName) };
  }

  /**
   * The second signal of a round decided at its first red prefix `red` (bisect.secondSignal), or
   * null (option off, no red prefix, nothing readable). When a larger red prefix failed a check the
   * first red one had not concluded when it was read, the first red prefix is read once more: its
   * jobs kept running, and a check it fails too is no second signal.
   */
  async secondSignalOf(round, red) {
    if (!this.secondSignalOn() || red >= round.segment.length) return null;
    const first = round.probes.find((p) => p.size === red);
    if (!first?.failedChecks) return null;
    // A larger prefix the decision did not wait for may have its verdict already: read it once.
    let probes = [];
    for (const probe of round.probes) {
      const late = probe.size > red && probe.status === "testing";
      probes.push(late ? await this.readLateProbe(probe) : probe);
    }
    const known = new Set([...first.failedChecks, ...(first.passedChecks ?? [])]);
    const unread = probes.some(
      (p) => p.size > red && p.status === "red" && (p.failedChecks ?? []).some((n) => !known.has(n))
    );
    if (unread) {
      const { verdict, runs } = await this.evaluate(first.candidateSha, first.startedAt, {
        ref: first.candidateRef,
        batchId: first.batchId,
      });
      const again = { ...first, ...this.probeChecks(verdict, runs) };
      probes = probes.map((p) => (p === first ? again : p));
    }
    return bisectModule.secondSignal(probes, red);
  }

  /**
   * A copy of `probe`, a larger prefix still testing when its round was decided, with its red
   * verdict and check names when its run already went red (the probe as it is otherwise).
   */
  async readLateProbe(probe) {
    const { verdict, runs } = await this.evaluate(probe.candidateSha, probe.startedAt, {
      ref: probe.candidateRef,
      batchId: probe.batchId,
    });
    if (verdict.verdict !== "red") return probe;
    return { ...probe, status: "red", ...this.probeChecks(verdict, runs) };
  }

  /** A red set of `prs` is narrowed by a round of prefixes (more than 2 PRs, no hang). */
  roundApplies(prs, hang) {
    return this.parallelPrefixes() > 1 && !hang && prs.length > 2;
  }

  /**
   * Start a parallel round over `segment` (= bisect.segments[0], known red on the tip): its
   * cumulative prefixes (bisect.prefixCuts), each composed on the same tip and pushed, are stored
   * as state.round; nothing is in flight. A prefix that does not compose as asked (a PR excluded,
   * the tip moved between two compositions) abandons the round: the segment is split in halves,
   * the serial path.
   */
  async startRound(bisect, segment, onto) {
    const cuts = bisectModule.prefixCuts(segment.length, this.parallelPrefixes());
    const probes = [];
    for (const size of cuts) {
      const prefix = segment.slice(0, size);
      const flight = await this.composeAndPush(prefix, bisect, {
        onto,
        probe: { size, of: segment.length },
      });
      if (!flight || !this.isProbeOf(flight, prefix, probes[0]?.baseSha ?? flight.baseSha)) {
        const pushed = flight ? [...probes, { ...flight, status: "testing" }] : probes;
        for (const p of pushed) this.abandonCandidate(p, "round fell back to halves");
        this.s.inFlight = null;
        delete this.s.round;
        this.note(
          `round of ${bisect.rootBatchId}: prefix of ${size} not composed as asked; halves`
        );
        const split = this.m.bisect.advanceBisection(withoutKnownRed(bisect), "red");
        return this.composeSegments(split.bisect, { onto });
      }
      probes.push({
        batchId: flight.batchId,
        candidateRef: flight.candidateRef,
        candidateSha: flight.candidateSha,
        baseSha: flight.baseSha,
        treeSha: flight.treeSha,
        prs: flight.prs,
        size,
        startedAt: flight.startedAt,
        status: "testing",
      });
    }
    this.s.inFlight = null;
    this.s.round = {
      rootBatchId: bisect.rootBatchId,
      segment,
      bisect,
      onto: onto ?? null,
      startedAt: this.now(),
      probes,
    };
    this.event("bisect-split", {
      batchId: probes[0].batchId,
      prs: prNumbers(segment),
      sha: probes[0].baseSha,
      detail:
        `round of ${probes.length} prefixes of ${segment.length} PRs (${cuts.join(", ")}), ` +
        `all on ${head12(probes[0].baseSha)}`,
    });
    this.note(
      `round of ${bisect.rootBatchId}: prefixes ${cuts.join(", ")} of ${formatPrs(segment)}`
    );
  }

  /** The composed prefix holds exactly `prefix` at the approved heads, on `baseSha`. */
  isProbeOf(flight, prefix, baseSha) {
    return (
      flight.baseSha === baseSha &&
      flight.prs.length === prefix.length &&
      flight.prs.every((pr, i) => pr.n === prefix[i].n && pr.head === prefix[i].head)
    );
  }

  /**
   * Read the verdicts of the round's prefixes, smallest first, until the round is decided
   * (bisect.decideRound): the first red prefix decides at once, the larger ones are abandoned.
   * A timeout counts as red: a red verdict only narrows the range, it never blames a PR. A red
   * prefix whose failed jobs are re-run once (probeRerun) stays `testing` until that re-run
   * concludes: the round waits for it, as for any prefix still running.
   */
  async processRound() {
    const round = this.s.round;
    const sorted = [...round.probes].sort((a, b) => a.size - b.size);
    for (const probe of sorted) {
      if (bisectModule.decideRound(round.probes, round.segment.length).decided) break;
      if (probe.status !== "testing") continue;
      const { verdict, runs, observedMs } = await this.evaluate(
        probe.candidateSha,
        probe.startedAt,
        { ref: probe.candidateRef, batchId: probe.batchId }
      );
      if (verdict.verdict === "pending") continue;
      // A red only a flaky unit test explains: its failed jobs run once more, the round waits.
      const rerun =
        verdict.verdict === "red"
          ? await this.probeRerun(round, probe, verdict, observedMs)
          : { wait: false, fields: {} };
      if (rerun.wait) continue;
      probe.status = verdict.verdict === "green" ? "green" : "red";
      if (probe.status === "red" && this.secondSignalOn()) {
        Object.assign(probe, this.probeChecks(verdict, runs));
      }
      // config.parallel.elimination: a red prefix that failed deterministically is a proof.
      if (probe.status === "red" && this.eliminationOn()) {
        probe.deterministic = await this.probeDeterministic(verdict.failures ?? [], probe.batchId);
      }
      const failed = (verdict.failures ?? []).map((run) => run.name);
      const advisory = verdict.advisoryFailures ?? [];
      // Green after its failed jobs were re-run: the jobs that failed first were flaky.
      const flaky = probe.status === "green" && probe.rerun?.ref === probe.candidateRef;
      this.event(probe.status === "green" ? "checks-green" : "checks-red", {
        batchId: probe.batchId,
        prs: prNumbers(probe.prs),
        sha: probe.candidateSha,
        detail: withAdvisory(
          `prefix ${probe.size} of ${round.segment.length} (parallel round)` +
            (verdict.verdict === "timeout" ? "; no verdict in time, counted as red" : "") +
            (failed.length ? `; failed: ${checkNames(failed)}` : "") +
            (flaky ? `; green after re-running ${jobList(probe.rerun.jobs)} (flaky)` : "") +
            (rerun.note ? `; ${rerun.note}` : ""),
          advisory
        ),
        ...advisoryFields(advisory),
        ...(flaky ? afterRerunFields(probe.rerun.jobs) : rerun.fields),
      });
    }
    const decision = bisectModule.decideRound(round.probes, round.segment.length);
    if (!decision.decided) {
      const waiting = round.probes.filter((p) => p.status === "testing").length;
      return this.note(`round of ${round.rootBatchId}: ${waiting} prefix(es) pending`);
    }
    return this.settleRound(round, decision);
  }

  /**
   * The jobs (full names, shard suffix kept) of red root batch `red` that failed `failure` on a
   * check of config.confirmedRetryChecks, when its red was read after the re-run of its failed
   * jobs (onRed: redAfterRerun) or was decided by an M11 confirmed retry, which skipped that
   * re-run (onRed: redConfirmed, confirmedRetryFailures): the strongest evidence of the
   * bisection that a PR of it breaks those jobs (probeRerunRefused). [] otherwise (no re-run, a
   * re-run given up, no confirmed verdict).
   * @returns {string[]}
   */
  rootRedChecksOf(red) {
    const ref = red?.candidateRef;
    if (!ref || (this.redAfterRerun !== ref && this.redConfirmed !== ref)) return [];
    const listed = new Set(
      (this.config.confirmedRetryChecks ?? []).map(classifyModule.normalizeCheckName)
    );
    const names = (red.failures ?? [])
      .filter((run) => run?.conclusion === "failure" && typeof run.name === "string" && run.name)
      .filter((run) => listed.has(classifyModule.normalizeCheckName(run.name)))
      .map((run) => run.name);
    return [...new Set(names)].sort((a, b) => a.localeCompare(b));
  }

  /**
   * Why red round prefix `probe` (`verdict`, its checks; `round`, its round) gets no re-run of
   * its failed jobs before the round decides on it, from what the verdict names alone (no read):
   * config.flakyReruns off; a failure, the aggregate gates (config.aggregateChecks, which fail
   * with any job) aside, that is not a plain `failure` of a check of
   * config.confirmedRetryChecks; or a failed job the bisection's root batch failed too, after the
   * re-run of its own failed jobs or with an M11 confirmed retry (bisect.rootRedChecks, same job
   * name, shard suffix included): that red is the bisection's strongest evidence against a PR of
   * this set, and a re-run would only give an intermittent culprit one more chance to land on a
   * lucky green. Null when the re-run may be due (probeRerunProven reads the rest).
   * @returns {string|null}
   */
  probeRerunRefused(round, verdict) {
    if (!(this.config.flakyReruns > 0)) return "flakyReruns 0";
    const checks = this.config.confirmedRetryChecks ?? [];
    if (!checks.length) return "no confirmedRetryChecks";
    const listed = new Set(checks.map(classifyModule.normalizeCheckName));
    const aggregate = new Set(this.config.aggregateChecks ?? []);
    const own = (verdict.failures ?? []).filter((run) => !aggregate.has(run.name));
    const retryable = (run) =>
      run.conclusion === "failure" && listed.has(classifyModule.normalizeCheckName(run.name));
    if (!own.length || !own.every(retryable)) return "a failure outside confirmedRetryChecks";
    const rootRed = round.bisect?.rootRedChecks ?? [];
    const again = own.filter((run) => rootRed.includes(run.name)).map((run) => run.name);
    if (again.length) {
      return `root batch ${round.rootBatchId} was red on ${jobList(again)} too`;
    }
    return null;
  }

  /**
   * Why red round prefix `probe` gets no re-run after all, from its annotations and job logs: a
   * failure of config.deterministicChecks (a re-run cannot change it), or a job whose own retry
   * saw every failed test fail twice (readConfirmedRetry, verdict `confirmed`): that red decides
   * at once, without waiting for the prefix's other jobs, as onRed does for a root batch (and,
   * like it, read again on every tick while a flaky prefix waits for its runs). Any other retry
   * verdict (passedOnRetry, mixed, inconclusive, skipped, none, a log that cannot be read) is no
   * proof of a red set: null.
   * @returns {Promise<string|null>}
   */
  async probeRerunProven(probe, verdict) {
    const failures = verdict.failures ?? [];
    const annotations = await this.annotationsFor(failures);
    const signatures = this.m.classify.extractSignatures(failures, annotations);
    const deterministic = classifyModule.deterministicFailures({
      failures,
      signatures,
      checks: this.config.deterministicChecks,
      failedSteps: this.failedSteps,
      annotations,
    });
    if (deterministic.length) return `deterministic failure in ${jobList(deterministic)}`;
    const confirmed = await this.readConfirmedRetry(
      probe.batchId,
      failures,
      signatures,
      annotations
    );
    return confirmed.length ? `every failed test of ${jobList(confirmed)} failed twice` : null;
  }

  /**
   * The re-run step of red round prefix `probe` (`verdict` red; `observedMs` the newest result
   * time its checks showed), before the round decides on it. Answers `{wait: true}` while the
   * round must wait for that prefix (it stays `testing`), else `{wait: false, fields, note}`: the
   * prefix is red now, `fields` go on its checks-red event (contracts EVENT_RERUN_STATES,
   * afterRerun) and `note` into its detail.
   *  - a re-run on record (probe.rerun): waitForRerun, as for a root batch: waited for while it
   *    has not concluded (up to config.checksTimeoutMinutes from the prefix's start, and
   *    RERUN_START_MINUTES for one that never starts); concluded and still red: red, after the
   *    re-run; given up: the red from before it;
   *  - no record: probeRerunRefused (the verdict alone), then probeRerunProven (its reads) may
   *    decide at once, without waiting for the prefix's other jobs; otherwise, as rerunFailed
   *    does for a root batch, the prefix's push runs are waited for until each has concluded
   *    (GitHub re-runs the failed jobs of a completed run only), a re-run in flight is adopted,
   *    and the failed runs at their first attempt are re-run; `probe.rerun` is stored (once per
   *    prefix) with a `flaky-rerun` event. Runs that cannot be listed, calls GitHub refuses, runs
   *    re-run already, or runs not concluded by config.checksTimeoutMinutes: red now, as before.
   * @returns {Promise<{wait: boolean, fields?: object, note?: string}>}
   */
  async probeRerun(round, probe, verdict, observedMs) {
    const failures = verdict.failures ?? [];
    if (probe.rerun) {
      const waited = await this.waitForRerun(probe, failures);
      if (waited === "wait") return { wait: true };
      if (waited === "gave-up") {
        return { wait: false, fields: { rerun: "gave-up" }, note: "re-run gave no verdict" };
      }
      return { wait: false, fields: afterRerunFields(probe.rerun.jobs), note: "red after re-run" };
    }
    const at = `prefix ${probe.size} of ${round.segment.length}`;
    const notRerun = (why) => {
      if (this.config.flakyReruns > 0) {
        this.note(`${probe.batchId} (${at}): failed jobs not re-run (${why})`);
      }
      return { wait: false, fields: {} };
    };
    const refused = this.probeRerunRefused(round, verdict);
    if (refused) return notRerun(refused);
    const proven = await this.probeRerunProven(probe, verdict);
    if (proven) return notRerun(proven);
    let runs;
    try {
      runs = await this.candidatePushRuns(probe);
    } catch (error) {
      this.note(
        `${probe.batchId}: workflow runs unreadable, failed jobs not re-run: ${error.message}`
      );
      return {
        wait: false,
        fields: { rerun: "refused" },
        note: "re-run refused (runs unreadable)",
      };
    }
    const open = runs.filter((run) => run.status !== "completed");
    const inFlight = open.filter((run) => run.runAttempt > 1);
    if (open.length && this.pastChecksTimeout(probe)) {
      this.note(
        `${probe.batchId}: ${open.length} run(s) of ${probe.candidateRef} not concluded after ` +
          `${this.config.checksTimeoutMinutes} min: failed jobs not re-run`
      );
      return { wait: false, fields: { rerun: "none" } };
    }
    if (inFlight.length) {
      probe.rerun = this.rerunRecord(probe, failures, inFlight, observedMs);
      this.note(
        `${probe.batchId} (${at}): a re-run of its failed jobs is in flight (workflow run ` +
          `${probe.rerun.runIds.join(", ")}): the round waits for it, not re-run again`
      );
      return { wait: true };
    }
    if (open.length) {
      this.note(
        `${probe.batchId} (${at}): red on ${jobList(failures.map((run) => run.name))} only; ` +
          `waiting for ${open.length} run(s) to conclude before re-running the failed jobs`
      );
      return { wait: true };
    }
    const failed = runs.filter((run) => FAILED_CONCLUSIONS.has(run.conclusion));
    const fresh = failed.filter((run) => !(run.runAttempt > 1));
    if (!fresh.length) {
      this.note(
        failed.length
          ? `${probe.batchId}: its failed push run(s) were re-run already: not re-run again`
          : `${probe.batchId}: no failed push run to re-run`
      );
      if (!failed.length) return { wait: false, fields: { rerun: "none" } };
      const jobs = this.rerunRecord(probe, failures, failed, observedMs).jobs;
      return { wait: false, fields: afterRerunFields(jobs), note: "red after re-run" };
    }
    const accepted = [];
    const refusals = [];
    for (const run of fresh) {
      if (this.dryRun) {
        this.note(`would re-run the failed jobs of workflow run ${run.id}`);
        accepted.push(run);
        continue;
      }
      try {
        await this.gh.rerunFailedJobs(run.id);
        accepted.push(run);
      } catch (error) {
        const status = error?.status ? ` (${error.status})` : "";
        this.note(
          `${probe.batchId}: re-run of workflow run ${run.id} refused${status}: ${error.message}`
        );
        refusals.push(error?.status ? String(error.status) : String(error?.message ?? error));
      }
    }
    if (!accepted.length) {
      const why = refusalReason(refusals);
      return { wait: false, fields: { rerun: "refused" }, note: `re-run refused (${why})` };
    }
    probe.rerun = this.rerunRecord(probe, failures, accepted, observedMs);
    const jobs = jobList(probe.rerun.jobs);
    this.note(
      `${probe.batchId} (${at}): failed jobs re-run once (${jobs}) before the round decides`
    );
    this.event("flaky-rerun", {
      batchId: probe.batchId,
      prs: prNumbers(probe.prs),
      sha: probe.candidateSha,
      detail:
        `re-running the failed jobs of ${probe.batchId} (${at}, parallel round of ` +
        `${round.rootBatchId}) once (${jobs}) before the round decides`,
    });
    return { wait: true };
  }

  /**
   * A decided round: the largest green prefix below the first red one becomes the candidate in
   * flight, already green, and lands through onGreen (re-read of its PRs, composition check,
   * blessing): the tree that lands is the tree its run tested. The range between it and the first
   * red prefix is known red on the tip it leaves (bisect.afterRound). Every other prefix leaves
   * the state; one still running is abandoned (its runs are cancelled after the save).
   */
  async settleRound(round, decision) {
    const { green, red } = decision;
    const landing = green > 0 ? round.probes.find((p) => p.size === green) : null;
    let next = bisectModule.afterRound(round.bisect, round.segment, decision, round.probes.length);
    // A second signal still pending inside the set this round narrowed is spent: the round read it.
    if (next.secondRed !== undefined && overlapsPrs(next.secondRed, round.segment)) {
      next = bisectModule.withoutSecondRed(next);
    }
    const second = next.secondRed === undefined ? await this.secondSignalOf(round, red) : null;
    const secondRange = second ? round.segment.slice(red, second.size) : [];
    if (second) next = bisectModule.markSecondRed(next, secondRange);
    // config.parallel.elimination: the first red prefix is the new proof when it failed
    // deterministically; a round with no red prefix keeps the proof that made the segment red.
    if (this.eliminationOn() && red < round.segment.length) {
      const first = round.probes.find((p) => p.size === red);
      next = withRedProof(next, this.redProofFor(first, first.deterministic ?? []));
    }
    const left = round.probes.filter((p) => p !== landing && p.status === "testing");
    for (const p of left) this.abandonCandidate(p, `round decided at prefix ${red}`);
    delete this.s.round;
    const suspects = round.segment.slice(green, red);
    this.event("bisect-split", {
      batchId: (landing ?? round.probes[0]).batchId,
      prs: prNumbers(round.segment),
      sha: (landing ?? round.probes[0]).candidateSha,
      detail:
        (landing ? `prefix of ${green} green, lands first` : "no prefix green") +
        `; the culprit is within ${formatPrs(suspects)}` +
        (second
          ? `; a second culprit is within ${formatPrs(secondRange)} (failed only at prefix ` +
            `${second.size}: ${checkNames(second.checks)})`
          : "") +
        (left.length ? `; abandoned ${left.map((p) => p.batchId).join(", ")}` : ""),
    });
    if (!landing) return this.composeSegments(next, { onto: round.onto });
    this.s.inFlight = {
      batchId: landing.batchId,
      kind: "batch",
      candidateRef: landing.candidateRef,
      candidateSha: landing.candidateSha,
      baseSha: landing.baseSha,
      treeSha: landing.treeSha,
      prs: landing.prs,
      stage: "testing",
      startedAt: landing.startedAt,
      attempts: 0,
      bisect: next,
    };
    return this.onGreen(this.s.inFlight);
  }

  /** Candidate `c` leaves the state without a verdict the queue uses (decision 14). */
  abandonCandidate(c, why) {
    const entry = {
      batchId: c.batchId,
      candidateRef: c.candidateRef,
      candidateSha: c.candidateSha,
      at: this.now(),
      why,
    };
    this.s.abandoned = [...(this.s.abandoned ?? []), entry].slice(-ABANDONED_LIMIT);
    this.note(`abandoned ${c.batchId} (${head12(c.candidateSha)}): ${why}`);
  }

  /**
   * Cancel the runs still in progress of every candidate the LOADED state abandoned: the save
   * that took it out of the in-flight state went through, so nothing waits for those runs any
   * more. Then the entry goes (a batch ref is deleted after this tick's save, deleteSuperseded).
   * Preflight cleanup keeps its entry until ref deletion is confirmed. Dry-run keeps the entries.
   */
  async cancelAbandoned(loadedRefs) {
    const stored = (this.loaded?.state?.abandoned ?? []).filter(
      (entry) => !this.observesPreflights || !this.isPreflightRun(entry)
    );
    if (!stored.length || this.dryRun) return;
    const settled = new Set();
    for (const gone of stored) {
      const cancelled = await this.cancelAbandonedRun(gone);
      if (this.isPreflightRun(gone)) {
        if (!cancelled) continue;
        // A base with no other work must remain discoverable if GitHub refuses the deletion.
        try {
          await this.deletePreflightRef(gone.candidateRef);
          loadedRefs.delete(gone.candidateRef);
        } catch (error) {
          this.note(`could not delete ${gone.candidateRef}: ${error.message}`);
          continue;
        }
      }
      settled.add(gone.candidateRef);
    }
    const kept = (this.s.abandoned ?? []).filter((a) => !settled.has(a.candidateRef));
    if (kept.length) this.s.abandoned = kept;
    else delete this.s.abandoned;
  }

  async cancelAbandonedRun(gone) {
    try {
      const runs = await this.candidatePushRuns(gone);
      const live = runs.filter((run) => run.status !== "completed");
      let cancelled = 0;
      for (const run of live) {
        // One refusal (409: the run ended meanwhile) never stops the other cancels.
        try {
          await this.gh.cancelWorkflowRun(run.id);
          cancelled += 1;
        } catch (error) {
          this.stopShadowOnLimit(error);
          this.note(`abandoned ${gone.batchId}: run ${run.id} not cancelled (${error.message})`);
        }
      }
      this.note(`abandoned ${gone.batchId}: ${cancelled} of ${live.length} run(s) cancelled`);
      return cancelled === live.length;
    } catch (error) {
      this.stopShadowOnLimit(error);
      this.note(`abandoned ${gone.batchId}: runs not cancelled (${error.message})`);
      return false;
    }
  }

  // ─────────────────────────── stacked candidates ───────────────────────────

  /**
   * config.parallel.stacked: the most candidates in flight as one chain (1 = one candidate, as
   * without the key). Live merge-ff only: a link lands only on the tip its link below left, and a
   * squash landing or a shadow would-land never leaves the candidate itself as the tip.
   */
  stackDepth() {
    const k = this.config.parallel?.stacked ?? 1;
    const fastForward = this.config.mode === "live" && this.config.landing?.mode === "merge-ff";
    return fastForward && Number.isSafeInteger(k) && k > 1 ? Math.min(k, MAX_STACK_DEPTH) : 1;
  }

  /**
   * The chain above the candidate in flight (state.stack) after this tick's verdict: intact while
   * its first link is composed on the candidate in flight (the verdicts of the links are read);
   * the candidate in flight landed and the tip is the commit the first link was composed on: that
   * link becomes the candidate in flight (one landing per tick, it lands from the next tick on);
   * anything else (a red candidate, a recomposition, a base check, a park): the chain is built on
   * a commit that will not be the tip, and every link of it is abandoned.
   */
  async settleStack() {
    const f = this.s.inFlight;
    const [first] = this.s.stack;
    if (f && f.candidateSha === first.baseSha) {
      if (!this.s.paused) await this.readStackVerdicts();
      return;
    }
    if (!f && this.landedTip && this.landedTip === first.baseSha) return this.promoteStack();
    const why = f
      ? `the link below is now ${f.batchId} (${head12(f.candidateSha)})`
      : "the link below left without landing";
    return this.abandonStack(why, 0);
  }

  /**
   * The first link of the chain becomes the candidate in flight, on the tip it was composed on. A
   * link already red (readStackVerdicts) goes up too: its red is classified by the next tick as the
   * candidate in flight's (re-run, infrastructure, base check, bisection), on the tip it was
   * composed on, instead of its PRs waiting for a new run of their own (report 5.2).
   */
  promoteStack() {
    const [link, ...rest] = this.s.stack;
    this.promoted = true;
    if (link.status === "red") this.promotedRed = true;
    this.s.inFlight = {
      batchId: link.batchId,
      kind: "batch",
      candidateRef: link.candidateRef,
      candidateSha: link.candidateSha,
      baseSha: link.baseSha,
      treeSha: link.treeSha,
      prs: link.prs,
      stage: "testing",
      startedAt: link.startedAt,
      attempts: 0,
      bisect: null,
      ...(link.lane ? { lane: link.lane } : {}),
      stackBase: link.compareSha,
      chainPrs: link.chainPrs,
    };
    if (rest.length) this.s.stack = rest;
    else delete this.s.stack;
    this.note(
      `${link.batchId}: next link of the chain, on the landed tip ${head12(link.baseSha)}` +
        (link.status === "red" ? " (red: classified by the next tick)" : "")
    );
  }

  /**
   * Read the verdict of each link still testing. A red link (or one without a verdict in time)
   * stays where it is, marked red, and the links above it leave: they hold its PRs. Nothing is
   * stacked on it (chainCanGrow). Its red is not classified here: its PRs were tested on top of
   * the link below, so that red says something about them only once the link below lands; then
   * it is promoted and classified as the candidate in flight (promoteStack), with no new run of
   * its batch. When the link below leaves instead, its red says nothing new and it leaves too.
   * A green first link above a candidate in flight retrying after an infrastructure failure
   * lands with it (landOverInfra).
   */
  async readStackVerdicts() {
    const stack = this.s.stack;
    for (let i = 0; i < stack.length; i++) {
      const link = stack[i];
      if (link.status !== "testing") continue;
      const { verdict } = await this.evaluate(link.candidateSha, link.startedAt, {
        ref: link.candidateRef,
        batchId: link.batchId,
      });
      if (verdict.verdict === "pending") continue;
      if (verdict.verdict === "green") {
        link.status = "green";
        // attempts > 0: the candidate below is an infrastructure retry (infraPath), still under
        // test (a retry already green and at the landing stage lands on its own).
        const f = this.s.inFlight;
        if (i === 0 && f.attempts > 0 && f.stage === "testing" && this.greenLinkAbove(f)) {
          return this.landOverInfra(f, link, "its retry after an infra failure");
        }
        continue;
      }
      link.status = "red";
      const failed = (verdict.failures ?? []).map((run) => run.name);
      this.note(
        `${link.batchId}: link ${i + 2} of the chain red` +
          (failed.length ? ` (${checkNames(failed)})` : ` (${verdict.verdict})`) +
          ": kept until the link below lands, then classified as the candidate in flight"
      );
      if (i + 1 < stack.length) this.abandonStack(`link ${link.batchId} red`, i + 1);
      return;
    }
  }

  /**
   * The first link of the chain when it is green and composed on candidate in flight `f`, a root
   * batch: it holds every PR of `f`, tested on the same tip with all its required checks.
   */
  greenLinkAbove(f) {
    const link = this.s.stack?.[0];
    const root = f?.kind === "batch" && !f.bisect;
    return root && link?.status === "green" && link.baseSha === f.candidateSha ? link : null;
  }

  /**
   * Candidate in flight `f` failed on infrastructure (infraPath: classifyRed said infra, not its
   * PRs, or no verdict came in time) and `link`, the first link above it, is green: `link` holds
   * every PR of `f` and ran green with all its required checks on the same tip, so it becomes the
   * candidate in flight with the PRs of `f` and lands as one batch, without the retry run (which
   * is abandoned: its runs are cancelled by the next tick). Only an infrastructure red: a green
   * link above a red that blames PRs never lands them (onRed names it as a flake signal).
   */
  landOverInfra(f, link, why) {
    const [, ...rest] = this.s.stack;
    this.abandonCandidate(f, `${link.batchId} above it is green, it lands with it`);
    this.s.inFlight = {
      batchId: link.batchId,
      kind: "batch",
      candidateRef: link.candidateRef,
      candidateSha: link.candidateSha,
      baseSha: f.baseSha,
      treeSha: link.treeSha,
      prs: [...f.prs, ...link.prs],
      stage: "testing",
      startedAt: link.startedAt,
      attempts: 0,
      bisect: null,
      ...(f.lane && f.lane === link.lane ? { lane: f.lane } : {}),
      // the chain below f, when f was itself a promoted link: link names the same tip
      ...(f.stackBase ? { stackBase: f.stackBase, chainPrs: f.chainPrs } : {}),
    };
    if (rest.length) this.s.stack = rest;
    else delete this.s.stack;
    this.promoted = true;
    this.note(
      `${f.batchId} failed on infrastructure (${why}) and ${link.batchId} above it is green: ` +
        `${link.batchId} lands with ${formatPrs(f.prs)}, not retried`
    );
  }

  /**
   * Links `from` and above leave the chain; a link still testing, or red (it turns red at its first
   * failed job while others may still run), is abandoned (decision 14: its runs are cancelled by
   * the next tick; cancelling a finished run is a no-op).
   */
  abandonStack(why, from) {
    const stack = this.s.stack;
    for (const link of stack.slice(from)) {
      if (link.status === "testing" || link.status === "red") this.abandonCandidate(link, why);
      else this.note(`${link.batchId} leaves the chain: ${why}`);
    }
    const kept = stack.slice(0, from);
    if (kept.length) this.s.stack = kept;
    else delete this.s.stack;
  }

  /**
   * Last word before the save, whatever path this tick took: a chain whose first link is not on
   * the candidate in flight (it left: red, recomposed, a pause took it away) is abandoned, and so
   * is a round next to a candidate in flight. The saved document never holds either.
   */
  keepChainsConsistent() {
    const stack = this.s.stack;
    if (stack?.length && this.s.inFlight?.candidateSha !== stack[0].baseSha) {
      this.abandonStack("the candidate below left the state", 0);
    }
    if (this.s.round && this.s.inFlight) {
      for (const probe of this.s.round.probes) {
        if (probe.status === "testing") this.abandonCandidate(probe, "a candidate is in flight");
      }
      delete this.s.round;
    }
  }

  /**
   * config.parallel.stacked: compose the next link of the chain on the top link's commit, while the
   * candidate in flight is a root batch under test (no bisection, no base check, no round, not a
   * base repair). Its PRs: the next lane batch (a hotfix is the next link, never the head) or the
   * next FIFO batch, among the eligible PRs no link holds. Its merge commits name the landed tip
   * in Omni-Queue-Base (compareSha), not the link below: the base-relative gates of its CI judge
   * everything the chain brings on top of the tip, so a regression split over two links is seen
   * by the upper one (report 5.2).
   */
  async extendStack(queue) {
    // A partial snapshot (leanSnapshot) lists only the PRs of the chain: nothing to stack.
    if (queue.partial) return;
    for (let i = 1; i < MAX_STACK_DEPTH; i++) {
      if (!(await this.extendStackOnce(queue))) return;
    }
  }

  /**
   * Whether this tick may compose a link above the candidate in flight (extendStackOnce), queue
   * aside: a root batch under test (no bisection, no base check, no round, not a base repair, not
   * a link promoted red this tick), and fewer links than config.parallel.stacked allows, none of
   * them red (nothing is stacked on a red link).
   */
  chainCanGrow() {
    const k = this.stackDepth();
    const f = this.s.inFlight;
    if (k < 2 || !f || this.s.paused || this.s.round || f.kind !== "batch" || f.bisect)
      return false;
    if (f.stage !== "testing" || f.lane === "base-repair" || this.promotedRed) return false;
    const stack = this.s.stack ?? [];
    return stack.length < k - 1 && !stack.some((link) => link.status === "red");
  }

  /**
   * One more link on the chain (extendStack); true when one was composed and stored. The chain
   * rolls on: a link stacked on a promoted link names the tip the chain started from (the
   * promoted link's stackBase), as every merge commit below it does, so the landing check walks
   * one chain naming one tip. At most MAX_STACK_DEPTH x batch.maxSize PRs from that tip (the walk
   * a chain of MAX_STACK_DEPTH full links makes): past it the chain is not extended, and the next
   * root batch starts a new one on the landed tip.
   */
  async extendStackOnce(queue) {
    if (!this.chainCanGrow()) return false;
    const f = this.s.inFlight;
    const stack = this.s.stack ?? [];
    const top = stack.at(-1) ?? f;
    const chainPrs = [...(f.chainPrs ?? []), ...f.prs, ...stack.flatMap((link) => link.prs)];
    const taken = new Set([...chainPrs.map((pr) => pr.n), ...(f.stackRedPrs ?? [])]);
    const candidates = queue.candidates.filter(
      (c) => !taken.has(c.pr.number) && !this.touched.has(c.pr.number) && !this.stoppedRepair(c.pr)
    );
    if (!candidates.length) return false;
    const picked = this.nextLink(candidates, { ...queue.ctx, state: this.s, now: this.now() });
    if (!picked) return false;
    const compareSha = f.stackBase ?? f.baseSha;
    const limit = MAX_STACK_DEPTH * this.config.batch.maxSize;
    if (chainPrs.length + picked.prs.length > limit) {
      this.note(
        `chain not extended: ${chainPrs.length} PR(s) from ${head12(compareSha)} already, ` +
          `${picked.prs.length} more would pass ${limit}; the next chain starts on the landed tip`
      );
      return false;
    }
    const flight = await this.composeAndPush(picked.prs, null, {
      onto: { sha: top.candidateSha, refs: [top.candidateRef] },
      lane: picked.lane,
      link: { compareSha, below: top.batchId },
    });
    if (!flight) return false;
    if (flight.baseSha !== top.candidateSha) {
      this.abandonCandidate(flight, `not composed on the link below (${top.batchId})`);
      return false;
    }
    this.s.stack = [
      ...stack,
      {
        batchId: flight.batchId,
        candidateRef: flight.candidateRef,
        candidateSha: flight.candidateSha,
        baseSha: flight.baseSha,
        compareSha,
        treeSha: flight.treeSha,
        prs: flight.prs,
        chainPrs,
        startedAt: flight.startedAt,
        status: "testing",
        ...(picked.lane ? { lane: picked.lane } : {}),
      },
    ];
    // A link counts in the hotfix streak as a root batch does (config.lanes.maxConsecutive).
    this.countLaneStreak(picked.lane);
    return true;
  }

  /**
   * The PRs of the next link (extendStackOnce): the next lane batch, unless it is a base repair
   * (null: it waits for an idle queue) or a hotfix past config.lanes.maxConsecutive while a FIFO
   * batch can go first, else the next FIFO batch. With config.inFlightSnapshot "batch" a FIFO link
   * never waits for batch.maxWaitMinutes (selectBatch's noWait): a link forms only on a tick that
   * reads every labeled PR (the one that opens the root batch, a promotion, or the periodic read
   * of config.parallel.stackReadMinutes; leanSnapshot), so a wait would last until the next of
   * those, or the next landing without that key. With "full" it waits like a root batch: every
   * tick reads every PR, and a later one extends the chain. A link not composed for another
   * reason than no candidate is noted.
   * @returns {{prs: PrRef[], lane: string|null}|null}
   */
  nextLink(candidates, ctx) {
    const lane = this.m.eligibility.selectLane(candidates, ctx, { repairOnly: false });
    if (lane?.lane === "base-repair") {
      this.note("chain not extended: a base repair waits");
      return null;
    }
    const cap = this.config.lanes?.maxConsecutive;
    const capped = lane?.lane === "hotfix" && cap !== undefined && (this.s.laneStreak ?? 0) >= cap;
    if (lane && !capped) return { prs: lane.batch, lane: lane.lane };
    const fifo = candidates.filter((c) => this.m.eligibility.laneOf(c.pr, ctx) === null);
    const selection = fifo.length
      ? this.m.eligibility.selectBatch(fifo, {
          ...ctx,
          batchSize: this.batchWindow(),
          noWait: this.config.inFlightSnapshot === "batch",
        })
      : null;
    if (selection?.batch?.length) return { prs: selection.batch, lane: null };
    if (lane) return { prs: lane.batch, lane: lane.lane };
    if (selection?.reason) this.note(`chain not extended: ${selection.reason}`);
    return null;
  }

  // ─────────────────────────── composition ───────────────────────────

  /**
   * Compose `prs` (or the head segment of `bisect`) on the current base and push it. `onto` (shadow
   * bisection only) = the would-land commit to compose on instead of the base tip, so the shadow
   * run tests the same combination the live queue would. `held` (a FIFO batch started ahead of a
   * held hotfix, startBeforeHeldHotfix) is named on the batch-started event. `recomposed` (the
   * same PRs composed again: recompose, compositionMismatch) is recorded on it, and so is
   * `segmentOf` ({rootBatchId}): the root batch of a discarded segment composed again without its
   * bisection (compositionMismatch), which the event still names as a segment of that root.
   * `mergedAfter` (the PRs whose withdrawal made this segment hold everything its bisection had
   * left without a verdict: mergeLeftover, or the re-read of the root batch in onPrRed) is named
   * on the event too, in its detail and in its `mergedAfter` field.
   */
  async composeAndPush(batchPrs, bisect, options = {}) {
    const {
      onto = null,
      lane = null,
      held = null,
      recomposed = false,
      segmentOf = null,
      mergedAfter = null,
      probe = null,
      link = null,
    } = options;
    // config.dependsOn: dependencies first, a dependent without its dependencies held back.
    const chain = this.config.dependsOn ? await this.dependencyOrder(batchPrs) : null;
    const prs = chain ? chain.ordered : batchPrs;
    if (chain && !prs.length) return false;
    this.s.counters.batchSeq += 1;
    const batchId = batchIdFor(this.s.counters.batchSeq);
    const git = this.gitRepo();
    const { baseSha: tip, heads } = this.m.compose.fetchInputs({ git, base: this.base, prs });
    let baseSha = tip;
    if (onto && onto.sha !== tip) {
      if (this.fetchObject(onto.sha, onto.refs)) baseSha = onto.sha;
      else this.note(`shadow stack ${head12(onto.sha)} unavailable: composing on the base tip`);
    }
    const stackNote = baseSha === tip || link ? "" : ` (shadow stack over ${head12(tip)})`;
    const result = this.m.compose.composeCandidate({
      git,
      base: this.base,
      baseSha,
      prs,
      batchId,
      heads,
      ...(link ? { trailerBaseSha: link.compareSha } : {}),
      ...(this.deps.signing ? { signing: this.deps.signing } : {}),
    });
    // Signing asked for and not (fully) done: the batch goes on unsigned (never blocked), and the
    // operator is told once per batch. The cause names no key material and no path.
    if (result.signing && result.signing.unsigned > 0) {
      const detail =
        `${batchId}: ${result.signing.unsigned} merge commit(s) composed unsigned: ` +
        String(result.signing.cause ?? "unknown cause");
      this.event("error", { batchId, detail });
      this.note(detail);
    }
    for (const pr of result.excludedBaseConflict ?? []) {
      if (this.shadow) {
        this.wouldDequeue(pr, "base-conflict", batchId);
        continue;
      }
      await this.removeLabel(pr.n, this.config.label);
      await this.commentPr(
        pr.n,
        `base-conflict:${head12(pr.head)}`,
        [
          `⚠️ **omni-queue**: this PR no longer merges cleanly into \`${this.base}\``,
          `(base \`${head12(result.baseSha ?? baseSha)}\`), so it was removed from the queue.`,
          "",
          `Update the branch, then apply the \`${this.config.label}\` label again.`,
        ].join("\n")
      );
      this.event("pr-dequeued", { batchId, prs: [pr.n], detail: "base-conflict" });
    }
    for (const pr of result.alreadyInBase ?? []) {
      if (link && baseSha !== tip) {
        this.note(`#${pr.n} already in the chain below ${link.below}`);
        continue;
      }
      if (baseSha !== tip) {
        // Contained in a would-land shadow stack, not in the real base: it would land with that
        // stack, so it is done for this head in shadow mode (labels stay; nothing landed).
        this.s.shadow.processed[String(pr.n)] = pr.head;
        this.note(`#${pr.n} already in the shadow stack ${head12(baseSha)}`);
        continue;
      }
      await this.dropAlreadyInBase(pr, batchId, result.baseSha ?? baseSha);
    }
    for (const pr of result.excludedBatchConflict ?? []) {
      this.event("pr-skipped-conflict", {
        batchId,
        prs: [pr.n],
        detail: "conflicts with an earlier PR of the batch; stays queued",
      });
    }
    const included = result.included ?? [];
    if (!result.candidateSha || !included.length) {
      this.note(`${batchId}: nothing composable out of ${formatPrs(prs)}`);
      return false;
    }
    // The composition left a dependency out (a conflict, a moved head): compose without the
    // dependents it leaves alone, before anything is pushed.
    const unchained = chain ? chain.recheck(included) : null;
    if (unchained) return this.composeAndPush(unchained, bisect, options);
    const composedBase = result.baseSha ?? baseSha;
    const reused =
      composedBase === tip
        ? await this.reuseValidation({
            baseSha: composedBase,
            treeSha: result.treeSha,
            included,
            batchId,
          })
        : null;
    // A reused candidate keeps its batch id: its ref stays candidateRef(base, batchId, sha), the
    // name every later reader (parked red batch, withdrawals, cleanup) rebuilds. Its clock starts
    // now, so the checks timeout counts from the reuse.
    const ref = reused?.candidateRef ?? candidateRef(this.base, batchId, result.candidateSha);
    const startedAt = this.now();
    if (!reused) await this.pushRef(result.candidateSha, ref);
    const chains = chain ? chain.record(included) : null;
    const flight = {
      batchId: reused?.batchId ?? batchId,
      kind: "batch",
      candidateRef: ref,
      candidateSha: reused?.candidateSha ?? result.candidateSha,
      baseSha: composedBase,
      treeSha: result.treeSha ?? null,
      prs: included,
      stage: "testing",
      startedAt,
      attempts: 0,
      bisect: bisect ? { ...bisect, segments: [included, ...bisect.segments.slice(1)] } : null,
      ...(lane ? { lane } : {}),
      ...(reused ? { reusedFrom: reused.batchId } : {}),
      ...(chains ? { dependsOn: chains } : {}),
    };
    // A probe of a parallel round (startRound) is stored by the round, not as the candidate.
    if (!probe && !link) this.s.inFlight = flight;
    for (const { n, head } of included) {
      const parked = this.s.parked?.[String(n)];
      if (parked?.head !== head) continue;
      if (parked.reason === eligibilityModule.PROTECTED_LANDING_PARK_REASON) {
        // Admitted only with protectedApprovalLabel valid on this head (parkedReason): the park
        // is lifted, not spent. A refusal at this landing parks the PR again.
        delete this.s.parked[String(n)];
        if (!Object.keys(this.s.parked).length) delete this.s.parked;
        if (!this.dryRun && !this.shadow) {
          await this.voice.removeLabel(n, this.config.parkedLabel);
        }
      } else parked.retried = true;
    }
    if (!reused) this.s.counters.ciRuns += 1;
    const excluded = [
      ...(result.excludedBatchConflict ?? []).map((pr) => `#${pr.n} batch-conflict`),
      ...(result.excludedBaseConflict ?? []).map((pr) => `#${pr.n} base-conflict`),
      ...(result.excludedHeadMoved ?? []).map((pr) => `#${pr.n} head-moved`),
      ...(result.alreadyInBase ?? []).map((pr) => `#${pr.n} already-in-base`),
    ];
    // Stacked PRs ride along without a merge commit of their own: they land with the batch.
    const stacked = (result.alreadyContained ?? []).filter((pr) =>
      included.some((inc) => inc.n === pr.n)
    );
    // A root batch of an adaptive queue names the window it was cut to; a lane batch its lane.
    const windowNote = lane
      ? `; lane ${lane}`
      : !bisect && this.config.batch?.adaptive
        ? `; window ${this.batchWindow()}`
        : "";
    this.event("batch-started", {
      batchId: flight.batchId,
      prs: prNumbers(included),
      sha: flight.candidateSha,
      detail:
        `${bisect ? `bisect of ${bisect.rootBatchId}: ` : ""}` +
        `${included.length} PR(s) on ${head12(result.baseSha ?? baseSha)}${stackNote}` +
        windowNote +
        (held ? `; ${held}` : "") +
        (mergedAfter ? `; merged leftover: ${formatPrs(mergedAfter)} withdrawn` : "") +
        (probe ? `; prefix ${probe.size} of ${probe.of} (parallel round)` : "") +
        (link ? `; stacked on ${link.below}, compared with ${head12(link.compareSha)}` : "") +
        (stacked.length ? `; stacked ${formatPrs(stacked)} (no merge commit of their own)` : "") +
        (excluded.length ? `; excluded ${excluded.join(", ")}` : "") +
        (reused ? `; ${reused.detail}` : ""),
      labeledAt: approvalTimes(included),
      ...this.batchStartedFields(bisect ?? segmentOf, lane, recomposed),
      ...(mergedAfter ? { mergedAfter: prNumbers(mergedAfter) } : {}),
    });
    this.note(
      reused
        ? `${reused.batchId} (instead of ${batchId}): ${formatPrs(included)} ${reused.detail}`
        : `${batchId}: pushed ${formatPrs(included)} as ${ref}`
    );
    return probe || link ? flight : true;
  }

  // ─────────────────────────── validation reuse / declared dependencies ───────────────────────────

  /**
   * config.reuse: a green batch candidate (not a base-check) with a known tree is stored in
   * state.validated with its job list (reuse.validatedEntry), for reuseValidation. A candidate
   * stored before keeps its first green time: a re-read does not make it younger.
   */
  recordValidated(f, runs) {
    const reuse = this.config.reuse;
    if (!reuse?.enabled || f.kind === "base-check" || !f.treeSha) return;
    const now = this.now();
    const fresh = reuseModule.validatedEntry(f, runs, { config: this.config, now });
    const prior = (this.s.validated ?? []).find((v) => v.candidateSha === f.candidateSha);
    const entry = prior ? { ...fresh, greenAt: prior.greenAt } : fresh;
    this.s.validated = reuseModule.withValidated(this.s.validated, entry, {
      now,
      maxAgeMinutes: reuse.maxAgeMinutes,
    });
  }

  /**
   * config.reuse (reuse.mjs): the stored green candidate that the composition just made on the
   * base tip (same base, same heads, same tree) may stand for, once every proof read now holds:
   * the remote ref still names it, GitHub's commit carries the stored tree, and its push runs on
   * that ref re-read green with the recorded job list. Null (a normal CI cycle) on anything else,
   * a read that fails included.
   * @returns {Promise<{batchId: string, candidateRef: string, candidateSha: string,
   *   startedAt: string, detail: string}|null>}
   */
  async reuseValidation({ baseSha, treeSha, included, batchId }) {
    if (!this.config.reuse?.enabled) return null;
    const now = this.now();
    const { entry, reason } = reuseModule.findReusable(
      this.s.validated,
      { baseSha, treeSha, prs: included },
      { config: this.config, now }
    );
    if (!entry) {
      if (reason) this.note(`${batchId}: no validation reused (${reason})`);
      return null;
    }
    let proof;
    try {
      const refSha = await this.gh.getBranchSha(entry.candidateRef);
      const commitTree = refSha ? (await this.gh.getCommit(entry.candidateSha)).treeSha : null;
      const runs = refSha
        ? await this.pushCheckRuns(entry.candidateSha, entry.candidateRef, batchId)
        : [];
      const verdict = this.m.checks.evaluateChecks({
        checkRuns: runs,
        config: this.config,
        startedAt: entry.startedAt,
        now,
      });
      proof = reuseModule.proveReuse(entry, { refSha, commitTree, runs, verdict });
    } catch (error) {
      proof = { ok: false, reason: `proof not read: ${error.message}` };
    }
    if (!proof.ok) {
      this.note(`${batchId}: validation of ${entry.batchId} not reused (${proof.reason})`);
      return null;
    }
    const age = reuseModule.greenAgeMinutes(entry, now);
    return {
      batchId: entry.batchId,
      candidateRef: entry.candidateRef,
      candidateSha: entry.candidateSha,
      startedAt: entry.startedAt,
      detail:
        `reuses the green validation of ${entry.batchId} (${head12(entry.candidateSha)}, ` +
        `tree ${head12(entry.treeSha)}, ${age} min old)`,
    };
  }

  /**
   * config.dependsOn: the "Depends-On: #N" lines of each PR of `prs` (read fresh from GitHub when
   * this tick has not read the PR yet), keyed by PR number.
   */
  async declaredDependencies(prs) {
    const deps = new Map();
    for (const pr of prs) {
      let declared = this.dependsOnRead.get(pr.n);
      if (!declared) {
        declared = dependsOnModule.parseDependsOn((await this.gh.getPull(pr.n)).body);
        this.dependsOnRead.set(pr.n, declared);
      }
      deps.set(pr.n, declared);
    }
    return deps;
  }

  /** The dependencies named in `deps` and absent from `inList` that are merged into this base. */
  async mergedDependencies(deps, inList) {
    const merged = new Set();
    const outside = new Set([...deps.values()].flat().filter((d) => !inList.has(d)));
    for (const n of outside) {
      let pull;
      try {
        pull = await this.gh.getPull(n);
      } catch (error) {
        // An issue or a number with no pull request: a dependency that is never met.
        if (error?.status === 404) continue;
        throw error;
      }
      if (pull.merged && pull.baseRef === this.base) merged.add(n);
    }
    return merged;
  }

  /**
   * config.dependsOn, before any batch is selected: which candidates may take a lane (every
   * dependency merged into the base) and which may enter the FIFO selection (every dependency
   * merged or itself a FIFO candidate that may enter, depends-on.orderChains). A dependent that
   * can never go now (a dependency closed unmerged, not eligible, not a pull request, a cycle) is
   * left out before the batch window is cut, so it never takes the place of a PR that can go.
   * @returns {Promise<{lane: Set<number>, fifo: Set<number>}>}
   */
  async dependencyReadiness(candidates, ctx) {
    const deps = new Map(candidates.map((c) => [c.pr.number, c.pr.dependsOn ?? []]));
    const merged = await this.mergedDependencies(deps, new Set());
    const lane = new Set(
      candidates
        .filter((c) => deps.get(c.pr.number).every((d) => merged.has(d)))
        .map((c) => c.pr.number)
    );
    const pool = candidates
      .filter((c) => this.m.eligibility.laneOf(c.pr, ctx) !== "base-repair")
      .map((c) => ({ n: c.pr.number }));
    const { ordered, held } = dependsOnModule.orderChains(pool, {
      dependsOn: (n) => deps.get(n) ?? [],
      isMerged: (n) => merged.has(n),
    });
    for (const { pr, waitsOn } of held) {
      this.note(`#${pr.n} waits for ${formatNumbers(waitsOn)} (Depends-On): not selected`);
    }
    return { lane, fifo: new Set(ordered.map((pr) => pr.n)) };
  }

  /**
   * config.dependsOn (depends-on.mjs): `prs` with every dependency before its dependents, each
   * dependent held back (it stays queued) unless its dependencies are in the batch or merged.
   * recheck(included): the PRs to compose instead when the composition left a dependency out
   * (null: the composition keeps every chain whole); record(included): inFlight.dependsOn.
   */
  async dependencyOrder(prs) {
    const deps = await this.declaredDependencies(prs);
    const merged = await this.mergedDependencies(deps, new Set(prs.map((pr) => pr.n)));
    const rules = { dependsOn: (n) => deps.get(n) ?? [], isMerged: (n) => merged.has(n) };
    const { ordered, held } = dependsOnModule.orderChains(prs, rules);
    for (const { pr, waitsOn } of held) {
      this.note(`#${pr.n} waits for ${formatNumbers(waitsOn)} (Depends-On): left out of the batch`);
    }
    return {
      ordered,
      recheck: (included) => {
        const again = dependsOnModule.orderChains(included, rules);
        if (!again.held.length) return null;
        for (const { pr, waitsOn } of again.held) {
          this.note(`#${pr.n} left the composition with ${formatNumbers(waitsOn)} (Depends-On)`);
        }
        return again.ordered;
      },
      record: (included) => dependsOnModule.recordChains(included, rules.dependsOn),
    };
  }

  /**
   * config.dependsOn, in revalidate: the chains stored at composition (inFlight.dependsOn) read
   * again against the bodies and heads read now (depends-on.recheckChains).
   * @returns {Promise<{kept: PrRef[], left: {pr: PrRef, why: string, code: string}[]}>}
   */
  async recheckDependencies(valid) {
    const deps = await this.declaredDependencies(valid);
    const merged = await this.mergedDependencies(deps, new Set(valid.map((pr) => pr.n)));
    // A PR of the batch in flight is compared with what that batch stored (nothing stored for
    // it: it declared no dependency). Any other PR (a later segment, a recomposition) has no
    // record: its dependencies must be merged or in the list.
    const f = this.s.inFlight;
    const stored = Object.fromEntries(
      (f?.prs ?? []).map((pr) => [String(pr.n), f.dependsOn?.[String(pr.n)] ?? []])
    );
    return dependsOnModule.recheckChains(valid, {
      stored,
      dependsOn: (n) => deps.get(n) ?? [],
      isMerged: (n) => merged.has(n),
    });
  }

  /**
   * The PR's head is already reachable from the bare base (its commits entered the base some
   * other way): nothing to test or land. It leaves the queue for good (both labels removed, so
   * no later tick recomposes it) with one comment per head.
   */
  async dropAlreadyInBase(pr, batchId, baseSha) {
    if (this.shadow) return this.wouldDequeue(pr, "already-in-base", batchId);
    await this.removeLabel(pr.n, this.config.label);
    await this.removeLabel(pr.n, this.config.protectedApprovalLabel);
    await this.commentPr(
      pr.n,
      `already-landed:${head12(pr.head)}`,
      [
        `ℹ️ **omni-queue**: the head of this PR (\`${head12(pr.head)}\`) is already part of`,
        `\`${this.base}\` (base \`${head12(baseSha)}\`), so there is nothing left to test or land.`,
        "It was removed from the queue.",
      ].join("\n")
    );
    this.event("pr-dequeued", { batchId, prs: [pr.n], detail: "already-in-base" });
    this.note(`#${pr.n} already in ${this.base}: dequeued`);
  }

  /**
   * Drop the PRs that no longer qualify (label withdrawn, head moved, approval gone, ...) before
   * spending a CI run on them; a frozen base does not drop anything (landing holds instead).
   */
  async withdrawStale(prs, batchId) {
    const { valid, dropped } = await this.revalidate(prs);
    this.recordWithdrawn(dropped, batchId);
    return valid;
  }

  /** The `pr-dequeued` event and the log line of each PR revalidate `dropped` (withdrawStale). */
  recordWithdrawn(dropped, batchId) {
    for (const { pr, why } of dropped) {
      this.event("pr-dequeued", {
        batchId: batchId ?? undefined,
        prs: [pr.n],
        detail: `withdrawn: ${why}`,
      });
      this.note(`#${pr.n} left the batch before composition: ${why}`);
    }
  }

  /**
   * The structured fields of a batch-started event (contracts HistoryEvent): `kind` and, for a
   * bisection segment (`segment`: its bisection, or the {rootBatchId} of the segment it
   * replaces), its `root` batch; for a root batch its `lane`, or the `window` in force on an
   * adaptive queue (what the detail's "lane …" / "window …" say); `recomposed` when the same PRs
   * are composed again.
   */
  batchStartedFields(segment, lane, recomposed) {
    const again = recomposed ? { recomposed: true } : {};
    if (segment) return { kind: "segment", root: segment.rootBatchId, ...again };
    if (lane) return { kind: "root", lane, ...again };
    if (!this.config.batch?.adaptive) return { kind: "root", ...again };
    return { kind: "root", window: this.batchWindow(), ...again };
  }

  /**
   * Compose the next bisection segment; PRs withdrawn since the split are left out and segments
   * with nothing composable are skipped. `checked` = segments[0] was just revalidated;
   * `recomposed` = segments[0] is a segment composed before (recompose): only its own candidate
   * is recorded as recomposed, never a later segment this call moves on to. When the re-read of
   * segments[0] finds a PR withdrawn by label, close or push (withdrawalMergesLeftover) and there
   * is something to merge behind it, the leftover is composed as one segment (mergeLeftover); a
   * PR withdrawn for any other reason only leaves segments[0]. `mergedAfter` = segments[0]
   * already is such a leftover (onPrRed: PRs withdrawn before the first split); like `recomposed`
   * it marks that candidate only.
   */
  async composeSegments(
    bisect,
    { onto = null, checked = false, recomposed = false, mergedAfter = null } = {}
  ) {
    let current = bisect;
    let fresh = checked;
    let again = recomposed;
    let merged = mergedAfter;
    while (current && current.segments.length) {
      let segment = current.segments[0];
      let leaving = [];
      if (!fresh) {
        const { valid, dropped } = await this.revalidate(segment);
        this.recordWithdrawn(dropped, current.rootBatchId);
        segment = valid;
        leaving = dropped.filter((d) => withdrawalMergesLeftover(d.code)).map((d) => d.pr);
      }
      // Only when there is something to merge: what is left of segments[0] and one waiting
      // segment, or two waiting segments. A segment emptied with one segment behind it is no merge.
      const waiting = current.segments.length - 1;
      if (leaving.length && waiting > (segment.length ? 0 : 1)) {
        ({ current, segment, merged } = await this.mergeLeftover(current, segment, leaving));
      }
      fresh = false;
      // config.parallel.secondSignal: the range a round's second signal marked is known red when
      // it comes up whole; a segment that holds only part of it spends the mark (its own run reads it).
      if (segment.length && current.secondRed !== undefined) {
        if (bisectModule.isKnownRed(current.secondRed, segment)) {
          current = { ...bisectModule.withoutSecondRed(current), knownRed: current.secondRed };
        } else if (overlapsPrs(current.secondRed, segment)) {
          current = bisectModule.withoutSecondRed(current);
        }
      }
      // config.parallel.elimination: a PR left alone in a proven red set is a culprit, no run.
      if (segment.length === 1 && current.redProof !== undefined) {
        const alone = { ...current, segments: [segment, ...current.segments.slice(1)] };
        const after = await this.eliminate(alone, segment[0], onto);
        if (after === null) break;
        if (after !== undefined) {
          current = after;
          again = false;
          merged = null;
          continue;
        }
      }
      if (
        segment.length &&
        bisectModule.isKnownRed(current.knownRed, segment) &&
        this.parallelPrefixes() > 1
      ) {
        const known = { ...current, segments: [segment, ...current.segments.slice(1)] };
        // config.parallel.suspectFirst: the PRs the suspects do not name first, the suspect last.
        // A range of one PR (a round prefix of one) has nothing to test first: it runs alone.
        const suspect =
          segment.length >= 2 && segment.length <= 3 && this.suspectFirstOn()
            ? this.suspectIn(known, segment)
            : null;
        // Two PRs with the suspect second: today's split already tests it last.
        if (suspect && !(segment.length === 2 && segment[1].n === suspect.n)) {
          current = bisectModule.suspectLast(known, suspect);
          const rest = current.segments[0];
          this.event("bisect-split", {
            batchId: known.rootBatchId,
            prs: prNumbers(segment),
            detail:
              `known red range of ${segment.length}: #${suspect.n} named by the suspects; ` +
              `testing ${formatPrs(rest)} first, #${suspect.n} last`,
          });
          this.note(
            `bisection of ${known.rootBatchId}: ${formatPrs(rest)} before suspect #${suspect.n}`
          );
          fresh = true;
          continue;
        }
        if (segment.length > 2) return this.startRound(known, segment, onto);
        if (segment.length === 2) {
          // Known red with two PRs: split without a run (a round of one prefix is a half).
          const split = this.m.bisect.advanceBisection(withoutKnownRed(known), "red").bisect;
          current = { ...split, steps: known.steps };
          fresh = true;
          continue;
        }
      }
      if (segment.length) {
        const next = {
          ...withoutKnownRed(current),
          segments: [segment, ...current.segments.slice(1)],
        };
        const marks = { onto, recomposed: again, mergedAfter: merged };
        if (await this.composeAndPush(segment, next, marks)) return;
      }
      again = false;
      merged = null;
      current =
        current.segments.length > 1 ? { ...current, segments: current.segments.slice(1) } : null;
    }
    this.note(`bisection of ${bisect.rootBatchId} finished`);
  }

  /**
   * A PR of the segment about to be composed was withdrawn by label, close or push (`withdrawn`,
   * withdrawalMergesLeftover; `kept` = what the re-read left of `bisect.segments[0]`) while
   * other segments wait behind it. That segment is part of the red set the bisection is narrowing
   * down, so the PR that left may be what made it red: the red verdicts that split the batch no
   * longer say where a culprit is. Everything without a verdict (`kept` and the waiting
   * segments, re-read too, in the order of the root batch) becomes ONE segment and gets one
   * candidate run instead of one per leftover half. Green: it all lands and the
   * bisection ends with no culprit. Red: advanceBisection splits it in halves, as after any red
   * segment. Nothing is stored about the merge: the state is an ordinary one-segment bisection.
   * A read that fails is no withdrawal: revalidate throws, the tick fails and the next one reads
   * again.
   * @returns {Promise<{current: BisectState, segment: PrRef[], merged: PrRef[]}>}  merged =
   *   `withdrawn`, the PRs whose withdrawal from segments[0] caused the merge
   */
  async mergeLeftover(bisect, kept, withdrawn) {
    const waiting = bisect.segments.slice(1);
    const rest = await this.withdrawStale(waiting.flat(), bisect.rootBatchId);
    const segment = [...kept, ...rest];
    this.note(
      `bisection of ${bisect.rootBatchId}: ${formatPrs(withdrawn)} withdrawn from the red set; ` +
        `the ${waiting.length + 1} pending segments are composed as one`
    );
    const current = { ...bisectModule.withoutSecondRed(bisect), segments: [segment] };
    return { current, segment, merged: withdrawn };
  }

  /**
   * Re-run the same PRs on the current base (base moved, batch changed before landing, candidate
   * lost). `checked` = `prs` were just revalidated; otherwise withdrawn PRs are left out first.
   */
  async recompose(prs, bisect, { onto = null, checked = false, lane = null } = {}) {
    this.s.inFlight = null;
    if (bisect) {
      const rest = bisect.segments.slice(1);
      const segments = prs.length ? [prs, ...rest] : rest;
      if (!segments.length) return this.note(`bisection of ${bisect.rootBatchId} finished`);
      return this.composeSegments(
        { ...bisect, segments },
        { onto, checked: checked && prs.length > 0, recomposed: prs.length > 0 }
      );
    }
    const fresh = checked ? prs : await this.withdrawStale(prs, null);
    if (fresh.length) await this.composeAndPush(fresh, null, { lane, recomposed: true });
  }

  // ─────────────────────────── queue snapshot / selection ───────────────────────────

  /**
   * PrSnapshot (eligibility.mjs) of PR `number`, read fresh from GitHub. `greenCheck: false`
   * (revalidate) reads no PR-level check at all: prGreenCheck is null and prChecks absent, so the
   * PR gates never drop a PR from a batch that is about to land. Otherwise the head's check runs
   * are listed ONCE (one github.listCheckRuns: the check runs and the check suites of the head,
   * both paginated) and serve both prGreenCheck and prChecks (eligibility.prCheckState of every
   * name in config.prChecksRequired); nothing is listed when neither needs them. The head's
   * workflow runs are listed too, only when a gate is ambiguous (gateSuites). `readErrorsThrow`
   * (revalidate): a git read error while completing a diff GitHub cut short throws instead of
   * leaving the surface incomplete (github.readLandingFiles, fallback.gitErrorsThrow).
   */
  async snapshotPull(
    number,
    { greenCheck = true, readErrorsThrow = false, note = (line) => this.note(line) } = {}
  ) {
    const pull = await this.gh.getPull(number);
    const [manifest, timeline, headStatuses] = [
      await this.gh.listPullFileManifest(pull.number),
      await this.gh.listIssueTimeline(pull.number),
      await this.gh.listCommitStatuses(pull.headSha),
    ];
    this.pullFiles.set(pull.number, { head: pull.headSha, files: manifest.files });
    // With protectedSurfaceFromBase: what merging the head into the base tip, read here, changes
    // (eligibility.protectedSurfaceFiles). A diff GitHub cut short (300 files) is completed from
    // git, else from the PR's own list when its pinned base is the merge base
    // (github.readLandingFiles); when neither holds, landingFiles is left out and the surface
    // counts as incomplete (protected label required). A read error, or a comparison made
    // against another tip, throws: snapshotQueue skips the PR this tick, revalidate fails the tick.
    const landing = this.config.protectedSurfaceFromBase
      ? await readLandingFiles(this.gh, await this.gh.getBranchSha(pull.baseRef), pull.headSha, {
          gitFiles: (_tip, headSha, mergeBase) => this.landingDiffFiles(pull, mergeBase, headSha),
          pull,
          manifest,
          // revalidate: a git read error fails the tick (retried next tick), never the batch
          gitErrorsThrow: readErrorsThrow,
          stopOnRateLimit: this.shadowPhase,
        })
      : null;
    if (landing?.via) {
      note(
        `#${pull.number}: GitHub cut the diff from the tip of ${pull.baseRef} to ` +
          `${head12(pull.headSha)} at its cap: ${landing.files.length} files read from the ` +
          landing.via
      );
    }
    if (landing?.why) {
      note(
        `#${pull.number}: diff from the tip of ${pull.baseRef} to ${head12(pull.headSha)} ` +
          `incomplete (${landing.why}): protected-approved required`
      );
    }
    if (this.config.dependsOn) {
      this.dependsOnRead.set(pull.number, dependsOnModule.parseDependsOn(pull.body));
    }
    const gates = greenCheck ? (this.config.prChecksRequired ?? []) : [];
    const wantGreen = greenCheck && this.config.preferGreenPrChecks;
    const runs = wantGreen || gates.length ? await this.gh.listCheckRuns(pull.headSha) : null;
    const prGreenCheck = wantGreen ? prGreenCheckState(runs, this.config.prGreenCheck) : null;
    const suiteIsCurrent = gates.length
      ? await this.gateSuites(pull, runs, gates, note)
      : undefined;
    const prChecks = greenCheck
      ? Object.fromEntries(
          gates.map((name) => [name, eligibilityModule.prCheckState(runs, name, suiteIsCurrent)])
        )
      : undefined;
    return {
      number: pull.number,
      state: pull.state,
      draft: Boolean(pull.draft),
      merged: Boolean(pull.merged),
      baseRef: pull.baseRef,
      headSha: pull.headSha,
      title: pull.title,
      author: pull.author,
      labels: pull.labels ?? [],
      mergeable: pull.mergeable ?? null,
      mergeableState: pull.mergeableState ?? "unknown",
      files: manifest.files,
      // GitHub lists at most 3,000 files: a shorter list than changed_files (or no count at all)
      // may hide a protected path, so eligibility then requires protected-approved.
      filesComplete:
        Number.isSafeInteger(pull.changedFiles) && manifest.listed >= pull.changedFiles,
      ...(landing?.files ? { landingFiles: landing.files } : {}),
      timeline,
      headStatuses,
      prGreenCheck,
      ...(prChecks ? { prChecks } : {}),
      ...(this.config.dependsOn ? { dependsOn: this.dependsOnRead.get(pull.number) } : {}),
    };
  }

  /**
   * suiteIsCurrent for the PR gates of `pull` (eligibility.prCheckState), or undefined (every
   * suite is current). Only when a gate is ambiguous (eligibility.prChecksNeedWorkflowRuns: two
   * or more suites carry it and their newest runs disagree, as when a retarget cancelled a run
   * whose `if: always()` gate still concluded and the workflow ran again on the same head) are the
   * head's workflow runs listed, once (github.listWorkflowRuns, paginated): of each workflow only
   * its newest run's suite is current (eligibility.currentSuitePredicate). A listing that fails
   * leaves every suite current, the stricter reading, and the tick goes on.
   */
  async gateSuites(pull, runs, gates, note = (line) => this.note(line)) {
    if (!eligibilityModule.prChecksNeedWorkflowRuns(runs, gates)) return undefined;
    let workflowRuns;
    try {
      workflowRuns = await this.gh.listWorkflowRuns({ headSha: pull.headSha });
    } catch (error) {
      this.stopShadowOnLimit(error);
      note(
        `#${pull.number}: workflow runs of head ${head12(pull.headSha)} not listed ` +
          `(${error.message}); every check suite of its gates counts`
      );
      return undefined;
    }
    // The filter re-checked: a listing that ignored it must not mark another head's suites.
    const own = (workflowRuns ?? []).filter((run) => run?.headSha === pull.headSha);
    return eligibilityModule.currentSuitePredicate(own);
  }

  async snapshotQueue() {
    const { label } = this.config;
    const pulls = await this.gh.listOpenPulls({ base: this.base });
    const open = new Set(pulls.map((p) => String(p.number)));
    for (const key of Object.keys(this.s.shadow.processed)) {
      if (!open.has(key)) delete this.s.shadow.processed[key];
    }
    this.pruneRepairTried(pulls);
    this.pruneRepairInfraDrops(pulls);
    this.pruneConflictChecked(pulls);
    await this.pruneParked(pulls);
    if (!this.observesPreflights) this.prunePreflights(pulls);
    const lean = this.leanSnapshot();
    this.trackFullRead(lean === null);
    const labeled = pulls.filter(
      (p) =>
        p.baseRef === this.base &&
        (p.labels ?? []).includes(label) &&
        !this.touched.has(p.number) &&
        (lean === null || lean.has(p.number))
    );
    const freezeIssues = labeled.length ? await this.freezeIssues() : [];
    const baseSha = Object.values(this.s.parked ?? {}).some((entry) => !entry.retried)
      ? await this.gh.getBranchSha(this.base)
      : null;
    const ctx = {
      config: this.eligibilityConfig(),
      freezeIssues,
      state: this.s,
      baseSha,
      now: this.now(),
      // The preflight-red comment links the checks page of the preflight commit; a rule that
      // throws for a PR says so in the tick's log.
      ...(this.preflightMode() === true
        ? { repoWeb: this.repoWeb, note: (line) => this.note(line) }
        : {}),
    };
    const entries = [];
    const candidates = [];
    // What startPreflights needs of every PR read here; nothing is kept while the feature is off.
    const judged = this.preflightMode() === null ? null : [];
    const read = await this.readSnapshots(labeled);
    for (const summary of labeled) {
      let pr;
      try {
        pr = await read(summary);
      } catch (error) {
        this.note(`#${summary.number}: snapshot failed (${error.message}); skipped this tick`);
        continue;
      }
      if (pr.baseRef !== this.base) {
        this.note(`#${pr.number}: retargeted to ${pr.baseRef} since the list; skipped`);
        continue;
      }
      pr = await this.confirmConflict(pr);
      // The PR's lane decides whether the PR-gate rule applies (not on lane base-repair).
      const lane = this.m.eligibility.laneOf(pr, ctx);
      const verdict = this.m.eligibility.evaluateEligibility(pr, lane ? { ...ctx, lane } : ctx);
      let wouldDequeue = false;
      for (const action of verdict.actions ?? []) {
        if (action.type === "comment") await this.commentPr(action.pr, action.key, action.body);
        else if (action.type === "removeLabel") {
          await this.removeLabel(action.pr, action.label ?? label);
          wouldDequeue = this.shadow;
        } else throw new Error(`unknown eligibility action: ${action.type}`);
      }
      if (wouldDequeue) this.recordWouldDequeue(pr, verdict);
      const dequeued = this.touched.has(pr.number) || wouldDequeue;
      const eligible = Boolean(verdict.eligible) && !dequeued;
      entries.push({
        number: pr.number,
        title: pr.title,
        author: pr.author,
        eligible,
        reasons: verdict.reasons ?? [],
        labeledAt: verdict.approval?.labeledAt ?? null,
        waitsOn: eligible ? null : eligibilityModule.waitsOn(pr, verdict, ctx),
      });
      if (eligible) candidates.push({ pr, eligibility: verdict });
      judged?.push({ pr, lane, verdict, eligible });
    }
    entries.sort(
      (a, b) => (a.labeledAt ?? "￿").localeCompare(b.labeledAt ?? "￿") || a.number - b.number
    );
    return {
      entries,
      candidates,
      ctx,
      partial: lean !== null,
      ...(judged ? { judged, pulls } : {}),
    };
  }

  /**
   * config.localConflictCheck: snapshot `pr` with `localMerge` (eligibility.conflictReason) when
   * GitHub reports it as conflicting (mergeable false or mergeable_state dirty) and it is not in
   * flight (the composition decides for those): its head and the base tip are fetched and merged
   * with git merge-tree ("clean" keeps it queued, "conflict" lets it leave as before). A fetch or
   * merge that fails, a head that moved since the read, or more than
   * LOCAL_CONFLICT_CHECKS_PER_TICK checks this tick give "error": the label stays and the PR
   * waits. The verdict of each head and tip pair is kept (state.conflictChecked, pruned with the
   * PR's label or head): a pair checked clean or conflicting is not checked again, and one whose
   * check failed waits one tick before its retry. Unchanged without the option or without a
   * reported conflict: no git, no read, nothing stored.
   */
  async confirmConflict(pr) {
    if (!this.config.localConflictCheck) return pr;
    if (pr.mergeable !== false && pr.mergeableState !== "dirty") return pr;
    if (eligibilityModule.prInFlight(this.s, pr.number)) return pr;
    const reported = `#${pr.number}: GitHub reports a conflict with ${this.base}`;
    const key = String(pr.number);
    let tip;
    try {
      this.conflictTip ??= await this.gh.getBranchSha(this.base);
      tip = this.conflictTip;
    } catch (error) {
      this.note(`${reported}; the base tip is unreadable (${error.message}): label kept`);
      return { ...pr, localMerge: "error" };
    }
    const known = this.s.conflictChecked?.[key];
    const samePair = known?.head === pr.headSha && known?.tip === tip;
    // A pair already checked keeps its verdict: no git, nothing counted against the cap, so the
    // PRs not checked yet on this pair get the tick's checks. One that failed waits a tick before
    // it is tried again.
    if (samePair && known.result !== "error") return { ...pr, localMerge: known.result };
    if (samePair && !known.waited) {
      this.rememberConflictCheck(key, { ...known, waited: true });
      this.note(`${reported}; its local check failed last tick, tried again next tick`);
      return { ...pr, localMerge: "error" };
    }
    if (this.conflictChecks >= LOCAL_CONFLICT_CHECKS_PER_TICK) {
      this.note(
        `${reported}; checked by a later tick (${LOCAL_CONFLICT_CHECKS_PER_TICK} this tick)`
      );
      return { ...pr, localMerge: "error" };
    }
    this.conflictChecks += 1;
    let baseSha = tip;
    let localMerge;
    try {
      const git = this.gitRepo();
      const prs = [{ n: pr.number, head: pr.headSha }];
      const fetched = this.m.compose.fetchInputs({ git, base: this.base, prs });
      baseSha = fetched.baseSha;
      const head = fetched.heads[pr.number] ?? null;
      if (head !== pr.headSha) throw new Error(`fetched head ${head12(head) || "none"}`);
      localMerge = this.m.compose.probeMerge(git, baseSha, pr.headSha);
    } catch (error) {
      this.rememberConflictCheck(key, { head: pr.headSha, tip: baseSha, result: "error" });
      this.note(`${reported}; the local check did not run (${error.message}): label kept`);
      return { ...pr, localMerge: "error" };
    }
    this.rememberConflictCheck(key, { head: pr.headSha, tip: baseSha, result: localMerge });
    if (localMerge === "clean") {
      this.note(
        `${reported}, but git merges ${head12(pr.headSha)} into ${head12(baseSha)} cleanly: ` +
          "kept queued"
      );
    }
    return { ...pr, localMerge };
  }

  /** state.conflictChecked[key] = entry (confirmConflict's memory of a head and tip pair). */
  rememberConflictCheck(key, entry) {
    this.s.conflictChecked = { ...(this.s.conflictChecked ?? {}), [key]: entry };
  }

  /**
   * Drop the entries of state.conflictChecked whose PR is no longer open and labeled on this base,
   * or whose head changed; the key goes when it is empty. A no-op when the state has none.
   * @param {{number: number, baseRef: string, labels?: string[], headSha?: string}[]} pulls
   */
  pruneConflictChecked(pulls) {
    const stored = this.s.conflictChecked;
    if (!stored) return;
    const byNumber = new Map(pulls.map((p) => [String(p.number), p]));
    const kept = Object.fromEntries(
      Object.entries(stored).filter(([n, entry]) => {
        const pull = byNumber.get(n);
        if (!pull || pull.baseRef !== this.base) return false;
        if (!(pull.labels ?? []).includes(this.config.label)) return false;
        return pull.headSha === undefined || pull.headSha === entry.head;
      })
    );
    if (Object.keys(kept).length) this.s.conflictChecked = kept;
    else delete this.s.conflictChecked;
  }

  /**
   * The PRs snapshotQueue reads, or null for every labeled PR. With config.inFlightSnapshot
   * "batch" and a candidate still in flight when the snapshot starts, this tick composes nothing
   * (startBatch waits for an idle queue), so only the PRs of that candidate are read, and those
   * of a red batch whose suspects are still to be named (attachSuspects reads their files). The
   * other labeled PRs (their eligibility comments and label removals, the dashboard's queue
   * table, the approver-wait notice) wait for the next tick that composes. What withdraws a PR of
   * the batch is read as before: a removed label or a closed PR leaves it out of listOpenPulls'
   * labeled list either way, and a new head is seen by revalidate before landing. "full" (the
   * default) reads every labeled PR on every tick.
   * In active pre-admission, PRs with a newly read red verdict are also judged here.
   * @returns {Set<number>|null}
   */
  leanSnapshot() {
    const f = this.s.inFlight;
    if (this.config.inFlightSnapshot !== "batch" || !f) return null;
    // A chain of stacked candidates (config.parallel.stacked) composes its next link out of the
    // labeled PRs no link holds (extendStack): the tick that promoted a candidate of the chain
    // reads them all when it can grow the chain, and so does a periodic read of
    // config.parallel.stackReadMinutes (stackReadDue). Any other tick reads the PRs of the chain,
    // and the PRs that are in no link wait for the next of those reads or the next landing.
    if (this.promoted && this.chainCanGrow()) return null;
    if (this.stackReadDue()) {
      const minutes = this.config.parallel.stackReadMinutes;
      this.note(
        `periodic full read: the chain can take one more link (parallel.stackReadMinutes ${minutes})`
      );
      return null;
    }
    return new Set([
      ...prNumbers(f.prs ?? []),
      ...(this.s.stack ?? []).flatMap((link) => prNumbers(link.prs)),
      ...(this.suspectRequest?.prs ?? []).map((pr) => pr.n),
      ...(this.preflightMode() === true ? this.preflightReds : []),
    ]);
  }

  /**
   * config.parallel.stackReadMinutes in milliseconds, or null when no periodic full read applies:
   * the key is left out, or config.inFlightSnapshot is not "batch" (every tick reads every
   * labeled PR already).
   * @returns {number|null}
   */
  stackReadEveryMs() {
    const minutes = this.config.parallel?.stackReadMinutes;
    if (this.config.inFlightSnapshot !== "batch" || !Number.isSafeInteger(minutes)) return null;
    return minutes * 60_000;
  }

  /**
   * Whether this tick makes the periodic full read of config.parallel.stackReadMinutes
   * (leanSnapshot): the chain can take one more link (chainCanGrow), that many minutes passed
   * since the last full read, and the App's client met no rate limit in this run (a full read
   * costs requests for every labeled PR: after a rate-limited response the tick stays lean). The
   * last full read is state.lastFullReadAt, or the start of the candidate in flight while no tick
   * read every PR since: a root batch and a link are composed by a tick that read them all (a
   * batch composed again in flight, by a lean tick, waits the full interval from its new start).
   * A time that cannot be read is never due. The tick that makes the read says so in its log
   * (leanSnapshot's note), which a lean tick and the read of a promotion do not.
   */
  stackReadDue() {
    const every = this.stackReadEveryMs();
    if (every === null || !this.chainCanGrow() || this.rateLimitHits() !== 0) return false;
    const last = Date.parse(this.s.lastFullReadAt ?? this.s.inFlight.startedAt);
    return Date.parse(this.now()) - last >= every;
  }

  /**
   * Keep state.lastFullReadAt (stackReadDue) for this tick's snapshot, `full` = it reads every
   * labeled PR: with a candidate in flight and a periodic full read configured, the time of a
   * full read is stored; a lean one leaves it as it is. With nothing in flight the field goes:
   * the next candidate counts from its own start. Never written without
   * config.parallel.stackReadMinutes, nor by the ticks of an idle queue (each is a full read), so
   * neither makes a state save.
   */
  trackFullRead(full) {
    if (!this.s.inFlight) delete this.s.lastFullReadAt;
    else if (full && this.stackReadEveryMs() !== null) this.s.lastFullReadAt = this.now();
  }

  /**
   * The reader of snapshotQueue: summary → its PrSnapshot (snapshotPull), called once per labeled
   * PR in queue order. With config.snapshotConcurrency 1 each PR is read when asked for, as the
   * loop reaches it. Above 1 (default pool.SNAPSHOT_CONCURRENCY_DEFAULT) every PR is read first,
   * that many at once (pool.settleWithLimit), and the reader hands each result back in queue
   * order, with the lines its reads logged (gateSuites) and its error at the same place: same
   * reads, same decisions, same log, only the wait overlaps. The eligibility actions (comments,
   * label removals) still run one PR at a time, after the reads.
   */
  async readSnapshots(labeled) {
    const configured = this.config.snapshotConcurrency ?? SNAPSHOT_CONCURRENCY_DEFAULT;
    if (configured <= 1) return (summary) => this.snapshotPull(summary.number);
    // One PR at a time from the first rate-limited response of this tick to its end.
    const limit = () => (this.rateLimitHits() > this.rateLimitHitsAtStart ? 1 : configured);
    const results = await settleWithLimit(labeled, limit, async (summary) => {
      const notes = [];
      try {
        const pr = await this.snapshotPull(summary.number, { note: (line) => notes.push(line) });
        return { pr, notes };
      } catch (error) {
        return { error, notes };
      }
    });
    const byNumber = new Map(labeled.map((summary, i) => [summary.number, results[i].value]));
    return async (summary) => {
      const { pr, error, notes } = byNumber.get(summary.number);
      for (const line of notes) this.note(line);
      if (error) throw error;
      return pr;
    };
  }

  /** Rate-limited responses the App's client received (github.rateLimitHits; 0 for a fake). */
  rateLimitHits() {
    return this.gh.rateLimitHits?.() ?? 0;
  }

  async pruneParked(pulls) {
    const parked = this.s.parked;
    if (!parked) return;
    const { label, parkedLabel } = this.config;
    const open = new Map(pulls.map((pull) => [String(pull.number), pull]));
    for (const [n, entry] of Object.entries(parked)) {
      const pull = open.get(n);
      if (
        pull?.headSha === entry.head &&
        pull.labels.includes(label) &&
        !this.touched.has(pull.number)
      )
        continue;
      if (pull?.labels.includes(parkedLabel) && !this.dryRun && !this.shadow) {
        await this.voice.removeLabel(pull.number, parkedLabel);
      }
      delete parked[n];
    }
    if (!Object.keys(parked).length) delete this.s.parked;
  }

  /**
   * Drop the state.repairTried entries whose PR is no longer queued for base repair (not open on
   * this base, or without the queue label or the base-repair label: closed, merged, retargeted, a
   * label removed) or whose head changed (`pulls`: github.listOpenPulls of this base). The field
   * goes when it is empty, so the map is bounded by the open repair PRs.
   */
  pruneRepairTried(pulls) {
    const tried = this.s.repairTried;
    if (!tried) return;
    const repairLabel = String(this.config.lanes?.baseRepairLabel ?? "").toLowerCase();
    const has = (p, name) => (p.labels ?? []).some((l) => String(l).toLowerCase() === name);
    const open = new Map(pulls.map((p) => [String(p.number), p]));
    const kept = {};
    for (const [n, head] of Object.entries(tried)) {
      const p = open.get(n);
      const queued =
        p &&
        p.baseRef === this.base &&
        p.headSha === head &&
        has(p, String(this.config.label).toLowerCase()) &&
        Boolean(repairLabel) &&
        has(p, repairLabel);
      if (queued) kept[n] = head;
      else
        this.note(`#${n}: base-repair attempt of ${head12(head)} forgotten (PR or head changed)`);
    }
    if (Object.keys(kept).length) this.s.repairTried = kept;
    else delete this.s.repairTried;
  }

  /**
   * One more infrastructure drop of base repair `pr` (a PrRef) on base tip `baseSha`, in
   * state.repairInfraDrops ("<n>" → {head, baseSha, drops}): counted on from the stored entry when
   * it names the same head and base tip, else from 1 (a new head or a moved base starts again).
   * At repairInfraLimit(config) (config.infraRetries + 1) the lane stops composing that head
   * (stoppedRepair), and the PR is told once (comment key `repair-infra:<head12>:<base12>`;
   * never in shadow mode, like every comment on a pull request).
   */
  async countRepairInfraDrop(pr, baseSha) {
    const drops = { ...(this.s.repairInfraDrops ?? {}) };
    const seen = drops[String(pr.n)];
    const same = seen?.head === pr.head && seen?.baseSha === baseSha;
    const entry = { head: pr.head, baseSha, drops: same ? seen.drops + 1 : 1 };
    drops[String(pr.n)] = entry;
    this.s.repairInfraDrops = drops;
    const limit = repairInfraLimit(this.config);
    if (entry.drops < limit) return;
    if (entry.drops > limit) return; // told already (a drop past the limit: a hand edit)
    this.note(
      `base repair #${pr.n} (${head12(pr.head)}): CI failed for infrastructure ${entry.drops} ` +
        `times on base ${head12(baseSha)}; the lane stops composing it until the head or the ` +
        "base moves"
    );
    await this.commentPr(
      pr.n,
      `repair-infra:${head12(pr.head)}:${head12(baseSha)}`,
      [
        `⏸️ **omni-queue**: the CI of this base repair failed for infrastructure ${entry.drops} ` +
          `times on base \`${head12(baseSha)}\` of \`${this.base}\`, so the base-repair lane stops`,
        "composing it. The queue tries it again when this PR's head changes (push a commit) or the",
        `base moves. Removing and re-adding the \`${this.config.lanes.baseRepairLabel}\` label does not`,
        "retry it. The base stays paused as base-red.",
        "",
        `- Head: \`${pr.head}\``,
      ].join("\n")
    );
  }

  /**
   * True when the base-repair lane must not compose `pr` (a PrSnapshot): under a base-red pause,
   * its head has been dropped for infrastructure repairInfraLimit(config) times on the base tip the pause
   * names (state.repairInfraDrops). Without a base-red pause nothing is stopped: a base that moved
   * lifted the pause, and an infra failure outside it pauses the base as usual.
   */
  stoppedRepair(pr) {
    const paused = this.s.paused;
    if (paused?.reason !== "base-red") return false;
    const entry = this.s.repairInfraDrops?.[String(pr.number)];
    return (
      entry?.head === pr.headSha &&
      entry.baseSha === paused.baseSha &&
      entry.drops >= repairInfraLimit(this.config)
    );
  }

  /**
   * Drop the state.repairInfraDrops entries whose PR is no longer open on this base or whose head
   * changed (`pulls`: github.listOpenPulls of this base). Labels are not read: removing and
   * re-adding the base-repair label does not start the count again. The field goes when empty.
   */
  pruneRepairInfraDrops(pulls) {
    const drops = this.s.repairInfraDrops;
    if (!drops) return;
    const open = new Map(pulls.map((p) => [String(p.number), p]));
    const kept = {};
    for (const [n, entry] of Object.entries(drops)) {
      const p = open.get(n);
      if (p && p.baseRef === this.base && p.headSha === entry.head) kept[n] = entry;
      else this.note(`#${n}: infra drops of base repair ${head12(entry.head)} forgotten`);
    }
    if (Object.keys(kept).length) this.s.repairInfraDrops = kept;
    else delete this.s.repairInfraDrops;
  }

  /**
   * Shadow mode: eligibility asked to remove the queue label of `pr` (head changed after the
   * label, conflicting). The label stays, so the same verdict comes back on every tick: one
   * event per head. The head is NOT marked processed: the PR stays ineligible by itself while
   * the cause lasts, and a new approval of this head must still be able to queue it.
   * @param {import("./eligibility.mjs").PrSnapshot} pr
   */
  recordWouldDequeue(pr, verdict) {
    const seen = this.hasEvent(
      (e) => e.type === "would-dequeue" && e.sha === pr.headSha && e.prs?.[0] === pr.number
    );
    if (seen) return;
    const detail = (verdict.reasons ?? []).map((r) => r.code).join(", ") || "eligibility";
    this.event("would-dequeue", { prs: [pr.number], sha: pr.headSha, detail });
    this.note(`shadow: #${pr.number} would be dequeued (${detail}); label kept, no comment`);
  }

  /** Size of the next root batch: the adaptive window, or batch.maxSize (currentBatchWindow). */
  batchWindow() {
    return eligibilityModule.currentBatchWindow(this.config, this.s);
  }

  /**
   * Move the adaptive window (config.batch.adaptive only; without it nothing is stored) to
   * `next(window)`, clamped to [windowFloor, maxSize] (eligibility.batchWindowFloor), and store
   * it in state.batchWindow.
   */
  moveBatchWindow(next, why) {
    if (!this.config.batch?.adaptive) return;
    const { maxSize } = this.config.batch;
    const floor = eligibilityModule.batchWindowFloor(this.config);
    const before = this.batchWindow();
    const after = Math.min(maxSize, Math.max(floor, next(before)));
    this.s.batchWindow = after;
    if (after !== before) this.note(`batch window ${before} → ${after} (${why})`);
  }

  /**
   * A root batch (not a bisection segment) landed or would land: the window grows by one when
   * the batch filled it (demand reached the window), up to batch.maxSize.
   */
  growBatchWindow(f) {
    if (f.bisect || f.kind !== "batch" || f.lane) return; // a lane batch never moves the window
    const window = this.batchWindow();
    if (f.prs.length < window) return;
    this.moveBatchWindow((w) => w + 1, `${f.batchId} of ${f.prs.length} PR(s) went green`);
  }

  /**
   * Start the next batch: a lane batch of one first (eligibility.selectLane: a hotfix, else a
   * base repair), else the FIFO (selectBatch), which never takes a base-repair PR (its PR gates
   * are not checked: it is only ever composed alone). `repairOnly` (a base-red pause): a
   * base-repair batch or nothing. A hotfix batch past the lane's cap lets a FIFO batch start
   * first (startBeforeHeldHotfix); every root batch composed here is counted (countLaneStreak),
   * and an idle queue (no eligible PR to compose) ends the run of hotfix batches.
   */
  async startBatch(queue, { repairOnly = false } = {}) {
    const candidates = queue.candidates.filter(
      (c) => !this.touched.has(c.pr.number) && !this.stoppedRepair(c.pr)
    );
    const ctx = { ...queue.ctx, state: this.s, now: this.now() };
    const ready = this.config.dependsOn ? await this.dependencyReadiness(candidates, ctx) : null;
    // A lane batch is one PR: only one whose dependencies are all merged takes a lane.
    const laneable = ready ? candidates.filter((c) => ready.lane.has(c.pr.number)) : candidates;
    const lane = laneable.length
      ? this.m.eligibility.selectLane(laneable, ctx, { repairOnly })
      : null;
    if (lane) {
      if (await this.startBeforeHeldHotfix(lane, candidates, ctx)) return true;
      const started = await this.composeAndPush(lane.batch, null, { lane: lane.lane });
      if (started) this.countLaneStreak(lane.lane);
      return started;
    }
    if (repairOnly) return this.note(`paused (${this.s.paused.reason}): nothing composed`);
    const fifo = candidates.filter(
      (c) =>
        this.m.eligibility.laneOf(c.pr, ctx) !== "base-repair" &&
        (!ready || ready.fifo.has(c.pr.number))
    );
    if (!fifo.length) {
      delete this.s.laneStreak; // "in a row" means without the queue going idle in between
      return this.note("queue idle: no eligible PR");
    }
    const selection = this.m.eligibility.selectBatch(fifo, {
      ...ctx,
      batchSize: this.batchWindow(),
    });
    if (!selection.batch?.length) {
      return this.note(`waiting: ${selection.reason || "batch selection returned nothing"}`);
    }
    if (await this.composeAndPush(selection.batch, null)) this.countLaneStreak(null);
  }

  /**
   * startBatch composed a root batch of lane `lane` (null: a FIFO batch): keep state.laneStreak,
   * the hotfix batches started in a row since the last FIFO root batch or idle queue. A hotfix
   * batch adds one, a FIFO batch starts the count over as soon as it starts, whatever its verdict
   * (the field is removed: absent = 0), a base-repair batch leaves it. Without
   * config.lanes.maxConsecutive nothing is counted and a stored count goes.
   */
  countLaneStreak(lane) {
    if (!this.config.lanes?.maxConsecutive || !lane) delete this.s.laneStreak;
    else if (lane === "hotfix") this.s.laneStreak = (this.s.laneStreak ?? 0) + 1;
  }

  /**
   * The cap of the hotfix lane (config.lanes.maxConsecutive; left out: no cap). Once that many
   * hotfix batches started in a row (state.laneStreak), the hotfix batch `lane` is held when a
   * FIFO batch of the PRs in no lane can start now and does start: that batch goes first (a held
   * hotfix PR stays out of it: it is only ever composed alone) and starts the count over.
   * Otherwise (no eligible PR outside the lanes, a FIFO that still waits, nothing composable) the
   * hotfix is not held and the count goes on: the queue never idles with a hotfix waiting. The
   * cap neither holds nor promotes the base-repair lane: a repair keeps its place after the
   * hotfix, and under a base-red pause no hotfix is selected at all.
   * @returns {Promise<boolean>} true when a FIFO batch started in the hotfix batch's place
   */
  async startBeforeHeldHotfix(lane, candidates, ctx) {
    const max = this.config.lanes?.maxConsecutive;
    const streak = this.s.laneStreak ?? 0;
    if (lane.lane !== "hotfix" || !max || streak < max) return false;
    const run = `${streak} lane batches in a row (lanes.maxConsecutive ${max})`;
    const held = `hotfix lane held: ${run}`;
    const fifo = candidates.filter((c) => !this.m.eligibility.laneOf(c.pr, ctx));
    const selection = fifo.length
      ? this.m.eligibility.selectBatch(fifo, { ...ctx, batchSize: this.batchWindow() })
      : null;
    if (!selection?.batch?.length) {
      this.note(`hotfix lane not held: ${run}, no FIFO batch can start now`);
      return false;
    }
    if (!(await this.composeAndPush(selection.batch, null, { held }))) {
      this.note(`hotfix lane not held: ${run}, the FIFO batch could not start`);
      return false;
    }
    this.countLaneStreak(null);
    this.note(`${held}; FIFO batch first`);
    return true;
  }

  // ─────────────────────────── the pre-admission (config.preflight) ───────────────────────────

  get observesPreflights() {
    return this.config.preflight?.enabled === "shadow";
  }

  /**
   * config.preflight.enabled while the pre-admission runs in this tick: `true` or "shadow". Null
   * when it is off (no block, or `enabled: false`), and for the rest of a tick in which one of its
   * steps threw (preflightStep).
   * @returns {true|"shadow"|null}
   */
  preflightMode() {
    if (this.preflightFailed) return null;
    const enabled = this.config.preflight?.enabled;
    return enabled === true || this.shadowPhase ? enabled : null;
  }

  /**
   * The config the eligibility rules read in this tick: this.config, or, once a step of the
   * pre-admission threw (preflightStep), the same with `preflight.enabled: false`, so that a PR
   * is never held by a verdict this tick could not read or start.
   */
  eligibilityConfig() {
    return this.preflightFailed ? this.configWithoutPreflightRule() : this.config;
  }

  /**
   * this.config with the pre-admission rule off: the same object unless `preflight.enabled` is
   * `true`. It is what judges PRs the queue already admitted (revalidate: before a landing, at
   * a recomposition, for the segments of a bisection): their candidate is their verdict, so a
   * preflight verdict that is missing or expired changes nothing for them.
   */
  configWithoutPreflightRule() {
    if (this.config.preflight?.enabled !== true) return this.config;
    return { ...this.config, preflight: { ...this.config.preflight, enabled: false } };
  }

  /**
   * Run one step of the pre-admission. The pre-admission fails open: whatever `step` throws (a
   * GitHub error, a stored entry it cannot use, a composition) is logged here and never reaches
   * the tick, which goes on as if the feature were off for the rest of this tick.
   */
  stopShadowOnLimit(error) {
    if (this.shadowPhase && error?.rateLimited === true) throw error;
  }

  async preflightStep(what, step) {
    try {
      return await step();
    } catch (error) {
      this.stopShadowOnLimit(error);
      this.preflightFailed = true;
      const why = String(error?.message ?? error).slice(0, 300);
      this.note(`preflight: ${what} failed (${why}); the pre-admission is off for this tick`);
      return null;
    }
  }

  /**
   * True when `entry` (a PreflightEntry) names a run of its own: a preflight id, a commit, and the
   * ref contracts.candidateRef builds from them. The state validator checks the shape only, so
   * nothing reads, keeps or cancels the runs of an entry that does not pass this.
   */
  isPreflightRun(entry) {
    try {
      return (
        isPreflightId(entry?.batchId) &&
        isSha(entry.candidateSha) &&
        entry.candidateRef === candidateRef(this.base, entry.batchId, entry.candidateSha)
      );
    } catch {
      return false;
    }
  }

  /** config.preflight's two time limits; a value that is no integer falls back to its default. */
  preflightLimits() {
    const limit = (key) =>
      Number.isSafeInteger(this.config.preflight?.[key])
        ? this.config.preflight[key]
        : PREFLIGHT_DEFAULTS[key];
    return {
      maxAgeMinutes: limit("maxAgeMinutes"),
      maxPendingMinutes: limit("maxPendingMinutes"),
    };
  }

  /** One more of counter `key` in state.preflightStats (preflight.countPreflight). */
  countPreflight(key) {
    this.s.preflightStats = countPreflight(this.s.preflightStats, key, this.now());
  }

  /** Store `entry` as the pre-admission of PR `n`. */
  storePreflight(n, entry) {
    this.s.preflight = { ...(this.s.preflight ?? {}), [String(n)]: entry };
  }

  /** Drop the pre-admission entry of PR `n`; an empty map leaves the state. */
  dropPreflight(n) {
    if (!this.s.preflight) return;
    delete this.s.preflight[String(n)];
    if (!Object.keys(this.s.preflight).length) delete this.s.preflight;
  }

  /**
   * The run of `entry` leaves the state without a verdict the queue uses: the next tick cancels
   * what still runs of it (abandonCandidate, cancelAbandoned). An entry that names no run of its
   * own (isPreflightRun) is not handed over.
   */
  abandonPreflight(n, entry, why) {
    if (this.isPreflightRun(entry)) this.abandonCandidate(entry, `preflight of #${n}: ${why}`);
  }

  /**
   * The queue's own outcome for `prs` against their pre-admission entries (state.preflightStats):
   *  - `key` "falseRed" (afterLanded): a PR landed whose entry is red for the landed head;
   *  - `key` "caught" (dequeueCulprit): the queue blamed a PR whose entry is red for that head.
   *    When the entry is green for that head and one of `failures` is a job of
   *    config.preflight.checks, the preflight missed it: counted as `missed`.
   * The head of each PR is also kept for this tick (preflightOutcomes): a red read after the
   * landing or the blame, in the same tick, is counted by preflightRed.
   * Nothing while the pre-admission is off. It never throws: a counter must not fail a landing.
   */
  countPreflightOutcome(prs, key, failures = []) {
    try {
      if (this.preflightMode() === null || !this.s.preflight) return;
      const normalize = classifyModule.normalizeCheckName;
      const checks = (this.config.preflight.checks ?? []).map(normalize);
      for (const pr of prs ?? []) {
        // For a red of this head that this same tick reads later (preflightRed).
        this.preflightOutcomes[key]?.set(Number(pr.n), pr.head);
        const entry = this.s.preflight[String(pr.n)];
        if (!entry || entry.head !== pr.head) continue;
        if (entry.status === "red") this.countPreflight(key);
        else if (key === "caught" && entry.status === "green") {
          if (failures.some((run) => checks.includes(normalize(run?.name)))) {
            this.countPreflight("missed");
          }
        }
      }
    } catch (error) {
      this.note(`preflight: counters not updated (${error?.message ?? error})`);
    }
  }

  /** Relate saved queue outcomes to the same head, once per observed entry. */
  async observeQueueOutcomes() {
    for (const [n, entry] of Object.entries(this.s.preflight ?? {})) {
      if (entry.queueOutcome || !["testing", "red", "green"].includes(entry.status)) continue;
      const number = Number(n);
      const event = this.s.history.findLast(
        (e) =>
          e.at >= entry.since &&
          e.prs?.includes(number) &&
          (e.type === "landed" || (e.type === "culprit-found" && !e.detail?.includes("head moved")))
      );
      if (!event) continue;
      const pull = await this.gh.getPull(number);
      if (
        pull.headSha !== entry.head ||
        pull.baseRef !== this.base ||
        (event.type === "landed" && !pull.merged)
      )
        continue;
      const key = event.type === "landed" ? "falseRed" : "caught";
      this.preflightOutcomes[key].set(number, entry.head);
      if (entry.status === "red") this.countPreflight(key);
      if (entry.status === "green" && key === "caught") {
        const names = (event.detail ?? "").split(";")[0].split(", ");
        if (names.some((name) => this.config.preflight.checks.includes(name))) {
          this.countPreflight("missed");
        }
      }
      if (entry.status !== "testing")
        this.storePreflight(n, { ...entry, queueOutcome: event.type });
    }
  }

  /**
   * First step of the pre-admission in a tick, before the snapshot, so that a verdict read here
   * decides eligibility in this same tick:
   *  - off: every `testing` entry is abandoned and state.preflight goes (the counters stay);
   *    without stored entries this does nothing at all;
   *  - the waits and runs that can no longer serve go first (dropIdlePreflights);
   *  - each `testing` entry: its check runs are read and judged (readPreflight);
   *  - then the clock (expirePreflights): a green on an older tip past maxAgeMinutes needs a new
   *    run, and an entry that waited longer than maxPendingMinutes admits its PR.
   */
  async readPreflights() {
    const enabled = this.config.preflight?.enabled;
    if (enabled !== true && enabled !== "shadow") return this.turnPreflightsOff();
    if (!this.s.preflight) return;
    await this.preflightStep("reading the verdicts", async () => {
      this.dropIdlePreflights();
      for (const n of Object.keys(this.s.preflight ?? {})) {
        if (this.s.preflight?.[n]?.status === "testing") await this.readPreflight(n);
      }
      // Again: a run read above without a verdict left a wait for its repeat.
      this.dropIdlePreflights();
      await this.expirePreflights();
    });
  }

  /** The pre-admission is off: what a version with it on stored is abandoned and removed. */
  turnPreflightsOff() {
    const stored = this.s.preflight;
    if (stored === undefined) return;
    try {
      for (const [n, entry] of Object.entries(stored ?? {})) {
        if (entry?.status === "testing") this.abandonPreflight(n, entry, "preflight turned off");
      }
    } catch (error) {
      this.note(`preflight off: stored runs not abandoned (${error?.message ?? error})`);
    }
    delete this.s.preflight;
    this.note("preflight off: stored entries dropped");
  }

  /**
   * The annotations of failed check runs `failures`, check run id → list. A read GitHub refuses
   * leaves the run's key OUT (never an empty list): preflight.preflightVerdict takes a list as
   * "read", and only read annotations can prove a red. annotationsFor is not used for this: it
   * answers a failed read with an empty list.
   */
  async preflightAnnotations(failures) {
    const byRun = {};
    for (const run of failures) {
      try {
        const list = await this.gh.listCheckRunAnnotations(run.id);
        if (Array.isArray(list)) byRun[run.id] = list;
      } catch (error) {
        this.stopShadowOnLimit(error);
        this.note(`annotations of check run ${run.id} not read (${error.message})`);
      }
    }
    return byRun;
  }

  /**
   * Read and judge the run of `testing` entry `n` (preflight.preflightVerdict over the check
   * runs of its ref, pushCheckRuns):
   *  - green: stored; a head that was red before counts as a false red;
   *  - red: kept only when the base it ran on has a green verdict (baseVerdict): the same jobs
   *    passed on that base and fail on "base + this PR". The label goes through the eligibility
   *    rule (preflight-red) at this tick's snapshot. On any other base the PR is admitted without
   *    a verdict, with no repeat: a red base would otherwise empty the queue;
   *  - ended without a verdict: the first time the run is abandoned and the head waits for one
   *    repeat (attempt 2, "pf<N>-r1"); the second time the PR is admitted without a verdict;
   *  - no verdict yet: the entry stays, and the reason, when there is one, goes to the log.
   * A read GitHub refuses leaves the entry as it is: the next tick reads again, and
   * maxPendingMinutes bounds the wait (expirePreflights).
   */
  async readPreflight(n) {
    const entry = this.s.preflight[n];
    const { checks } = this.config.preflight;
    if (!this.isPreflightRun(entry) || !isSha(entry.baseSha)) {
      this.dropPreflight(n);
      return this.note(`preflight of #${n}: the stored entry names no run of its own; dropped`);
    }
    let checkRuns;
    try {
      checkRuns = await this.pushCheckRuns(entry.candidateSha, entry.candidateRef, entry.batchId);
    } catch (error) {
      this.stopShadowOnLimit(error);
      return this.note(`${entry.batchId}: check runs not read (${error.message}); read next tick`);
    }
    // Only a `failure` can be a red: the annotations of a cancelled or timed-out job decide nothing.
    const failed = preflightFailures({ checkRuns, checks }).filter(
      (run) => run.conclusion === "failure"
    );
    const annotations = await this.preflightAnnotations(failed);
    const verdict = preflightVerdict({
      checkRuns,
      checks,
      failedSteps: this.failedSteps,
      annotations,
      runsCompleted: this.pushesCompleted.has(entry.candidateRef),
    });
    if (verdict.status === "pending") {
      if (verdict.why) this.note(`${entry.batchId}: no verdict yet (${verdict.why})`);
      return;
    }
    if (verdict.status === "green" || verdict.status === "red") {
      if (!this.pushesCompleted.has(entry.candidateRef)) {
        this.abandonPreflight(n, entry, "verdict reached while CI was still running");
      }
    }
    if (verdict.status === "green") return this.preflightGreen(n, entry);
    if (verdict.status === "red") {
      const error = preflightError({
        checkRuns,
        checks,
        failedChecks: verdict.failedChecks,
        annotations,
      });
      return this.preflightRed(n, entry, verdict.failedChecks, error);
    }
    if (entry.attempt >= 2) return this.admitWithoutVerdict(n, entry, verdict.why);
    this.abandonPreflight(n, entry, `no verdict (${verdict.why}); one repeat`);
    this.storePreflight(n, this.queuedPreflight(entry, { since: entry.since, attempt: 2 }));
    this.note(`${entry.batchId}: no verdict (${verdict.why}); #${n} waits for one repeat`);
  }

  /**
   * A new wait of the head of `entry`: no field of a run it had. `since` is the hold bound's
   * clock: kept for the repeat after an infrastructure outcome (the PR waited since then), new
   * for a new approval label. `afterRed` marks a head whose last verdict was red.
   */
  queuedPreflight(
    entry,
    { since, attempt, labeledAt = entry.labeledAt, afterRed = entry.afterRed }
  ) {
    return {
      head: entry.head,
      since,
      status: "queued",
      attempt,
      ...(labeledAt === undefined ? {} : { labeledAt }),
      ...(afterRed === true ? { afterRed: true } : {}),
    };
  }

  /** `entry` with a decision: `fields` on top, and the marker of an earlier red gone. */
  decidedPreflight(entry, fields) {
    const decided = { ...entry, decidedAt: this.now(), ...fields };
    delete decided.afterRed;
    return decided;
  }

  preflightGreen(n, entry) {
    const outcome = this.shadowPhase ? this.sameTickOutcome(n, entry.head) : null;
    this.storePreflight(
      n,
      this.decidedPreflight(entry, {
        status: "green",
        ...(outcome ? { queueOutcome: outcome } : {}),
      })
    );
    this.countPreflight("green");
    // An approver labeled a red head again and its new run passed: the red was wrong.
    if (entry.afterRed === true) this.countPreflight("falseRed");
    this.note(`${entry.batchId}: #${n} green on ${head12(entry.baseSha)}`);
  }

  preflightRed(n, entry, failedChecks, error) {
    if (this.baseVerdict(entry.baseSha)?.status !== "green") {
      const why = noVerdictReason.baseNotGreen(head12(entry.baseSha));
      return this.admitWithoutVerdict(n, entry, why);
    }
    const outcome = this.sameTickOutcome(n, entry.head);
    this.storePreflight(
      n,
      this.decidedPreflight(entry, {
        status: "red",
        failedChecks,
        ...(error ? { error } : {}),
        ...(this.shadowPhase && outcome ? { queueOutcome: outcome } : {}),
      })
    );
    this.countPreflight("red");
    this.preflightReds.add(Number(n));
    if (outcome === "landed") this.countPreflight("falseRed");
    else if (outcome === "culprit-found") this.countPreflight("caught");
    const names = failedChecks.map((check) => check.name).join(", ");
    // The label stays in the pre-admission's own shadow setting and in the queue's shadow mode.
    const kept = this.preflightMode() !== true || this.shadow;
    this.event("preflight-red", {
      batchId: entry.batchId,
      prs: [Number(n)],
      sha: entry.candidateSha,
      head: entry.head,
      ...(outcome ? { outcome } : {}),
      failedChecks: failedChecks.map(({ name, conclusion }) => ({ name, conclusion })),
      detail:
        `${names}; base ${head12(entry.baseSha)}` +
        (kept ? "; shadow: label kept, no comment" : ""),
    });
    this.note(`${entry.batchId}: #${n} red on ${head12(entry.baseSha)} (${names})`);
  }

  /**
   * What this tick already decided about head `head` of PR `n` before its red was read: "landed"
   * (it landed that head: a false red), "culprit-found" (it blamed that head on its own: caught),
   * or null. afterLanded and dequeueCulprit compare a landing or a blame with an entry that is
   * already red; in the other order, within one tick, the entry was still testing then.
   */
  sameTickOutcome(n, head) {
    if (this.preflightOutcomes.falseRed.get(Number(n)) === head) return "landed";
    if (this.preflightOutcomes.caught.get(Number(n)) === head) return "culprit-found";
    return null;
  }

  /**
   * PR `n` is admitted without a verdict (`why`, one line): the entry becomes `infra` and stays
   * until the head changes, a `preflight-infra` event says why. Never a reason to take a PR out.
   */
  admitWithoutVerdict(n, entry, why) {
    const reason = String(why ?? "no verdict").slice(0, 300);
    this.storePreflight(n, this.decidedPreflight(entry, { status: "infra", why: reason }));
    this.countPreflight("infra");
    this.event("preflight-infra", {
      ...(isPreflightId(entry.batchId) ? { batchId: entry.batchId } : {}),
      prs: [Number(n)],
      detail: reason,
    });
    this.note(`preflight of #${n}: admitted without a verdict (${reason})`);
  }

  /** The base tip, read once per tick and only when the expiry of a green verdict needs it. */
  async preflightTip() {
    if (this.preflightTipSha === undefined) {
      this.preflightTipSha = (await this.gh.getBranchSha(this.base)) ?? null;
    }
    return this.preflightTipSha;
  }

  /**
   * What the clock does to the entries (preflight.preflightExpiry, with both limits always real
   * numbers, preflightLimits: without one a wait would have no end):
   *  - a `green` whose base is no longer the tip and that is older than maxAgeMinutes is
   *    replaced by a new wait (the entry preflightExpiry returns). The tip is read only when a
   *    green is old enough to expire, and never for a PR in flight: its candidate is the verdict;
   *  - a `queued` or `testing` entry that waited longer than maxPendingMinutes admits its PR
   *    without a verdict; the run of a `testing` one is abandoned first.
   */
  async expirePreflights() {
    const limits = this.preflightLimits();
    const now = this.now();
    for (const [n, entry] of Object.entries(this.s.preflight ?? {})) {
      if (entry?.status === "green") {
        if (!preflightExpiry(entry, { tip: null, now, ...limits })) continue;
        if (eligibilityModule.prInFlight(this.s, Number(n))) continue;
        const tip = await this.preflightTip();
        const decision = tip ? preflightExpiry(entry, { tip, now, ...limits }) : null;
        if (!decision) continue;
        this.storePreflight(n, decision.entry);
        this.countPreflight("expired");
        this.note(
          `preflight of #${n}: green on ${head12(entry.baseSha)} is older than ` +
            `${limits.maxAgeMinutes} min and the tip moved; a new run`
        );
        continue;
      }
      const decision = preflightExpiry(entry, { tip: null, now, ...limits });
      if (decision?.to !== "infra") continue;
      if (entry.status === "testing") this.abandonPreflight(n, entry, decision.why);
      this.admitWithoutVerdict(n, decision.entry, decision.why);
    }
  }

  /**
   * The entries the list of open PRs no longer supports (snapshotQueue): the PR is closed or on
   * another base, shows another head, or lost the queue label while its entry is not `red` (a
   * red stays, so that the same label cannot queue the same head again). The run of a `testing`
   * one is abandoned.
   */
  prunePreflights(pulls) {
    if (!this.s.preflight || this.preflightMode() === null) return;
    try {
      const { label } = this.config;
      const open = new Map(
        pulls.filter((p) => p.baseRef === this.base).map((p) => [String(p.number), p])
      );
      for (const [n, entry] of Object.entries(this.s.preflight)) {
        const pull = open.get(n);
        let why = null;
        if (!pull) why = "the PR is no longer open on this base";
        else if (pull.headSha !== entry?.head) why = `head moved to ${head12(pull.headSha)}`;
        else if (entry.status !== "red" && !(pull.labels ?? []).includes(label)) {
          why = "queue label removed";
        }
        if (!why) continue;
        if (entry?.status === "testing") {
          this.abandonPreflight(n, entry, why);
          this.countPreflight("abandoned");
        }
        this.dropPreflight(n);
      }
    } catch (error) {
      this.preflightFailed = true;
      this.note(`preflight: pruning the entries failed (${error?.message ?? error})`);
    }
  }

  /** config.preflight.concurrency: the most preflights that test at once (default when unset). */
  preflightConcurrency() {
    const concurrency = this.config.preflight?.concurrency;
    return Number.isSafeInteger(concurrency) && concurrency >= 1
      ? concurrency
      : PREFLIGHT_DEFAULTS.concurrency;
  }

  /**
   * The extra PRs a lean tick reads only to fill preflight slots: as many labeled PRs as slots
   *    are free (concurrency minus the `testing` entries), never
   *    more. A run starts only for a PR this tick read (startPreflights), so these reads are
   *    what lets a preflight run while a batch is in flight. In this order:
   *    1. the PRs that carry a lane label, hotfix before base repair (the list of open PRs has
   *       the labels; whether an approver applied one is known after the read): a lane PR
   *       takes a free slot first;
   *    2. the PRs whose `queued` entry waits for a slot, the oldest wait first;
   *    3. the PRs without an entry for their head, in ascending order turned by the clock
   *       (preflight.rotatedByClock): a PR that can get no entry does not hold the reads of
   *       every lean tick while one that could start waits.
   * Each one costs a snapshotPull. The caller skips these reads on a paused base, in a dry run,
   * and while the feature is off.
   * @returns {number[]}
   */
  preflightReads(pulls, { newBatch = false } = {}) {
    try {
      const { label, lanes } = this.config;
      const entries = this.s.preflight ?? {};
      const testing = Object.values(entries).filter((e) => e?.status === "testing").length;
      const free = Math.max(0, this.preflightConcurrency() - testing);
      this.preflightSlotReads = [];
      if (!free && !newBatch) return [];
      const carries = (pull, name) =>
        Boolean(name) &&
        (pull.labels ?? []).some((l) => String(l).toLowerCase() === String(name).toLowerCase());
      // As eligibility.laneOf ranks them for a slot; a PR with both labels is a base repair.
      const laneRank = (pull) =>
        carries(pull, lanes?.baseRepairLabel) ? 1 : carries(pull, lanes?.hotfixLabel) ? 0 : 2;
      const inLane = [];
      const waiting = [];
      const fresh = [];
      for (const pull of pulls) {
        const n = pull.number;
        if (pull.baseRef !== this.base || !(pull.labels ?? []).includes(label)) continue;
        if (this.touched.has(n) || (!newBatch && eligibilityModule.prInFlight(this.s, n))) continue;
        const entry = entries[String(n)];
        const hasEntry = Boolean(entry) && entry.head === pull.headSha;
        if (hasEntry && entry.status !== "queued") continue;
        const since = hasEntry ? Date.parse(entry.since) || 0 : Infinity;
        const rank = laneRank(pull);
        if (rank < 2) inLane.push({ n, rank, since });
        else if (hasEntry) waiting.push({ n, since });
        else fresh.push(n);
      }
      inLane.sort((a, b) => a.rank - b.rank || a.since - b.since || a.n - b.n);
      waiting.sort((a, b) => a.since - b.since || a.n - b.n);
      const order = [
        ...inLane.map((pr) => pr.n),
        ...waiting.map((pr) => pr.n),
        ...(newBatch ? fresh.sort((a, b) => a - b) : rotatedByClock(fresh, this.now())),
      ];
      this.preflightSlotReads = newBatch ? order : order.slice(0, free);
      return this.preflightSlotReads;
    } catch (error) {
      this.preflightFailed = true;
      this.note(`preflight: choosing the PRs to read failed (${error?.message ?? error})`);
      return [];
    }
  }

  async readPreflightSlots(queue, { newBatch = false } = {}) {
    if (!queue.partial || !queue.judged || this.s.paused || this.dryRun) return;
    if (this.preflightMode() === null) return;
    await this.preflightStep("reading the extra PRs", async () => {
      const read = new Set(queue.judged.map(({ pr }) => pr.number));
      const pulls = this.preflightReads(
        queue.pulls.filter((pull) => !read.has(pull.number)),
        { newBatch }
      );
      if (!pulls.length) return;
      const ctx = {
        ...queue.ctx,
        state: newBatch ? { ...this.s, inFlight: null, stack: [], round: null } : this.s,
        freezeIssues: await this.freezeIssues(),
      };
      for (const n of pulls) {
        try {
          const pr = await this.snapshotPull(n);
          if (pr.baseRef !== this.base) continue;
          const lane = this.m.eligibility.laneOf(pr, ctx);
          const verdict = this.m.eligibility.evaluateEligibility(pr, lane ? { ...ctx, lane } : ctx);
          // These reads produce no queue entries, conflict confirmations or eligibility actions.
          queue.judged.push({ pr, lane, verdict, eligible: Boolean(verdict.eligible) });
        } catch (error) {
          this.stopShadowOnLimit(error);
          this.note(`preflight: #${n} snapshot failed (${error.message}); skipped this tick`);
        }
      }
    });
  }

  /**
   * True when PR `n` is in a LANE candidate: the candidate in flight or a link of the chain,
   * composed for a lane (a lane candidate is one PR alone on the tip, as its preflight is).
   */
  inLaneCandidate(n) {
    const has = (candidate) =>
      Boolean(candidate?.lane) && (candidate.prs ?? []).some((pr) => pr?.n === n);
    return has(this.s.inFlight) || (this.s.stack ?? []).some(has);
  }

  /**
   * Drop the entries whose wait or run can no longer serve, with no `preflight-infra` event
   * (left alone, each would run out its hold bound and be counted as a PR admitted without a
   * verdict, which it is not):
   *  - a `queued` entry whose PR is in a candidate (eligibility.prInFlight: a batch, a link of
   *    a chain, a segment, a probe): the candidate is the verdict, no slot is asked for it any
   *    more. Counted `abandoned`;
   *  - a `testing` entry of a PR in a LANE candidate (inLaneCandidate): that candidate is the
   *    same PR alone on the tip, so the run is abandoned too. Counted `abandoned`. The
   *    `testing` entry of any other PR in flight keeps running: its verdict is what the
   *    counters falseRed, caught and missed compare with the queue's own;
   *  - on a paused base, every `queued` entry: nothing starts there, and the time of a pause is
   *    not time a run could have used. Not counted; the PR starts a new wait after the resume.
   */
  dropIdlePreflights() {
    if (!this.s.preflight || this.preflightMode() === null) return;
    try {
      for (const [n, entry] of Object.entries(this.s.preflight)) {
        const queued = entry?.status === "queued";
        if (!queued && entry?.status !== "testing") continue;
        const number = Number(n);
        if (eligibilityModule.prInFlight(this.s, number)) {
          if (!queued && !this.inLaneCandidate(number)) continue;
          if (!queued) this.abandonPreflight(n, entry, "its PR is in a lane candidate");
          this.countPreflight("abandoned");
          this.dropPreflight(n);
        } else if (queued && this.s.paused) this.dropPreflight(n);
      }
    } catch (error) {
      this.preflightFailed = true;
      this.note(`preflight: dropping idle entries failed (${error?.message ?? error})`);
    }
  }

  /**
   * Whether PR `judged` (one PR of this tick's snapshot: its lane, its eligibility verdict and
   * whether it is eligible) may get a preflight: it could be put in a candidate by this same tick
   * if the pre-admission rule did not exist. So it is eligible, or, with `enabled: true`, its
   * only reasons are "preflight-pending". A PR with any other reason (a freeze, a missing
   * approval, red PR gates, a conflict…) gets none, nor one whose label this tick removed, nor a
   * lane PR already in flight (its candidate is the verdict).
   */
  mayPreflight({ pr, lane, verdict, eligible }, mode) {
    if (this.touched.has(pr.number)) return false;
    const codes = (verdict.reasons ?? []).map((reason) => reason.code);
    const onlyPending = codes.length > 0 && codes.every((code) => code === "preflight-pending");
    if (!eligible && !(mode === true && onlyPending)) return false;
    return !(lane && eligibilityModule.prInFlight(this.s, pr.number));
  }

  /**
   * True when state.preflight can take one more entry. It stays under contracts.PREFLIGHT_LIMIT
   * (the validator refuses the save above it): at the limit the decided entry (green, red,
   * infra) with the oldest decision goes first. With none to drop there is no room, and the PR
   * gets its entry in a later tick.
   */
  roomForPreflight() {
    const entries = Object.entries(this.s.preflight ?? {});
    if (entries.length < PREFLIGHT_LIMIT - 1) return true;
    const decidedAt = ([, entry]) => Date.parse(entry?.decidedAt ?? "") || 0;
    const [oldest] = entries
      .filter(([, entry]) => ["green", "red", "infra"].includes(entry?.status))
      .sort((a, b) => decidedAt(a) - decidedAt(b) || Number(a[0]) - Number(b[0]));
    if (!oldest) return false;
    this.dropPreflight(oldest[0]);
    this.note(`preflight: entry of #${oldest[0]} (${oldest[1].status}) dropped to make room`);
    return true;
  }

  /**
   * Last step of the pre-admission in a tick, before the refs are cleaned. Skipped on a paused
   * base and in a dry run. For the PRs this tick's snapshot read (`queue.judged`) that may get a
   * preflight (mayPreflight):
   *  1. a head without an entry gets a `queued` one, and so does a red head an approver labeled
   *     again (a new wait: `since` now, attempt 1, the new label, no field of the old run);
   *  2. while slots are free (config.preflight.concurrency), the next `queued` entries of those
   *     PRs are composed and pushed (preflight.nextPreflights: a lane PR first, then the oldest
   *     wait). A queued entry of a PR this tick did not read waits: nothing starts for a PR
   *     whose reasons this tick does not know.
   * @param {{judged?: {pr: object, lane: string|null, verdict: object, eligible: boolean}[]}} queue
   */
  async startPreflights(queue) {
    const mode = this.preflightMode();
    if (mode === null || this.s.paused || this.dryRun) return;
    await this.preflightStep("starting the runs", async () => {
      const lanes = {};
      const startable = new Map();
      for (const judged of queue?.judged ?? []) {
        if (!this.mayPreflight(judged, mode)) continue;
        const { pr, lane, verdict } = judged;
        const key = String(pr.number);
        const labelMs = Date.parse(String(verdict.approval?.labeledAt ?? ""));
        const labeledAt = Number.isNaN(labelMs) ? undefined : new Date(labelMs).toISOString();
        const standing = preflightStanding(this.s.preflight?.[key], pr.headSha, labeledAt);
        if (standing === "none" || standing === "relabeled") {
          if (standing === "none" && !this.roomForPreflight()) continue;
          const head = { head: pr.headSha };
          const since = this.now();
          const afterRed = standing === "relabeled";
          this.storePreflight(
            key,
            this.queuedPreflight(head, { since, attempt: 1, labeledAt, afterRed })
          );
        } else if (standing !== "queued") continue;
        startable.set(pr.number, pr);
        if (lane) lanes[key] = lane;
      }
      // The slots: every `testing` entry holds one; only the PRs read here compete for the rest.
      const competing = Object.fromEntries(
        Object.entries(this.s.preflight ?? {}).filter(
          ([n, entry]) => entry?.status === "testing" || startable.has(Number(n))
        )
      );
      const next = nextPreflights({
        preflight: competing,
        lanes,
        concurrency: this.preflightConcurrency(),
      });
      if (next.length) {
        if (!this.observesPreflights) await this.cleanupPreflightRefs();
        await this.composePreflights(next.map((n) => startable.get(n)));
      }
      // A PR of this tick's batch that got no slot (shadow) does not keep a wait.
      this.dropIdlePreflights();
      this.noteLeanPreflights();
    });
  }

  /**
   * The one log line of a lean tick about the pre-admission: the PRs it read for a free slot
   * (preflightReads) and the ones whose run started, by PR number. It is how the shadow period
   * sees a PR that is read tick after tick without starting, and a PR that is never read. A log
   * line only: nothing is stored and nothing decides on it. None on a tick that read every
   * labeled PR, on a paused base, in a dry run, and while the pre-admission is off.
   */
  noteLeanPreflights() {
    if (!this.preflightSlotReads) return;
    const list = (numbers) =>
      [...numbers]
        .sort((a, b) => a - b)
        .map((n) => `#${n}`)
        .join(", ") || "none";
    this.note(
      `preflight: lean tick read ${list(this.preflightSlotReads)} for a slot; ` +
        `started ${list(this.preflightStarted)}`
    );
  }

  /**
   * Compose each PR of `pulls` (snapshots; each has a `queued` entry) alone on the base tip and
   * push it as "pf<N>" (the repeat: "pf<N>-r1"), with the functions a batch is composed with but
   * NOT composeAndPush: a preflight is no batch. It moves no counter of the batches, sets nothing
   * in flight, removes no label and writes no event; its commit is never signed and never gets a
   * land status. One fetch brings the tip and every head. `startedAt` is when that tip was read.
   * A composition that leaves the PR out (a conflict with the tip, a head already in the base, a
   * head that moved) pushes nothing and writes nothing: the entry becomes `infra`, so the PR is
   * not held by a verdict that cannot come and the rules that own those cases decide about it.
   * A composition or a push that THROWS for one PR is caught for that PR alone: it is admitted
   * without a verdict (`could not start: …`, a `preflight-infra` event) and the others start.
   */
  async composePreflights(pulls) {
    const refs = pulls.map((pr) => {
      const entry = this.s.preflight[String(pr.number)];
      return { n: pr.number, head: entry.head, title: pr.title, author: pr.author };
    });
    const git = this.gitRepo();
    const startedAt = this.now();
    const { baseSha: tip, heads } = this.m.compose.fetchInputs({ git, base: this.base, prs: refs });
    for (const pr of refs) {
      const key = String(pr.n);
      const entry = this.s.preflight[key];
      try {
        await this.composePreflight(pr, entry, { git, tip, heads, startedAt });
      } catch (error) {
        this.stopShadowOnLimit(error);
        // One PR whose run cannot start must not hold the others, nor itself: it is admitted.
        const cause = String(error?.message ?? error)
          .replace(/\s+/g, " ")
          .trim();
        this.admitWithoutVerdict(key, entry, noVerdictReason.couldNotStart(cause).slice(0, 200));
      }
    }
  }

  /** One PR of composePreflights: compose `pr` on `tip`, push it, store its entry as testing. */
  async composePreflight(pr, entry, { git, tip, heads, startedAt }) {
    const key = String(pr.n);
    const batchId = preflightIdFor(pr.n, entry.attempt);
    const result = this.m.compose.composeCandidate({
      git,
      base: this.base,
      baseSha: tip,
      prs: [pr],
      batchId,
      heads,
    });
    if (!result.candidateSha || !(result.included ?? []).some((inc) => inc.n === pr.n)) {
      const cause = result.excludedBaseConflict?.length
        ? NOT_COMPOSABLE_CAUSES.conflict
        : result.alreadyInBase?.length
          ? NOT_COMPOSABLE_CAUSES.inBase
          : result.excludedHeadMoved?.length
            ? NOT_COMPOSABLE_CAUSES.headMoved
            : NOT_COMPOSABLE_CAUSES.nothing;
      const why = noVerdictReason.notComposable(head12(tip), cause);
      this.storePreflight(key, this.decidedPreflight(entry, { status: "infra", why }));
      return this.note(`${batchId}: #${pr.n} ${why}; no preflight, the existing rules decide`);
    }
    const ref = candidateRef(this.base, batchId, result.candidateSha);
    await this.pushRef(result.candidateSha, ref);
    this.storePreflight(key, {
      ...entry,
      status: "testing",
      batchId,
      candidateRef: ref,
      candidateSha: result.candidateSha,
      baseSha: result.baseSha ?? tip,
      startedAt,
    });
    this.countPreflight("started");
    this.preflightStarted.push(pr.n);
    this.note(`${batchId}: pushed #${pr.n} as ${ref} (preflight on ${head12(tip)})`);
  }

  /**
   * Last step before the refs are cleaned and the state is saved: the two fields of the
   * pre-admission must pass the validator the save applies, or the save would fail the tick and
   * stop every landing of the base. Fields it refuses are dropped, with an `error` event (the
   * cost: verdicts are read again; cleanupRefs sweeps the refs). Nothing without the fields.
   */
  guardPreflightState() {
    const { state, refused } = withoutInvalidPreflight(this.s);
    if (!refused.length) return;
    this.s = state;
    const detail = `preflight state dropped: the validator refuses it (${refused.join(", ")})`;
    if (!this.shadowPhase) this.event("error", { detail });
    this.note(detail);
  }

  // ─────────────────────────── housekeeping ───────────────────────────

  isPreflightRef(name) {
    const prefix = `${CANDIDATE_PREFIX}${sanitizeBase(this.base)}/`;
    const suffix = name.slice(prefix.length);
    return (
      name.startsWith(prefix) &&
      /-[0-9a-f]{12}$/.test(suffix) &&
      isPreflightId(suffix.slice(0, -13))
    );
  }

  /** A slot can be reused only after its old ref is gone. A failed list or delete prevents starts. */
  async cleanupPreflightRefs(listed) {
    const prefix = `${CANDIDATE_PREFIX}${sanitizeBase(this.base)}/pf`;
    const testing = new Set(
      Object.values(this.s.preflight ?? {})
        .filter((entry) => entry?.status === "testing" && this.isPreflightRun(entry))
        .map((entry) => entry.candidateRef)
    );
    const abandoned = new Map((this.s.abandoned ?? []).map((entry) => [entry.candidateRef, entry]));
    const settled = new Set();
    let blocked = false;
    for (const { ref, sha } of listed ?? (await this.gh.listMatchingBranches(prefix))) {
      const name = String(ref).replace(/^refs\/heads\//, "");
      if (!this.isPreflightRef(name) || testing.has(name)) continue;
      const gone = abandoned.get(name) ?? (this.shadowPhase ? preflightRun(ref, sha) : null);
      if (gone && !(await this.cancelAbandonedRun(gone))) {
        blocked = true;
        continue;
      }
      await this.deletePreflightRef(name);
      settled.add(name);
    }
    if (this.shadowPhase) {
      // A stored cancellation can outlive its ref (e.g. an earlier tick already deleted it).
      const remote = new Set((listed ?? []).map(({ ref }) => ref));
      for (const gone of abandoned.values()) {
        if (
          !this.isPreflightRun(gone) ||
          remote.has(gone.candidateRef) ||
          testing.has(gone.candidateRef)
        )
          continue;
        if (await this.cancelAbandonedRun(gone)) settled.add(gone.candidateRef);
        else blocked = true;
      }
      const kept = this.s.abandoned?.filter((entry) => !settled.has(entry.candidateRef));
      if (kept?.length) this.s.abandoned = kept;
      else delete this.s.abandoned;
    }
    if (blocked) throw new Error("preflight cancellation could not be confirmed");
  }

  async deletePreflightRef(name) {
    await this.deleteRef(name);
    // deleteBranch also accepts 422 (already gone). Confirm the slot really is free.
    if (!this.dryRun && (await this.gh.getBranchSha(name))) {
      throw new Error(`preflight ref ${name} still exists after deletion`);
    }
  }

  /**
   * Candidate refs of the commits the stored withdrawals name (both lists): each entry's batch and
   * candidate give its ref. Kept while the entry is stored, so GitHub still knows the commit when
   * a later tick writes `failure` on it; a retired entry's ref is a stray for the next cleanup.
   */
  withdrawalRefs() {
    const refs = new Set();
    for (const field of WITHDRAWAL_LISTS) {
      for (const w of this.s[field] ?? []) {
        try {
          refs.add(candidateRef(this.base, w.batchId, w.candidateSha));
        } catch {
          // a malformed entry (validateState refuses it) names no ref
        }
      }
    }
    return refs;
  }

  /**
   * Delete candidate refs of this base that no state references. `loadedRefs` (the stored
   * in-flight work) are kept here and removed by deleteSuperseded once the new state is saved;
   * the refs of stored withdrawals are kept (withdrawalRefs).
   */
  async cleanupRefs(loadedRefs = new Set()) {
    const prefix = `${CANDIDATE_PREFIX}${sanitizeBase(this.base)}/`;
    const keep = new Set([
      ...this.stateRefs(this.s),
      ...loadedRefs,
      ...this.withdrawalRefs(),
      ...reuseModule.validatedRefs(this.s),
    ]);
    let refs;
    try {
      refs = await this.gh.listMatchingBranches(prefix);
    } catch (error) {
      return this.note(`cleanup skipped: ${error.message}`);
    }
    for (const { ref, sha } of refs) {
      const name = String(ref).replace(/^refs\/heads\//, "");
      if (!name.startsWith(prefix) || keep.has(name)) continue;
      const preflight = this.isPreflightRef(name);
      if (this.observesPreflights && preflight) continue;
      try {
        if (preflight) {
          const gone = preflightRun(ref, sha);
          if (gone && !(await this.cancelAbandonedRun(gone))) continue;
        }
        await this.deleteRef(name);
      } catch (error) {
        this.note(`could not delete ${name}: ${error.message}`);
      }
    }
  }

  /**
   * After a successful save: delete the refs of the previous in-flight work it superseded, except
   * those a stored withdrawal still names (withdrawalRefs).
   */
  async deleteSuperseded(loadedRefs) {
    const keep = new Set([
      ...this.stateRefs(this.s),
      ...this.withdrawalRefs(),
      ...reuseModule.validatedRefs(this.s),
    ]);
    for (const ref of loadedRefs) {
      if (keep.has(ref) || (this.observesPreflights && this.isPreflightRef(ref))) continue;
      try {
        await this.deleteRef(ref);
      } catch (error) {
        // harmless: the next tick's cleanup sees it as a stray
        this.note(`could not delete ${ref}: ${error.message}`);
      }
    }
  }

  async updateDashboard(entries, { keepQueue = false } = {}) {
    const body = this.m.dashboard.renderDashboard({
      base: this.base,
      state: this.s,
      queue: entries,
      ...(keepQueue ? { queueKept: true } : {}),
      config: dashboardConfig(this.config),
      now: this.now(),
      runUrl: this.deps.runUrl ?? null,
      repository: this.deps.repository,
    });
    if (this.dryRun) {
      this.note("would update the dashboard issue");
      return null;
    }
    try {
      return await this.m.dashboard.upsertDashboard({
        gh: this.voice,
        base: this.base,
        body,
        ...(keepQueue ? { keepQueue: true } : {}),
      });
    } catch (error) {
      // Cosmetic: never let the dashboard block the state save of real transitions.
      this.note(`dashboard update failed: ${error.message}`);
      return null;
    }
  }

  /**
   * The queue's health at the end of a tick that completed: the count of failed ticks in a row
   * (state.failedTicks, failedSince) is deleted first, so the error streak is over, then
   * dashboard.assessHealth judges the rest. The first stalled verdict
   * of an episode records state.stalled and a queue-stalled event; while state.stalled exists the
   * episode goes on and nothing more is raised; a verdict that is not stalled clears it.
   * @returns {import("./contracts.mjs").StalledEpisode|null} the open episode whose comment is
   *   not delivered yet (opened by this tick, or by an earlier one whose comment failed)
   */
  trackHealth(entries) {
    const at = this.now();
    if (this.s.failedTicks !== undefined || this.s.failedSince !== undefined) {
      this.note(`a tick completes again after ${this.s.failedTicks ?? "?"} failed tick(s)`);
      delete this.s.failedTicks;
      delete this.s.failedSince;
    }
    const health = assessHealthDetail({
      state: this.s,
      queue: entries,
      config: this.config,
      now: at,
    });
    const tracked = trackStall(this.s, health, { at, url: this.deps.runUrl ?? undefined });
    this.s = tracked.state;
    if (tracked.opened) {
      this.note(
        `queue stalled since ${tracked.opened.since}: ${tracked.opened.reasons.join("; ")}`
      );
    }
    if (tracked.cleared) this.note("queue no longer stalled: the stalled episode is over");
    const episode = this.s.stalled;
    return episode && episode.notified !== true ? episode : null;
  }

  /**
   * The one comment of a stalled episode, on the dashboard issue (`issue`, from upsertDashboard).
   * Posted in every mode but dry-run: the dashboard issue is the queue's own, not a pull request.
   * Once posted, the episode records `notified: true` (saved with this tick) and no later tick
   * tries again; until then every tick does, and the comment key (`stalled:<since>`) keeps the
   * retries to one comment. Never fails the tick: a comment that cannot be posted is a note.
   */
  async alertStalled(issue, stalled) {
    const key = stalledKey(stalled.since);
    if (this.dryRun) return this.note(`would post the stalled alert (${key}) on the dashboard`);
    if (!Number.isSafeInteger(issue)) {
      return this.note(`stalled alert ${key} not posted: no dashboard issue this tick`);
    }
    try {
      await this.comment(
        issue,
        key,
        stalledComment({ base: this.base, stalled, config: this.config })
      );
    } catch (error) {
      return this.note(`stalled alert ${key} not posted: ${error.message}`);
    }
    if (this.s.stalled?.since === stalled.since) {
      this.s.stalled = { ...this.s.stalled, notified: true };
    }
  }
}

/**
 * Completed ticks in a row that must find no stall before an episode opened by failed ticks
 * (its reasons name dashboard.FAILED_TICKS_REASON) closes: a run of failures broken by one tick
 * that completes is the same episode, with one comment.
 */
export const STALL_CLEAR_COMPLETED_TICKS = 2;

/**
 * `state` without the pre-admission fields (`preflight`, `preflightStats`) when validateState
 * refuses one of them, and what it refused (at most three, for the event); the same state and
 * no refusal otherwise, or without the fields. The pre-admission fails open: its fields never
 * make a save fail.
 * @param {QueueState} state
 * @returns {{state: QueueState, refused: string[]}}
 */
export function withoutInvalidPreflight(state) {
  if (
    state?.preflight === undefined &&
    state?.preflightStats === undefined &&
    state?.preflightEvents === undefined
  ) {
    return { state, refused: [] };
  }
  const refused = validateState(state).filter((error) => error.startsWith("preflight"));
  if (!refused.length) return { state, refused };
  const kept = { ...state };
  delete kept.preflight;
  delete kept.preflightStats;
  delete kept.preflightEvents;
  return { state: kept, refused: refused.slice(0, 3) };
}

/**
 * The causes of a stalled verdict (dashboard.assessHealthDetail `causes`) that open a new episode
 * inside the open one `episode`: a kind (the rule that fired) the episode does not carry
 * (`kinds`; none for an episode written before it existed), whose own `since` is later than the
 * episode's opening (`openedAt`, else its `since`). An unchanged or reworded cause opens nothing.
 */
function newCauses(episode, causes) {
  const kinds = new Set(Array.isArray(episode.kinds) ? episode.kinds : []);
  const opened = Date.parse(episode.openedAt ?? episode.since ?? "");
  return causes.filter(
    (c) => !kinds.has(c.kind) && !Number.isNaN(opened) && Date.parse(c.since) > opened
  );
}

/** Comment key of a stalled episode's alert (one comment per `since`). */
export function stalledKey(since) {
  return `stalled:${new Date(Date.parse(since)).toISOString()}`;
}

/**
 * Apply a health verdict to a state (pure). Stalled with no episode recorded: opens one —
 * state.stalled = {since, reasons, openedAt: at} (not `notified`: its comment is not posted yet)
 * and a queue-stalled event. Stalled with an episode recorded:
 * nothing (the episode goes on, even if its reasons changed; a count of quiet ticks is dropped),
 * unless the verdict names a cause the episode does not carry that began after it opened
 * (newCauses): then a new episode replaces it, with its own queue-stalled event and comment.
 * Not stalled: clears state.stalled, except that an episode opened by failed ticks (its reasons
 * name dashboard.FAILED_TICKS_REASON) stays open until STALL_CLEAR_COMPLETED_TICKS completed ticks
 * in a row found no stall (stalled.quietTicks counts them). With `clear` false (main()'s failure
 * path, whose verdict cannot read every rule) nothing is cleared and a count of quiet ticks is
 * dropped: a failed tick breaks the row.
 * @param {QueueState} state
 * @param {{status: string, reasons: string[], since: string|null}} health
 * @param {{at: string, url?: string, clear?: boolean}} options
 * @returns {{state: QueueState, opened: import("./contracts.mjs").StalledEpisode|null,
 *            cleared: boolean}}
 */
export function trackStall(state, health, { at, url, clear = true }) {
  const unquiet = () => {
    if (state.stalled?.quietTicks === undefined) return { state, opened: null, cleared: false };
    const episode = { ...state.stalled };
    delete episode.quietTicks;
    return { state: { ...state, stalled: episode }, opened: null, cleared: false };
  };
  if (health.status === "stalled") {
    const causes = Array.isArray(health.causes) ? health.causes : null;
    let since = health.since;
    if (state.stalled) {
      const fresh = causes ? newCauses(state.stalled, causes) : [];
      if (!fresh.length) return unquiet();
      // A cause the open episode does not carry began after it opened: a new episode, with its own
      // event and comment (its `since`, the comment key, is the new cause's start).
      since = new Date(Math.min(...fresh.map((c) => Date.parse(c.since)))).toISOString();
    }
    const opened = {
      since,
      reasons: [...health.reasons],
      openedAt: at,
      ...(causes ? { kinds: [...new Set(causes.map((c) => c.kind))] } : {}),
    };
    const next = appendEvent(
      { ...state, stalled: opened },
      stripUndefined({
        at,
        type: "queue-stalled",
        detail: health.reasons.join("; ").slice(0, 500),
        url,
      })
    );
    return { state: next, opened, cleared: false };
  }
  if (state.stalled === undefined) return { state, opened: null, cleared: false };
  if (!clear) return unquiet();
  const byFailures = (state.stalled.reasons ?? []).some((r) =>
    String(r).includes(FAILED_TICKS_REASON)
  );
  const quiet = (state.stalled.quietTicks ?? 0) + 1;
  if (byFailures && quiet < STALL_CLEAR_COMPLETED_TICKS) {
    return {
      state: { ...state, stalled: { ...state.stalled, quietTicks: quiet } },
      opened: null,
      cleared: false,
    };
  }
  const rest = { ...state };
  delete rest.stalled;
  return { state: rest, opened: null, cleared: true };
}

/**
 * main()'s record of a tick that threw: append an `error` event to the stored state and count the
 * failed tick (countFailedTick: state.failedTicks, failedSince; a tick that completes deletes
 * them, trackHealth), then run the health verdict on that state (no queue: the eligible-wait
 * rule is not read; never cleared from here); a verdict that opens an episode records
 * state.stalled and a queue-stalled event in the same save. Then, when the stored episode's
 * comment is not delivered yet (opened now, or by an earlier tick whose comment failed),
 * deliverStalledAlert tries again. This is what alerts a queue whose every tick throws (its
 * dashboard is never refreshed). Otherwise, when the saved state stores withdrawals (either
 * list), a missing dashboard issue is created (dashboardIssueOf), so that the next scheduled tick
 * finds the base through it (discoverBases) even when no labelled PR targets it.
 * The same save applies `record`, what the failed tick left for the stored state
 * (failedTickRecord: a batch it withdrew leaves the landing stage, refused withdrawals are stored,
 * settled ones dropped; amendFailedTick), so the stored state never claims a landing in progress
 * for a batch whose status the tick withdrew. A record that cannot be applied goes to `warn` and
 * the error is recorded without it.
 * Throws only what the error record's own save throws (as before this alert existed). The
 * health verdict and the delivery never throw: a failure there goes to `warn` and is ignored, so
 * the failed tick stays failed with its own error and exit code.
 * @param {TickDeps} deps
 * @param {string} base
 * @param {string} detail  the tick's (redacted) error message
 * @param {(message: string) => void} [warn]
 * @param {ReturnType<typeof failedTickRecord>} [record]
 */
export async function recordTickFailure(deps, base, detail, warn = () => {}, record = null) {
  const saved = await updateStateWithRetry(deps.store, base, async (state) => {
    const at = deps.now();
    const url = deps.runUrl ?? undefined;
    let amended = state;
    try {
      const statusContext = deps.config.landing.statusContext;
      amended = amendFailedTick(state, record, { at, url, statusContext });
    } catch (error) {
      warn(`the failed tick's record was not applied: ${error.message}`);
    }
    const episode = pauseEmail(state.paused, amended.paused, amended.history.at(-1)?.batchId);
    await deliverEpisodeEmail(deps, amended, episode, url, warn);
    const failed = countFailedTick(
      appendEvent(amended, stripUndefined({ at, type: "error", detail, url })),
      at
    );
    try {
      const health = assessHealthDetail({
        state: failed,
        queue: null,
        config: deps.config,
        now: at,
      });
      return trackStall(failed, health, { at, url, clear: false }).state;
    } catch (error) {
      warn(`health check after the failure skipped: ${error.message}`);
      return failed;
    }
  });
  if (saved?.stalled && saved.stalled.notified !== true) {
    await deliverStalledAlert(deps, base, saved, warn);
  } else if (saved && storedWithdrawalCount(saved) > 0) {
    // A base whose stored withdrawals are its only work is found by the next scheduled tick
    // through its open dashboard issue (discoverBases): one is created when none is open.
    try {
      await dashboardIssueOf(deps, base, saved, voiceOf(deps, warn));
    } catch (error) {
      warn(`dashboard of a base with stored withdrawals not created: ${error.message}`);
    }
  }
}

/**
 * One more failed tick in a row (pure): failedTicks + 1, failedSince kept, or a new run (1, `at`)
 * when none is counted, the count is unreadable, or the run is not recent: the stored state was
 * last saved more than WATCHDOG_LIMIT_MINUTES before `at` (a failed tick saves, so a run of
 * failures with such a gap was interrupted; the same limit as the watchdog's "no state saved").
 * @param {QueueState} state  the stored state (its `updatedAt` = its last save)
 * @param {string} at
 * @returns {QueueState}
 */
export function countFailedTick(state, at) {
  const lastSave = Date.parse(state.updatedAt ?? "");
  // Milliseconds here, whole minutes in the watchdog (stale from 91): the one-minute window
  // between the two is known and harmless.
  const recent =
    !Number.isNaN(lastSave) && Date.parse(at) - lastSave <= WATCHDOG_LIMIT_MINUTES * 60_000;
  const running = recent && Number.isSafeInteger(state.failedTicks) && state.failedTicks >= 1;
  const since = running && !Number.isNaN(Date.parse(state.failedSince ?? ""));
  return {
    ...state,
    failedTicks: running ? state.failedTicks + 1 : 1,
    failedSince: since ? state.failedSince : at,
  };
}

/**
 * What a tick that threw leaves for main()'s failure path to save (Tick.settleFailure): keyed by
 * the thrown error, so the error itself is passed on untouched. See failedTickRecord.
 */
const FAILED_TICKS = new WeakMap();

/**
 * The record a tick that threw `error` left for the stored state, or null (nothing to add):
 *  - leaveLanding {batchId, candidateSha}: the tick withdrew the land status of that batch,
 *    stored at the landing stage, without landing it: the stored batch goes back to testing;
 *  - withdrawals [{sha, batchId, candidateSha, why, at}]: `failure` writes GitHub refused;
 *  - retired [sha]: stored withdrawals the tick settled (written, or nothing left to withdraw).
 * main() hands it to recordTickFailure, which applies it (amendFailedTick) in the save that
 * records the `error` event.
 * @param {unknown} error
 */
export function failedTickRecord(error) {
  if (error === null || (typeof error !== "object" && typeof error !== "function")) return null;
  return FAILED_TICKS.get(error) ?? null;
}

/** The two lists of refused withdrawals, retried alike: the main one, then its overflow. */
const WITHDRAWAL_LISTS = Object.freeze(["landWithdrawals", "landWithdrawalsOverflow"]);

/** `state` with `field` = `list` (pure); an empty list leaves no field. */
function withWithdrawalList(state, field, list) {
  const next = { ...state };
  if (list.length) next[field] = list;
  else delete next[field];
  return next;
}

/**
 * Store one refused withdrawal (pure), one entry per SHA across both lists: a SHA already stored
 * in either list gets `why` updated and one more attempt (`since` stays); a new one goes to
 * state.landWithdrawals while it has room (LAND_WITHDRAWALS_LIMIT), else to
 * state.landWithdrawalsOverflow (same shape, same limit). Nothing is ever dropped to make room.
 * @param {QueueState} state
 * @param {{sha: string, batchId: string, candidateSha: string, why: string, at: string}} refusal
 * @returns {{state: QueueState, list: string|null, added: boolean, entry: object|null}} the list
 *   that holds it now (null when both are full: the state is then unchanged and the caller names
 *   the commit, recordFullWithdrawals), whether that is a new entry, and the entry
 */
export function storeWithdrawalIn(state, refusal) {
  for (const field of WITHDRAWAL_LISTS) {
    const list = [...(state[field] ?? [])];
    const i = list.findIndex((w) => w.sha === refusal.sha);
    if (i < 0) continue;
    list[i] = { ...list[i], why: refusal.why, attempts: list[i].attempts + 1 };
    return {
      state: withWithdrawalList(state, field, list),
      list: field,
      added: false,
      entry: list[i],
    };
  }
  const { sha, batchId, candidateSha, why, at } = refusal;
  for (const field of WITHDRAWAL_LISTS) {
    const list = state[field] ?? [];
    if (list.length >= LAND_WITHDRAWALS_LIMIT) continue;
    const entry = { sha, batchId, candidateSha, why, since: at, attempts: 1 };
    return {
      state: withWithdrawalList(state, field, [...list, entry]),
      list: field,
      added: true,
      entry,
    };
  }
  return { state, list: null, added: false, entry: null };
}

/**
 * Whether storing a refusal (storeWithdrawalIn's result) is the full-list condition: a NEW entry
 * in the overflow, or none at all (both lists full). A refusal of a SHA the overflow already holds
 * is not: the main list may have room again by then.
 */
function isFullListRefusal({ list, added }) {
  return list === null || (list === "landWithdrawalsOverflow" && added);
}

/**
 * Minutes since its first refusal (`since`) after which a stored withdrawal GitHub refuses again
 * records one `error` event saying it is still not withdrawn: a day of refusals. Measured from
 * `since`, not counted in `attempts` (a tick whose only change is that count does not save it,
 * withoutStamp). The queue keeps retrying: an entry never expires. The health check has said it
 * long before (dashboard.STALL_WITHDRAWAL_MINUTES: a stalled episode and its comment).
 */
export const WITHDRAWAL_ALERT_MINUTES = 24 * 60;

/** Words of the day-old withdrawal alert (withRefusalAlert): how a later tick finds it. */
const WITHDRAWAL_ALERT_TEXT = "has been refused for more than 24 h";

/**
 * `state` plus the `error` event of a stored withdrawal refused again (`entry`, in list `field`)
 * whose first refusal is WITHDRAWAL_ALERT_MINUTES or more before `at` (pure), once per entry: not
 * when the history holds that alert for the same commit, recorded at or after the entry's
 * `since`. `state` unchanged otherwise. An alert pushed out of the history (HISTORY_LIMIT events)
 * is recorded again on the next refusal.
 */
function withRefusalAlert(state, entry, field, { at, url, statusContext }) {
  if (!entry) return state;
  const since = Date.parse(entry.since);
  const now = Date.parse(at);
  if (Number.isNaN(since) || Number.isNaN(now)) return state;
  if (now - since < WITHDRAWAL_ALERT_MINUTES * 60_000) return state;
  const told = state.history.some(
    (e) =>
      e.type === "error" &&
      e.sha === entry.sha &&
      String(e.detail ?? "").includes(WITHDRAWAL_ALERT_TEXT) &&
      Date.parse(e.at) >= since
  );
  if (told) return state;
  const detail =
    `${entry.batchId}: the withdrawal of ${statusContext} on ${entry.sha} (${field}) ` +
    `${WITHDRAWAL_ALERT_TEXT}, since ${entry.since}; the queue keeps retrying it`;
  return appendEvent(
    state,
    stripUndefined({ at, type: "error", batchId: entry.batchId, sha: entry.sha, detail, url })
  );
}

/** Start of the pause detail and of the `error` event of a full landWithdrawals list. */
export const WITHDRAWALS_FULL_DETAIL = "landWithdrawals is full";

/** Words that introduce, in paused.detail, the commits a full pair of lists could not keep. */
export const KEPT_NOWHERE = "Kept nowhere (both lists full)";

/**
 * Pause reasons a full withdrawal list leaves as they are: none of them lifts by itself and
 * nothing is blessed under one. A `base-red` pause does both (the base-repair lane lands under it,
 * maybeAutoResume lifts it when the tip moves), so the full-list pause replaces it.
 */
const KEPT_PAUSE_REASONS = Object.freeze(["manual", "error", "infra", "tree-divergence"]);

/**
 * Landings of `f` that ended without a verdict, as stored: `landAttempts` at any stage (the count
 * belongs to the candidate, not to the stage); a batch at the landing stage of a document written
 * before the count counts as 1.
 * @param {InFlight} f
 */
function storedLandAttempts(f) {
  if (Number.isSafeInteger(f.landAttempts)) return f.landAttempts;
  return f.stage === "landing" ? 1 : 0;
}

/**
 * `state` with its in-flight batch at stage "testing" when it was at "landing" (pure); every
 * other field stays, its landing count included (written out: a document of the code before the
 * count has none at the landing stage, where it counts as 1). Only a new candidate and an
 * operator's pause or resume start the count again.
 */
function leaveLandingIn(state) {
  const f = state.inFlight;
  if (f?.stage !== "landing") return state;
  return { ...state, inFlight: { ...f, stage: "testing", landAttempts: storedLandAttempts(f) } };
}

/**
 * The commits every `Kept nowhere (both lists full): <sha> (<batchId>), …` clause of `detail`
 * names, each once, in order: [{sha, batchId}].
 */
export function keptNowhereCommits(detail) {
  const text = String(detail ?? "");
  const out = new Map();
  for (let at = text.indexOf(KEPT_NOWHERE); at >= 0; at = text.indexOf(KEPT_NOWHERE, at + 1)) {
    const clause = text.slice(at + KEPT_NOWHERE.length).split(";")[0];
    for (const m of clause.matchAll(/([0-9a-f]{40}) \(([A-Za-z0-9._-]+)\)/g)) {
      if (!out.has(m[1])) out.set(m[1], { sha: m[1], batchId: m[2] });
    }
  }
  return [...out.values()];
}

/** "<sha> (<batchId>)", comma-separated. */
const namedCommits = (list) => list.map((r) => `${r.sha} (${r.batchId})`).join(", ");

/**
 * The commits of `list`, named in full, as many as fit in `room` characters, then
 * "and N more, <where>" ("and N more" when `where` is null).
 * @param {string|null} [where]
 */
function namedWithin(list, room, where = "named in paused.detail") {
  const tail = where ? `, ${where}` : "";
  for (let n = list.length; n > 0; n--) {
    const more = n < list.length ? `, and ${list.length - n} more${tail}` : "";
    const text = namedCommits(list.slice(0, n)) + more;
    if (text.length <= room) return text;
  }
  return `${list.length} commit(s)${tail}`;
}

/**
 * Detail of the `resumed` event of a manual or automatic resume. When the pause it clears
 * named commits kept nowhere (keptNowhereCommits), they leave the state with it: the event names
 * as many as fit in 500 characters, then how many more.
 * @param {string} head  how the pause was lifted
 * @param {{sha: string, batchId: string}[]} cleared
 * @param {string} statusContext
 */
function resumedDetail(head, cleared, statusContext) {
  if (!cleared.length) return head;
  const lead =
    `${head}; the pause it cleared named commits kept nowhere (both lists full), check their ` +
    `${statusContext} by hand: `;
  return (lead + namedWithin(cleared, 500 - lead.length, null)).slice(0, 500);
}

/**
 * Record (pure) the refusals of a tick that found state.landWithdrawals full: those it kept as new
 * entries of state.landWithdrawalsOverflow (`list` "landWithdrawalsOverflow") and those it could
 * keep nowhere (`list` null, both lists full). A full list means GitHub refuses the App's status
 * writes, so the queue must not go on blessing:
 *  - a base that is not paused, or paused as `base-red` (which lifts by itself and blesses its
 *    repair lane), is paused with reason `error`: the detail says how many entries each list
 *    holds, names in full each commit kept nowhere and, for a replaced base-red pause, says so in
 *    one clause (with its issue number); the batch in flight leaves the landing stage (its count
 *    kept);
 *  - a base paused for a reason of KEPT_PAUSE_REASONS keeps its reason and `since`; a commit kept
 *    nowhere is appended to its detail (`Kept nowhere (both lists full): <sha> (<batchId>)`)
 *    unless such a clause already names it, so paused.detail names every such commit, whatever
 *    the pause;
 *  - in every case one `error` event says the same, its `sha` the first commit kept nowhere, else
 *    the first kept in the overflow; its detail is cut at 500 characters, so it names the commits
 *    kept nowhere that fit and how many more paused.detail holds.
 * paused.detail has no length bound in validateState: every commit fits there (the dashboard and
 * the CLI show a cut copy).
 * @param {QueueState} state
 * @param {{sha: string, batchId: string, list: string|null}[]} refusals
 * @param {{at: string, url?: string, statusContext: string}} options
 */
export function recordFullWithdrawals(state, refusals, { at, url, statusContext }) {
  const bySha = new Map();
  for (const r of refusals) bySha.set(r.sha, r);
  const all = [...bySha.values()];
  if (!all.length) return state;
  const nowhere = all.filter((r) => r.list === null);
  const counts =
    `${(state.landWithdrawals ?? []).length} of ${LAND_WITHDRAWALS_LIMIT}; ` +
    `landWithdrawalsOverflow holds ${(state.landWithdrawalsOverflow ?? []).length} of ` +
    `${LAND_WITHDRAWALS_LIMIT}`;
  const paused = state.paused;
  const kept = paused && KEPT_PAUSE_REASONS.includes(paused.reason);
  let next = state;
  if (!kept) {
    const lost = nowhere.length
      ? `. ${KEPT_NOWHERE}: ${namedCommits(nowhere)}; check their ${statusContext} by hand ` +
        "(docs/ops/OMNI_QUEUE.md, Incidents)"
      : "";
    // The replaced pause's issue (a base-red issue) is named in the text: no new field.
    const issue = Number.isSafeInteger(paused?.issue) ? ` (issue #${paused.issue})` : "";
    const replaced = paused
      ? `; the base was also paused as ${paused.reason}${issue}: ` +
        String(paused.detail).slice(0, 200)
      : "";
    const detail =
      `${WITHDRAWALS_FULL_DETAIL} (${counts}; counts at the time of the pause): GitHub ` +
      `refused the App's ${statusContext} ` +
      "failure again; every refused withdrawal is kept and retried on every tick. Find out why " +
      "GitHub refuses the App's status writes, wait until both lists are empty, then resume" +
      lost +
      replaced;
    next = leaveLandingIn({
      ...state,
      paused: automaticPause(
        state,
        { reason: "error", since: at, baseSha: null, detail, issue: null },
        "withdrawals-empty"
      ),
    });
  } else {
    // Already named only when a `Kept nowhere` clause names it, not because the SHA appears
    // somewhere in the text (an operator's reason may quote it).
    const named = new Set(keptNowhereCommits(paused.detail).map((c) => c.sha));
    const fresh = nowhere.filter((r) => !named.has(r.sha));
    if (fresh.length) {
      const detail = `${paused.detail}; ${KEPT_NOWHERE}: ${namedCommits(fresh)}`;
      next = { ...state, paused: { ...paused, detail } };
    }
  }
  const overflowed = all.filter((r) => r.list !== null).map((r) => head12(r.sha));
  const head =
    `${WITHDRAWALS_FULL_DETAIL} (${counts})` +
    (overflowed.length
      ? `: refused withdrawals kept in the overflow: ${overflowed.join(", ")}`
      : "") +
    (kept ? `; the base stays paused (${paused.reason})` : "") +
    (paused && !kept ? `; the ${paused.reason} pause was replaced` : "");
  const detail = nowhere.length
    ? `${head}; kept nowhere: ${namedWithin(nowhere, 500 - head.length - 16)}`
    : head;
  const first = nowhere[0] ?? all[0];
  return appendEvent(
    next,
    stripUndefined({
      at,
      type: "error",
      batchId: first.batchId,
      sha: first.sha,
      detail: detail.slice(0, 500),
      url,
    })
  );
}

/**
 * Apply to the stored state what a tick that threw left for it (failedTickRecord), pure: drop
 * the stored withdrawals it settled, take the batch it withdrew off the landing stage when the
 * stored batch is still that one at that stage (its landing count kept), store the withdrawals
 * GitHub refused (with the alert of an entry refused for WITHDRAWAL_ALERT_MINUTES, and record a
 * full list, recordFullWithdrawals). A null record returns `state` unchanged.
 * @param {QueueState} state
 * @param {ReturnType<typeof failedTickRecord>} record
 * @param {{at: string, url?: string, statusContext: string}} options
 */
export function amendFailedTick(state, record, options) {
  if (!record) return state;
  let next = state;
  const retired = new Set(record.retired ?? []);
  for (const field of WITHDRAWAL_LISTS) {
    if (retired.size && next[field]) {
      next = withWithdrawalList(
        next,
        field,
        next[field].filter((w) => !retired.has(w.sha))
      );
    }
  }
  const leave = record.leaveLanding;
  const f = next.inFlight;
  if (
    leave &&
    f?.stage === "landing" &&
    f.batchId === leave.batchId &&
    f.candidateSha === leave.candidateSha
  ) {
    next = leaveLandingIn(next);
  }
  const full = [];
  for (const refusal of record.withdrawals ?? []) {
    const result = storeWithdrawalIn(next, refusal);
    next = withRefusalAlert(result.state, result.entry, result.list, options);
    if (isFullListRefusal(result)) full.push({ ...refusal, list: result.list });
  }
  return full.length ? recordFullWithdrawals(next, full, options) : next;
}

/**
 * The number of the open dashboard issue of `base` (main()'s failure path). A base with no open
 * one (no tick of it has completed yet, or a person closed it) gets one, rendered from the stored
 * `state` with the queue marked as not read; an existing dashboard is never rewritten from here.
 * Throws what the lookup or the creation throws.
 * @param {TickDeps} deps
 * @param {string} base
 * @param {QueueState} state
 * @returns {Promise<number>}
 */
function dashboardConfig(config) {
  return config.preflight?.enabled === "shadow"
    ? { ...config, preflight: { ...config.preflight, enabled: false } }
    : config;
}

async function dashboardIssueOf(deps, base, state, voice = deps.gh) {
  const issue = await findDashboard({ gh: deps.gh, base });
  if (issue !== null) return issue;
  const body = renderDashboard({
    base,
    state,
    queue: null,
    config: dashboardConfig(deps.config),
    now: deps.now(),
    runUrl: deps.runUrl ?? null,
    repository: deps.repository,
  });
  return createDashboard({ gh: voice, base, body });
}

/**
 * The client of the human-visible writes outside a Tick (main()'s failure path): deps.gh with
 * config.voice "app", else the owner voice, whose fallbacks to the App's token go to `warn`.
 * @param {TickDeps} deps
 * @param {(message: string) => void} warn
 */
function voiceOf(deps, warn) {
  if (deps.config.voice !== "owner") return deps.gh;
  return createOwnerVoice({
    app: deps.gh,
    owner: deps.voiceGh ?? null,
    ownerLogin: deps.ownerLogin ?? null,
    onFallback: (cause, what) => warn(voiceFallbackNote(what, cause)),
  });
}

/**
 * main()'s failure path: post the stored episode's comment on the dashboard issue and record
 * `notified: true`. A base with no dashboard issue (no tick of it has completed yet) gets one,
 * rendered from the stored state with the queue marked as not read, so the alert has somewhere to
 * go; an existing dashboard is never rewritten from here. Never throws: anything that fails (the
 * lookup, the creation, the comment, the save of `notified`) goes to `warn`, the episode stays
 * undelivered and the next tick, completed or failed, tries again. The comment key
 * (`stalled:<since>`) keeps those retries to one comment.
 * @param {TickDeps} deps
 * @param {string} base
 * @param {QueueState} state  the stored state, carrying the undelivered episode
 * @param {(message: string) => void} warn
 */
async function deliverStalledAlert(deps, base, state, warn) {
  const episode = state.stalled;
  const key = stalledKey(episode.since);
  const voice = voiceOf(deps, warn);
  try {
    const issue = await dashboardIssueOf(deps, base, state, voice);
    await voice.commentOnce(
      issue,
      key,
      stalledComment({ base, stalled: episode, config: deps.config })
    );
  } catch (error) {
    return warn(`stalled alert ${key} not posted: ${error.message}`);
  }
  try {
    await markStalledNotified(deps.store, base, episode.since);
  } catch (error) {
    warn(`stalled alert ${key} posted, but not recorded as delivered: ${error.message}`);
  }
}

/**
 * Record `notified: true` on the stored episode that started at `since` (compare-and-swap, three
 * attempts). Nothing is written when the stored state no longer carries that undelivered episode.
 */
async function markStalledNotified(store, base, since) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const { state, version } = await store.load(base);
    const episode = state.stalled;
    if (!episode || episode.notified === true || stalledKey(episode.since) !== stalledKey(since)) {
      return;
    }
    const next = { ...state, stalled: { ...episode, notified: true } };
    if ((await store.save(base, next, version, `omni-queue: stalled alert ${base}`)).ok) return;
  }
  throw new StateConflictError(`state of ${base}: compare-and-swap lost 3 time(s) in a row`);
}

/**
 * A state document without its save stamp and without the `attempts` count of its stored
 * withdrawals, serialized: equal strings = nothing to save. A retry GitHub refuses again changes
 * only that count; it is written with the next save the tick makes for another reason or with
 * the hourly heartbeat (STATE_HEARTBEAT_MINUTES), not on every tick. The alert of an entry that
 * has been refused for a day (WITHDRAWAL_ALERT_MINUTES) reads its `since`, not the count.
 */
const withoutStamp = (state) => {
  const uncounted = (list) =>
    Array.isArray(list) ? list.map((w) => ({ ...w, attempts: 0 })) : list;
  return JSON.stringify({
    ...state,
    updatedAt: null,
    landWithdrawals: uncounted(state.landWithdrawals),
    landWithdrawalsOverflow: uncounted(state.landWithdrawalsOverflow),
  });
};

/** {"<n>": labeledAt} of the PRs of a batch (HistoryEvent.labeledAt, dashboard metrics). */
function approvalTimes(prs) {
  const out = {};
  for (const pr of prs ?? []) {
    if (typeof pr?.labeledAt === "string" && pr.labeledAt) out[String(pr.n)] = pr.labeledAt;
  }
  return out;
}

/** "b42" / "b42-r1" + attempt 2 → "b42-r2". */
function retryBatchId(batchId, attempt) {
  const match = /^b(\d+)(?:-r\d+)?$/.exec(batchId);
  if (match) return batchIdFor(Number(match[1]), attempt);
  return `${String(batchId).replace(/-r\d+$/, "")}-r${attempt}`;
}

/**
 * @param {TickDeps} deps
 * @param {{base: string, action: "tick"|"pause"|"resume"|"dry-run"|"bless", reason?: string,
 *          sha?: string, actor?: string, triggeringActor?: string, cleanupOffPreflights?: boolean}} options
 *   dry-run = observe and decide, print the plan, perform NO write of any kind.
 *   bless = write landing.statusContext on `sha` for `reason` when `actor` (the dispatcher)
 *   and `triggeringActor` (who triggered this run) are both approvers.
 * @returns {Promise<{base: string, decisions: string[], state: QueueState}>}
 *   Throws StateConflictError when the final state save loses the CAS race (redo the tick), and
 *   BlessRefusedError when a bless is refused (nothing written).
 */
export async function runTick(deps, options) {
  const {
    base,
    action = "tick",
    reason,
    sha = null,
    actor = null,
    triggeringActor = null,
    cleanupOffPreflights = false,
  } = options ?? {};
  if (!TICK_ACTIONS.includes(action)) throw new Error(`unknown action: ${action}`);
  sanitizeBase(base);
  if (!isManagedBase(deps.config, base)) {
    throw new Error(`base ${base} does not match config.bases (${deps.config.bases})`);
  }
  const tick = new Tick(deps, base, action, reason, { sha, actor, triggeringActor });
  return cleanupOffPreflights && action === "tick" ? tick.runOffPreflightCleanup() : tick.run();
}

/**
 * Bases to visit when --base is absent: managed bases (config.bases) that have open PRs with the
 * queue label, or an existing state file with something in flight, a pause to re-evaluate, a
 * stored land-status withdrawal to retry (contracts.hasQueueWork), an open stalled episode or a
 * counted run of failed ticks (one completed tick ends both). A base with preflight cleanup alone
 * is returned too when preflight is active or off. Shadow cleanup belongs to its own job.
 * @param {TickDeps} deps
 * @returns {Promise<string[]>}
 */
export async function discoverBases(deps, { cleanup = new Set() } = {}) {
  const knownBases = new Set();
  const observe = deps.config.preflight?.enabled === "shadow";
  const { gh, config, store } = deps;
  const bases = new Set();
  for (const pull of await gh.listOpenPulls()) {
    if ((pull.labels ?? []).includes(config.label) && isManagedBase(config, pull.baseRef)) {
      bases.add(pull.baseRef);
      knownBases.add(pull.baseRef);
    }
  }
  const dashboards = await gh.listIssues({ labels: [DASHBOARD_LABEL], state: "open" });
  for (const issue of dashboards) {
    if (!String(issue.title ?? "").startsWith(DASHBOARD_TITLE_PREFIX)) continue;
    const base = issue.title.slice(DASHBOARD_TITLE_PREFIX.length).trim();
    if (bases.has(base) || !isManagedBase(config, base)) continue;
    knownBases.add(base);
    try {
      const { state } = await store.load(base);
      // Stored quarantine, an open episode and counted failures still need housekeeping after
      // the last labeled PR leaves. When that state is pruned, the base drops out of this list.
      if (
        hasQueueWork(state, false) ||
        Object.keys(state.parked ?? {}).length > 0 ||
        state.stalled ||
        state.failedTicks !== undefined
      ) {
        bases.add(base);
      } else if (!observe && hasPreflightCleanup(state, config.preflight?.enabled)) {
        bases.add(base);
        if (config.preflight?.enabled !== true) cleanup.add(base);
      }
    } catch {
      bases.add(base); // unreadable state: visit it so the error surfaces in its own tick
    }
  }
  if (!observe && config.preflight) {
    for (const [base, state] of await discoverPreflightStates(deps, knownBases)) {
      if (!hasPreflightCleanup(state, config.preflight?.enabled)) continue;
      bases.add(base);
      if (config.preflight?.enabled !== true) cleanup.add(base);
    }
  }
  return [...bases].sort();
}

function hasPreflightCleanup(state, mode) {
  const entries =
    mode === true
      ? Object.values(state.preflight ?? {}).some(({ status }) => status === "testing")
      : state.preflight !== undefined;
  return entries || (state.abandoned ?? []).some((entry) => isPreflightId(entry?.batchId));
}

/** An existing state file can outlive both its queue label and its dashboard. */
async function discoverPreflightStates({ config, gh, log }, knownBases = new Set()) {
  const states = new Map();
  if (!gh.listDirectory) return states;
  try {
    const stateDir = stateFilePath("probe").split("/")[0];
    const knownFiles = new Set([...knownBases].map(stateFilePath));
    for (const entry of await gh.listDirectory(stateDir, STATE_BRANCH)) {
      if (entry.type !== "file" || !entry.name.endsWith(".json") || knownFiles.has(entry.path))
        continue;
      const file = await gh.getFileContent(entry.path, STATE_BRANCH);
      if (!file) continue;
      let state;
      try {
        state = dropStaleParallelFields(JSON.parse(file.content)).state;
      } catch {
        continue;
      }
      const base = state?.base;
      if (
        isManagedBase(config, base) &&
        stateFilePath(base) === entry.path &&
        validateState(state).length === 0
      )
        states.set(base, state);
    }
  } catch (error) {
    if (config.preflight?.enabled === "shadow" && error?.rateLimited) throw error;
    log?.(`preflight: could not finish base discovery (${error.message})`);
  }
  return states;
}

function preflightRun(ref, sha) {
  const candidate = parseCandidateRef(ref);
  const batchId = candidate?.id.slice(0, -13);
  if (!isPreflightId(batchId) || !isSha(sha) || !candidate.id.endsWith(`-${head12(sha)}`))
    return null;
  return { batchId, candidateRef: ref.replace(/^refs\/heads\//, ""), candidateSha: sha };
}

export const SHADOW_PREFLIGHT_MIN_CORE_SHARE = 0.3;

/** The post-tick Actions job is the only workflow caller. Its failure never fails the ordinary tick. */
export async function runShadowPreflights(deps, { base } = {}) {
  if (deps.config.preflight?.enabled !== "shadow") return [];
  const { gh, config, log } = deps;
  const results = [];
  try {
    const quota = await gh.coreRateLimit();
    if (
      !Number.isFinite(quota?.remaining) ||
      !(quota?.limit > 0) ||
      quota.remaining / quota.limit < SHADOW_PREFLIGHT_MIN_CORE_SHARE
    ) {
      log?.("preflight: skipped (core quota unavailable or below 30%)");
      return results;
    }
    if (base) assertManagedBase(config, base);
    const refsBySegment = new Map();
    for (const { ref, sha } of await gh.listMatchingBranches(CANDIDATE_PREFIX)) {
      const run = preflightRun(ref, sha);
      if (!run) continue;
      const { sanitizedBase } = parseCandidateRef(run.candidateRef);
      if (!refsBySegment.has(sanitizedBase)) refsBySegment.set(sanitizedBase, []);
      refsBySegment.get(sanitizedBase).push({ ref: run.candidateRef, sha });
    }
    const allPulls = await gh.listOpenPulls(base ? { base } : undefined);
    const bases = new Map();
    for (const pull of allPulls) {
      if (!isManagedBase(config, pull.baseRef)) continue;
      const segment = sanitizeBase(pull.baseRef);
      if (!(pull.labels ?? []).includes(config.label) && !refsBySegment.has(segment)) continue;
      if (!bases.has(pull.baseRef)) bases.set(pull.baseRef, []);
      bases.get(pull.baseRef).push(pull);
    }
    if (base) bases.set(base, allPulls);
    else {
      for (const [name, state] of await discoverPreflightStates(deps, new Set(bases.keys()))) {
        if (hasPreflightCleanup(state) || refsBySegment.has(sanitizeBase(name))) {
          bases.set(
            name,
            allPulls.filter((pull) => pull.baseRef === name)
          );
        }
      }
    }
    for (const [name, pulls] of bases) {
      const segment = sanitizeBase(name);
      const refs = refsBySegment.get(segment) ?? [];
      refsBySegment.delete(segment);
      try {
        const result = await new Tick(deps, name, "tick").runShadowPreflights(pulls, refs);
        results.push(result);
        if (result.limited) return results;
      } catch (error) {
        if (error?.rateLimited) throw error;
        log?.(`preflight: skipped ${name} (${error.message})`);
      }
    }
    // The push can have preceded the first state save. Without a state file there is no
    // testing entry to protect, even if the base ref itself has already been deleted.
    if (!base) {
      for (const [segment, refs] of refsBySegment) {
        if (await gh.getFileContent(`state/${segment}.json`, STATE_BRANCH)) continue;
        const tick = new Tick(deps, segment, "tick");
        tick.shadowPhase = true;
        for (const { ref, sha } of refs) {
          if (await tick.cancelAbandonedRun(preflightRun(ref, sha)))
            await tick.deletePreflightRef(ref);
        }
      }
    }
  } catch (error) {
    log?.(`preflight: shadow phase stopped (${error.message})`);
  }
  return results;
}

/** @returns {{base: string|null, action: string, reason: string|null, sha?: string}} */
export function parseArgs(argv) {
  const out = { base: null, action: "tick", reason: null };
  const keys = { "--base": "base", "--action": "action", "--reason": "reason", "--sha": "sha" };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const eq = arg.indexOf("=");
    const flag = eq > 0 ? arg.slice(0, eq) : arg;
    const key = keys[flag];
    if (!key) throw new Error(`unknown argument: ${arg}`);
    const value = eq > 0 ? arg.slice(eq + 1) : argv[++i];
    if (value === undefined || value === "") throw new Error(`${flag} needs a value`);
    out[key] = value;
  }
  if (!TICK_ACTIONS.includes(out.action)) throw new Error(`unknown action: ${out.action}`);
  if (["pause", "resume", "bless"].includes(out.action) && !out.base) {
    throw new Error(`--action ${out.action} requires --base`);
  }
  if (out.action === "bless") {
    if (!out.sha) throw new Error("--action bless requires --sha");
    if (!isSha(out.sha)) throw new Error("--sha must be a full 40-hex commit SHA (lower case)");
    if (!String(out.reason ?? "").trim()) throw new Error("--action bless requires --reason");
  } else if (out.sha !== undefined) {
    throw new Error("--sha is only valid with --action bless");
  }
  return out;
}

/**
 * Build the TickDeps exactly as the CLI does, from the environment (see the header). The GitHub
 * client counts only comment markers written by `${config.appSlug}[bot]` (and, with the owner
 * voice, by the owner's login read from OMNI_QUEUE_LAND_TOKEN itself), so a third party cannot
 * pre-post a marker to mute a queue comment.
 * @param {object} env   process.env-like
 * @param {{now?: () => string, sleep?: (ms: number) => Promise<void>,
 *          log?: (msg: string) => void, gitEnv?: object}} [overrides]
 *   tests only: injected clock, wait, logger and extra environment for every git process
 * @returns {TickDeps}   throws on an invalid environment or config
 */
export function createTickDeps(env, overrides = {}) {
  const token = env.OMNI_QUEUE_TOKEN;
  if (!token) throw new Error("OMNI_QUEUE_TOKEN is not set");
  const repository = env.GITHUB_REPOSITORY;
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository ?? "")) {
    throw new Error("GITHUB_REPOSITORY must be owner/repo");
  }
  const log = overrides.log ?? (() => {});
  const config = loadConfig(
    env.OMNI_QUEUE_CONFIG ? resolve(env.OMNI_QUEUE_CONFIG) : DEFAULT_CONFIG_PATH
  );
  const githubOptions = {
    token,
    repository,
    apiUrl: env.GITHUB_API_URL || undefined,
    botLogin: `${config.appSlug}[bot]`,
    log,
    sharedRateLimitPause: true,
  };
  const shadowPhase = overrides.shadowPhase === true;
  const clientOptions = shadowPhase
    ? {
        ...githubOptions,
        sharedRateLimitPause: false,
        stopOnRateLimit: true,
        maxRetries: 0,
        requestTimeoutMs: 10_000,
      }
    : githubOptions;
  const gh = createGitHubClient(clientOptions);
  const stateStore = (client) =>
    createStateStore({ gh: client, ...(overrides.now ? { now: overrides.now } : {}) });
  const owner = config.landing.actor === "owner";
  // Explicit override (tests/sandbox) > the owner's landing identity > the bot user the workflow
  // resolved > the bot identity derived from config.appSlug.
  const identity =
    env.OMNI_QUEUE_GIT_NAME && env.OMNI_QUEUE_GIT_EMAIL
      ? { name: env.OMNI_QUEUE_GIT_NAME, email: env.OMNI_QUEUE_GIT_EMAIL }
      : owner
        ? { name: config.landing.identity.name, email: config.landing.identity.email }
        : env.OMNI_QUEUE_BOT_NAME && env.OMNI_QUEUE_BOT_EMAIL
          ? { name: env.OMNI_QUEUE_BOT_NAME, email: env.OMNI_QUEUE_BOT_EMAIL }
          : botIdentity(config.appSlug);
  const serverUrl = String(env.GITHUB_SERVER_URL || "https://github.com").replace(/\/+$/, "");
  const repoDir = join(env.RUNNER_TEMP || tmpdir(), "omni-queue", "compose.git");
  mkdirSync(repoDir, { recursive: true });
  const remoteUrl = env.OMNI_QUEUE_REMOTE_URL || `${serverUrl}/${repository}.git`;
  const gitEnv = overrides.gitEnv ?? {};
  const gitFor = (cwd) =>
    createGit({
      cwd,
      token,
      identity,
      log,
      env: gitEnv,
      ...(shadowPhase ? { timeoutMs: 20_000 } : {}),
    });
  // The owner's token, when landing as the owner or speaking as the owner: never an error here
  // (shadow runs without it, the voice falls back to the App); a live landing without it pauses
  // (Tick.landOrWouldLand).
  const ownerVoice = config.voice === "owner";
  const ownerToken = owner || ownerVoice ? env.OMNI_QUEUE_LAND_TOKEN || null : null;
  const landToken = owner ? ownerToken : null;
  const landGitFor = !owner
    ? gitFor
    : landToken
      ? (cwd) => createGit({ cwd, token: landToken, identity, log, env: gitEnv })
      : null;
  const ownerGh = ownerToken
    ? createGitHubClient({
        token: ownerToken,
        repository,
        apiUrl: env.GITHUB_API_URL || undefined,
        botLogin: `${config.appSlug}[bot]`,
        log,
        sharedRateLimitPause: true,
      })
    : null;
  const landGh = !owner ? gh : ownerGh;
  const voiceGh = ownerVoice ? ownerGh : null;
  return {
    config,
    gh,
    store: stateStore(gh),
    ...(shadowPhase ? { shadowSaveStore: stateStore(createGitHubClient(clientOptions)) } : {}),
    gitFor,
    landGitFor,
    landGh,
    voiceGh,
    ownerLogin: createOwnerLoginReader(voiceGh),
    // The key file the workflow wrote (never the key itself); missing = composed unsigned.
    signing:
      config.landing.signing === "ssh"
        ? { keyPath: composeModule.signingKeyPath(env.RUNNER_TEMP) }
        : null,
    repoDir,
    remoteUrl,
    // A local or file remote cannot serve a partial clone reliably: fetch everything.
    ...(/^https?:\/\//.test(remoteUrl) ? {} : { fetchFilter: null }),
    identity,
    now: overrides.now ?? (() => new Date().toISOString()),
    sleep: overrides.sleep,
    log,
    runUrl: env.GITHUB_RUN_ID
      ? `${serverUrl}/${repository}/actions/runs/${env.GITHUB_RUN_ID}`
      : null,
    sendAlert: (mail) => sendAlertEmail({ ...mail, env }),
    repository,
  };
}

/**
 * Throws UnmanagedBaseError unless `base` is a base the queue manages (config.bases) with a safe
 * name (sanitizeBase). main() calls it on `--base` before anything is loaded or written.
 */
export function assertManagedBase(config, base) {
  let safe = true;
  try {
    sanitizeBase(base);
  } catch {
    safe = false;
  }
  if (!safe || !isManagedBase(config, base)) {
    throw new UnmanagedBaseError(
      `${JSON.stringify(String(base))} is not a base the queue manages (config.bases: ` +
        `${config.bases}): nothing loaded or written`
    );
  }
}

/** CLI entry (argv without node/script). Exit code 0 on success, 1 on error. */
export async function main(argv = process.argv.slice(2), env = process.env) {
  const token = env.OMNI_QUEUE_TOKEN;
  const secrets = [
    token,
    env.OMNI_QUEUE_LAND_TOKEN,
    ...ALERT_EMAIL_ENV_KEYS.map((key) => env[key]),
  ].filter(Boolean);
  const redact = (text) => {
    let out = String(text ?? "");
    for (const secret of secrets) out = out.split(secret).join("***");
    return out.slice(0, 2000);
  };
  const log = (message) => console.log(redact(message));
  const fail = (message) => {
    console.error(`omni-queue: ${redact(message)}`);
    return 1;
  };

  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    return fail(error.message);
  }
  if (!token) return fail("OMNI_QUEUE_TOKEN is not set");
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(env.GITHUB_REPOSITORY ?? "")) {
    return fail("GITHUB_REPOSITORY must be owner/repo");
  }

  let deps;
  try {
    deps = createTickDeps(env, { log });
  } catch (error) {
    return fail(`setup failed: ${error.message}`);
  }
  if (args.base) {
    try {
      assertManagedBase(deps.config, args.base);
    } catch (error) {
      if (!(error instanceof UnmanagedBaseError)) throw error;
      return fail(error.message);
    }
  }

  let bases;
  const cleanup = new Set();
  try {
    bases = args.base ? [args.base] : await discoverBases(deps, { cleanup });
  } catch (error) {
    return fail(`base discovery failed: ${error.message}`);
  }
  if (!bases.length) {
    log("omni-queue: no base to visit");
  }

  let exitCode = 0;
  // The tick's GitHub requests, counted by each client (github.apiCalls), one line per base.
  const apiCalls = () => sumApiCalls([deps.gh, deps.landGh, deps.voiceGh]);
  for (const base of bases) {
    const callsBefore = apiCalls();
    try {
      let result = null;
      for (let attempt = 1; attempt <= 3 && !result; attempt++) {
        try {
          result = await runTick(deps, {
            base,
            action: args.action,
            reason: args.reason,
            ...(args.action === "bless"
              ? {
                  sha: args.sha,
                  actor: env.GITHUB_ACTOR || null,
                  triggeringActor: env.GITHUB_TRIGGERING_ACTOR || null,
                }
              : {}),
          });
        } catch (error) {
          if (!(error instanceof StateConflictError) || attempt === 3) throw error;
          log(`omni-queue ${base}: state changed during the tick, redoing it (${attempt}/3)`);
        }
      }
      log(`omni-queue ${base}: ${result.decisions.length} decision(s)`);
      for (const line of result.decisions) log(`  - ${line}`);
    } catch (error) {
      exitCode = 1;
      if (error instanceof BlessRefusedError) {
        // A refused request, not a queue failure: nothing was written and nothing is recorded.
        console.error(`omni-queue ${base}: ${redact(error.message)}`);
        continue;
      }
      console.error(`omni-queue ${base}: ${redact(error.stack || error.message)}`);
      if (args.action === "dry-run") continue;
      try {
        await recordTickFailure(
          deps,
          base,
          redact(error.message).slice(0, 500),
          (message) => console.error(`omni-queue ${base}: ${redact(message)}`),
          failedTickRecord(error)
        );
      } catch (recordError) {
        console.error(
          `omni-queue ${base}: could not record the error: ${redact(recordError.message)}`
        );
      }
    } finally {
      log(`omni-queue ${base}: ${formatApiCalls(diffApiCalls(callsBefore, apiCalls()))}`);
    }
  }
  return exitCode;
}

const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invokedDirectly) {
  main().then((code) => {
    process.exitCode = code;
  });
}
