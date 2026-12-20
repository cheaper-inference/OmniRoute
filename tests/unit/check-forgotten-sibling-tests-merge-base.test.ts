import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  changedEntries,
  resolveDiffBase,
} from "../../scripts/check/check-forgotten-sibling-tests.mjs";

// A pull_request run checks out GitHub's merge of the PR head onto the CURRENT base tip, while
// github.event.pull_request.base.sha is the base recorded at the branch's last push. For an old
// PR, `${base.sha}...HEAD` lists everything the release changed since then (11 519 files on
// #21340), and the impact-map cross-product ran the step out of heap.

function git(cwd: string, ...args: string[]) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "t",
      GIT_AUTHOR_EMAIL: "t@example.invalid",
      GIT_COMMITTER_NAME: "t",
      GIT_COMMITTER_EMAIL: "t@example.invalid",
    },
  }).trim();
}

function write(root: string, file: string, contents: string) {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), contents);
}

/** old base -> PR commit; old base -> release moved on; HEAD = merge(release tip, PR head). */
function staleBaseMergeRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "forgotten-sibling-merge-"));
  git(root, "init", "-q", "-b", "release");
  git(root, "config", "commit.gpgsign", "false");
  write(root, "src/lib/shared.ts", "export const shared = 1;\n");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "old base");
  const oldBase = git(root, "rev-parse", "HEAD");

  git(root, "checkout", "-q", "-b", "pr");
  write(root, "src/lib/pr-change.ts", "export const fromPr = 1;\n");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "pr change");
  const prHead = git(root, "rev-parse", "HEAD");

  git(root, "checkout", "-q", "release");
  write(root, "src/lib/release-only.ts", "export const fromRelease = 1;\n");
  write(root, "src/lib/shared.ts", "export const shared = 2;\n");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "release moved on");
  const releaseTip = git(root, "rev-parse", "HEAD");

  git(root, "checkout", "-q", "--detach", releaseTip);
  git(root, "merge", "-q", "--no-ff", "--no-edit", prHead);
  const candidate = git(root, "rev-parse", "HEAD");

  const eventPath = path.join(root, "..", `${path.basename(root)}-event.json`);
  fs.writeFileSync(
    eventPath,
    JSON.stringify({ pull_request: { base: { sha: oldBase }, head: { sha: prHead } } })
  );
  const env = {
    GITHUB_EVENT_NAME: "pull_request",
    GITHUB_EVENT_PATH: eventPath,
    GITHUB_SHA: candidate,
  };
  return { root, oldBase, prHead, releaseTip, candidate, env };
}

const files = (entries: Array<{ file: string }>) => entries.map((entry) => entry.file).sort();

test("a stale event base on a pull_request merge lists only the PR's own files", () => {
  const repo = staleBaseMergeRepo();

  // The bug: the stale base sweeps in what the release changed since the PR's last push.
  assert.deepEqual(files(changedEntries(repo.root, repo.oldBase)), [
    "src/lib/pr-change.ts",
    "src/lib/release-only.ts",
    "src/lib/shared.ts",
  ]);

  const base = resolveDiffBase({ root: repo.root, base: repo.oldBase, env: repo.env });
  assert.equal(base, repo.releaseTip, "the merge's first parent is the base tip");
  assert.deepEqual(files(changedEntries(repo.root, base)), ["src/lib/pr-change.ts"]);
});

test("outside a verified pull_request merge the given base is kept", () => {
  const repo = staleBaseMergeRepo();

  for (const env of [
    {},
    { ...repo.env, GITHUB_EVENT_NAME: "push" },
    // A --base that is not the event's base is an explicit choice, never overridden.
    { ...repo.env, GITHUB_EVENT_PATH: path.join(repo.root, "missing-event.json") },
  ]) {
    assert.equal(resolveDiffBase({ root: repo.root, base: repo.oldBase, env }), repo.oldBase);
  }
  assert.equal(
    resolveDiffBase({ root: repo.root, base: repo.releaseTip, env: repo.env }),
    repo.releaseTip
  );

  // The candidate is not GitHub's merge of the event head: keep today's behaviour.
  const mismatch = { ...repo.env, GITHUB_SHA: repo.prHead };
  assert.equal(
    resolveDiffBase({ root: repo.root, base: repo.oldBase, env: mismatch }),
    repo.oldBase
  );
});
