// SonarQube and the PR coverage comment are independent advisories of the CI admission profile.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { parse, VisitorKeys } from "espree";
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
const LCOV_STEP = "Require coverage/lcov.info for the scan";

function sonarRuns(condition, github) {
  const context = {
    github,
    vars: { SONARQUBE_ENABLED: "true" },
    needs: { "test-coverage": { result: "success" } },
  };
  // Parse the job's Actions expression as syntax and interpret only the nodes used here.
  const source = condition
    .replace(/^\$\{\{\s*|\s*\}\}$/g, "")
    .replaceAll("needs.test-coverage", "needs['test-coverage']");
  const { body } = parse(source, { ecmaVersion: "latest" });
  assert.equal(body.length, 1);
  assert.equal(body[0].type, "ExpressionStatement");

  function validate(node) {
    let supported;
    switch (node.type) {
      case "Literal":
      case "Identifier":
      case "MemberExpression":
        supported = true;
        break;
      case "LogicalExpression":
        supported = node.operator === "&&" || node.operator === "||";
        break;
      case "BinaryExpression":
        supported = node.operator === "==";
        break;
      case "UnaryExpression":
        supported = node.operator === "!";
        break;
      case "CallExpression":
        supported =
          node.callee.type === "Identifier" &&
          (node.callee.name === "cancelled" || node.callee.name === "startsWith");
        break;
      default:
        supported = false;
    }
    if (!supported) {
      assert.fail(
        `Unsupported SonarQube condition syntax: ${node.operator ?? node.callee?.name ?? node.type}`
      );
    }
    for (const key of VisitorKeys[node.type]) {
      const child = node[key];
      if (Array.isArray(child)) child.forEach(validate);
      else validate(child);
    }
  }

  function value(node) {
    switch (node.type) {
      case "Literal":
        return node.value;
      case "Identifier":
        return context[node.name];
      case "MemberExpression":
        return value(node.object)[node.computed ? value(node.property) : node.property.name];
      case "LogicalExpression":
        return node.operator === "&&"
          ? value(node.left) && value(node.right)
          : value(node.left) || value(node.right);
      case "BinaryExpression":
        return value(node.left).toLowerCase() === value(node.right).toLowerCase();
      case "UnaryExpression":
        return !value(node.argument);
      case "CallExpression": {
        if (node.callee.name === "cancelled") return false;
        const [target, prefix] = node.arguments.map(value);
        return target.toLowerCase().startsWith(prefix.toLowerCase());
      }
    }
    assert.fail(`Unhandled SonarQube condition node: ${node.type}`);
  }

  // Validate both branches before evaluation can short-circuit either one.
  validate(body[0].expression);
  return value(body[0].expression);
}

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
  for (const name of [LCOV_STEP, "Read project version", "SonarQube Scan"]) {
    assert.equal(
      ci.jobs.sonarqube.steps.find((step) => step.name === name)?.if,
      stepCondition,
      name
    );
  }
});

test("SonarQube requires a non-empty lcov.info before scanning", (t) => {
  const step = ci.jobs.sonarqube.steps.find((candidate) => candidate.name === LCOV_STEP);
  assert.equal(typeof step?.run, "string", LCOV_STEP);
  const cwd = mkdtempSync(join(tmpdir(), "sonar-lcov-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, "coverage"));

  const run = () => {
    const result = spawnSync("bash", ["--noprofile", "--norc", "-e", "-o", "pipefail", "-s"], {
      cwd,
      encoding: "utf8",
      env: { PATH: process.env.PATH },
      input: step.run,
      timeout: 5000,
    });
    assert.ifError(result.error);
    return result;
  };

  const missing = run();
  assert.equal(
    missing.status,
    1,
    `Missing lcov.info must fail:\n${missing.stdout}${missing.stderr}`
  );

  const lcovPath = join(cwd, "coverage", "lcov.info");
  writeFileSync(lcovPath, "");
  const empty = run();
  assert.equal(empty.status, 1, `Empty lcov.info must fail:\n${empty.stdout}${empty.stderr}`);

  writeFileSync(lcovPath, "TN:\nSF:example.ts\nDA:1,1\nend_of_record\n");
  const present = run();
  assert.equal(
    present.status,
    0,
    `Non-empty lcov.info must pass:\n${present.stdout}${present.stderr}`
  );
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

test("SonarQube admits pull requests and main pushes while excluding queue branches", () => {
  const pullRequest = { event_name: "pull_request", ref: "refs/pull/42/merge", head_ref: "fix" };
  const mainPush = { event_name: "push", ref: "refs/heads/main", head_ref: "" };
  const queuePush = { ...mainPush, ref: "refs/heads/omni-queue/x" };
  const queuePullRequest = { ...pullRequest, head_ref: "omni-queue/x" };

  assert.equal(sonarRuns(ci.jobs.sonarqube.if, pullRequest), true, "ordinary pull request");
  assert.equal(sonarRuns(ci.jobs.sonarqube.if, mainPush), true, "push to refs/heads/main");
  assert.equal(sonarRuns(ci.jobs.sonarqube.if, queuePush), false, "push to omni-queue/x");
  assert.equal(sonarRuns(ci.jobs.sonarqube.if, queuePullRequest), false, "PR from omni-queue/x");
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
