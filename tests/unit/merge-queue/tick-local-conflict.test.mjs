// omni-queue tick: config.localConflictCheck. GitHub's mergeability reads one merge base, so a
// head with several (a criss-cross of merge trains that merged the base tip and one another) reads
// as dirty while git merges it cleanly. Seen live on b108 (#21733): green, then dropped before
// landing ("batch changed before landing: #21733 conflicting") and its label removed in the same
// tick. With the option, a composed candidate's PRs are judged by the composition only, and a
// conflict GitHub reports on a PR out of flight is confirmed with git merge-tree first.
import assert from "node:assert/strict";
import test from "node:test";
import { validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { initialState, validateState } from "../../../scripts/merge-queue/contracts.mjs";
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
  // the stored candidate no longer merges the dirty PR (#2) at its head: the composition fails
  const composition = h.world.compositions.get(f.candidateSha);
  composition.heads[composition.prs.indexOf(2)] = fakeSha("not-the-head");
  h.runCi(f.candidateSha);
  await h.tick();
  assert.equal(h.world.lands.length, 0);
  const state = await h.state();
  assert.ok(
    state.history.some((e) =>
      String(e.detail ?? "").includes(
        `the candidate merges 1@${f.prs[0].head},2@${fakeSha("not-the-head")}`
      )
    ),
    "the composition check refuses it on #2, the PR GitHub calls dirty"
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
  assert.ok(
    first.decisions.some(
      (line) =>
        line.includes("the local check did not run") && line.includes("bad object): label kept")
    )
  );
  // the failed check waits one tick (no git), then runs again: a clean merge lets it in
  h.world.localMerges.set(1, "clean");
  const second = await h.tick();
  assert.equal((await h.state()).inFlight, null);
  assert.equal(h.world.mergeProbes.length, 1, "no retry on the tick after the failure");
  assert.ok(
    second.decisions.some((line) => line.includes("failed last tick, tried again next tick"))
  );
  await h.tick();
  assert.equal(h.world.mergeProbes.length, 2);
  assert.deepEqual(nums((await h.state()).inFlight?.prs), [1]);
  assert.equal((await h.state()).conflictChecked?.["1"]?.result, "clean");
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
  assert.equal(Object.hasOwn(await off.h.state(), "conflictChecked"), false, "nor stores anything");
});

/** #1..#8 dirty on GitHub and kept out by something else (a red PR gate, or a failing check), #9 a real conflict. */
function crowded(eightAnswer) {
  const h = createHarness();
  h.config.localConflictCheck = true;
  for (let n = 1; n <= 8; n++) {
    h.addPr(n);
    dirty(h, n);
    h.world.prGates.set(n, "failure");
    h.world.localMerges.set(n, eightAnswer);
  }
  h.addPr(9);
  dirty(h, 9);
  h.world.localMerges.set(9, "conflict");
  return h;
}
const probedIn = (h, from) => h.world.mergeProbes.slice(from).map((p) => p.n);

test("localConflictCheck memory: a pair already checked is not checked again, so #9 gets the 2nd tick", async () => {
  const h = crowded("clean");
  await h.tick();
  assert.deepEqual(probedIn(h, 0), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(h.gh.pulls.get(9).labels, [h.config.label], "past the cap on tick 1");
  await h.tick();
  assert.deepEqual(probedIn(h, 8), [9], "the 8 known pairs reuse their verdict");
  assert.deepEqual(h.gh.pulls.get(9).labels, [], "the real conflict leaves the queue");
  for (let i = 0; i < 3; i++) await h.tick();
  assert.equal(h.world.mergeProbes.length, 9, "no git at all once every pair is known");
  // a new tip is a new pair: every PR is checked again
  h.gh.branches.set("release/v9.9.9", fakeSha("tip-moved"));
  await h.tick();
  assert.deepEqual(probedIn(h, 9), [1, 2, 3, 4, 5, 6, 7, 8]);
});

test("localConflictCheck memory: PRs whose check keeps failing do not starve #9 either", async () => {
  const h = crowded(new Error("git merge-tree failed (exit 128): fatal: bad object"));
  await h.tick();
  assert.deepEqual(probedIn(h, 0), [1, 2, 3, 4, 5, 6, 7, 8]);
  await h.tick();
  assert.deepEqual(probedIn(h, 8), [9], "the failed pairs wait a tick; #9 is checked");
  assert.deepEqual(h.gh.pulls.get(9).labels, []);
  await h.tick();
  assert.deepEqual(probedIn(h, 9), [1, 2, 3, 4, 5, 6, 7, 8], "then they are tried again");
  for (let n = 1; n <= 8; n++) assert.deepEqual(h.gh.pulls.get(n).labels, [h.config.label]);
});

test("localConflictCheck memory: an entry goes with the PR's head or label", async () => {
  const h = crowded("clean");
  await h.tick();
  assert.deepEqual(Object.keys((await h.state()).conflictChecked).length, 8);
  h.gh.pulls.get(1).headSha = fakeSha("head-1-pushed");
  h.gh.pulls.get(2).labels = [];
  await h.tick();
  const stored = (await h.state()).conflictChecked;
  assert.equal(stored["2"], undefined, "label removed: forgotten");
  assert.equal(stored["1"].head, fakeSha("head-1-pushed"), "new head: checked again");
  assert.ok(probedIn(h, 8).includes(1));
});

test("localConflictCheck: a head that moved between the read and the fetch is no verdict", async () => {
  const h = createHarness();
  h.config.localConflictCheck = true;
  h.addPr(1);
  dirty(h, 1);
  const real = h.modules.compose.fetchInputs;
  h.modules.compose.fetchInputs = (input) => ({
    ...real(input),
    heads: { 1: fakeSha("pushed-meanwhile") },
  });
  const result = await h.tick();
  assert.equal(h.world.mergeProbes.length, 0, "no merge of a head nobody read");
  assert.equal((await h.state()).inFlight, null);
  assert.deepEqual(h.gh.pulls.get(1).labels, [h.config.label]);
  assert.deepEqual(prWrites(h), []);
  const head12 = fakeSha("pushed-meanwhile").slice(0, 12);
  assert.ok(result.decisions.some((line) => line.includes(`(fetched head ${head12}): label kept`)));
});

test("config: localConflictCheck is an optional boolean that needs landing.mode merge-ff", () => {
  const raw = JSON.parse(readFileSync("config/merge-queue/config.json", "utf8"));
  assert.equal(raw.localConflictCheck, true, "shipped on (owner decision of 2026-11-30)");
  assert.equal(validateConfig({ ...raw, localConflictCheck: true }).ok, true);
  assert.deepEqual(validateConfig({ ...raw, localConflictCheck: "yes" }).errors, [
    "localConflictCheck: expected boolean",
  ]);
  const squash = {
    ...raw,
    landing: { ...raw.landing, mode: "squash-api" },
    parallel: { ...raw.parallel, elimination: false },
  };
  assert.ok(
    validateConfig({ ...squash, localConflictCheck: true }).errors.includes(
      'localConflictCheck: needs landing.mode "merge-ff"'
    )
  );
  // Off and left out are the same rule: a squash-api landing is valid with either.
  const { localConflictCheck: _shipped, ...squashWithoutKey } = squash;
  assert.equal(validateConfig({ ...squash, localConflictCheck: false }).ok, true);
  assert.equal(validateConfig(squashWithoutKey).ok, true);
});

test("state.conflictChecked: validated as PR number → {head, tip, result, waited?}", () => {
  const sha = fakeSha("x");
  const withMap = (conflictChecked) => ({ ...initialState("release/v9.9.9"), conflictChecked });
  const errors = (map) => validateState(withMap(map));
  assert.deepEqual(errors({ 7: { head: sha, tip: sha, result: "clean" } }), []);
  assert.deepEqual(errors({ 7: { head: sha, tip: sha, result: "error", waited: true } }), []);
  for (const bad of [
    { "07": { head: sha, tip: sha, result: "clean" } },
    { 7: { head: "abc", tip: sha, result: "clean" } },
    { 7: { head: sha, tip: sha, result: "maybe" } },
    { 7: { head: sha, tip: sha, result: "error", waited: "yes" } },
  ]) {
    assert.ok(errors(bad).includes("conflictChecked"), JSON.stringify(bad));
  }
});
