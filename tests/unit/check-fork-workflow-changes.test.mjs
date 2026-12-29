import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { load as loadYaml } from "js-yaml";

import {
  classifyPrOrigin,
  evaluateForkWorkflowChanges,
  formatRefusal,
  isWorkflowPath,
  main,
  REFUSAL,
} from "../../scripts/check/check-fork-workflow-changes.mjs";

const CI_YML = fileURLToPath(new URL("../../.github/workflows/ci.yml", import.meta.url));
const BASE_REPO = "cheaper-inference/OmniRoute";
const FORK_REPO = "someone/OmniRoute";

function capture() {
  const chunks = { out: "", err: "" };
  return {
    chunks,
    io: {
      out: { write: (s) => (chunks.out += s) },
      err: { write: (s) => (chunks.err += s) },
    },
  };
}

function fixture(t) {
  const directory = mkdtempSync(path.join(os.tmpdir(), "omni-fork-workflows-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const env = {
    PATH: process.env.PATH,
    HOME: directory,
    LANG: "C.UTF-8",
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: os.devNull,
    GIT_TERMINAL_PROMPT: "0",
  };
  const git = (...args) =>
    execFileSync(
      "git",
      ["-c", "user.name=fixture", "-c", "user.email=fixture@example.com", ...args],
      { cwd: directory, env, encoding: "utf8" }
    ).trim();
  const put = (name, contents = "x\n") => {
    const target = path.join(directory, name);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, contents);
  };
  git("init", "-q", "-b", "release/v1.0.0");
  put("src/a.ts");
  put(".github/workflows/ci.yml", "name: CI\n");
  git("add", "-A");
  git("commit", "-q", "-m", "base");
  const base = git("rev-parse", "HEAD");
  git("checkout", "-q", "-b", "feature");
  const commit = () => {
    git("add", "-A");
    git("commit", "-q", "-m", "head");
  };
  const run = (headRepo) => {
    const { chunks, io } = capture();
    const code = main(
      [],
      { GITHUB_EVENT_NAME: "pull_request", HEAD_REPO: headRepo, BASE_REPO, BASE_SHA: base },
      directory,
      io
    );
    return { code, ...chunks };
  };
  return { directory, git, put, commit, run };
}

test("classifyPrOrigin tells a fork from this repository and from no pull request", () => {
  const base = { eventName: "pull_request", baseRepo: BASE_REPO };
  assert.equal(classifyPrOrigin({ ...base, headRepo: BASE_REPO }), "same-repo");
  assert.equal(classifyPrOrigin({ ...base, headRepo: "Cheaper-Inference/omniroute" }), "same-repo");
  assert.equal(classifyPrOrigin({ ...base, headRepo: FORK_REPO }), "fork");
  // A deleted fork leaves no head repository name: fail closed.
  assert.equal(classifyPrOrigin({ ...base, headRepo: "" }), "fork");
  assert.equal(classifyPrOrigin({ eventName: "push", baseRepo: BASE_REPO }), "no-pr-context");
  assert.equal(classifyPrOrigin({}), "no-pr-context");
});

test("isWorkflowPath matches only the directories GitHub reads workflows and actions from", () => {
  for (const file of [
    ".github/workflows/ci.yml",
    ".github/workflows/nested/x.yaml",
    ".github/actions/setup/action.yml",
    ".GitHub/Workflows/upper.yml",
    "./.github/workflows/dot.yml",
  ]) {
    assert.equal(isWorkflowPath(file), true, file);
  }
  for (const file of [
    ".github/ISSUE_TEMPLATE/bug.yml",
    ".github/dependabot.yml",
    "docs/.github/workflows/example.yml",
    "github/workflows/x.yml",
    "src/workflows/a.ts",
  ]) {
    assert.equal(isWorkflowPath(file), false, file);
  }
});

test("evaluateForkWorkflowChanges refuses only a fork that touches workflow paths", () => {
  const files = ["src/a.ts", ".github/workflows/new.yml", ".github/actions/x/action.yml"];
  assert.deepEqual(evaluateForkWorkflowChanges({ origin: "fork", files }), {
    verdict: "refused",
    paths: [".github/actions/x/action.yml", ".github/workflows/new.yml"],
  });
  assert.equal(evaluateForkWorkflowChanges({ origin: "fork", files: ["src/a.ts"] }).verdict, "ok");
  assert.equal(evaluateForkWorkflowChanges({ origin: "same-repo", files }).verdict, "ok");
  assert.equal(evaluateForkWorkflowChanges({ origin: "no-pr-context", files }).verdict, "skip");
});

test("formatRefusal keeps an author-chosen path on the single error line", () => {
  const message = formatRefusal([
    ".github/workflows/a\n::add-mask::x.yml",
    ".github/workflows/b%.yml",
  ]);
  assert.ok(message.startsWith("::error title=Workflow change from a fork::"));
  assert.ok(message.includes(REFUSAL));
  assert.equal(message.indexOf("\n"), message.length - 1, "only the trailing newline");
  assert.ok(!message.includes("\r"));
});

test("a fork pull request that adds a workflow fails, with the file named", (t) => {
  const repo = fixture(t);
  repo.put(".github/workflows/gitleaks.yml", "on: pull_request\n");
  repo.put("src/b.ts");
  repo.commit();
  const result = repo.run(FORK_REPO);
  assert.equal(result.code, 1);
  assert.ok(result.err.includes(REFUSAL));
  assert.ok(result.err.includes('".github/workflows/gitleaks.yml"'));
  assert.ok(!result.err.includes("src/b.ts"));
});

test("a non-ASCII workflow name and a workflow moved away are both caught", (t) => {
  const repo = fixture(t);
  repo.put(".github/workflows/r\u00e9sum\u00e9.yml", "on: push\n");
  repo.put("docs/notes.md");
  repo.git("mv", ".github/workflows/ci.yml", "docs/ci.yml");
  repo.commit();
  const result = repo.run(FORK_REPO);
  assert.equal(result.code, 1);
  assert.ok(result.err.includes('".github/workflows/r\u00e9sum\u00e9.yml"'));
  assert.ok(result.err.includes('".github/workflows/ci.yml"'));
});

test("the same changes pass when the pull request comes from this repository", (t) => {
  const repo = fixture(t);
  repo.put(".github/workflows/gitleaks.yml", "on: pull_request\n");
  repo.commit();
  const result = repo.run(BASE_REPO);
  assert.equal(result.code, 0);
  assert.ok(result.out.includes("comes from this repository"));
});

test("a fork pull request with no workflow change passes", (t) => {
  const repo = fixture(t);
  repo.put("src/b.ts");
  repo.commit();
  const result = repo.run(FORK_REPO);
  assert.equal(result.code, 0);
  assert.equal(result.err, "");
});

test("a fork pull request whose diff base cannot be resolved fails closed", (t) => {
  const repo = fixture(t);
  const { chunks, io } = capture();
  const code = main(
    [],
    {
      GITHUB_EVENT_NAME: "pull_request",
      HEAD_REPO: FORK_REPO,
      BASE_REPO,
      BASE_SHA: "0".repeat(40),
    },
    repo.directory,
    io
  );
  assert.equal(code, 1);
  assert.ok(chunks.err.includes("cannot resolve the diff base"));
});

test("ci.yml runs the gate in PR Test Policy with the repository names passed through env", () => {
  const ci = loadYaml(readFileSync(CI_YML, "utf8"));
  const job = ci.jobs["pr-test-policy"];
  assert.match(String(job.if), /github\.event_name == 'pull_request'/);
  const step = job.steps.find((s) =>
    String(s.run ?? "").includes("scripts/check/check-fork-workflow-changes.mjs")
  );
  assert.ok(step, "the PR Test Policy job runs check-fork-workflow-changes.mjs");
  assert.equal(step.env.HEAD_REPO, "${{ github.event.pull_request.head.repo.full_name }}");
  assert.equal(step.env.BASE_REPO, "${{ github.repository }}");
  assert.ok(!String(step.run).includes("${{"), "no expression inlined into the script");
  const fetchIndex = job.steps.findIndex((s) => s.name === "Fetch base branch");
  assert.ok(fetchIndex >= 0 && job.steps.indexOf(step) > fetchIndex, "runs after the base fetch");
});
