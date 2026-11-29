// Wiring of the candidate-only test retry (scripts/ci/run-tests-with-retry.mjs): which
// event turns it on, and that the scripts it wraps still run what they ran before.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { load } from "js-yaml";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const jobs = load(read(".github/workflows/ci.yml")).jobs;
const scripts = JSON.parse(read("package.json")).scripts;
const { splitTestCommand } = await import(
  pathToFileURL(join(ROOT, "scripts/ci/run-tests-with-retry.mjs")).href
);

const CANDIDATE_PUSH =
  "github.event_name == 'push' && startsWith(github.ref, 'refs/heads/omni-queue/')";
const WRAPPER = "node scripts/ci/run-tests-with-retry.mjs ";
const SHARD = " --test-shard=$TEST_SHARD";
const unitStep = jobs["test-unit"].steps.find((step) =>
  step.run?.includes("npm run test:unit:ci:shard")
);
const integrationStep = jobs["test-integration"].steps.find(
  (step) => step.run === "npm run test:integration:ci"
);

test("only a push to an omni-queue candidate branch turns the retry on", () => {
  const expected = "${{ " + CANDIDATE_PUSH + " && '1' || '0' }}";
  assert.equal(unitStep.env.OMNI_TEST_RETRY, expected);
  // The integration files of a shard share one DATA_DIR: a file that fails on what another
  // left there can pass alone on a second run. That job keeps its single run.
  assert.deepEqual(Object.keys(integrationStep.env), ["TEST_SHARD"]);

  // No other job, workflow or composite action may switch it on (a pull request, a
  // merge_group, a dispatch and a push to main keep today's single run).
  const set = [];
  for (const directory of [".github/workflows", ".github/actions"]) {
    for (const entry of readdirSync(join(ROOT, directory), { recursive: true })) {
      if (!/\.ya?ml$/.test(entry)) continue;
      const path = directory + "/" + entry.split("\\").join("/");
      for (const line of read(path).split("\n")) {
        if (/^\s*OMNI_TEST_RETRY\s*:/.test(line)) set.push(path + ": " + line.trim());
      }
    }
  }
  assert.deepEqual(set, [".github/workflows/ci.yml: OMNI_TEST_RETRY: " + expected]);
});

test("the unit shard step keeps its command, its exit trap and its coverage variable", () => {
  assert.ok(unitStep.run.trimEnd().endsWith("npm run test:unit:ci:shard"));
  assert.ok(unitStep.run.startsWith("trap 'status=$?; "));
  assert.match(unitStep.run, /NODE_V8_COVERAGE="\$GITHUB_WORKSPACE\/coverage-shard" \\\n/);
});

test("the Vitest job has no retry: its own --retry repeats a test in the same worker", () => {
  // A test that fails only on a cold path passes the second time there, with the module
  // state of the first attempt, and a real defect would land green.
  const job = jobs["test-vitest"];
  const junit = " -- --reporter=default --reporter=junit --outputFile.junit=trunk-junit/";
  assert.deepEqual(
    job.steps.map((step) => step.run).filter((run) => run?.includes("npm run test:vitest")),
    [
      "npm run test:vitest" + junit + "vitest-mcp.xml",
      "npm run test:vitest:ui" + junit + "vitest-ui.xml",
    ]
  );
  assert.ok(!/--retry|RETRY_ARGS/.test(JSON.stringify(job)));
  assert.ok(!existsSync(join(ROOT, "scripts/ci/vitest-retry-reporter.mjs")));
});

test("test:integration:ci does not go through the retry script", () => {
  assert.ok(!scripts["test:integration:ci"].includes("run-tests-with-retry"));
  assert.equal(scripts["test:integration:ci"].replace(SHARD, ""), scripts["test:integration"]);
});

const UNIT = "test:unit:ci:shard";
const unsharded = scripts["test:unit:ci"].replace(
  "npm run test:unit:serial",
  scripts["test:unit:serial"]
);

test(UNIT + " runs each invocation through the retry script, otherwise unchanged", () => {
  const invocations = scripts[UNIT].split(" && ");
  assert.equal(invocations.length, unsharded.split(" && ").length);
  for (const invocation of invocations) {
    assert.ok(invocation.startsWith(WRAPPER + "node scripts/dev/with-env.mjs "), invocation);
    assert.equal(invocation.split(WRAPPER).length, 2, "wrapped once");
    assert.equal(invocation.split(SHARD).length, 2, "sharded once");
  }
  // Without the wrapper and the shard, the command is the one the unsharded script runs.
  assert.equal(scripts[UNIT].replaceAll(WRAPPER, "").replaceAll(SHARD, ""), unsharded);
});

test(UNIT + " is a command the retry script can run a second time", () => {
  for (const invocation of scripts[UNIT].split(" && ")) {
    // These commands have no quoted space: sh splits them at spaces and drops the quotes.
    const argv = invocation
      .slice(WRAPPER.length)
      .split(" ")
      .map((word) => word.replaceAll('"', "").replace("$TEST_SHARD", "3/8"));
    const split = splitTestCommand(argv);
    assert.ok(split, invocation);
    assert.ok(split.command.includes("--test-shard=3/8"));
    assert.ok(!split.retryCommand.includes("--test-shard=3/8"));
    assert.equal(split.retryCommand.length, split.command.length - 1);
    assert.ok(split.patterns.length > 0);
    assert.ok(split.patterns.every((pattern) => pattern.startsWith("tests/")));
  }
});
