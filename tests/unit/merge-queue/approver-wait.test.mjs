// omni-queue: who a labeled PR that is not eligible waits on (eligibility.waitsOn), how the
// dashboard's queue table says it, and the health rule for a PR that has waited on an approver
// for too long (dashboard.assessHealth rule 7): its episode in the tick, in every mode, without
// one more GitHub read and without the alert e-mail.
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
  APPROVER_WAIT_KIND,
  STALL_APPROVER_WAIT_MINUTES,
  assessHealth,
  assessHealthDetail,
  renderDashboard,
  stalledComment,
} from "../../../scripts/merge-queue/dashboard.mjs";
import * as eligibility from "../../../scripts/merge-queue/eligibility.mjs";
import { trackStall } from "../../../scripts/merge-queue/tick.mjs";
import { APP_BOT, BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const { evaluateEligibility, waitsOn } = eligibility;
const config = { ...loadConfig(), mode: "live" };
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
  // GitHub did not list every file: the same class (the "file list incomplete" case).
  const truncated = waits(makePr({ filesComplete: false }));
  assert.deepEqual(truncated.codes, ["protected-approval-missing"]);
  assert.deepEqual(truncated.waitsOn.approverCodes, ["protected-approval-missing"]);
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

test("waitsOn: a frozen base waits on an approver, and never counts for the stall rule", () => {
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

test("waitsOn: a PR that needs both is listed approver first; a PR in flight or about to lose its label never counts for the stall rule", () => {
  const both = waits(makePr({ draft: true, files: [PROTECTED_FILE] }));
  assert.deepEqual(both.waitsOn, {
    who: ["approver", "author"],
    since: iso(200),
    approverCodes: ["protected-approval-missing"],
  });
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
const render = (queue, now = "2026-11-13T10:42:00Z") =>
  renderDashboard({
    base: BASE,
    state: initialState(BASE, "2026-11-13T08:00:00Z"),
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

// ───────────────────────────── health rule 7 ─────────────────────────────

const waiting = (number, minutesBefore, now, codes = ["protected-approval-missing"]) =>
  entry(number, codes[0], {
    who: ["approver"],
    since: new Date(Date.parse(now) - minutesBefore * 60_000).toISOString(),
    approverCodes: codes,
  });
const health = (queue, now = NOW) =>
  assessHealthDetail({ state: initialState(BASE, "2026-11-13T08:00:00Z"), queue, config, now });

test("assessHealth rule 7: a labeled PR waiting on an approver for 120 minutes is not stalled, 121 is", () => {
  assert.equal(STALL_APPROVER_WAIT_MINUTES, 120);
  const at = health([waiting(7, 120, NOW)]);
  assert.equal(at.status, "idle");
  assert.deepEqual(at.causes, []);
  const over = health([waiting(7, 121, NOW)]);
  assert.equal(over.status, "stalled");
  assert.equal(over.since, "2026-11-13T09:59:00.000Z");
  assert.deepEqual(over.causes, [{ kind: APPROVER_WAIT_KIND, since: "2026-11-13T09:59:00.000Z" }]);
  assert.deepEqual(over.reasons, [
    "1 labeled PR(s) waiting on an approver for more than 120 min: " +
      "#7 (`protected-approval-missing`) since 2026-11-13 09:59Z",
  ]);
  assert.deepEqual(
    assessHealth({
      state: initialState(BASE, NOW),
      queue: [waiting(7, 121, NOW)],
      config,
      now: NOW,
    }).reasons,
    over.reasons
  );
});

test("assessHealth rule 7: several PRs are one cause, oldest first, and only those past the limit", () => {
  const got = health([
    waiting(9, 500, NOW, ["label-not-by-approver"]),
    waiting(3, 130, NOW),
    waiting(4, 30, NOW),
    waiting(2, 500, NOW, ["label-not-by-approver", "protected-approval-missing"]),
  ]);
  assert.equal(got.status, "stalled");
  assert.equal(got.since, "2026-11-13T03:40:00.000Z");
  assert.deepEqual(got.causes, [{ kind: APPROVER_WAIT_KIND, since: "2026-11-13T03:40:00.000Z" }]);
  assert.deepEqual(got.reasons, [
    "3 labeled PR(s) waiting on an approver for more than 120 min: " +
      "#2 (`label-not-by-approver`, `protected-approval-missing`) since 2026-11-13 03:40Z; " +
      "#9 (`label-not-by-approver`) since 2026-11-13 03:40Z; " +
      "#3 (`protected-approval-missing`) since 2026-11-13 09:50Z",
  ]);
});

test("assessHealth rule 7: the line names at most 10 PRs and counts the rest", () => {
  const queue = Array.from({ length: 13 }, (_, i) => waiting(i + 1, 300 - i, NOW));
  const [line] = health(queue).reasons;
  assert.match(line, /^13 labeled PR\(s\) waiting on an approver/);
  assert.equal(line.split("#").length - 1, 10);
  assert.ok(line.endsWith("; and 3 more"), line);
});

test("assessHealth rule 7: no queue, an eligible PR, a PR that waits on nobody or on its author, and an unreadable time never count", () => {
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
  ];
  assert.equal(health(none).status, "idle");
  assert.equal(health(null).status, "idle");
  // Eligible again (the label arrived): a stale waitsOn on the entry is not read.
  const eligible = { ...waiting(7, 600, NOW), eligible: true, reasons: [] };
  const kinds = health([eligible]).causes.map((c) => c.kind);
  assert.ok(!kinds.includes(APPROVER_WAIT_KIND), kinds.join(", "));
});

test("the Health section and the episode's comment name the PRs that wait on an approver", () => {
  const queue = [waiting(21, 200, NOW), waiting(22, 150, NOW, ["label-not-by-approver"])];
  const body = render(queue, NOW);
  assert.ok(body.includes("Status: **stalled** since 2026-11-13 08:40Z"), body);
  const { reasons, since } = health(queue);
  assert.ok(
    body.includes(`
- ${reasons[0]}
`),
    body
  );
  const comment = stalledComment({
    base: BASE,
    stalled: { since, reasons, kinds: [APPROVER_WAIT_KIND] },
    config: { ...config, approvers: ["octo-approver"] },
  });
  assert.ok(comment.includes("@octo-approver"), comment);
  assert.ok(
    comment.includes(
      "\n- 2 labeled PR(s) waiting on an approver for more than 120 min: " +
        "#21 (`protected-approval-missing`) since 2026-11-13 08:40Z; " +
        "#22 (`label-not-by-approver`) since 2026-11-13 09:30Z\n"
    ),
    comment
  );
});

// ───────────────────────────── the tick ─────────────────────────────

const types = (state) => state.history.map((e) => e.type);
const nums = (prs) => prs.map((p) => p.n);
const stalledEvents = (state) => state.history.filter((e) => e.type === "queue-stalled");
/** Comments on the dashboard issue (the fake dashboard module answers issue #1). */
const DASHBOARD_ISSUE = 1;
const dashboardComments = (h) => h.gh.comments.get(DASHBOARD_ISSUE) ?? [];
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
// PR numbers start at 11: the fake dashboard module answers issue #1, whose comments would
// otherwise share a list with those of pull request #1.
const LABELED_1 = "2026-11-13T11:01:00.000Z"; // addPr(11, { minute: 1 })

test("tick: a PR waiting for protected-approved opens one stalled episode after 120 minutes; it ends when the label arrives", async () => {
  const h = realHarness({ mode: "live" });
  h.config.approvers = [...h.config.approvers, "octo-approver"];
  protectedPr(h, 11, { minute: 1 });
  await h.tick(); // 12:00: labeled 59 minutes ago
  assert.deepEqual(queueOf(h)[0].waitsOn, {
    who: ["approver"],
    since: LABELED_1,
    approverCodes: ["protected-approval-missing"],
  });
  h.clock.advance(61); // 13:01: 120 minutes
  await h.tick();
  let state = await h.state();
  assert.equal(state.stalled, undefined, "the limit is exclusive");
  assert.deepEqual(dashboardComments(h), []);

  h.clock.advance(1);
  await h.tick();
  state = await h.state();
  assert.equal(state.stalled.since, LABELED_1);
  assert.deepEqual(state.stalled.kinds, [APPROVER_WAIT_KIND]);
  assert.equal(state.stalled.notified, true);
  assert.deepEqual(state.stalled.reasons, [
    "1 labeled PR(s) waiting on an approver for more than 120 min: " +
      "#11 (`protected-approval-missing`) since 2026-11-13 11:01Z",
  ]);
  assert.equal(stalledEvents(state).length, 1);
  assert.equal(stalledEvents(state)[0].detail, state.stalled.reasons[0]);
  // The episode is the stalled field as it was: no new field, in it or beside it.
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(Object.keys(state.stalled).sort(), [
    "kinds",
    "notified",
    "openedAt",
    "reasons",
    "since",
  ]);
  assert.equal(dashboardComments(h).length, 1);
  assert.ok(dashboardComments(h)[0].body.includes("@octo-approver"));
  assert.ok(
    dashboardComments(h)[0].body.includes(`
- ${state.stalled.reasons[0]}
`)
  );
  // The cause informs: nothing is paused, the PR keeps its label, and the only comment on the PR
  // is the one eligibility already asked for (key protected:<head12>), posted once.
  assert.equal(state.paused, null);
  assert.deepEqual(h.gh.pulls.get(11).labels, [h.config.label]);
  assert.deepEqual(
    (h.gh.comments.get(11) ?? []).map((c) => c.key),
    [`protected:${fakeSha("head-11").slice(0, 12)}`]
  );

  h.clock.advance(30);
  await h.tick();
  state = await h.state();
  assert.equal(stalledEvents(state).length, 1, "one event per episode");
  assert.equal(dashboardComments(h).length, 1, "one comment per episode");
  assert.equal((h.gh.comments.get(11) ?? []).length, 1);

  protectedApproved(h, 11);
  h.clock.advance(1);
  await h.tick();
  state = await h.state();
  assert.equal(state.stalled, undefined, "the episode is over");
  assert.deepEqual(nums(state.inFlight.prs), [11], "and the PR is batched");
  assert.equal(dashboardComments(h).length, 1);
});

test("tick: two PRs waiting on an approver are one episode; the second one crossing the limit raises nothing more", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  protectedPr(h, 12, { minute: 40 });
  h.clock.advance(62); // 13:02: #1 waited 121 minutes, #2 82
  await h.tick();
  let state = await h.state();
  assert.match(state.stalled.reasons[0], /^1 labeled PR\(s\) .*: #11 \(/);
  h.clock.advance(40); // #2 has waited 122 minutes
  await h.tick();
  state = await h.state();
  assert.equal(stalledEvents(state).length, 1);
  assert.equal(dashboardComments(h).length, 1);
  // The dashboard's Health section follows the queue: both are named now.
  const [line] = assessHealth({
    state,
    queue: queueOf(h),
    config: h.config,
    now: h.clock.now(),
  }).reasons;
  assert.match(line, /^2 labeled PR\(s\) .*: #11 \(.*; #12 \(/);
  // #1 gets its label: #2 still waits, the same episode goes on.
  protectedApproved(h, 11);
  h.clock.advance(1);
  await h.tick();
  state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), [11]);
  assert.equal(state.stalled.since, LABELED_1, "the episode it opened as");
  assert.equal(stalledEvents(state).length, 1);
  assert.equal(dashboardComments(h).length, 1);
});

test("tick: the episode ends when the waiting PR leaves the queue (its label removed, or closed)", async () => {
  for (const leave of [(pull) => (pull.labels = []), (pull) => (pull.state = "closed")]) {
    const h = realHarness({ mode: "live" });
    protectedPr(h, 11, { minute: 1 });
    h.clock.advance(62);
    await h.tick();
    assert.deepEqual((await h.state()).stalled.kinds, [APPROVER_WAIT_KIND]);
    leave(h.gh.pulls.get(11));
    h.clock.advance(5);
    await h.tick();
    const state = await h.state();
    assert.equal(state.stalled, undefined);
    assert.equal(stalledEvents(state).length, 1);
    assert.equal(dashboardComments(h).length, 1);
  }
});

test("tick: both PRs past the limit when the episode opens are named in its one comment", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  protectedPr(h, 12, { minute: 2 });
  h.clock.advance(180);
  await h.tick();
  const state = await h.state();
  assert.equal(stalledEvents(state).length, 1);
  assert.equal(dashboardComments(h).length, 1);
  assert.match(dashboardComments(h)[0].body, /\n- 2 labeled PR\(s\) .*: #11 \(.*; #12 \(/);
});

test("tick: a frozen base, a protected-approved label still being recorded and a red gate open no episode", async () => {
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
  assert.equal((await h.state()).stalled, undefined, "a freeze is the approvers' own act");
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
  assert.equal((await h.state()).stalled, undefined);
  assert.deepEqual(
    queueOf(h).map((e) => e.reasons.map((r) => r.code)),
    [["protected-approval-missing"], ["pr-checks-not-green"]]
  );
  assert.deepEqual(waitsOf(), [
    [11, [], []],
    [12, ["author"], []],
  ]);
  assert.deepEqual(dashboardComments(h), []);
});

test("tick: a queue label applied by someone who is not an approver is counted too", async () => {
  const h = realHarness({ mode: "live" });
  h.addPr(11, { minute: 1 });
  h.gh.timelines.get(11)[0].actor = "mallory";
  h.clock.advance(62);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(state.stalled.kinds, [APPROVER_WAIT_KIND]);
  assert.match(
    state.stalled.reasons[0],
    /#11 \(`label-not-by-approver`\) since 2026-11-13 11:01Z$/
  );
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
  assert.equal((await h.state()).stalled, undefined, "a quarantine is not an approver's wait");
});

test("tick, shadow mode: the episode opens and its comment goes on the dashboard issue, as for every other cause; the PR gets none", async () => {
  const h = realHarness({ mode: "shadow" });
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(62);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(state.stalled.kinds, [APPROVER_WAIT_KIND]);
  assert.equal(state.stalled.notified, true);
  assert.equal(dashboardComments(h).length, 1);
  assert.deepEqual(h.gh.comments.get(11) ?? [], [], "shadow mode never comments on a pull request");
});

test("tick, dry-run: nothing is written", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(62);
  const before = h.gh.writes.length;
  const result = await h.tick({ action: "dry-run" });
  assert.equal(h.gh.writes.length, before);
  assert.equal((await h.state()).stalled, undefined, "the state is not saved");
  assert.ok(
    result.decisions.some((line) => /would post the stalled alert/.test(line)),
    result.decisions.join("\n")
  );
});

test("tick: the wait costs no GitHub read; an open episode reads exactly what a tick before it read", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.addPr(12, { minute: 2 });
  approve(h, 12);
  h.world.prGates.set(12, "pending");
  await h.tick(); // the first tick of the base (creates its state)
  const readsOf = async () => {
    const from = h.gh.reads.length;
    await h.tick();
    return h.gh.reads.slice(from).map((r) => `${r.method} ${JSON.stringify(r.args)}`);
  };
  h.clock.advance(10);
  const quiet = await readsOf(); // 12:10: nobody has waited 120 minutes
  h.clock.advance(60);
  const opening = await readsOf(); // 13:10: the episode opens
  assert.deepEqual((await h.state()).stalled.kinds, [APPROVER_WAIT_KIND]);
  h.clock.advance(10);
  const open = await readsOf(); // 13:20: the episode is open and delivered
  assert.deepEqual(opening, quiet);
  assert.deepEqual(open, quiet);
});

test("trackStall: an episode of the approver wait alone never hides another cause, whenever that cause began", () => {
  const at = iso(0);
  const waitCause = { kind: APPROVER_WAIT_KIND, since: iso(300) };
  const pauseCause = { kind: "paused:manual", since: iso(125) }; // began before the episode opened
  const verdict = {
    status: "stalled",
    since: iso(300),
    reasons: ["a PR waits", "paused manually"],
    causes: [waitCause, pauseCause],
  };
  const episode = (kinds) => ({
    ...initialState(BASE, NOW),
    stalled: { since: iso(300), reasons: ["x"], openedAt: iso(100), notified: true, kinds },
  });
  // Opened for the approver wait alone: the pause opens its own episode (event and comment).
  const fresh = trackStall(episode([APPROVER_WAIT_KIND]), verdict, { at });
  assert.deepEqual(fresh.opened, {
    since: iso(125),
    reasons: verdict.reasons,
    openedAt: at,
    kinds: [APPROVER_WAIT_KIND, "paused:manual"],
  });
  assert.deepEqual(types(fresh.state), ["queue-stalled"]);
  // ...once: the new episode carries both kinds.
  const again = trackStall(fresh.state, verdict, { at: iso(-5) });
  assert.equal(again.opened, null);
  // An episode of any other kind keeps the rule it had: a cause that began before it opened
  // raises nothing.
  for (const kinds of [["waiting"], ["waiting", APPROVER_WAIT_KIND], undefined]) {
    const kept = trackStall(episode(kinds), verdict, { at });
    assert.equal(kept.opened, null, JSON.stringify(kinds));
    assert.deepEqual(types(kept.state), []);
  }
  // And the approver wait itself is one cause for as long as its episode lasts.
  const same = trackStall(
    episode([APPROVER_WAIT_KIND]),
    { ...verdict, causes: [waitCause] },
    { at }
  );
  assert.equal(same.opened, null);
});

test("tick: a pause that began before the approver-wait episode opened still gets its own alert when it stalls", async () => {
  const h = realHarness({ mode: "live" });
  protectedPr(h, 11, { minute: 1 });
  h.clock.advance(30); // 12:30
  await h.tick({ action: "pause" });
  h.clock.advance(32); // 13:02: #11 has waited 121 minutes, the pause is 32 minutes old
  await h.tick();
  let state = await h.state();
  assert.deepEqual(state.stalled.kinds, [APPROVER_WAIT_KIND]);
  assert.equal(dashboardComments(h).length, 1);
  h.clock.advance(89); // 14:31: the pause is 121 minutes old
  await h.tick();
  state = await h.state();
  assert.equal(stalledEvents(state).length, 2, "the pause is told on its own");
  assert.deepEqual([...state.stalled.kinds].sort(), [APPROVER_WAIT_KIND, "paused:manual"]);
  assert.equal(state.stalled.since, state.paused.since);
  assert.equal(dashboardComments(h).length, 2);
  assert.match(dashboardComments(h)[1].body, /paused manually since/);
  h.clock.advance(30);
  await h.tick();
  assert.equal(stalledEvents(await h.state()).length, 2);
  assert.equal(dashboardComments(h).length, 2);
});

// ───────────────────────────── the alert e-mail ─────────────────────────────

test("e-mail: an episode of the approver wait alone sends no alert e-mail; a pause beside it still sends its own", async () => {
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
  assert.deepEqual(state.stalled.kinds, [APPROVER_WAIT_KIND]);
  assert.equal(state.stalled.notified, true);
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
  assert.ok(state.stalled.kinds.includes(APPROVER_WAIT_KIND), "the wait is still a cause");
  assert.deepEqual(state.alertedEpisodes, [`pause:error:${state.paused.since}`]);
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].subject, `omni-queue on ${BASE}: error`);
  h.clock.advance(5);
  await h.tick();
  assert.equal(alerts.length, 1);
});

// ───────────────────────────── the state ─────────────────────────────

test("state: no new field; a document written before the rule and one holding its episode both validate", () => {
  const reason = health([waiting(7, 200, NOW)]).reasons[0];
  const before = {
    ...initialState(BASE, NOW),
    stalled: { since: iso(300), reasons: ["paused manually"], openedAt: iso(100), notified: true },
  };
  assert.deepEqual(validateState(before), []);
  const after = {
    ...initialState(BASE, NOW),
    stalled: {
      since: iso(200),
      reasons: [reason],
      openedAt: iso(79),
      kinds: [APPROVER_WAIT_KIND],
      notified: true,
    },
    history: [{ at: iso(79), type: "queue-stalled", detail: reason }],
  };
  assert.deepEqual(validateState(after), []);
});
