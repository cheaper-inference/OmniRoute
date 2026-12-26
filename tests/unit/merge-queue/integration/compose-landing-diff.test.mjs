// omni-queue M10b: compose.landingDiffFiles against real git repositories — the diff from the
// merge base of the base tip and a PR head to that head (= git's three-dot tip...head), with no
// file cap, read in a scratch repository of its own: commits fetched shallow, by SHA or from a
// ref with no destination, no ref written.
import assert from "node:assert/strict";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { landingDiffFiles, prepareRepo } from "../../../../scripts/merge-queue/compose.mjs";
import { createGit } from "../../../../scripts/merge-queue/gitexec.mjs";
import { createSandbox, inheritedGitEnvCleared } from "./helpers/git-sandbox.mjs";

const BASE = "release/v1.0.0";
const CI = ".github/workflows/ci.yml";

/** git's own merge base of the tip and the head (GitHub's compare gives the same commit). */
const mergeBaseOf = (sb, a, b) => sb.origin(["merge-base", a, b]).stdout;
/** git's three-dot diff in origin, the reference the scratch read must match. */
const threeDot = (sb, a, b) =>
  sb
    .origin(["diff", "--name-only", "--no-renames", "-z", `${a}...${b}`])
    .stdout.split("\0")
    .filter(Boolean);

function setup(t) {
  const sb = createSandbox({ base: BASE });
  t.after(() => sb.cleanup());
  const scratch = sb.newDir("scratch");
  const git = sb.scratchGit(scratch);
  prepareRepo({ git, remoteUrl: sb.remoteUrl, filter: null });
  return { sb, git, scratch };
}

const refsOf = (sb, scratch) =>
  sb.scratchGit(scratch).out(["for-each-ref"], { env: { GIT_DIR: scratch } });

test("lists what landing changes: both names of a rename, odd paths, nothing the base added", (t) => {
  const { sb, git, scratch } = setup(t);
  const from = sb.baseSha();
  sb.work(["checkout", "--quiet", "--detach", from]);
  sb.work(["mv", "shared.txt", "moved.txt"]);
  const head = sb.publishPr(1, { "README.md": "changed\n", "dir with space/ü.txt": "x\n" });
  const tip = sb.advanceBase({ "base-only.txt": "x\n" });
  const files = landingDiffFiles({
    git,
    mergeBase: mergeBaseOf(sb, tip, head),
    headSha: head,
    sources: ["refs/pull/1/head"],
  });
  assert.equal(files.length, 4);
  assert.deepEqual(new Set(files), new Set(threeDot(sb, tip, head)));
  assert.deepEqual(
    new Set(files),
    new Set(["README.md", "dir with space/ü.txt", "moved.txt", "shared.txt"])
  );
  assert.equal(refsOf(sb, scratch), "", "no ref written in the scratch repository");
  assert.equal(existsSync(join(scratch, "FETCH_HEAD")), false);
  assert.equal(existsSync(join(scratch, "shallow")), true, "fetched shallow: no history");
});

test("fetches a missing commit by SHA when no ref is given", (t) => {
  const { sb, git } = setup(t);
  const head = sb.publishPr(2, { "a.txt": "a\n" });
  const files = landingDiffFiles({ git, mergeBase: sb.baseSha(), headSha: head });
  assert.deepEqual(files, ["a.txt"]);
});

test("a stacked PR that undoes a landed protected change: the diff from the tip shows it", (t) => {
  const { sb, git } = setup(t);
  const oldBase = sb.advanceBase({ [CI]: "on: push\n" });
  const below = sb.publishPr(10, { [CI]: "on: pull_request\n" });
  const above = sb.publishPr(11, { [CI]: "on: push\n", "b.txt": "b\n" }, { from: below });
  // The PR below lands (fast-forward); the PR above keeps its old pinned base.
  sb.work(["push", "--quiet", "origin", `${below}:refs/heads/${BASE}`]);
  const files = landingDiffFiles({ git, mergeBase: mergeBaseOf(sb, below, above), headSha: above });
  assert.deepEqual(new Set(files), new Set([CI, "b.txt"]));
  // What the PR's own list (diff from its pinned base) shows: not the protected file.
  assert.deepEqual(landingDiffFiles({ git, mergeBase: oldBase, headSha: above }), ["b.txt"]);
});

test("throws on a commit it cannot fetch or arguments that are not SHAs", (t) => {
  const { sb, git } = setup(t);
  const missing = "e".repeat(40);
  assert.throws(
    () => landingDiffFiles({ git, mergeBase: sb.baseSha(), headSha: missing }),
    /landingDiffFiles: eeeeeeeeeeee could not be fetched/
  );
  assert.throws(
    () => landingDiffFiles({ git, mergeBase: null, headSha: missing }),
    /expected the merge base and the head as SHAs/
  );
  // A source that is not a branch or PR ref is ignored, never passed to git.
  const head = sb.publishPr(4, { "c.txt": "c\n" });
  const seen = [];
  const watched = {
    ...git,
    run: (args, opts) => {
      seen.push(args);
      return git.run(args, opts);
    },
  };
  const files = landingDiffFiles({
    git: watched,
    mergeBase: sb.baseSha(),
    headSha: head,
    sources: ["--upload-pack=touch x", "refs/pull/4/head"],
  });
  assert.deepEqual(files, ["c.txt"]);
  assert.equal(
    seen.some((args) => args.includes("--upload-pack=touch x")),
    false
  );
});

/** createGit for a scratch repository with extra environment (a global gitconfig, config entries). */
function gitWith(sb, dir, env) {
  return createGit({ cwd: dir, env: { ...inheritedGitEnvCleared(), ...sb.isolationEnv, ...env } });
}

test("production shape: file:// remote, blobless and shallow, no blob and no ref fetched", (t) => {
  const sb = createSandbox({ base: BASE });
  t.after(() => sb.cleanup());
  sb.origin(["config", "uploadpack.allowFilter", "true"]);
  const head = sb.publishPr(5, { "src/a.ts": "a\n", "docs/b.md": "b\n" });
  const scratch = sb.newDir("landing-diff.git");
  const git = sb.scratchGit(scratch);
  prepareRepo({ git, remoteUrl: `file://${sb.originDir}`, filter: "blob:none" });
  const files = landingDiffFiles({ git, mergeBase: sb.baseSha(), headSha: head });
  assert.deepEqual(new Set(files), new Set(["src/a.ts", "docs/b.md"]));
  assert.equal(refsOf(sb, scratch), "");
  assert.equal(existsSync(join(scratch, "shallow")), true);
  const missing = sb
    .scratchGit(scratch)
    .out(["rev-list", "--objects", "--missing=print", head], { env: { GIT_DIR: scratch } })
    .split("\n")
    .filter((line) => line.startsWith("?"));
  assert.ok(missing.length >= 2, "the blobs stay on the remote (partial clone)");
});

test("a submodule change is listed even under a global diff.ignoreSubmodules=all", (t) => {
  const { sb, scratch } = setup(t);
  sb.work(["checkout", "--quiet", "--detach", sb.baseSha()]);
  sb.work(["update-index", "--add", "--cacheinfo", `160000,${"1".repeat(40)},vendor/sub`]);
  sb.work(["commit", "--quiet", "-m", "bump submodule"]);
  const head = sb.work(["rev-parse", "HEAD"]).stdout;
  sb.work(["push", "--quiet", "origin", `${head}:refs/pull/6/head`]);
  const globalConfig = join(sb.root, "runner-gitconfig");
  writeFileSync(globalConfig, "[diff]\n\tignoreSubmodules = all\n");
  const git = gitWith(sb, scratch, { GIT_CONFIG_GLOBAL: globalConfig });
  assert.deepEqual(landingDiffFiles({ git, mergeBase: sb.baseSha(), headSha: head }), [
    "vendor/sub",
  ]);
});

test("a fetch past its ceiling is stopped and the read throws", (t) => {
  const sb = createSandbox({ base: BASE });
  t.after(() => sb.cleanup());
  const scratch = sb.newDir("stalled.git");
  // A remote that never answers: ext:: runs `sleep 30` as the transport.
  const git = gitWith(sb, scratch, {
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: "protocol.ext.allow",
    GIT_CONFIG_VALUE_0: "always",
  });
  prepareRepo({ git, remoteUrl: "ext::sleep 30", filter: null });
  const started = Date.now();
  assert.throws(
    () =>
      landingDiffFiles({
        git,
        mergeBase: "a".repeat(40),
        headSha: "b".repeat(40),
        fetchTimeoutMs: 300,
      }),
    /landingDiffFiles: fetch of a{40} failed: .*ETIMEDOUT/
  );
  assert.ok(Date.now() - started < 10_000, "stopped at the ceiling, not after the 30 s");
});
