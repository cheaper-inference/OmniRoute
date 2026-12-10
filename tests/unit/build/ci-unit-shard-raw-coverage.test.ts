import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isAbsolute } from "node:path";
import test from "node:test";
import { load } from "js-yaml";

type Step = {
  name?: string;
  run?: string;
  env?: Record<string, string>;
  with?: Record<string, unknown>;
  "working-directory"?: string;
};
type Job = { env?: Record<string, string>; steps: Step[] };
type Workflow = { env?: Record<string, string>; jobs: Record<string, Job> };

const workflow = load(
  readFileSync(new URL("../../../.github/workflows/ci.yml", import.meta.url), "utf8")
) as Workflow;
const job = workflow.jobs["test-unit"];
const TEST_COMMAND = "npm run test:unit:ci:shard";
const collect = job.steps.find((step) => step.run?.includes(TEST_COMMAND))!;
const pack = job.steps.find((step) => step.name === "Package successful shard coverage")!;

// The shell commands of a step: continuation lines joined, comment lines dropped.
function commands(step: Step): string[] {
  return step
    .run!.replace(/\\\n\s*/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
}

// Single source for the directory name: whatever the packaging step is told to read.
function packedRawDirectory(): string {
  const match = /prepare-v8-coverage\.mjs pack (\S+) /.exec(pack.run!);
  assert.ok(match, "the packaging step names the raw V8 directory it reads");
  return match[1];
}

test("unit shards run the suite directly, with no c8 wrapper and no per-shard report", () => {
  const list = commands(collect);
  for (const command of list) assert.doesNotMatch(command, /\bc8\b/);
  assert.doesNotMatch(collect.run!, /--reports?-dir|--reporter/);
  for (const step of job.steps) {
    assert.ok(
      !JSON.stringify(step).includes(`${packedRawDirectory()}-report`),
      "no step keeps the discarded per-shard report directory"
    );
  }
  // The suite is the last command, so its exit status is the step's.
  assert.ok(list.at(-1)!.endsWith(TEST_COMMAND));
  assert.doesNotMatch(list.at(-1)!, /\|\||;|&&/);
});

test("the suite writes raw V8 coverage into the directory the packaging step reads", () => {
  const rawDirectory = packedRawDirectory();
  // Both steps run in the default working directory, so the relative name the packaging
  // step reads is $GITHUB_WORKSPACE/<name>.
  assert.equal(isAbsolute(rawDirectory), false);
  assert.equal(collect["working-directory"], undefined);
  assert.equal(pack["working-directory"], undefined);
  const suite = commands(collect).find((command) => command.endsWith(TEST_COMMAND))!;
  const assignment = /(?:^|\s)NODE_V8_COVERAGE="\$GITHUB_WORKSPACE\/([^"]+)"\s/.exec(suite);
  assert.ok(assignment, "the suite runs with an absolute NODE_V8_COVERAGE");
  assert.equal(assignment[1], rawDirectory);
  const failed = job.steps.find(
    (step) => step.name === "Preserve raw coverage from failed shards"
  )!;
  assert.equal(failed.with?.path, `${rawDirectory}/*.json`);
});

test("only the suite runs under NODE_V8_COVERAGE", () => {
  // A helper `node` call that inherited the variable would add its own raw file, and
  // scripts/ci/** would then count as covered by the shard.
  for (const env of [workflow.env, job.env, collect.env]) {
    assert.equal(env?.NODE_V8_COVERAGE, undefined);
  }
  const exposed = commands(collect).filter((command) => command.includes("NODE_V8_COVERAGE"));
  assert.equal(exposed.length, 1);
  assert.ok(exposed[0].endsWith(TEST_COMMAND));
  assert.doesNotMatch(collect.run!, /export\s+NODE_V8_COVERAGE/);
});

test("the raw directory starts empty, as the wrapper's --clean left it", () => {
  const rawDirectory = packedRawDirectory();
  const list = commands(collect);
  const clean = list.indexOf(`rm -rf ${rawDirectory}`);
  const create = list.indexOf(`mkdir -p ${rawDirectory}`);
  const suite = list.findIndex((command) => command.endsWith(TEST_COMMAND));
  assert.ok(clean >= 0, "the raw directory is removed first");
  assert.ok(create > clean, "and created again, empty");
  assert.ok(suite > create, "before the suite runs");
});
