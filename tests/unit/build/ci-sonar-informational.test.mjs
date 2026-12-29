// SonarQube is informational (owner decision, 2026-11-29): it still runs on pull requests and
// reports its check, but nothing that gates a merge waits for it or requires it. The PR coverage
// comment is the same kind of job. Both are independent advisories of the ci admission profile.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";

const ROOT = new URL("../../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, ROOT), "utf8");
const ci = load(read(".github/workflows/ci.yml"));
const policy = JSON.parse(read("config/quality/admission-policy.json"));
const queue = JSON.parse(read("config/merge-queue/config.json"));
const INFORMATIONAL = { sonarqube: "SonarQube", "coverage-pr-comment": "PR Coverage Comment" };

test("Gate / CI waits for neither job, on any event", () => {
  const needs = [ci.jobs["admission-verdict"].needs].flat();
  for (const id of Object.keys(INFORMATIONAL)) {
    // needs is static: the same list holds on a pull request, a push and a queue candidate.
    assert.ok(!needs.includes(id), `admission-verdict needs ${id}`);
    assert.ok(policy.profiles.ci.independentAdvisories[id]?.trim(), `${id}: independent advisory`);
    assert.equal(policy.profiles.ci.jobs[id], undefined, `${id}: not an admission job`);
  }
});

test("both jobs still run and report, and only the dashboard reads them", () => {
  const sonar = ci.jobs.sonarqube;
  assert.equal(sonar.name, INFORMATIONAL.sonarqube);
  assert.deepEqual(sonar.needs, ["test-coverage", "test-vitest"]);
  assert.match(sonar.if, /vars\.SONARQUBE_ENABLED == 'true'/, "still opt-in by the same variable");
  assert.ok(
    sonar.steps.some((s) => String(s.uses ?? "").startsWith("SonarSource/sonarqube-scan-action@")),
    "the scan step is still there"
  );
  assert.equal(sonar["continue-on-error"], undefined, "its check reports its real result");
  assert.equal(ci.jobs["coverage-pr-comment"].name, INFORMATIONAL["coverage-pr-comment"]);
  for (const id of Object.keys(INFORMATIONAL)) {
    const dependents = Object.keys(ci.jobs).filter((job) =>
      [ci.jobs[job].needs].flat().includes(id)
    );
    assert.deepEqual(dependents, ["ci-summary"], id);
  }
});

test("no merge rule requires either check", () => {
  const rulesets = ["ruleset.release.json", "ruleset.queue-refs.json"].map((f) =>
    read(`config/merge-queue/${f}`)
  );
  for (const name of Object.values(INFORMATIONAL)) {
    assert.ok(!queue.requiredChecks.includes(name), `requiredChecks: ${name}`);
    assert.ok(!(queue.prChecksRequired ?? []).includes(name), `prChecksRequired: ${name}`);
    for (const ruleset of rulesets) assert.ok(!ruleset.includes(`"${name}"`), name);
  }
});
