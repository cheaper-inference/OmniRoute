// scripts/merge-queue/eligibility.mjs — WP1 (pure). Plan §3.3: which PRs may enter a batch.
//
// Pure module: no I/O, no network, no clock except ctx.now. Side effects (comments, label
// removals) are returned as `actions` and executed by the tick through gh.commentOnce /
// gh.removeLabel. Approval is bound to the exact head SHA through the commit statuses written
// by approve.mjs (APPROVAL_CONTEXTS) — commit dates are forgeable and never trusted here.

import {
  APPROVAL_CONTEXTS,
  APPROVAL_STATUS_SKEW_SECONDS,
  isProtectedPath,
  sanitizeBase,
} from "./contracts.mjs";
import { isManagedBase } from "./config.mjs";
import { preflightStanding } from "./preflight.mjs";

/**
 * @typedef {import("./contracts.mjs").Action} Action
 * @typedef {import("./contracts.mjs").PrRef} PrRef
 * @typedef {import("./contracts.mjs").QueueState} QueueState
 * @typedef {import("./config.mjs").QueueConfig} QueueConfig
 */

/**
 * @typedef {object} TimelineEvent   normalized by github.listIssueTimeline (oldest first)
 * @property {string} event          "labeled" | "unlabeled" | "head_ref_force_pushed" | ...
 * @property {string|null} actor     login (server-side actor, trusted)
 * @property {string} createdAt      ISO, server time
 * @property {string} [label]        label name for labeled/unlabeled
 * @property {string} [sha]          commit id when the event carries one
 */

/**
 * @typedef {object} CommitStatus    normalized by github.listCommitStatuses (newest first)
 * @property {string} context
 * @property {"success"|"failure"|"error"|"pending"} state
 * @property {string|null} creator   login of the status creator
 * @property {string} description
 * @property {string} createdAt      ISO
 * @property {string|null} targetUrl
 */

/**
 * @typedef {object} PrSnapshot      assembled by the tick for every open PR carrying the label
 * @property {number} number
 * @property {"open"|"closed"} state
 * @property {boolean} draft
 * @property {boolean} merged
 * @property {string} baseRef
 * @property {string} headSha
 * @property {string} title
 * @property {string} author
 * @property {string[]} labels
 * @property {boolean|null} mergeable   GitHub `mergeable` (null = not computed yet)
 * @property {string} mergeableState    GitHub `mergeable_state`
 * @property {"clean"|"conflict"|"error"} [localMerge]  the tick's own check of a conflict GitHub
 *                                      reports (config.localConflictCheck, conflictReason): git
 *                                      merge-tree of the base tip and the head; absent = not
 *                                      checked, GitHub's word decides
 * @property {string[]} files           changed paths, including previous names of renames
 * @property {boolean} [filesComplete]  false = GitHub listed fewer files than the PR changes
 *                                      (3,000-file cap): treated as a protected surface
 * @property {string[]} [landingFiles]  the three-dot diff from the base tip to the head
 *                                      (github.readLandingFiles), whole: read only with
 *                                      config.protectedSurfaceFromBase, absent when GitHub cut
 *                                      it short or the read failed (protectedSurfaceFiles)
 * @property {TimelineEvent[]} timeline
 * @property {CommitStatus[]} headStatuses   statuses on headSha (approval contexts live here)
 * @property {"success"|"failure"|"pending"|null} prGreenCheck  latest config.prGreenCheck on head
 * @property {Object<string, PrCheckState|null>} [prChecks]  prCheckState of every name in
 *                                      config.prChecksRequired on headSha; absent when the
 *                                      snapshot did not read them (revalidate): never blocks then
 */

/** @typedef {"success"|"failure"|"pending"} PrCheckState */

/**
 * @typedef {object} EligibilityContext
 * @property {QueueConfig} config
 * @property {{number: number, title: string, body: string}[]} freezeIssues  open release-freeze issues
 * @property {QueueState|null} state   state of the PR's base (in-flight / shadow bookkeeping)
 * @property {string|null} [baseSha]   current base tip for parked PRs
 * @property {string} now              ISO
 * @property {string} [lane]           the PR's lane (laneOf; the tick sets it when it builds the
 *                                     queue): on lane "base-repair" the PR-gate rule
 *                                     (pr-checks-not-green) does not apply; any other value,
 *                                     or none, is ignored
 * @property {number} [batchSize]      selectBatch only: the batch size to fill and to wait for
 *                                     (currentBatchWindow); config.batch.maxSize when absent
 * @property {boolean} [noWait]        selectBatch only: never wait for batch.maxWaitMinutes, take
 *                                     the eligible PRs up to the batch size at once (a link of a
 *                                     stacked chain or an idle queue with one eligible FIFO PR);
 *                                     batch.minSize still applies
 * @property {(line: string) => void} [note]  where the pre-admission rule logs that it failed
 *                                     for a PR (preflightReasonOrNone); absent: not logged
 * @property {string} [repoWeb]        the repository's web address ("https://github.com/o/r"):
 *                                     the preflight-red comment links the commit's checks page
 *                                     with it (preflightReason); without it the commit is named
 *                                     without a link
 */

/**
 * @typedef {object} Approval
 * @property {boolean} valid
 * @property {string|null} actor       approver who applied the label
 * @property {string|null} labeledAt   ISO of that label event (FIFO key)
 * @property {string|null} reason      INELIGIBLE_REASONS code when invalid
 * @property {string} [detail]         extra context for `reason` (e.g. the label is present but
 *                                     its "labeled" event is missing from the timeline)
 */

/**
 * @typedef {object} Eligibility
 * @property {boolean} eligible
 * @property {{code: string, detail: string}[]} reasons  INELIGIBLE_REASONS codes; [] when eligible
 * @property {Action[]} actions          comment-once / remove-label requests for the tick
 * @property {Approval} approval         queue-label approval (valid when eligible)
 * @property {boolean} protectedSurface  diff touches config.protectedPaths
 */

/** Tolerated clock difference: an approval status may predate its label event by this much. */
const STATUS_BEFORE_LABEL_TOLERANCE_MS = 60 * 1000;

const lower = (v) => String(v ?? "").toLowerCase();
const toMs = (iso) => {
  const ms = Date.parse(String(iso ?? ""));
  return Number.isNaN(ms) ? null : ms;
};
const head12 = (sha) => String(sha ?? "").slice(0, 12);
const escapeRegExp = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Git ref names may contain "<", ">", "@" and backticks: keep comment-safe characters only. */
const safeRef = (ref) =>
  String(ref ?? "")
    .replace(/[^A-Za-z0-9._/-]/g, "?")
    .slice(0, 120);

/**
 * Protected-path match that also holds for paths with control characters: Git allows "\n" in
 * file names, and the contracts glob does not match across it ("x\ny/AGENTS.md" would escape
 * "**\/AGENTS.md"). Control characters are replaced before matching (fail closed).
 */
function isProtectedFile(path, globs) {
  const clean = String(path ?? "").replace(/[\u0000-\u001f\u007f]/g, "_");
  return isProtectedPath(clean, globs);
}

function hasLabel(labels, name) {
  const want = lower(name);
  return (labels ?? []).some((l) => lower(l) === want);
}

function isApprover(config, login) {
  const who = lower(login);
  return Boolean(who) && config.approvers.some((a) => lower(a) === who);
}

/** True when the description names one of the approvers as a whole word. */
function citesApprover(config, description) {
  const text = String(description ?? "");
  return config.approvers.some((a) =>
    new RegExp(`(?<![A-Za-z0-9-])@?${escapeRegExp(a)}(?![A-Za-z0-9-])`, "i").test(text)
  );
}

/** Newest status of `context` (max createdAt; ties keep the earlier entry of a newest-first list). */
function newestStatus(statuses, context) {
  let best = null;
  let bestMs = -Infinity;
  for (const s of statuses ?? []) {
    if (s?.context !== context) continue;
    const ms = toMs(s.createdAt);
    if (ms === null) continue;
    if (ms > bestMs) {
      best = s;
      bestMs = ms;
    }
  }
  return best;
}

/** Latest `labeled` event for `label` in an oldest-first timeline (by createdAt, then order). */
function lastLabeledEvent(timeline, label) {
  const want = lower(label);
  let best = null;
  let bestMs = -Infinity;
  for (const ev of timeline ?? []) {
    if (ev?.event !== "labeled" || lower(ev.label) !== want) continue;
    const ms = toMs(ev.createdAt);
    if (ms === null) continue;
    if (ms >= bestMs) {
      best = ev;
      bestMs = ms;
    }
  }
  return best;
}

/**
 * Approval of one label kind, bound to the CURRENT head:
 *  - the latest `labeled` timeline event for that label is by an approver, and
 *  - the newest status of APPROVAL_CONTEXTS[kind] on headSha is `success`, created by
 *    `${config.appSlug}[bot]`, cites an approver in its description, and was created no earlier
 *    than 60 s before that label event (clock tolerance).
 * Without such a status: label event older than APPROVAL_STATUS_SKEW_SECONDS →
 * "head-changed-after-label" (the head moved after the label, or the approval was never
 * recorded); younger → "approval-missing" (approve.mjs may still be running).
 * For kind "protected" the codes are the same; evaluateEligibility folds them into
 * "protected-approval-missing".
 * @param {PrSnapshot} pr
 * @param {EligibilityContext} ctx
 * @param {"queue"|"protected"} kind
 * @returns {Approval}
 */
export function approvalFor(pr, ctx, kind) {
  const { config } = ctx;
  const context = APPROVAL_CONTEXTS[kind];
  if (!context) throw new Error(`approvalFor: unknown approval kind ${JSON.stringify(kind)}`);
  const label = kind === "queue" ? config.label : config.protectedApprovalLabel;

  const event = lastLabeledEvent(pr.timeline, label);
  if (!event) {
    // The label is (normally) present but no "labeled" event was found: a truncated timeline or
    // an event the normalizer dropped. Never approve; say why so the tick/dashboard can show it.
    return {
      valid: false,
      actor: null,
      labeledAt: null,
      reason: "approval-missing",
      detail: `label ${label} event not found in timeline`,
    };
  }
  const actor = event.actor ?? null;
  const labeledAt = event.createdAt;
  if (!isApprover(config, actor)) {
    return { valid: false, actor, labeledAt, reason: "label-not-by-approver" };
  }

  const labeledMs = toMs(labeledAt);
  const status = newestStatus(pr.headStatuses, context);
  const bot = lower(`${config.appSlug}[bot]`);
  const statusValid =
    status !== null &&
    status.state === "success" &&
    lower(status.creator) === bot &&
    citesApprover(config, status.description) &&
    toMs(status.createdAt) >= labeledMs - STATUS_BEFORE_LABEL_TOLERANCE_MS;
  if (statusValid) return { valid: true, actor, labeledAt, reason: null };

  const nowMs = toMs(ctx.now);
  const ageSeconds = nowMs === null ? Infinity : (nowMs - labeledMs) / 1000;
  const reason =
    ageSeconds > APPROVAL_STATUS_SKEW_SECONDS ? "head-changed-after-label" : "approval-missing";
  return { valid: false, actor, labeledAt, reason };
}

const BRANCH_TOKEN_RE = /(?<![A-Za-z0-9._-])release\/v[A-Za-z0-9._-]*/g;
const TITLE_VERSION_RE = /(?<![A-Za-z0-9._/-])v(\d+\.\d+\.\d+)(?![A-Za-z0-9_-]|\.[A-Za-z0-9])/g;
const MERGE_INTO_RE = /\bmerge\b[^.\n]*?\binto\s+[`'"]?(release\/v[A-Za-z0-9._-]*)/i;

/** "release/v3.8.54." (sentence punctuation) → "release/v3.8.54". */
const trimToken = (t) => String(t).replace(/\.+$/, "");

/**
 * Branches an open release-freeze issue freezes. The /generate-release template is
 * title "🔒 release-freeze: vX.Y.Z in progress" and body "do NOT merge campaign PRs into
 * release/vX.Y.Z (...). Development continues on release/vX.Y.Z+1 ...", so the body also names
 * the branch that stays OPEN. Order of trust:
 *  1. the title: every "release/v…" branch it names, else every "vX.Y.Z" version in it
 *     (→ "release/vX.Y.Z");
 *  2. only when the title names nothing: the branch of the body's "merge … into <branch>"
 *     sentence, else the FIRST branch the body mentions (never every mention).
 * An empty list means the issue names no branch at all (see isBaseFrozen: fail closed).
 * @param {{title: string, body: string}} issue
 * @returns {string[]}
 */
export function frozenBranches(issue) {
  const title = String(issue?.title ?? "");
  const body = String(issue?.body ?? "");
  const fromTitle = [...title.matchAll(BRANCH_TOKEN_RE)].map((m) => trimToken(m[0]));
  if (fromTitle.length) return [...new Set(fromTitle)];
  const versions = [...title.matchAll(TITLE_VERSION_RE)].map((m) => `release/v${m[1]}`);
  if (versions.length) return [...new Set(versions)];
  const into = MERGE_INTO_RE.exec(body);
  if (into) return [trimToken(into[1])];
  const first = body.match(BRANCH_TOKEN_RE);
  return first ? [trimToken(first[0])] : [];
}

/**
 * True when an OPEN release-freeze issue freezes `base` (exact name; "release/v3.8.5" never
 * matches "release/v3.8.54", nor "release/v3.8.54x"). The frozen branch comes from the title
 * first and only falls back to the body when the title names none (frozenBranches), so a body
 * that says where development CONTINUES never freezes that branch. Fail closed: an open freeze
 * issue that names no branch or version at all freezes every base.
 * @param {string} base
 * @param {{title: string, body: string}[]} freezeIssues
 */
export function isBaseFrozen(base, freezeIssues) {
  const name = String(base ?? "");
  if (!name) return false;
  return (freezeIssues ?? []).some((issue) => {
    const branches = frozenBranches(issue);
    return branches.length === 0 || branches.includes(name);
  });
}

/** Conclusions of a completed check run that make a required PR gate red (see prCheckState). */
const GATE_RED_CONCLUSIONS = new Set([
  "failure",
  "cancelled",
  "timed_out",
  "action_required",
  "startup_failure",
  "stale",
  "skipped",
  "neutral",
]);
const GATE_RANK = { success: 0, pending: 1, failure: 2 };

/** The newest run named `name` of each check suite (a run without a suite id on its own). */
function newestGateRunBySuite(runs, name) {
  const newestBySuite = new Map();
  for (const run of runs ?? []) {
    if (run?.name !== name) continue;
    const suite = run.checkSuiteId ?? `run:${run.id}`;
    const seen = newestBySuite.get(suite);
    if (!seen || run.id > seen.id) newestBySuite.set(suite, run);
  }
  return newestBySuite;
}

/** What one gate run says: "pending", "success", "failure", or null (another app's success). */
function gateRunState(run) {
  if (run.status !== "completed") return "pending";
  if (run.conclusion === "success") return run.appSlug === "github-actions" ? "success" : null;
  return "failure";
}

/**
 * State of the PR-level check `name` (config.prChecksRequired) from the check runs of a PR head
 * (github.listCheckRuns):
 *  - only runs named exactly `name` count, and of each check suite only its newest run (highest
 *    id): a re-run of failed jobs stays in its suite and supersedes the attempt before it. A run
 *    without a suite id counts on its own (fail closed: nothing supersedes it);
 *  - with `suiteIsCurrent` (currentSuitePredicate), only the suites it calls current count: a
 *    suite of an older workflow run of a workflow that ran again on the same head (a run
 *    cancelled by a retarget, whose `if: always()` gate still concluded) no longer counts. A run
 *    without a suite id always counts. Without it every suite is current;
 *  - a run not `completed` yet → "pending";
 *  - a run completed `success` → "success" only when GitHub Actions reported it (appSlug
 *    "github-actions"); a success from any other app is ignored: it makes the gate neither green
 *    nor red;
 *  - any other completed conclusion → "failure": `failure`, `cancelled`, `timed_out`,
 *    `action_required`, `startup_failure`, `stale`, and also `skipped`, `neutral` or none at all.
 *    A skipped or neutral gate vouched for nothing, so it is never a success for a required gate.
 * The result is the worst of the runs that count (failure > pending > success), so a job of the
 * same name in another current suite (another workflow, another app) cannot hide a red gate; null
 * when no run counts (no run of that name, or only another app's successes).
 * @param {import("./checks.mjs").CheckRun[]} runs
 * @param {string} name
 * @param {(suiteId: number) => boolean} [suiteIsCurrent]
 * @returns {PrCheckState|null}
 */
export function prCheckState(runs, name, suiteIsCurrent) {
  let worst = null;
  for (const run of newestGateRunBySuite(runs, name).values()) {
    if (suiteIsCurrent && run.checkSuiteId != null && !suiteIsCurrent(run.checkSuiteId)) continue;
    const state = gateRunState(run);
    if (state === null) continue;
    if (worst === null || GATE_RANK[state] > GATE_RANK[worst]) worst = state;
  }
  return worst;
}

/**
 * True when prCheckState of some gate of `names` could depend on which suites are current: two
 * or more check suites carry a run of that name and their newest runs do not all say the same
 * thing (pending, success, failure, or another app's success). Only then does the tick list the
 * head's workflow runs to build currentSuitePredicate; otherwise every suite is current.
 * @param {import("./checks.mjs").CheckRun[]} runs
 * @param {string[]} names
 */
export function prChecksNeedWorkflowRuns(runs, names) {
  return (names ?? []).some((name) => {
    const newest = [...newestGateRunBySuite(runs, name).values()];
    return newest.length >= 2 && new Set(newest.map(gateRunState)).size > 1;
  });
}

/**
 * suiteIsCurrent for prCheckState, from the workflow runs of one head (github.listWorkflowRuns
 * with headSha). The runs are grouped by (workflowId, event): a run supersedes only a run of the
 * same workflow AND the same event, as cancellation happens inside one concurrency group
 * (`${{ github.workflow }}-${{ github.ref }}`), and a `pull_request` run and a
 * `workflow_dispatch` run of the same workflow on the same head never cancel each other. In each
 * group only the run with the highest id is current, and so is its check suite; the suite of an
 * older run of the group is not. A run whose event is missing or empty is a group of its own: it
 * supersedes nothing and nothing supersedes it. So is a run that completed `skipped`: every job
 * of it was skipped, so it validated nothing and reports no gate. That is a PR title/body edit
 * run of ci.yml, quality.yml or api-route-typecheck.yml (an `edited` event without a base
 * change: a concurrency group of its own, every job skipped): newer than the real run on the
 * same head, it must not drop that run's suite, or a gate the real runs disagree on reads
 * missing until the next push. A run still in progress (not `skipped` yet) supersedes as before:
 * the stricter reading. A suite that maps to no listed run with a workflow id (another app's
 * suite, or one the listing did not show) is current: what is unknown never turns a gate green.
 * Known limit, not handled: two PRs that share one head SHA share their `pull_request` runs'
 * group, so the newest `pull_request` run of either supersedes the other's.
 * @param {{id: number, workflowId: number|null, checkSuiteId: number|null,
 *          event?: string|null, status?: string|null, conclusion?: string|null}[]} workflowRuns
 * @returns {(suiteId: number) => boolean}
 */
export function currentSuitePredicate(workflowRuns) {
  const newestByGroup = new Map();
  const known = new Set();
  const current = new Set();
  for (const run of workflowRuns ?? []) {
    if (run?.workflowId == null || run.checkSuiteId == null) continue;
    known.add(run.checkSuiteId);
    const ranNothing = run.status === "completed" && run.conclusion === "skipped";
    if (typeof run.event !== "string" || !run.event || ranNothing) {
      current.add(run.checkSuiteId); // a group of its own
      continue;
    }
    const group = JSON.stringify([run.workflowId, run.event]);
    const seen = newestByGroup.get(group);
    if (!seen || run.id > seen.id) newestByGroup.set(group, run);
  }
  for (const run of newestByGroup.values()) current.add(run.checkSuiteId);
  return (suiteId) => !known.has(suiteId) || current.has(suiteId);
}

/**
 * The size the adaptive window never shrinks below: config.batch.windowFloor (validateConfig
 * writes batch.minSize when the key is left out), else batch.minSize, else 1 (a config built by
 * hand). It bounds the window, not the batch: with fewer eligible PRs than the window, selectBatch
 * applies its usual wait (batch.maxWaitMinutes) and then starts a smaller batch, down to
 * batch.minSize. So at a floor of 4 one or two freshly approved PRs wait up to that long, where a
 * window shrunk to 1 or 2 started them at once.
 * @param {QueueConfig} config
 * @returns {number}
 */
export function batchWindowFloor(config) {
  return config.batch.windowFloor ?? config.batch.minSize ?? 1;
}

/**
 * The window after a root batch that was red on its own PRs (tick onPrRed), before the clamp to
 * [windowFloor, maxSize] (tick moveBatchWindow): one less with config.batch.onRed "step", else
 * half of it, rounded down ("halve", which validateConfig writes when the key is left out).
 * @param {QueueConfig} config
 * @param {number} window   the current window (currentBatchWindow), which the red batch may not have filled
 * @returns {number}
 */
export function batchWindowAfterRed(config, window) {
  return config.batch.onRed === "step" ? window - 1 : Math.floor(window / 2);
}

/**
 * The batch size the next root batch fills (ctx.batchSize of selectBatch). Without
 * config.batch.adaptive it is config.batch.maxSize. With it, the window stored in
 * state.batchWindow, or config.batch.startSize (default maxSize) when the state has none (a new
 * state, or one written before the window existed: a loaded state's batchWindow, when present, is
 * a positive integer, as contracts.validateState checks); always clamped to [windowFloor, maxSize]
 * (batchWindowFloor), so a window stored before the config changed never exceeds the new maxSize
 * and is never below the new floor.
 * @param {QueueConfig} config
 * @param {QueueState|null} state
 * @returns {number}
 */
export function currentBatchWindow(config, state) {
  const { maxSize } = config.batch;
  if (!config.batch.adaptive) return maxSize;
  const stored = state?.batchWindow;
  const start = config.batch.startSize ?? maxSize;
  const window = Number.isSafeInteger(stored) && stored >= 1 ? stored : start;
  return Math.min(maxSize, Math.max(batchWindowFloor(config), window));
}

/**
 * The pr-checks-not-green reason of `pr`, or null: a gate of config.prChecksRequired whose state
 * in pr.prChecks is not "success" ("failure", "pending", or missing). Only applies when the
 * snapshot read the gates (pr.prChecks present: revalidate does not read them) and never on
 * ctx.lane "base-repair". The detail names each gate and its state (`Gate / CI failure; Gate /
 * Quality missing`); gate names come from the trusted config.
 * @param {PrSnapshot} pr
 * @param {EligibilityContext} ctx
 * @returns {{code: "pr-checks-not-green", detail: string}|null}
 */
export function prGatesReason(pr, ctx) {
  const gates = ctx.config.prChecksRequired ?? [];
  if (pr.prChecks === undefined || !gates.length || ctx.lane === "base-repair") return null;
  const notGreen = gates
    .map((name) => ({ name, state: pr.prChecks?.[name] ?? null }))
    .filter(({ state }) => state !== "success");
  if (!notGreen.length) return null;
  return {
    code: "pr-checks-not-green",
    detail: notGreen.map(({ name, state }) => `${name} ${state ?? "missing"}`).join("; "),
  };
}

/**
 * Inline code span for text that a PR's own CI printed (a check name, a conclusion, an error
 * line): GitHub renders no mention, link or markdown inside one. One line, at most `max` chars.
 */
const ciSpan = (text, max = 200) =>
  `\`${
    String(text ?? "")
      .replace(/[\`\r\n]+/g, "'")
      .replace(/[\u0000-\u001f\u007f]+/g, " ")
      .trim()
      .slice(0, max) || "?"
  }\``;

/** Most characters of a preflight's first error line shown in the preflight-red comment. */
const PREFLIGHT_ERROR_CHARS = 300;

/** The comment of a preflight-red: what failed on "base tip + this PR", and how to re-queue. */
function preflightRedComment(pr, entry, ctx) {
  const { config } = ctx;
  const id = entry.batchId ? ` (${ciSpan(entry.batchId)})` : "";
  const checksPage = ctx.repoWeb ? ` — ${ctx.repoWeb}/commit/${entry.candidateSha}/checks` : "";
  const failed = (entry.failedChecks ?? []).map(
    (check) =>
      `  - ${check?.htmlUrl ? `[${ciSpan(check.name)}](${check.htmlUrl})` : ciSpan(check?.name)}` +
      ` — ${ciSpan(check?.conclusion ?? "failed")}`
  );
  return [
    `❌ **omni-queue** tested this PR alone on the tip of \`${safeRef(pr.baseRef)}\` before putting it`,
    "in a batch. It fails there, so it was removed from the queue.",
    "",
    `- Head: \`${pr.headSha}\``,
    `- Base tip: \`${entry.baseSha}\``,
    `- Pre-admission commit: \`${entry.candidateSha}\`${id}${checksPage}`,
    "- Failed checks:",
    ...(failed.length ? failed : ["  - (not recorded; see the checks of the commit)"]),
    entry.error ? `- First error: ${ciSpan(entry.error, PREFLIGHT_ERROR_CHARS)}` : null,
    "",
    `Fix the failure, push, and apply the \`${config.label}\` label again to re-queue it.`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

/**
 * The reason the pre-admission (config.preflight, state.preflight) gives labeled PR `pr`, with its
 * actions, or null. Nothing unless config.preflight.enabled is exactly `true` (off and "shadow"
 * change no eligibility), for a PR without the queue label (an entry belongs to an approval
 * label), and for a PR in flight (prInFlight: its candidate is the verdict now, so a verdict that
 * expires while it is tested changes nothing). Otherwise, by how the PR's entry stands for its
 * current head (preflight.preflightStanding):
 *  - green or infra (admitted without a verdict), or a status this version does not know: null;
 *  - red under the approval label it ran under: "preflight-red". The queue label goes, with one
 *    comment per head and base (key `preflight-red:<head12>:<base12>`, built from the entry);
 *  - anything else (no entry for the head, queued, testing, or a red and a newer approval
 *    label): "preflight-pending", no action: the PR waits for the tick, which bounds the wait
 *    (config.preflight.maxPendingMinutes). Never for a PR in a lane (laneOf): a lane batch is
 *    that PR alone on the same tip, so its candidate gives the same verdict at the same minute.
 * Neither reason is stored. The rule reads no base tip: the tick expires the entries.
 * @param {PrSnapshot} pr
 * @param {EligibilityContext} ctx
 * @param {Approval} approval  approvalFor(pr, ctx, "queue")
 * @returns {{code: "preflight-pending"|"preflight-red", detail: string, actions: Action[]}|null}
 */
export function preflightReason(pr, ctx, approval) {
  const { config } = ctx;
  const preflight = config.preflight;
  if (preflight?.enabled !== true || !hasLabel(pr.labels, config.label)) return null;
  if (prInFlight(ctx.state, pr.number)) return null;
  const entry = ctx.state?.preflight?.[String(pr.number)];
  const standing = preflightStanding(entry, pr.headSha, approval?.labeledAt);
  if (standing === "green" || standing === "infra" || standing === "unknown") return null;
  if (standing === "red") {
    const names = (entry.failedChecks ?? []).map((check) => check?.name).filter(Boolean);
    const id = entry.batchId ? ` (${entry.batchId})` : "";
    return {
      code: "preflight-red",
      detail: `${names.join(", ") || "preflight"} failed on base ${head12(entry.baseSha)}${id}`,
      actions: [
        { type: "removeLabel", pr: pr.number, label: config.label },
        {
          type: "comment",
          pr: pr.number,
          key: `preflight-red:${head12(pr.headSha)}:${head12(entry.baseSha)}`,
          body: preflightRedComment(pr, entry, ctx),
        },
      ],
    };
  }
  if (laneOf(pr, ctx) !== null) return null;
  const checks = (preflight.checks ?? []).join(", ");
  const detail =
    standing === "testing"
      ? `running since ${entry.startedAt ?? entry.since} (${entry.batchId ?? "preflight"})`
      : "waiting for a slot";
  return { code: "preflight-pending", detail: `${checks} on the base tip: ${detail}`, actions: [] };
}

/**
 * preflightReason as evaluateEligibility applies it. The rule runs for every labeled PR of every
 * tick, and the pre-admission fails open: whatever the rule throws (an entry or a config it
 * cannot read) is "no preflight reason" for this PR, with one line to `ctx.note` when the caller
 * gave one. It never fails the verdict of the PR, and every other rule still decides.
 * @param {PrSnapshot} pr
 * @param {EligibilityContext} ctx
 * @param {Approval} approval
 * @returns {{code: "preflight-pending"|"preflight-red", detail: string, actions: Action[]}|null}
 */
export function preflightReasonOrNone(pr, ctx, approval) {
  try {
    return preflightReason(pr, ctx, approval);
  } catch (error) {
    const why = String(error?.message ?? error)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 200);
    ctx.note?.(`#${pr.number}: the preflight rule failed (${why}); no preflight reason`);
    return null;
  }
}

/**
 * True when PR `n` is part of what the state has in flight: the candidate, its bisection
 * segments, a parallel round, a link of a stacked chain or a red batch waiting for its base check.
 */
export function prInFlight(state, n) {
  const has = (list) => Array.isArray(list) && list.some((p) => p?.n === n);
  const segments = (bisect) => Array.isArray(bisect?.segments) && bisect.segments.some(has);
  // a parallel round's set (tick startRound) and the links of a chain (tick extendStack)
  const round = state?.round;
  if (round && (has(round.segment) || segments(round.bisect))) return true;
  if (Array.isArray(state?.stack) && state.stack.some((link) => has(link?.prs))) return true;
  const f = state?.inFlight;
  if (!f) return false;
  if (has(f.prs)) return true;
  if (segments(f.bisect)) return true;
  return has(f.pendingRed?.prs);
}

/**
 * state.parked reason of a PR the landing protected check refused (tick refuseProtectedAtLanding):
 * such a park waits for protectedApprovalLabel on the PR's head, not for the base (parkedReason).
 */
export const PROTECTED_LANDING_PARK_REASON = "protected-surface-at-landing";

/**
 * Why this head is still parked, if it cannot use its one retry. A park with
 * PROTECTED_LANDING_PARK_REASON has no retry: it holds until protectedApprovalLabel is valid on
 * this head (approvalFor "protected"). A new head clears every park.
 */
export function parkedReason(pr, ctx) {
  const entry = ctx.state?.parked?.[String(pr.number)];
  if (!entry || entry.head !== pr.headSha) return null;
  if (entry.reason === PROTECTED_LANDING_PARK_REASON) {
    // Refused at landing for a protected surface GitHub's file list did not show: a re-batch
    // without the approval would only be refused again after an innocent batch's CI. It stays
    // out, whatever the base and the retry, until protectedApprovalLabel is valid on this head.
    const label = ctx.config.protectedApprovalLabel;
    const approved = hasLabel(pr.labels, label) && approvalFor(pr, ctx, "protected").valid;
    if (approved) return null;
    return {
      code: "parked",
      detail: `protected surface at landing: waits for ${label} on head ${head12(pr.headSha)}`,
    };
  }
  if (entry.retried) return { code: "parked", detail: "until the head changes" };
  if (ctx.baseSha && ctx.baseSha !== entry.baseSha) return null;
  return { code: "parked", detail: `${entry.reason}; will retry once when the base moves` };
}

/**
 * The paths the protected-surface rule judges for `pr`, whether that list is whole, and why not.
 * With config.protectedSurfaceFromBase: the landing files (pr.landingFiles, what merging the head
 * into the current base tip changes, so a stacked PR no longer carries the paths of a PR below it
 * that already landed); without them (GitHub cut the diff short) the surface is incomplete and the
 * protected label is required: the PR's own file list is no fallback, a stacked PR that undoes a
 * landed change of the PR below does not list that file. Without the option: the PR's own file
 * list, whole unless pr.filesComplete is false (today's rule).
 * @param {PrSnapshot} pr
 * @param {QueueConfig} config
 * @returns {{files: string[], complete: boolean, why: string|null}}
 */
export function protectedSurfaceFiles(pr, config) {
  if (config?.protectedSurfaceFromBase === true) {
    if (Array.isArray(pr.landingFiles))
      return { files: pr.landingFiles, complete: true, why: null };
    return {
      files: pr.files ?? [],
      complete: false,
      why: "diff from the base tip incomplete: GitHub did not list every file",
    };
  }
  const complete = pr.filesComplete !== false;
  return {
    files: pr.files ?? [],
    complete,
    why: complete ? null : "file list incomplete: GitHub did not list every file",
  };
}

/**
 * The landing-time protected check (config.landingProtectedCheck, tick landOrWouldLand): `paths`
 * are what the PR's merge commit changes in the candidate about to land (land.landingChangedPaths),
 * `pr` its snapshot read right before landing (revalidate: open, at the tested head). Null when no
 * path is protected or when `protectedApprovalLabel` is on the PR with a valid protected approval
 * on its current head (approvalFor "protected", the same binding evaluateEligibility applies);
 * otherwise the protected paths, the config globs they match and why the approval does not hold.
 * Never performs I/O.
 * @param {PrSnapshot} pr
 * @param {string[]} paths
 * @param {{config: QueueConfig, now: string}} ctx
 * @returns {{paths: string[], globs: string[], why: string}|null}
 */
export function protectedAtLanding(pr, paths, ctx) {
  const { config } = ctx;
  const hits = (paths ?? []).filter((p) => isProtectedFile(p, config.protectedPaths));
  if (!hits.length) return null;
  const hasProtected = hasLabel(pr.labels, config.protectedApprovalLabel);
  const approval = hasProtected ? approvalFor(pr, ctx, "protected") : null;
  if (approval?.valid) return null;
  return {
    paths: hits,
    globs: config.protectedPaths.filter((g) => hits.some((p) => isProtectedFile(p, [g]))),
    why: hasProtected ? (approval.detail ?? approval.reason) : "label absent",
  };
}

/**
 * The conflict rule of evaluateEligibility, or null when the PR is not conflicting:
 *  - GitHub reports no conflict (mergeable true or not computed yet, mergeable_state not dirty):
 *    null;
 *  - it does, and the tick's own merge of the base tip and the head (pr.localMerge, set only
 *    with config.localConflictCheck) is clean: null. GitHub's mergeability is computed against
 *    one merge base, and a head with several (a criss-cross of merge trains that merged the
 *    tip and one another) reads as dirty while git merges it cleanly;
 *  - the local check could not run (pr.localMerge "error"): "conflict-unconfirmed", no action
 *    (the label stays, the PR waits for the next tick's check);
 *  - otherwise (confirmed, or not checked): "conflicting", and the PR leaves the queue
 *    (dequeue: comment + label removal), as before localConflictCheck existed.
 * @param {PrSnapshot} pr
 * @returns {{code: "conflicting"|"conflict-unconfirmed", detail: string, dequeue: boolean}|null}
 */
export function conflictReason(pr) {
  if (pr.mergeable !== false && pr.mergeableState !== "dirty") return null;
  if (pr.localMerge === "clean") return null;
  if (pr.localMerge === "error") {
    return {
      code: "conflict-unconfirmed",
      detail: `GitHub reports a conflict with ${pr.baseRef}; the local merge check did not run`,
      dequeue: false,
    };
  }
  return { code: "conflicting", detail: `PR conflicts with ${pr.baseRef}`, dequeue: true };
}

/**
 * All §3.3 rules. Never performs I/O; returns the side effects as `actions`:
 *  - label by a non-approver → comment once (key "not-approver"), label kept, ineligible;
 *  - head changed after the label → comment + removeLabel;
 *  - conflicting (mergeable === false, conflictReason) → comment + removeLabel; a conflict whose
 *    local check could not run (conflict-unconfirmed) → ineligible, no action;
 *  - approval/protected approval missing on the current head → comment once (key includes head12);
 *  - a gate of config.prChecksRequired not green on the head (pr.prChecks) → pr-checks-not-green,
 *    no action at all (label kept, no comment): the PR waits until its gates turn green. Only
 *    applies when the snapshot read them (pr.prChecks present) and never on ctx.lane
 *    "base-repair".
 * Actions are only emitted for an open PR that carries the queue label and is NOT in flight:
 * a closed PR needs nothing, an unlabeled one is not ours to comment on, and an in-flight PR
 * is owned by the tick (removing its label mid-run would race the candidate).
 * @param {PrSnapshot} pr
 * @param {EligibilityContext} ctx
 * @returns {Eligibility}
 */
export function evaluateEligibility(pr, ctx) {
  const { config } = ctx;
  const n = pr.number;
  const h12 = head12(pr.headSha);
  /** @type {{code: string, detail: string}[]} */
  const reasons = [];
  /** @type {Action[]} */
  const actions = [];
  const reason = (code, detail) => reasons.push({ code, detail });
  const judged = protectedSurfaceFiles(pr, config);
  const manifestIncomplete = !judged.complete;
  const protectedSurface =
    manifestIncomplete || judged.files.some((f) => isProtectedFile(f, config.protectedPaths));
  /** @type {Approval} */
  let approval = { valid: false, actor: null, labeledAt: null, reason: "no-label" };

  if (pr.state !== "open" || pr.merged) {
    reason("not-open", pr.merged ? "PR is already merged" : "PR is closed");
    return { eligible: false, reasons, actions, approval, protectedSurface };
  }

  const labeled = hasLabel(pr.labels, config.label);
  const inFlight = prInFlight(ctx.state, n);
  const canAct = labeled && !inFlight;
  const act = (a) => {
    if (canAct) actions.push(a);
  };
  const comment = (key, body) => act({ type: "comment", pr: n, key, body });
  const removeQueueLabel = () => act({ type: "removeLabel", pr: n, label: config.label });

  if (pr.draft) reason("draft", "PR is a draft");

  const managed = isManagedBase(config, pr.baseRef);
  if (!managed) {
    reason("base-mismatch", `base ${safeRef(pr.baseRef)} does not match ${config.bases}`);
    comment(
      "base-mismatch",
      `omni-queue only manages bases matching \`${config.bases}\`; this PR targets ` +
        `\`${safeRef(pr.baseRef)}\`. Retarget it to the active release branch to queue it.`
    );
  }

  if (!labeled) reason("no-label", `label ${config.label} is not applied`);

  const blocked = (pr.labels ?? []).filter((l) => hasLabel(config.blockLabels, l));
  if (blocked.length) reason("blocked-label", `blocking label(s): ${blocked.join(", ")}`);

  if (managed && isBaseFrozen(pr.baseRef, ctx.freezeIssues)) {
    const issues = (ctx.freezeIssues ?? [])
      .filter((i) => isBaseFrozen(pr.baseRef, [i]))
      .map((i) => `#${i.number}`);
    reason("base-frozen", `release-freeze open for ${safeRef(pr.baseRef)} (${issues.join(", ")})`);
    let key = null;
    try {
      key = `frozen:${sanitizeBase(pr.baseRef)}`;
    } catch {
      key = null;
    }
    if (key) {
      comment(
        key,
        `\`${safeRef(pr.baseRef)}\` is frozen for release (${issues.join(", ")}). omni-queue will not ` +
          `merge into it; retarget this PR to the next release branch to keep it queued.`
      );
    }
  }

  const parked = parkedReason(pr, ctx);
  if (labeled && parked) reasons.push(parked);

  if (inFlight) reason("in-flight", "PR is part of the candidate under test");

  if (labeled) {
    approval = approvalFor(pr, ctx, "queue");
    if (approval.reason === "label-not-by-approver") {
      reason(
        "label-not-by-approver",
        `label ${config.label} applied by ${approval.actor ?? "unknown"}`
      );
      comment(
        "not-approver",
        `The \`${config.label}\` label only counts when a maintainer applies it ` +
          `(applied by @${approval.actor ?? "unknown"}). This PR is not queued.`
      );
    } else if (approval.reason === "head-changed-after-label") {
      reason("head-changed-after-label", `no approval recorded for head ${h12}`);
      comment(
        `head-changed:${h12}`,
        `The head of this PR (${h12}) has no omni-queue approval: it changed after the ` +
          `\`${config.label}\` label (or the approval was not recorded). The label was removed; ` +
          `a maintainer must apply it again to queue the current head.`
      );
      removeQueueLabel();
    } else if (approval.reason === "approval-missing") {
      reason(
        "approval-missing",
        approval.detail ?? `approval status for head ${h12} not recorded yet`
      );
    }
  }

  if (protectedSurface && labeled) {
    // File paths are chosen by the PR author (markdown/mention/marker injection): report only
    // the count and the matching globs, which come from the trusted config.
    const count = judged.files.filter((f) => isProtectedFile(f, config.protectedPaths)).length;
    const globs = config.protectedPaths.filter((g) =>
      judged.files.some((f) => isProtectedFile(f, [g]))
    );
    const parts = count
      ? [`${count} file(s) matching ${globs.map((g) => `\`${g}\``).join(", ")}`]
      : [];
    if (manifestIncomplete) parts.push(judged.why);
    const surface = parts.join("; ");
    const hasProtected = hasLabel(pr.labels, config.protectedApprovalLabel);
    const prot = hasProtected ? approvalFor(pr, ctx, "protected") : null;
    if (!prot?.valid) {
      const why = hasProtected ? (prot.detail ?? prot.reason) : "label absent";
      reason(
        "protected-approval-missing",
        `protected surface (${surface}): ${config.protectedApprovalLabel} ${why}`
      );
      // While approve.mjs may still be recording a fresh protected label, stay silent.
      if (prot?.reason !== "approval-missing") {
        const lead = count
          ? `This PR changes protected surfaces (${surface}). `
          : "GitHub did not list every changed file of this PR, so omni-queue cannot rule out " +
            "protected surfaces. ";
        comment(
          `protected:${h12}`,
          lead +
            `A maintainer must also apply \`${config.protectedApprovalLabel}\` to the current ` +
            `head (${h12}) before omni-queue can merge it.`
        );
      }
    }
  }

  const conflict = conflictReason(pr);
  if (conflict) reason(conflict.code, conflict.detail);
  if (conflict?.dequeue) {
    comment(
      `conflict:${h12}`,
      `This PR conflicts with \`${pr.baseRef}\`, so it was removed from omni-queue. Resolve the ` +
        `conflict and ask a maintainer to apply \`${config.label}\` again.`
    );
    removeQueueLabel();
  }

  const gatesNotGreen = prGatesReason(pr, ctx);
  if (gatesNotGreen) reason(gatesNotGreen.code, gatesNotGreen.detail);

  const preflight = preflightReasonOrNone(pr, ctx, approval);
  if (preflight) {
    reason(preflight.code, preflight.detail);
    preflight.actions.forEach(act);
  }

  if (config.mode === "shadow" && ctx.state?.shadow?.processed?.[String(n)] === pr.headSha) {
    reason("shadow-processed", `head ${h12} already processed in shadow mode`);
  }

  return { eligible: reasons.length === 0, reasons, actions, approval, protectedSurface };
}

/**
 * Who can act on a labeled PR that is not eligible (waitsOn): an approver (config.approvers: a
 * label only they can apply, or a freeze only they lift) or the PR's author.
 */
export const WAIT_ACTORS = Object.freeze(["approver", "author"]);

/**
 * Reason codes whose way out is always the same actor's, or nobody's (null: the reason settles by
 * itself); the other codes are read in waitsOn.
 */
const REASON_ACTOR = Object.freeze({
  draft: "author",
  "base-mismatch": "author",
  "blocked-label": "author",
  conflicting: "author",
  "base-frozen": "approver",
  "label-not-by-approver": "approver",
  "head-changed-after-label": "approver",
  "preflight-pending": null,
  "preflight-red": "author",
});

/**
 * Reason codes that wait for a label only an approver can apply while the PR stays in the queue:
 * the ones the dashboard's approver-wait notice counts (WaitsOn.approverCodes). Not "base-frozen"
 * (the freeze is the approvers' own act) nor "head-changed-after-label" (live mode removes the
 * queue label in the same tick).
 */
const APPROVER_WAIT_CODES = Object.freeze(["label-not-by-approver", "protected-approval-missing"]);

/**
 * @typedef {object} WaitsOn  Who a labeled PR that is not eligible waits on, and since when.
 * @property {("approver"|"author")[]} who  who must act before the PR can be batched, in the
 *                                    order of WAIT_ACTORS; [] = nobody: every reason settles by
 *                                    itself (a gate still running, an approval being recorded, a
 *                                    candidate in flight, a quarantine waiting for the base)
 * @property {string|null} since      ISO: when the wait began: the time the PR was quarantined
 *                                    when it is parked, else the queue label's (the approval is
 *                                    bound to the head, so that label is always the current
 *                                    head's); null when the timeline shows no such event
 * @property {string[]} approverCodes the reasons (APPROVER_WAIT_CODES) that have held the PR
 *                                    since `since` and that an approver's label alone ends
 *                                    (approverWaitCodes); [] otherwise. The dashboard's
 *                                    approver-wait notice counts a PR by them
 */

/**
 * The actor of one reason of `pr`, or null when it settles by itself:
 *  - protected-approval-missing: an approver, unless `protectedApprovalLabel` is on the PR and
 *    approve.mjs may still be recording it (approvalFor "approval-missing": the same case
 *    evaluateEligibility stays silent about);
 *  - pr-checks-not-green: the author when a gate of config.prChecksRequired failed on the head;
 *    nobody while it is only pending or has not reported yet;
 *  - parked: an approver when the landing protected check parked it (it waits for
 *    protectedApprovalLabel on its head); otherwise the author once the head had its one retry
 *    (it stays out until the head changes), nobody before that (the retry comes when the base
 *    moves);
 *  - the codes of REASON_ACTOR; anything else (approval-missing, in-flight, shadow-processed, a
 *    code this version does not know): nobody.
 */
function reasonActor(code, pr, ctx) {
  const { config } = ctx;
  if (code === "protected-approval-missing") {
    const recording =
      hasLabel(pr.labels, config.protectedApprovalLabel) &&
      approvalFor(pr, ctx, "protected").reason === "approval-missing";
    return recording ? null : "approver";
  }
  if (code === "pr-checks-not-green") {
    const failed = (config.prChecksRequired ?? []).some(
      (name) => pr.prChecks?.[name] === "failure"
    );
    return failed ? "author" : null;
  }
  if (code === "parked") {
    const entry = ctx.state?.parked?.[String(pr.number)];
    if (entry?.reason === PROTECTED_LANDING_PARK_REASON) return "approver";
    return entry?.retried ? "author" : null;
  }
  return REASON_ACTOR[code] ?? null;
}

/**
 * WaitsOn.approverCodes of `pr`: its reasons of APPROVER_WAIT_CODES whose actor is an approver
 * (`actors`: reasonActor per code), or [] when the approver's label alone would not let the PR
 * in, or when nothing says the need is as old as the queue label:
 *  - the author must act too (`who`: a draft, a blocking label, a failed gate, a conflict, a
 *    quarantine past its retry);
 *  - its base is frozen, it is in flight, it is in quarantine (its time is the quarantine's), or
 *    this verdict asks for its queue label to go;
 *  - "approval-missing": the head has no approval of the queue label yet. That is a status still
 *    being written or a head pushed after the label (the two look the same for up to
 *    APPROVAL_STATUS_SKEW_SECONDS), and a pushed head may need protected-approved since minutes
 *    ago, not since the label. With the approval recorded, the head is the labeled one;
 *  - protected-approval-missing only because GitHub cut the file list short (no listed file is
 *    protected): one tick may see the truncation and the next may not.
 */
function approverWaitCodes(pr, verdict, ctx, codes, actors, who) {
  const has = (code) => codes.includes(code);
  const leaving = (verdict.actions ?? []).some((a) => a?.type === "removeLabel");
  const blocked = ["base-frozen", "in-flight", "parked", "approval-missing"].some(has);
  if (leaving || blocked || who.includes("author")) return [];
  const judged = protectedSurfaceFiles(pr, ctx.config);
  const listedProtected = judged.files.some((f) => isProtectedFile(f, ctx.config.protectedPaths));
  const truncatedOnly = !judged.complete && !listedProtected;
  return APPROVER_WAIT_CODES.filter(
    (code) =>
      actors.get(code) === "approver" && !(truncatedOnly && code === "protected-approval-missing")
  );
}

/**
 * Who the labeled PR `pr` waits on, from what this tick already read (its snapshot, its verdict
 * and the state): no I/O. Null for an eligible PR and for a verdict without reasons. It only
 * informs (the dashboard's queue table and approver-wait notice): no rule of
 * evaluateEligibility reads it.
 * @param {PrSnapshot} pr
 * @param {Eligibility} verdict  evaluateEligibility(pr, ctx)
 * @param {EligibilityContext} ctx
 * @returns {WaitsOn|null}
 */
export function waitsOn(pr, verdict, ctx) {
  const codes = [...new Set((verdict?.reasons ?? []).map((r) => r?.code))];
  if (verdict?.eligible || !codes.length) return null;
  const actors = new Map(codes.map((code) => [code, reasonActor(code, pr, ctx)]));
  const parked = codes.includes("parked") ? ctx.state?.parked?.[String(pr.number)] : null;
  const who = WAIT_ACTORS.filter((actor) => codes.some((code) => actors.get(code) === actor));
  return {
    who,
    since: parked?.at ?? verdict.approval?.labeledAt ?? null,
    approverCodes: approverWaitCodes(pr, verdict, ctx, codes, actors, who),
  };
}

/**
 * The lane of `pr` (contracts.QUEUE_LANES), or null: a lane label of config.lanes counts only
 * when the PR carries it and its latest `labeled` timeline event was by an approver (as the queue
 * label; a lane label binds no approval status, the normal approval still applies). A PR carrying
 * both valid lane labels is a "base-repair" PR. Without config.lanes there are no lanes.
 * @param {PrSnapshot} pr
 * @param {{config: QueueConfig}} ctx
 * @returns {"hotfix"|"base-repair"|null}
 */
export function laneOf(pr, ctx) {
  const lanes = ctx.config.lanes;
  if (!lanes) return null;
  const counts = (label) =>
    hasLabel(pr.labels, label) &&
    isApprover(ctx.config, lastLabeledEvent(pr.timeline, label)?.actor);
  if (counts(lanes.baseRepairLabel)) return "base-repair";
  if (counts(lanes.hotfixLabel)) return "hotfix";
  return null;
}

/** PrRef of an eligible candidate (the exact head that was approved). */
function prRefOf({ pr, eligibility }) {
  return {
    n: pr.number,
    head: pr.headSha,
    title: pr.title,
    author: pr.author,
    labeledAt: eligibility.approval.labeledAt,
  };
}

/**
 * The lane batch to start before the FIFO, or null: a batch of ONE PR, never a wait
 * (batch.maxWaitMinutes and the adaptive window do not apply). Among the eligible candidates in a
 * lane (laneOf), the oldest approval first (ties by PR number): a hotfix PR, else a base-repair
 * PR. With `repairOnly` (a base-red pause) only a base-repair PR. A base-repair PR whose current
 * head is in ctx.state.repairTried (it failed like the base at that head) is never picked.
 * @param {{pr: PrSnapshot, eligibility: Eligibility}[]} candidates   eligible ones only
 * @param {EligibilityContext} ctx
 * @param {{repairOnly?: boolean}} [options]
 * @returns {{batch: PrRef[], lane: "hotfix"|"base-repair"}|null}
 */
export function selectLane(candidates, ctx, { repairOnly = false } = {}) {
  if (!ctx.config.lanes) return null;
  const tried = ctx.state?.repairTried ?? {};
  const pool = (candidates ?? [])
    .filter((c) => c?.eligibility?.eligible && toMs(c.eligibility.approval?.labeledAt) !== null)
    .map((c) => ({ c, lane: laneOf(c.pr, ctx) }))
    .filter(
      ({ c, lane }) =>
        lane && !(lane === "base-repair" && tried[String(c.pr.number)] === c.pr.headSha)
    )
    .sort(
      (a, b) =>
        toMs(a.c.eligibility.approval.labeledAt) - toMs(b.c.eligibility.approval.labeledAt) ||
        a.c.pr.number - b.c.pr.number
    );
  for (const lane of repairOnly ? ["base-repair"] : ["hotfix", "base-repair"]) {
    const first = pool.find((entry) => entry.lane === lane);
    if (first) return { batch: [prRefOf(first.c)], lane };
  }
  return null;
}

const GREEN_RANK = { success: 0, pending: 1, failure: 2 };

/**
 * Pick the next batch. Order: FIFO by approval.labeledAt (ties by PR number); with
 * config.preferGreenPrChecks, PRs whose prGreenCheck is "success" come first, then
 * null/pending, then "failure" (FIFO inside each group). The batch size is ctx.batchSize (the
 * adaptive window, currentBatchWindow) or config.batch.maxSize when the context has none: it
 * takes at most that many, and waits (waiting=true, batch=[]) while fewer than that many are
 * eligible AND the oldest approval is younger than batch.maxWaitMinutes (unless ctx.noWait);
 * never returns fewer than batch.minSize.
 * @param {{pr: PrSnapshot, eligibility: Eligibility}[]} candidates   FIFO candidates
 * @param {EligibilityContext} ctx
 * @returns {{batch: PrRef[], waiting: boolean, reason: string}}
 */
export function selectBatch(candidates, ctx) {
  const { config } = ctx;
  const { maxSize, minSize, maxWaitMinutes } = config.batch;
  const size = Number.isSafeInteger(ctx.batchSize) && ctx.batchSize >= 1 ? ctx.batchSize : maxSize;
  const pool = (candidates ?? []).filter(
    (c) => c?.eligibility?.eligible && toMs(c.eligibility.approval?.labeledAt) !== null
  );
  if (pool.length === 0) return { batch: [], waiting: false, reason: "no eligible PR" };

  const fifo = [...pool].sort(
    (a, b) =>
      toMs(a.eligibility.approval.labeledAt) - toMs(b.eligibility.approval.labeledAt) ||
      a.pr.number - b.pr.number
  );
  const ordered = config.preferGreenPrChecks
    ? [...fifo].sort(
        (a, b) => (GREEN_RANK[a.pr.prGreenCheck] ?? 1) - (GREEN_RANK[b.pr.prGreenCheck] ?? 1)
      )
    : fifo;

  if (pool.length < minSize) {
    return {
      batch: [],
      waiting: true,
      reason: `${pool.length} eligible PR(s), below batch.minSize ${minSize}`,
    };
  }
  if (pool.length < size && !ctx.noWait) {
    const oldestMs = toMs(fifo[0].eligibility.approval.labeledAt);
    const nowMs = toMs(ctx.now);
    const waitedMinutes = nowMs === null ? Infinity : (nowMs - oldestMs) / 60000;
    if (waitedMinutes < maxWaitMinutes) {
      return {
        batch: [],
        waiting: true,
        reason:
          `${pool.length}/${size} eligible; oldest approval waited ` +
          `${Math.max(0, Math.floor(waitedMinutes))} of ${maxWaitMinutes} min`,
      };
    }
  }

  const batch = ordered.slice(0, size).map(prRefOf);
  return {
    batch,
    waiting: false,
    reason:
      pool.length > size
        ? `${batch.length} of ${pool.length} eligible (${
            size === maxSize ? `batch.maxSize ${maxSize}` : `batch window ${size}`
          })`
        : `${batch.length} eligible`,
  };
}
