// omni-queue tick: config.localConflictCheck. GitHub's mergeability reads one merge base, so a
// head with several (a criss-cross of merge trains that merged the base tip and one another) reads
// as dirty while git merges it cleanly. Seen live on b108 (#21733): green, then dropped before
// landing ("batch changed before landing: #21733 conflicting") and its label removed in the same
// tick. With the option, a composed candidate's PRs are judged by the composition only, and a
// conflict GitHub reports on a PR out of flight is confirmed with git merge-tree first.
import assert from "node:assert/strict";
import test from "node:test";
import { validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { readFileSync } from "node:fs";
import { createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const nums = (prs) => (prs ?? []).map((p) => p.n);
const ofType = (state, type) => state.history.filter((e) => e.type === type);
/** Writes on pull requests (comments, label removals), as [method, PR number]. */
const prWrites = (h) =>
  h.gh.writes
    .filter((w) => ["removeLabel", "createIssueComment", "commentOnce"].includes(w.method))
    .map((w) => [w.method, w.args[0]]);
const dirty = (h, n) =>
  Object.assign(h.gh.pulls.get(n), { mergeable: false, mergeableState: "dirty" });

/** #1 and #2 composed; GitHub then calls #2 dirty; green CI; the landing tick. */
async function greenThenDirty({ localConflictCheck }) {
  const h = createHarness();
  if (localConflictCheck !== undefined) h.config.localConflictCheck = localConflictCheck;
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const f = (await h.state()).inFlight;
  assert.deepEqual(nums(f.prs), [1, 2]);
  dirty(h, 2);
  h.runCi(f.candidateSha);
  await h.tick();
  return { h, f, state: await h.state() };
}

test("option off (today, b108): a PR GitHub calls dirty is dropped from its green candidate and dequeued", async () => {
  const { h, state } = await greenThenDirty({});
  assert.equal(h.world.lands.length, 0, "the green candidate does not land");
  const rejected = ofType(state, "land-rejected");
  assert.equal(rejected.length, 1);
  assert.match(rejected[0].detail, /^batch changed before landing: #2 conflicting$/);
  await h.tick();
  assert.deepEqual(
    prWrites(h)
      .filter(([, n]) => n === 2)
      .map(([method]) => method)
      .includes("removeLabel"),
    true,
    "the label is removed"
  );
  assert.equal(h.world.mergeProbes.length, 0, "no local check without the option");
});

test("localConflictCheck: the green candidate lands; GitHub's dirty on an in-flight PR decides nothing", async () => {
  const { h, f, state } = await greenThenDirty({ localConflictCheck: true });
  assert.deepEqual(
    h.world.lands.map((l) => [l.candidateSha, l.prs]),
    [[f.candidateSha, [1, 2]]]
  );
  assert.equal(ofType(state, "land-rejected").length, 0);
  assert.ok(
    h.world.verifications.some((v) => v.candidateSha === f.candidateSha && v.trees === true),
    "the composition (each merge commit recomposed) is what was checked"
  );
  assert.equal(
    h.gh.writes.some((w) => JSON.stringify(w.args).includes("conflict:")),
    false,
    "no conflict comment (the labels go only with the landing's own cleanup)"
  );
  assert.deepEqual([h.gh.pulls.get(1).merged, h.gh.pulls.get(2).merged], [true, true]);
  assert.equal(h.world.mergeProbes.length, 0, "an in-flight PR costs no merge-tree");
});

test("localConflictCheck: a composition that does not verify still stops the landing", async () => {
  const h = createHarness();
  h.config.localConflictCheck = true;
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const f = (await h.state()).inFlight;
  dirty(h, 2);
  // the stored candidate no longer merges #2 at its head: the composition fails
  h.world.compositions.get(f.candidateSha).heads[1] = fakeSha("not-the-head");
  h.runCi(f.candidateSha);
  await h.tick();
  assert.equal(h.world.lands.length, 0);
  const state = await h.state();
  assert.ok(
    state.history.some((e) => /the candidate merges/.test(String(e.detail ?? ""))),
    "the composition check names the mismatch"
  );
});

test("localConflictCheck, out of flight: git merges it cleanly, so it stays queued and is composed", async () => {
  const h = createHarness();
  h.config.localConflictCheck = true;
  h.addPr(1);
  dirty(h, 1);
  const result = await h.tick();
  const state = await h.state();
  assert.deepEqual(nums(state.inFlight?.prs), [1]);
  assert.deepEqual(prWrites(h), [], "no comment, no label removal");
  assert.deepEqual(h.world.mergeProbes, [
    { ours: h.gh.branches.get("release/v9.9.9"), theirs: h.gh.pulls.get(1).headSha, n: 1 },
  ]);
  assert.ok(
    result.decisions.some((line) =>
      /#1: GitHub reports a conflict .* cleanly: kept queued/.test(line)
    )
  );
});

test("localConflictCheck, out of flight: a conflict git confirms dequeues exactly as today", async () => {
  const run = async (option) => {
    const h = createHarness();
    if (option) h.config.localConflictCheck = true;
    h.world.localMerges.set(1, "conflict");
    h.addPr(1);
    h.addPr(2);
    dirty(h, 1);
    await h.tick();
    return {
      writes: prWrites(h),
      inFlight: nums((await h.state()).inFlight?.prs),
      labels: h.gh.pulls.get(1).labels,
    };
  };
  const today = await run(false);
  assert.deepEqual(today.inFlight, [2]);
  assert.deepEqual(today.labels, []);
  assert.deepEqual(await run(true), today);
});

test("localConflictCheck, out of flight: a check that fails keeps the label and waits for the next tick", async () => {
  const h = createHarness();
  h.config.localConflictCheck = true;
  h.world.localMerges.set(1, new Error("git merge-tree failed (exit 128): fatal: bad object"));
  h.addPr(1);
  dirty(h, 1);
  const first = await h.tick();
  assert.equal((await h.state()).inFlight, null, "not composed");
  assert.deepEqual(prWrites(h), []);
  assert.deepEqual(h.gh.pulls.get(1).labels, [h.config.label]);
  assert.deepEqual(
    h.world.renders.at(-1).queue[0].reasons.map((r) => r.code),
    ["conflict-unconfirmed"]
  );
  assert.ok(first.decisions.some((line) => /did not run .*bad object.*: label kept/.test(line)));
  // the next tick checks again: a clean merge lets it in
  h.world.localMerges.set(1, "clean");
  await h.tick();
  assert.deepEqual(nums((await h.state()).inFlight?.prs), [1]);
});

test("localConflictCheck cost: one merge-tree per PR GitHub calls conflicting, at most 8 a tick", async () => {
  const measure = async (flagged, option = true) => {
    const h = createHarness();
    if (option) h.config.localConflictCheck = true;
    for (let n = 1; n <= 20; n++) h.addPr(n);
    for (const n of flagged) dirty(h, n);
    const result = await h.tick();
    return { h, result };
  };
  const rows = [];
  for (const flagged of [[], [3], [2, 5, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]]) {
    const { h, result } = await measure(flagged);
    const later = result.decisions.filter((line) => /checked by a later tick/.test(line)).length;
    rows.push([flagged.length, h.world.mergeProbes.length, later]);
    for (const n of flagged) assert.deepEqual(h.gh.pulls.get(n).labels, [h.config.label]);
  }
  assert.deepEqual(rows, [
    [0, 0, 0],
    [1, 1, 0],
    [3, 3, 0],
    [10, 8, 2],
  ]);
  const off = await measure([2, 5, 9], false);
  assert.equal(off.h.world.mergeProbes.length, 0, "the option off runs no git for conflicts");
});

test("config: localConflictCheck is an optional boolean that needs landing.mode merge-ff", () => {
  const raw = JSON.parse(readFileSync("config/merge-queue/config.json", "utf8"));
  assert.equal(raw.localConflictCheck, false, "shipped off: today's behavior");
  assert.equal(validateConfig({ ...raw, localConflictCheck: true }).ok, true);
  assert.deepEqual(validateConfig({ ...raw, localConflictCheck: "yes" }).errors, [
    "localConflictCheck: expected boolean",
  ]);
  const squash = { ...raw, landing: { ...raw.landing, mode: "squash-api" } };
  assert.ok(
    validateConfig({ ...squash, localConflictCheck: true }).errors.includes(
      'localConflictCheck: needs landing.mode "merge-ff"'
    )
  );
  assert.equal(
    validateConfig({ ...squash, localConflictCheck: false }).ok,
    validateConfig(squash).ok
  );
});
