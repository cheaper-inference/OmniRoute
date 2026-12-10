// SonarQube and the PR coverage comment are independent advisories of the CI admission profile.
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
const MAIN_PUSH = "github.event_name == 'push' && github.ref == 'refs/heads/main'";
const SONAR_EVENT = `(github.event_name == 'pull_request' || (${MAIN_PUSH}))`;
const expression = (condition) => `\${{ ${condition} }}`;

test("SonarQube receives service credentials only on pull requests and pushes to main", () => {
  for (const name of ["SONAR_TOKEN", "SONAR_HOST_URL"]) {
    assert.equal(
      ci.jobs.sonarqube.env[name],
      expression(`${SONAR_EVENT} && secrets.${name} || ''`)
    );
  }
});

test("SonarQube prepares and scans both supported events when both credentials are available", () => {
  const stepCondition = expression(
    `${SONAR_EVENT} && env.SONAR_TOKEN != '' && env.SONAR_HOST_URL != ''`
  );
  for (const name of [
    "Require coverage/lcov.info for the scan",
    "Read project version",
    "SonarQube Scan",
  ]) {
    assert.equal(
      ci.jobs.sonarqube.steps.find((step) => step.name === name)?.if,
      stepCondition,
      name
    );
  }
});

test("SonarQube explains a skip on other events or when either credential is missing", () => {
  const skip = ci.jobs.sonarqube.steps.find((step) => step.name === "Explain SonarQube skip");
  assert.equal(
    skip.if,
    expression(`!${SONAR_EVENT} || env.SONAR_TOKEN == '' || env.SONAR_HOST_URL == ''`)
  );
});

test("the SonarQube scan and its prerequisites can fail without failing CI only on main pushes", () => {
  assert.equal(ci.jobs.sonarqube["continue-on-error"], expression(MAIN_PUSH));
});

test("SonarQube skips both queue candidate refs and pull requests from queue branches", () => {
  assert.match(ci.jobs.sonarqube.if, /&& !startsWith\(github\.ref, 'refs\/heads\/omni-queue\/'\)/);
  assert.match(ci.jobs.sonarqube.if, /&& !startsWith\(github\.head_ref, 'omni-queue\/'\)/);
});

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
  assert.equal(sonar.needs, "test-coverage");
  assert.match(sonar.if, /vars\.SONARQUBE_ENABLED == 'true'/, "still opt-in by the same variable");
  assert.ok(
    sonar.steps.some((s) => String(s.uses ?? "").startsWith("SonarSource/sonarqube-scan-action@")),
    "the scan step is still there"
  );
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
