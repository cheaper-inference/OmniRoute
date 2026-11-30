// omni-queue: who a labeled PR that is not eligible waits on (eligibility.waitsOn), how the
// dashboard's queue table says it, and the notice in the Health section for a PR that has waited
// on an approver for too long (dashboard.assessHealthDetail notices). The notice is a line on the
// dashboard and nothing else: with it or without it the stalled verdict, its episodes, events and
// comments are the same, no GitHub read is added and no e-mail is sent.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  APPROVAL_STATUS_SKEW_SECONDS,
  initialState,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import {
  APPROVER_WAIT_NOTICE_MINUTES,
  assessHealth,
  assessHealthDetail,
  renderDashboard,
} from "../../../scripts/merge-queue/dashboard.mjs";
import * as eligibility from "../../../scripts/merge-queue/eligibility.mjs";
import { recordTickFailure, trackStall } from "../../../scripts/merge-queue/tick.mjs";
import { APP_BOT, BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const { evaluateEligibility, waitsOn } = eligibility;
// protectedSurfaceFromBase pinned to today's rule (the PR's file list): these fixtures build PR
// snapshots without landingFiles; protected-surface-three-dot.test.mjs covers the shipped true.
const config = { ...loadConfig(), mode: "live", protectedSurfaceFromBase: false };
const APPROVER = config.approvers[0];
const HEAD = "1".repeat(40);
const NOW = "2026-11-13T12:00:00.000Z";
const PROTECTED_FILE = ".github/workflows/ci.yml";
const SKEW_MIN = APPROVAL_STATUS_SKEW_SECONDS / 60;

const iso = (minutesBeforeNow) =>
  new Date(Date.parse(NOW) - minutesBeforeNow * 60_000).toISOString();
const labeledEvent = (label, actor, minutesAgo) => ({
  event: "labeled",
  actor,
  label,
  createdAt: iso(minutesAgo),
});
const approvalStatus = (kind, minutesAgo) => ({
  context: APPROVAL_CONTEXTS[kind],
  state: "success",
  creator: APP_BOT,
  description: `approved by ${APPROVER}`,
  createdAt: iso(minutesAgo),
  targetUrl: null,
});
const greenGates = Object.fromEntries(config.prChecksRequired.map((name) => [name, "success"]));

/** An eligible PR: labeled by the approver 200 minutes ago, approved on its head, gates green. */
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
    labels: [config.label],
    mergeable: true,
    mergeableState: "clean",
    files: ["open-sse/handlers/chatCore.ts"],
    filesComplete: true,
    timeline: [labeledEvent(config.label, APPROVER, 200)],
    headStatuses: [approvalStatus("queue", 200)],
    prGreenCheck: "success",
    prChecks: greenGates,
    ...overrides,
  };
}

const makeCtx = (overrides = {}) => ({
  config,
  freezeIssues: [],
  state: initialState(BASE, NOW),
  now: NOW,
  ...overrides,
});

/** waitsOn of the real verdict of `pr`. */
function waits(pr, ctx = makeCtx()) {
  const verdict = evaluateEligibility(pr, ctx);
  return { codes: verdict.reasons.map((r) => r.code), waitsOn: waitsOn(pr, verdict, ctx) };
}

// ───────────────────────────── eligibility.waitsOn ─────────────────────────────

test("waitsOn: an eligible PR waits on nobody", () => {
  assert.deepEqual(waits(makePr()), { codes: [], waitsOn: null });
});

test("waitsOn: a protected surface without protected-approved waits on an approver, since the queue label", () => {
  const got = waits(makePr({ files: [PROTECTED_FILE] }));
  assert.deepEqual(got.codes, ["protected-approval-missing"]);
  assert.deepEqual(got.waitsOn, {
    who: ["approver"],
    since: iso(200),
    approverCodes: ["protected-approval-missing"],
  });
});

test("waitsOn: a file list GitHub cut short needs an approver, but is not counted: nothing says since when", () => {
  // The need comes from the truncation alone, which one tick may see and the next may not.
  const truncated = waits(makePr({ filesComplete: false }));
  assert.deepEqual(truncated.codes, ["protected-approval-missing"]);
  assert.deepEqual(truncated.waitsOn, { who: ["approver"], since: iso(200), approverCodes: [] });
  // A protected file among the listed ones: the need is the labeled head's own, since the label.
  const listed = waits(makePr({ filesComplete: false, files: [PROTECTED_FILE] }));
  assert.deepEqual(listed.waitsOn.approverCodes, ["protected-approval-missing"]);
});

test("waitsOn: a head pushed after the label that starts touching a protected path is not counted", () => {
  // No approval status on the new head, the label younger than the approval window: the queue
  // cannot yet tell a moved head from a status still being written, and protected-approved alone
  // would not let the PR in.
  const pushed = waits(
    makePr({ headSha: "2".repeat(40), headStatuses: [], files: [PROTECTED_FILE] })
  );
  assert.deepEqual(pushed.codes, ["approval-missing", "protected-approval-missing"]);
  assert.deepEqual(pushed.waitsOn, { who: ["approver"], since: iso(200), approverCodes: [] });
  // The label event missing from the timeline: no time to count from either.
  const noEvent = waits(makePr({ timeline: [], files: [PROTECTED_FILE] }));
  assert.deepEqual(noEvent.codes, ["approval-missing", "protected-approval-missing"]);
  assert.deepEqual(noEvent.waitsOn, { who: ["approver"], since: null, approverCodes: [] });
});

test("waitsOn: protected-approved applied, its status not recorded yet: nobody needs to act", () => {
  const pr = makePr({
    files: [PROTECTED_FILE],
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [
      labeledEvent(config.label, APPROVER, 200),
      labeledEvent(config.protectedApprovalLabel, APPROVER, 3),
    ],
  });
  const got = waits(pr);
  assert.deepEqual(got.codes, ["protected-approval-missing"]);
  assert.deepEqual(got.waitsOn, { who: [], since: iso(200), approverCodes: [] });
});

test("waitsOn: protected-approved that cannot count (not by an approver, or older than the approval window) waits on an approver", () => {
  const withProtected = (event) =>
    makePr({
      files: [PROTECTED_FILE],
      labels: [config.label, config.protectedApprovalLabel],
      timeline: [labeledEvent(config.label, APPROVER, SKEW_MIN + 60), event],
      headStatuses: [approvalStatus("queue", SKEW_MIN + 60)],
    });
  for (const event of [
    labeledEvent(config.protectedApprovalLabel, "mallory", 3),
    labeledEvent(config.protectedApprovalLabel, APPROVER, SKEW_MIN + 30),
  ]) {
    const got = waits(withProtected(event));
    assert.deepEqual(got.codes, ["protected-approval-missing"]);
    assert.deepEqual(got.waitsOn.who, ["approver"]);
    assert.deepEqual(got.waitsOn.approverCodes, ["protected-approval-missing"]);
  }
});

test("waitsOn: a queue label applied by someone who is not an approver waits on an approver", () => {
  const got = waits(makePr({ timeline: [labeledEvent(config.label, "mallory", 150)] }));
  assert.deepEqual(got.codes, ["label-not-by-approver"]);
  assert.deepEqual(got.waitsOn, {
    who: ["approver"],
    since: iso(150),
    approverCodes: ["label-not-by-approver"],
  });
});

test("waitsOn: a frozen base waits on an approver, and is never counted", () => {
  const ctx = makeCtx({
    freezeIssues: [{ number: 9, title: `release-freeze: ${BASE}`, body: "" }],
  });
  const frozen = waits(makePr(), ctx);
  assert.deepEqual(frozen.codes, ["base-frozen"]);
  assert.deepEqual(frozen.waitsOn, { who: ["approver"], since: iso(200), approverCodes: [] });
  // Frozen and missing protected-approved: the label would not let it in, so it is not counted.
  const both = waits(makePr({ files: [PROTECTED_FILE] }), ctx);
  assert.deepEqual(both.codes, ["base-frozen", "protected-approval-missing"]);
  assert.deepEqual(both.waitsOn, { who: ["approver"], since: iso(200), approverCodes: [] });
});

test("waitsOn: a draft, a blocking label, a failed gate and a conflict wait on the author", () => {
  const failed = { ...greenGates, [config.prChecksRequired[0]]: "failure" };
  for (const [overrides, code] of [
    [{ draft: true }, "draft"],
    [{ labels: [config.label, config.blockLabels[0]] }, "blocked-label"],
    [{ prChecks: failed }, "pr-checks-not-green"],
    [{ mergeable: false }, "conflicting"],
  ]) {
    const got = waits(makePr(overrides));
    assert.deepEqual(got.codes, [code]);
    assert.deepEqual(got.waitsOn, { who: ["author"], since: iso(200), approverCodes: [] }, code);
  }
});

test("waitsOn: a pending or missing gate, an approval not recorded yet, a PR in flight and a head settled in shadow mode wait on nobody", () => {
  const [gate] = config.prChecksRequired;
  const nobody = { who: [], since: iso(200), approverCodes: [] };
  for (const state of ["pending", null]) {
    const got = waits(makePr({ prChecks: { ...greenGates, [gate]: state } }));
    assert.deepEqual(got.codes, ["pr-checks-not-green"]);
    assert.deepEqual(got.waitsOn, nobody);
  }
  const fresh = waits(
    makePr({ timeline: [labeledEvent(config.label, APPROVER, 5)], headStatuses: [] })
  );
  assert.deepEqual(fresh.codes, ["approval-missing"]);
  assert.deepEqual(fresh.waitsOn, { who: [], since: iso(5), approverCodes: [] });

  const state = initialState(BASE, NOW);
  state.inFlight = { prs: [{ n: 101, head: HEAD }] };
  const flying = waits(makePr(), makeCtx({ state }));
  assert.deepEqual(flying.codes, ["in-flight"]);
  assert.deepEqual(flying.waitsOn, nobody);

  const shadow = initialState(BASE, NOW);
  shadow.shadow.processed["101"] = HEAD;
  const settled = waits(
    makePr(),
    makeCtx({ config: { ...config, mode: "shadow" }, state: shadow })
  );
  assert.deepEqual(settled.codes, ["shadow-processed"]);
  assert.deepEqual(settled.waitsOn, nobody);
});

test("waitsOn: a PR that needs both is listed approver first, and is not counted: the label alone would not let it in", () => {
  const failed = { ...greenGates, [config.prChecksRequired[0]]: "failure" };
  for (const [overrides, code] of [
    [{ draft: true }, "draft"],
    [{ labels: [config.label, config.blockLabels[0]] }, "blocked-label"],
    [{ prChecks: failed }, "pr-checks-not-green"],
  ]) {
    const got = waits(makePr({ ...overrides, files: [PROTECTED_FILE] }));
    assert.deepEqual([...got.codes].sort(), [code, "protected-approval-missing"].sort());
    assert.deepEqual(
      got.waitsOn,
      { who: ["approver", "author"], since: iso(200), approverCodes: [] },
      code
    );
  }
  // A gate that is only pending settles by itself: the approver's label is what the PR lacks.
  const pending = { ...greenGates, [config.prChecksRequired[0]]: "pending" };
  const waitingGate = waits(makePr({ prChecks: pending, files: [PROTECTED_FILE] }));
  assert.deepEqual(waitingGate.waitsOn.who, ["approver"]);
  assert.deepEqual(waitingGate.waitsOn.approverCodes, ["protected-approval-missing"]);
});

test("waitsOn: a PR in flight, in quarantine or about to lose its label is never counted", () => {
  // Conflicting: the tick removes the queue label in this same tick (live mode).
  const leaving = waits(makePr({ mergeable: false, files: [PROTECTED_FILE] }));
  assert.deepEqual(leaving.codes, ["protected-approval-missing", "conflicting"]);
  assert.deepEqual(leaving.waitsOn.who, ["approver", "author"]);
  assert.deepEqual(leaving.waitsOn.approverCodes, []);
  const state = initialState(BASE, NOW);
  state.inFlight = { prs: [{ n: 101, head: HEAD }] };
  const flying = waits(makePr({ files: [PROTECTED_FILE] }), makeCtx({ state }));
  assert.deepEqual(flying.codes, ["in-flight", "protected-approval-missing"]);
  assert.deepEqual(flying.waitsOn.approverCodes, []);
  // Parked: its time is the quarantine's, not the approver's wait.
  for (const retried of [false, true]) {
    const baseSha = fakeSha("base-0");
    const parkedState = initialState(BASE, NOW);
    parkedState.parked = {
      101: { head: HEAD, baseSha, reason: "attempts-limit", at: iso(45), retried },
    };
    const parked = waits(
      makePr({ files: [PROTECTED_FILE] }),
      makeCtx({ state: parkedState, baseSha })
    );
    assert.deepEqual(parked.codes, ["parked", "protected-approval-missing"]);
    assert.deepEqual(parked.waitsOn.approverCodes, [], String(retried));
  }
});

test("waitsOn: a quarantined PR waits for the base to move, then on its author, since it was parked", () => {
  const baseSha = fakeSha("base-0");
  const parkedAt = iso(45);
  const parkedCtx = (retried) => {
    const state = initialState(BASE, NOW);
    state.parked = {
      101: { head: HEAD, baseSha, reason: "attempts-limit", at: parkedAt, retried },
    };
    return makeCtx({ state, baseSha });
  };
  const first = waits(makePr(), parkedCtx(false));
  assert.deepEqual(first.codes, ["parked"]);
  assert.deepEqual(first.waitsOn, { who: [], since: parkedAt, approverCodes: [] });
  const retried = waits(makePr(), parkedCtx(true));
  assert.deepEqual(retried.codes, ["parked"]);
  assert.deepEqual(retried.waitsOn, { who: ["author"], since: parkedAt, approverCodes: [] });
});

test("waitsOn: a verdict of another shape (a caller's own rules) never throws", () => {
  assert.equal(waitsOn(makePr(), { eligible: false }, makeCtx()), null);
  assert.equal(waitsOn(makePr(), null, makeCtx()), null);
  assert.deepEqual(
    waitsOn(
      makePr(),
      { eligible: false, reasons: [{ code: "something-new", detail: "" }] },
      makeCtx()
    ),
    { who: [], since: null, approverCodes: [] }
  );
});

// ───────────────────────────── the dashboard's queue table ─────────────────────────────

const entry = (number, code, waitsOnValue, detail = "") => ({
  number,
  title: `PR ${number}`,
  author: `dev${number}`,
  eligible: false,
  reasons: [{ code, detail }],
  labeledAt: "2026-11-13T09:00:00Z",
  ...(waitsOnValue === undefined ? {} : { waitsOn: waitsOnValue }),
});
const SINCE = "2026-11-13T09:00:00.000Z";
const render = (
  queue,
  now = "2026-11-13T10:42:00Z",
  state = initialState(BASE, "2026-11-13T08:00:00Z")
) =>
  renderDashboard({
    base: BASE,
    state,
    queue,
    config,
    now,
    runUrl: null,
  });
const rowOf = (body, n) => body.split("\n").find((line) => line.includes(`| #${n} `));

test("the queue table says who each PR that is not eligible waits on and since when, without a mention", () => {
  const body = render([
    entry(1, "protected-approval-missing", { who: ["approver"], since: SINCE, approverCodes: [] }),
    entry(2, "draft", { who: ["author"], since: SINCE, approverCodes: [] }, "PR is a draft"),
    entry(3, "pr-checks-not-green", { who: [], since: SINCE, approverCodes: [] }),
    entry(4, "draft", { who: ["approver", "author"], since: SINCE, approverCodes: [] }),
    entry(5, "parked", { who: ["author"], since: "2026-11-13T10:07:00.000Z", approverCodes: [] }),
    entry(6, "approval-missing", { who: [], since: null, approverCodes: [] }),
    { ...entry(7, "draft"), eligible: true, reasons: [], waitsOn: null },
  ]);
  const status = (n) => rowOf(body, n).split(" | ").at(-1);
  assert.equal(
    status(1),
    "⛔ needs an approver, since 2026-11-13 09:00Z: `protected-approval-missing` |"
  );
  // The reasons stay as they were, each still at the end of the cell.
  assert.equal(status(2), "⛔ needs the author, since 2026-11-13 09:00Z: `draft` PR is a draft |");
  assert.equal(
    status(3),
    "⛔ waits, nobody needs to act, since 2026-11-13 09:00Z: `pr-checks-not-green` |"
  );
  assert.equal(
    status(4),
    "⛔ needs an approver and the author, since 2026-11-13 09:00Z: `draft` |"
  );
  assert.equal(status(5), "⛔ needs the author, since 2026-11-13 10:07Z: `parked` |");
  assert.equal(status(6), "⛔ waits, nobody needs to act: `approval-missing` |");
  assert.equal(status(7), "✅ eligible |");
  assert.ok(!body.includes("@"), "the dashboard never mentions anyone");
});

test("the queue table is unchanged for an entry without waitsOn, and ignores a malformed one", () => {
  const plain = "| ⛔ `draft` PR is a draft |";
  assert.ok(rowOf(render([entry(1, "draft", undefined, "PR is a draft")]), 1).endsWith(plain));
  for (const bad of [null, "approver", { who: "approver" }, { who: ["@someone", 7], since: "x" }]) {
    const row = rowOf(render([entry(1, "draft", bad, "PR is a draft")]), 1);
    assert.ok(!row.includes("@"), row);
    assert.ok(!row.includes("someone"), row);
  }
});

// ───────────────────────────── the Health notice ─────────────────────────────

const NOTICE_END = " (not a stall: the queue does not wait for them)";
const waiting = (number, minutesBefore, now, codes = ["protected-approval-missing"]) =>
  entry(number, codes[0], {
    who: ["approver"],
    since: new Date(Date.parse(now) - minutesBefore * 60_000).toISOString(),
    approverCodes: codes,
  });
/** The same row on the dashboard, without the approver's wait: what the verdict is compared with. */
const notCounted = (e) => ({ ...e, waitsOn: { ...e.waitsOn, approverCodes: [] } });
const stateOf = (patch = {}) => ({ ...initialState(BASE, "2026-11-13T08:00:00Z"), ...patch });
const health = (queue, now = NOW, state = stateOf()) =>
  assessHealthDetail({ state, queue, config, now });
const verdictOf = ({ status, reasons, since, causes }) => ({ status, reasons, since, causes });
const healthSection = (body) =>
  body.slice(body.indexOf("### Health"), body.indexOf("### In flight")).split("\n");

test("notice: a labeled PR waiting on an approver for 120 minutes is not named, 121 is; the verdict is the same", () => {
  assert.equal(APPROVER_WAIT_NOTICE_MINUTES, 120);
  const at = health([waiting(7, 120, NOW)]);
  assert.deepEqual(at.notices, []);
  const over = health([waiting(7, 121, NOW)]);
  assert.deepEqual(over.notices, [
    "1 labeled PR(s) waiting on an approver for more than 120 min: " +
      "#7 (`protected-approval-missing`) since 2026-11-13 09:59Z" +
      NOTICE_END,
  ]);
  const idle = { status: "idle", reasons: [], since: null, causes: [] };
  assert.deepEqual(verdictOf(at), idle);
  assert.deepEqual(verdictOf(over), idle);
  // assessHealth is the verdict alone, as before.
  assert.deepEqual(
    assessHealth({ state: stateOf(), queue: [waiting(7, 121, NOW)], config, now: NOW }),
    { status: "idle", reasons: [], since: null }
  );
});

test("notice: several PRs are one line, oldest first, and only those past the limit", () => {
  const got = health([
    waiting(9, 500, NOW, ["label-not-by-approver"]),
    waiting(3, 130, NOW),
    waiting(4, 30, NOW),
    waiting(2, 500, NOW, ["label-not-by-approver", "protected-approval-missing"]),
  ]);
  assert.deepEqual(got.notices, [
    "3 labeled PR(s) waiting on an approver for more than 120 min: " +
      "#2 (`label-not-by-approver`, `protected-approval-missing`) since 2026-11-13 03:40Z; " +
      "#9 (`label-not-by-approver`) since 2026-11-13 03:40Z; " +
      "#3 (`protected-approval-missing`) since 2026-11-13 09:50Z" +
      NOTICE_END,
  ]);
  assert.equal(got.status, "idle");
});

test("notice: the line names at most 10 PRs and counts the rest", () => {
  const queue = Array.from({ length: 13 }, (_, i) => waiting(i + 1, 300 - i, NOW));
  const [line] = health(queue).notices;
  assert.match(line, /^13 labeled PR\(s\) waiting on an approver/);
  assert.equal(line.split("#").length - 1, 10);
  assert.ok(line.endsWith("; and 3 more" + NOTICE_END), line);
});

test("notice: no queue, an eligible PR, a PR that waits on nobody or on its author, and an unreadable time are never named", () => {
  const old = new Date(Date.parse(NOW) - 600 * 60_000).toISOString();
  const none = [
    entry(1, "draft", { who: ["author"], since: old, approverCodes: [] }),
    entry(2, "base-frozen", { who: ["approver"], since: old, approverCodes: [] }),
    entry(3, "protected-approval-missing", { who: [], since: old, approverCodes: [] }),
    entry(4, "protected-approval-missing"),
    entry(5, "protected-approval-missing", {
      who: ["approver"],
      since: null,
      approverCodes: ["protected-approval-missing"],
    }),
    entry(6, "protected-approval-missing", { who: ["approver"], since: old, approverCodes: "x" }),
    // Eligible again (the label arrived): a stale waitsOn on the entry is not read.
    { ...waiting(7, 600, NOW), eligible: true, reasons: [], labeledAt: null },
  ];
  assert.deepEqual(health(none).notices, []);
  assert.deepEqual(health(null).notices, []);
  assert.deepEqual(health([]).notices, []);
});

// One state per status the verdict can have, each with a PR that has waited 200 minutes.
const PAUSE = (reason, minutesAgo) => ({
  reason,
  since: new Date(Date.parse(NOW) - minutesAgo * 60_000).toISOString(),
  detail: "x",
});
const FLYING = (patch = {}) => ({
  batchId: "b7",
  kind: "root",
  startedAt: "2026-11-13T11:55:00.000Z",
  prs: [],
  ...patch,
});
const STATUS_CASES = [
  ["idle", "idle", stateOf()],
  ["ok (a candidate in flight)", "ok", stateOf({ inFlight: FLYING() })],
  ["waiting (paused for 10 minutes)", "waiting", stateOf({ paused: PAUSE("manual", 10) })],
  [
    "waiting (base-red pause with its repair in flight)",
    "waiting",
    stateOf({ paused: PAUSE("base-red", 10), inFlight: FLYING({ lane: "base-repair" }) }),
  ],
  ["stalled (paused for 121 minutes)", "stalled", stateOf({ paused: PAUSE("manual", 121) })],
  ["stalled (an error pause)", "stalled", stateOf({ paused: PAUSE("error", 1) })],
  ["stalled (three failed ticks)", "stalled", stateOf({ failedTicks: 3, failedSince: NOW })],
];

for (const [name, status, state] of STATUS_CASES) {
  test(`notice, ${name}: the verdict is the one without the wait, and the Health section gains one line after it`, () => {
    const queue = [waiting(21, 200, NOW)];
    const without = health(queue.map(notCounted), NOW, state);
    const withWait = health(queue, NOW, state);
    assert.equal(without.status, status);
    assert.deepEqual(without.notices, []);
    assert.deepEqual(verdictOf(withWait), verdictOf(without), "status, reasons, since and causes");
    assert.equal(withWait.notices.length, 1);
    const plain = healthSection(render(queue.map(notCounted), NOW, state));
    const noticed = healthSection(render(queue, NOW, state));
    const line = `- ${withWait.notices[0]}`;
    const at = 3 + without.reasons.length; // "### Health", "", the status line, the verdict's lines
    assert.deepEqual(noticed, [...plain.slice(0, at), line, ...plain.slice(at)]);
    assert.match(noticed[2], new RegExp(`^Status: \\*\\*${status}\\*\\*`));
  });
}

test("notice: the base-red pause with its repair in flight keeps its own line (the notice replaces nothing)", () => {
  const [, , state] = STATUS_CASES[3];
  const got = health([waiting(21, 200, NOW)], NOW, state);
  assert.equal(got.status, "waiting");
  assert.match(
    got.reasons[0],
    /^paused \(reason `base-red`\) .*base-repair candidate `b7` in flight$/
  );
});

test("notice: a dashboard written by a failed tick (the queue was not read) carries none", () => {
  const body = renderDashboard({
    base: BASE,
    state: stateOf({ failedTicks: 3, failedSince: NOW }),
    queue: null,
    config,
    now: NOW,
    runUrl: null,
  });
  assert.ok(!body.includes("waiting on an approver"), body);
});

// ───────────────────────────── the tick ─────────────────────────────

const nums = (prs) => prs.map((p) => p.n);
const stalledEvents = (state) => state.history.filter((e) => e.type === "queue-stalled");
/**
 * Comments on the dashboard issue: every comment that is not on a pull request (the fake dashboard
 * module answers issue #1; a tick that fails creates the real issue).
 */
const dashboardComments = (h) =>
  [...h.gh.comments.entries()].filter(([n]) => !h.gh.pulls.has(n)).flatMap(([, list]) => list);
/** The harness with the real eligibility rules (its own fake knows no approval status). */
function realHarness(options) {
  const h = createHarness(options);
  h.deps.modules = { ...h.modules, eligibility };
  return h;
}
/** The approval status approve.mjs writes for the newest `labeled` event of that kind's label. */
function approve(h, n, kind = "queue") {
  const pull = h.gh.pulls.get(n);
  const label = kind === "queue" ? h.config.label : h.config.protectedApprovalLabel;
  const event = h.gh.timelines.get(n).findLast((e) => e.event === "labeled" && e.label === label);
  h.gh.statuses.set(pull.headSha, [
    {
      context: APPROVAL_CONTEXTS[kind],
      state: "success",
      creator: APP_BOT,
      description: `approved by ${h.config.approvers[0]}`,
      createdAt: event.createdAt,
      targetUrl: null,
    },
    ...(h.gh.statuses.get(pull.headSha) ?? []),
  ]);
}
/** Open PR #n, labeled `minute` minutes after 11:00 and approved, whose diff touches a workflow. */
function protectedPr(h, n, options) {
  h.addPr(n, options);
  h.gh.files.set(n, [PROTECTED_FILE]);
  approve(h, n);
}
/** An approver applies protected-approved to #n now, and the approval job records it. */
function protectedApproved(h, n) {
  const minute = (Date.parse(h.clock.now()) - Date.parse("2026-11-13T11:00:00.000Z")) / 60_000;
  h.addLane(n, h.config.protectedApprovalLabel, { minute });
  approve(h, n, "protected");
}
const queueOf = (h) => h.world.renders.at(-1).queue;
/** The Health section the real dashboard renders from what this tick gave the (fake) dashboard. */
const healthOf = (h) => healthSection(renderDashboard(h.world.renders.at(-1)));
const noticeOf = (h) => healthOf(h).filter((line) => line.includes("waiting on an approver"));
// PR numbers start at 11: the fake dashboard module answers issue #1, whose comments would
// otherwise share a list with those of pull request #1.
const LABELED_1 = "2026-11-13T11:01:00.000Z"; // addPr(11, { minute: 1 })
const NOTICE_11 =
  "- 1 labeled PR(s) waiting on an approver for more than 120 min: " +
  "#11 (`protected-approval-missing`) since 2026-11-13 11:01Z" +
  NOTICE_END;

test("tick: a PR waiting for protected-approved is named in the Health section after 120 minutes, and nothing else happens; the line goes when the label arrives", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  await h.tick(); // 12:00: labeled 59 minutes ago
  assert.deepEqual(queueOf(h)[0].waitsOn, {
    who: ["approver"],
    since: LABELED_1,
    approverCodes: ["protected-approval-missing"],
  });
  h.clock.advance(61); // 13:01: 120 minutes
  await h.tick();
  assert.deepEqual(noticeOf(h), [], "the limit is exclusive");

  h.clock.advance(1);
  await h.tick();
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  assert.equal(healthOf(h)[2], "Status: **idle**", "the verdict is not the notice's business");
  let state = await h.state();
  // A line on the dashboard, and that is all: no episode, no event, no comment on the dashboard
  // issue, no pause, no label touched, no field in the state.
  assert.equal(state.stalled, undefined);
  assert.deepEqual(stalledEvents(state), []);
  assert.deepEqual(dashboardComments(h), []);
  assert.equal(state.paused, null);
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(Object.keys(state).sort(), Object.keys(initialState(BASE, NOW)).sort());
  assert.deepEqual(h.gh.pulls.get(11).labels, [h.config.label]);
  // The only comment on the PR is the one eligibility already asked for, posted once.
  assert.deepEqual(
    (h.gh.comments.get(11) ?? []).map((c) => c.key),
    [`protected:${fakeSha("head-11").slice(0, 12)}`]
  );

  h.clock.advance(30);
  await h.tick();
  assert.deepEqual(noticeOf(h), [NOTICE_11], "the same line, tick after tick");
  assert.equal((h.gh.comments.get(11) ?? []).length, 1);

  protectedApproved(h, 11);
  h.clock.advance(1);
  await h.tick();
  state = await h.state();
  assert.deepEqual(noticeOf(h), []);
  assert.deepEqual(nums(state.inFlight.prs), [11], "the PR is batched");
  assert.deepEqual(stalledEvents(state), []);
});

test("tick: two PRs waiting are one line, each named once it passes the limit; the line follows the queue", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  protectedPr(h, 12, { minute: 40 });
  h.clock.advance(62); // 13:02: #11 waited 121 minutes, #12 82
  await h.tick();
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  h.clock.advance(40); // #12 has waited 122 minutes
  await h.tick();
  assert.equal(noticeOf(h).length, 1);
  assert.match(noticeOf(h)[0], /^- 2 labeled PR\(s\) .*: #11 \(.*; #12 \(/);
  // #12 leaves the queue (its label removed); #11 gets its label.
  h.gh.pulls.get(12).labels = [];
  h.clock.advance(1);
  await h.tick();
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  protectedApproved(h, 11);
  h.clock.advance(1);
  await h.tick();
  assert.deepEqual(noticeOf(h), []);
  const state = await h.state();
  assert.deepEqual(stalledEvents(state), []);
  assert.deepEqual(dashboardComments(h), []);
});

test("tick: a frozen base, a protected-approved label still being recorded and a red gate are never named", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.addPr(12, { minute: 2 });
  approve(h, 12);
  h.world.prGates.set(12, "failure"); // waits on its author
  h.gh.issues.push({
    number: 900,
    title: `Release freeze: ${BASE}`,
    body: "",
    labels: ["release-freeze"],
    state: "open",
  });
  const waitsOf = () => queueOf(h).map((e) => [e.number, e.waitsOn.who, e.waitsOn.approverCodes]);
  h.clock.advance(300);
  await h.tick();
  assert.deepEqual(noticeOf(h), [], "a freeze is the approvers' own act");
  assert.deepEqual(waitsOf(), [
    [11, ["approver"], []],
    [12, ["approver", "author"], []],
  ]);
  // The freeze lifts and protected-approved is applied; its status is not recorded yet.
  h.gh.issues.find((i) => i.number === 900).state = "closed";
  const minute = (Date.parse(h.clock.now()) - Date.parse("2026-11-13T11:00:00.000Z")) / 60_000;
  h.addLane(11, h.config.protectedApprovalLabel, { minute });
  h.clock.advance(2);
  await h.tick();
  assert.deepEqual(noticeOf(h), []);
  assert.deepEqual(
    queueOf(h).map((e) => e.reasons.map((r) => r.code)),
    [["protected-approval-missing"], ["pr-checks-not-green"]]
  );
  assert.deepEqual(waitsOf(), [
    [11, [], []],
    [12, ["author"], []],
  ]);
});

test("tick: a queue label applied by someone who is not an approver is named too", async () => {
  const h = realHarness({ mode: "live" });
  h.addPr(11, { minute: 1 });
  h.gh.timelines.get(11)[0].actor = "mallory";
  h.clock.advance(62);
  await h.tick();
  assert.equal(noticeOf(h).length, 1);
  assert.match(
    noticeOf(h)[0],
    /: #11 \(`label-not-by-approver`\) since 2026-11-13 11:01Z \(not a stall/
  );
  assert.equal((await h.state()).stalled, undefined);
});

test("tick: a quarantined PR shows that it waits for the base, then on its author, since it was parked", async () => {
  const h = realHarness({ mode: "live" });
  h.addPr(11, { minute: 1 });
  approve(h, 11);
  const parkedAt = "2026-11-13T11:45:00.000Z";
  const park = async (retried) => {
    const { state, version } = await h.store.load(BASE);
    const parked = {
      11: {
        head: fakeSha("head-11"),
        baseSha: fakeSha("base-0"),
        reason: "attempts-limit",
        at: parkedAt,
        retried,
      },
    };
    assert.equal((await h.store.save(BASE, { ...state, parked }, version, "seed")).ok, true);
  };
  await park(false);
  await h.tick();
  assert.deepEqual(
    queueOf(h)[0].reasons.map((r) => r.code),
    ["parked"]
  );
  assert.deepEqual(queueOf(h)[0].waitsOn, { who: [], since: parkedAt, approverCodes: [] });
  await park(true);
  h.clock.advance(300);
  await h.tick();
  assert.deepEqual(queueOf(h)[0].waitsOn, { who: ["author"], since: parkedAt, approverCodes: [] });
  assert.deepEqual(noticeOf(h), [], "a quarantine is not an approver's wait");
});

test("tick, shadow mode: the same line on the dashboard, and nothing on the pull request", async () => {
  const h = realHarness({ mode: "shadow" });
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(62);
  await h.tick();
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  const state = await h.state();
  assert.equal(state.stalled, undefined);
  assert.deepEqual(dashboardComments(h), []);
  assert.deepEqual(h.gh.comments.get(11) ?? [], [], "shadow mode never comments on a pull request");
});

test("tick, dry-run: nothing is written", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(62);
  const before = h.gh.writes.length;
  await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, before);
  assert.deepEqual(noticeOf(h), [NOTICE_11], "the dashboard it would write names the PR");
});

test("tick: the notice costs no GitHub call: a tick that names a PR reads and writes exactly what a tick before the limit did", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.addPr(12, { minute: 2 });
  approve(h, 12);
  h.world.prGates.set(12, "pending");
  await h.tick(); // the first tick of the base (creates its state, comments on #11 once)
  // Every call but the save of the state file: that one follows the clock (a heartbeat when
  // nothing changed), not the queue.
  const callsOf = async () => {
    const [r, w] = [h.gh.reads.length, h.gh.writes.length];
    await h.tick();
    return {
      reads: h.gh.reads.slice(r).map((c) => `${c.method} ${JSON.stringify(c.args)}`),
      writes: h.gh.writes
        .slice(w)
        .map((c) => c.method)
        .filter((method) => method !== "putFileContent"),
    };
  };
  h.clock.advance(10);
  const quiet = await callsOf(); // 12:10: nobody has waited 120 minutes
  assert.deepEqual(noticeOf(h), []);
  h.clock.advance(60);
  const first = await callsOf(); // 13:10: #11 is named for the first time
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  h.clock.advance(10);
  const later = await callsOf();
  assert.deepEqual(first, quiet);
  assert.deepEqual(later, quiet);
});

// ───────────────────── the stalled mechanism is the one without the wait ─────────────────────
//
// Each scenario runs twice, with a PR that has waited on an approver for more than 120 minutes and
// without it: the stalled episodes, their events and their comments must be the same.

/** What the stalled mechanism left behind: its events, the dashboard's comments, the open episode. */
async function stalledRecord(h) {
  const state = await h.state();
  return {
    events: stalledEvents(state).map((e) => `${e.at} ${e.detail}`),
    comments: dashboardComments(h).map((c) => c.body),
    stalled: state.stalled ?? null,
    paused: state.paused?.reason ?? null,
  };
}
/** A harness whose PR #11, when `wait`, has waited on an approver for 121 minutes at 13:02. */
function waitHarness(wait, options = { mode: "live" }) {
  const h = realHarness(options);
  if (wait) protectedPr(h, 11, { minute: 1 });
  return h;
}

test("stalled mechanism: two manual pauses ten hours apart are two episodes, with the wait as without it", async () => {
  const run = async (wait) => {
    const h = waitHarness(wait);
    h.clock.advance(62);
    await h.tick(); // 13:02
    await h.tick({ action: "pause" });
    h.clock.advance(121);
    await h.tick(); // the first pause stalls
    await h.tick({ action: "resume" });
    h.clock.advance(5);
    await h.tick();
    const afterResume = (await h.state()).stalled ?? null;
    h.clock.advance(600);
    await h.tick({ action: "pause" });
    h.clock.advance(121);
    await h.tick(); // the second pause stalls
    if (wait) assert.deepEqual(noticeOf(h), [NOTICE_11], "named beside the stalled pause");
    return { afterResume, ...(await stalledRecord(h)) };
  };
  const plain = await run(false);
  const waited = await run(true);
  assert.deepEqual(waited, plain);
  assert.equal(plain.afterResume, null, "the first episode ended with its pause");
  assert.equal(plain.events.length, 2);
  assert.equal(plain.comments.length, 2);
  assert.deepEqual(plain.stalled.kinds, ["paused:manual"]);
});

test("stalled mechanism: two error pauses are two episodes, with the wait as without it (pure)", () => {
  const T = (hour, minute = 0) => new Date(Date.UTC(2026, 10, 13, hour, minute)).toISOString();
  const run = (queue) => {
    let state = initialState(BASE, T(8));
    const log = [];
    const step = (at, paused) => {
      state = { ...state, paused: paused ?? null };
      const verdict = assessHealthDetail({ state, queue, config, now: at });
      const tracked = trackStall(state, verdict, { at });
      state = tracked.state;
      log.push({ status: verdict.status, opened: tracked.opened, cleared: tracked.cleared });
    };
    const pause = (since) => ({ reason: "error", since, detail: "landing failed" });
    step(T(10, 5)); // the PR has waited 125 minutes
    step(T(11), pause(T(11)));
    step(T(11, 30)); // resumed
    step(T(20), pause(T(20))); // nine hours later
    return { log, stalled: state.stalled, history: state.history };
  };
  const waitingPr = waiting(21, 125, T(10, 5));
  const plain = run([notCounted(waitingPr)]);
  const waited = run([waitingPr]);
  assert.deepEqual(waited, plain);
  assert.deepEqual(
    plain.log.map((l) => [l.status, Boolean(l.opened), l.cleared]),
    [
      ["idle", false, false],
      ["stalled", true, false],
      ["idle", false, true],
      ["stalled", true, false],
    ]
  );
});

test("stalled mechanism: two runs of failed ticks are two episodes, with the wait as without it", async () => {
  const run = async (wait) => {
    const h = waitHarness(wait);
    h.clock.advance(62);
    await h.tick(); // 13:02
    const failTick = async () => {
      h.clock.advance(5);
      await recordTickFailure(h.deps, BASE, "boom");
    };
    for (let i = 0; i < 3; i++) await failTick(); // the first run of failed ticks
    for (let i = 0; i < 3; i++) {
      h.clock.advance(5);
      await h.tick(); // ticks complete again
    }
    const between = (await h.state()).stalled ?? null;
    h.clock.advance(600);
    await h.tick();
    for (let i = 0; i < 4; i++) await failTick(); // the second run
    const record = await stalledRecord(h);
    const failed = (text) => /ticks in a row failed/.test(text);
    return {
      between,
      ...record,
      failEvents: record.events.filter(failed).length,
      failComments: record.comments.filter(failed).length,
    };
  };
  const plain = await run(false);
  const waited = await run(true);
  assert.deepEqual(waited, plain);
  assert.equal(plain.between, null, "the first episode ended once ticks completed again");
  assert.equal(plain.failEvents, 2);
  assert.equal(plain.failComments, 2);
});

test("stalled mechanism: a wait that passes its limit inside a pause episode neither joins it nor outlives it", async () => {
  const run = async (wait) => {
    const h = realHarness({ mode: "live" });
    await h.tick({ action: "pause" }); // 12:00
    h.clock.advance(60); // 13:00
    if (wait) protectedPr(h, 11, { minute: 120 }); // labeled 13:00
    await h.tick();
    h.clock.advance(62);
    await h.tick(); // 14:02: the pause stalls
    const opened = (await h.state()).stalled;
    h.clock.advance(61);
    await h.tick(); // 15:03: #11 has waited 123 minutes
    const named = noticeOf(h);
    const during = await stalledRecord(h);
    await h.tick({ action: "resume" });
    h.clock.advance(5);
    await h.tick();
    h.clock.advance(60 * 30);
    await h.tick(); // thirty hours later
    return { opened, named, during, after: await stalledRecord(h), notice: noticeOf(h) };
  };
  const plain = await run(false);
  const waited = await run(true);
  // The PR is told where it belongs: the Health line, during the pause episode and after it.
  assert.equal(waited.named.length, 1);
  assert.match(waited.named[0], /: #11 \(`protected-approval-missing`\) since 2026-11-13 13:00Z/);
  assert.equal(waited.notice.length, 1);
  for (const key of ["opened", "during", "after"]) assert.deepEqual(waited[key], plain[key], key);
  assert.deepEqual(plain.opened.kinds, ["paused:manual"]);
  assert.equal(plain.after.stalled, null, "the episode ended with its pause");
  assert.equal(plain.after.paused, null);
  assert.equal(plain.after.events.length, 1);
  assert.equal(plain.after.comments.length, 1);
});

// ───────────────────────────── the alert e-mail ─────────────────────────────

test("e-mail: a PR waiting on an approver sends no alert e-mail; a pause beside it sends its own, as before", async () => {
  const h = realHarness({ mode: "live", actor: "owner", landToken: false });
  const alerts = [];
  h.deps.sendAlert = async (alert) => {
    alerts.push(alert);
    return { sent: true };
  };
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(62);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(noticeOf(h), [NOTICE_11]);
  assert.deepEqual(alerts, [], "no e-mail for a PR that waits on an approver");
  assert.equal(state.alertedEpisodes, undefined);

  // A batch that cannot land (no OMNI_QUEUE_LAND_TOKEN) pauses the base with reason error: that
  // pause sends the e-mail it always sent, and only that one.
  h.addPr(12, { minute: 70 });
  approve(h, 12);
  h.clock.advance(5);
  await h.tick();
  h.runCi((await h.state()).inFlight.candidateSha);
  h.clock.advance(5);
  await h.tick();
  state = await h.state();
  assert.equal(state.paused.reason, "error");
  assert.deepEqual(state.stalled.kinds, ["paused:error"]);
  assert.deepEqual(state.alertedEpisodes, [`pause:error:${state.paused.since}`]);
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].subject, `omni-queue on ${BASE}: error`);
  h.clock.advance(5);
  await h.tick();
  assert.equal(alerts.length, 1);
});
