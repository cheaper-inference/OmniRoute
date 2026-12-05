// Static pre-flight of a merge candidate (ci.yml → candidate-preflight, C5 of the omni-queue
// upgrade plan). Pinned here:
//   1. the job runs on the full matrix only (the admission condition full-code, the same `if` as
//      Package Artifact), from a depth-1 checkout, on a hosted runner, with a short limit;
//   2. Gate / CI requires it and the queue classifies its failure at once (deterministicChecks);
//   3. it never cancels and never runs a test, and every gate it runs also runs in Lint;
//   4. the gates step, EXECUTED with a fake npm, runs every gate even after a failure, fails with
//      exit 1 and writes an error annotation naming the gate and the file the output points at.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";

const ROOT = new URL("../../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, ROOT), "utf8");
const ci = load(read(".github/workflows/ci.yml"));
const policy = JSON.parse(read("config/quality/admission-policy.json"));
const queueConfig = JSON.parse(read("config/merge-queue/config.json"));

const JOB_ID = "candidate-preflight";
const job = ci.jobs[JOB_ID];
const GATES_STEP = "Pre-flight gates (static, non-fail-fast)";
const gatesStep = () => job.steps.find((s) => s.name === GATES_STEP);
const gateList = () => {
  const match = /^\s*gates=\(([^)]*)\)$/m.exec(gatesStep().run);
  assert.ok(match, "gates=(...) list");
  return match[1].trim().split(/\s+/);
};

test("the pre-flight job runs on the full matrix only, shallow and short", () => {
  assert.ok(job, `ci.yml must define ${JOB_ID}`);
  assert.equal(job.name, "Candidate Pre-flight (static)");
  assert.deepEqual([job.needs].flat(), ["changes"]);
  // full-code: the same condition as Package Artifact, so a skip is never "required skipped".
  // Package Artifact also stays off an omni-queue preflight ref; this job is one of the three
  // that run there (tests/unit/merge-queue/workflows.test.mjs).
  const fullCode =
    "github.event_name != 'pull_request' || needs.changes.outputs.queueCandidate == 'true'";
  assert.equal(job.if, `\${{ ${fullCode} }}`);
  assert.equal(
    ci.jobs["package-artifact"].if,
    `\${{ needs.changes.outputs.preflight != 'true' && (${fullCode}) }}`
  );
  assert.equal(job["runs-on"], "ubuntu-latest", "candidates contain fork code: hosted only");
  assert.ok(job["timeout-minutes"] <= 15, "a short limit");
  const checkout = job.steps.find((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.equal(checkout.with["fetch-depth"], 1);
  assert.equal(checkout.with["persist-credentials"], false);
});

test("Gate / CI requires it and the queue classifies its failure at once", () => {
  const verdict = ci.jobs["admission-verdict"];
  assert.ok([verdict.needs].flat().includes(JOB_ID), "admission-verdict needs it");
  const rule = policy.profiles.ci.jobs[JOB_ID];
  assert.deepEqual(
    { when: rule?.when, disposition: rule?.disposition },
    { when: "full-code", disposition: "required" }
  );
  assert.ok(queueConfig.deterministicChecks.includes(job.name), "listed in deterministicChecks");
  assert.ok(!queueConfig.advisoryChecks.includes(job.name), "never advisory");
});

test("it never cancels, never runs a test, and every gate also runs in Lint", () => {
  for (const step of job.steps) {
    assert.equal(step["continue-on-error"], undefined, step.name ?? step.uses);
    assert.doesNotMatch(String(step.run ?? ""), /\bcancel\b/, "a cancel reads as infrastructure");
    assert.doesNotMatch(String(step.run ?? ""), /--test\b|vitest|playwright|npm (run )?test\b/);
  }
  assert.equal(job["continue-on-error"], undefined);
  const lintRuns = ci.jobs.lint.steps.map((s) => String(s.run ?? "")).join("\n");
  const gates = gateList();
  assert.ok(gates.length >= 3, gates.join(" "));
  for (const gate of gates) {
    assert.ok(lintRuns.includes(`npm run ${gate}`), `${gate} also runs in Lint`);
  }
});

// Like the real npm: without --silent it prints the "> pkg@version script" banner, whose second
// line names a config file of the checkout (tsconfig.typecheck-core.json is created below).
const FAKE_NPM = `#!/usr/bin/env bash
silent=0
for arg in "$@"; do [ "$arg" = "--silent" ] && silent=1; done
gate="\${@: -1}"
printf '%s\\n' "$gate" >> "$FAKE_NPM_LOG"
if [ "$silent" -eq 0 ]; then
  printf '\\n> omniroute@3.8.55 %s\\n> tsc --pretty false -p tsconfig.typecheck-core.json\\n\\n' "$gate"
fi
if [ "$gate" = "\${FAKE_FAIL:-}" ]; then printf '%s\\n' "$FAKE_OUT"; exit 2; fi
echo ok
`;

function runGates(t, env) {
  const dir = mkdtempSync(join(tmpdir(), "candidate-preflight-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const bin = join(dir, "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "npm"), FAKE_NPM);
  chmodSync(join(bin, "npm"), 0o755);
  mkdirSync(join(dir, "src", "lib"), { recursive: true });
  writeFileSync(join(dir, "src", "lib", "broken.ts"), "export {};\n");
  writeFileSync(join(dir, "tsconfig.typecheck-core.json"), "{}\n");
  const files = { FAKE_NPM_LOG: join(dir, "npm-log"), GITHUB_STEP_SUMMARY: join(dir, "summary") };
  writeFileSync(files.FAKE_NPM_LOG, "");
  writeFileSync(files.GITHUB_STEP_SUMMARY, "");
  writeFileSync(join(dir, "step.sh"), gatesStep().run);
  const res = spawnSync("bash", ["--noprofile", "--norc", "-e", "-o", "pipefail", "step.sh"], {
    cwd: dir,
    encoding: "utf8",
    env: { PATH: `${bin}:${process.env.PATH}`, ...files, ...env },
  });
  return {
    code: res.status,
    stdout: res.stdout,
    stderr: res.stderr,
    calls: readFileSync(files.FAKE_NPM_LOG, "utf8").split("\n").filter(Boolean),
    summary: readFileSync(files.GITHUB_STEP_SUMMARY, "utf8"),
  };
}

test("green: every gate runs and the step passes", (t) => {
  const res = runGates(t, {});
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(res.calls, gateList());
  assert.doesNotMatch(res.stdout, /::error/);
  assert.match(res.summary, /gate\(s\) green/);
});

test("red: the failed gate is annotated with its file, and the later gates still run", (t) => {
  const [first] = gateList();
  const res = runGates(t, {
    FAKE_FAIL: first,
    FAKE_OUT: "src/lib/broken.ts(3,7): error TS2304: Cannot find name 'x'.",
  });
  assert.equal(res.code, 1, "failure, never a cancel");
  assert.deepEqual(res.calls, gateList(), "non-fail-fast");
  assert.match(
    res.stdout,
    new RegExp(
      `^::error file=src/lib/broken\\.ts,title=Pre-flight: ${first}::${first} failed \\(exit 2\\)`,
      "m"
    )
  );
  assert.match(res.stdout, /error TS2304/);
  assert.match(res.summary, new RegExp(`1 gate\\(s\\) failed: ${first}`));
});

test("red without a file of the checkout: the annotation still names the gate", (t) => {
  const gate = gateList().at(-1);
  const res = runGates(t, {
    FAKE_FAIL: gate,
    FAKE_OUT: "duplicate migration number in nowhere/x.sql",
  });
  assert.equal(res.code, 1);
  assert.match(res.stdout, new RegExp(`^::error title=Pre-flight: ${gate}::${gate} failed`, "m"));
  assert.doesNotMatch(res.stdout, /::error file=/);
});

// The real failure lines of two gates (independent review, 2026-11-29): neither carries an
// English keyword, and under `bash -e -o pipefail` a failing grep in an assignment used to end
// the step there, with no annotation and the later gates never run.
for (const [gate, out] of [
  ["check:migration-numbering", "✗ prefixo de versão duplicado 241"],
  ["check:known-symbols", "[known-symbols] 2 símbolo(s) falharam"],
  ["check:known-symbols", "something unexpected happened"],
]) {
  test(`red with the real output of ${gate} (${out}): annotated, and the loop goes on`, (t) => {
    const res = runGates(t, { FAKE_FAIL: gate, FAKE_OUT: out });
    assert.equal(res.code, 1, res.stderr);
    assert.deepEqual(res.calls, gateList(), "every gate still runs");
    const line = res.stdout.split("\n").find((l) => l.startsWith("::error"));
    assert.ok(line, res.stdout);
    assert.match(line, new RegExp(`title=Pre-flight: ${gate}::${gate} failed \\(exit 2\\): `));
    assert.ok(line.endsWith(out), line);
    assert.match(res.summary, new RegExp(`1 gate\\(s\\) failed: ${gate}`));
  });
}

test("the annotation points at the failing source file, not at the npm banner's config", (t) => {
  const res = runGates(t, {
    FAKE_FAIL: "typecheck:core",
    FAKE_OUT: "src/lib/broken.ts(84,14): error TS2339: Property 'x' does not exist.",
  });
  assert.equal(res.code, 1, res.stderr);
  assert.match(
    res.stdout,
    /^::error file=src\/lib\/broken\.ts,title=Pre-flight: typecheck:core::/m
  );
  assert.doesNotMatch(res.stdout, /file=tsconfig/);
  assert.match(gatesStep().run, /npm run --silent "\$g"/);
});

test("the generated-skills gate is not in the pre-flight: on depth 1 it can only skip", () => {
  assert.ok(!gateList().includes("check:agent-skills-sync"));
  const lintRuns = ci.jobs.lint.steps.map((s) => String(s.run ?? "")).join("\n");
  assert.ok(lintRuns.includes("npm run check:agent-skills-sync"), "it stays in Lint");
});

test("the pre-flight installs with the Bun gate profile, because check:known-symbols runs on Bun", () => {
  // Without the lockfile Bun binary (placed by its postinstall), check:known-symbols fails with
  // "Bun's postinstall script was not run" on every candidate (b155, 30/11).
  const install = job.steps.find((s) => s.uses === "./.github/actions/npm-ci-retry");
  assert.ok(install, "the pre-flight installs through npm-ci-retry");
  if (gateList().includes("check:known-symbols")) {
    assert.equal(install.with?.["install-scripts-profile"], "ci-bun-gates");
  }
});
