/**
 * G0 guard — every ratchet and security gate a PR→release/** change needs keeps a blocking
 * site, and (C7, 2026-11-29) runs in ONE workflow only.
 *
 * Why G0: the god-file refactor (trilho 3.8.50→3.9.0) happens almost entirely in PRs targeting
 * release/**. Before G0, those PRs skipped the CodeQL ratchet, the quality-ratchet engine, and
 * every security scanner — exactly the net the refactor needs. Five of the 13 root causes
 * reconciled on 2026-07-24 were real production regressions shipped through green per-PR CI.
 *
 * Why C7: since #14420 (2026-10-01) ci.yml runs on pull requests to release/** too, so the copies
 * quality.yml carried (28 gates in the fast-gates loop and a second full ESLint walk in
 * lint-guard) judged the same commit twice. Each gate now has one site: the ci.yml job below,
 * read by Gate / CI; the gates no ci.yml job runs stay in fast-gates, read by Gate / Quality.
 *
 * This test pins MEMBERSHIP, not order: removing a gate (or moving it to a job that does not run
 * on code PRs, or back into both workflows) must be a conscious decision that edits this file in
 * the same PR, with the reason in the diff.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (file: string) =>
  fs.readFileSync(path.join(repoRoot, ".github/workflows", file), "utf-8");
const quality = read("quality.yml");
const ci = read("ci.yml");

/** Extract one top-level job block from a workflow (2-space indented key). */
function jobBlock(workflow: string, job: string, file = "quality.yml"): string {
  const m = new RegExp(`^ {2}${job}:\\s*$`, "m").exec(workflow);
  assert.ok(m, `${file} must define job "${job}"`);
  const rest = workflow.slice(m.index + m[0].length);
  const next = /^ {2}[A-Za-z0-9_-]+:\s*$/m.exec(rest);
  return next ? rest.slice(0, next.index) : rest;
}

/** The gate names of the fast-gates loop arrays (gates=(…), new_code_gates=(…)). */
function loopGates(block: string): Set<string> {
  return new Set(
    [...block.matchAll(/(?:^|\n)\s*(?:gates|new_code_gates)=\(([\s\S]*?)\n\s*\)/g)].flatMap(
      (match) =>
        match[1]
          .replace(/#[^\n]*/g, "")
          .trim()
          .split(/\s+/)
          .filter(Boolean)
    )
  );
}

// gate → [ci.yml job, the command line that runs it there].
const MOVED_TO_CI: Record<string, [string, RegExp]> = {
  "provider-consistency": ["lint", /- run: npm run check:provider-consistency$/m],
  "provider-asset-provenance": ["lint", /- run: npm run check:provider-asset-provenance$/m],
  "fetch-targets": ["lint", /- run: npm run check:fetch-targets$/m],
  deps: ["lint", /- run: npm run check:deps$/m],
  "file-size": ["lint", /- run: npm run check:file-size$/m],
  "error-helper": ["lint", /- run: npm run check:error-helper$/m],
  "migration-numbering": ["lint", /run: npm run check:migration-numbering$/m],
  "public-creds": ["lint", /- run: npm run check:public-creds$/m],
  "db-rules": ["lint", /- run: npm run check:db-rules$/m],
  "known-symbols": ["lint", /- run: npm run check:known-symbols$/m],
  "route-guard-membership": ["lint", /- run: npm run check:route-guard-membership$/m],
  "test-discovery": ["lint", /- run: npm run check:test-discovery$/m],
  "any-budget:t11": ["lint", /- run: npm run check:any-budget:t11$/m],
  "model-lifecycle": ["lint", /- run: npm run check:model-lifecycle$/m],
  lockfile: ["lint", /- run: npm run check:lockfile$/m],
  "ai-attribution": ["lint", /run: npm run check:ai-attribution$/m],
  cycles: ["lint", /- run: npm run check:cycles:ratchet$/m],
  boundary: ["lint", /npm run check:boundary:ratchet -- --base-ref "\$PR_BASE_SHA"$/m],
  "typecheck:core": ["lint", /- run: npm run typecheck:core$/m],
  "dashboard-typecheck": ["lint", /- run: npm run check:dashboard-typecheck$/m],
  "build-typecheck": ["lint", /- run: npm run check:build-typecheck$/m],
  duplication: ["quality-gate", /run: npm run check:duplication$/m],
  "type-coverage": ["quality-gate", /run: npm run check:type-coverage$/m],
  "compression-budget": ["quality-gate", /run: npm run check:compression-budget$/m],
  secrets: ["quality-extended", /run: npm run check:secrets -- --ratchet$/m],
  "vuln-ratchet": ["quality-extended", /run: npm run check:vuln-ratchet -- --ratchet$/m],
  workflows: ["quality-extended", /run: npm run check:workflows -- --ratchet$/m],
  "openapi-breaking": ["quality-extended", /run: npm run check:openapi-breaking -- --ratchet$/m],
};

test("ci.yml runs on the pull requests quality.yml guards, so one site per gate is enough", () => {
  for (const [file, text] of [
    ["ci.yml", ci],
    ["quality.yml", quality],
  ]) {
    assert.match(
      text,
      /pull_request:\s*\n\s*branches: \[main, "release\/\*\*"\]/,
      `${file} runs on pull requests to main and release/**`
    );
    assert.match(text, /branches: \[main, "omni-queue\/\*\*"\]/, `${file} runs on candidates`);
  }
  // The three ci.yml jobs run on every code change (drafts aside), like fast-gates.
  for (const job of ["lint", "quality-gate", "quality-extended"]) {
    assert.match(jobBlock(ci, job, "ci.yml"), /needs\.changes\.outputs\.code == 'true'/, job);
  }
});

test("each gate quality.yml shared with ci.yml runs in its ci.yml job only", () => {
  const fast = loopGates(jobBlock(quality, "fast-gates"));
  assert.ok(fast.size > 0, "the fast-gates loop arrays are parsed");
  for (const [gate, [job, line]] of Object.entries(MOVED_TO_CI)) {
    assert.match(jobBlock(ci, job, "ci.yml"), line, `ci.yml ${job} must run ${gate}`);
    assert.ok(!fast.has(gate), `${gate} must not run again in quality.yml fast-gates`);
  }
  // The three typechecks were literal steps of the loop, not array entries.
  for (const needle of ["typecheck:core", "check:dashboard-typecheck", "check:build-typecheck"]) {
    assert.ok(!jobBlock(quality, "fast-gates").includes(needle), `${needle} once, in ci.yml`);
  }
  // A plain `cycles` entry would run check-cycles.mjs without --ratchet, which exits 1 on ANY
  // cycle (#15306): neither loop array may carry it.
  assert.ok(!fast.has("cycles"));
});

test("the gates only quality.yml runs stay in fast-gates", () => {
  const block = jobBlock(quality, "fast-gates");
  const fast = loopGates(block);
  for (const gate of [
    "test-runner-api",
    "mutation-test-coverage",
    "build-scope",
    "pack-policy",
    "open-sse-typecheck",
  ]) {
    assert.ok(fast.has(gate), `fast-gates must run "${gate}"`);
    assert.ok(!ci.includes(`check:${gate}`), `${gate} is not a ci.yml gate`);
  }
  assert.match(block, /npm run "check:\$g"/);
});

test("lint-guard's ESLint verdict and ratchet engine run once, in ci.yml Lint and Quality Ratchet", () => {
  assert.doesNotMatch(quality, /^ {2}lint-guard:\s*$/m, "quality.yml has no second ESLint job");
  assert.doesNotMatch(quality, /lint:json|eslint \./, "quality.yml runs no ESLint walk");
  // The no-new-warnings verdict: one ESLint walk with --max-warnings 0 and the 8 GB heap the
  // cold full lint needs (2026-08-30: killed without output on a 7 GB runner).
  const lint = jobBlock(ci, "lint", "ci.yml");
  assert.match(
    lint,
    /run: npm run lint:json -- --max-warnings 0\n\s+env:\n\s+NODE_OPTIONS: --max-old-space-size=8192/
  );
  // collect → ratchet → require-tighten → codeql on that same report.
  const gate = jobBlock(ci, "quality-gate", "ci.yml");
  for (const needle of [
    "name: eslint-results",
    "npm run quality:collect",
    "check-quality-ratchet.mjs --allow-missing",
    "--require-tighten",
    "npm run check:codeql-ratchet",
  ]) {
    assert.ok(gate.includes(needle), `quality-gate must run "${needle}"`);
  }
  // The CodeQL ratchet reads open code-scanning alerts; without this permission
  // the API call 403s and the gate silently self-skips forever.
  assert.match(gate, /security-events:\s*read/, "quality-gate needs security-events: read");
});

test("the complexity ratchet stays on the release rail (G0's written validation criterion)", () => {
  // New-code mode (--base-ref) in fast-gates: blocks what the PR added in the files it touched, a
  // verdict the global ratchet in ci.yml Quality Ratchet does not give. Both stay.
  const fast = loopGates(jobBlock(quality, "fast-gates"));
  assert.ok(fast.has("complexity-ratchets"), "a complexity regression in a PR must be blocked");
  assert.ok(fast.has("dead-code"));
  assert.match(jobBlock(ci, "quality-gate", "ci.yml"), /run: npm run check:complexity-ratchets$/m);
  assert.match(
    jobBlock(quality, "fast-gates"),
    /run_gate npm run "check:\$g" -- --base-ref "\$PR_BASE_SHA"/
  );
});

test("the TS7 shadow and zero-new-diagnostics ratchet use one pinned compiler and core scope", () => {
  const block = jobBlock(quality, "fast-gates");
  assert.match(block, /typescript@7\.0\.2/, "TS7 diagnostics must use the reviewed compiler");
  // The ratchet is folded into the non-fail-fast aggregation step (#8542 — a
  // separate blocking step would let an earlier red gate mask it), so its base
  // ref arrives via that step's PR_BASE_SHA env binding.
  assert.match(
    block,
    /PR_BASE_SHA:\s*\$\{\{ github\.event\.pull_request\.base\.sha \|\| needs\.changes\.outputs\.candidateBase \}\}/,
    "the ratchet must compare against the exact pull-request (or omni-queue candidate) base commit"
  );
  assert.match(
    block,
    /check:ts7-diagnostics-ratchet -- --base-ref "\$PR_BASE_SHA"/,
    "the ratchet invocation must consume the pull-request base sha"
  );
  assert.ok(
    block.includes("tsconfig.typecheck-core.json"),
    "the advisory shadow must use the same core scope as the blocking ratchet"
  );
});

test("the fast-gates job stays pinned to hosted runners", () => {
  // Complements tests/unit/vps-runner-variable-scope.test.ts: the fast-gates job
  // may not pick up a USE_VPS_RUNNER switch (setup-node measured 20m06s on .113 vs 16s hosted).
  const runsOn = /^ {4}runs-on:\s*(.+)$/m.exec(jobBlock(quality, "fast-gates"));
  assert.ok(runsOn, "fast-gates must declare runs-on");
  assert.equal(runsOn[1].trim(), "ubuntu-latest", "fast-gates must stay pinned to ubuntu-latest");
});
