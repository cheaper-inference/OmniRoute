import assert from "node:assert/strict";
import { spawnSync, execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { load as loadYaml } from "js-yaml";
import { evaluateAdmission } from "../../../scripts/quality/admission-verdict.mjs";

// 2026-11-29 → 2026-12-06: a lockfile whose install-script packages differed from
// config/quality/npm-install-scripts.json failed all 16 unit shards in prepare-unit-storage, after
// their npm ci (192 shard jobs, 12 PR runs, ~493 runner minutes). The policy check now runs once,
// in a light job the shard matrix waits for.

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const workflow = loadYaml(readFileSync(join(ROOT, ".github/workflows/ci.yml"), "utf8"));
const policy = JSON.parse(readFileSync(join(ROOT, "config/quality/admission-policy.json"), "utf8"));
const JOB = "install-scripts-policy";
const job = workflow.jobs[JOB];

test("the install-scripts policy job is light: checkout, node and the checker, no install", () => {
  assert.ok(job, `ci.yml must define ${JOB}`);
  assert.equal(job.name, "Install-scripts policy");
  assert.deepEqual([job.needs].flat(), ["changes"]);
  const text = JSON.stringify(job.steps);
  assert.ok(text.includes("node scripts/check/check-install-scripts.mjs"));
  for (const heavy of [
    "npm ci",
    "npm-ci-retry",
    "prepare-unit-storage",
    "prepare-install-scripts",
  ]) {
    assert.ok(!text.includes(heavy), `${JOB} must not run ${heavy}`);
  }
  assert.ok(job["timeout-minutes"] <= 5);
});

test("the unit shard matrix waits for the policy job and shares its condition", () => {
  const unit = workflow.jobs["test-unit"];
  const needs = [unit.needs].flat();
  assert.ok(
    needs.includes("changes") && needs.includes(JOB),
    "test-unit needs changes and the policy job"
  );
  // Same `if`: on a pull request without code both are skipped, and test-unit never runs alone
  // after a skipped policy check.
  assert.equal(String(job.if).trim(), String(unit.if).trim());
  // The shards still run the full install path; the light job only moves the rejection earlier.
  assert.ok(JSON.stringify(unit.steps).includes("./.github/actions/prepare-unit-storage"));
});

test("Gate / CI lists the policy job and the admission policy maps it like test-unit", () => {
  assert.ok([workflow.jobs["admission-verdict"].needs].flat().includes(JOB));
  const rule = policy.profiles.ci.jobs[JOB];
  assert.equal(rule.when, "code");
  assert.equal(rule.disposition, "required");
  assert.deepEqual(rule.domains, policy.profiles.ci.jobs["test-unit"].domains);
});

const context = {
  event: "pull_request",
  sha: "a".repeat(40),
  runId: "1",
  runAttempt: "1",
  draft: false,
};
function needsWith(outputs, patch) {
  const needs = Object.fromEntries(
    Object.keys(policy.profiles.ci.jobs).map((id) => [
      id,
      {
        result: "success",
        ...(id === "changes" ? { outputs: { e2eSurface: "false", ...outputs } } : {}),
      },
    ])
  );
  for (const [id, result] of Object.entries(patch)) needs[id].result = result;
  return needs;
}
const errorsAbout = (needs) =>
  evaluateAdmission(policy, "ci", context, needs).errors.filter((e) => e.startsWith(`${JOB}:`));

test("a pull request without code skips the policy job and Gate / CI accepts the skip", () => {
  const docsOnly = {
    code: "false",
    docs: "true",
    i18n: "false",
    workflow: "false",
    testsOnly: "false",
  };
  assert.deepEqual(
    errorsAbout(needsWith(docsOnly, { [JOB]: "skipped", "test-unit": "skipped" })),
    []
  );
  // Not applicable is not a free pass for a broken run: a failure still reaches the gate.
  assert.deepEqual(errorsAbout(needsWith(docsOnly, { [JOB]: "failure" })), [
    `${JOB}: non-applicable job reported failure`,
  ]);
});

test("a pull request with code needs the policy job green", () => {
  const code = {
    code: "true",
    docs: "false",
    i18n: "false",
    workflow: "false",
    testsOnly: "false",
  };
  assert.deepEqual(errorsAbout(needsWith(code, {})), []);
  for (const result of ["failure", "skipped", "cancelled"]) {
    assert.deepEqual(errorsAbout(needsWith(code, { [JOB]: result, "test-unit": "skipped" })), [
      `${JOB}: required result is ${result}`,
    ]);
  }
});

test("the job's command fails on an install-script package outside the reviewed list", () => {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-install-scripts-policy-"));
  try {
    for (const rel of [
      "scripts/check/check-install-scripts.mjs",
      "scripts/lib/is-main-module.mjs",
      "config/quality/npm-install-scripts.json",
      "package-lock.json",
    ]) {
      mkdirSync(join(dir, dirname(rel)), { recursive: true });
      cpSync(join(ROOT, rel), join(dir, rel));
    }
    const lockPolicy = JSON.parse(
      readFileSync(join(dir, "config/quality/npm-install-scripts.json"), "utf8")
    );
    lockPolicy.lockfiles = { "package-lock.json": lockPolicy.lockfiles["package-lock.json"] };
    writeFileSync(join(dir, "config/quality/npm-install-scripts.json"), JSON.stringify(lockPolicy));
    const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: "ignore" });
    git("init", "--quiet");
    git("add", "-A");
    const runChecker = () =>
      spawnSync(process.execPath, ["scripts/check/check-install-scripts.mjs"], {
        cwd: dir,
        encoding: "utf8",
      });

    assert.equal(runChecker().status, 0, "the reviewed lockfile passes");

    const lock = JSON.parse(readFileSync(join(dir, "package-lock.json"), "utf8"));
    const entry = lock.packages["node_modules/better-sqlite3"];
    assert.ok(entry?.hasInstallScript, "better-sqlite3 is a reviewed install-script package");
    entry.version = "999.0.0";
    writeFileSync(join(dir, "package-lock.json"), JSON.stringify(lock));
    const red = runChecker();
    assert.equal(red.status, 1);
    assert.match(red.stderr, /node_modules\/better-sqlite3@999\.0\.0: version changed/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
