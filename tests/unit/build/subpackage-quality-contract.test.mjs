import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import semver from "semver";

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");
const lockedInstall = /^npm ci\b[^&\n]*\s--ignore-scripts(?=\s|$)/;
const openCodePackages = ["opencode-plugin", "opencode-plugin-v2", "opencode-provider"];

test("OpenCode packages disable npm lifecycle scripts by default", () => {
  for (const name of openCodePackages) {
    assert.match(read(`@omniroute/${name}/.npmrc`), /^ignore-scripts=true$/m, name);
  }
});

test("OpenCode CI installs every job's dependencies from the lockfile without scripts", () => {
  for (const file of ["opencode-plugin-ci.yml", "opencode-provider-ci.yml"]) {
    const workflow = load(read(`.github/workflows/${file}`));
    for (const [id, job] of Object.entries(workflow.jobs)) {
      const installs = job.steps.filter((step) => /\bnpm (?:ci|install)\b/.test(step.run || ""));
      assert.equal(installs.length, 1, `${file}: ${id}`);
      assert.match(installs[0].run, lockedInstall, `${file}: ${id}`);
    }
  }
});

test("OpenCode publish jobs build and test after a locked install and before publishing", () => {
  const workflow = load(read(".github/workflows/npm-publish.yml"));
  for (const name of openCodePackages) {
    const steps = workflow.jobs[`publish-${name}`].steps.filter(
      (step) => step["working-directory"] === `@omniroute/${name}`
    );
    const install = steps.findIndex((step) => /\bnpm (?:ci|install)\b/.test(step.run || ""));
    const build = steps.findIndex((step) => /\bnpm run build\b/.test(step.run || ""));
    const testStep = steps.findIndex((step) => step.run === "npm test");
    const publish = steps.findIndex((step) => /^\s*npm publish\b/m.test(step.run || ""));

    assert.ok(install >= 0 && install < build && build < testStep && testStep < publish, name);
    assert.match(steps[install].run, lockedInstall, name);
    assert.match(steps[publish].run, /^\s*npm publish\b[^\n]*\s--ignore-scripts$/m, name);
  }
});

test("release publishing checks the built OpenCode plugin inside the npm tarball", () => {
  const workflow = load(read(".github/workflows/npm-publish.yml"));
  const steps = workflow.jobs.publish.steps;
  const pack = steps.find((step) => step.id === "pack");
  assert.match(
    pack.run,
    /npm pack --ignore-scripts[\s\S]*tar -tzf "\$TARBALL" package\/@omniroute\/opencode-plugin\/dist\/index\.js/
  );
});

test("provider CI covers current release branches and changes to its workflow", () => {
  const workflow = load(read(".github/workflows/opencode-provider-ci.yml"));
  for (const event of ["push", "pull_request"]) {
    assert.ok(workflow.on[event].branches.includes("release/**"));
    assert.ok(workflow.on[event].paths.includes(".github/workflows/opencode-provider-ci.yml"));
  }
});

test("provider CI runs versions inside the package engine contract", () => {
  const workflow = load(read(".github/workflows/opencode-provider-ci.yml"));
  const engine = JSON.parse(read("@omniroute/opencode-provider/package.json")).engines.node;
  for (const node of workflow.jobs.test.strategy.matrix.node) {
    assert.ok(
      semver.satisfies(semver.minVersion(node), engine),
      `Node ${node} must satisfy ${engine}`
    );
  }
  const buildNode = workflow.jobs.build.steps.find((step) =>
    step.uses?.startsWith("actions/setup-node@")
  ).with["node-version"];
  assert.ok(semver.satisfies(semver.minVersion(buildNode), engine));
});

test("both plugin variants install exactly their checked-in lockfiles", () => {
  const workflow = load(read(".github/workflows/opencode-plugin-ci.yml"));
  for (const id of ["test", "test-v2"]) {
    const installs = workflow.jobs[id].steps.filter((step) =>
      /npm (?:ci|install)/.test(step.run || "")
    );
    assert.equal(installs.length, 1);
    assert.match(installs[0].run, /^npm ci\b/);
  }
  assert.ok(workflow.on.pull_request.paths.includes(".github/workflows/opencode-plugin-ci.yml"));
});

test("subpackage CI pins include the October 2026 Node security fixes", () => {
  const minimums = { 22: "22.23.4", 24: "24.22.1" };
  for (const name of ["opencode-provider-ci", "opencode-plugin-ci"]) {
    const workflow = load(read(`.github/workflows/${name}.yml`));
    for (const job of Object.values(workflow.jobs)) {
      const versions = [
        ...(job.strategy?.matrix?.node ?? []),
        ...(job.steps ?? [])
          .filter((step) => step.uses?.startsWith("actions/setup-node@"))
          .map((step) => step.with["node-version"])
          .filter((version) => !String(version).includes("${{")),
      ];
      for (const version of versions) {
        assert.ok(semver.valid(version), `${name}: Node ${version} must be an exact pin`);
        const floor = minimums[semver.major(version)];
        assert.ok(floor, `${name}: review the security floor for Node ${version}`);
        assert.ok(semver.gte(version, floor), `${name}: Node ${version} predates ${floor}`);
      }
    }
  }
});
