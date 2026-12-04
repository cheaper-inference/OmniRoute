// SonarQube is informational (owner decision, 2026-11-29): it still runs on pull requests and
// reports its check, but nothing that gates a merge waits for it or requires it. The PR coverage
// comment is the same kind of job. Both are independent advisories of the ci admission profile.
// Since 2026-12-04 (owner decision) the CI Dashboard does not wait for SonarQube either: the scan
// starts after Coverage and runs for about 25 minutes, which held the dashboard that long after
// Gate / CI had already reported.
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
const SONAR_IF =
  "${{ vars.SONARQUBE_ENABLED == 'true' && !cancelled() && needs.test-coverage.result == 'success' && !startsWith(github.ref, 'refs/heads/omni-queue/') && !startsWith(github.head_ref, 'omni-queue/') }}";
const dependentsOf = (id) =>
  Object.keys(ci.jobs).filter((job) => [ci.jobs[job].needs].flat().includes(id));

test("Gate / CI waits for neither job, on any event", () => {
  const needs = [ci.jobs["admission-verdict"].needs].flat();
  for (const id of Object.keys(INFORMATIONAL)) {
    // needs is static: the same list holds on a pull request, a push and a queue candidate.
    assert.ok(!needs.includes(id), `admission-verdict needs ${id}`);
    assert.ok(policy.profiles.ci.independentAdvisories[id]?.trim(), `${id}: independent advisory`);
    assert.equal(policy.profiles.ci.jobs[id], undefined, `${id}: not an admission job`);
  }
});

test("both jobs still run and report, and no job waits for SonarQube", () => {
  const sonar = ci.jobs.sonarqube;
  assert.equal(sonar.name, INFORMATIONAL.sonarqube);
  assert.equal(sonar.needs, "test-coverage");
  assert.equal(sonar.if, SONAR_IF, "still opt-in by the same variable, under the same condition");
  assert.ok(
    sonar.steps.some((s) => String(s.uses ?? "").startsWith("SonarSource/sonarqube-scan-action@")),
    "the scan step is still there"
  );
  assert.equal(sonar["continue-on-error"], undefined, "its check reports its real result");
  assert.equal(ci.jobs["coverage-pr-comment"].name, INFORMATIONAL["coverage-pr-comment"]);
  assert.deepEqual(dependentsOf("sonarqube"), []);
  assert.deepEqual(dependentsOf("coverage-pr-comment"), ["ci-summary"]);
});

test("the CI Dashboard finishes without SonarQube and says where its result is", () => {
  const dashboard = ci.jobs["ci-summary"];
  assert.equal(dashboard.name, "CI Dashboard");
  assert.ok(!dashboard.needs.includes("sonarqube"), "the dashboard waits for sonarqube");
  // A result read from a job outside `needs` is an empty string, shown as UNKNOWN.
  assert.doesNotMatch(JSON.stringify(dashboard), /needs\.sonarqube/);
  const rows = dashboard.steps
    .find((step) => step.name === "Generate dashboard")
    .run.split("\n")
    .filter((line) => line.includes("| SonarQube"));
  assert.equal(rows.length, 1, "one SonarQube row in the dashboard table");
  assert.doesNotMatch(rows[0], /\$\(status /, "the row is fixed text, not a job result");
  assert.match(rows[0], /its own check/);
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
