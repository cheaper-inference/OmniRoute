// scripts/merge-queue/approval-shadow.mjs — plan A.1 (research report 1.10 a): the approval tiers
// in shadow. Read-only: nothing here labels, comments, approves or writes state.
//
// For every ENTRY of the queue label (each "labeled" event of config.label on a pull request of
// the base, inside the days asked for) it records which approval tier the pull request would fall
// in, why, and what the owner and the queue decided afterwards:
//
//   L0  deterministic rule: every file is in a mechanical class (docs without an agent surface,
//       translated mirrors), branch of this repository
//   L1  AI review: branch of this repository, at most L1_MAX_LINES changed lines, no sensitive path
//   L2  two AIs and a veto window: an existing test or allowlist changed, a medium-risk core file,
//       or more than L1_MAX_LINES lines
//   L3  a human, always: today's protected paths (config.protectedPaths) plus quality gates and
//       baselines, route guard, credentials, PII patterns, manifests and lockfiles, auth, crypto,
//       migrations, policy documents, and a pull request from a fork (decision 3, recommended)
//
// Sampling is per label entry, not per landed pull request: the landed ones already survived a
// candidate (survivorship bias, G02 finding 2). Entries whose label was removed, whose head
// moved, or whose batch went red are all kept. The owner's decision is read from GitHub (label
// added and removed, protected-approved, merged, closed) and the queue's from its stored history
// (batches, red batches, culprits). The culprit rate is decided by Wald's sequential test (SPRT,
// G02: H0 p = 2% against H1 p = 5%, alpha = beta = 10%, about 126 to 200 tested entries).

import { isProtectedPath } from "./contracts.mjs";

export const TIERS = Object.freeze(["L0", "L1", "L2", "L3"]);

/** Changed lines (additions + deletions) above which a pull request leaves L1 for L2. */
export const L1_MAX_LINES = 1000;

/** G02 (temas/G02.md, "Parar quando o teste sequencial decidir"). */
export const SPRT_DEFAULTS = Object.freeze({ p0: 0.02, p1: 0.05, alpha: 0.1, beta: 0.1 });

/** A.2: a tier-0 class turns on after this many shadow entries, no incident and this agreement. */
export const A2_MIN_ENTRIES = 200;
export const A2_MIN_AGREEMENT = 0.9;

/** L3 path rules beyond config.protectedPaths (decision 3 of the research report). */
export const L3_PATH_RULES = Object.freeze([
  {
    reason: "quality-gate",
    globs: ["config/quality/**", "scripts/check/**", "scripts/quality/**"],
  },
  { reason: "baseline", globs: ["**/*baseline*", "**/*-suppressions.json"] },
  { reason: "route-guard", globs: ["src/server/authz/**", "src/server/**/routeGuard*"] },
  {
    reason: "credentials",
    globs: [
      "open-sse/utils/publicCreds.ts",
      "src/lib/oauth/**",
      "src/app/api/oauth/**",
      "src/lib/db/apiKeys/**",
      ".env*",
      "**/.env*",
    ],
  },
  {
    reason: "pii",
    globs: ["src/lib/guardrails/**", "src/shared/constants/featureFlagDefinitions.ts"],
  },
  {
    reason: "manifest-or-lockfile",
    globs: [
      "**/package.json",
      "**/package-lock.json",
      "**/npm-shrinkwrap.json",
      "**/yarn.lock",
      "**/pnpm-lock.yaml",
      "**/bun.lock",
      "**/bun.lockb",
    ],
  },
  { reason: "auth", globs: ["src/lib/auth/**", "src/app/api/auth/**"] },
  { reason: "migration", globs: ["src/lib/db/migrations/**"] },
  {
    reason: "policy",
    globs: [
      "docs/ops/HARD_RULES_DETAIL.md",
      "docs/ops/OMNI_QUEUE.md",
      "docs/ops/WORKTREE_ISOLATION.md",
      "docs/ops/RELEASE_CHECKLIST.md",
      "CONTRIBUTING.md",
      "SECURITY.md",
      "**/CODEOWNERS",
      ".husky/**",
      ".github/**",
    ],
  },
]);

/**
 * L3 by a word of a code path (directories and file name, split at punctuation and camelCase),
 * for the files the globs above do not name: "requireManagementAuth.ts" has the word "auth",
 * "author.ts" has not. Tests and docs are not code paths here (see classifyPull).
 */
export const L3_PATH_WORDS = Object.freeze({
  auth: [
    "auth",
    "authz",
    "authn",
    "authenticate",
    "authentication",
    "oidc",
    "sso",
    "mfa",
    "totp",
    "jwt",
    "password",
    "csrf",
  ],
  credentials: ["oauth", "secret", "secrets", "creds", "credential", "credentials"],
  crypto: ["crypto", "encrypt", "encrypted", "encryption", "decrypt", "cipher", "hmac"],
  pii: ["pii"],
});

/** Medium-risk core: a change here is L2 at least. */
export const L2_CORE_GLOBS = Object.freeze([
  "src/lib/db/**",
  "open-sse/handlers/chatCore.ts",
  "open-sse/services/combo.ts",
  "open-sse/services/accountFallback.ts",
  "electron/**",
  "bin/**",
]);

/** Mechanical classes of L0. A file in none of them keeps the pull request out of L0. */
export const L0_CLASSES = Object.freeze([
  {
    name: "i18n-mirror",
    globs: [
      "docs/i18n/**",
      "src/i18n/messages/*.json",
      "src/i18n/global-error-messages/*.json",
      "bin/cli/locales/**",
    ],
    // The English source carries new text: it is not a mirror.
    exclude: ["src/i18n/messages/en.json", "src/i18n/global-error-messages/en.json"],
  },
  // A changelog fragment (changelog.d/) travels with every pull request: it is text, not code.
  {
    name: "docs",
    globs: ["docs/**", "changelog.d/**", "README.md", "CHANGELOG.md", "ROADMAP.md"],
    exclude: [],
  },
]);

const TEST_GLOBS = Object.freeze([
  "tests/**",
  "**/__tests__/**",
  "**/*.test.*",
  "**/*.spec.*",
  "**/test/**",
]);
const ALLOWLIST_WORDS = Object.freeze(["allowlist", "suppressions", "denylist"]);

const lower = (v) => String(v ?? "").toLowerCase();
const toMs = (iso) => {
  const ms = Date.parse(String(iso ?? ""));
  return Number.isNaN(ms) ? null : ms;
};
const matchesAny = (path, globs) => isProtectedPath(path, globs);

/** Words of a path: "src/lib/api/requireManagementAuth.ts" → [src, lib, api, require, …, auth]. */
export function pathWords(path) {
  const noExt = String(path ?? "").replace(/\.[A-Za-z0-9]{1,8}$/, "");
  const camel = noExt.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  return camel
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

const isTestPath = (path) => matchesAny(path, TEST_GLOBS);
const isDocPath = (path) =>
  String(path).startsWith("docs/") ||
  String(path).startsWith("changelog.d/") ||
  /^[A-Za-z_-]+\.md$/.test(String(path));

function l0ClassOf(path) {
  for (const cls of L0_CLASSES) {
    if (matchesAny(path, cls.globs) && !matchesAny(path, cls.exclude)) return cls.name;
  }
  return null;
}

/** L3 reasons from the words of a code path (L3_PATH_WORDS). */
function wordReasons(words, acc) {
  for (const [reason, list] of Object.entries(L3_PATH_WORDS)) {
    if (words.some((w) => list.includes(w))) acc.L3.add(reason);
  }
}

/** Reasons a single file gives (added to the L3 and L2 sets of acc). */
function fileReasons(f, config, acc) {
  const path = f.path;
  if (matchesAny(path, config.protectedPaths)) {
    acc.protectedSurface = true;
    acc.L3.add("protected-path");
  }
  for (const rule of L3_PATH_RULES) {
    if (matchesAny(path, rule.globs)) acc.L3.add(rule.reason);
  }
  const test = isTestPath(path);
  const words = pathWords(path);
  if (!test && !isDocPath(path)) wordReasons(words, acc);
  const changed = lower(f.changeType ?? "modified") !== "added";
  if (test && changed) acc.L2.add("existing-test-changed");
  if (changed && words.some((w) => ALLOWLIST_WORDS.includes(w))) acc.L2.add("allowlist-changed");
  if (matchesAny(path, L2_CORE_GLOBS)) acc.L2.add("medium-risk-core");
}

/** Reasons the pull request as a whole gives: its file list and where its branch lives. */
function pullReasons(pull, files, config, acc) {
  if (pull.filesComplete === false) acc.L3.add("file-list-incomplete");
  if (!files.length) acc.L3.add("no-files");
  const authorIsApprover = config.approvers.some((a) => lower(a) === lower(pull.author));
  if (pull.isCrossRepository && !authorIsApprover) acc.L3.add("fork-without-endorsement");
  if (acc.lines > L1_MAX_LINES) acc.L2.add("over-" + L1_MAX_LINES + "-lines");
}

/** "docs", "i18n-mirror" or both joined by "+" when every file is mechanical; else null. */
function l0ClassOfFiles(files) {
  if (!files.length) return null;
  const classes = new Set(files.map((f) => l0ClassOf(f.path)));
  return classes.has(null) ? null : [...classes].sort(byCodeUnit).join("+");
}

/**
 * The tier of one pull request at one entry, with every reason found (the tier is the highest).
 * @param {{files: {path: string, additions?: number, deletions?: number, changeType?: string}[],
 *          filesComplete?: boolean, isCrossRepository?: boolean, author?: string}} pull
 * @param {{protectedPaths: string[], approvers: string[]}} config
 * @returns {{tier: string, reasons: string[], l0Class: string|null, protectedSurface: boolean,
 *            lines: number}}
 */
export function classifyPull(pull, config) {
  const files = pull.files ?? [];
  const lines = files.reduce((sum, f) => sum + (f.additions ?? 0) + (f.deletions ?? 0), 0);
  const acc = { L3: new Set(), L2: new Set(), protectedSurface: false, lines };
  for (const f of files) fileReasons(f, config, acc);
  pullReasons(pull, files, config, acc);
  const base = { l0Class: null, protectedSurface: acc.protectedSurface, lines };
  const sorted = (set) => [...set].sort(byCodeUnit);
  if (acc.L3.size) return { ...base, tier: "L3", reasons: sorted(acc.L3) };
  const l0Class = l0ClassOfFiles(files);
  if (l0Class) return { ...base, tier: "L0", reasons: ["mechanical:" + l0Class], l0Class };
  if (acc.L2.size) return { ...base, tier: "L2", reasons: sorted(acc.L2) };
  return { ...base, tier: "L1", reasons: ["low-risk"] };
}

function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}
const byAt = (a, b) => (toMs(a.at) ?? 0) - (toMs(b.at) ?? 0);

/**
 * pr-dequeued details by which a PR leaves a red batch on its own author's move (pushed, label
 * removed, closed): how known culprits have left so far (tick.mjs, LEFTOVER_MERGING_WITHDRAWALS),
 * but also how an innocent PR leaves. Without a bisection verdict they are "left-red-batch", not
 * culprits; summarize counts them only in the upper bound.
 */
const AUTHOR_WITHDRAWALS = Object.freeze([
  "withdrawn: head moved",
  "withdrawn: queue label removed",
  "withdrawn: closed",
]);
const isAuthorWithdrawal = (detail) =>
  AUTHOR_WITHDRAWALS.some((prefix) => String(detail ?? "").startsWith(prefix));

/** Queue events that come with the queue removing the label itself (tick.mjs, removeLabel). */
function isQueueRemovalEvent(e) {
  if (e.type === "culprit-found" || e.type === "landed") return true;
  return e.type === "pr-dequeued" && !String(e.detail ?? "").startsWith("withdrawn:");
}

function historyRecord(byPr, n) {
  const key = Number(n);
  if (!byPr.has(key)) {
    byPr.set(key, { batches: [], culprits: [], leftRed: [], landed: [], queueActions: [] });
  }
  return byPr.get(key);
}

function noteEvent(rec, e, redBatch) {
  if (e.type === "batch-started") rec.batches.push({ batchId: e.batchId, at: e.at });
  if (e.type === "landed") rec.landed.push({ batchId: e.batchId, at: e.at, sha: e.sha });
  if (isQueueRemovalEvent(e)) rec.queueActions.push({ at: e.at, why: e.detail ?? e.type });
  const found = { at: e.at, batchId: e.batchId ?? null, jobs: redBatch?.detail ?? null };
  if (e.type === "culprit-found") {
    rec.culprits.push({ ...found, jobs: e.detail ?? found.jobs, detail: e.detail ?? null });
  } else if (e.type === "pr-dequeued" && redBatch && isAuthorWithdrawal(e.detail)) {
    rec.leftRed.push({ ...found, detail: e.detail ?? null });
  }
}

/**
 * What the queue's history says about each pull request: the batches it was in, its bisection
 * verdicts ("culprit-found": the only culprit), the red batches it left on its author's move
 * (leftRed), and the moments the queue itself took the label off (queueActions).
 * @param {object[]} events   history events, any order
 */
export function indexHistory(events) {
  const red = new Map(); // batchId → last checks-red event
  const byPr = new Map();
  for (const e of [...(events ?? [])].sort(byAt)) {
    if (e.type === "checks-red" && e.batchId) red.set(e.batchId, e);
    const redBatch = e.batchId ? red.get(e.batchId) : undefined;
    for (const n of e.prs ?? []) noteEvent(historyRecord(byPr, n), e, redBatch);
  }
  return byPr;
}

/**
 * The commit with the EARLIEST omni-queue/approval status inside [entry − 60 s, next entry):
 * the status the label caused, written by approve.mjs right after it (a later one in the window
 * belongs to a later push). GraphQL returns one status per context and commit, its newest.
 */
function approvedCommit(commits, fromMs, toMs_) {
  let best = null;
  for (const c of commits ?? []) {
    const s = (c.statuses ?? []).find((x) => x.context === "omni-queue/approval");
    const ms = toMs(s?.createdAt);
    const inside = ms !== null && ms >= fromMs - 60_000 && ms < toMs_;
    if (inside && (!best || ms < best.ms)) best = { sha: c.oid, ms };
  }
  return best;
}

/** The newest commit dated no later than the entry. */
function lastCommitBefore(commits, fromMs) {
  let dated = null;
  for (const c of commits ?? []) {
    const ms = toMs(c.committedDate);
    if (ms !== null && ms <= fromMs && (!dated || ms >= dated.ms)) dated = { sha: c.oid, ms };
  }
  return dated;
}

/** The head an entry approved: by its approval status, else by commit date (approximate). */
function headAtEntry(commits, fromMs, toMs_) {
  const approved = approvedCommit(commits, fromMs, toMs_);
  if (approved) return { sha: approved.sha, shaSource: "approval-status" };
  const dated = lastCommitBefore(commits, fromMs);
  if (dated) return { sha: dated.sha, shaSource: "commit-date" };
  return { sha: null, shaSource: "unknown" };
}

const BAD_OUTCOMES = Object.freeze(["culprit", "owner-withdrew", "closed"]);

/** A queue action counts for a label removal this close to it (same tick, two clocks). */
export const QUEUE_SIGNAL_WINDOW_MS = 10 * 60_000;

/** Comment keys the queue posts when it takes the label off (tick.mjs, eligibility.mjs). */
const QUEUE_REMOVAL_COMMENTS = Object.freeze([
  "head-changed",
  "conflict",
  "base-conflict",
  "already-landed",
  "culprit",
  "landed",
]);

const inWindow = (at, fromMs, toMs_) => {
  const ms = toMs(at);
  return ms !== null && ms >= fromMs && ms < toMs_;
};
const near = (a, b) =>
  Math.abs((toMs(a) ?? Infinity) - (toMs(b) ?? -Infinity)) <= QUEUE_SIGNAL_WINDOW_MS;

/**
 * Why the queue removed the label at this unlabel, or null when the owner (or a session under
 * the owner's login) did. Under voice "owner" the queue removes labels with the owner's login,
 * so the actor alone does not tell: a queue event of the PR (history) or a queue comment with a
 * removal marker at the same moment does.
 */
function queueRemoval(unlabel, pull, hist) {
  if (unlabel.actorIsBot) return "bot";
  const action = (hist?.queueActions ?? []).find((a) => near(a.at, unlabel.at));
  if (action) return action.why;
  const comment = (pull.timeline ?? []).find(
    (t) => t.type === "queue-comment" && near(t.at, unlabel.at)
  );
  const key = comment ? String(comment.key).split(":")[0] : null;
  return QUEUE_REMOVAL_COMMENTS.includes(key) ? key : null;
}

/** The facts of one entry's window [fromMs, toMs_). */
function entryFacts(ctx) {
  const { fromMs, toMs_, pull, hist, config } = ctx;
  const timeline = pull.timeline ?? [];
  const within = (at) => inWindow(at, fromMs, toMs_);
  const unlabel = timeline.find(
    (t) => t.type === "unlabeled" && lower(t.label) === lower(config.label) && within(t.at)
  );
  const batches = (hist?.batches ?? []).filter((b) => within(b.at));
  const mine = new Set(batches.map((b) => b.batchId));
  const known = new Set((hist?.batches ?? []).map((b) => b.batchId));
  // A verdict belongs to the entry whose window started its batch, even when it is recorded
  // after the next label (a dequeue noticed late); a batch of no window goes by time.
  const ofEntry = (c) => mine.has(c.batchId) || (!known.has(c.batchId) && within(c.at));
  return {
    unlabel,
    queueWhy: unlabel ? queueRemoval(unlabel, pull, hist) : null,
    culprit: (hist?.culprits ?? []).find(ofEntry),
    leftRed: (hist?.leftRed ?? []).find(ofEntry),
    merged: pull.mergedAt && within(pull.mergedAt) ? pull.mergedAt : null,
    closed: timeline.find((t) => t.type === "closed" && within(t.at)),
    batches,
  };
}

/** [outcome, verdictAt] in order of precedence. */
function outcomeOf(facts, hasNext) {
  if (facts.culprit) return ["culprit", facts.culprit.at];
  if (facts.merged) return ["landed", facts.merged];
  if (facts.leftRed) return ["left-red-batch", facts.leftRed.at];
  if (hasNext) return ["relabeled", null];
  if (facts.unlabel && facts.queueWhy) return ["queue-removed", null];
  if (facts.unlabel) return ["owner-withdrew", facts.unlabel.at];
  if (facts.closed) return ["closed", facts.closed.at];
  return ["open", null];
}

function protectedApprovedBy(pull, config, untilMs) {
  const isApprover = (login) => config.approvers.some((a) => lower(a) === lower(login));
  return (pull.timeline ?? []).some(
    (t) =>
      t.type === "labeled" &&
      lower(t.label) === lower(config.protectedApprovalLabel) &&
      isApprover(t.actor) &&
      (toMs(t.at) ?? Infinity) < untilMs
  );
}

/**
 * The owner's and the queue's decision on one entry, and whether the shadow tier agrees.
 *  outcome: landed · culprit (a bisection verdict, "culprit-found") · left-red-batch (left a red
 *  batch by a push, a label removal or a close, no verdict) · relabeled (labeled again: a new
 *  entry) · queue-removed (the queue took the label off: head changed, conflict, ...) ·
 *  owner-withdrew (label removed by the owner, never relabeled, not merged) · closed · open
 *  verdict: good (landed) · bad (culprit, owner-withdrew, closed) · null (nothing decided)
 *  agreement (L0 to L2 only: the tier would approve without a human): good → true, bad → false
 */
function decide(entry, ctx) {
  const facts = entryFacts(ctx);
  const [outcome, verdictAt] = outcomeOf(facts, ctx.hasNext);
  let verdict = null;
  if (outcome === "landed") verdict = "good";
  if (BAD_OUTCOMES.includes(outcome)) verdict = "bad";
  const agreement = entry.tier !== "L3" && verdict ? verdict === "good" : null;
  const red = facts.culprit ?? facts.leftRed;
  return {
    outcome,
    verdict,
    verdictAt,
    agreement,
    protectedApproved: protectedApprovedBy(ctx.pull, ctx.config, toMs(facts.merged) ?? ctx.toMs_),
    unlabeledAt: facts.unlabel?.at ?? null,
    unlabeledBy: facts.unlabel?.actor ?? null,
    removedByQueue: facts.queueWhy,
    mergedAt: facts.merged,
    batches: facts.batches.map((b) => b.batchId),
    culpritBatch: red?.batchId ?? null,
    culpritJobs: red?.jobs ?? null,
    tested: facts.batches.length > 0,
  };
}

/**
 * The files of the head an entry approved: from compare base...sha (collectPulls) when it is not
 * the final head, else the final files; filesAt says which ("final-head" = approximate).
 */
function filesAtEntry(pull, sha) {
  const atSha = sha ? pull.filesBySha?.[sha] : undefined;
  if (atSha) return { files: atSha.files, filesComplete: atSha.complete, filesAt: "entry-head" };
  const atHead = Boolean(sha) && sha === pull.headSha;
  return {
    files: pull.files ?? [],
    filesComplete: pull.filesComplete,
    filesAt: atHead ? "entry-head" : "final-head",
  };
}

/**
 * The label entries of one pull request inside [fromRange, toRange): each with its window up to
 * the next entry, and the head it approved.
 */
export function entryWindows(pull, { label, fromRange, toRange }) {
  const entries = (pull.timeline ?? [])
    .filter((t) => t.type === "labeled" && lower(t.label) === lower(label))
    .sort(byAt);
  const out = [];
  entries.forEach((ev, i) => {
    const fromMs = toMs(ev.at);
    if (fromMs === null || fromMs < fromRange || fromMs >= toRange) return;
    const next = entries[i + 1];
    const toMs_ = next ? (toMs(next.at) ?? Infinity) : Infinity;
    const head = headAtEntry(pull.commits, fromMs, toMs_);
    out.push({ ev, index: i + 1, fromMs, toMs_, hasNext: Boolean(next), ...head });
  });
  return out;
}

function entryRecord(pull, w, config) {
  const at = filesAtEntry(pull, w.sha);
  const shadow = classifyPull(
    { ...pull, files: at.files, filesComplete: at.filesComplete },
    config
  );
  return {
    pr: pull.number,
    entryAt: w.ev.at,
    entryIndex: w.index,
    labeledBy: w.ev.actor ?? null,
    sha: w.sha,
    shaSource: w.shaSource,
    filesAt: at.filesAt,
    title: pull.title ?? null,
    author: pull.author ?? null,
    authorKind: authorKind(pull, config),
    session: null,
    sessionHint: pull.headRefName ?? null,
    isCrossRepository: Boolean(pull.isCrossRepository),
    files: at.files.length,
    lines: shadow.lines,
    tier: shadow.tier,
    reasons: shadow.reasons,
    l0Class: shadow.l0Class,
    protectedSurface: shadow.protectedSurface,
  };
}

/** [since, until) as milliseconds, until open-ended when absent. */
export const rangeOf = (since, until) => ({
  fromRange: toMs(since) ?? 0,
  toRange: until ? (toMs(until) ?? Infinity) : Infinity,
});

/**
 * One record per label entry.
 * @param {object[]} pulls   normalized pull requests (normalizePullNode)
 * @param {object[]} events  queue history events of the base
 * @param {{config: object, since: string, until?: string|null}} opts  since/until: ISO instants
 */
export function buildEntries(pulls, events, { config, since, until = null }) {
  const hist = indexHistory(events);
  const range = { label: config.label, ...rangeOf(since, until) };
  const out = [];
  for (const pull of pulls) {
    for (const w of entryWindows(pull, range)) {
      const record = entryRecord(pull, w, config);
      const ctx = { ...w, pull, hist: hist.get(Number(pull.number)), config };
      out.push({ ...record, ...decide(record, ctx) });
    }
  }
  return out.sort((a, b) => byAt({ at: a.entryAt }, { at: b.entryAt }) || a.pr - b.pr);
}

function authorKind(pull, config) {
  const login = lower(pull.author);
  if (pull.authorIsBot || login.endsWith("[bot]") || login === "dependabot") return "bot";
  if (config.approvers.some((a) => lower(a) === login)) return "approver-account";
  return "external";
}

/**
 * Wald's SPRT over Bernoulli observations (1 = culprit), in order.
 * @param {number[]} observations
 * @returns {{n: number, culprits: number, llr: number, lower: number, upper: number,
 *            decision: "p>=p1"|"p<=p0"|"continue", decidedAt: number|null}}
 */
export function sprt(observations, opts = {}) {
  const { p0, p1, alpha, beta } = { ...SPRT_DEFAULTS, ...opts };
  const upper = Math.log((1 - beta) / alpha);
  const lowerBound = Math.log(beta / (1 - alpha));
  const step1 = Math.log(p1 / p0);
  const step0 = Math.log((1 - p1) / (1 - p0));
  let llr = 0;
  let culprits = 0;
  let n = 0;
  let decision = "continue";
  for (const x of observations) {
    n += 1;
    if (x) culprits += 1;
    llr += x ? step1 : step0;
    if (llr >= upper) decision = "p>=p1";
    if (llr <= lowerBound) decision = "p<=p0";
    if (decision !== "continue") break;
  }
  const decidedAt = decision === "continue" ? null : n;
  return { n, culprits, llr, lower: lowerBound, upper, decision, decidedAt };
}

/** Wilson score interval (95%) of k successes in n. */
export function wilson(k, n, z = 1.959964) {
  if (!n) return { p: null, low: null, high: null };
  const p = k / n;
  const den = 1 + (z * z) / n;
  const centre = (p + (z * z) / (2 * n)) / den;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / den;
  return { p, low: Math.max(0, centre - half), high: Math.min(1, centre + half) };
}

const DECIDED = Object.freeze(["landed", "culprit"]);
const DECIDED_UPPER = Object.freeze(["landed", "culprit", "left-red-batch"]);

function addAgreement(target, e) {
  if (e.agreement === true) target.agree += 1;
  if (e.agreement === false) target.disagree += 1;
}

function addToTier(t, e) {
  t.entries += 1;
  t.outcomes[e.outcome] = (t.outcomes[e.outcome] ?? 0) + 1;
  addAgreement(t, e);
  if (!e.tested || !DECIDED.includes(e.outcome)) return;
  t.tested += 1;
  if (e.outcome === "culprit") t.culprits += 1;
}

function addToL0(l0Classes, e) {
  const c = (l0Classes[e.l0Class] ??= { entries: 0, agree: 0, disagree: 0, incidents: 0 });
  c.entries += 1;
  addAgreement(c, e);
  if (e.outcome === "culprit" || e.outcome === "left-red-batch") c.incidents += 1;
}

const rateOf = (c) => {
  const decided = c.agree + c.disagree;
  return decided ? c.agree / decided : null;
};

/**
 * The culprit rate over the tested entries with a verdict, in the order of their verdicts:
 * observations, totals, Wilson interval and SPRT. "bad" lists the outcomes read as 1 among the
 * "kept" ones (the upper bound also reads a left red batch as a culprit, as G02 did).
 */
function culpritTest(entries, kept, bad, sprtOpts) {
  const tested = entries
    .filter((e) => e.tested && kept.includes(e.outcome))
    .sort((a, b) => byAt({ at: a.verdictAt }, { at: b.verdictAt }));
  const observations = tested.map((e) => (bad.includes(e.outcome) ? 1 : 0));
  const culprits = observations.filter(Boolean).length;
  return {
    tested: observations.length,
    culprits,
    culpritRate: wilson(culprits, observations.length),
    // n and culprits here stop where the test decided (decidedAt); the totals are above.
    sprt: { ...SPRT_DEFAULTS, ...sprtOpts, ...sprt(observations, sprtOpts) },
  };
}

const emptyTier = () => ({
  entries: 0,
  outcomes: {},
  agree: 0,
  disagree: 0,
  tested: 0,
  culprits: 0,
});

/** Distribution, agreement per tier and per L0 class, and the SPRT on the tested entries. */
export function summarize(entries, opts = {}) {
  const tiers = Object.fromEntries(TIERS.map((t) => [t, emptyTier()]));
  const l0Classes = {};
  for (const e of entries) {
    addToTier(tiers[e.tier], e);
    if (e.tier === "L0") addToL0(l0Classes, e);
  }
  for (const t of Object.values(tiers)) {
    t.agreementRate = rateOf(t);
    t.culpritRate = wilson(t.culprits, t.tested);
  }
  for (const c of Object.values(l0Classes)) {
    c.agreementRate = rateOf(c);
    c.readyForA2 =
      c.entries >= A2_MIN_ENTRIES &&
      c.incidents === 0 &&
      (c.agreementRate ?? 0) >= A2_MIN_AGREEMENT;
  }
  const protectedMismatch = entries.filter(
    (e) => e.protectedSurface !== e.protectedApproved && e.outcome === "landed"
  ).length;
  return {
    entries: entries.length,
    pulls: new Set(entries.map((e) => e.pr)).size,
    entriesWithFinalHeadFiles: entries.filter((e) => e.filesAt === "final-head").length,
    tiers,
    l0Classes,
    ...culpritTest(entries, DECIDED, ["culprit"], opts.sprt),
    // Upper bound: a PR that left a red batch on its author's move also counts as a culprit.
    upperBound: culpritTest(entries, DECIDED_UPPER, ["culprit", "left-red-batch"], opts.sprt),
    landedWithProtectedMismatch: protectedMismatch,
  };
}

// ───────────────────────────── GitHub reading (GraphQL) ─────────────────────────────

const SEARCH_QUERY =
  "query($q: String!, $after: String) { search(type: ISSUE, query: $q, first: 50, after: $after) {" +
  " issueCount pageInfo { hasNextPage endCursor } nodes { ... on PullRequest { id number" +
  " timelineItems(itemTypes: [LABELED_EVENT], first: 100) { nodes { ... on LabeledEvent {" +
  " createdAt label { name } } } } } } } }";

const PULL_FIELDS =
  "id number title state mergedAt closedAt isCrossRepository headRefName headRefOid baseRefName" +
  " author { __typename login }" +
  " files(first: 100) { totalCount pageInfo { hasNextPage endCursor } nodes { path additions" +
  " deletions changeType } }" +
  " commits(last: 100) { nodes { commit { oid committedDate status { contexts { context state" +
  " createdAt } } } } }" +
  " comments(last: 100) { nodes { createdAt body } }" +
  " timelineItems(itemTypes: [LABELED_EVENT, UNLABELED_EVENT, CLOSED_EVENT, REOPENED_EVENT]," +
  " first: 250) { pageInfo { hasNextPage } nodes { __typename" +
  " ... on LabeledEvent { createdAt label { name } actor { __typename login } }" +
  " ... on UnlabeledEvent { createdAt label { name } actor { __typename login } }" +
  " ... on ClosedEvent { createdAt } ... on ReopenedEvent { createdAt } } }";

const NODES_QUERY =
  "query($ids: [ID!]!) { nodes(ids: $ids) { ... on PullRequest { " + PULL_FIELDS + " } } }";

const FILES_QUERY =
  "query($id: ID!, $after: String) { node(id: $id) { ... on PullRequest { files(first: 100," +
  " after: $after) { pageInfo { hasNextPage endCursor } nodes { path additions deletions" +
  " changeType } } } } }";

const TIMELINE_TYPES = {
  LabeledEvent: "labeled",
  UnlabeledEvent: "unlabeled",
  ClosedEvent: "closed",
  ReopenedEvent: "reopened",
};

/** The hidden marker of a queue comment (contracts.commentMarker): its key, or null. */
const MARKER_RE = /<!-- omni-queue:([A-Za-z0-9:._-]{1,200}) -->/;

const fileOf = (f) => ({
  path: f.path,
  additions: f.additions ?? 0,
  deletions: f.deletions ?? 0,
  changeType: f.changeType ?? null,
});

function timelineOf(node) {
  const events = (node.timelineItems?.nodes ?? [])
    .filter((t) => TIMELINE_TYPES[t?.__typename])
    .map((t) => ({
      type: TIMELINE_TYPES[t.__typename],
      at: t.createdAt,
      label: t.label?.name ?? null,
      actor: t.actor?.login ?? null,
      actorIsBot: t.actor?.__typename === "Bot",
    }));
  // Queue comments (any author: under voice "owner" the queue writes as the owner).
  for (const c of node.comments?.nodes ?? []) {
    const m = MARKER_RE.exec(String(c?.body ?? ""));
    if (m) events.push({ type: "queue-comment", at: c.createdAt, key: m[1] });
  }
  return events;
}

/** GraphQL PullRequest node → the shape buildEntries reads. */
export function normalizePullNode(node) {
  return {
    id: node.id,
    number: node.number,
    title: node.title,
    state: node.state,
    mergedAt: node.mergedAt ?? null,
    closedAt: node.closedAt ?? null,
    isCrossRepository: Boolean(node.isCrossRepository),
    headRefName: node.headRefName ?? null,
    headSha: node.headRefOid ?? null,
    baseRefName: node.baseRefName ?? null,
    author: node.author?.login ?? null,
    authorIsBot: node.author?.__typename === "Bot",
    files: (node.files?.nodes ?? []).map(fileOf),
    filesTotal: node.files?.totalCount ?? null,
    filesNext: node.files?.pageInfo?.hasNextPage ? node.files.pageInfo.endCursor : null,
    timeline: timelineOf(node),
    timelineComplete: !node.timelineItems?.pageInfo?.hasNextPage,
    commits: (node.commits?.nodes ?? []).map((c) => ({
      oid: c.commit?.oid,
      committedDate: c.commit?.committedDate,
      statuses: c.commit?.status?.contexts ?? [],
    })),
  };
}

const DAY_MS = 24 * 60 * 60_000;
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Has a label entry of "label" inside [fromMs, toMs_) (search result node). */
function hasEntryIn(node, label, fromMs, toMs_) {
  return (node.timelineItems?.nodes ?? []).some((t) => {
    const ms = toMs(t.createdAt);
    return lower(t.label?.name) === lower(label) && ms !== null && ms >= fromMs && ms < toMs_;
  });
}

/**
 * One search query, every page, into "wanted" (id → number); false, with nothing added, when it
 * has more than the 1,000 results the search API returns.
 */
async function searchOnce(graphql, q, keep, wanted) {
  let after = null;
  for (let page = 0; ; page++) {
    const result = (await graphql(SEARCH_QUERY, { q, after })).search;
    if (page === 0 && result.issueCount > 1000) return false;
    for (const n of result.nodes ?? []) if (keep(n)) wanted.set(n.id, n.number);
    if (!result.pageInfo?.hasNextPage) return true;
    after = result.pageInfo.endCursor;
  }
}

/** The search over created days [fromDay, toDay], halved until each part fits. */
async function searchCreated(graphql, query, keep, wanted, [fromDay, toDay]) {
  if (await searchOnce(graphql, query + " created:" + fromDay + ".." + toDay, keep, wanted)) return;
  const a = toMs(fromDay + "T00:00:00Z");
  const b = toMs(toDay + "T00:00:00Z");
  if (b - a < DAY_MS) throw new Error("more than 1000 pull requests created on " + fromDay);
  const mid = a + Math.floor((b - a) / DAY_MS / 2) * DAY_MS;
  await searchCreated(graphql, query, keep, wanted, [fromDay, isoDay(mid)]);
  await searchCreated(graphql, query, keep, wanted, [isoDay(mid + DAY_MS), toDay]);
}

/** The rest of a file list longer than one page. */
async function completeFiles(graphql, pull) {
  let cursor = pull.filesNext;
  while (cursor) {
    const files = (await graphql(FILES_QUERY, { id: pull.id, after: cursor })).node?.files;
    for (const f of files?.nodes ?? []) pull.files.push(fileOf(f));
    cursor = files?.pageInfo?.hasNextPage ? files.pageInfo.endCursor : null;
  }
  pull.filesComplete = pull.filesTotal === null || pull.files.length >= pull.filesTotal;
}

/** The files of every approved head that is not the final head (compare base...sha). */
async function addEntryFiles(pull, compare, range) {
  pull.filesBySha = {};
  if (!compare) return;
  for (const w of entryWindows(pull, range)) {
    if (!w.sha || w.sha === pull.headSha || pull.filesBySha[w.sha]) continue;
    const got = await compare(pull.baseRefName, w.sha);
    if (got) pull.filesBySha[w.sha] = got;
  }
}

/**
 * Pull requests of the base updated since the first day, through the search API (at most 1,000
 * results per query: the created range is halved until each part fits), keeping those with a
 * label entry inside [since, until). With "compare" (base, sha) → {files, complete} | null, the
 * files of each approved head that is not the final one are read too (entry-head files).
 * @param {(query: string, variables: object) => Promise<object>} graphql  returns "data"
 */
export async function collectPulls(graphql, opts) {
  const { owner, repo, base, since, until, label, today, compare } = opts;
  const range = { label, ...rangeOf(since, until) };
  const keep = (n) => hasEntryIn(n, label, range.fromRange, range.toRange);
  const query =
    "repo:" + owner + "/" + repo + " is:pr base:" + base + " updated:>=" + isoDay(range.fromRange);
  const wanted = new Map();
  if (!(await searchOnce(graphql, query, keep, wanted))) {
    await searchCreated(graphql, query, keep, wanted, ["2015-01-01", today]);
  }
  const ids = [...wanted.keys()];
  const pulls = [];
  for (let start = 0; start < ids.length; start += 10) {
    const data = await graphql(NODES_QUERY, { ids: ids.slice(start, start + 10) });
    for (const node of (data.nodes ?? []).filter(Boolean)) {
      const pull = normalizePullNode(node);
      await completeFiles(graphql, pull);
      await addEntryFiles(pull, compare, range);
      pulls.push(pull);
    }
  }
  return pulls.sort((a, b) => a.number - b.number);
}
