// omni-queue M10-S2: the protected surface checked at landing, on the composed candidate itself.
// Right before a green candidate is blessed, every PR merge commit M of its first-parent chain is
// listed with `git diff-tree -r --no-renames --name-only M^1 M` (land.landingChangedPaths: what
// that PR adds on top of the base and the PRs before it). A protected path there (config
// protectedPaths) without a protected approval bound to the tested head keeps that PR out: it is
// parked, a land-rejected event names it and the paths, and the rest is recomposed. Behind
// config.landingProtectedCheck (left out or false: today's behaviour, no git call).
import assert from "node:assert/strict";
import test from "node:test";

import { loadConfig, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { APPROVAL_CONTEXTS } from "../../../scripts/merge-queue/contracts.mjs";
import {
  PROTECTED_LANDING_PARK_REASON,
  parkedReason,
  protectedAtLanding,
} from "../../../scripts/merge-queue/eligibility.mjs";
import { APP_BOT, BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const config = loadConfig();
const APPROVER = config.approvers[0];
const NOW = "2026-11-13T12:00:00.000Z";
const iso = (minutesAgo) => new Date(Date.parse(NOW) - minutesAgo * 60000).toISOString();
const head12 = (sha) => sha.slice(0, 12);
const types = (state) => state.history.map((e) => e.type);
const landStatusWrites = (h) =>
  h.calls.filter(
    (c) => c.name === "createCommitStatus" && c.args[1]?.context === config.landing.statusContext
  );

// ───────────────────────────── eligibility.protectedAtLanding (pure) ─────────────────────────────

/** Snapshot of an open PR whose head is HEAD (revalidate's snapshotPull shape, trimmed). */
const HEAD = "1".repeat(40);
function snap({ labels = [config.label], timeline = [], headStatuses = [] } = {}) {
  return { number: 7, headSha: HEAD, labels, timeline, headStatuses };
}
const protectedLabelEvent = (minutesAgo) => ({
  event: "labeled",
  actor: APPROVER,
  label: config.protectedApprovalLabel,
  createdAt: iso(minutesAgo),
});
const protectedStatus = (minutesAgo) => ({
  context: APPROVAL_CONTEXTS.protected,
  state: "success",
  creator: `${config.appSlug}[bot]`,
  description: `approved by ${APPROVER}`,
  createdAt: iso(minutesAgo),
  targetUrl: null,
});
const ctx = { config, state: null, now: NOW };

test("protectedAtLanding: no protected path, nothing to approve", () => {
  assert.equal(protectedAtLanding(snap(), ["src/a.ts", "docs/x.md"], ctx), null);
  assert.equal(protectedAtLanding(snap(), [], ctx), null);
});

test("protectedAtLanding: a protected path without the label is refused, with paths and globs", () => {
  const refusal = protectedAtLanding(
    snap(),
    ["src/a.ts", "AGENTS.md", ".github/workflows/ci.yml"],
    ctx
  );
  assert.deepEqual(refusal, {
    paths: ["AGENTS.md", ".github/workflows/ci.yml"],
    globs: ["**/AGENTS.md", ".github/workflows/**"],
    why: "label absent",
  });
});

test("protectedAtLanding: the label with an approval status on the tested head lets it land", () => {
  const pr = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [protectedLabelEvent(30)],
    headStatuses: [protectedStatus(30)],
  });
  assert.equal(protectedAtLanding(pr, ["AGENTS.md"], ctx), null);
});

test("protectedAtLanding: the label without a status on this head (bound to an older head) is refused", () => {
  // The status approve.mjs wrote sits on the head the label was applied at, not on this one.
  const pr = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [protectedLabelEvent(7 * 60)],
    headStatuses: [],
  });
  const refusal = protectedAtLanding(pr, ["AGENTS.md"], ctx);
  assert.equal(refusal.why, "head-changed-after-label");
  assert.deepEqual(refusal.paths, ["AGENTS.md"]);
  // A label younger than the status skew whose status is not on this head yet: still refused.
  const fresh = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [protectedLabelEvent(30)],
    headStatuses: [],
  });
  assert.equal(protectedAtLanding(fresh, ["AGENTS.md"], ctx).why, "approval-missing");
});

test("protectedAtLanding: a label applied by someone who is not an approver is refused", () => {
  const pr = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [{ ...protectedLabelEvent(30), actor: "mallory" }],
    headStatuses: [protectedStatus(30)],
  });
  assert.equal(protectedAtLanding(pr, ["AGENTS.md"], ctx).why, "label-not-by-approver");
});

test("protectedAtLanding: a path with a control character still matches (fail closed)", () => {
  const refusal = protectedAtLanding(snap(), ["x\ny/AGENTS.md"], ctx);
  assert.deepEqual(refusal.globs, ["**/AGENTS.md"]);
});

test("protectedAtLanding: a label whose event is missing from the timeline keeps eligibility's detail", () => {
  const pr = snap({ labels: [config.label, config.protectedApprovalLabel], timeline: [] });
  assert.equal(
    protectedAtLanding(pr, ["AGENTS.md"], ctx).why,
    `label ${config.protectedApprovalLabel} event not found in timeline`
  );
});

test("parkedReason: a protected-surface park waits for protected-approved on this head, not for the base", () => {
  const entry = {
    head: HEAD,
    baseSha: "a".repeat(40),
    reason: PROTECTED_LANDING_PARK_REASON,
    at: iso(60),
    retried: true,
  };
  const state = { parked: { 7: entry } };
  const waitCtx = { config, state, now: NOW, baseSha: "b".repeat(40) };
  // The base moved and the one retry is spent: neither matters, the approval does.
  assert.equal(parkedReason(snap(), waitCtx)?.code, "parked");
  assert.match(parkedReason(snap(), waitCtx).detail, /protected-approved/);
  assert.equal(
    parkedReason(snap(), { ...waitCtx, state: { parked: { 7: { ...entry, retried: false } } } })
      ?.code,
    "parked"
  );
  const approved = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [protectedLabelEvent(30)],
    headStatuses: [protectedStatus(30)],
  });
  assert.equal(parkedReason(approved, waitCtx), null, "a valid approval on this head lifts it");
  // An approval status on another head does not.
  const stale = snap({
    labels: [config.label, config.protectedApprovalLabel],
    timeline: [protectedLabelEvent(7 * 60)],
  });
  assert.equal(parkedReason(stale, waitCtx)?.code, "parked");
  // A new head clears the park, as for any parked PR.
  assert.equal(parkedReason({ ...snap(), headSha: "2".repeat(40) }, waitCtx), null);
});

// ───────────────────────────── config ─────────────────────────────

test("landingProtectedCheck: optional boolean, shipped true (owner, 2026-12-02), left out = absent", () => {
  assert.equal(config.landingProtectedCheck, true, "shipped on");
  const raw = structuredClone(config);
  delete raw.landingProtectedCheck;
  const left = validateConfig(raw);
  assert.equal(left.ok, true, left.errors.join("; "));
  assert.equal(Object.hasOwn(left.config, "landingProtectedCheck"), false);
  assert.equal(validateConfig({ ...raw, landingProtectedCheck: false }).ok, true);
  assert.equal(validateConfig({ ...raw, landingProtectedCheck: true }).ok, true);
  assert.deepEqual(validateConfig({ ...raw, landingProtectedCheck: "yes" }).errors, [
    "landingProtectedCheck: expected boolean",
  ]);
});

// ───────────────────────────── tick ─────────────────────────────

/**
 * Harness with land.landingChangedPaths faked over the world's compositions: one merge commit per
 * composed PR, listing `paths`.get(n) (default: one ordinary file). `option` "absent" = the key
 * left out of the config.
 */
function harness({ option = true, mode = "live" } = {}) {
  const h = createHarness({ mode });
  if (option === "absent") delete h.config.landingProtectedCheck;
  else h.config.landingProtectedCheck = option;
  const listings = [];
  const paths = new Map();
  let error = null;
  h.modules.land.landingChangedPaths = ({ git, expectedBaseSha, candidateSha }) => {
    listings.push({ expectedBaseSha, candidateSha, cwd: git.cwd });
    if (error) throw error;
    const composition = h.world.compositions.get(candidateSha);
    if (!composition || composition.baseSha !== expectedBaseSha) {
      throw new Error(`no composition ${candidateSha} on ${expectedBaseSha}`);
    }
    return composition.prs.map((n, i) => ({
      sha: fakeSha(`merge:${candidateSha}:${n}`),
      pr: n,
      head: composition.heads[i],
      paths: paths.get(n) ?? [`src/pr-${n}.ts`],
    }));
  };
  return {
    h,
    listings,
    paths,
    failWith(e) {
      error = e;
    },
  };
}

/** Compose PRs `prs` into a batch and report its CI green; returns the in-flight record. */
async function greenBatch(h, prs) {
  for (const n of prs) h.addPr(n);
  await h.tick();
  const { inFlight } = await h.state();
  assert.ok(inFlight, "a batch is in flight");
  assert.deepEqual(
    inFlight.prs.map((p) => p.n),
    prs
  );
  h.runCi(inFlight.candidateSha);
  return inFlight;
}

/** protected-approved on PR #n, by the approver, with approve.mjs's status on commit `statusOn`. */
function approveProtected(h, n, statusOn) {
  const at = h.clock.now();
  h.gh.pulls.get(n).labels.push(config.protectedApprovalLabel);
  h.gh.timelines.get(n).push({
    event: "labeled",
    actor: APPROVER,
    label: config.protectedApprovalLabel,
    createdAt: at,
  });
  h.gh.statuses.set(statusOn, [
    {
      context: APPROVAL_CONTEXTS.protected,
      state: "success",
      creator: APP_BOT,
      description: `approved by ${APPROVER}`,
      createdAt: at,
      targetUrl: null,
    },
    ...(h.gh.statuses.get(statusOn) ?? []),
  ]);
}

test("tick: a PR whose merge commit changes a protected path without protected-approved does not land", async () => {
  const { h, listings, paths } = harness();
  paths.set(2, ["src/b.ts", "docs/AGENTS.md"]);
  const f = await greenBatch(h, [1, 2, 3]);
  await h.tick();
  const state = await h.state();

  assert.deepEqual(h.world.lands, [], "nothing landed");
  assert.deepEqual(landStatusWrites(h), [], "nothing blessed");
  assert.deepEqual(listings, [
    { expectedBaseSha: f.baseSha, candidateSha: f.candidateSha, cwd: h.git.cwd },
  ]);
  const rejected = state.history.find((e) => e.type === "land-rejected" && e.batchId === f.batchId);
  assert.ok(rejected, types(state).join(", "));
  assert.deepEqual(rejected.prs, [2]);
  assert.equal(rejected.sha, f.candidateSha);
  assert.equal(rejected.held, false);
  assert.match(rejected.detail, /^protected surface at landing: #2 /);
  assert.match(rejected.detail, /docs\/AGENTS\.md/);
  assert.match(rejected.detail, /\*\*\/AGENTS\.md/);
  assert.match(rejected.detail, /protected-approved label absent/);

  // #2 is parked at its head (it waits for protected-approved); the rest is recomposed.
  assert.equal(state.parked?.["2"]?.head, f.prs[1].head);
  assert.equal(state.parked["2"].reason, "protected-surface-at-landing");
  assert.ok(h.gh.pulls.get(2).labels.includes(config.parkedLabel));
  const comment = (h.gh.comments.get(2) ?? []).map((c) => c.body).join("\n");
  assert.match(comment, new RegExp(config.protectedApprovalLabel));
  assert.match(comment, new RegExp(head12(f.prs[1].head)));
  assert.doesNotMatch(comment, /docs\/AGENTS\.md/, "author-chosen paths stay out of the comment");
  assert.ok(state.inFlight, "the other PRs are recomposed");
  assert.notEqual(state.inFlight.candidateSha, f.candidateSha);
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [1, 3]
  );

  // The recomposed batch lands without #2.
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  const after = await h.state();
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 3]]
  );
  assert.ok(types(after).includes("landed"));
  assert.equal(h.gh.pulls.get(2).merged, false);
});

test("tick: the same PR with protected-approved bound to the tested head lands", async () => {
  const { h, paths } = harness();
  paths.set(2, ["src/b.ts", "AGENTS.md"]);
  const f = await greenBatch(h, [1, 2, 3]);
  approveProtected(h, 2, f.prs[1].head);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1, 2, 3]]
  );
  assert.ok(types(state).includes("landed"));
  assert.equal(state.parked?.["2"], undefined);
  assert.equal(
    state.history.some((e) => e.type === "land-rejected"),
    false
  );
});

test("tick: protected-approved bound to an older head does not let the tested head land", async () => {
  const { h, paths } = harness();
  paths.set(2, ["AGENTS.md"]);
  const f = await greenBatch(h, [1, 2]);
  // The label was applied (and its status written) at an older head of #2.
  approveProtected(h, 2, fakeSha("older-head-2"));
  h.clock.advance(7 * 60); // past APPROVAL_STATUS_SKEW_SECONDS: the label is plainly stale
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, [], "nothing landed");
  assert.deepEqual(landStatusWrites(h), []);
  const rejected = state.history.find((e) => e.type === "land-rejected");
  assert.deepEqual(rejected.prs, [2]);
  assert.match(rejected.detail, /head-changed-after-label/);
  assert.equal(state.parked?.["2"]?.head, f.prs[1].head);
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [1]
  );
});

test("tick: a git error while listing the merge commits fails the tick closed: nothing blessed", async () => {
  const { h, failWith } = harness();
  const f = await greenBatch(h, [1, 2]);
  failWith(new Error("fatal: bad object deadbeef"));
  await assert.rejects(h.tick(), /bad object/);
  const state = await h.state();
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual(landStatusWrites(h), [], "nothing blessed");
  assert.equal(state.paused, null, "not a pause");
  assert.equal(state.inFlight.candidateSha, f.candidateSha, "the batch stays in flight");
  assert.equal(state.inFlight.stage, "testing");
});

test("tick: a merge commit at another head than the tested one fails closed", async () => {
  const { h } = harness();
  const f = await greenBatch(h, [1, 2]);
  const real = h.modules.land.landingChangedPaths;
  h.modules.land.landingChangedPaths = (input) =>
    real(input).map((m) => (m.pr === 2 ? { ...m, head: fakeSha("planted-head") } : m));
  await assert.rejects(h.tick(), /merges #2 at /);
  assert.deepEqual(h.world.lands, []);
  assert.deepEqual(landStatusWrites(h), []);
  assert.equal((await h.state()).inFlight.candidateSha, f.candidateSha);
});

test("tick: a stacked PR without a merge commit of its own is judged inside the one containing it", async () => {
  const { h, paths } = harness();
  h.world.stacked.add(2); // #2 lands inside #1's merge commit (ComposeResult.alreadyContained)
  paths.set(1, ["src/a.ts", "docs/AGENTS.md"]);
  await greenBatch(h, [1, 2]);
  const real = h.modules.land.landingChangedPaths;
  h.modules.land.landingChangedPaths = (input) => real(input).filter((m) => m.pr === 1);
  await h.tick();
  const state = await h.state();
  assert.deepEqual(h.world.lands, [], "#1 carries a protected path without the label");
  assert.deepEqual(state.history.find((e) => e.type === "land-rejected").prs, [1]);
});

test("tick: option off or left out: today's behaviour, no listing", async () => {
  for (const option of [false, "absent"]) {
    const { h, listings, paths } = harness({ option });
    paths.set(2, ["AGENTS.md"]);
    await greenBatch(h, [1, 2]);
    await h.tick();
    assert.deepEqual(listings, [], `no git listing (option ${option})`);
    assert.deepEqual(
      h.world.lands.map((l) => l.prs),
      [[1, 2]],
      `lands as today (option ${option})`
    );
  }
});

test("shadow: the refusal is named on the would-land event; nothing parked, nothing written", async () => {
  const { h, paths } = harness({ mode: "shadow" });
  paths.set(2, ["AGENTS.md"]);
  const f = await greenBatch(h, [1, 2]);
  const writes = h.gh.writes.length;
  await h.tick();
  const state = await h.state();
  const wouldLand = state.history.find((e) => e.type === "would-land");
  assert.ok(wouldLand, types(state).join(", "));
  assert.equal(wouldLand.sha, f.candidateSha);
  assert.match(wouldLand.detail, /; live mode would refuse #2 \(protected surface at landing: /);
  assert.equal(state.parked, undefined);
  assert.equal(
    h.gh.writes.slice(writes).some((w) => ["addLabels", "commentOnce"].includes(w.method)),
    false
  );
});

test("shadow: a git error is named on the would-land event (shadow blesses nothing)", async () => {
  const { h, failWith } = harness({ mode: "shadow" });
  await greenBatch(h, [1]);
  failWith(new Error("fatal: bad object deadbeef"));
  await h.tick();
  const state = await h.state();
  const wouldLand = state.history.find((e) => e.type === "would-land");
  assert.match(
    wouldLand.detail,
    /landing protected check could not run \(fatal: bad object deadbeef\): live mode would fail the tick/
  );
});

// ───────────────────────────── review round: retries, base moves, bisection ─────────────────────────────

const commentsKeyed = (h, n, prefix) =>
  (h.gh.comments.get(n) ?? []).filter((c) => String(c.key ?? "").startsWith(prefix));

test("tick: a refused PR waits for protected-approved (no automatic retry); a second refusal, then the label lands it", async () => {
  const { h, paths } = harness();
  paths.set(2, ["AGENTS.md"]);
  const f = await greenBatch(h, [1, 2]);
  const head2 = f.prs[1].head;
  await h.tick(); // #2 refused and parked, [1] recomposed
  let state = await h.state();
  assert.equal(state.parked["2"].head, head2);
  h.runCi(state.inFlight.candidateSha);
  await h.tick(); // [1] lands: the base moves
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1]]
  );
  // The base moved, yet #2 is not batched again without the label: no innocent CI run burnt.
  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight, null, "nothing composed while #2 waits for protected-approved");
  assert.equal(state.parked["2"].head, head2);

  // The label on the tested head: picked up at the next tick, the park lifted.
  approveProtected(h, 2, head2);
  await h.tick();
  state = await h.state();
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [2]
  );
  assert.equal(state.parked?.["2"], undefined, "the park is lifted");
  assert.equal(h.gh.pulls.get(2).labels.includes(config.parkedLabel), false);

  // The label goes before the landing: refused a second time, parked again; nothing left.
  h.gh.pulls.get(2).labels = h.gh.pulls
    .get(2)
    .labels.filter((l) => l !== config.protectedApprovalLabel);
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(
    state.history.filter((e) => e.type === "land-rejected" && e.prs?.includes(2)).length,
    2
  );
  assert.equal(state.parked["2"].head, head2);
  assert.equal(state.inFlight, null);
  await h.tick();
  assert.equal((await h.state()).inFlight, null, "still waiting for the label");
  // One comment for this head, and it says what actually happens.
  const comments = commentsKeyed(h, 2, "protected-landing:");
  assert.equal(comments.length, 1);
  assert.match(comments[0].body, /applies `protected-approved` to this head/);
  assert.match(comments[0].body, /picks it up/);
  assert.doesNotMatch(comments[0].body, /once when the base moves/);

  // The label again: it lands.
  h.clock.advance(1);
  approveProtected(h, 2, head2);
  await h.tick();
  state = await h.state();
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  assert.deepEqual(
    h.world.lands.map((l) => l.prs),
    [[1], [2]]
  );
  assert.equal(h.gh.pulls.get(2).merged, true);
});

test("tick: the base moved before the landing: recomposed first, the refusal parks on the new tip", async () => {
  const { h, paths } = harness();
  paths.set(2, ["AGENTS.md"]);
  await greenBatch(h, [1, 2]);
  const moved = fakeSha("merged by hand");
  h.gh.branches.set(BASE, moved);
  await h.tick();
  let state = await h.state();
  assert.equal(state.parked, undefined, "no park recorded against a tip that is gone");
  assert.match(state.history.findLast((e) => e.type === "land-rejected").detail, /base moved/);
  assert.equal(state.inFlight.baseSha, moved);
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [1, 2]
  );
  h.runCi(state.inFlight.candidateSha);
  await h.tick();
  state = await h.state();
  assert.equal(state.parked["2"].baseSha, moved);
  assert.deepEqual(
    state.inFlight.prs.map((p) => p.n),
    [1]
  );
  assert.equal(state.inFlight.baseSha, moved);
});

test("tick: every PR of the batch refused: nothing is recomposed, nothing lands", async () => {
  const { h, paths } = harness();
  paths.set(1, ["AGENTS.md"]);
  paths.set(2, [".github/workflows/ci.yml"]);
  await greenBatch(h, [1, 2]);
  await h.tick();
  let state = await h.state();
  const rejected = state.history.findLast((e) => e.type === "land-rejected");
  assert.deepEqual(rejected.prs, [1, 2]);
  assert.equal(state.inFlight, null);
  assert.deepEqual(Object.keys(state.parked).sort(), ["1", "2"]);
  await h.tick();
  state = await h.state();
  assert.equal(state.inFlight, null, "both wait for protected-approved");
  assert.deepEqual(h.world.lands, []);
});

test("tick: a refusal inside a bisection segment keeps the bisection going without that PR", async () => {
  const { h, paths } = harness();
  paths.set(2, ["AGENTS.md"]);
  h.world.culprits.add(4);
  for (const n of [1, 2, 3, 4]) h.addPr(n);
  await h.tick();
  let refusedIn = null;
  for (let i = 0; i < 20 && !refusedIn; i++) {
    const before = await h.state();
    if (before.inFlight) h.runCi(before.inFlight.candidateSha, { kind: before.inFlight.kind });
    await h.tick();
    const after = await h.state();
    if (after.history.some((e) => e.type === "land-rejected" && e.prs?.includes(2))) {
      refusedIn = { before: before.inFlight, after };
    }
  }
  assert.ok(refusedIn, "the segment holding #2 reached its landing");
  assert.ok(refusedIn.before.bisect, "it was a bisection segment");
  const { after } = refusedIn;
  assert.equal(after.parked["2"].reason, PROTECTED_LANDING_PARK_REASON);
  assert.ok(after.inFlight?.bisect, "the bisection goes on");
  assert.equal(
    after.inFlight.prs.some((p) => p.n === 2),
    false
  );
  const done = await h.drain();
  assert.equal(done.inFlight, null);
  const landed = h.world.lands.flatMap((l) => l.prs);
  assert.deepEqual(landed.sort(), [1, 3]);
  assert.ok(done.history.some((e) => e.type === "culprit-found" && e.prs?.includes(4)));
});

test("tick: bidi, C1 and direction-mark controls in an author's path are replaced in the event", async () => {
  const { h, paths } = harness();
  paths.set(2, ["a\u202eb/\u0085c/\u2066d\u200f/AGENTS.md"]);
  await greenBatch(h, [1, 2]);
  await h.tick();
  const { detail } = (await h.state()).history.findLast((e) => e.type === "land-rejected");
  assert.match(detail, /a\?b\/\?c\/\?d\?\/AGENTS\.md/);
  assert.doesNotMatch(detail, /[\u0080-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/);
});
