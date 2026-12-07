// scripts/merge-queue/dashboard.mjs — WP4. Plan §3.6: the per-base dashboard issue.
//
// One issue per base: title contracts.dashboardTitle(base), label contracts.DASHBOARD_LABEL.
// Body regenerated each tick: ordered queue, in-flight candidate (run link), pause banner,
// last 20 history events, metrics.
//
// Every attacker-influenced string (PR titles, event details, eligibility details) goes through
// escapeMarkdown: no markdown links, no HTML, no table breaks, no @mentions, no autolinks.
// Authors are printed without "@" so a dashboard refresh never notifies anyone.
//
// Clock-dependent text lives on ONE footer line (VOLATILE_LINE_RE) that upsertDashboard ignores
// when comparing, so an unchanged queue costs no PATCH (and no edit-history entry) per tick. The
// one exception is the Health section's heartbeat line (heartbeatLine): it names the hour of the
// tick, so a queue whose ticks complete edits its dashboard once per hour, and a dashboard whose
// heartbeat stopped moving says that no tick has completed since. The body is capped at
// MAX_BODY_CHARS (GitHub rejects issue bodies over 65 536 characters).
//
// The pre-admission (config.preflight): one line in the In flight section (preflightLine) and one
// in Metrics, both read from the state and both absent while it is off.
//
// Health (assessHealth): a pure verdict on whether the queue is making progress — ok, idle,
// waiting or stalled — with stable reason lines (absolute times, never a relative age). The tick
// raises one queue-stalled event and one comment (stalledComment) per stalled episode.

import { decideRound } from "./bisect.mjs";
import {
  DASHBOARD_LABEL,
  QUEUE_LANES,
  dashboardTitle,
  isPreflightId,
  isSha,
  resumeBlockers,
} from "./contracts.mjs";
import { currentBatchWindow } from "./eligibility.mjs";

/**
 * @typedef {import("./contracts.mjs").QueueState} QueueState
 * @typedef {import("./contracts.mjs").HistoryEvent} HistoryEvent
 * @typedef {import("./config.mjs").QueueConfig} QueueConfig
 */

/**
 * @typedef {object} QueueEntry
 * @property {number} number
 * @property {string} title
 * @property {string} author
 * @property {boolean} eligible
 * @property {{code: string, detail: string}[]} reasons
 * @property {string|null} labeledAt
 * @property {import("./eligibility.mjs").WaitsOn|null} [waitsOn]  who a PR that is not eligible
 *   waits on and since when (eligibility.waitsOn; the tick sets it): the queue table prints it
 *   and the approver-wait notice of the Health section reads it. Absent or null: neither does
 */

export const RECENT_EVENTS = 20;
export const MAX_BODY_CHARS = 60_000;
/** Queue section of a dashboard written by main()'s failure path (queue null). */
export const QUEUE_NOT_READ_TEXT =
  "_The labeled PRs were not read: a tick that failed wrote this dashboard. The next tick that " +
  "completes lists them._";
/**
 * Queue section of a tick that read only the PRs in flight (renderDashboard queueKept), when no
 * dashboard issue holds a queue table to keep (upsertDashboard keepQueue).
 */
export const QUEUE_KEPT_TEXT =
  "_Not read by this tick (a candidate is in flight): the next tick that composes a batch lists " +
  "the labeled PRs._";
/** The only line of the body that changes with the clock / run; ignored by upsertDashboard. */
export const VOLATILE_LINE_RE = /^<sub>Last change: [^\n]*<\/sub>$/gm;
const SERVER_URL = "https://github.com";
const REPOSITORY_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const SAFE_URL_RE = /^https:\/\/[^\s()<>[\]"'`|\\]+$/;

// ───────────────────────────── escaping ─────────────────────────────

/**
 * Make an untrusted string inert inside GitHub-flavored markdown (inline text or table cell):
 * one line, HTML-escaped, markdown punctuation backslash-escaped, `|` escaped for tables,
 * mentions and autolinks broken with a zero-width space entity.
 */
export function escapeMarkdown(text, max = 200) {
  let flat = String(text ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (flat.length > max) flat = `${flat.slice(0, max - 3)}...`;
  return flat
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/[\\`*_{}[\]()#+!|~-]/g, (ch) => `\\${ch}`)
    .replace(/@/g, "@&#8203;")
    .replace(/:\/\//g, ":&#8203;//")
    .replace(/www\./gi, (m) => `${m.slice(0, 3)}&#8203;.`);
}

/** A GitHub login rendered as plain text (no mention). */
function login(name) {
  const clean = String(name ?? "").replace(/[^A-Za-z0-9_[\]-]/g, "");
  return clean ? escapeMarkdown(clean, 60) : "?";
}

const short = (sha) => (isSha(sha) ? sha.slice(0, 12) : "?");
const code = (text) => `\`${String(text ?? "").replace(/`/g, "'")}\``;

/** "2026-11-13T10:05:09.123Z" → "2026-11-13 10:05Z"; anything else → "—". */
export function formatTime(iso) {
  const t = Date.parse(iso ?? "");
  if (Number.isNaN(t)) return "—";
  return `${new Date(t).toISOString().slice(0, 16).replace("T", " ")}Z`;
}

/** Whole minutes between two ISO instants, or null. */
function minutesBetween(fromIso, toIso) {
  const a = Date.parse(fromIso ?? "");
  const b = Date.parse(toIso ?? "");
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return (b - a) / 60_000;
}

export function formatDuration(minutes) {
  if (minutes === null || minutes === undefined || !Number.isFinite(minutes)) return "—";
  const m = Math.max(0, Math.round(minutes));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
}

// ───────────────────────────── metrics ─────────────────────────────

const round1 = (x) => Math.round(x * 10) / 10;

/** Nearest-rank percentile of a non-empty numeric list. */
function percentile(sorted, p) {
  const rank = Math.ceil((p / 100) * sorted.length);
  return sorted[Math.min(sorted.length, Math.max(1, rank)) - 1];
}

function median(sorted) {
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * The candidate the dashboard and the health check read as in flight: state.inFlight, or, while
 * a parallel bisection round runs (state.round), the round as one candidate (its smallest prefix,
 * holding the round's whole segment and started when the round started).
 * @param {QueueState|null} state
 */
export function flightOf(state) {
  if (state?.inFlight) return state.inFlight;
  const round = state?.round;
  const first = round?.probes?.[0];
  if (!first) return null;
  return {
    batchId: first.batchId,
    kind: "batch",
    candidateRef: first.candidateRef,
    candidateSha: first.candidateSha,
    baseSha: first.baseSha,
    treeSha: first.treeSha ?? null,
    prs: round.segment,
    stage: "testing",
    startedAt: round.startedAt,
    attempts: 0,
    bisect: round.bisect ?? null,
  };
}

const PROBE_STATUSES = Object.freeze(["testing", "green", "red"]);

/**
 * What a parallel round (state.round), a chain of stacked candidates (state.stack) and the
 * candidates abandoned but not cancelled yet (state.abandoned) look like to `status` and the
 * dashboard. Read-only: nothing here changes what the tick does.
 *  - round: null without one; otherwise its red batch of origin (the batch-started and
 *    checks-red events of round.rootBatchId, when the history still holds them), each prefix
 *    (status "abandoned" when state.abandoned names its candidate ref) and the decision
 *    bisect.decideRound reads from the verdicts so far ({decided: false, waiting}: the prefixes
 *    the decision still waits for, smallest first);
 *  - stack: the links above state.inFlight, in order (position 1 = the link right above it);
 *  - abandoned: state.abandoned as stored.
 * @param {QueueState|null} state
 */
export function parallelView(state) {
  const gone = new Set((state?.abandoned ?? []).map((a) => a?.candidateRef).filter(Boolean));
  const statusOf = (c) => {
    if (gone.has(c?.candidateRef)) return "abandoned";
    return PROBE_STATUSES.includes(c?.status) ? c.status : "testing";
  };
  const history = Array.isArray(state?.history) ? state.history : [];
  const round = state?.round;
  let view = null;
  if (round && Array.isArray(round.probes)) {
    const rootId = round.rootBatchId;
    const started = history.findLast((e) => e?.type === "batch-started" && e.batchId === rootId);
    const red = history.findLast((e) => e?.type === "checks-red" && e.batchId === rootId);
    const of = Array.isArray(round.segment) ? round.segment.length : 0;
    const probes = [...round.probes]
      .sort((a, b) => (Number(a?.size) || 0) - (Number(b?.size) || 0))
      .map((p) => ({
        batchId: p.batchId,
        size: Number(p.size) || 0,
        of,
        prs: Array.isArray(p.prs) ? p.prs : [],
        candidateRef: p.candidateRef,
        candidateSha: p.candidateSha,
        baseSha: p.baseSha,
        startedAt: p.startedAt,
        status: statusOf(p),
      }));
    // An abandoned prefix gives no verdict: decideRound would read it as green.
    const verdicts = probes
      .filter((p) => p.status !== "abandoned")
      .map((p) => ({ size: p.size, status: p.status }));
    const decided = decideRound(verdicts, of);
    const firstRed = probes.find((p) => p.status === "red")?.size ?? Number.POSITIVE_INFINITY;
    const decision = decided.decided
      ? decided
      : {
          decided: false,
          waiting: probes
            .filter((p) => p.status === "testing" && p.size < firstRed)
            .map((p) => p.batchId),
        };
    view = {
      rootBatchId: rootId,
      root: {
        batchId: rootId,
        prs: Array.isArray(started?.prs) ? started.prs : null,
        candidateSha: red?.sha ?? started?.sha ?? null,
        redAt: red?.at ?? null,
        failed: (Array.isArray(red?.failedChecks) ? red.failedChecks : [])
          .map((c) => c?.name)
          .filter((name) => typeof name === "string" && name),
      },
      segment: Array.isArray(round.segment) ? round.segment : [],
      bisect: round.bisect ?? null,
      startedAt: round.startedAt,
      probes,
      decision,
    };
  }
  const stack = (Array.isArray(state?.stack) ? state.stack : []).map((l, i) => ({
    position: i + 1,
    batchId: l.batchId,
    prs: Array.isArray(l.prs) ? l.prs : [],
    candidateRef: l.candidateRef,
    candidateSha: l.candidateSha,
    baseSha: l.baseSha,
    startedAt: l.startedAt,
    lane: l.lane ?? null,
    status: statusOf(l),
  }));
  const abandoned = Array.isArray(state?.abandoned) ? state.abandoned : [];
  return { round: view, stack, abandoned };
}

/**
 * One line for the decision of round view `r` (parallelView): pending (and the prefixes it waits
 * for), or the green prefix that lands first and the range that holds the culprit.
 */
export function roundDecisionText(r) {
  const d = r.decision;
  if (!d.decided) {
    const waiting = d.waiting.length ? d.waiting.join(", ") : "the next tick";
    return `pending, waiting for ${waiting}`;
  }
  const lands = d.green > 0 ? `prefix ${d.green} green, lands first` : "no prefix green";
  const range = d.red - d.green === 1 ? `PR ${d.red}` : `PRs ${d.green + 1}-${d.red}`;
  return `${lands}; the culprit is within ${range} of ${r.segment.length}`;
}

/** PR number → labeledAt known from the in-flight candidate (and its bisection / parked red). */
function knownApprovals(state) {
  const map = new Map();
  const add = (prs) => {
    for (const pr of prs ?? []) if (pr?.labeledAt) map.set(pr.n, pr.labeledAt);
  };
  const f = flightOf(state);
  if (f) {
    add(f.prs);
    for (const seg of f.bisect?.segments ?? []) add(seg);
    add(f.pendingRed?.prs);
    for (const link of state?.stack ?? []) add(link.prs);
    for (const seg of f.pendingRed?.bisect?.segments ?? []) add(seg);
  }
  return map;
}

/**
 * Metrics from the history window: PRs landed, CI runs per merged PR (state.counters.ciRuns /
 * landedPrs), red batches, bisections, median and p90 minutes from approval (labeledAt) to
 * landed (from "landed" events joined with the PRs' labeledAt recorded in batch events).
 *
 * Join rule: a history event may carry `labeledAt: {"<pr>": ISO}` (written on "batch-started");
 * the latest value seen BEFORE a "landed" event wins. PRs of the current in-flight candidate
 * fill the gaps, then the labeled queue entries (in shadow mode nothing lands, so the PRs keep
 * their label and their approval time is known there). In shadow mode (no "landed" event in
 * the window) "would-land" events are used and `labelToMergeBasis` says so.
 * @param {QueueState} state
 * @param {string} now ISO
 * @param {{queue?: {number: number, labeledAt: string|null}[]}} [extra]
 * @returns {{landedPrs: number, ciRunsPerMergedPr: number|null, redBatches: number,
 *            bisections: number, medianLabelToMergeMinutes: number|null,
 *            p90LabelToMergeMinutes: number|null, labelToMergeBasis: "landed"|"would-land"}}
 */
export function computeMetrics(state, now, extra = {}) {
  void now; // the window is the persisted history; no clock-dependent metric
  const counters = state?.counters ?? {};
  const landedPrs = counters.landedPrs ?? 0;
  const history = Array.isArray(state?.history) ? state.history : [];
  const shadowOnly =
    !history.some((e) => e.type === "landed") && history.some((e) => e.type === "would-land");
  const landType = shadowOnly ? "would-land" : "landed";
  const fallback = knownApprovals(state);
  for (const entry of extra.queue ?? []) {
    if (entry?.labeledAt && !fallback.has(entry.number))
      fallback.set(entry.number, entry.labeledAt);
  }
  const seen = new Map();
  const durations = [];
  for (const event of history) {
    if (event.labeledAt && typeof event.labeledAt === "object") {
      for (const [pr, at] of Object.entries(event.labeledAt)) {
        if (typeof at === "string") seen.set(Number(pr), at);
      }
    }
    if (event.type !== landType) continue;
    for (const pr of event.prs ?? []) {
      const minutes = minutesBetween(seen.get(pr) ?? fallback.get(pr), event.at);
      if (minutes !== null && minutes >= 0) durations.push(minutes);
    }
  }
  durations.sort((a, b) => a - b);
  return {
    landedPrs,
    ciRunsPerMergedPr: landedPrs > 0 ? round1((counters.ciRuns ?? 0) / landedPrs) : null,
    redBatches: counters.redBatches ?? 0,
    bisections: counters.bisections ?? 0,
    medianLabelToMergeMinutes: durations.length ? round1(median(durations)) : null,
    p90LabelToMergeMinutes: durations.length ? round1(percentile(durations, 90)) : null,
    labelToMergeBasis: landType,
  };
}

// ───────────────────────────── health ─────────────────────────────

/** A base paused for longer than this is stalled (a manual pause too: it may be forgotten). */
export const STALL_PAUSED_MINUTES = 120;
/**
 * Pause reasons that are a stall at once, from the first tick (no STALL_PAUSED_MINUTES wait):
 * a landing that cannot go on, a full withdrawal list, or a tree divergence.
 */
export const STALL_AT_ONCE_PAUSE_REASONS = Object.freeze(["error", "tree-divergence"]);
/** A candidate in flight for longer than config.checksTimeoutMinutes + this is stalled. */
export const STALL_INFLIGHT_GRACE_MINUTES = 60;
/** Eligible PRs with nothing started for longer than batch.maxWaitMinutes + this: stalled. */
export const STALL_WAITING_GRACE_MINUTES = 30;
/** This many failed ticks in a row (state.failedTicks) mean ticks are failing: stalled. */
export const STALL_ERROR_STREAK = 3;
/** Words of rule 4's reason line: tick.trackStall knows an episode opened by failed ticks by them. */
export const FAILED_TICKS_REASON = "ticks in a row failed";
/**
 * This many landings in a row of a base that ended without a verdict (state.landingsWithoutVerdict),
 * none landed in between: stalled. The same number as tick.LANDING_ATTEMPTS_LIMIT, which bounds the
 * attempts of ONE candidate; this rule covers a base that keeps moving, where every new candidate
 * starts its own count (a test pins that the two are equal).
 */
export const STALL_LANDINGS_WITHOUT_VERDICT = 3;
/**
 * A stored land-status withdrawal (either list) whose first refusal (`since`) is older than this
 * many minutes: stalled. GitHub has refused to write `failure` on that commit for this long, so
 * the App's `success` may still let it into the base.
 */
export const STALL_WITHDRAWAL_MINUTES = 60;

/**
 * A labeled PR that has waited for an approver's label for longer than this many minutes is named
 * in the Health section (approverWaitNotice). A notice, never a stall: the queue does not wait
 * for such a PR, so the verdict, its episodes, events and comments do not know about it.
 */
export const APPROVER_WAIT_NOTICE_MINUTES = 120;
/** Most PRs the approver-wait notice names; the others are counted ("and N more"). */
const APPROVER_WAIT_LISTED = 10;

/** Events that are not the queue doing something (the eligible-wait rule skips them). */
const NOT_ACTIVITY = new Set(["error", "queue-stalled"]);

const isoAt = (ms) => new Date(ms).toISOString();

/** "2026-11-13T10:42:31Z" → "2026-11-13 10:00Z" (the hour of an instant); anything else → "—". */
function formatHour(iso) {
  const t = Date.parse(iso ?? "");
  if (Number.isNaN(t)) return "—";
  return `${new Date(t).toISOString().slice(0, 13).replace("T", " ")}:00Z`;
}

/**
 * The Health section's heartbeat line: the hour of `now`. Stable within the hour, so an idle
 * queue edits its dashboard at most once per hour, and a stale hour means no tick completed.
 */
export function heartbeatLine(now) {
  return `Heartbeat: ticks completing as of ${formatHour(now)}`;
}

/**
 * Rule 5 of assessHealth: the stored land-status withdrawals whose `since` is more than
 * STALL_WITHDRAWAL_MINUTES old (`over`: assessHealth's limit test). Null when none is; else the
 * stall, from the oldest such entry, with a reason that names how many entries each list holds
 * and the oldest commit (short SHA) and its batch.
 */
function staleWithdrawals(state, over) {
  const lists = ["landWithdrawals", "landWithdrawalsOverflow"].map((field) =>
    Array.isArray(state?.[field]) ? state[field] : []
  );
  let oldest = null;
  for (const w of lists.flat()) {
    const t = over(w?.since, STALL_WITHDRAWAL_MINUTES);
    if (t !== null && (oldest === null || t < oldest.t)) oldest = { t, w };
  }
  if (oldest === null) return null;
  const [main, overflow] = lists.map((list) => list.length);
  return {
    kind: "withdrawal",
    t: oldest.t,
    reason:
      `stored land-status withdrawals not written for more than ${STALL_WITHDRAWAL_MINUTES} min ` +
      `(${main} in \`landWithdrawals\`, ${overflow} in \`landWithdrawalsOverflow\`): the oldest, ` +
      `${code(short(oldest.w.sha))} of batch ${code(oldest.w.batchId)}, refused since ` +
      `${formatTime(oldest.w.since)}`,
  };
}

/**
 * The approver-wait notice: the labeled PRs of `queue` that are not eligible and have waited for
 * an approver's label (QueueEntry.waitsOn.approverCodes, from eligibility.waitsOn) for more than
 * APPROVER_WAIT_NOTICE_MINUTES (exclusive, as every limit here), counted from waitsOn.since. Null
 * when there is none (or no queue: main()'s failure path); else ONE line for all of them that
 * names each PR, its reason codes and since when (oldest first, at most APPROVER_WAIT_LISTED) and
 * says what it is not. Absolute times only, so the line is the same from one tick to the next.
 */
function approverWaitNotice(queue, now) {
  const nowMs = Date.parse(now ?? "");
  const limitMs = APPROVER_WAIT_NOTICE_MINUTES * 60_000;
  const waiting = [];
  for (const e of Array.isArray(queue) ? queue : []) {
    const listed = e?.eligible ? null : e?.waitsOn?.approverCodes;
    const codes = Array.isArray(listed) ? listed.filter((c) => typeof c === "string") : [];
    const t = codes.length ? Date.parse(e.waitsOn.since ?? "") : Number.NaN;
    if (nowMs - t > limitMs) waiting.push({ n: Number(e.number), codes, t });
  }
  if (!waiting.length) return null;
  waiting.sort((a, b) => a.t - b.t || a.n - b.n);
  const named = waiting
    .slice(0, APPROVER_WAIT_LISTED)
    .map((w) => `#${w.n} (${w.codes.map(code).join(", ")}) since ${formatTime(isoAt(w.t))}`);
  const more = waiting.length - named.length;
  const rest = more ? `; and ${more} more` : "";
  return (
    `${waiting.length} labeled PR(s) waiting on an approver for more than ` +
    `${APPROVER_WAIT_NOTICE_MINUTES} min: ${named.join("; ")}${rest} ` +
    "(not a stall: the queue does not wait for them)"
  );
}

/**
 * Is the queue of a base making progress? Pure: reads only its input. A rule's limit is
 * exclusive (120 minutes paused is not stalled, 121 is). Stalled when any of:
 *  1. paused for more than STALL_PAUSED_MINUTES (since: the pause's `since`); a pause whose
 *     reason is in STALL_AT_ONCE_PAUSE_REASONS (`error`, `tree-divergence`) at once, from the
 *     first tick, its reason in the line;
 *  2. a candidate in flight for more than config.checksTimeoutMinutes +
 *     STALL_INFLIGHT_GRACE_MINUTES (since: its `startedAt`, or the end of its release-freeze hold
 *     when later: inFlight.freezeHold.endedAt). A batch the tick holds for a release freeze (an
 *     open inFlight.freezeHold) is waiting, not stalled, while the hold lasts;
 *  3. eligible PRs, nothing in flight and no pause for more than batch.maxWaitMinutes +
 *     STALL_WAITING_GRACE_MINUTES (since: the oldest eligible approval, or the queue's last
 *     activity when later: the newest event that is not an error or a queue-stalled event).
 *     Needs `queue`; with a null queue (main()'s failure path) it is not read;
 *  4. STALL_ERROR_STREAK ticks in a row or more threw (state.failedTicks, counted by main()'s
 *     failure path and deleted by a tick that completes; since: state.failedSince). The history
 *     is not read: completed ticks append `error` events too (a landing pause, a candidate gone
 *     from origin), and an idle tick that completes appends nothing;
 *  5. a stored land-status withdrawal (state.landWithdrawals or state.landWithdrawalsOverflow)
 *     first refused more than STALL_WITHDRAWAL_MINUTES ago (since: the oldest such entry's
 *     `since`; staleWithdrawals);
 *  6. STALL_LANDINGS_WITHOUT_VERDICT landings in a row or more ended without a verdict and none
 *     landed since (state.landingsWithoutVerdict, counted by the tick before each blessing;
 *     since: its `since`): a landing that keeps failing on a base that keeps moving.
 * `since` = the earliest `since` of the rules that hold (normalized ISO): stable from one tick to
 * the next while the same conditions hold, so it keys one alert per episode.
 * Not stalled: "waiting" when paused, when a batch is held for a release freeze, when eligible
 * PRs wait with nothing in flight, or when labeled PRs wait only for their preflight verdict
 * (config.preflight: the reason "preflight-pending" alone; the tick bounds that wait, and no rule
 * above counts it); "ok" with a candidate in flight; "idle" otherwise. A base-red pause with a
 * base-repair candidate in flight is waiting until rule 1 says otherwise.
 * Elapsed times are fractional minutes here (a limit holds from its first millisecond over); the
 * watchdog and the CLI's STALE floor to whole minutes, as they print them.
 * @param {{state: QueueState, queue: QueueEntry[]|null, config: QueueConfig, now: string}} input
 * @returns {{status: "ok"|"idle"|"waiting"|"stalled", reasons: string[], since: string|null}}
 */
export function assessHealth(input) {
  const { status, reasons, since } = assessHealthDetail(input);
  return { status, reasons, since };
}

/**
 * assessHealth with, for a stalled verdict, `causes`: one {kind, since} per rule that holds, in the
 * order of `reasons`. `kind` names the rule, stably whatever its line says: `paused:<reason>`,
 * `in-flight`, `waiting`, `failed-ticks`, `withdrawal`, `landings`; `since` is that rule's own
 * start. tick.trackStall compares an open episode's kinds with these (a new cause, a new
 * episode). Other verdicts carry `causes: []`.
 * Every verdict also carries `notices`: lines the Health section prints after the verdict's own
 * and that are no part of it (the approver-wait notice, approverWaitNotice). A notice never
 * changes `status`, `reasons`, `since` or `causes`: tick.trackStall, the stalled episode and its
 * comment do not know about it.
 * @param {{state: QueueState, queue: QueueEntry[]|null, config: QueueConfig, now: string}} input
 * @returns {{status: "ok"|"idle"|"waiting"|"stalled", reasons: string[], since: string|null,
 *            causes: {kind: string, since: string}[], notices: string[]}}
 */
export function assessHealthDetail(input) {
  const notice = approverWaitNotice(input.queue, input.now);
  return { ...healthVerdict(input), notices: notice ? [notice] : [] };
}

/** The verdict of assessHealthDetail: the rules of assessHealth, without the notices. */
function healthVerdict({ state, queue, config, now }) {
  const nowMs = Date.parse(now ?? "");
  const stalls = [];
  const elapsed = (iso) => {
    const t = Date.parse(iso ?? "");
    return Number.isNaN(t) || Number.isNaN(nowMs) ? null : { t, minutes: (nowMs - t) / 60_000 };
  };
  const over = (iso, limit) => {
    const e = elapsed(iso);
    return e !== null && e.minutes > limit ? e.t : null;
  };

  const p = state?.paused ?? null;
  const pausedText = p
    ? p.reason === "manual"
      ? `paused manually since ${formatTime(p.since)}`
      : `paused (reason ${code(p.reason)}) since ${formatTime(p.since)}`
    : "";
  if (p && STALL_AT_ONCE_PAUSE_REASONS.includes(p.reason)) {
    const e = elapsed(p.since);
    if (e !== null) {
      stalls.push({
        kind: `paused:${p.reason}`,
        t: e.t,
        reason: p.auto
          ? `${pausedText}: waiting for the ${code(p.auto.probe)} probe`
          : `${pausedText}: a pause for this reason does not lift by itself`,
      });
    }
  } else if (p) {
    const t = over(p.since, STALL_PAUSED_MINUTES);
    if (t !== null) {
      const tail =
        p.reason === "manual" ? ": a manual pause lasts until someone resumes the queue" : "";
      stalls.push({
        kind: `paused:${p.reason}`,
        t,
        reason: `${pausedText}, for more than ${STALL_PAUSED_MINUTES} min${tail}`,
      });
    }
  }

  const f = flightOf(state);
  const hold = f?.freezeHold ?? null;
  const held = Boolean(hold) && hold.endedAt === undefined;
  const heldText = held
    ? `batch ${code(f.batchId)} held by a release freeze since ${formatTime(hold.since)}: it ` +
      "waits for the freeze to lift"
    : "";
  if (f && !held) {
    const limit = (Number(config?.checksTimeoutMinutes) || 0) + STALL_INFLIGHT_GRACE_MINUTES;
    // After a release-freeze hold the clock starts again when the hold ended.
    const started = Date.parse(f.startedAt ?? "");
    const ended = Date.parse(hold?.endedAt ?? "");
    const afterHold = !Number.isNaN(ended) && (Number.isNaN(started) || ended > started);
    const t = over(afterHold ? hold.endedAt : f.startedAt, limit);
    if (t !== null) {
      const what = f.kind === "base-check" ? "base check" : "batch";
      const heldUntil = afterHold
        ? `, held by a release freeze until ${formatTime(hold.endedAt)}, then`
        : ",";
      stalls.push({
        kind: "in-flight",
        t,
        reason:
          `${what} ${code(f.batchId)} in flight since ${formatTime(f.startedAt)}${heldUntil} ` +
          `for more than ${limit} min (checksTimeoutMinutes + ${STALL_INFLIGHT_GRACE_MINUTES})`,
      });
    }
  }

  const eligible = Array.isArray(queue) ? queue.filter((e) => e?.eligible) : [];
  let waitingSince = null;
  if (!p && !f && eligible.length) {
    const times = eligible
      .map((e) => Date.parse(e.labeledAt ?? ""))
      .filter((t) => !Number.isNaN(t));
    const activity = (state?.history ?? [])
      .filter((e) => !NOT_ACTIVITY.has(e?.type))
      .map((e) => Date.parse(e.at ?? ""))
      .filter((t) => !Number.isNaN(t));
    const oldest = times.length ? Math.min(...times) : null;
    const last = activity.length ? Math.max(...activity) : null;
    const start = oldest === null ? last : last === null ? oldest : Math.max(oldest, last);
    if (start !== null) {
      waitingSince = isoAt(start);
      const limit = (Number(config?.batch?.maxWaitMinutes) || 0) + STALL_WAITING_GRACE_MINUTES;
      if (over(waitingSince, limit) !== null) {
        stalls.push({
          kind: "waiting",
          t: start,
          reason:
            `eligible PRs waiting with nothing in flight since ${formatTime(waitingSince)}, for ` +
            `more than ${limit} min (batch.maxWaitMinutes + ${STALL_WAITING_GRACE_MINUTES})`,
        });
      }
    }
  }

  const withdrawals = staleWithdrawals(state, over);
  if (withdrawals) stalls.push(withdrawals);

  const failed = state?.failedTicks;
  if (Number.isSafeInteger(failed) && failed >= STALL_ERROR_STREAK && !Number.isNaN(nowMs)) {
    const first = Date.parse(state.failedSince ?? "");
    const t = Number.isNaN(first) ? nowMs : first;
    stalls.push({
      kind: "failed-ticks",
      t,
      reason:
        `${failed} ${FAILED_TICKS_REASON}, the first at ${formatTime(isoAt(t))}: ` +
        "ticks are failing",
    });
  }

  const run = state?.landingsWithoutVerdict;
  if (
    Number.isSafeInteger(run?.count) &&
    run.count >= STALL_LANDINGS_WITHOUT_VERDICT &&
    !Number.isNaN(nowMs)
  ) {
    const first = Date.parse(run.since ?? "");
    const t = Number.isNaN(first) ? nowMs : first;
    stalls.push({
      kind: "landings",
      t,
      reason:
        `${run.count} landings in a row ended without a verdict, the first at ` +
        `${formatTime(isoAt(t))}, none landed since: the landing keeps failing`,
    });
  }

  if (stalls.length) {
    return {
      status: "stalled",
      reasons: stalls.map((s) => s.reason),
      since: isoAt(Math.min(...stalls.map((s) => s.t))),
      causes: stalls.map((s) => ({ kind: s.kind, since: isoAt(s.t) })),
    };
  }
  if (p) {
    const repair =
      p.reason === "base-red" && f?.lane === "base-repair"
        ? `; base-repair candidate ${code(f.batchId)} in flight`
        : "";
    const reasons = [`${pausedText}${repair}`, ...(held ? [heldText] : [])];
    return { status: "waiting", reasons, since: null, causes: [] };
  }
  if (held) return { status: "waiting", reasons: [heldText], since: null, causes: [] };
  if (f) return { status: "ok", reasons: [], since: null, causes: [] };
  if (eligible.length) {
    const since = waitingSince ? ` since ${formatTime(waitingSince)}` : "";
    return {
      status: "waiting",
      reasons: [`eligible PRs waiting with nothing in flight${since}`],
      since: null,
      causes: [],
    };
  }
  const pending = Array.isArray(queue) ? queue.filter(waitsOnPreflight).length : 0;
  if (pending) {
    return {
      status: "waiting",
      reasons: [
        `${pending} labeled PR(s) waiting for a preflight verdict with nothing in flight: ` +
          "nobody needs to act",
      ],
      since: null,
      causes: [],
    };
  }
  return { status: "idle", reasons: [], since: null, causes: [] };
}

/**
 * True for a labeled PR (QueueEntry) that only the pre-admission holds: it is not eligible and
 * "preflight-pending" is its one reason code (eligibility.preflightReason). A PR another rule
 * holds too waits on that rule.
 */
function waitsOnPreflight(entry) {
  const codes = (entry?.reasons ?? []).map((reason) => reason?.code);
  return !entry?.eligible && codes.length > 0 && codes.every((c) => c === "preflight-pending");
}

/** Heartbeat line of a dashboard written by main()'s failure path (no tick completed it). */
export const NO_HEARTBEAT_LINE = "Heartbeat: none: a tick that failed wrote this dashboard";

/**
 * The Health section (lines, ending with a blank one). `completed` = rendered by a tick that
 * reached its end (the heartbeat line); false for main()'s failure path (NO_HEARTBEAT_LINE).
 * The notices of assessHealthDetail come after the verdict's lines, whatever the status.
 */
function renderHealth(health, now, completed) {
  const since = health.since ? ` since ${formatTime(health.since)}` : "";
  return [
    "### Health",
    "",
    `Status: **${health.status}**${since}`,
    ...health.reasons.map((r) => `- ${r}`),
    ...(health.notices ?? []).map((n) => `- ${n}`),
    "",
    completed ? heartbeatLine(now) : NO_HEARTBEAT_LINE,
    "",
  ];
}

const LOGIN_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;

/**
 * The one comment a stalled episode posts on the dashboard issue (key `stalled:<since>`): it
 * mentions the approvers (config.approvers, valid logins only), so they are notified once per
 * episode, and lists the episode's reasons.
 * @param {{base: string, stalled: {since: string, reasons: string[]}, config: QueueConfig}} input
 * @returns {string}
 */
export function stalledComment({ base, stalled, config }) {
  const mentions = (config?.approvers ?? [])
    .filter((a) => LOGIN_RE.test(String(a)))
    .map((a) => `@${a}`)
    .join(" ");
  return [
    `🚨 **The omni-queue of ${code(base)} has stalled** since ${formatTime(stalled.since)}.`,
    "",
    `${mentions ? `${mentions}: ` : ""}the queue has stopped making progress:`,
    "",
    ...(stalled.reasons ?? []).map((r) => `- ${r}`),
    "",
    "The dashboard above shows the queue, the pause banner and the recent events; " +
      `\`npm run queue -- status --base ${base}\` prints the same locally. This alert is posted ` +
      "once per episode: the next one comes only after the queue recovers and stalls again.",
  ].join("\n");
}

// ───────────────────────────── rendering ─────────────────────────────

function links(repository) {
  const ok = REPOSITORY_RE.test(String(repository ?? ""));
  const root = ok ? `${SERVER_URL}/${repository}` : null;
  return {
    pr: (n) => `#${Number(n)}`,
    commit: (sha) =>
      root && isSha(sha) ? `[${code(short(sha))}](${root}/commit/${sha})` : code(short(sha)),
    checks: (sha) => (root && isSha(sha) ? ` · [checks](${root}/commit/${sha}/checks)` : ""),
  };
}

const safeUrl = (url) => (typeof url === "string" && SAFE_URL_RE.test(url) ? url : null);

function prList(prs, link) {
  return (prs ?? [])
    .map((pr) => `${link.pr(pr.n)} ${escapeMarkdown(pr.title, 80)} (${login(pr.author)})`)
    .join("; ");
}

/**
 * The number of stored land-status withdrawals of each list (tick retryWithdrawals), or null when
 * both are empty. Counts only, nothing relative: the body stays stable between ticks.
 */
function withdrawalCounts(state) {
  const main = Array.isArray(state?.landWithdrawals) ? state.landWithdrawals.length : 0;
  const overflow = Array.isArray(state?.landWithdrawalsOverflow)
    ? state.landWithdrawalsOverflow.length
    : 0;
  if (!main && !overflow) return null;
  return (
    `Stored land-status withdrawals (retried on every tick): ${main} in \`landWithdrawals\`, ` +
    `${overflow} in \`landWithdrawalsOverflow\`.`
  );
}

/**
 * One line per base repair the lane stopped composing (state.repairInfraDrops: under the base-red
 * pause, its head dropped for infrastructure config.infraRetries + 1 times on the base tip the
 * pause names, as tick.stoppedRepair decides),, or []. Absolute values only.
 */
function stoppedRepairLines(state, config) {
  const paused = state?.paused;
  const drops = state?.repairInfraDrops;
  if (paused?.reason !== "base-red" || !drops || typeof drops !== "object") return [];
  const limit = (Number.isSafeInteger(config?.infraRetries) ? config.infraRetries : 0) + 1;
  return Object.entries(drops)
    .filter(([, e]) => e?.baseSha === paused.baseSha && Number(e?.drops) >= limit)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(
      ([n, e]) =>
        `Base repair #${Number(n)} stopped: its CI failed for infrastructure ${Number(e.drops)} ` +
        `times on base ${code(short(e.baseSha))} (head ${code(short(e.head))}); the lane tries it ` +
        "again when its head or the base moves."
    );
}

/**
 * The pause banner. `blockers` = the overflow entries that make a resume refused
 * (contracts.resumeBlockers, the rule the tick enforces): the resume line then says to wait.
 */
function renderPause(paused, blockers = 0) {
  const parts = [
    `> ⏸️ **Queue paused** — reason ${code(paused.reason)} since ${formatTime(paused.since)}.`,
  ];
  if (paused.detail) parts.push(`> ${escapeMarkdown(paused.detail, 300)}`);
  const extra = [];
  if (isSha(paused.baseSha)) extra.push(`base tip when paused ${code(short(paused.baseSha))}`);
  if (Number.isSafeInteger(paused.issue)) extra.push(`issue #${paused.issue}`);
  if (extra.length) parts.push(`> ${extra.join(" · ")}`);
  if (paused.auto) {
    parts.push(
      `> auto-resumes: ${code(paused.auto.probe)}; next check ${formatTime(paused.auto.nextProbeAt)}.`
    );
  }
  if (paused.reason === "base-red") {
    parts.push("> Resumes automatically when the base tip moves.");
  } else if (blockers) {
    parts.push(
      "> A resume is refused while `landWithdrawalsOverflow` holds entries " +
        `(${blockers} now): wait until the ticks write them, then \`npm run queue -- resume <base>\`.`
    );
  } else {
    parts.push(
      paused.auto
        ? "> To resume manually, use `npm run queue -- resume <base>`."
        : "> Resume with `npm run queue -- resume <base>` once the cause is fixed."
    );
  }
  return parts.join("\n");
}

/**
 * M14: the suspects of the newest checks-red event of bisection `b` (of its root batch or of a
 * segment, known by the batch-started events that name that root), on one line; null when that
 * event names nobody or carries no suspects. A PR that landed already in this bisection (a green
 * segment) is left out of it. A hint (tick.attachSuspects): nothing acts on it.
 * Every value is escaped and PRs are printed as numbers: the line notifies nobody.
 */
function suspectsLine(b, history, link) {
  const root = b?.rootBatchId;
  if (!root || !Array.isArray(history)) return null;
  const batches = new Set([root]);
  for (const e of history) {
    if (e?.type === "batch-started" && e.root === root && e.batchId) batches.add(e.batchId);
  }
  const red = history.findLast((e) => e?.type === "checks-red" && batches.has(e.batchId));
  const landed = new Set((b.landed ?? []).map(Number));
  const open = (n) => Number.isSafeInteger(n) && n > 0 && !landed.has(n);
  const named = (Array.isArray(red?.suspects) ? red.suspects : [])
    .map((s) => ({ ...s, prs: (Array.isArray(s?.prs) ? s.prs : []).filter(open) }))
    .filter((s) => s.prs.length);
  if (!named.length) return null;
  const parts = named.map((s) => {
    const evidence = s.evidence ? `: ${escapeMarkdown(s.evidence, 120)}` : "";
    return (
      `${s.prs.map((n) => link.pr(n)).join(", ")} (rule ${escapeMarkdown(s.rule, 20)}${evidence}) ` +
      `in ${escapeMarkdown(s.job, 80)}`
    );
  });
  return `- Suspects: ${parts.join("; ")}`;
}

/** The PRs named by the applied hint for the bisection currently running. */
function rootHintLine(bisect, link) {
  const hint = bisect?.rootHint;
  return hint?.applied
    ? `- Root hint: ${hint.named.map((n) => link.pr(n)).join(", ")} named`
    : null;
}

function renderInFlight(f, link, history, rootHintOn) {
  if (!f) return ["_Nothing in flight._"];
  // Absolute start time only: a relative age would change the body on every tick.
  // The lane of a lane batch (contracts.QUEUE_LANES); any other value is not printed.
  const lane = QUEUE_LANES.includes(f.lane) ? `lane ${code(f.lane)}, ` : "";
  const lines = [
    `- **${f.kind === "base-check" ? "Base check" : "Batch"}** ${code(f.batchId)} — ${lane}stage ` +
      `${code(f.stage)}, started ${formatTime(f.startedAt)}, ` +
      `infra retries ${Number(f.attempts) || 0}`,
    `- Candidate ${link.commit(f.candidateSha)}${link.checks(f.candidateSha)} on ref ` +
      `${code(f.candidateRef)}`,
    `- Base ${link.commit(f.baseSha)}`,
  ];
  if (f.prs?.length) {
    lines.push(`- PRs in merge order (${f.prs.length}): ${prList(f.prs, link)}`);
  }
  if (f.pendingRed) {
    const pr = f.pendingRed;
    lines.push(
      `- Red batch ${code(pr.batchId)} (${link.commit(pr.candidateSha)}) parked while the bare ` +
        `base is tested: ${prList(pr.prs, link)}`
    );
  }
  const b = f.bisect;
  if (b) {
    lines.push(
      "",
      `**Bisection** of ${code(b.rootBatchId)} — ${Number(b.steps) || 0} step(s) so far`
    );
    (b.segments ?? []).forEach((seg, i) => {
      const prs = seg.map((pr) => link.pr(pr.n)).join(", ") || "—";
      lines.push(`${i + 1}. ${prs}${i === 0 ? " ← under test" : ""}`);
    });
    if (b.culprits?.length) {
      lines.push(`- Culprits: ${b.culprits.map((pr) => link.pr(pr.n)).join(", ")}`);
    }
    if (b.landed?.length)
      lines.push(`- Landed so far: ${b.landed.map((n) => link.pr(n)).join(", ")}`);
    const hint = rootHintOn && rootHintLine(b, link);
    if (hint) lines.push(hint);
    const suspects = suspectsLine(b, history, link);
    if (suspects) lines.push(suspects);
  }
  return lines;
}

const ROUND_HEADER = [
  "| Prefix | Batch | PRs | Candidate | Status |",
  "| --- | --- | --- | --- | --- |",
];

/** In-flight lines of parallel round view `r` (parallelView): its red batch, prefixes, decision. */
function renderRound(r, link, history, rootHintOn) {
  const root = r.root;
  const failed = root.failed.length
    ? `, failed: ${root.failed.map((name) => escapeMarkdown(name, 80)).join(", ")}`
    : "";
  const redAt = root.redAt ? `, red at ${formatTime(root.redAt)}` : "";
  const rootPrs = root.prs ? ` (${root.prs.length} PRs)` : "";
  const lines = [
    `- **Parallel round** of red batch ${code(r.rootBatchId)} — ${r.probes.length} prefix(es) ` +
      `of ${r.segment.length} PRs tested at once, started ${formatTime(r.startedAt)}`,
  ];
  if (root.candidateSha) {
    lines.push(
      `- Red batch ${code(root.batchId)}${rootPrs}: candidate ${link.commit(root.candidateSha)}` +
        `${link.checks(root.candidateSha)}${redAt}${failed}`
    );
  }
  lines.push(
    `- Set narrowed (${r.segment.length}): ${prList(r.segment, link)}`,
    "",
    ...ROUND_HEADER
  );
  for (const p of r.probes) {
    const prs = p.prs.map((pr) => link.pr(pr.n)).join(", ") || "—";
    lines.push(
      `| ${p.size} of ${p.of} | ${code(p.batchId)} | ${prs} | ` +
        `${link.commit(p.candidateSha)}${link.checks(p.candidateSha)} | ${code(p.status)} |`
    );
  }
  lines.push("", `- Decision: ${roundDecisionText(r)}`);
  const b = r.bisect;
  if (b?.culprits?.length) {
    lines.push(`- Culprits: ${b.culprits.map((pr) => link.pr(pr.n)).join(", ")}`);
  }
  if (b?.landed?.length)
    lines.push(`- Landed so far: ${b.landed.map((n) => link.pr(n)).join(", ")}`);
  const hint = rootHintOn && rootHintLine(b, link);
  if (hint) lines.push(hint);
  const suspects = suspectsLine(b, history, link);
  if (suspects) lines.push(suspects);
  return lines;
}

/** Lines of the chain above the candidate in flight (parallelView stack), none without one. */
function renderStack(stack, link) {
  if (!stack.length) return [];
  const lines = ["", `**Stacked above** — ${stack.length} link(s), each composed on the one below`];
  for (const l of stack) {
    const lane = l.lane === "hotfix" ? `lane ${code(l.lane)}, ` : "";
    lines.push(
      `${l.position}. Batch ${code(l.batchId)} — ${lane}${code(l.status)}, candidate ` +
        `${link.commit(l.candidateSha)}${link.checks(l.candidateSha)} on ` +
        `${link.commit(l.baseSha)}: ${prList(l.prs, link)}`
    );
  }
  return lines;
}

/** Lines of the candidates abandoned whose runs a later tick cancels, none without one. */
function renderAbandoned(abandoned, link) {
  if (!abandoned.length) return [];
  return [
    "",
    `**Abandoned**, runs cancelled by a later tick (${abandoned.length}):`,
    ...abandoned.map(
      (a) => `- ${code(a.batchId)} ${link.commit(a.candidateSha)}: ${escapeMarkdown(a.why, 120)}`
    ),
  ];
}

/**
 * The In flight section: the candidate in flight (renderInFlight), or the parallel round when one
 * runs instead, then the chain above it and the abandoned candidates. Without a round, a chain or
 * an abandoned candidate, exactly renderInFlight(flightOf(state)).
 */
function renderInFlightSection(state, link, rootHintOn) {
  const view = parallelView(state);
  const history = state?.history;
  const main =
    !state?.inFlight && view.round
      ? renderRound(view.round, link, history, rootHintOn)
      : renderInFlight(flightOf(state), link, history, rootHintOn);
  return [...main, ...renderStack(view.stack, link), ...renderAbandoned(view.abandoned, link)];
}

/**
 * config.preflight.enabled while the pre-admission is not off: `true` or "shadow". Null when it
 * is off (no block, or `enabled: false`): the dashboard and the CLI then print nothing of it.
 * @param {QueueConfig} config
 * @returns {true|"shadow"|null}
 */
export function preflightMode(config) {
  const enabled = config?.preflight?.enabled;
  return enabled === true || enabled === "shadow" ? enabled : null;
}

/** Most `testing` entries preflightLine names (config.preflight.concurrency is at most 16). */
const PREFLIGHT_NAMED = 16;

/**
 * The Preflight line of the In flight section, and of `queue status`: the entries of
 * state.preflight that are `testing` (PR and preflight id, by PR number: only those have a ref
 * and a run) and how many are `queued`. Null while the pre-admission is off. Plain text: PR
 * numbers and ids the queue made (an id that is no preflight id is not printed).
 * @param {QueueState|null} state
 * @param {QueueConfig} config
 * @returns {string|null}
 */
export function preflightLine(state, config) {
  if (preflightMode(config) === null) return null;
  const stored = state?.preflight;
  const entries = Object.entries(stored && typeof stored === "object" ? stored : {});
  const testing = entries
    .filter(([, entry]) => entry?.status === "testing")
    .sort(([a], [b]) => Number(a) - Number(b));
  const queued = entries.filter(([, entry]) => entry?.status === "queued").length;
  const named = testing
    .slice(0, PREFLIGHT_NAMED)
    .map(([n, e]) => `#${Number(n)}${isPreflightId(e.batchId) ? ` ${e.batchId}` : ""}`);
  const more = testing.length - named.length;
  const list = named.length ? ` (${named.join(", ")}${more ? `, and ${more} more` : ""})` : "";
  return `Preflight: ${testing.length} testing${list} · ${queued} queued`;
}

/**
 * The Preflight line of the Metrics section, from the counters of state.preflightStats: null
 * while the pre-admission is off or before anything was counted. "run" is `started`.
 */
function preflightMetricsLine(state, config) {
  const mode = preflightMode(config);
  const stats = state?.preflightStats;
  if (mode === null || !stats || typeof stats !== "object") return null;
  const count = (key) => (Number.isSafeInteger(stats[key]) ? stats[key] : 0);
  const since = Date.parse(stats.since ?? "");
  const day = Number.isNaN(since) ? "?" : new Date(since).toISOString().slice(0, 10);
  return (
    `Preflight${mode === "shadow" ? " (shadow)" : ""} since ${day}: ${count("started")} run · ` +
    `${count("green")} green · ${count("red")} red · ${count("infra")} infra · ` +
    `${count("falseRed")} false red · ${count("caught")} caught · ${count("missed")} missed`
  );
}

const rootHintLabel = (mode) => (mode === "shadow" ? "Root hint (shadow)" : "Root hint");

function rootHintPeriodTag(stats) {
  const since = Date.parse(stats?.since ?? "");
  return Number.isFinite(since)
    ? `<!-- omni-queue root hint since ${new Date(since).toISOString()} -->`
    : "";
}

/** The dashboard's current period, including the exact start even after a lost state save. */
export function hasRootHintPeriod(body, stats) {
  const line = `\n${rootHintLabel(stats.mode)} since ${formatTime(stats.since).slice(0, 10)}: `;
  if (!body.includes(line)) return false;
  return (
    !body.includes("\n<!-- omni-queue root hint since ") || body.includes(rootHintPeriodTag(stats))
  );
}

/** Root attribution counters for the configured mode. */
function rootHintMetricsLine(state, config) {
  const mode = config?.parallel?.rootHint;
  if (!mode) return null;
  const stats = state?.rootHintStats;
  const since = stats ? ` since ${formatTime(stats.since).slice(0, 10)}` : "";
  return (
    `${rootHintLabel(mode)}${since}: ${stats?.reds ?? 0} red · ` +
    `${stats?.hinted ?? 0} hinted · ${stats?.culpritNamed ?? 0} culprits named · ` +
    `${stats?.culpritUnnamed ?? 0} not named · ${stats?.namedLanded ?? 0} named landed`
  );
}

/** Eligible first (FIFO by approval), then ineligible by PR number. */
export function orderQueue(queue) {
  const t = (e) => {
    const ms = Date.parse(e.labeledAt ?? "");
    return Number.isNaN(ms) ? Number.POSITIVE_INFINITY : ms;
  };
  return [...(queue ?? [])].sort((a, b) => {
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    if (a.eligible) return t(a) - t(b) || a.number - b.number;
    return a.number - b.number;
  });
}

const WAIT_ACTOR_TEXT = Object.freeze({ approver: "an approver", author: "the author" });

/**
 * The start of the Status cell of a PR that is not eligible, before its reasons: who must act and
 * since when (QueueEntry.waitsOn), in fixed words (never a login: the dashboard notifies nobody).
 * Empty for an entry without waitsOn.
 */
function waitsOnText(waitsOn) {
  if (!waitsOn || !Array.isArray(waitsOn.who)) return "";
  const who = Object.keys(WAIT_ACTOR_TEXT)
    .filter((actor) => waitsOn.who.includes(actor))
    .map((actor) => WAIT_ACTOR_TEXT[actor]);
  const needs = who.length ? `needs ${who.join(" and ")}` : "waits, nobody needs to act";
  const since = Number.isNaN(Date.parse(waitsOn.since ?? ""))
    ? ""
    : `, since ${formatTime(waitsOn.since)}`;
  return `${needs}${since}: `;
}

const QUEUE_HEADER = ["| # | PR | Author | Approved | Status |", "| --- | --- | --- | --- | --- |"];
const EVENTS_HEADER = [
  "| Time (UTC) | Event | Batch | PRs | Detail |",
  "| --- | --- | --- | --- | --- |",
];

/** Table rows of the ordered queue (no header). */
function renderQueueRows(queue, link) {
  const lines = [];
  orderQueue(queue).forEach((e, i) => {
    const status = e.eligible
      ? "✅ eligible"
      : `⛔ ${waitsOnText(e.waitsOn)}${(e.reasons ?? [])
          .map((r) => `${code(r.code)}${r.detail ? ` ${escapeMarkdown(r.detail, 120)}` : ""}`)
          .join("; ")}`;
    lines.push(
      `| ${i + 1} | ${link.pr(e.number)} ${escapeMarkdown(e.title, 100)} | ${login(e.author)} | ` +
        `${formatTime(e.labeledAt)} | ${status} |`
    );
  });
  return lines;
}

/** Most characters of an event's detail in a row of the event table. */
const EVENT_DETAIL_CHARS = 160;
/** Most characters of the check names advisoryMarker adds to a row. */
const ADVISORY_MARKER_CHARS = 120;

/**
 * The failed advisory checks of event `e` (its `advisoryFailures` field, each name once), to
 * follow a detail the row had to cut: the tick names them at the END of the detail
 * ("…; advisory failure ignored: a, b"), so the cut takes them first. "" when the event has none.
 */
function advisoryMarker(e) {
  const failed = Array.isArray(e.advisoryFailures) ? e.advisoryFailures : [];
  const names = [...new Set(failed.map((check) => String(check?.name ?? "")))].filter(Boolean);
  if (!names.length) return "";
  return ` · advisory failed: ${escapeMarkdown(names.join(", "), ADVISORY_MARKER_CHARS)}`;
}

/** Table rows of the last RECENT_EVENTS events, newest first (no header). */
function renderEventRows(history, link) {
  const recent = (history ?? []).slice(-RECENT_EVENTS).reverse();
  const lines = [];
  for (const e of recent) {
    const url = safeUrl(e.url);
    const sha = isSha(e.sha) ? ` ${code(short(e.sha))}` : "";
    const shown = escapeMarkdown(e.detail ?? "", EVENT_DETAIL_CHARS);
    const cut = shown !== escapeMarkdown(e.detail ?? "", Number.MAX_SAFE_INTEGER);
    const text = `${shown}${cut ? advisoryMarker(e) : ""}`;
    const detail = `${text}${sha}${url ? ` [link](${url})` : ""}`;
    lines.push(
      `| ${formatTime(e.at)} | ${code(e.type)} | ${e.batchId ? code(e.batchId) : "—"} | ` +
        `${(e.prs ?? []).map((n) => link.pr(n)).join(", ") || "—"} | ${detail.trim() || "—"} |`
    );
  }
  return lines;
}

function renderMetrics(m, shadow) {
  const value = (v) => (v === null || v === undefined ? "—" : String(v));
  // Nothing merges in shadow mode, so "per merged PR" has no denominator yet.
  const ciRuns =
    m.ciRunsPerMergedPr === null && shadow ? "n/a (shadow)" : value(m.ciRunsPerMergedPr);
  const target = m.labelToMergeBasis === "would-land" ? "would-land" : "merge";
  return [
    "| Metric | Value |",
    "| --- | --- |",
    `| PRs landed | ${m.landedPrs} |`,
    `| CI runs per merged PR | ${ciRuns} |`,
    `| Red batches | ${m.redBatches} |`,
    `| Bisections | ${m.bisections} |`,
    `| Approval → ${target}, median | ${formatDuration(m.medianLabelToMergeMinutes)} |`,
    `| Approval → ${target}, p90 | ${formatDuration(m.p90LabelToMergeMinutes)} |`,
  ];
}

/** Drop rows from the end until `excess` characters are saved; returns the kept count. */
function keepRows(rows, keep, excess) {
  let saved = 0;
  let n = keep;
  while (n > 0 && saved < excess) {
    n -= 1;
    saved += rows[n].length + 1;
  }
  return n;
}

/**
 * The batch size: "batch window W (max M), <rule> after a red root batch" with config.batch.adaptive
 * (W = the size of the next root batch, eligibility.currentBatchWindow; the rule is "one less"
 * with config.batch.onRed "step", else "halved"), else "batch ≤ M".
 */
function batchLine(config, state) {
  const max = config?.batch?.maxSize;
  if (!Number.isSafeInteger(max)) return "batch ≤ ?";
  if (!config.batch.adaptive) return `batch ≤ ${max}`;
  const rule = config.batch.onRed === "step" ? "one less" : "halved";
  return `batch window ${currentBatchWindow(config, state)} (max ${max}), ${rule} after a red root batch`;
}

/**
 * Markdown body. Deterministic for a given input (no clock reads besides `now`). Escapes PR
 * titles (attacker-controlled) so they cannot inject markdown links, mentions or HTML.
 * @param {{base: string, state: QueueState, queue: QueueEntry[]|null, config: QueueConfig,
 *          now: string, runUrl: string|null, repository?: string}} input
 *   repository = "owner/repo", used to build PR / commit-checks links (plain text when absent);
 *   queue = null: the labeled PRs were not read (main()'s failure path creates a missing
 *   dashboard so the stalled alert has an issue to go to): the Queue section says so
 * @returns {string}
 */
export function renderDashboard(input) {
  const { base, state, queue, config, now, repository } = input;
  const runUrl = safeUrl(input.runUrl);
  const link = links(repository);
  const shadow = config?.mode !== "live";
  const queueRead = queue !== null;
  // A tick that completed without reading the labeled PRs (tick leanSnapshot): upsertDashboard
  // puts the queue table of the current body back in place of QUEUE_KEPT_TEXT.
  const queueKept = !queueRead && input.queueKept === true;
  const unreadText = queueKept ? QUEUE_KEPT_TEXT : QUEUE_NOT_READ_TEXT;
  const entries = queue ?? [];
  const eligible = entries.filter((e) => e.eligible).length;
  const queueRows = renderQueueRows(entries, link);
  const eventRows = renderEventRows(state?.history, link);
  const metrics = renderMetrics(computeMetrics(state, now, { queue: entries }), shadow);
  // The pre-admission (config.preflight): both lines are absent while it is off.
  const preflight = preflightLine(state, config);
  const preflightMetrics = preflightMetricsLine(state, config);
  const rootHintMetrics = rootHintMetricsLine(state, config);
  // Rendered with the queue = by a tick that reached its end (the heartbeat line); without it,
  // by main()'s failure path.
  const health = renderHealth(
    assessHealthDetail({ state, queue, config, now }),
    now,
    queueRead || queueKept
  );

  const table = (header, rows, shown, empty, noun) => {
    if (!rows.length) return [empty];
    const out = [...header, ...rows.slice(0, shown)];
    if (shown < rows.length) out.push("", `_… ${rows.length - shown} more ${noun} not shown._`);
    return out;
  };
  const build = (nQueue, nEvents) => {
    const out = [
      `## 🚦 omni-queue — ${code(base)}`,
      "",
      shadow
        ? "**Mode: shadow** — candidates are composed and tested, nothing lands (would-land only)."
        : "**Mode: live** — green candidates land on the base.",
      "",
      `Landing ${code(config?.landing?.mode ?? "?")} · ${batchLine(config, state)} · ` +
        `label ${code(config?.label ?? "?")}`,
      "",
      ...health,
    ];
    if (state?.paused) out.push(renderPause(state.paused, resumeBlockers(state)), "");
    const withdrawals = withdrawalCounts(state);
    if (withdrawals) out.push(withdrawals, "");
    const stopped = stoppedRepairLines(state, config);
    if (stopped.length) out.push(...stopped, "");
    out.push(
      "### In flight",
      "",
      ...renderInFlightSection(state, link, config?.parallel?.rootHint === true),
      ""
    );
    if (preflight) out.push(preflight, "");
    out.push(
      ...(queueRead
        ? [
            `### Queue (${entries.length} labeled, ${eligible} eligible)`,
            "",
            ...table(QUEUE_HEADER, queueRows, nQueue, "_No PR carries the queue label._", "PR(s)"),
          ]
        : ["### Queue", "", unreadText]),
      ""
    );
    out.push(
      `### Recent events (last ${RECENT_EVENTS})`,
      "",
      ...table(EVENTS_HEADER, eventRows, nEvents, "_No events yet._", "event(s)"),
      ""
    );
    out.push("### Metrics", "", ...metrics, "");
    if (preflightMetrics) out.push(preflightMetrics, "");
    if (rootHintMetrics) {
      out.push(rootHintMetrics, "");
      const periodTag = rootHintPeriodTag(state?.rootHintStats);
      if (periodTag) out.push(periodTag, "");
    }
    out.push(
      "<sub>Generated by omni-queue. The body is rewritten only when its content changes; " +
        "manual edits are overwritten.</sub>",
      `<sub>Last change: ${formatTime(now)}${runUrl ? ` · [run](${runUrl})` : ""}</sub>`,
      ""
    );
    return out.join("\n");
  };

  // Fit under MAX_BODY_CHARS: trim the queue tail first (lowest priority), then the events.
  const NOTE_RESERVE = 200;
  let nQueue = queueRows.length;
  let nEvents = eventRows.length;
  let body = build(nQueue, nEvents);
  if (body.length > MAX_BODY_CHARS) {
    nQueue = keepRows(queueRows, nQueue, body.length - MAX_BODY_CHARS + NOTE_RESERVE);
    body = build(nQueue, nEvents);
  }
  if (body.length > MAX_BODY_CHARS) {
    nEvents = keepRows(eventRows, nEvents, body.length - MAX_BODY_CHARS + NOTE_RESERVE);
    body = build(nQueue, nEvents);
  }
  if (body.length > MAX_BODY_CHARS) {
    body = `${body.slice(0, MAX_BODY_CHARS - 40)}\n\n_… dashboard truncated._\n`;
  }
  return body;
}

/**
 * The `### Queue` section of `body` replaced by the one of `previous` (the current issue body),
 * for a tick that did not read the labeled PRs (renderDashboard queueKept). `body` as it is when
 * either has no such section, or when the result would not fit in MAX_BODY_CHARS.
 * @param {string} body @param {string|null|undefined} previous
 */
export function keepQueueSection(body, previous) {
  const next = String(body ?? "").split("\n");
  const old = String(previous ?? "")
    .replace(/\r\n/g, "\n")
    .split("\n");
  const bounds = (lines) => {
    const start = lines.findIndex((line) => line.startsWith("### Queue"));
    if (start < 0) return null;
    const length = lines.slice(start + 1).findIndex((line) => line.startsWith("### "));
    return length < 0 ? null : { start, end: start + 1 + length };
  };
  const into = bounds(next);
  const from = bounds(old);
  if (!into || !from) return body;
  const merged = [
    ...next.slice(0, into.start),
    ...old.slice(from.start, from.end),
    ...next.slice(into.end),
  ].join("\n");
  return merged.length > MAX_BODY_CHARS ? body : merged;
}

/** The body without its volatile footer line (what upsertDashboard compares). */
export function stableBody(body) {
  return String(body ?? "")
    .replace(/\r\n/g, "\n")
    .replace(VOLATILE_LINE_RE, "");
}

/** The open dashboard issue of `base` (exact title + label; the oldest wins), or null. */
export async function openDashboard(gh, base) {
  const title = dashboardTitle(base);
  const issues = await gh.listIssues({ labels: [DASHBOARD_LABEL], state: "open" });
  return (
    issues
      .filter((i) => i.title === title && i.labels.includes(DASHBOARD_LABEL))
      .sort((a, b) => a.number - b.number)[0] ?? null
  );
}

/**
 * The number of the open dashboard issue of `base`, or null when there is none. Never creates
 * one (main()'s failure path reads it first, and creates it with createDashboard only when it is
 * missing, so it never rewrites the body of a dashboard a completed tick wrote).
 * @param {{gh: object, base: string}} input
 * @returns {Promise<number|null>}
 */
export async function findDashboard({ gh, base }) {
  return (await openDashboard(gh, base))?.number ?? null;
}

/**
 * Create the dashboard issue of `base` (exact title + label) with `body`; returns its number.
 * @param {{gh: object, base: string, body: string}} input
 * @returns {Promise<number>}
 */
export async function createDashboard({ gh, base, body }) {
  const created = await gh.createIssue({
    title: dashboardTitle(base),
    body,
    labels: [DASHBOARD_LABEL],
  });
  return created.number;
}

/**
 * Find the open dashboard issue (exact title + label) or create it; update the body only when
 * it changed, ignoring the volatile "Last change" footer line (stableBody). Returns the issue
 * number. With several matches the oldest (lowest number) wins.
 * Supply currentIssue to reuse a lookup that already ran in this tick (null when absent).
 * @param {{gh: object, base: string, body: string, keepQueue?: boolean, currentIssue?: object|null}} input
 * @returns {Promise<number>}
 */
export async function upsertDashboard(input) {
  const { gh, base, keepQueue = false, currentIssue } = input;
  const match = currentIssue === undefined ? await openDashboard(gh, base) : currentIssue;
  if (!match) return createDashboard({ gh, base, body: input.body });
  // keepQueue: the tick did not read the labeled PRs; the table they last gave stays.
  const body = keepQueue ? keepQueueSection(input.body, match.body) : input.body;
  if (stableBody(match.body) !== stableBody(body)) {
    await gh.updateIssue(match.number, { body });
  }
  return match.number;
}
