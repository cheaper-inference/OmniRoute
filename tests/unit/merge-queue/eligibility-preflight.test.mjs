// omni-queue pre-admission, the eligibility rule (eligibility.preflightReason): a labeled PR waits
// for the verdict of its preflight, and a red verdict takes it out of the queue. Off and in
// shadow the rule returns nothing.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  INELIGIBLE_REASONS,
  commentMarker,
  initialState,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  evaluateEligibility,
  preflightReason,
  preflightReasonOrNone,
  waitsOn,
} from "../../../scripts/merge-queue/eligibility.mjs";

const shipped = { ...loadConfig(), protectedSurfaceFromBase: false, mode: "live" };
/** The shipped `preflight` block and the config with that block omitted. */
const { preflight: SHIPPED_BLOCK, ...noBlock } = shipped;
const CHECKS = ["Lint", "Candidate Pre-flight (static)"];
const preflightBlock = (enabled) => ({
  enabled,
  checks: CHECKS,
  maxAgeMinutes: 60,
  maxPendingMinutes: 30,
  concurrency: 4,
});
const configWith = (enabled) => ({ ...shipped, preflight: preflightBlock(enabled) });
const BASE = "release/v3.8.56";
const HEAD = "1".repeat(40);
const OTHER_HEAD = "2".repeat(40);
const TIP = "3".repeat(40);
const COMMIT = "4".repeat(40);
const APPROVER = shipped.approvers[0];
const BOT = `${shipped.appSlug}[bot]`;
const NOW = "2026-12-08T12:00:00.000Z";
const LABELED = "2026-12-08T11:00:00.000Z";
const RELABELED = "2026-12-08T11:40:00.000Z";
const REPO = "https://github.com/acme/widgets";

const labeled = (label, at = LABELED) => ({
  event: "labeled",
  actor: APPROVER,
  label,
  createdAt: at,
});

/** An eligible PR #101: labeled by the approver at LABELED, approval recorded on its head. */
function makePr(overrides = {}) {
  return {
    number: 101,
    state: "open",
    draft: false,
    merged: false,
    baseRef: BASE,
    headSha: HEAD,
    title: "fix(sse): keep stops",
    author: "contributor",
    labels: [shipped.label],
    mergeable: true,
    mergeableState: "clean",
    files: ["open-sse/handlers/chatCore.ts"],
    timeline: [labeled(shipped.label)],
    headStatuses: [
      {
        context: APPROVAL_CONTEXTS.queue,
        state: "success",
        creator: BOT,
        description: `approved by ${APPROVER}`,
        createdAt: LABELED,
        targetUrl: null,
      },
    ],
    prGreenCheck: "success",
    ...overrides,
  };
}

/** PR #101 in lane `label` (config.lanes.hotfixLabel or baseRepairLabel), by the approver. */
const lanePr = (label, overrides = {}) =>
  makePr({
    labels: [shipped.label, label],
    timeline: [labeled(shipped.label), labeled(label)],
    ...overrides,
  });

const entryOf = (status, extra = {}) => ({
  head: HEAD,
  since: LABELED,
  status,
  attempt: 1,
  labeledAt: LABELED,
  ...extra,
});
const tested = (status, extra = {}) =>
  entryOf(status, {
    batchId: "pf101",
    candidateRef: `omni-queue/release-v3.8.56/pf101-${COMMIT.slice(0, 12)}`,
    candidateSha: COMMIT,
    baseSha: TIP,
    startedAt: "2026-12-08T11:05:00.000Z",
    ...extra,
  });
const RED = tested("red", {
  decidedAt: "2026-12-08T11:20:00.000Z",
  failedChecks: [{ name: "Lint", conclusion: "failure", htmlUrl: `${REPO}/actions/runs/9/job/7` }],
  error: "boundary ratchet: 775 edges, ceiling 774",
});

function makeCtx(entry, { enabled = true, state = {}, ...overrides } = {}) {
  return {
    // "absent": a config with no preflight block at all
    config: enabled === "absent" ? noBlock : configWith(enabled),
    freezeIssues: [],
    state: {
      ...initialState(BASE, NOW),
      ...(entry ? { preflight: { 101: entry } } : {}),
      ...state,
    },
    now: NOW,
    repoWeb: REPO,
    ...overrides,
  };
}

const codes = (result) => result.reasons.map((r) => r.code);
const judge = (pr, entry, options) => evaluateEligibility(pr, makeCtx(entry, options));

test("off and in shadow the rule returns nothing, whatever the entry", () => {
  assert.equal(
    SHIPPED_BLOCK?.enabled,
    "shadow",
    "the shipped block has the pre-admission in shadow"
  );
  assert.equal(noBlock.preflight, undefined);
  for (const enabled of ["absent", false, "shadow"]) {
    for (const entry of [null, entryOf("queued"), tested("testing"), RED]) {
      const result = judge(makePr(), entry, { enabled });
      assert.equal(result.eligible, true, `${enabled} ${entry?.status}`);
      assert.deepEqual(result.reasons, []);
      assert.deepEqual(result.actions, []);
      assert.equal(preflightReason(makePr(), makeCtx(entry, { enabled }), result.approval), null);
    }
  }
});

test("no verdict for the head yet is preflight-pending, with no action", () => {
  const waiting = "Lint, Candidate Pre-flight (static) on the base tip: waiting for a slot";
  for (const [entry, detail] of [
    [null, waiting],
    [entryOf("queued"), waiting],
    // an entry of another head says nothing about this one
    [tested("green", { head: OTHER_HEAD }), waiting],
    [
      tested("testing"),
      "Lint, Candidate Pre-flight (static) on the base tip: " +
        "running since 2026-12-08T11:05:00.000Z (pf101)",
    ],
  ]) {
    const result = judge(makePr(), entry);
    assert.equal(result.eligible, false);
    assert.deepEqual(result.reasons, [{ code: "preflight-pending", detail }]);
    assert.deepEqual(result.actions, []);
  }
});

test("a green or an infra entry of the current head admits the PR", () => {
  for (const entry of [tested("green"), tested("infra", { why: "Lint: cancelled" })]) {
    const result = judge(makePr(), entry);
    assert.equal(result.eligible, true, entry.status);
    assert.deepEqual(result.actions, []);
  }
  // A status this version does not write holds nothing (a state a later version wrote).
  assert.equal(judge(makePr(), entryOf("later-status")).eligible, true);
});

test("a red entry under the label it ran under is preflight-red: the label goes, one comment", () => {
  const result = judge(makePr(), RED);
  assert.equal(result.eligible, false);
  assert.deepEqual(result.reasons, [
    { code: "preflight-red", detail: "Lint failed on base 333333333333 (pf101)" },
  ]);
  assert.deepEqual(
    result.actions.map(({ type, pr, key, label }) => ({ type, pr, key, label })),
    [
      { type: "removeLabel", pr: 101, key: undefined, label: shipped.label },
      {
        type: "comment",
        pr: 101,
        key: "preflight-red:111111111111:333333333333",
        label: undefined,
      },
    ]
  );
  const { body, key } = result.actions[1];
  assert.doesNotThrow(() => commentMarker(key));
  for (const part of [
    `- Head: \`${HEAD}\``,
    `- Base tip: \`${TIP}\``,
    `- Pre-admission commit: \`${COMMIT}\` (\`pf101\`) — ${REPO}/commit/${COMMIT}/checks`,
    `  - [\`Lint\`](${REPO}/actions/runs/9/job/7) — \`failure\``,
    "- First error: `boundary ratchet: 775 edges, ceiling 774`",
    `Fix the failure, push, and apply the \`${shipped.label}\` label again to re-queue it.`,
  ]) {
    assert.ok(body.includes(part), `${part}\n--- in ---\n${body}`);
  }
});

test("text from CI goes into the comment as a code span, cut and on one line", () => {
  const error = `@everyone \`\`\` [x](http://evil) \n# title ${"x".repeat(400)}`;
  const hostile = {
    ...RED,
    failedChecks: [{ name: "Lint`\n@team", conclusion: "failure`" }],
    error,
  };
  const { body } = judge(makePr(), hostile, { repoWeb: undefined }).actions[1];
  const line = body.split("\n").find((l) => l.startsWith("- First error: "));
  assert.match(line, /^- First error: `[^`]{1,300}`$/);
  assert.ok(body.includes("  - `Lint'@team` — `failure'`"), body);
  // Without the repository's web address the commit is named without a link.
  assert.ok(body.includes(`- Pre-admission commit: \`${COMMIT}\` (\`pf101\`)\n`), body);
  // A red entry that does not name its base and its commit proves nothing: the PR is admitted.
  const bare = judge(makePr(), entryOf("red"));
  assert.equal(bare.eligible, true);
  assert.deepEqual(bare.actions, []);
});

test("a red entry and a newer approval label are preflight-pending: a new run", () => {
  const pr = makePr({
    timeline: [labeled(shipped.label), labeled(shipped.label, RELABELED)],
    headStatuses: [{ ...makePr().headStatuses[0], createdAt: RELABELED }],
  });
  const result = judge(pr, RED);
  assert.deepEqual(codes(result), ["preflight-pending"]);
  assert.deepEqual(result.actions, []);
  // The same label again is still the red.
  assert.deepEqual(codes(judge(pr, { ...RED, labeledAt: RELABELED })), ["preflight-red"]);
});

test("a hotfix or base-repair PR is never preflight-pending", () => {
  const { hotfixLabel, baseRepairLabel } = shipped.lanes;
  for (const label of [hotfixLabel, baseRepairLabel]) {
    for (const entry of [null, entryOf("queued"), tested("testing"), tested("green")]) {
      const pr = lanePr(label);
      const result = judge(pr, entry, {
        lane: label === baseRepairLabel ? "base-repair" : "hotfix",
      });
      assert.equal(result.eligible, true, `${label} ${entry?.status}`);
      assert.deepEqual(result.actions, []);
    }
    // A red and a newer approval label: not held either (the tick starts its new run).
    const again = lanePr(label, {
      timeline: [labeled(shipped.label), labeled(label), labeled(shipped.label, RELABELED)],
      headStatuses: [{ ...makePr().headStatuses[0], createdAt: RELABELED }],
    });
    assert.equal(judge(again, RED).eligible, true);
  }
  // A lane label applied by somebody who is no approver is no lane: the PR is held.
  const stranger = lanePr(hotfixLabel, {
    timeline: [labeled(shipped.label), { ...labeled(hotfixLabel), actor: "somebody" }],
  });
  assert.deepEqual(codes(judge(stranger, null)), ["preflight-pending"]);
});

test("a lane PR with a red entry is preflight-red", () => {
  const { hotfixLabel, baseRepairLabel } = shipped.lanes;
  for (const label of [hotfixLabel, baseRepairLabel]) {
    const result = judge(lanePr(label), RED);
    assert.deepEqual(codes(result), ["preflight-red"]);
    assert.deepEqual(
      result.actions.map((a) => a.type),
      ["removeLabel", "comment"]
    );
  }
});

test("the preflight rule removes no other reason", () => {
  const freeze = { number: 9, title: `🔒 release-freeze: ${BASE} in progress`, body: "" };
  const cases = [
    [makePr({ draft: true }), {}],
    [makePr({ labels: [shipped.label, "hold"] }), {}],
    [makePr({ mergeable: false }), {}],
    [makePr({ files: ["AGENTS.md"] }), {}],
    [makePr({ headStatuses: [] }), {}],
    [makePr({ timeline: [{ ...labeled(shipped.label), actor: "somebody" }] }), {}],
    [makePr(), { freezeIssues: [freeze] }],
    [makePr({ prChecks: { "Gate / CI": "failure", "Gate / Quality": "pending" } }), {}],
  ];
  for (const [pr, extra] of cases) {
    const without = judge(pr, null, { enabled: false, ...extra });
    assert.equal(without.eligible, false, "the case has a reason of its own");
    for (const entry of [null, entryOf("queued"), tested("testing"), tested("green"), RED]) {
      const withRule = judge(pr, entry, extra);
      const own = withRule.reasons.filter((r) => !r.code.startsWith("preflight-"));
      assert.deepEqual(own, without.reasons, `${codes(without)} ${entry?.status}`);
      assert.equal(withRule.eligible, false);
      const kept = withRule.actions.filter(
        (a) => !String(a.key ?? "").startsWith("preflight-red:")
      );
      const ownActions = entry === RED ? kept.slice(0, without.actions.length) : kept;
      assert.deepEqual(ownActions, without.actions);
      assert.deepEqual(withRule.approval, without.approval);
      assert.equal(withRule.protectedSurface, without.protectedSurface);
    }
  }
});

test("a PR in flight and a PR without the queue label are not judged by the rule", () => {
  const inFlight = {
    inFlight: {
      batchId: "b7",
      kind: "batch",
      candidateRef: `omni-queue/release-v3.8.56/b7-${COMMIT.slice(0, 12)}`,
      candidateSha: COMMIT,
      baseSha: TIP,
      prs: [{ n: 101, head: HEAD }],
      stage: "testing",
      startedAt: NOW,
      attempts: 0,
      bisect: null,
    },
  };
  for (const entry of [null, tested("testing"), RED]) {
    const result = judge(makePr(), entry, { state: inFlight });
    assert.deepEqual(codes(result), ["in-flight"], String(entry?.status));
    assert.deepEqual(result.actions, []);
    const unlabeled = judge(makePr({ labels: [], timeline: [] }), entry);
    assert.deepEqual(codes(unlabeled), ["no-label"]);
    assert.deepEqual(unlabeled.actions, []);
  }
});

test("preflight-pending waits on nobody, preflight-red on the author; both are contract codes", () => {
  for (const code of ["preflight-pending", "preflight-red"]) {
    assert.ok(INELIGIBLE_REASONS.includes(code), code);
  }
  const pending = judge(makePr(), null);
  assert.deepEqual(waitsOn(makePr(), pending, makeCtx(null)).who, []);
  const red = judge(makePr(), RED);
  assert.deepEqual(waitsOn(makePr(), red, makeCtx(RED)).who, ["author"]);
});

test("a rule that throws gives no preflight reason and one log line, never a failed verdict", () => {
  // An entry no validated state can hold: the red's failed checks are not a list.
  const broken = { ...RED, failedChecks: 5 };
  assert.throws(
    () => preflightReason(makePr(), makeCtx(broken), { labeledAt: LABELED }),
    TypeError
  );
  const notes = [];
  const ctx = makeCtx(broken, { note: (line) => notes.push(line) });
  const result = evaluateEligibility(makePr(), ctx);
  assert.equal(result.eligible, true, "admitted as without the pre-admission");
  assert.deepEqual(result.reasons, []);
  assert.deepEqual(result.actions, []);
  assert.equal(notes.length, 1);
  assert.match(notes[0], /^#101: the preflight rule failed \(.+\); no preflight reason$/);
  assert.ok(!notes[0].includes("\n"));
  // Every other rule still decides, and a context without a log is fine.
  const draft = evaluateEligibility(makePr({ draft: true }), makeCtx(broken));
  assert.deepEqual(codes(draft), ["draft"]);
  assert.equal(preflightReasonOrNone(makePr(), makeCtx(broken), { labeledAt: LABELED }), null);
  // A rule that does not throw is passed through as it is.
  const approval = { labeledAt: LABELED };
  assert.deepEqual(
    preflightReasonOrNone(makePr(), makeCtx(RED), approval),
    preflightReason(makePr(), makeCtx(RED), approval)
  );
});
