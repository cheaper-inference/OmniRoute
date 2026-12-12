/**
 * tests/unit/ci-e2e-surface-source.test.mjs
 *
 * Where ci.yml's changes job reads the e2eSurface flag from (2026-11-29). The other flags read
 * base.sha..head.sha, and pull_request.base.sha is the base tip when the event fired, not the
 * merge base: on a pull request behind its base that diff also lists, reversed, everything the
 * base changed since the branch point. #21344 (run 45944493823) was 103 commits behind: the diff
 * held 333 files against the PR's 8 and started the nine E2E shards, then required them, for
 * interface files the PR never touched. e2eSurface now reads the files of the merge commit the
 * run checks out (refs/pull/N/merge) against its first parent: what the PR changes on top of
 * the base tip, which is what the omni-queue batch will test. No list means e2eSurface=true.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import { touchesE2eSurface } from "../../scripts/quality/classify-pr-changes.mjs";

const REPO = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const MERGE_FILES = "scripts/quality/pr-merge-files.mjs";
const CLASSIFY = "scripts/quality/classify-pr-changes.mjs";
const workflow = load(readFileSync(join(REPO, ".github/workflows/ci.yml"), "utf8"));
const classifyStep = workflow.jobs.changes.steps.find((step) => step.id === "classify");

const UI_PAGE = "src/app/(dashboard)/dashboard/widgets/page.tsx";
const BACKEND = "src/lib/db/widgets.ts";

function sh(cwd, command, args, env = {}) {
  const { NODE_TEST_CONTEXT: _context, ...parent } = process.env;
  return spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    env: { ...parent, GIT_CONFIG_NOSYSTEM: "1", ...env },
  });
}

// A toy origin: a pull request that changes backend code only, a base that moved afterwards
// and changed an interface file the pull request never touched, and GitHub's merge commit of
// the two under refs/pull/1/merge (first parent the base tip, second the pull request head).
function sandbox(t, { prChange = (put) => put(BACKEND, "export const widgets = 2;\n") } = {}) {
  const root = mkdtempSync(join(tmpdir(), "e2e-surface-source-"));
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  const origin = join(root, "origin");
  mkdirSync(origin);
  const git = (cwd, ...args) => {
    const run = sh(cwd, "git", [
      "-c",
      "user.name=t",
      "-c",
      "user.email=t@example.invalid",
      "-c",
      "commit.gpgsign=false",
      ...args,
    ]);
    assert.equal(run.status, 0, `git ${args.join(" ")}: ${run.stderr}`);
    return run.stdout.trim();
  };
  const put = (file, text) => {
    mkdirSync(dirname(join(origin, file)), { recursive: true });
    writeFileSync(join(origin, file), text);
  };
  for (const file of [MERGE_FILES, CLASSIFY]) {
    mkdirSync(dirname(join(origin, file)), { recursive: true });
    cpSync(join(REPO, file), join(origin, file));
  }
  put(UI_PAGE, "export const page = 1;\n".repeat(20));
  put(BACKEND, "export const widgets = 1;\n");
  git(origin, "init", "-q", "-b", "base");
  git(origin, "config", "uploadpack.allowAnySHA1InWant", "true");
  git(origin, "add", "-A");
  git(origin, "commit", "-q", "-m", "base");
  git(origin, "checkout", "-q", "-b", "pr");
  prChange(put, (...args) => git(origin, ...args));
  git(origin, "add", "-A");
  git(origin, "commit", "-q", "-m", "pr");
  const head = git(origin, "rev-parse", "HEAD");
  git(origin, "checkout", "-q", "base");
  put(UI_PAGE, "export const page = 2;\n".repeat(20));
  git(origin, "commit", "-q", "-am", "base moved: an interface file");
  const base = git(origin, "rev-parse", "HEAD");
  git(origin, "merge", "-q", "--no-ff", "-m", "Merge pr into base", "pr");
  const merge = git(origin, "rev-parse", "HEAD");
  git(origin, "update-ref", "refs/pull/1/merge", merge);
  git(origin, "reset", "-q", "--hard", base);

  // A workspace like actions/checkout's: the merge commit, with every commit (fetch-depth: 0)
  // or with the merge commit alone (fetch-depth: 1).
  let count = 0;
  const workspace = ({ depth, commit = merge } = {}) => {
    const ws = join(root, `ws-${++count}`);
    mkdirSync(ws);
    git(ws, "init", "-q");
    git(ws, "remote", "add", "origin", `file://${origin}`);
    if (depth === 1) git(ws, "fetch", "-q", "--no-tags", "--depth=1", "origin", commit);
    else
      git(ws, "fetch", "-q", "--no-tags", "origin", "+refs/heads/*:refs/remotes/origin/*", commit);
    git(ws, "checkout", "-q", "--detach", commit);
    return ws;
  };
  return { root, origin, base, head, merge, workspace, git };
}

const read = (ws, file) =>
  existsSync(join(ws, file)) ? readFileSync(join(ws, file), "utf8") : null;
const outputs = (text) =>
  Object.fromEntries(
    String(text ?? "")
      .split("\n")
      .filter(Boolean)
      .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)])
  );

// ci.yml's classify step itself, run by bash as GitHub does, on a pull_request event.
function runClassifyStep(ws, { base, head }) {
  const run = sh(ws, "bash", ["--noprofile", "--norc", "-eo", "pipefail", "-c", classifyStep.run], {
    EVENT_NAME: "pull_request",
    BASE_SHA: base,
    HEAD_SHA: head,
    GITHUB_OUTPUT: join(ws, "output.txt"),
  });
  return { run, out: outputs(read(ws, "output.txt")) };
}

test("a PR behind its base: e2eSurface reads the merge commit, not base.sha..head.sha", (t) => {
  const box = sandbox(t);
  const ws = box.workspace();
  const { run, out } = runClassifyStep(ws, box);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  // The old source: the two-dot diff lists the interface file the base changed, reversed.
  const twoDot = read(ws, "changed-files.txt").split("\n").filter(Boolean);
  assert.deepEqual(
    twoDot.sort((a, b) => a.localeCompare(b)),
    [UI_PAGE, BACKEND].sort((a, b) => a.localeCompare(b))
  );
  assert.equal(touchesE2eSurface(twoDot), true, "the two-dot diff would start the E2E shards");
  // The merge commit: the PR's own change on top of the base tip.
  assert.equal(read(ws, "merge-files.txt"), `${BACKEND}\n`);
  assert.equal(out.e2eSurface, "false");
  // The other flags keep their source.
  assert.equal(out.code, "true");
  assert.equal(out.testsOnly, "false");
  assert.equal(out.domains, "db,ui");
});

test("a PR that moves a page out of the dashboard counts by the page's old path", (t) => {
  const box = sandbox(t, {
    prChange: (put, git) => {
      put("src/lib/widgets/index.ts", "export {};\n");
      git("mv", UI_PAGE, "src/lib/widgets/page.tsx");
    },
  });
  const ws = box.workspace();
  const { run, out } = runClassifyStep(ws, box);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.ok(read(ws, "merge-files.txt").split("\n").includes(UI_PAGE), "--no-renames");
  assert.equal(out.e2eSurface, "true");
});

test("no merge commit file list: e2eSurface fails closed to true and the step still passes", (t) => {
  const box = sandbox(t);
  // A HEAD with one parent (not refs/pull/N/merge): there is no list to read.
  const ws = box.workspace({ commit: box.head });
  writeFileSync(join(ws, "merge-files.txt"), "README.md\n"); // a stale list must not be read
  const { run, out } = runClassifyStep(ws, box);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stdout + run.stderr, /::warning::/);
  assert.equal(read(ws, "merge-files.txt"), null);
  assert.equal(out.e2eSurface, "true");
});

// The sibling change classifies on a shallow checkout (fetch-depth: 1): the merge commit alone.
// cat-file still names both parents there, and the first one is fetched by itself.
test("on a shallow checkout the script fetches the first parent and lists the same files", (t) => {
  const box = sandbox(t);
  const ws = box.workspace({ depth: 1 });
  assert.notEqual(sh(ws, "git", ["cat-file", "-e", `${box.base}^{commit}`]).status, 0);
  const run = sh(ws, process.execPath, [MERGE_FILES, "merge-files.txt"]);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.equal(read(ws, "merge-files.txt"), `${BACKEND}\n`);
});

test("a first parent that cannot be fetched leaves no list, so e2eSurface is true", (t) => {
  const box = sandbox(t);
  const ws = box.workspace({ depth: 1 });
  box.git(ws, "remote", "set-url", "origin", `file://${join(box.root, "missing")}`);
  writeFileSync(join(ws, "merge-files.txt"), "README.md\n");
  const run = sh(ws, process.execPath, [MERGE_FILES, "merge-files.txt"]);
  assert.equal(run.status, 1);
  assert.match(run.stderr, /first parent/);
  assert.equal(read(ws, "merge-files.txt"), null);
  writeFileSync(join(ws, "changed-files.txt"), `${BACKEND}\n`);
  const cli = sh(ws, process.execPath, [
    CLASSIFY,
    "changed-files.txt",
    "--e2e-surface-from",
    "merge-files.txt",
  ]);
  assert.equal(cli.status, 0, cli.stderr);
  assert.equal(outputs(cli.stdout).e2eSurface, "true");
});

test("the script refuses an output path outside the workspace", (t) => {
  const box = sandbox(t);
  const ws = box.workspace();
  const run = sh(ws, process.execPath, [MERGE_FILES, "../escaped.txt"]);
  assert.equal(run.status, 1);
  assert.equal(existsSync(join(box.root, "escaped.txt")), false);
});

// --e2e-surface-from changes the source of e2eSurface only: the five flags and the domains
// still read the main list.
test("classifier: --e2e-surface-from feeds e2eSurface alone and fails closed", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "e2e-surface-cli-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(join(cwd, "changed-files.txt"), `${UI_PAGE}\n${BACKEND}\n`);
  writeFileSync(join(cwd, "merge-files.txt"), `${BACKEND}\n`);
  writeFileSync(join(cwd, "empty.txt"), "");
  const cli = (...args) => sh(cwd, process.execPath, [join(REPO, CLASSIFY), ...args]);
  const base = outputs(cli("changed-files.txt").stdout);
  assert.equal(base.e2eSurface, "true");
  const merged = cli("changed-files.txt", "--e2e-surface-from", "merge-files.txt");
  assert.equal(merged.status, 0, merged.stderr);
  assert.deepEqual(outputs(merged.stdout), { ...base, e2eSurface: "false" });
  // A merge that changes nothing on top of the base: an empty list, nothing on the surface.
  assert.equal(
    outputs(cli("changed-files.txt", "--e2e-surface-from", "empty.txt").stdout).e2eSurface,
    "false"
  );
  for (const args of [["--e2e-surface-from", "missing.txt"], ["--e2e-surface-from"]]) {
    const missing = cli("changed-files.txt", ...args);
    assert.equal(missing.status, 0, missing.stderr);
    assert.deepEqual(outputs(missing.stdout), { ...base, e2eSurface: "true" }, args.join(" "));
  }
  const escaped = cli("changed-files.txt", "--e2e-surface-from", "../merge-files.txt");
  assert.equal(escaped.status, 1);
  assert.match(escaped.stderr, /escapes the workspace/);
});

// The changes job runs workspace code. It fetches no event SHA (CodeQL's cache-poisoning path,
// PR #21581): the merge commit's parent is named by the checked-out commit object.
test("ci.yml: the classify step builds the merge list without event values or event fetches", () => {
  const run = classifyStep.run;
  const list = run.indexOf("node scripts/quality/pr-merge-files.mjs merge-files.txt");
  const classify = run.indexOf(
    "node scripts/quality/classify-pr-changes.mjs changed-files.txt --e2e-surface-from merge-files.txt"
  );
  assert.ok(list >= 0, "the step lists the merge commit's files");
  assert.ok(classify > list, "and only then classifies");
  assert.match(
    run.slice(list, classify),
    /\|\| echo "::warning::/,
    "a missing list does not fail the step"
  );
  const script = readFileSync(join(REPO, MERGE_FILES), "utf8");
  assert.ok(!script.includes("process.env"), "the script reads no environment value");
  assert.match(script, /"diff", "--name-only", "--no-renames"/);
  // The merge list carries no event value: the script reads the parents of the merge commit.
  const listCommand = run.slice(list, classify);
  assert.ok(!listCommand.includes("github.event"), "no event value in the merge-list command");
  assert.ok(!/\$\{?(BASE|HEAD)_SHA\b/.test(listCommand), "no event SHA in the merge-list command");
  // The job runs workspace code, so it restores no cache: that is the condition of CodeQL's cache
  // poisoning rule. Fetching the comparison commits elsewhere in the job (a shallow checkout
  // does) is then harmless.
  for (const step of workflow.jobs.changes.steps) {
    const uses = String(step.uses ?? "");
    assert.ok(!uses.startsWith("actions/cache"), `a cache step in changes: ${step.name ?? uses}`);
    if (uses.startsWith("actions/setup-node"))
      assert.equal(String(step.with?.["package-manager-cache"]), "false", "no npm cache");
    if (uses.includes("npm-ci-retry"))
      assert.ok(String(step.with?.cache ?? "false") === "false", "npm-ci-retry restores no cache");
  }
});
