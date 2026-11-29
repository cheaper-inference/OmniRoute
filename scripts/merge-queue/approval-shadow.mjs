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
  const reasons = { L3: new Set(), L2: new Set() };
  const lines = files.reduce((sum, f) => sum + (f.additions ?? 0) + (f.deletions ?? 0), 0);
  let protectedSurface = false;
  if (pull.filesComplete === false) reasons.L3.add("file-list-incomplete");
  if (!files.length) reasons.L3.add("no-files");
  const authorIsApprover = config.approvers.some((a) => lower(a) === lower(pull.author));
  if (pull.isCrossRepository && !authorIsApprover) reasons.L3.add("fork-without-endorsement");
  for (const f of files) {
    const path = f.path;
    if (matchesAny(path, config.protectedPaths)) {
      protectedSurface = true;
      reasons.L3.add("protected-path");
    }
    for (const rule of L3_PATH_RULES) {
      if (matchesAny(path, rule.globs)) reasons.L3.add(rule.reason);
    }
    const test = isTestPath(path);
    if (!test && !isDocPath(path)) {
      const words = pathWords(path);
      for (const [reason, list] of Object.entries(L3_PATH_WORDS)) {
        if (words.some((w) => list.includes(w))) reasons.L3.add(reason);
      }
    }
    const changed = lower(f.changeType ?? "modified") !== "added";
    if (test && changed) reasons.L2.add("existing-test-changed");
    if (changed && pathWords(path).some((w) => ALLOWLIST_WORDS.includes(w))) {
      reasons.L2.add("allowlist-changed");
    }
    if (matchesAny(path, L2_CORE_GLOBS)) reasons.L2.add("medium-risk-core");
  }
  if (lines > L1_MAX_LINES) reasons.L2.add("over-" + L1_MAX_LINES + "-lines");
  const classes = new Set(files.map((f) => l0ClassOf(f.path)));
  const l0Class =
    files.length && !classes.has(null) ? [...classes].sort(byCodeUnit).join("+") : null;
  const sorted = (set) => [...set].sort(byCodeUnit);
  if (reasons.L3.size) {
    return { tier: "L3", reasons: sorted(reasons.L3), l0Class: null, protectedSurface, lines };
  }
  if (l0Class) {
    return { tier: "L0", reasons: ["mechanical:" + l0Class], l0Class, protectedSurface, lines };
  }
  if (reasons.L2.size) {
    return { tier: "L2", reasons: sorted(reasons.L2), l0Class: null, protectedSurface, lines };
  }
  return { tier: "L1", reasons: ["low-risk"], l0Class: null, protectedSurface, lines };
}

function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}
const byAt = (a, b) => (toMs(a.at) ?? 0) - (toMs(b.at) ?? 0);

/**
 * What the queue's history says about each pull request: the batches it was in, the red ones,
 * and when it left one as a culprit. A culprit is a "culprit-found" event, or a "pr-dequeued"
 * of a batch that already had a "checks-red" (the way every known culprit left so far: head
 * moved or label removed during the bisection, G02).
 * @param {object[]} events   history events, any order
 */
export function indexHistory(events) {
  const sorted = [...(events ?? [])].sort(byAt);
  const red = new Map(); // batchId → last checks-red event
  const byPr = new Map();
  const touch = (n) => {
    const key = Number(n);
    if (!byPr.has(key)) byPr.set(key, { batches: [], culprits: [], landed: [] });
    return byPr.get(key);
  };
  for (const e of sorted) {
    if (e.type === "checks-red" && e.batchId) red.set(e.batchId, e);
    for (const n of e.prs ?? []) {
      const rec = touch(n);
      if (e.type === "batch-started") rec.batches.push({ batchId: e.batchId, at: e.at });
      if (e.type === "landed") rec.landed.push({ batchId: e.batchId, at: e.at, sha: e.sha });
      const redBatch = e.batchId ? red.get(e.batchId) : undefined;
      const dequeuedFromRed = e.type === "pr-dequeued" && redBatch;
      if (e.type === "culprit-found" || dequeuedFromRed) {
        rec.culprits.push({
          at: e.at,
          batchId: e.batchId ?? null,
          jobs: redBatch?.detail ?? null,
          detail: e.detail ?? null,
        });
      }
    }
  }
  return byPr;
}

/**
 * The approval status the queue wrote right after an entry tells which head it approved: the
 * commit whose newest omni-queue/approval status was created inside [entry − 60 s, next entry).
 * Without one, the newest commit dated no later than the entry (shaSource "commit-date").
 */
function headAtEntry(commits, fromMs, toMs_) {
  let best = null;
  for (const c of commits ?? []) {
    for (const s of c.statuses ?? []) {
      if (s.context !== "omni-queue/approval") continue;
      const ms = toMs(s.createdAt);
      if (ms === null || ms < fromMs - 60_000 || ms >= toMs_) continue;
      if (!best || ms < best.ms) best = { sha: c.oid, ms };
    }
  }
  if (best) return { sha: best.sha, shaSource: "approval-status" };
  let dated = null;
  for (const c of commits ?? []) {
    const ms = toMs(c.committedDate);
    if (ms !== null && ms <= fromMs && (!dated || ms >= dated.ms)) dated = { sha: c.oid, ms };
  }
  return dated ? { sha: dated.sha, shaSource: "commit-date" } : { sha: null, shaSource: "unknown" };
}

const BAD_OUTCOMES = Object.freeze(["culprit", "owner-withdrew", "closed"]);

const inWindow = (at, fromMs, toMs_) => {
  const ms = toMs(at);
  return ms !== null && ms >= fromMs && ms < toMs_;
};

/**
 * The owner's and the queue's decision on one entry, and whether the shadow tier agrees.
 *  outcome: landed · culprit · owner-withdrew (label removed by an approver, never relabeled,
 *  not merged) · relabeled (removed or invalidated, then labeled again: a new entry) ·
 *  queue-removed (the queue took the label off, not as a culprit) · closed · open
 *  verdict: good (landed) · bad (culprit, owner-withdrew, closed) · null (still open, relabeled,
 *  queue-removed: nothing decided yet)
 *  agreement (L0 to L2 only: the tier would approve without a human): good → true, bad → false
 */
function decide(entry, ctx) {
  const { fromMs, toMs_, hasNext, pull, hist, config } = ctx;
  const timeline = pull.timeline ?? [];
  const label = lower(config.label);
  const isApprover = (login) => config.approvers.some((a) => lower(a) === lower(login));
  const unlabel = timeline.find(
    (t) => t.type === "unlabeled" && lower(t.label) === label && inWindow(t.at, fromMs, toMs_)
  );
  const culprit = (hist?.culprits ?? []).find((c) => inWindow(c.at, fromMs, toMs_));
  const merged = pull.mergedAt && inWindow(pull.mergedAt, fromMs, toMs_) ? pull.mergedAt : null;
  const closed = timeline.find((t) => t.type === "closed" && inWindow(t.at, fromMs, toMs_));
  const batches = (hist?.batches ?? []).filter((b) => inWindow(b.at, fromMs, toMs_));
  const protectedEvents = timeline.filter(
    (t) => t.type === "labeled" && lower(t.label) === lower(config.protectedApprovalLabel)
  );
  const protectedApproved = protectedEvents.some(
    (t) => isApprover(t.actor) && (toMs(t.at) ?? Infinity) < (toMs(merged) ?? toMs_)
  );
  let outcome;
  let verdictAt = null;
  if (culprit) {
    outcome = "culprit";
    verdictAt = culprit.at;
  } else if (merged) {
    outcome = "landed";
    verdictAt = merged;
  } else if (hasNext) {
    outcome = "relabeled";
  } else if (unlabel && (unlabel.actorIsBot || !isApprover(unlabel.actor))) {
    outcome = "queue-removed";
  } else if (unlabel) {
    outcome = "owner-withdrew";
    verdictAt = unlabel.at;
  } else if (closed) {
    outcome = "closed";
    verdictAt = closed.at;
  } else {
    outcome = "open";
  }
  let verdict = null;
  if (outcome === "landed") verdict = "good";
  if (BAD_OUTCOMES.includes(outcome)) verdict = "bad";
  const auto = entry.tier !== "L3";
  let agreement = null;
  if (auto && verdict) agreement = verdict === "good";
  return {
    outcome,
    verdict,
    verdictAt,
    agreement,
    protectedApproved,
    unlabeledAt: unlabel?.at ?? null,
    unlabeledBy: unlabel?.actor ?? null,
    mergedAt: merged,
    batches: batches.map((b) => b.batchId),
    culpritBatch: culprit?.batchId ?? null,
    culpritJobs: culprit?.jobs ?? null,
    tested: batches.length > 0,
  };
}

/**
 * One record per label entry.
 * @param {object[]} pulls   normalized pull requests (normalizePullNode)
 * @param {object[]} events  queue history events of the base
 * @param {{config: object, since: string, until?: string|null}} opts  since/until: ISO instants
 */
export function buildEntries(pulls, events, { config, since, until = null }) {
  const hist = indexHistory(events);
  const fromRange = toMs(since) ?? 0;
  const toRange = until ? (toMs(until) ?? Infinity) : Infinity;
  const label = lower(config.label);
  const out = [];
  for (const pull of pulls) {
    const entries = (pull.timeline ?? [])
      .filter((t) => t.type === "labeled" && lower(t.label) === label)
      .sort(byAt);
    entries.forEach((ev, i) => {
      const fromMs = toMs(ev.at);
      if (fromMs === null || fromMs < fromRange || fromMs >= toRange) return;
      const next = entries[i + 1];
      const toMs_ = next ? (toMs(next.at) ?? Infinity) : Infinity;
      const head = headAtEntry(pull.commits, fromMs, toMs_);
      const shadow = classifyPull(pull, config);
      const record = {
        pr: pull.number,
        entryAt: ev.at,
        entryIndex: i + 1,
        labeledBy: ev.actor ?? null,
        sha: head.sha,
        shaSource: head.shaSource,
        title: pull.title ?? null,
        author: pull.author ?? null,
        authorKind: authorKind(pull, config),
        session: null,
        sessionHint: pull.headRefName ?? null,
        isCrossRepository: Boolean(pull.isCrossRepository),
        files: (pull.files ?? []).length,
        lines: shadow.lines,
        tier: shadow.tier,
        reasons: shadow.reasons,
        l0Class: shadow.l0Class,
        protectedSurface: shadow.protectedSurface,
      };
      const decision = decide(record, {
        fromMs,
        toMs_,
        hasNext: Boolean(next),
        pull,
        hist: hist.get(Number(pull.number)),
        config,
      });
      out.push({ ...record, ...decision });
    });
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
  for (const x of observations) {
    n += 1;
    if (x) culprits += 1;
    llr += x ? step1 : step0;
    if (llr >= upper)
      return { n, culprits, llr, lower: lowerBound, upper, decision: "p>=p1", decidedAt: n };
    if (llr <= lowerBound) {
      return { n, culprits, llr, lower: lowerBound, upper, decision: "p<=p0", decidedAt: n };
    }
  }
  return { n, culprits, llr, lower: lowerBound, upper, decision: "continue", decidedAt: null };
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

/** Distribution, agreement per tier and per L0 class, and the SPRT on the tested entries. */
export function summarize(entries, opts = {}) {
  const tiers = {};
  for (const t of TIERS) {
    tiers[t] = { entries: 0, outcomes: {}, agree: 0, disagree: 0, tested: 0, culprits: 0 };
  }
  const l0Classes = {};
  for (const e of entries) {
    const t = tiers[e.tier];
    t.entries += 1;
    t.outcomes[e.outcome] = (t.outcomes[e.outcome] ?? 0) + 1;
    if (e.agreement === true) t.agree += 1;
    if (e.agreement === false) t.disagree += 1;
    if (e.tested && (e.outcome === "landed" || e.outcome === "culprit")) {
      t.tested += 1;
      if (e.outcome === "culprit") t.culprits += 1;
    }
    if (e.tier === "L0") {
      const c = (l0Classes[e.l0Class] ??= { entries: 0, agree: 0, disagree: 0, incidents: 0 });
      c.entries += 1;
      if (e.agreement === true) c.agree += 1;
      if (e.agreement === false) c.disagree += 1;
      if (e.outcome === "culprit") c.incidents += 1;
    }
  }
  for (const t of Object.values(tiers)) {
    const decided = t.agree + t.disagree;
    t.agreementRate = decided ? t.agree / decided : null;
    t.culpritRate = wilson(t.culprits, t.tested);
  }
  for (const c of Object.values(l0Classes)) {
    const decided = c.agree + c.disagree;
    c.agreementRate = decided ? c.agree / decided : null;
    c.readyForA2 =
      c.entries >= A2_MIN_ENTRIES &&
      c.incidents === 0 &&
      (c.agreementRate ?? 0) >= A2_MIN_AGREEMENT;
  }
  const tested = entries
    .filter((e) => e.tested && (e.outcome === "landed" || e.outcome === "culprit"))
    .sort((a, b) => byAt({ at: a.verdictAt }, { at: b.verdictAt }));
  const observations = tested.map((e) => (e.outcome === "culprit" ? 1 : 0));
  const seq = sprt(observations, opts.sprt);
  const culprits = observations.filter(Boolean).length;
  const protectedMismatch = entries.filter(
    (e) => e.protectedSurface !== e.protectedApproved && e.outcome === "landed"
  ).length;
  return {
    entries: entries.length,
    pulls: new Set(entries.map((e) => e.pr)).size,
    tiers,
    l0Classes,
    tested: observations.length,
    culprits,
    culpritRate: wilson(culprits, observations.length),
    // n and culprits here stop where the test decided (decidedAt); the totals are above.
    sprt: { ...SPRT_DEFAULTS, ...opts.sprt, ...seq },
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
  "id number title state mergedAt closedAt isCrossRepository headRefName baseRefName" +
  " author { __typename login }" +
  " files(first: 100) { totalCount pageInfo { hasNextPage endCursor } nodes { path additions" +
  " deletions changeType } }" +
  " commits(last: 100) { nodes { commit { oid committedDate status { contexts { context state" +
  " createdAt } } } } }" +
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

const fileOf = (f) => ({
  path: f.path,
  additions: f.additions ?? 0,
  deletions: f.deletions ?? 0,
  changeType: f.changeType ?? null,
});

/** GraphQL PullRequest node → the shape buildEntries reads. */
export function normalizePullNode(node) {
  const timeline = (node.timelineItems?.nodes ?? [])
    .filter((t) => TIMELINE_TYPES[t?.__typename])
    .map((t) => ({
      type: TIMELINE_TYPES[t.__typename],
      at: t.createdAt,
      label: t.label?.name ?? null,
      actor: t.actor?.login ?? null,
      actorIsBot: t.actor?.__typename === "Bot",
    }));
  return {
    id: node.id,
    number: node.number,
    title: node.title,
    state: node.state,
    mergedAt: node.mergedAt ?? null,
    closedAt: node.closedAt ?? null,
    isCrossRepository: Boolean(node.isCrossRepository),
    headRefName: node.headRefName ?? null,
    baseRefName: node.baseRefName ?? null,
    author: node.author?.login ?? null,
    authorIsBot: node.author?.__typename === "Bot",
    files: (node.files?.nodes ?? []).map(fileOf),
    filesTotal: node.files?.totalCount ?? null,
    filesNext: node.files?.pageInfo?.hasNextPage ? node.files.pageInfo.endCursor : null,
    timeline,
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

/**
 * Pull requests of the base updated since the first day, through the search API (at most 1,000
 * results per query: the created range is halved until each part fits), keeping those with a
 * label entry inside [since, until).
 * @param {(query: string, variables: object) => Promise<object>} graphql  returns "data"
 */
export async function collectPulls(graphql, { owner, repo, base, since, until, label, today }) {
  const fromMs = toMs(since);
  const toMs_ = until ? toMs(until) : Infinity;
  const wanted = new Map();
  const searchPart = async (createdFrom, createdTo) => {
    const range = createdFrom ? " created:" + createdFrom + ".." + createdTo : "";
    const q =
      "repo:" + owner + "/" + repo + " is:pr base:" + base + " updated:>=" + isoDay(fromMs) + range;
    let after = null;
    let first = true;
    for (;;) {
      const data = await graphql(SEARCH_QUERY, { q, after });
      const page = data.search;
      if (first && page.issueCount > 1000) return false;
      first = false;
      for (const n of page.nodes ?? []) {
        const hit = (n.timelineItems?.nodes ?? []).some((t) => {
          const ms = toMs(t.createdAt);
          return lower(t.label?.name) === lower(label) && ms !== null && ms >= fromMs && ms < toMs_;
        });
        if (hit) wanted.set(n.id, n.number);
      }
      if (!page.pageInfo?.hasNextPage) return true;
      after = page.pageInfo.endCursor;
    }
  };
  const split = async (fromDay, toDay) => {
    if (await searchPart(fromDay, toDay)) return;
    const a = toMs(fromDay + "T00:00:00Z");
    const b = toMs(toDay + "T00:00:00Z");
    if (b - a < DAY_MS) throw new Error("more than 1000 pull requests created on " + fromDay);
    const mid = a + Math.floor((b - a) / DAY_MS / 2) * DAY_MS;
    await split(fromDay, isoDay(mid));
    await split(isoDay(mid + DAY_MS), toDay);
  };
  if (!(await searchPart(null, null))) await split("2015-01-01", today);
  const pulls = [];
  const ids = [...wanted.keys()];
  for (let start = 0; start < ids.length; start += 10) {
    const data = await graphql(NODES_QUERY, { ids: ids.slice(start, start + 10) });
    for (const node of data.nodes ?? []) {
      if (!node) continue;
      const pull = normalizePullNode(node);
      let cursor = pull.filesNext;
      while (cursor) {
        const more = await graphql(FILES_QUERY, { id: pull.id, after: cursor });
        const files = more.node?.files;
        for (const f of files?.nodes ?? []) pull.files.push(fileOf(f));
        cursor = files?.pageInfo?.hasNextPage ? files.pageInfo.endCursor : null;
      }
      pull.filesComplete = pull.filesTotal === null || pull.files.length >= pull.filesTotal;
      pulls.push(pull);
    }
  }
  return pulls.sort((a, b) => a.number - b.number);
}
