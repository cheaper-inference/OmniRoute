// omni-queue: who a labeled PR that is not eligible waits on (eligibility.waitsOn), and how the
// dashboard's queue table says it.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  APPROVAL_STATUS_SKEW_SECONDS,
  initialState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { renderDashboard } from "../../../scripts/merge-queue/dashboard.mjs";
import * as eligibility from "../../../scripts/merge-queue/eligibility.mjs";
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

// ───────────────────────────── the tick ─────────────────────────────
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
const queueOf = (h) => h.world.renders.at(-1).queue;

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
});
