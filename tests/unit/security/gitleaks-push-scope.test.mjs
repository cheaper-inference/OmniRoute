import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";

const NEW_REF = "0".repeat(40);
const MISSING_COMMIT = "a".repeat(40);
const python = process.platform === "win32" ? "python" : "python3";
const workflowFile = new URL("../../../.github/workflows/gitleaks.yml", import.meta.url);
const selectorHarness = `
import json
from pathlib import Path
from runpy import run_path
import sys

workflow = run_path(sys.argv[1])
workspace, head, push = json.load(sys.stdin)
try:
    print(json.dumps(workflow["push_scan_scope"](Path(workspace), head, push)))
except workflow["ScanFailure"] as error:
    print(error, file=sys.stderr)
    sys.exit(1)
`;

test("the Gitleaks push workflow visits the expected fixture commits", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "gitleaks push fixture-"));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  const workspace = join(root, "repo");
  mkdirSync(workspace);
  const config = join(root, "gitconfig");
  writeFileSync(config, "", "utf8");
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.toUpperCase().startsWith("GIT_"))
  );
  env.GIT_CONFIG_GLOBAL = config;
  env.GIT_CONFIG_NOSYSTEM = "1";

  function git(...args) {
    return execFileSync("git", args, {
      cwd: workspace,
      env,
      encoding: "utf8",
      timeout: 10_000,
    }).trim();
  }

  function commit(subject) {
    writeFileSync(join(workspace, "fixture.txt"), `${subject}\n`, "utf8");
    git("add", "fixture.txt");
    git("commit", "-qm", subject);
    return git("rev-parse", "HEAD");
  }

  const workflow = load(readFileSync(workflowFile, "utf8"));
  const scan = workflow.jobs.gitleaks.steps.find(
    ({ name }) => name === "Scan Git history with the verified Gitleaks CLI"
  );
  const source = /^python3 -I - <<'PYTHON'\n([\s\S]+)\nPYTHON\s*$/.exec(scan.run);
  assert.ok(source, "the workflow embeds the scan program");
  const programPath = join(root, "github-scan.py");
  writeFileSync(programPath, source[1], "utf8");

  function select(head, before, defaultBranch = "main") {
    return spawnSync(python, ["-I", "-c", selectorHarness, programPath], {
      env,
      input: JSON.stringify([
        workspace,
        head,
        { before, repository: { default_branch: defaultBranch } },
      ]),
      encoding: "utf8",
      timeout: 20_000,
    });
  }

  git("init", "-q", "-b", "main");
  git("config", "user.name", "Gitleaks fixture");
  git("config", "user.email", "gitleaks-fixture@example.invalid");
  const ancestor = commit("Common root");
  const mainHead = commit("Default branch change");
  git("update-ref", "refs/remotes/origin/main", mainHead);
  git("switch", "-qc", "feature", ancestor);
  const featureFirst = commit("Feature first change");
  const featureHead = commit("Feature second change");
  git("switch", "-q", "--orphan", "independent");
  const independentFirst = commit("Independent root");
  const independentHead = commit("Independent change");

  const cases = [
    ["ordinary push", featureHead, featureFirst, [featureHead], /pushed commit range/i],
    [
      "push with unavailable previous tip",
      featureHead,
      MISSING_COMMIT,
      [featureHead, featureFirst, ancestor],
      /previous tip.*unavailable/i,
    ],
    [
      "new ref with a common ancestor",
      featureHead,
      NEW_REF,
      [featureHead, featureFirst],
      /pushed commit range/i,
    ],
    [
      "new ref with independent history",
      independentHead,
      NEW_REF,
      [independentHead, independentFirst],
      /no common ancestor/i,
    ],
    ["new ref at the base tip", mainHead, NEW_REF, [mainHead], /pushed commit/i],
  ];
  for (const [label, head, before, expected, scope] of cases) {
    await t.test(label, () => {
      const selected = select(head, before);
      assert.ifError(selected.error);
      assert.equal(selected.status, 0, selected.stderr);
      const [suffix, description] = JSON.parse(selected.stdout);
      assert.match(description, scope);
      const visited = git("rev-list", ...suffix.trim().split(/\s+/)).split("\n");
      assert.deepEqual(visited, expected);
    });
  }

  await t.test("an unavailable pushed head cannot start a scan", () => {
    const selected = select(MISSING_COMMIT, featureFirst);
    assert.ifError(selected.error);
    assert.equal(selected.status, 1);
    assert.equal(selected.stdout, "");
    assert.match(selected.stderr, /pushed head is missing/i);
  });

  await t.test("a missing default branch fails with a redacted diagnostic", () => {
    const selected = select(featureHead, NEW_REF, "missing");
    assert.ifError(selected.error);
    assert.equal(selected.status, 1);
    assert.equal(selected.stdout, "");
    assert.match(selected.stderr, /pushed revision's base could not be resolved/i);
    assert.doesNotMatch(selected.stderr, /refs\/remotes\/origin/);
  });
});
