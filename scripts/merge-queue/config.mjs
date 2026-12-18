// scripts/merge-queue/config.mjs — load and validate config/merge-queue/config.json.
//
// Zero-dependency on purpose (see contracts.mjs): the orchestrator runs without `npm ci`.
// tests/unit/merge-queue/config.test.mjs validates the same file with a Zod schema and checks
// that this validator and Zod agree on a battery of mutated configs (differential test).

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APPROVAL_CONTEXTS, SCHEMA_VERSION } from "./contracts.mjs";
import { SNAPSHOT_CONCURRENCY_MAX } from "./pool.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DEFAULT_CONFIG_PATH = join(ROOT, "config", "merge-queue", "config.json");

export const LANDING_MODES = Object.freeze(["merge-ff", "squash-api"]);
export const LANDING_ACTORS = Object.freeze(["app", "owner"]);
export const QUEUE_MODES = Object.freeze(["shadow", "live"]);
/**
 * Who performs the queue's human-visible writes (comments and label removals on pull requests,
 * the dashboard issue and its comments, comments on the base-red issue, the tree-divergence
 * issue): the App's token, or the owner's (OMNI_QUEUE_LAND_TOKEN), see voice.mjs.
 */
export const VOICES = Object.freeze(["app", "owner"]);
/**
 * `inFlightSnapshot`: what a tick with a candidate in flight reads (tick leanSnapshot): "full",
 * every labeled PR (the default), or "batch", the PRs of the candidate only.
 */
export const IN_FLIGHT_SNAPSHOTS = Object.freeze(["full", "batch"]);
/** `landing.signing`: "ssh" signs every merge commit the queue composes (compose.mjs). */
export const SIGNING_MODES = Object.freeze(["none", "ssh"]);

const CONFIG_KEYS = [
  "schemaVersion",
  "label",
  "protectedApprovalLabel",
  "approvers",
  "appSlug",
  "bases",
  "blockLabels",
  "batch",
  "landing",
  "requiredChecks",
  "advisoryChecks",
  "aggregateChecks",
  "checksTimeoutMinutes",
  "infraRetries",
  "preferGreenPrChecks",
  "prGreenCheck",
  "protectedPaths",
  "mode",
];

/** Keys that may be left out: each one has a default (applied by validateConfig). */
const OPTIONAL_CONFIG_KEYS = [
  "flakyReruns",
  "deterministicChecks",
  "confirmedRetryChecks",
  "confirmedRetryProof",
  "prChecksRequired",
  "lanes",
  "voice",
  "parkedLabel",
  "protectedSurfaceFromBase",
  "landingProtectedCheck",
  "reuse",
  "dependsOn",
  "parallel",
  "snapshotConcurrency",
  "inFlightSnapshot",
  "localConflictCheck",
  "preflight",
  "approvalClasses",
];
/** Keys of `reuse` (validation reuse, tick reuseValidation): both required when it is present. */
const REUSE_KEYS = ["enabled", "maxAgeMinutes"];
const APPROVAL_CLASS_KEYS = ["enabled", "classes", "maxPerRun"];
/** Longest age of a green verdict that `reuse.maxAgeMinutes` accepts: one day. */
export const REUSE_MAX_AGE_LIMIT_MINUTES = 24 * 60;
/**
 * Keys of the optional `preflight` block (the pre-admission, preflight.mjs): only `enabled` is
 * required when it is present, the others have the defaults of PREFLIGHT_DEFAULTS.
 */
const PREFLIGHT_KEYS = ["enabled", "checks", "maxAgeMinutes", "maxPendingMinutes", "concurrency"];
/**
 * `preflight.enabled`: off; "shadow" (the runs happen and are recorded, no eligibility changes);
 * or on.
 */
export const PREFLIGHT_ENABLED = Object.freeze([false, "shadow", true]);
/**
 * Most preflight runs at once that `preflight.concurrency` accepts: below
 * contracts.ABANDONED_LIMIT (20), so the runs of a tick that abandons every one are all cancelled.
 */
export const PREFLIGHT_CONCURRENCY_MAX = 16;
/** Longest wait for a verdict that `preflight.maxPendingMinutes` accepts: four hours. */
const PREFLIGHT_MAX_PENDING_LIMIT_MINUTES = 240;
/** What the keys of `preflight` other than `enabled` are when the block leaves them out. */
export const PREFLIGHT_DEFAULTS = Object.freeze({
  checks: Object.freeze(["Lint", "Candidate Pre-flight (static)"]),
  maxAgeMinutes: 60,
  maxPendingMinutes: 30,
  concurrency: 4,
});
const DEFAULT_VOICE = "app";
/** Label keys of `lanes` (both required when `lanes` is present). */
const LANE_KEYS = ["hotfixLabel", "baseRepairLabel"];
/** Optional key of `lanes`: the most hotfix batches in a row (left out: no cap). */
const LANE_CAP_KEY = "maxConsecutive";
/** Keys of the optional `parallel` block (left out: one candidate in flight, serial halves). */
const PARALLEL_KEYS = [
  "prefixes",
  "stacked",
  "secondSignal",
  "elimination",
  "suspectFirst",
  "rootHint",
  "stackReadMinutes",
];
/** Most candidates one chain of stacked batches holds (tick MAX_STACK_DEPTH). */
const MAX_STACKED = 4;
/** Most prefixes a parallel bisection round may hold (bisect.MAX_PARALLEL_PREFIXES). */
const MAX_PARALLEL_PREFIXES = 4;
/** Re-runs of a red candidate's failed jobs before it is classified (tick onRed): once. */
const DEFAULT_FLAKY_RERUNS = 1;
/**
 * Keys of `batch`; `adaptive`, `startSize`, `windowFloor` and `onRed` are optional (defaults:
 * false, maxSize, minSize, "halve").
 */
const BATCH_KEYS = [
  "maxSize",
  "minSize",
  "maxWaitMinutes",
  "adaptive",
  "startSize",
  "windowFloor",
  "onRed",
];
/**
 * `batch.onRed`: what a red root batch does to the adaptive window (eligibility
 * batchWindowAfterRed). The first is the default.
 */
const BATCH_ON_RED = ["halve", "step"];

const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const nonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;
const LABEL_RE = /^[^\s,][^,]{0,49}$/;
const LOGIN_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,33}$/;
const STATUS_CONTEXT_RE = /^[A-Za-z0-9._/-]{1,100}$/;
/**
 * The land status context stays in the queue's own namespace, next to the approval contexts: the
 * release ruleset requires it by name, and a name under omni-queue/ keeps it apart from the
 * contexts third parties (other Apps, workflows) report. The candidate verdict reads no commit
 * status at all (checks.mjs), so the prefix plays no part in it.
 */
const LAND_STATUS_PREFIX = "omni-queue/";
const NOREPLY_EMAIL_RE = /^[^\s@]+@users\.noreply\.github\.com$/;
const LANDING_KEYS = ["mode", "actor", "identity", "statusContext", "signing"];
const DEFAULT_LANDING_ACTOR = "app";
const DEFAULT_SIGNING = "none";
const DEFAULT_LAND_STATUS_CONTEXT = "omni-queue/land";

function stringList(value, path, errors, { min = 0, item = nonEmptyString } = {}) {
  if (!Array.isArray(value)) return errors.push(`${path}: expected array`);
  if (value.length < min) errors.push(`${path}: expected at least ${min} item(s)`);
  value.forEach((v, i) => {
    if (!item(v)) errors.push(`${path}[${i}]: invalid`);
  });
  if (new Set(value).size !== value.length) errors.push(`${path}: duplicate entries`);
}

function positiveInt(value, path, errors, { min = 1, max = Number.MAX_SAFE_INTEGER } = {}) {
  if (!Number.isSafeInteger(value) || value < min || value > max)
    errors.push(`${path}: expected integer in [${min}, ${max}]`);
}

/**
 * Validate the `landing` block, push every problem onto `errors` and return the block with its
 * defaults applied (`actor: "app"`, `statusContext: "omni-queue/land"`, `signing: "none"`), or
 * null when `raw` is not an object. The returned block is only used when `errors` stays empty.
 * `signing: "ssh"` needs `actor: "owner"`: the signed commits carry `landing.identity`, and only
 * that account can hold the key GitHub verifies them with (an App's bot user has no signing keys).
 */
function validateLanding(raw, errors) {
  if (!isRecord(raw)) {
    errors.push(`landing.mode: expected one of ${LANDING_MODES.join(", ")}`);
    return null;
  }
  for (const key of Object.keys(raw)) {
    if (!LANDING_KEYS.includes(key)) errors.push(`landing.${key}: unknown key`);
  }
  if (!LANDING_MODES.includes(raw.mode))
    errors.push(`landing.mode: expected one of ${LANDING_MODES.join(", ")}`);
  const actor = Object.hasOwn(raw, "actor") ? raw.actor : DEFAULT_LANDING_ACTOR;
  if (!LANDING_ACTORS.includes(actor))
    errors.push(`landing.actor: expected one of ${LANDING_ACTORS.join(", ")}`);
  const hasIdentity = Object.hasOwn(raw, "identity");
  if (actor === "owner" && !hasIdentity)
    errors.push("landing.identity: required when landing.actor is owner");
  if (hasIdentity && actor !== "owner")
    errors.push("landing.identity: only allowed when landing.actor is owner");
  if (hasIdentity) {
    const identity = raw.identity;
    if (!isRecord(identity)) errors.push("landing.identity: expected object");
    else {
      for (const key of Object.keys(identity)) {
        if (key !== "name" && key !== "email") errors.push(`landing.identity.${key}: unknown key`);
      }
      if (!nonEmptyString(identity.name)) errors.push("landing.identity.name: invalid");
      if (typeof identity.email !== "string" || !NOREPLY_EMAIL_RE.test(identity.email))
        errors.push("landing.identity.email: must be a @users.noreply.github.com address");
    }
  }
  const statusContext = Object.hasOwn(raw, "statusContext")
    ? raw.statusContext
    : DEFAULT_LAND_STATUS_CONTEXT;
  if (typeof statusContext !== "string" || !STATUS_CONTEXT_RE.test(statusContext))
    errors.push("landing.statusContext: invalid (expected [A-Za-z0-9._/-]{1,100})");
  else if (
    !statusContext.startsWith(LAND_STATUS_PREFIX) ||
    statusContext.length === LAND_STATUS_PREFIX.length
  )
    errors.push(`landing.statusContext: must start with ${LAND_STATUS_PREFIX}`);
  // An approval context as the land status would make a label approval a blessing.
  else if (Object.values(APPROVAL_CONTEXTS).includes(statusContext))
    errors.push("landing.statusContext: must not equal an approval context");
  const signing = Object.hasOwn(raw, "signing") ? raw.signing : DEFAULT_SIGNING;
  if (!SIGNING_MODES.includes(signing))
    errors.push(`landing.signing: expected one of ${SIGNING_MODES.join(", ")}`);
  else if (signing === "ssh" && actor !== "owner")
    errors.push(
      'landing.signing: "ssh" needs landing.actor "owner" (the signed merge commits carry ' +
        "landing.identity, whose account holds the signing key)"
    );
  return { ...raw, actor, statusContext, signing };
}

/**
 * Validate the optional `lanes` block of `raw` (the whole config), push every problem onto
 * `errors` and return it, or null when it is left out (no lanes). Both labels are label names,
 * distinct from each other and from `label`, `protectedApprovalLabel` and `blockLabels`, compared
 * case-insensitively as GitHub compares label names. `maxConsecutive` is optional (left out: no
 * cap, the key stays absent): an integer of at least 1. Absence is `raw.lanes === undefined`, so
 * the runbook's key probe (a Proxy that owns no key) still sees every key read.
 */
function validateLanes(raw, errors) {
  const lanes = raw.lanes;
  if (lanes === undefined) return null;
  if (!isRecord(lanes)) {
    errors.push("lanes: expected an object {hotfixLabel, baseRepairLabel}");
    return null;
  }
  for (const key of Object.keys(lanes)) {
    if (!LANE_KEYS.includes(key) && key !== LANE_CAP_KEY) errors.push(`lanes.${key}: unknown key`);
  }
  const cap = lanes[LANE_CAP_KEY];
  if (cap !== undefined && !(Number.isSafeInteger(cap) && cap >= 1))
    errors.push(`lanes.${LANE_CAP_KEY}: expected an integer of at least 1`);
  const valid = [];
  for (const key of LANE_KEYS) {
    const value = lanes[key];
    if (typeof value !== "string" || !LABEL_RE.test(value)) errors.push(`lanes.${key}: invalid`);
    else valid.push(key);
  }
  if (valid.length !== LANE_KEYS.length) return lanes;
  const lower = (v) => String(v).toLowerCase();
  if (lower(lanes.hotfixLabel) === lower(lanes.baseRepairLabel))
    errors.push("lanes.baseRepairLabel: must differ from lanes.hotfixLabel");
  const others = [
    raw.label,
    raw.protectedApprovalLabel,
    ...(Array.isArray(raw.blockLabels) ? raw.blockLabels : []),
  ].map(lower);
  for (const key of LANE_KEYS) {
    if (others.includes(lower(lanes[key])))
      errors.push(`lanes.${key}: must differ from label, protectedApprovalLabel and blockLabels`);
  }
  return lanes;
}

/**
 * @typedef {object} QueueConfig
 * @property {1} schemaVersion
 * @property {string} label                    queue label (shadow: "omni-queue")
 * @property {string} parkedLabel              quarantine label
 * @property {string} protectedApprovalLabel   extra label required for protected surfaces
 * @property {string[]} approvers              logins whose label application counts
 * @property {string} appSlug                  GitHub App slug; its bot is "<slug>[bot]"
 * @property {string} bases                    RegExp source matched against the PR base
 * @property {string[]} blockLabels
 * @property {{maxSize: number, minSize: number, maxWaitMinutes: number, adaptive: boolean,
 *             startSize: number, windowFloor: number, onRed: "halve"|"step"}} batch
 *                                             adaptive (optional, default
 *                                             false): the batch size is a window
 *                                             (state.batchWindow) that starts at startSize
 *                                             (optional, default maxSize), shrinks after a red root
 *                                             batch (onRed), never below windowFloor (optional, default
 *                                             minSize; from minSize to startSize), and grows by
 *                                             one after a full one lands; without it every batch
 *                                             is up to maxSize. onRed (optional, "halve" or
 *                                             "step", default "halve"): with "step" a red root
 *                                             batch takes one off the window instead of halving it
 * @property {{mode: "merge-ff"|"squash-api", actor: "app"|"owner", identity?: {name: string, email: string}, statusContext: string, signing: "none"|"ssh"}} landing
 *                                             actor "owner" lands with `identity` (a noreply address);
 *                                             statusContext is the commit status the queue publishes;
 *                                             signing (optional, default "none"): "ssh" signs every
 *                                             merge commit the queue composes (owner actor only)
 * @property {string[]} requiredChecks         check names that must be `success` on the candidate
 * @property {{enabled: boolean, maxAgeMinutes: number}} [reuse]  validation reuse (tick
 *   reuseValidation); absent or not enabled: off
 * @property {boolean} [dependsOn]  honour "Depends-On: #N" lines (depends-on.mjs); absent: off
 * @property {{enabled: false|"shadow"|true, checks: string[], maxAgeMinutes: number,
 *             maxPendingMinutes: number, concurrency: number}} [preflight]  the pre-admission
 *   (preflight.mjs): one PR composed on the base tip and tested by the jobs of `checks` before
 *   it may enter a batch; absent or `enabled: false`: off; "shadow": the runs are recorded and
 *   no eligibility changes. The other keys carry their defaults (PREFLIGHT_DEFAULTS)
 * @property {string[]} advisoryChecks         check names whose failure is tolerated
 * @property {string[]} aggregateChecks        always() gate checks that fail whenever a job they
 *                                             need fails; ignored by classify next to other failures
 * @property {number} checksTimeoutMinutes
 * @property {number} infraRetries             re-runs of the same candidate on infra failure
 * @property {0|1} flakyReruns                 optional, default 1: re-runs of a red candidate's
 *                                             failed jobs (same run) before it is classified
 * @property {string[]} deterministicChecks    optional, default [], none of them a required,
 *                                             aggregate or advisory check: checks whose
 *                                             `failure` a re-run cannot change (lint,
 *                                             typecheck, ratchets, docs, i18n): a red candidate
 *                                             with one is classified at once, without waiting
 *                                             for its other jobs or a re-run
 * @property {string[]} confirmedRetryChecks   optional, default [], same rules as
 *                                             deterministicChecks: test jobs that run their
 *                                             failed files once more in the job
 *                                             (scripts/ci/run-tests-with-retry.mjs). A failure
 *                                             of one whose log carries the verdict
 *                                             `confirmed` (every failed test failed twice) is
 *                                             classified like a deterministic one (M11)
 * @property {boolean} [confirmedRetryProof]   optional, default false: such a confirmed failure
 *                                             is also a proof like a deterministicChecks one: a
 *                                             bisection's redProof (parallel.elimination), and a
 *                                             candidate of one PR (not a lane batch) is dequeued
 *                                             without the re-run of its failed jobs. Both runs
 *                                             of the verdict shared one runner: a fault of that
 *                                             runner can blame an innocent PR
 * @property {boolean} preferGreenPrChecks
 * @property {string} prGreenCheck             PR-level check preferred when selecting a batch
 * @property {string[]} prChecksRequired       optional, default []: PR-level checks that must be
 *                                             green on a PR's head before it can enter a batch
 * @property {string[]} protectedPaths         globs (contracts.matchesGlob) of protected surfaces
 * @property {boolean} protectedSurfaceFromBase optional, default false: judge protectedPaths on
 *                                             the three-dot diff from the current base tip to
 *                                             the PR head (what landing changes) instead of the
 *                                             PR's file list; a diff GitHub cuts short or a
 *                                             failed read falls back to the file list
 * @property {boolean} [landingProtectedCheck] optional, default false: right before a green
 *                                             candidate lands, list what each PR merge commit
 *                                             changes in it (land.landingChangedPaths) and keep
 *                                             out a PR that changes a protectedPaths file without
 *                                             protectedApprovalLabel bound to the tested head
 * @property {{hotfixLabel: string, baseRepairLabel: string, maxConsecutive?: number}|null} lanes
 *                                             optional, default null
 *                                             (no lanes): the label of each lane (eligibility
 *                                             laneOf). A hotfix PR is composed alone ahead of the
 *                                             FIFO; a base-repair PR alone too, and it is the
 *                                             only thing a base-red pause processes.
 *                                             maxConsecutive (optional, default no cap): after
 *                                             that many hotfix batches in a row
 *                                             (state.laneStreak) a FIFO batch that can start goes
 *                                             before the next hotfix (tick startBatch); a base
 *                                             repair is neither held nor promoted
 * @property {{prefixes: number, stacked?: number, secondSignal?: boolean, elimination?: boolean, suspectFirst?: boolean, rootHint?: false|"shadow"|true, stackReadMinutes?: number}} [parallel] optional, absent by default (= prefixes 1): how
 *                                             many cumulative prefixes of a known-red segment
 *                                             one bisection round tests at the same time (tick
 *                                             startRound), 1 to 4; 1 = serial halves.
 *                                             stacked (optional, default 1): candidates in
 *                                             flight as one chain (tick extendStack), 1 to 4.
 *                                             secondSignal (optional, default false): a round
 *                                             marks a second culprit's range (M6b).
 *                                             elimination (optional, default false): a PR left
 *                                             alone in a red set proven by a deterministic red
 *                                             is dequeued without a run (M6c).
 *                                             suspectFirst (optional, default false): a known-red
 *                                             range of 2-3 PRs tests the PRs the suspects do not
 *                                             name first (M6c).
 *                                             stackReadMinutes (optional, default none): with
 *                                             inFlightSnapshot "batch", a tick whose chain can
 *                                             take one more link reads every labeled PR once
 *                                             that many minutes passed since the last full
 *                                             read (tick leanSnapshot), at least 1
 * @property {"shadow"|"live"} mode
 * @property {{enabled: boolean, classes: ("L0"|"L1")[], maxPerRun: number}} [approvalClasses]
 *                                             opt-in policy for CLI approve --class
 * @property {number} [snapshotConcurrency]    optional, default 4 (pool.mjs), at most 10: labeled
 *                                             PRs the tick reads at once (1 = one at a time)
 * @property {"full"|"batch"} [inFlightSnapshot] optional, default "full": with a candidate in
 *                                             flight, read every labeled PR or only the batch's
 * @property {boolean} [localConflictCheck]   optional, default false: a conflict GitHub reports
 *                                             (mergeable false / dirty) is confirmed with git
 *                                             merge-tree of the base tip and the head before
 *                                             the PR leaves the queue (tick confirmConflict), and
 *                                             it never withdraws a PR of a composed candidate
 *                                             (tick revalidate: the composition decides). Needs
 *                                             landing.mode "merge-ff"
 * @property {"app"|"owner"} voice             optional, default "app": whose token posts the queue's
 *                                             comments, removes its labels and writes its issues
 */

/**
 * An optional list of check names, `raw[key]` (default []), that lets the queue classify a red
 * candidate without the re-run of its failed jobs (deterministicChecks, confirmedRetryChecks):
 * non-empty names, no duplicate, none of them a required or aggregate check (a required check is
 * the gate a landing rests on, and an aggregate one only repeats the failure of another job:
 * neither is ever classified without its re-run) and none an advisory one (an advisory check
 * never makes a candidate red, checks.evaluateChecks, so its failure is never one the queue
 * classifies). Problems go to `errors`.
 */
function classifiedCheckList(raw, key, errors) {
  const list = Object.hasOwn(raw, key) ? raw[key] : [];
  if (!Array.isArray(list)) {
    errors.push(`${key}: expected an array of check names`);
    return list;
  }
  list.forEach((name, i) => {
    if (!nonEmptyString(name)) errors.push(`${key}[${i}]: expected a non-empty check name`);
  });
  if (new Set(list).size !== list.length) errors.push(`${key}: duplicate check names`);
  const gates = [raw.requiredChecks, raw.aggregateChecks].flatMap((names) =>
    Array.isArray(names) ? names : []
  );
  const advisory = [raw.advisoryChecks].flatMap((names) => (Array.isArray(names) ? names : []));
  list.forEach((name, i) => {
    if (gates.includes(name))
      errors.push(`${key}[${i}]: must not be a required or aggregate check`);
    if (advisory.includes(name)) errors.push(`${key}[${i}]: must not be an advisory check`);
  });
  return list;
}

/**
 * `reuse` (optional; left out or `enabled: false`: no validation is reused, every batch runs its
 * own CI): {enabled, maxAgeMinutes}, the oldest green verdict a new composition of the same base
 * and heads reuses.
 */
function validateReuse(raw, errors) {
  if (raw.reuse === undefined) return;
  if (!isRecord(raw.reuse)) {
    errors.push("reuse: expected object");
    return;
  }
  for (const key of Object.keys(raw.reuse)) {
    if (!REUSE_KEYS.includes(key)) errors.push(`reuse.${key}: unknown key`);
  }
  if (typeof raw.reuse.enabled !== "boolean") errors.push("reuse.enabled: expected boolean");
  positiveInt(raw.reuse.maxAgeMinutes, "reuse.maxAgeMinutes", errors, {
    max: REUSE_MAX_AGE_LIMIT_MINUTES,
  });
}

/** Optional CLI policy. An older engine must reject the unknown key, even when disabled. */
function validateApprovalClasses(raw, errors) {
  const block = raw.approvalClasses;
  if (block === undefined) return;
  if (!isRecord(block)) {
    errors.push("approvalClasses: expected object");
    return;
  }
  for (const key of Object.keys(block)) {
    if (!APPROVAL_CLASS_KEYS.includes(key)) errors.push(`approvalClasses.${key}: unknown key`);
  }
  if (typeof block.enabled !== "boolean") errors.push("approvalClasses.enabled: expected boolean");
  if (
    !Array.isArray(block.classes) ||
    block.classes.length === 0 ||
    [...block.classes].some((tier) => tier !== "L0" && tier !== "L1")
  ) {
    errors.push("approvalClasses.classes: expected a non-empty list of L0 or L1");
  }
  positiveInt(block.maxPerRun, "approvalClasses.maxPerRun", errors, { max: 50 });
}

/**
 * `preflight` (optional; left out or `enabled: false`: no pre-admission, a labeled PR is admitted
 * as without it): {enabled, checks?, maxAgeMinutes?, maxPendingMinutes?, concurrency?}. Every
 * problem goes to `errors`; returns the block with its defaults applied (PREFLIGHT_DEFAULTS), or
 * undefined when it is left out or is not an object.
 *  - `enabled`: required, one of PREFLIGHT_ENABLED; only `false` together with `dependsOn: true`:
 *    a preflight composes a PR alone on the base tip, so a PR that needs a "Depends-On" PR the
 *    queue would compose before it could fail its static jobs there and be read as red;
 *  - `checks`: the jobs whose verdict a preflight reads: not empty, no empty name, no duplicate,
 *    and every name one of deterministicChecks. So none is a required, aggregate or advisory
 *    check (classifiedCheckList), and its failure is one the queue already takes as proof;
 *  - `maxAgeMinutes`: how long a green verdict admits a PR once the base tip has moved, 5 to
 *    REUSE_MAX_AGE_LIMIT_MINUTES;
 *  - `maxPendingMinutes`: the longest a PR waits for a verdict before it is admitted without
 *    one, 10 to PREFLIGHT_MAX_PENDING_LIMIT_MINUTES;
 *  - `concurrency`: preflight runs at once, 1 to PREFLIGHT_CONCURRENCY_MAX.
 * Absence is `raw.preflight === undefined`, so the runbook's key probe (a Proxy that owns no key)
 * still sees every key read.
 */
function validatePreflight(raw, errors) {
  const block = raw.preflight;
  if (block === undefined) return undefined;
  if (!isRecord(block)) {
    errors.push("preflight: expected object");
    return undefined;
  }
  for (const key of Object.keys(block)) {
    if (!PREFLIGHT_KEYS.includes(key)) errors.push(`preflight.${key}: unknown key`);
  }
  if (!PREFLIGHT_ENABLED.includes(block.enabled))
    errors.push('preflight.enabled: expected false, "shadow" or true');
  else if (block.enabled !== false && Object.hasOwn(raw, "dependsOn") && raw.dependsOn === true)
    errors.push(
      "preflight.enabled: must be false while dependsOn is true " +
        "(a preflight tests a PR alone, without the PRs it depends on)"
    );
  const valueOf = (key) => (Object.hasOwn(block, key) ? block[key] : PREFLIGHT_DEFAULTS[key]);
  const checks = valueOf("checks");
  if (!Array.isArray(checks) || checks.length === 0) {
    errors.push("preflight.checks: expected a non-empty array of check names");
  } else {
    const deterministic =
      Object.hasOwn(raw, "deterministicChecks") && Array.isArray(raw.deterministicChecks)
        ? raw.deterministicChecks
        : [];
    checks.forEach((name, i) => {
      if (!nonEmptyString(name))
        errors.push(`preflight.checks[${i}]: expected a non-empty check name`);
      else if (!deterministic.includes(name))
        errors.push(
          `preflight.checks[${i}]: ${JSON.stringify(name)} must be one of deterministicChecks`
        );
    });
    if (new Set(checks).size !== checks.length)
      errors.push("preflight.checks: duplicate check names");
  }
  const maxAgeMinutes = valueOf("maxAgeMinutes");
  positiveInt(maxAgeMinutes, "preflight.maxAgeMinutes", errors, {
    min: 5,
    max: REUSE_MAX_AGE_LIMIT_MINUTES,
  });
  const maxPendingMinutes = valueOf("maxPendingMinutes");
  positiveInt(maxPendingMinutes, "preflight.maxPendingMinutes", errors, {
    min: 10,
    max: PREFLIGHT_MAX_PENDING_LIMIT_MINUTES,
  });
  const concurrency = valueOf("concurrency");
  positiveInt(concurrency, "preflight.concurrency", errors, {
    max: PREFLIGHT_CONCURRENCY_MAX,
  });
  return {
    ...block,
    checks: Array.isArray(checks) ? [...checks] : checks,
    maxAgeMinutes,
    maxPendingMinutes,
    concurrency,
  };
}

/**
 * Validate the optional `parallel` block of `raw`: `prefixes` = how many cumulative prefixes of
 * a known-red segment one bisection round tests at the same time (tick startRound), an integer
 * from 1 (serial halves, the behaviour without the block) to MAX_PARALLEL_PREFIXES. Left out,
 * the key stays absent and the tick reads 1. `stacked` (optional, default 1) = how many
 * candidates may be in flight as one chain, each composed on the one below (tick extendStack),
 * from 1 (one candidate, as today) to MAX_STACKED; live merge-ff only. `secondSignal` (optional
 * boolean, default false) = a decided round also reads its larger red prefixes: a check one of them
 * failed and the first red prefix passed marks a second culprit's range (bisect.secondSignal).
 * `elimination` (optional boolean, default false) = a PR left alone in a red set whose red was
 * deterministic and whose other PRs all landed green on that chain is dequeued without a run of
 * its own (bisect.eliminates). `suspectFirst` (optional boolean, default false) = a known-red
 * range of 2 or 3 PRs with one PR named by the suspects (M14) tests the other PRs first.
 * `rootHint` (optional, default false) records deterministic root attribution in shadow,
 * and with true tests the named PRs last. Both enabled values need rounds.
 * `stackReadMinutes` (optional integer of at least 1, no default) = with inFlightSnapshot "batch",
 * the minutes after a full read at which a tick whose chain can take one more link reads every
 * labeled PR again (tick leanSnapshot). Left out, the key stays absent and no tick does.
 */
function validateParallel(raw, errors) {
  const parallel = raw.parallel;
  if (parallel === undefined) return;
  if (!isRecord(parallel)) {
    errors.push("parallel: expected an object {prefixes, stacked?}");
    return;
  }
  for (const key of Object.keys(parallel)) {
    if (!PARALLEL_KEYS.includes(key)) errors.push(`parallel.${key}: unknown key`);
  }
  positiveInt(parallel.prefixes, "parallel.prefixes", errors, { max: MAX_PARALLEL_PREFIXES });
  if (parallel.stacked !== undefined) {
    positiveInt(parallel.stacked, "parallel.stacked", errors, { max: MAX_STACKED });
  }
  if (parallel.stackReadMinutes !== undefined) {
    positiveInt(parallel.stackReadMinutes, "parallel.stackReadMinutes", errors);
  }
  for (const key of ["secondSignal", "elimination", "suspectFirst"]) {
    if (parallel[key] !== undefined && typeof parallel[key] !== "boolean") {
      errors.push(`parallel.${key}: expected boolean`);
    }
  }
  const { rootHint } = parallel;
  if (rootHint !== undefined && ![false, "shadow", true].includes(rootHint)) {
    errors.push('parallel.rootHint: expected false, "shadow" or true');
  } else if (rootHint && !(parallel.prefixes > 1)) {
    errors.push("parallel.rootHint: requires parallel.prefixes above 1");
  }
}

/**
 * @param {unknown} raw
 * @returns {{ok: true, config: QueueConfig, errors: []} | {ok: false, config: null, errors: string[]}}
 */
export function validateConfig(raw) {
  const errors = [];
  if (!isRecord(raw)) return { ok: false, config: null, errors: ["config: expected object"] };
  for (const key of Object.keys(raw)) {
    if (!CONFIG_KEYS.includes(key) && !OPTIONAL_CONFIG_KEYS.includes(key))
      errors.push(`${key}: unknown key`);
  }
  for (const key of CONFIG_KEYS) {
    if (!Object.hasOwn(raw, key)) errors.push(`${key}: required`);
  }
  if (raw.schemaVersion !== SCHEMA_VERSION)
    errors.push(`schemaVersion: expected ${SCHEMA_VERSION}`);
  for (const key of ["label", "protectedApprovalLabel"]) {
    if (typeof raw[key] !== "string" || !LABEL_RE.test(raw[key])) errors.push(`${key}: invalid`);
  }
  if (raw.label === raw.protectedApprovalLabel)
    errors.push("protectedApprovalLabel: must differ from label");
  stringList(raw.approvers, "approvers", errors, {
    min: 1,
    item: (v) => typeof v === "string" && LOGIN_RE.test(v),
  });
  if (typeof raw.appSlug !== "string" || !SLUG_RE.test(raw.appSlug))
    errors.push("appSlug: invalid");
  if (!nonEmptyString(raw.bases)) errors.push("bases: expected RegExp source");
  else {
    try {
      new RegExp(raw.bases);
      if (!raw.bases.startsWith("^") || !raw.bases.endsWith("$"))
        errors.push("bases: must be anchored (^...$)");
    } catch {
      errors.push("bases: invalid RegExp");
    }
  }
  stringList(raw.blockLabels, "blockLabels", errors, {
    item: (v) => typeof v === "string" && LABEL_RE.test(v),
  });
  let batch = null;
  if (!isRecord(raw.batch)) errors.push("batch: expected object");
  else {
    for (const key of Object.keys(raw.batch)) {
      if (!BATCH_KEYS.includes(key)) errors.push(`batch.${key}: unknown key`);
    }
    const { maxSize, minSize } = raw.batch;
    positiveInt(maxSize, "batch.maxSize", errors, { max: 32 });
    positiveInt(minSize, "batch.minSize", errors, { max: 32 });
    positiveInt(raw.batch.maxWaitMinutes, "batch.maxWaitMinutes", errors, { min: 0, max: 1440 });
    const sizesValid = Number.isSafeInteger(minSize) && Number.isSafeInteger(maxSize);
    if (sizesValid && minSize > maxSize) errors.push("batch.minSize: must be <= batch.maxSize");
    const adaptive = Object.hasOwn(raw.batch, "adaptive") ? raw.batch.adaptive : false;
    if (typeof adaptive !== "boolean")
      errors.push("batch.adaptive: expected boolean (true = the batch size adapts)");
    // Absent, startSize is maxSize: only an explicit value can be wrong (an invalid maxSize is
    // reported once, by its own check).
    const hasStartSize = Object.hasOwn(raw.batch, "startSize");
    const startSize = hasStartSize ? raw.batch.startSize : maxSize;
    if (
      hasStartSize &&
      (!Number.isSafeInteger(startSize) ||
        (sizesValid && (startSize < minSize || startSize > maxSize)))
    )
      errors.push(
        // the sizes are only printed when valid: a malformed one may be any JSON value
        sizesValid
          ? `batch.startSize: expected an integer from batch.minSize (${minSize}) to ` +
              `batch.maxSize (${maxSize})`
          : "batch.startSize: expected an integer from batch.minSize to batch.maxSize"
      );
    // Absent, windowFloor is minSize (the window may shrink to the smallest batch). It is
    // compared with startSize only when that one is valid: an invalid startSize is reported
    // once, by its own check.
    const hasWindowFloor = Object.hasOwn(raw.batch, "windowFloor");
    const windowFloor = hasWindowFloor ? raw.batch.windowFloor : minSize;
    const startValid =
      sizesValid && Number.isSafeInteger(startSize) && startSize >= minSize && startSize <= maxSize;
    if (
      hasWindowFloor &&
      (!Number.isSafeInteger(windowFloor) ||
        (startValid && (windowFloor < minSize || windowFloor > startSize)))
    )
      errors.push(
        startValid
          ? `batch.windowFloor: expected an integer from batch.minSize (${minSize}) to ` +
              `batch.startSize (${startSize})`
          : "batch.windowFloor: expected an integer from batch.minSize to batch.startSize"
      );
    // Absent, onRed is "halve": a red root batch halves the window, as before the key existed.
    const onRed = Object.hasOwn(raw.batch, "onRed") ? raw.batch.onRed : BATCH_ON_RED[0];
    if (!BATCH_ON_RED.includes(onRed))
      errors.push(`batch.onRed: expected one of ${BATCH_ON_RED.join(", ")}`);
    batch = { ...raw.batch, adaptive, startSize, windowFloor, onRed };
  }
  const landing = validateLanding(raw.landing, errors);
  stringList(raw.requiredChecks, "requiredChecks", errors, { min: 1 });
  stringList(raw.advisoryChecks, "advisoryChecks", errors);
  if (
    Array.isArray(raw.requiredChecks) &&
    Array.isArray(raw.advisoryChecks) &&
    raw.requiredChecks.some((c) => raw.advisoryChecks.includes(c))
  )
    errors.push("advisoryChecks: must not overlap requiredChecks");
  stringList(raw.aggregateChecks, "aggregateChecks", errors);
  if (
    typeof landing?.statusContext === "string" &&
    [raw.requiredChecks, raw.aggregateChecks].some(
      (list) => Array.isArray(list) && list.includes(landing.statusContext)
    )
  )
    errors.push("landing.statusContext: must not equal a required or aggregate check");
  positiveInt(raw.checksTimeoutMinutes, "checksTimeoutMinutes", errors, { min: 10, max: 1440 });
  positiveInt(raw.infraRetries, "infraRetries", errors, { min: 0, max: 5 });
  const flakyReruns = Object.hasOwn(raw, "flakyReruns") ? raw.flakyReruns : DEFAULT_FLAKY_RERUNS;
  if (flakyReruns !== 0 && flakyReruns !== 1)
    errors.push("flakyReruns: expected 0 (off) or 1 (re-run a red candidate's failed jobs once)");
  const deterministicChecks = classifiedCheckList(raw, "deterministicChecks", errors);
  const confirmedRetryChecks = classifiedCheckList(raw, "confirmedRetryChecks", errors);
  // Left out = false (a confirmed retry is no proof), and the key stays absent from the config.
  if (Object.hasOwn(raw, "confirmedRetryProof") && typeof raw.confirmedRetryProof !== "boolean")
    errors.push("confirmedRetryProof: expected boolean");
  if (typeof raw.preferGreenPrChecks !== "boolean")
    errors.push("preferGreenPrChecks: expected boolean");
  if (!nonEmptyString(raw.prGreenCheck)) errors.push("prGreenCheck: invalid");
  const prChecksRequired = Object.hasOwn(raw, "prChecksRequired") ? raw.prChecksRequired : [];
  if (!Array.isArray(prChecksRequired))
    errors.push("prChecksRequired: expected an array of check names");
  else {
    prChecksRequired.forEach((name, i) => {
      if (!nonEmptyString(name))
        errors.push(`prChecksRequired[${i}]: expected a non-empty check name`);
    });
    if (new Set(prChecksRequired).size !== prChecksRequired.length)
      errors.push("prChecksRequired: duplicate check names");
  }
  stringList(raw.protectedPaths, "protectedPaths", errors, { min: 1 });
  // Left out = false (the PR's file list), and the key stays absent from the config.
  if (
    Object.hasOwn(raw, "protectedSurfaceFromBase") &&
    typeof raw.protectedSurfaceFromBase !== "boolean"
  )
    errors.push("protectedSurfaceFromBase: expected boolean");
  // Left out = false (no landing-time check), and the key stays absent from the config.
  if (Object.hasOwn(raw, "landingProtectedCheck") && typeof raw.landingProtectedCheck !== "boolean")
    errors.push("landingProtectedCheck: expected boolean");
  const lanes = validateLanes(raw, errors);
  validateParallel(raw, errors);
  if (raw.parallel?.elimination === true && landing?.mode !== "merge-ff") {
    errors.push('parallel.elimination: needs landing.mode "merge-ff"');
  }
  const parkedLabel = raw.parkedLabel === undefined ? "omni-queue-parked" : raw.parkedLabel;
  if (typeof parkedLabel !== "string" || !LABEL_RE.test(parkedLabel)) {
    errors.push("parkedLabel: invalid");
  } else {
    const otherLabels = [
      raw.label,
      raw.protectedApprovalLabel,
      ...(Array.isArray(raw.blockLabels) ? raw.blockLabels : []),
      lanes?.hotfixLabel,
      lanes?.baseRepairLabel,
    ];
    if (
      otherLabels.some(
        (label) => typeof label === "string" && label.toLowerCase() === parkedLabel.toLowerCase()
      )
    ) {
      errors.push(
        "parkedLabel: must differ from label, protectedApprovalLabel, blockLabels and lane labels"
      );
    }
  }
  if (!QUEUE_MODES.includes(raw.mode))
    errors.push(`mode: expected one of ${QUEUE_MODES.join(", ")}`);
  validateReuse(raw, errors);
  validateApprovalClasses(raw, errors);
  const preflight = validatePreflight(raw, errors);
  if (Object.hasOwn(raw, "dependsOn") && typeof raw.dependsOn !== "boolean") {
    errors.push("dependsOn: expected boolean");
  }
  // Left out = pool.SNAPSHOT_CONCURRENCY_DEFAULT (tick readSnapshots); 1 reads one PR at a time.
  if (Object.hasOwn(raw, "snapshotConcurrency")) {
    positiveInt(raw.snapshotConcurrency, "snapshotConcurrency", errors, {
      max: SNAPSHOT_CONCURRENCY_MAX,
    });
  }
  // Left out = "full" (tick leanSnapshot): every labeled PR is read on every tick.
  if (
    Object.hasOwn(raw, "inFlightSnapshot") &&
    !IN_FLIGHT_SNAPSHOTS.includes(raw.inFlightSnapshot)
  ) {
    errors.push(`inFlightSnapshot: expected one of ${IN_FLIGHT_SNAPSHOTS.join(", ")}`);
  }
  // Left out = false: GitHub's mergeability decides. squash-api lands through GitHub's own merge,
  // which refuses a PR it reports as conflicting, so only merge-ff can rely on the local check.
  if (Object.hasOwn(raw, "localConflictCheck")) {
    if (typeof raw.localConflictCheck !== "boolean") {
      errors.push("localConflictCheck: expected boolean");
    } else if (raw.localConflictCheck && landing?.mode !== "merge-ff") {
      errors.push('localConflictCheck: needs landing.mode "merge-ff"');
    }
  }
  const voice = Object.hasOwn(raw, "voice") ? raw.voice : DEFAULT_VOICE;
  if (!VOICES.includes(voice)) errors.push(`voice: expected one of ${VOICES.join(", ")}`);
  return errors.length
    ? { ok: false, config: null, errors }
    : {
        ok: true,
        config: /** @type {QueueConfig} */ ({
          ...raw,
          batch,
          landing,
          flakyReruns,
          deterministicChecks,
          confirmedRetryChecks,
          prChecksRequired,
          lanes,
          voice,
          parkedLabel,
          // Left out = no pre-admission, and the key stays absent from the config.
          ...(preflight ? { preflight } : {}),
        }),
        errors: [],
      };
}

/** Read + validate; throws with every error listed when the file is invalid. */
export function loadConfig(path = DEFAULT_CONFIG_PATH) {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  const result = validateConfig(raw);
  if (!result.ok)
    throw new Error(`invalid omni-queue config ${path}:\n- ${result.errors.join("\n- ")}`);
  return Object.freeze(result.config);
}

/** True when `base` is a queue-managed base branch. */
export function isManagedBase(config, base) {
  return new RegExp(config.bases).test(String(base ?? ""));
}
