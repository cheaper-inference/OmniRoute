// Plan A.1: the approval tiers in shadow (scripts/merge-queue/approval-shadow.mjs) and the
// \`approval-shadow\` CLI command. Read-only by construction: the fakes record no write.
import assert from "node:assert/strict";
import test from "node:test";
import {
  buildEntries,
  classifyPull,
  collectPulls,
  indexHistory,
  L1_MAX_LINES,
  normalizePullNode,
  pathWords,
  sprt,
  summarize,
  wilson,
} from "../../../scripts/merge-queue/approval-shadow.mjs";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";

const config = loadConfig();
const file = (path, changeType = "MODIFIED", additions = 5, deletions = 1) => ({
  path,
  changeType,
  additions,
  deletions,
});
const pull = (files, extra = {}) => ({ author: "diegosouzapw", files, ...extra });
const tierOf = (files, extra) => classifyPull(pull(files, extra), config);

test("pathWords splits directories, punctuation and camelCase, without the extension", () => {
  assert.deepEqual(pathWords("src/lib/api/requireManagementAuth.ts"), [
    "src",
    "lib",
    "api",
    "require",
    "management",
    "auth",
  ]);
  assert.deepEqual(pathWords("src/author-card.tsx"), ["src", "author", "card"]);
});

test("L0: docs only, or translated mirrors only, from a branch of this repository", () => {
  const docs = tierOf([file("docs/guides/X.md"), file("README.md")]);
  assert.equal(docs.tier, "L0");
  assert.equal(docs.l0Class, "docs");
  const mirrors = tierOf([file("src/i18n/messages/pt-BR.json"), file("docs/i18n/vi/README.md")]);
  assert.equal(mirrors.tier, "L0");
  assert.equal(mirrors.l0Class, "i18n-mirror");
  const withFragment = tierOf([file("docs/a.md"), file("changelog.d/fixes/x.md", "ADDED")]);
  assert.equal(withFragment.l0Class, "docs");
  const both = tierOf([file("docs/a.md"), file("src/i18n/messages/de.json")]);
  assert.equal(both.l0Class, "docs+i18n-mirror");
  // The English source is new text, not a mirror.
  assert.equal(tierOf([file("src/i18n/messages/en.json")]).tier, "L1");
});

test("L3: today's protected paths and every class of decision 3", () => {
  const cases = [
    ["AGENTS.md", "protected-path"],
    ["scripts/merge-queue/tick.mjs", "protected-path"],
    ["config/quality/quality-baseline.json", "quality-gate"],
    ["scripts/check/check-x.mjs", "quality-gate"],
    ["src/server/authz/routeGuard.ts", "route-guard"],
    ["open-sse/utils/publicCreds.ts", "credentials"],
    ["src/lib/guardrails/piiMasker.ts", "pii"],
    ["package.json", "manifest-or-lockfile"],
    ["open-sse/package-lock.json", "manifest-or-lockfile"],
    ["src/lib/auth/totp.ts", "auth"],
    ["src/lib/api/requireManagementAuth.ts", "auth"],
    ["src/lib/db/encryption.ts", "crypto"],
    ["src/lib/db/migrations/190_x.sql", "migration"],
    ["docs/ops/OMNI_QUEUE.md", "policy"],
    [".husky/pre-commit", "policy"],
  ];
  for (const [path, reason] of cases) {
    const got = tierOf([file(path)]);
    assert.equal(got.tier, "L3", path);
    assert.ok(got.reasons.includes(reason), path + " → " + got.reasons.join(","));
  }
  assert.equal(tierOf([file("AGENTS.md")]).protectedSurface, true);
  assert.equal(tierOf([file("src/lib/auth/totp.ts")]).protectedSurface, false);
});

test("L3: a fork without endorsement, an incomplete file list, no files", () => {
  const fork = tierOf([file("src/a.ts")], { isCrossRepository: true, author: "someone" });
  assert.deepEqual(fork.reasons, ["fork-without-endorsement"]);
  assert.equal(tierOf([file("src/a.ts")], { isCrossRepository: true }).tier, "L1");
  assert.equal(tierOf([file("docs/a.md")], { filesComplete: false }).tier, "L3");
  assert.equal(tierOf([]).tier, "L3");
});

test("a sensitive word only counts in code paths, and only as a whole word", () => {
  assert.equal(tierOf([file("src/shared/author.ts")]).tier, "L1");
  assert.equal(tierOf([file("tests/unit/oidc-callback.test.ts", "ADDED")]).tier, "L1");
  assert.equal(tierOf([file("docs/security/AUTH_GUIDE.md")]).tier, "L0");
});

test("L2: an existing test or allowlist changed, a medium-risk core file, too many lines", () => {
  assert.deepEqual(tierOf([file("src/a.ts"), file("tests/unit/a.test.ts")]).reasons, [
    "existing-test-changed",
  ]);
  // Adding a test (Hard Rule 18) keeps L1.
  assert.equal(tierOf([file("src/a.ts"), file("tests/unit/a.test.ts", "ADDED")]).tier, "L1");
  assert.deepEqual(tierOf([file("config/check-allowlist.json")]).reasons, ["allowlist-changed"]);
  assert.deepEqual(tierOf([file("src/lib/db/settings.ts")]).reasons, ["medium-risk-core"]);
  const big = tierOf([file("src/a.ts", "MODIFIED", L1_MAX_LINES, 1)]);
  assert.deepEqual(big.reasons, ["over-" + L1_MAX_LINES + "-lines"]);
  assert.equal(tierOf([file("src/a.ts", "MODIFIED", L1_MAX_LINES - 1, 1)]).tier, "L1");
});

test("L3 wins over L0 and L2, and every L3 reason is listed in order", () => {
  const got = tierOf([file("docs/a.md"), file("package.json"), file("src/lib/auth/x.ts")]);
  assert.equal(got.tier, "L3");
  assert.deepEqual(got.reasons, ["auth", "manifest-or-lockfile"]);
});

// ───────────── entries ─────────────

const SINCE = "2026-11-25T00:00:00.000Z";
const T = (h) => new Date(Date.parse(SINCE) + h * 3_600_000).toISOString();
const labeled = (h, label = "omni-queue", actor = "diegosouzapw") => ({
  type: "labeled",
  at: T(h),
  label,
  actor,
  actorIsBot: false,
});
const unlabeled = (h, actor = "diegosouzapw", actorIsBot = false) => ({
  type: "unlabeled",
  at: T(h),
  label: "omni-queue",
  actor,
  actorIsBot,
});
const approval = (h) => ({ context: "omni-queue/approval", state: "SUCCESS", createdAt: T(h) });

function fixture() {
  const pulls = [
    // landed: L1, approval status on the second commit
    {
      number: 1,
      files: [file("src/a.ts")],
      author: "diegosouzapw",
      headRefName: "fix/a",
      mergedAt: T(5),
      timeline: [labeled(1)],
      commits: [
        { oid: "a".repeat(40), committedDate: T(0), statuses: [] },
        { oid: "b".repeat(40), committedDate: T(0.5), statuses: [approval(1.01)] },
      ],
    },
    // culprit: in red batch b2, the bisection's verdict
    {
      number: 2,
      files: [file("docs/x.md")],
      author: "diegosouzapw",
      timeline: [labeled(1), unlabeled(4)],
      commits: [{ oid: "c".repeat(40), committedDate: T(0), statuses: [] }],
    },
    // withdrawn, relabeled, then landed with protected-approved
    {
      number: 3,
      files: [file("AGENTS.md")],
      author: "diegosouzapw",
      mergedAt: T(9),
      timeline: [labeled(1), unlabeled(2), labeled(3), labeled(3.1, "protected-approved")],
      commits: [],
    },
    // owner withdrew, never relabeled
    {
      number: 4,
      files: [file("src/b.ts")],
      author: "diegosouzapw",
      timeline: [labeled(2), unlabeled(3)],
      commits: [],
    },
    // label from before the range: not an entry; then the queue took it off
    {
      number: 5,
      files: [file("src/c.ts")],
      author: "diegosouzapw",
      timeline: [labeled(-30), labeled(6), unlabeled(7, "omni-queue", true)],
      commits: [],
    },
    // left red batch b1 by a push, no verdict
    {
      number: 6,
      files: [file("src/d.ts")],
      author: "diegosouzapw",
      timeline: [labeled(1)],
      commits: [],
    },
  ];
  const events = [
    { at: T(1.5), type: "batch-started", batchId: "b1", prs: [1, 2, 6] },
    { at: T(2.5), type: "checks-red", batchId: "b1", prs: [1, 2, 6], detail: "Gate / CI, Lint" },
    { at: T(2.55), type: "pr-dequeued", batchId: "b1", prs: [6], detail: "withdrawn: head moved" },
    { at: T(2.6), type: "batch-started", batchId: "b2", prs: [2] },
    { at: T(3.5), type: "checks-red", batchId: "b2", prs: [2], detail: "Unit Tests (1/8)" },
    { at: T(3.6), type: "culprit-found", batchId: "b2", prs: [2], detail: "Unit Tests (1/8)" },
    { at: T(4), type: "batch-started", batchId: "b3", prs: [1] },
    { at: T(5), type: "landed", batchId: "b3", prs: [1], sha: "d".repeat(40) },
    { at: T(8), type: "pr-dequeued", batchId: "b9", prs: [5], detail: "withdrawn: label" },
  ];
  return { pulls, events };
}

test("indexHistory: only a bisection verdict is a culprit; leaving a red batch is recorded apart", () => {
  const { events } = fixture();
  const idx = indexHistory(events);
  assert.deepEqual(
    idx.get(2).culprits.map((c) => [c.batchId, c.jobs]),
    [["b2", "Unit Tests (1/8)"]]
  );
  assert.equal(idx.get(6).culprits.length, 0);
  assert.deepEqual(
    idx.get(6).leftRed.map((c) => [c.batchId, c.jobs]),
    [["b1", "Gate / CI, Lint"]]
  );
  assert.equal(idx.get(5).leftRed.length, 0, "b9 never went red");
  assert.deepEqual(
    idx.get(1).batches.map((b) => b.batchId),
    ["b1", "b3"]
  );
});

test("buildEntries: one record per label entry, with SHA, batches, tier and the decisions", () => {
  const { pulls, events } = fixture();
  const entries = buildEntries(pulls, events, { config, since: SINCE });
  const by = (pr, i = 1) => entries.find((e) => e.pr === pr && e.entryIndex === i);
  assert.equal(entries.length, 7, "the label of #5 before the range is not an entry");

  const landed = by(1);
  assert.equal(landed.outcome, "landed");
  assert.equal(landed.tier, "L1");
  assert.equal(landed.sha, "b".repeat(40));
  assert.equal(landed.shaSource, "approval-status");
  assert.deepEqual(landed.batches, ["b1", "b3"]);
  assert.equal(landed.agreement, true);
  assert.equal(landed.session, null);
  assert.equal(landed.sessionHint, "fix/a");
  assert.equal(landed.authorKind, "approver-account");

  const culprit = by(2);
  assert.equal(culprit.outcome, "culprit");
  assert.equal(culprit.culpritBatch, "b2");
  assert.equal(culprit.culpritJobs, "Unit Tests (1/8)");
  assert.equal(culprit.tier, "L0");
  assert.equal(culprit.agreement, false, "L0 would have let a culprit in");
  assert.equal(culprit.sha, "c".repeat(40));
  assert.equal(culprit.shaSource, "commit-date");

  assert.equal(by(3, 1).outcome, "relabeled");
  assert.equal(by(3, 1).verdict, null);
  assert.equal(by(3, 2).outcome, "landed");
  assert.equal(by(3, 2).tier, "L3");
  assert.equal(by(3, 2).protectedApproved, true);
  assert.equal(by(3, 2).agreement, null, "a human approves L3 anyway");

  assert.equal(by(4).outcome, "owner-withdrew");
  assert.equal(by(4).agreement, false);

  const removed = entries.find((e) => e.pr === 5);
  assert.equal(removed.entryIndex, 2);
  assert.equal(removed.outcome, "queue-removed");
  assert.equal(removed.verdict, null);
  assert.equal(removed.removedByQueue, "bot");

  assert.equal(by(6).outcome, "left-red-batch");
  assert.equal(by(6).culpritBatch, "b1");
  assert.equal(by(6).verdict, null, "no verdict: not a culprit");
  assert.equal(by(6).agreement, null);
});

test("buildEntries: --until bounds the entries", () => {
  const { pulls, events } = fixture();
  const entries = buildEntries(pulls, events, { config, since: SINCE, until: T(2) });
  assert.deepEqual(
    entries.map((e) => e.pr),
    [1, 2, 3, 6]
  );
});

test("summarize: distribution, agreement, culprit rate and the SPRT on tested entries", () => {
  const { pulls, events } = fixture();
  const s = summarize(buildEntries(pulls, events, { config, since: SINCE }));
  assert.equal(s.entries, 7);
  assert.equal(s.pulls, 6);
  assert.equal(s.tiers.L0.entries, 1);
  assert.equal(s.tiers.L1.entries, 4);
  assert.equal(s.tiers.L3.entries, 2);
  assert.equal(s.tiers.L1.agreementRate, 0.5);
  assert.equal(s.l0Classes.docs.incidents, 1);
  assert.equal(s.l0Classes.docs.readyForA2, false);
  // Tested and decided: #1 landed, #2 culprit (#3 landed but never in a batch of the range).
  assert.equal(s.tested, 2);
  assert.equal(s.culprits, 1);
  assert.equal(s.sprt.n, 2);
  assert.equal(s.sprt.culprits, 1);
  assert.equal(s.sprt.decision, "continue");
  assert.equal(s.landedWithProtectedMismatch, 0);
  // The upper bound also reads #6 (left red batch b1) as a culprit, as G02 counted.
  assert.equal(s.upperBound.tested, 3);
  assert.equal(s.upperBound.culprits, 2);
  assert.equal(s.entriesWithFinalHeadFiles, 7, "no fixture carries a head SHA or compare data");
});

// Review S1 to S4 (READY/review/approval-shadow-proofs.test.mjs), with the corrected reading.
const unlabeledBot = (h) => unlabeled(h, "omni-queue", true);

test("S1: co-members of a red batch that leave for already-in-base or base-conflict are no culprits", () => {
  const events = [
    { at: T(1), type: "batch-started", batchId: "b1", prs: [10, 11, 12] },
    { at: T(2), type: "checks-red", batchId: "b1", prs: [10, 11, 12], detail: "Unit Tests (1/8)" },
    { at: T(2.1), type: "culprit-found", batchId: "b1", prs: [10] },
    { at: T(2.2), type: "pr-dequeued", batchId: "b1", prs: [11], detail: "already-in-base" },
    { at: T(2.3), type: "pr-dequeued", batchId: "b1", prs: [12], detail: "base-conflict" },
  ];
  const pulls = [10, 11, 12].map((n) => ({
    number: n,
    files: [file("src/x" + n + ".ts")],
    author: "diegosouzapw",
    timeline: [labeled(0.5), unlabeledBot(2.4)],
    commits: [],
    mergedAt: n === 11 ? T(2.15) : null,
  }));
  const entries = buildEntries(pulls, events, { config, since: SINCE });
  assert.deepEqual(Object.fromEntries(entries.map((e) => [e.pr, e.outcome])), {
    10: "culprit",
    11: "landed",
    12: "queue-removed",
  });
  assert.equal(summarize(entries).culprits, 1);
});

test("S2: each entry is classified from the files of the head it approved", () => {
  const head1 = "1".repeat(40);
  const head2 = "2".repeat(40);
  const pull = {
    number: 20,
    author: "diegosouzapw",
    headSha: head2,
    files: [file("docs/a.md"), file("src/lib/db/core.ts")],
    filesBySha: { [head1]: { files: [file("docs/a.md")], complete: true } },
    timeline: [labeled(1), unlabeledBot(2), labeled(3)],
    commits: [
      { oid: head1, committedDate: T(0), statuses: [approval(1.01)] },
      { oid: head2, committedDate: T(2.5), statuses: [approval(3.01)] },
    ],
    mergedAt: T(5),
  };
  const [e1, e2] = buildEntries([pull], [], { config, since: SINCE });
  assert.equal(e1.sha, head1);
  assert.equal(e1.tier, "L0");
  assert.equal(e1.filesAt, "entry-head");
  assert.equal(e2.sha, head2);
  assert.equal(e2.tier, "L2");
  assert.equal(e2.filesAt, "entry-head");
  // Without the files of the approved head the entry says it is approximate.
  const [approx] = buildEntries([{ ...pull, filesBySha: {} }], [], { config, since: SINCE });
  assert.equal(approx.filesAt, "final-head");
  assert.equal(approx.tier, "L2");
});

test("S3: the approved head is the commit with the earliest approval status in the window", () => {
  const ok = (h) => ({ context: "omni-queue/approval", state: "SUCCESS", createdAt: T(h) });
  const pull = {
    number: 30,
    author: "diegosouzapw",
    files: [file("src/a.ts")],
    timeline: [labeled(1)],
    mergedAt: null,
    commits: [
      { oid: "b".repeat(40), committedDate: T(0.5), statuses: [ok(1.5)] },
      { oid: "a".repeat(40), committedDate: T(0), statuses: [ok(1.01)] },
    ],
  };
  const [e] = buildEntries([pull], [], { config, since: SINCE });
  assert.equal(e.sha, "a".repeat(40));
  assert.equal(e.shaSource, "approval-status");
});

test("S4: under voice owner, a removal the queue made is told apart from the owner's", () => {
  assert.equal(config.voice, "owner");
  const base = { author: "diegosouzapw", files: [file("docs/a.md")], mergedAt: null, commits: [] };
  const byOwnerLogin = unlabeled(2); // the queue writes with the owner's login
  const viaHistory = { ...base, number: 40, timeline: [labeled(1), byOwnerLogin] };
  const viaComment = {
    ...base,
    number: 41,
    timeline: [
      labeled(1),
      byOwnerLogin,
      { type: "queue-comment", at: T(1.99), key: "head-changed:abc" },
    ],
  };
  const reallyOwner = { ...base, number: 42, timeline: [labeled(1), byOwnerLogin] };
  const events = [
    { at: T(2.01), type: "pr-dequeued", prs: [40], detail: "base-conflict" },
    // the queue noticing the owner's removal is no removal by the queue
    { at: T(2.02), type: "pr-dequeued", prs: [42], detail: "withdrawn: queue label removed" },
  ];
  const entries = buildEntries([viaHistory, viaComment, reallyOwner], events, {
    config,
    since: SINCE,
  });
  const by = Object.fromEntries(entries.map((e) => [e.pr, e]));
  assert.equal(by[40].outcome, "queue-removed");
  assert.equal(by[40].removedByQueue, "base-conflict");
  assert.equal(by[40].agreement, null);
  assert.equal(by[41].outcome, "queue-removed");
  assert.equal(by[41].removedByQueue, "head-changed");
  assert.equal(by[42].outcome, "owner-withdrew");
  assert.equal(by[42].agreement, false);
});

// ───────────── statistics ─────────────

test("sprt: Wald's bounds for 2% against 5%, alpha = beta = 10%", () => {
  const none = sprt(Array.from({ length: 200 }, () => 0));
  assert.equal(none.decision, "p<=p0");
  assert.equal(none.decidedAt, 71, "ceil(ln 9 / ln(0.98 / 0.95))");
  const bad = sprt([1, 1, 1, 0]);
  assert.equal(bad.decision, "p>=p1");
  assert.equal(bad.decidedAt, 3, "3 × ln 2.5 > ln 9");
  assert.equal(sprt([1, 0, 0]).decision, "continue");
  assert.ok(Math.abs(none.upper - Math.log(9)) < 1e-12);
});

/** Deterministic PRNG (mulberry32): the Monte Carlo below gives the same numbers every run. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function monteCarlo(p, runs, seed) {
  const next = rng(seed);
  let total = 0;
  let saysBad = 0;
  for (let r = 0; r < runs; r++) {
    const obs = [];
    let res;
    do {
      obs.push(next() < p ? 1 : 0);
      res = sprt(obs);
    } while (res.decision === "continue");
    total += res.n;
    if (res.decision === "p>=p1") saysBad += 1;
  }
  return { mean: total / runs, saysBad: saysBad / runs };
}

test("sprt: the expected sample sizes of G02 (126 if p = 5%, 153 if p = 2%)", () => {
  const atP1 = monteCarlo(0.05, 3000, 1);
  const atP0 = monteCarlo(0.02, 3000, 2);
  assert.ok(atP1.mean > 110 && atP1.mean < 145, "p = 5%: " + atP1.mean);
  assert.ok(atP0.mean > 135 && atP0.mean < 175, "p = 2%: " + atP0.mean);
  assert.ok(atP1.saysBad > 0.85, "decides p ≥ 5% in about 90%: " + atP1.saysBad);
  assert.ok(atP0.saysBad < 0.13, "and in about 8% when p = 2%: " + atP0.saysBad);
});

test("wilson: G02's 5 culprits in 83 entries give 2.6% to 13.3%", () => {
  const w = wilson(5, 83);
  assert.equal(w.low.toFixed(3), "0.026");
  assert.equal(w.high.toFixed(3), "0.133");
  assert.deepEqual(wilson(0, 0), { p: null, low: null, high: null });
});

// ───────────── GitHub reading ─────────────

const node = (number, labels, extra = {}) => ({
  id: "PR_" + number,
  number,
  timelineItems: {
    nodes: labels.map(([name, at]) => ({ createdAt: at, label: { name } })),
  },
  ...extra,
});

function fakeGraphql({ searchPages, details, filesPages = {}, issueCount }) {
  const calls = [];
  const graphql = async (query, variables) => {
    calls.push({ query, variables });
    if (query.includes("search(")) {
      const page = searchPages(variables);
      return {
        search: {
          issueCount: issueCount ? issueCount(variables.q) : page.nodes.length,
          pageInfo: page.pageInfo ?? { hasNextPage: false },
          nodes: page.nodes,
        },
      };
    }
    if (query.includes("nodes(ids")) return { nodes: variables.ids.map((id) => details[id]) };
    return { node: { files: filesPages[variables.after] } };
  };
  return { graphql, calls };
}

const detail = (number, extra = {}) => ({
  id: "PR_" + number,
  number,
  author: { __typename: "User", login: "diegosouzapw" },
  files: { totalCount: 1, pageInfo: { hasNextPage: false }, nodes: [file("src/a.ts")] },
  commits: { nodes: [] },
  timelineItems: {
    pageInfo: { hasNextPage: false },
    nodes: [
      {
        __typename: "LabeledEvent",
        createdAt: T(1),
        label: { name: "omni-queue" },
        actor: { __typename: "User", login: "diegosouzapw" },
      },
      { __typename: "MergedEvent", createdAt: T(2) },
    ],
  },
  ...extra,
});

test("collectPulls: pages the search and keeps the pull requests with an entry in range", async () => {
  const { graphql, calls } = fakeGraphql({
    searchPages: ({ after }) =>
      after
        ? { nodes: [node(3, [["omni-queue", T(-50)]]), node(4, [["omni-queue", T(30)]])] }
        : {
            nodes: [node(1, [["omni-queue", T(1)]]), node(2, [["hold", T(1)]])],
            pageInfo: { hasNextPage: true, endCursor: "c1" },
          },
    details: {
      PR_1: detail(1, {
        files: {
          totalCount: 2,
          pageInfo: { hasNextPage: true, endCursor: "f1" },
          nodes: [file("src/a.ts")],
        },
      }),
      PR_4: detail(4),
    },
    filesPages: { f1: { pageInfo: { hasNextPage: false }, nodes: [file("src/b.ts")] } },
  });
  const pulls = await collectPulls(graphql, {
    owner: "o",
    repo: "r",
    base: "release/v1.2.3",
    since: SINCE,
    until: T(24),
    label: "omni-queue",
    today: "2026-11-29",
  });
  assert.deepEqual(
    pulls.map((p) => p.number),
    [1]
  );
  assert.deepEqual(
    pulls[0].files.map((f) => f.path),
    ["src/a.ts", "src/b.ts"]
  );
  assert.equal(pulls[0].filesComplete, true);
  assert.deepEqual(
    pulls[0].timeline.map((t) => t.type),
    ["labeled"],
    "events of other types are dropped"
  );
  assert.equal(calls[0].variables.q, "repo:o/r is:pr base:release/v1.2.3 updated:>=2026-11-25");
});

test("collectPulls: over 1,000 results, the created range is halved until each part fits", async () => {
  const span = (q) => {
    const m = / created:(\d{4}-\d{2}-\d{2})\.\.(\d{4}-\d{2}-\d{2})$/.exec(q);
    return m ? (Date.parse(m[2]) - Date.parse(m[1])) / 86_400_000 : Infinity;
  };
  const { graphql, calls } = fakeGraphql({
    searchPages: () => ({ nodes: [] }),
    issueCount: (q) => (span(q) < 400 ? 10 : 5000),
    details: {},
  });
  const pulls = await collectPulls(graphql, {
    owner: "o",
    repo: "r",
    base: "release/v1.2.3",
    since: SINCE,
    until: null,
    label: "omni-queue",
    today: "2026-11-29",
  });
  assert.deepEqual(pulls, []);
  // The parts that fit cover 2015-01-01 to today with no gap and no overlap.
  const parts = calls
    .map((c) => / created:(\S+)\.\.(\S+)$/.exec(c.variables.q))
    .filter((m) => m && span(m[0]) < 400)
    .map((m) => [m[1], m[2]])
    .sort((x, y) => Date.parse(x[0]) - Date.parse(y[0]));
  assert.equal(parts[0][0], "2015-01-01");
  assert.equal(parts.at(-1)[1], "2026-11-29");
  for (let i = 1; i < parts.length; i++) {
    assert.equal(Date.parse(parts[i][0]) - Date.parse(parts[i - 1][1]), 86_400_000);
  }
});

test("collectPulls: a single day over 1,000 results throws instead of dropping some", async () => {
  const { graphql } = fakeGraphql({
    searchPages: () => ({ nodes: [] }),
    issueCount: () => 5000,
    details: {},
  });
  await assert.rejects(
    collectPulls(graphql, {
      owner: "o",
      repo: "r",
      base: "b",
      since: SINCE,
      until: null,
      label: "omni-queue",
      today: "2015-01-03",
    }),
    /more than 1000 pull requests created on/
  );
});

test("collectPulls: reads the files of an approved head that is not the final one", async () => {
  const old = "1".repeat(40);
  const { graphql } = fakeGraphql({
    searchPages: () => ({ nodes: [node(8, [["omni-queue", T(1)]])] }),
    details: {
      PR_8: detail(8, {
        headRefOid: "2".repeat(40),
        baseRefName: "release/v1.2.3",
        commits: {
          nodes: [
            {
              commit: {
                oid: old,
                committedDate: T(0),
                status: { contexts: [approval(1.01)] },
              },
            },
          ],
        },
      }),
    },
  });
  const asked = [];
  const compare = async (base, sha) => {
    asked.push([base, sha]);
    return { files: [file("docs/a.md")], complete: true };
  };
  const pulls = await collectPulls(graphql, {
    owner: "o",
    repo: "r",
    base: "release/v1.2.3",
    since: SINCE,
    until: null,
    label: "omni-queue",
    today: "2026-11-29",
    compare,
  });
  assert.deepEqual(asked, [["release/v1.2.3", old]]);
  const [entry] = buildEntries(pulls, [], { config, since: SINCE });
  assert.equal(entry.filesAt, "entry-head");
  assert.equal(entry.tier, "L0");
});

test("normalizePullNode: bots, missing fields, a cut timeline", () => {
  const n = normalizePullNode({
    id: "x",
    number: 9,
    author: { __typename: "Bot", login: "dependabot" },
    timelineItems: { pageInfo: { hasNextPage: true }, nodes: [{ __typename: "Unknown" }] },
  });
  assert.equal(n.authorIsBot, true);
  assert.equal(n.timelineComplete, false);
  assert.deepEqual(n.timeline, []);
  assert.deepEqual(n.files, []);
  assert.equal(n.filesTotal, null);
  const withComments = normalizePullNode({
    id: "y",
    number: 10,
    headRefOid: "f".repeat(40),
    comments: {
      nodes: [
        { createdAt: T(1), body: "text\n\n<!-- omni-queue:conflict:abc123 -->" },
        { createdAt: T(2), body: "a human comment" },
      ],
    },
  });
  assert.equal(withComments.headSha, "f".repeat(40));
  assert.deepEqual(withComments.timeline, [
    { type: "queue-comment", at: T(1), key: "conflict:abc123" },
  ]);
});

// ───────────── CLI ─────────────

function cliFake({ pull = detail(7), compare = null } = {}) {
  const writes = [];
  const compares = [];
  const gh = {
    owner: "o",
    repo: "r",
    async listPathCommits() {
      return [];
    },
    async request(method, path, { body } = {}) {
      if (method === "GET" && path.includes("/compare/")) {
        compares.push(path);
        return { data: compare };
      }
      if (method !== "POST" || path !== "/graphql") writes.push([method, path]);
      if (body.query.includes("search(")) {
        return {
          data: {
            data: {
              search: {
                issueCount: 1,
                pageInfo: { hasNextPage: false },
                nodes: [node(7, [["omni-queue", T(1)]])],
              },
            },
          },
        };
      }
      return { data: { data: { nodes: [pull] } } };
    },
  };
  return { gh, writes, compares };
}

async function runShadow(argv, fakeOpts) {
  const { gh, writes, compares } = cliFake(fakeOpts);
  const out = [];
  const err = [];
  const code = await runCli(argv, {
    gh,
    config,
    now: () => "2026-11-29T12:00:00Z",
    out: (l) => out.push(l),
    err: (l) => err.push(l),
  });
  return { code, out, err, writes, compares };
}

test("cli approval-shadow: JSON lines per entry, --summary one object, nothing written", async () => {
  const base = ["approval-shadow", "--since", "2026-11-25", "--base", "release/v3.8.55"];
  const lines = await runShadow(base);
  assert.equal(lines.code, 0, lines.err.join("\n"));
  assert.equal(lines.out.length, 1);
  const entry = JSON.parse(lines.out[0]);
  assert.equal(entry.pr, 7);
  assert.equal(entry.tier, "L1");
  assert.deepEqual(lines.writes, []);
  const summary = await runShadow([...base, "--summary"]);
  assert.equal(summary.code, 0);
  assert.equal(JSON.parse(summary.out.join("\n")).entries, 1);
});

test("cli approval-shadow: usage errors exit 2", async () => {
  for (const argv of [
    ["approval-shadow", "--base", "release/v3.8.55"],
    ["approval-shadow", "--since", "2026-13-01", "--base", "release/v3.8.55"],
    ["approval-shadow", "--since", "2026-11-25", "--base", "main"],
    ["approval-shadow", "7", "--since", "2026-11-25", "--base", "release/v3.8.55"],
    ["approval-shadow", "--since", "2026-11-25", "--limit", "3", "--base", "release/v3.8.55"],
  ]) {
    const { code } = await runShadow(argv);
    assert.equal(code, 2, argv.join(" "));
  }
});

test("cli approval-shadow: an older approved head is classified from compare base...sha", async () => {
  const old = "1".repeat(40);
  const pull = detail(7, {
    headRefOid: "2".repeat(40),
    baseRefName: "release/v3.8.55",
    commits: {
      nodes: [
        { commit: { oid: old, committedDate: T(0), status: { contexts: [approval(1.01)] } } },
      ],
    },
  });
  const argv = ["approval-shadow", "--since", "2026-11-25", "--base", "release/v3.8.55"];
  const ahead = await runShadow(argv, {
    pull,
    compare: {
      status: "ahead",
      files: [{ filename: "docs/a.md", status: "modified", additions: 1, deletions: 0 }],
    },
  });
  assert.deepEqual(ahead.compares, ["/repos/o/r/compare/release/v3.8.55..." + old]);
  const entry = JSON.parse(ahead.out[0]);
  assert.equal(entry.filesAt, "entry-head");
  assert.equal(entry.tier, "L0");
  assert.deepEqual(ahead.writes, []);
  // A head already in the base (landed since) has an empty three-dot diff: final files instead.
  for (const compare of [
    { status: "behind", files: [] },
    { status: "ahead", files: [] },
  ]) {
    const behind = await runShadow(argv, { pull, compare });
    const approx = JSON.parse(behind.out[0]);
    assert.equal(approx.filesAt, "final-head");
    assert.equal(approx.tier, "L1");
  }
});

test("a red batch left after the next label still belongs to the entry that started it", () => {
  const events = [
    { at: T(1), type: "batch-started", batchId: "b58", prs: [50] },
    { at: T(2), type: "checks-red", batchId: "b58", prs: [50], detail: "Unit Tests (3/8)" },
    { at: T(3.5), type: "pr-dequeued", batchId: "b58", prs: [50], detail: "withdrawn: head moved" },
    { at: T(4), type: "batch-started", batchId: "b71", prs: [50] },
    { at: T(5), type: "landed", batchId: "b71", prs: [50] },
  ];
  const pull = {
    number: 50,
    author: "diegosouzapw",
    files: [file("src/a.ts")],
    timeline: [labeled(0.5), labeled(3)],
    commits: [],
    mergedAt: T(5),
  };
  const [first, second] = buildEntries([pull], events, { config, since: SINCE });
  assert.equal(first.outcome, "left-red-batch");
  assert.equal(first.culpritBatch, "b58");
  assert.equal(second.outcome, "landed");
  assert.deepEqual(second.batches, ["b71"]);
});
