#!/usr/bin/env node
/**
 * The files a pull request changes on top of its base tip, read from the merge commit that a
 * pull_request run checks out (refs/pull/N/merge, the run's GITHUB_SHA): the diff of its first
 * parent (the base tip) to it. That is what the omni-queue batch will test. The event's
 * base.sha..head.sha is not: base.sha is the base tip when the event fired, not the merge base,
 * so on a pull request behind its base that diff also lists, reversed, everything the base
 * changed since the branch point (#21344, 103 commits behind: 333 files against 8).
 *
 * Works on a full checkout and on a shallow one: `git cat-file -p HEAD` names both parents even
 * when they are not in the clone, and a first parent that is missing is fetched alone
 * (--depth=1). The commit to fetch is named by the checked-out commit object, never by an
 * event value or the environment (the changes job runs workspace code).
 * --no-renames also lists the old path of a renamed file.
 *
 * Usage: node scripts/quality/pr-merge-files.mjs <out-file>
 * Exit 0: <out-file> holds the list, one path per line (empty when the merge changes nothing).
 * Exit 1: no list (HEAD is not a two-parent merge, the parent cannot be fetched, git failed),
 * and <out-file> is removed first, so a stale or committed file is never read as the list.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// A SHA-1 or SHA-256 object name.
const OBJECT_ID = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/;

/**
 * The parents of a raw commit object, from its header only: the message, after the first
 * blank line, may quote a "parent <sha>" line of its own.
 * @param {string} raw output of `git cat-file -p <commit>`
 * @returns {string[]}
 */
export function commitParents(raw) {
  const parents = [];
  for (const line of String(raw).split("\n")) {
    if (line === "") break;
    if (line.startsWith("parent ")) parents.push(line.slice("parent ".length).trim());
  }
  return parents;
}

function runGit(args, cwd) {
  const res = spawnSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  return {
    status: res.status ?? 1,
    stdout: res.stdout ?? "",
    stderr: String(res.stderr || res.error || "").trim(),
  };
}

/**
 * @param {{ cwd?: string, git?: (args: string[], cwd: string) => {status: number, stdout: string, stderr: string} }} [options]
 * @returns {{ ok: true, files: string[] } | { ok: false, reason: string }}
 */
export function listMergeFiles({ cwd = process.cwd(), git = runGit } = {}) {
  const head = git(["cat-file", "-p", "HEAD"], cwd);
  if (head.status !== 0) return { ok: false, reason: `cannot read HEAD: ${head.stderr}` };
  const parents = commitParents(head.stdout);
  if (parents.length !== 2 || !parents.every((id) => OBJECT_ID.test(id))) {
    return {
      ok: false,
      reason: `HEAD is not the pull request merge commit: it has ${parents.length} parent(s)`,
    };
  }
  const [base] = parents;
  if (git(["cat-file", "-e", `${base}^{commit}`], cwd).status !== 0) {
    const fetched = git(["fetch", "--no-tags", "--depth=1", "origin", base], cwd);
    if (fetched.status !== 0) {
      return { ok: false, reason: `cannot fetch the first parent ${base}: ${fetched.stderr}` };
    }
  }
  const diff = git(["diff", "--name-only", "--no-renames", base, "HEAD"], cwd);
  if (diff.status !== 0) return { ok: false, reason: `git diff failed: ${diff.stderr}` };
  return {
    ok: true,
    files: diff.stdout
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  };
}

function main(argv) {
  const out = argv[0];
  if (!out) {
    console.error("[pr-merge-files] usage: pr-merge-files.mjs <out-file>");
    return 1;
  }
  // Confined to the working directory, like classify-pr-changes.mjs's list argument.
  const resolved = path.resolve(process.cwd(), out);
  const rel = path.relative(process.cwd(), resolved);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    console.error(`[pr-merge-files] output path escapes the workspace: ${out}`);
    return 1;
  }
  fs.rmSync(resolved, { force: true });
  const result = listMergeFiles();
  if (!result.ok) {
    console.error(`[pr-merge-files] no file list: ${result.reason}`);
    return 1;
  }
  fs.writeFileSync(resolved, result.files.map((file) => `${file}\n`).join(""));
  return 0;
}

const isMain =
  process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isMain) {
  process.exitCode = main(process.argv.slice(2));
}
