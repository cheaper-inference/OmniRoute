import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";

// The unit suite spawns the lockfile-pinned Bun: tests/unit/repo-checks-isolate-datadir.test.ts
// runs node_modules/.bin/bun on check scripts. npm-ci-retry installs with --ignore-scripts, which
// leaves Bun's placeholder ("Bun's postinstall script was not run") unless the install prepares
// the ci-bun-gates profile. Doc-pinned Tests (PR #21825, 2026-12-01) and the nightly Node compat
// shards installed without it, so those 4 tests failed there on every run.

const root = new URL("../../../", import.meta.url);
const read = (file) => readFileSync(fileURLToPath(new URL(file, root)), "utf8");
const WORKFLOWS = ".github/workflows/";
// A step that runs the unit suite, whole or in part.
const UNIT_RUNNER = /\bnpm run test:unit\b|run-doc-pinned-tests\.mjs\s+\S+\s+unit\b/;
const INSTALL = /^\.\/\.github\/actions\/(npm-ci-retry|prepare-unit-storage)$/;

function unitJobs() {
  const files = readdirSync(fileURLToPath(new URL(WORKFLOWS, root)))
    .filter((name) => /\.ya?ml$/.test(name))
    .sort();
  const jobs = [];
  for (const file of files) {
    const workflow = load(read(WORKFLOWS + file));
    for (const [id, job] of Object.entries(workflow?.jobs ?? {})) {
      const steps = job.steps ?? [];
      const first = steps.findIndex((step) => UNIT_RUNNER.test(step.run ?? ""));
      if (first < 0) continue;
      const installs = steps.slice(0, first).filter((step) => INSTALL.test(step.uses ?? ""));
      jobs.push({ name: `${file} ${id}`, install: installs.at(-1) });
    }
  }
  return jobs;
}

function preparesBun(step) {
  if (step?.uses === "./.github/actions/prepare-unit-storage") {
    const action = load(read(".github/actions/prepare-unit-storage/action.yml"));
    const install = action.runs.steps.find((s) => s.uses === "./.github/actions/npm-ci-retry");
    return install?.with?.["install-scripts-profile"] === "ci-bun-gates";
  }
  return step?.with?.["install-scripts-profile"] === "ci-bun-gates";
}

test("the scan finds the jobs that run unit tests", () => {
  const names = unitJobs().map((job) => job.name);
  for (const name of [
    "ci.yml test-unit",
    "ci.yml test-doc-pinned",
    "nightly-compat.yml compat-tests",
    "quality.yml base-check-unit",
  ]) {
    assert.ok(names.includes(name), `${name} not found in ${JSON.stringify(names)}`);
  }
});

test("every job that runs unit tests prepares Bun in its last install before the first run", () => {
  const unprepared = unitJobs()
    .filter((job) => !preparesBun(job.install))
    .map((job) => job.name);
  assert.deepEqual(unprepared, []);
});

test("the reason holds: a unit test spawns the lockfile-pinned Bun", () => {
  const source = read("tests/unit/repo-checks-isolate-datadir.test.ts");
  assert.match(source, /path\.join\(REPO_ROOT, "node_modules", "\.bin", "bun"\)/);
});
