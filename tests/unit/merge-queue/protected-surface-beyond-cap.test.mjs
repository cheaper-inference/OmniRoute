// omni-queue M10b: GitHub's compare API lists at most 300 files. With protectedSurfaceFromBase a
// comparison cut there failed closed (protected-approved required), so the 680-file derived
// refresh (#20981) waited for the label. readLandingFiles now completes the list: first from git
// (the same three-dot diff, no cap), else from the PR's own file list when the base GitHub
// pinned the PR to is the merge base of the tip and the head; otherwise it still fails closed.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { APPROVAL_CONTEXTS } from "../../../scripts/merge-queue/contracts.mjs";
import {
  evaluateEligibility,
  protectedSurfaceFiles,
} from "../../../scripts/merge-queue/eligibility.mjs";
import {
  COMPARE_FILES_CAP,
  normalizePull,
  readLandingFiles,
} from "../../../scripts/merge-queue/github.mjs";
import { createHarness } from "./helpers/tick-fakes.mjs";

const config = loadConfig();
const onConfig = { ...config, mode: "live", protectedSurfaceFromBase: true };
const BASE = "release/v3.8.55";
const APPROVER = config.approvers[0];
const NOW = "2026-11-30T12:00:00.000Z";
const iso = (minutesAgo) => new Date(Date.parse(NOW) - minutesAgo * 60000).toISOString();
const sha = (c) => c.repeat(40);
const TIP = sha("a");
const HEAD = sha("1");
const MERGE_BASE = sha("b");
const OLD_BASE = sha("c");
const PROTECTED = ".github/workflows/ci.yml";

/** n derived-refresh files, none protected (docs/ and src/ only). */
const numbers = (n) =>
  Array.from({ length: n }, (_, i) => `docs/numbers/f${String(i).padStart(4, "0")}.md`);
/** 680 files with the protected one after the 300th, where GitHub's list stops. */
const withProtectedAfterCap = () => {
  const files = numbers(680);
  files.splice(500, 0, PROTECTED);
  return files;
};

/** What GitHub's compare answers: the first 300 files only, truncated. */
const cut = (files, mergeBase = MERGE_BASE) => ({
  files: files.slice(0, COMPARE_FILES_CAP),
  listed: COMPARE_FILES_CAP,
  truncated: true,
  mergeBase,
  baseSha: TIP,
});

/** A GitHub client double for readLandingFiles: one comparison, one PR, its file list. */
function client({ compared, pull = null, listed = null, pullAgain = null }) {
  const calls = [];
  return {
    calls,
    async compareFiles() {
      calls.push("compareFiles");
      return { ...compared, files: [...compared.files] };
    },
    async listPullFileManifest() {
      calls.push("listPullFileManifest");
      if (listed instanceof Error) throw listed;
      return { files: [...listed], listed: listed.length };
    },
    async getPull() {
      calls.push("getPull");
      return { ...pull, ...pullAgain };
    },
  };
}

const pullAt = (baseSha, changedFiles) => ({
  number: 20981,
  headSha: HEAD,
  baseSha,
  changedFiles,
});
const gitFails = () => {
  throw new Error("fatal: could not fetch 1111 from promisor remote");
};

/** A labeled PR approved on its head 60 min ago; everything but the protected rule passes. */
function makePr(files, landingFiles) {
  return {
    number: 20981,
    state: "open",
    draft: false,
    merged: false,
    baseRef: BASE,
    headSha: HEAD,
    title: "chore(docs): refresh derived numbers",
    author: "diegosouzapw",
    labels: [config.label],
    mergeable: true,
    mergeableState: "clean",
    files,
    ...(landingFiles ? { landingFiles } : {}),
    timeline: [{ event: "labeled", actor: APPROVER, label: config.label, createdAt: iso(60) }],
    headStatuses: [
      {
        context: APPROVAL_CONTEXTS.queue,
        state: "success",
        creator: `${config.appSlug}[bot]`,
        description: `approved by ${APPROVER}`,
        createdAt: iso(60),
        targetUrl: null,
      },
    ],
    prGreenCheck: "success",
  };
}

const verdict = (files, landing) =>
  evaluateEligibility(makePr(files, landing.files ?? undefined), {
    config: onConfig,
    freezeIssues: [],
    state: null,
    now: NOW,
  });
const codes = (result) => result.reasons.map((r) => r.code);

// ───────────────────────────── readLandingFiles ─────────────────────────────

test("680 files, none protected: git completes the list and the PR is eligible unlabeled", async () => {
  const files = numbers(680);
  const gh = client({ compared: cut(files) });
  const seen = [];
  const gitFiles = (...args) => {
    seen.push(args);
    return files;
  };
  const landing = await readLandingFiles(gh, TIP, HEAD, { gitFiles });
  assert.deepEqual(seen, [[TIP, HEAD, MERGE_BASE]], "git reads from the comparison's merge base");
  assert.equal(landing.via, "git diff");
  assert.equal(landing.files.length, 680);
  assert.deepEqual(gh.calls, ["compareFiles"], "no other API call");
  const result = verdict(files, landing);
  assert.equal(result.protectedSurface, false);
  assert.equal(result.eligible, true, JSON.stringify(result.reasons));
});

test("680 files with a protected one after the 300th: git finds it, the label is required", async () => {
  const files = withProtectedAfterCap();
  assert.equal(cut(files).files.includes(PROTECTED), false, "beyond GitHub's list");
  const landing = await readLandingFiles(client({ compared: cut(files) }), TIP, HEAD, {
    gitFiles: () => files,
  });
  assert.equal(landing.files.includes(PROTECTED), true);
  const result = verdict(files, landing);
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
});

test("stacked PR over 300 files undoing a landed protected change (S1): the label is required", async () => {
  // PR A changed ci.yml and landed; B, stacked on A, changes it back plus 400 files. GitHub keeps
  // B pinned to the old base, so B's own list does not show ci.yml; the comparison from the tip
  // does, past its 300th file.
  const landingDiff = [...numbers(400), PROTECTED];
  const ownList = numbers(400);
  const pull = pullAt(OLD_BASE, ownList.length);
  // git reads it: protected.
  const viaGit = await readLandingFiles(client({ compared: cut(landingDiff) }), TIP, HEAD, {
    gitFiles: () => landingDiff,
    pull,
  });
  assert.equal(viaGit.via, "git diff");
  assert.deepEqual(codes(verdict(ownList, viaGit)), ["protected-approval-missing"]);
  // git fails: B's pinned base is not the merge base, its own list is refused, fail closed.
  const gh = client({ compared: cut(landingDiff), pull, listed: ownList });
  const closed = await readLandingFiles(gh, TIP, HEAD, { gitFiles: gitFails, pull });
  assert.equal(closed.files, null);
  assert.match(closed.why, /^GitHub listed 300 files, its cap; git diff failed: fatal: could not/);
  assert.match(closed.why, /PR file list: its base c{12} is not the merge base b{12}/);
  assert.equal(gh.calls.includes("listPullFileManifest"), false, "the list is not even read");
  const result = verdict(ownList, closed);
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
  assert.match(result.reasons[0].detail, /diff from the base tip incomplete/);
});

test("git fails and the pinned base is the merge base: the PR's own list is used", async () => {
  for (const files of [numbers(680), withProtectedAfterCap()]) {
    const pull = pullAt(MERGE_BASE, files.length);
    const gh = client({ compared: cut(files), pull, listed: files });
    const landing = await readLandingFiles(gh, TIP, HEAD, { gitFiles: gitFails, pull });
    assert.equal(landing.via, "PR file list");
    assert.equal(landing.files.length, files.length);
    // The list read once, then the PR re-read to check it did not move meanwhile.
    assert.deepEqual(gh.calls, ["compareFiles", "listPullFileManifest", "getPull"]);
    assert.equal(verdict(files, landing).protectedSurface, files.includes(PROTECTED));
  }
  // A list the caller already read is not listed again.
  const files = numbers(680);
  const pull = pullAt(MERGE_BASE, files.length);
  const gh = client({ compared: cut(files), pull });
  const manifest = { files, listed: files.length };
  const landing = await readLandingFiles(gh, TIP, HEAD, { pull, manifest });
  assert.equal(landing.via, "PR file list");
  assert.deepEqual(gh.calls, ["compareFiles", "getPull"]);
});

test("git fails and the pinned base is not the merge base: fail closed", async () => {
  const files = numbers(680);
  const pull = pullAt(OLD_BASE, files.length);
  const landing = await readLandingFiles(
    client({ compared: cut(files), pull, listed: files }),
    TIP,
    HEAD,
    { gitFiles: gitFails, pull }
  );
  assert.equal(landing.files, null);
  assert.match(landing.why, /is not the merge base/);
  const result = verdict(files, landing);
  assert.equal(result.eligible, false);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
});

test("every other doubt fails closed, each with its reason", async () => {
  const files = numbers(680);
  const ok = pullAt(MERGE_BASE, files.length);
  const cases = [
    // git lists fewer files than GitHub did, and no PR to fall back on.
    [{ gitFiles: () => files.slice(1) }, "git diff misses a file GitHub listed"],
    [{ gitFiles: () => "x" }, "git diff gave no file list"],
    [{}, "git diff not available; PR file list: the PR's pinned base was not read"],
    // No merge base in the comparison, a head that is not the one compared, no pinned base.
    [{ pull: ok, compared: cut(files, null) }, "is not the merge base none of the tip"],
    [{ pull: { ...ok, headSha: sha("2") } }, "pinned base was not read for this head"],
    [{ pull: { ...ok, baseSha: undefined } }, "pinned base was not read for this head"],
    // The PR list cut at 3,000, or the PR moved while it was read, or the list missing a file.
    [{ pull: { ...ok, changedFiles: 3001 } }, "PR file list cut short (680 of 3001)"],
    [{ pull: { ...ok, changedFiles: null } }, "PR file list cut short (680 of ?)"],
    [{ pull: ok, pullAgain: { headSha: sha("3") } }, "the PR moved while it was read"],
    [{ pull: ok, pullAgain: { baseSha: sha("4") } }, "the PR moved while it was read"],
    [{ pull: ok, listed: files.slice(1) }, "PR file list cut short (679 of 680)"],
    [{ pull: ok, listed: new Error("GET /pulls/20981/files 502") }, "PR file list failed: GET"],
  ];
  for (const [shape, reason] of cases) {
    const { gitFiles, pull = null, compared = cut(files), pullAgain = null } = shape;
    const listed = Object.hasOwn(shape, "listed") ? shape.listed : files;
    const gh = client({ compared, pull, listed, pullAgain });
    const landing = await readLandingFiles(gh, TIP, HEAD, { gitFiles, pull });
    assert.equal(landing.files, null, reason);
    assert.ok(landing.why.includes(reason), `${landing.why}\n  expected: ${reason}`);
  }
  // A whole PR list that lacks a file GitHub's comparison listed.
  const odd = [...files.slice(1), "other.md"];
  const gh = client({ compared: cut(files), pull: { ...ok }, listed: odd });
  const landing = await readLandingFiles(gh, TIP, HEAD, { pull: ok });
  assert.equal(landing.files, null);
  assert.match(landing.why, /PR file list misses a file GitHub's comparison listed/);
});

test("a comparison under the cap never runs a fallback; no fallback keeps today's answer", async () => {
  const files = numbers(12);
  const whole = { files, listed: 12, truncated: false, mergeBase: MERGE_BASE, baseSha: TIP };
  const gh = client({ compared: whole });
  let ran = false;
  const landing = await readLandingFiles(gh, TIP, HEAD, {
    gitFiles: () => {
      ran = true;
      return [];
    },
  });
  assert.deepEqual(landing, { files, why: null });
  assert.equal(ran, false);
  assert.deepEqual(await readLandingFiles(client({ compared: cut(numbers(680)) }), TIP, HEAD), {
    files: null,
    why: "GitHub listed 300 files, its cap",
  });
});

test("normalizePull keeps the pinned base SHA when the payload has one", () => {
  assert.equal(normalizePull({ number: 1, base: { ref: BASE, sha: OLD_BASE } }).baseSha, OLD_BASE);
  assert.equal(Object.hasOwn(normalizePull({ number: 1, base: { ref: BASE } }), "baseSha"), false);
  assert.equal(Object.hasOwn(normalizePull({ number: 1, base: { sha: "x" } }), "baseSha"), false);
});

// ───────────────────────────── tick snapshot ─────────────────────────────

/** Harness (protectedSurfaceFromBase on) whose eligibility records every snapshot it judges. */
function recordingHarness() {
  const h = createHarness({ mode: "live" });
  h.config.protectedSurfaceFromBase = true;
  const judged = [];
  const fake = h.modules.eligibility.evaluateEligibility;
  h.modules.eligibility.evaluateEligibility = (pr, ctx) => {
    judged.push(pr);
    return fake.call(h.modules.eligibility, pr, ctx);
  };
  return { h, judged };
}

/** PR 1 with `files` landing, GitHub's comparison cut at 300 and the pinned base `pinned`. */
function bigPr(h, files, { ownList = files, pinned = MERGE_BASE } = {}) {
  const head = h.addPr(1);
  h.gh.pulls.get(1).baseSha = pinned;
  h.gh.files.set(1, ownList);
  const { baseSha: _tip, ...compared } = cut(files); // compared against the harness's tip
  h.gh.compares.set(head, compared);
  return head;
}

const decisionsOf = (result) => result.decisions.join("\n");

test("tick: 680 files, none protected, read from git; the landing files are whole", async () => {
  const { h, judged } = recordingHarness();
  const files = numbers(680);
  const head = bigPr(h, files);
  h.world.landingDiffs.set(head, files);
  const result = await h.tick();
  assert.equal(judged[0].landingFiles.length, 680);
  assert.match(decisionsOf(result), /#1: GitHub cut the diff .+ 680 files read from the git diff/);
  assert.doesNotMatch(decisionsOf(result), /protected-approved required/);
  // git reads the diff from GitHub's merge base, in a scratch repository of its own.
  assert.deepEqual(h.world.landingDiffCalls, [
    { mergeBase: MERGE_BASE, headSha: head, sources: ["refs/pull/1/head"] },
  ]);
  assert.equal(verdict(files, { files: judged[0].landingFiles }).eligible, true);
});

test("tick: 680 files with a protected one after the 300th: the snapshot carries it", async () => {
  const { h, judged } = recordingHarness();
  const files = withProtectedAfterCap();
  h.world.landingDiffs.set(bigPr(h, files), files);
  await h.tick();
  assert.equal(judged[0].landingFiles.includes(PROTECTED), true);
  assert.deepEqual(codes(verdict(files, { files: judged[0].landingFiles })), [
    "protected-approval-missing",
  ]);
});

test("tick: stacked PR over 300 files undoing a protected change, git failing: fail closed", async () => {
  const { h, judged } = recordingHarness();
  const ownList = numbers(400);
  bigPr(h, [...ownList, PROTECTED], { ownList, pinned: OLD_BASE }); // no landingDiffs: git fails
  const result = await h.tick();
  assert.equal(Object.hasOwn(judged[0], "landingFiles"), false);
  assert.match(
    decisionsOf(result),
    /#1: diff from the tip .+ git diff failed: .+ is not the merge base .+ protected-approved required/
  );
});

test("tick: git failing, pinned base = merge base: the PR's list, read once, is used", async () => {
  const { h, judged } = recordingHarness();
  const files = numbers(680);
  bigPr(h, files);
  const result = await h.tick();
  assert.equal(judged[0].landingFiles.length, 680);
  assert.match(decisionsOf(result), /680 files read from the PR file list/);
  const reads = h.gh.reads.filter((r) => r.args[0] === 1 || r.method === "compareFiles");
  assert.equal(reads.filter((r) => r.method === "listPullFileManifest").length, 1);
  assert.equal(reads.filter((r) => r.method === "compareFiles").length, 1);
});

test("tick: git failing, pinned base ≠ merge base: fail closed", async () => {
  const { h, judged } = recordingHarness();
  bigPr(h, numbers(680), { pinned: OLD_BASE });
  const result = await h.tick();
  assert.equal(Object.hasOwn(judged[0], "landingFiles"), false);
  assert.match(decisionsOf(result), /is not the merge base .+ protected-approved required/);
});

// ───────────────────────── re-read before landing (revalidate) ─────────────────────────

/**
 * Harness whose fake eligibility also applies the real completeness rule of the protected
 * surface: an incomplete landing diff refuses the PR (protected-approval-missing), as the real
 * evaluateEligibility does for a PR without protected-approved.
 */
function strictHarness() {
  const h = createHarness({ mode: "live" });
  h.config.protectedSurfaceFromBase = true;
  const fake = h.modules.eligibility.evaluateEligibility;
  h.modules.eligibility.evaluateEligibility = (pr, ctx) => {
    const v = fake.call(h.modules.eligibility, pr, ctx);
    if (protectedSurfaceFiles(pr, h.config).complete) return v;
    const reason = {
      code: "protected-approval-missing",
      detail: "diff from the base tip incomplete",
    };
    return { ...v, eligible: false, reasons: [...(v.reasons ?? []), reason] };
  };
  return h;
}

/** A 680-file PR admitted through git, its batch green, git failing at the re-read. */
async function greenBatchThenGitFails(pinned) {
  const h = strictHarness();
  const files = numbers(680);
  const head = bigPr(h, files, { pinned });
  h.world.landingDiffs.set(head, files);
  await h.tick();
  const admitted = await h.state();
  assert.ok(admitted.inFlight, "admitted without protected-approved, through git");
  h.runCi(admitted.inFlight.candidateSha);
  h.world.landingDiffs.set(
    head,
    new Error("fatal: unable to access github.com: Could not resolve host")
  );
  return { h, head, files };
}

test("revalidate: a git error the PR's list cannot cover fails the tick, the batch waits", async () => {
  const { h, head, files } = await greenBatchThenGitFails(OLD_BASE);
  await assert.rejects(h.tick(), /landing files: .+ git diff failed: fatal: unable to access/);
  const kept = await h.state();
  assert.equal(h.world.lands.length, 0);
  assert.ok(kept.inFlight, "the green batch is still in flight");
  assert.equal(
    kept.history.some((e) =>
      /land-rejected|protected-approval-missing/.test(`${e.type} ${e.detail ?? ""}`)
    ),
    false,
    JSON.stringify(kept.history.map((e) => e.type))
  );
  // git back: the next tick lands the batch.
  h.world.landingDiffs.set(head, files);
  await h.tick();
  assert.equal(h.world.lands.length, 1);
});

test("revalidate: a git error the PR's list covers (pinned base = merge base) still lands", async () => {
  const { h } = await greenBatchThenGitFails(MERGE_BASE);
  await h.tick();
  assert.equal(h.world.lands.length, 1);
});

test("readLandingFiles gitErrorsThrow: throws git's error, only when no source holds", async () => {
  const files = numbers(680);
  const boom = new Error("fetch timed out");
  const gitFiles = () => {
    throw boom;
  };
  const refusedList = { gitFiles, pull: pullAt(OLD_BASE, 680), gitErrorsThrow: true };
  await assert.rejects(
    readLandingFiles(
      client({ compared: cut(files), pull: refusedList.pull, listed: files }),
      TIP,
      HEAD,
      refusedList
    ),
    (err) =>
      err.cause === boom &&
      /git diff failed: fetch timed out; PR file list: its base/.test(err.message)
  );
  // The PR's list holds: no throw.
  const pull = pullAt(MERGE_BASE, 680);
  const covered = await readLandingFiles(
    client({ compared: cut(files), pull, listed: files }),
    TIP,
    HEAD,
    {
      gitFiles,
      pull,
      gitErrorsThrow: true,
    }
  );
  assert.equal(covered.via, "PR file list");
  // git answered but disagrees with GitHub (not a read error): incomplete, no throw.
  const odd = await readLandingFiles(client({ compared: cut(files) }), TIP, HEAD, {
    gitFiles: () => files.slice(1),
    gitErrorsThrow: true,
  });
  assert.equal(odd.files, null);
});
