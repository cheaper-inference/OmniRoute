// Why Merge integrity keeps the full clone outside omni-queue candidates (independent review of
// C8, 2026-11-29), and why Package Artifact no longer needs history for its provenance ref (C8,
// 2026-12-02; the depth table of every job is tests/unit/build/ci-checkout-depth.test.mjs).
//
// check:agent-skills-sync finds its diff base through resolvePrDiffBase
// (scripts/check/lib/gateMode.mjs): `git merge-base HEAD <base>`. On a shallow checkout the base
// side and the merge are both shallow tips, so no merge base resolves, the generator prints
// "SKIP base-unresolved" and exits 0: a PR that edits a generated SKILL.md by hand would pass. The
// test below builds that history in a scratch repository and resolves the base both ways.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";
import { resolvePrDiffBase } from "../../../scripts/check/lib/gateMode.mjs";

const ROOT = new URL("../../../", import.meta.url);
const workflow = (name) => load(readFileSync(new URL(`.github/workflows/${name}`, ROOT), "utf8"));

function git(cwd, ...args) {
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

function commit(cwd, file, text, message) {
  writeFileSync(join(cwd, file), text);
  git(cwd, "add", file);
  git(cwd, "commit", "-q", "-m", message);
  return git(cwd, "rev-parse", "HEAD");
}

test("a shallow checkout resolves no diff base for the generated-skills gate", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "merge-integrity-shallow-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const src = join(dir, "src");
  execFileSync("git", ["init", "-q", "-b", "base", src]);
  commit(src, "a.txt", "0\n", "B0");
  git(src, "switch", "-q", "-c", "pr");
  commit(src, "skill.md", "hand edit\n", "P");
  git(src, "switch", "-q", "base");
  const moved = commit(src, "a.txt", "1\n", "B1");
  git(src, "merge", "-q", "--no-ff", "-m", "M", "pr");
  const env = { BASE_SHA: moved };

  // Full history: the merge base is the moved base.
  const full = join(dir, "full");
  git(dir, "clone", "-q", "--no-hardlinks", src, full);
  assert.equal(resolvePrDiffBase({ env, cwd: full })?.sha, moved);

  // Depth 1 plus the base commit fetched alone (what a shallow Merge integrity would hold).
  const shallow = join(dir, "shallow");
  git(dir, "clone", "-q", "--depth=1", `file://${src}`, shallow);
  git(shallow, "fetch", "-q", "--depth=1", "origin", moved);
  assert.ok(git(shallow, "cat-file", "-t", moved), "the base commit is present");
  assert.equal(resolvePrDiffBase({ env, cwd: shallow }), null, "no merge base: the gate skips");
});

test("Merge integrity keeps the full clone on every event but an omni-queue candidate", () => {
  // Pull requests, pushes and dispatches keep fetch-depth 0, so the gate resolves its base there.
  // A candidate checks out at depth 1 and does not run the gate: ci.yml Lint runs the same
  // command on every candidate push with the complete history of the candidate and of its base
  // branch (the step right after its depth-1 checkout; tests/unit/build/ci-checkout-depth.test.mjs
  // runs it), so the SKIP above never stands alone.
  const job = workflow("quality.yml").jobs["merge-integrity"];
  const checkout = job.steps.find((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.equal(
    checkout.with["fetch-depth"],
    "${{ startsWith(github.ref, 'refs/heads/omni-queue/') && 1 || 0 }}"
  );
  const skills = job.steps.find((s) => s.run === "npm run check:agent-skills-sync");
  assert.equal(skills.if, "${{ !startsWith(github.ref, 'refs/heads/omni-queue/') }}");
  const lint = workflow("ci.yml").jobs.lint;
  const lintCheckout = lint.steps.findIndex((s) =>
    String(s.uses ?? "").startsWith("actions/checkout@")
  );
  const lintFetch = lint.steps[lintCheckout + 1];
  assert.equal(lintFetch.name, "Checkout history (tested commit and base branch)");
  assert.equal(lintFetch.if, undefined, "on candidates too");
  assert.match(lintFetch.run, /git fetch --no-tags --unshallow origin "\$\{refspecs\[@\]\}"/);
  const lintSkills = lint.steps.findIndex((s) => s.run === "npm run check:agent-skills-sync");
  assert.ok(lintSkills > lintCheckout + 1, "Lint runs the generated-skills gate, after the fetch");
  assert.doesNotMatch(String(lint.steps[lintSkills].if ?? ""), /omni-queue/, "on candidates too");
});

test("Package Artifact's provenance ref cannot move, so it needs no history", () => {
  // The 50-commit fetch existed for a branch that moved after the run started (a false red on
  // workflow_dispatch at depth 1). The ref is now the stamped commit itself, which cannot move:
  // at most that one commit is fetched (a pull request's head), never a branch's history.
  const job = workflow("ci.yml").jobs["package-artifact"];
  const stamp = job.steps.find((s) => String(s.run ?? "").includes("write-build-sha.mjs"));
  const step = job.steps.find((s) => s.id === "provenance-ref");
  assert.equal(step.env.STAMPED_SHA, stamp.env.OMNIROUTE_BUILD_SHA);
  assert.match(step.run, /echo "ref=\$STAMPED_SHA"/);
  const fetches = step.run.split("\n").filter((line) => /git fetch\s+-/.test(line));
  assert.ok(fetches.length > 0);
  for (const line of fetches)
    assert.match(line, /git fetch --no-tags --depth=1 origin "\$STAMPED_SHA"/);
});
