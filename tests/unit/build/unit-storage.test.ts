import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { load } from "js-yaml";

type Step = {
  name?: string;
  uses?: string;
  if?: string;
  run?: string;
  with?: Record<string, unknown>;
};
type Workflow = { jobs: Record<string, { steps: Step[] }> };
const root = new URL("../../../", import.meta.url);
const read = (file: string) => readFileSync(fileURLToPath(new URL(file, root)), "utf8");
const workflow = load(read(".github/workflows/ci.yml")) as Workflow;
const SDK = "/usr/local/lib/android";

/**
 * Runs the disk step of the action with a stand-in SDK folder and with fake `df`, `sudo` and
 * `timeout` commands. `freeGb` is what `df` reports before and after the SDK is removed.
 */
function runDiskStep(options: {
  freeGb: [number, number];
  removalTimesOut?: boolean;
  link?: true;
}) {
  const action = load(read(".github/actions/prepare-unit-storage/action.yml")) as {
    runs: { steps: Step[] };
  };
  const dir = mkdtempSync(path.join(tmpdir(), "omniroute-unit-storage-"));
  try {
    const sdk = path.join(dir, "android");
    const bin = path.join(dir, "bin");
    const removed = path.join(dir, "removed");
    mkdirSync(bin);
    if (options.link) {
      mkdirSync(path.join(dir, "elsewhere"));
      symlinkSync(path.join(dir, "elsewhere"), sdk);
    } else {
      mkdirSync(sdk);
    }
    const [before, after] = options.freeGb;
    const command = (name: string, body: string) => {
      writeFileSync(path.join(bin, name), `#!/bin/bash\n${body}\n`);
      chmodSync(path.join(bin, name), 0o755);
    };
    command("df", `[ -e "${removed}" ] && g=${after} || g=${before}; echo Avail; echo "$g"G`);
    command("sudo", `touch "${removed}"; exec "$@"`);
    command(
      "timeout",
      options.removalTimesOut ? `touch "${removed}"; exit 124` : 'shift; exec "$@"'
    );
    const script = action.runs.steps[0].run!.replaceAll(SDK, sdk);
    assert.ok(!script.includes(SDK), "the test must never touch the real SDK");
    const result = spawnSync("bash", ["-c", script], {
      encoding: "utf8",
      env: {
        PATH: `${bin}:${process.env.PATH}`,
        GITHUB_WORKSPACE: dir,
        RUNNER_TEMP: dir,
      },
    });
    return {
      status: result.status,
      output: result.stdout + result.stderr,
      attempted: existsSync(removed),
      sdkLeft: existsSync(sdk),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test(
  "unit preparation reclaims only disposable hosted Linux SDK storage",
  { timeout: 1000 },
  () => {
    const steps = workflow.jobs["test-unit"].steps;
    const index = steps.findIndex((step) => step.uses === "./.github/actions/prepare-unit-storage");
    assert.ok(index > steps.findIndex((step) => step.uses?.startsWith("actions/setup-node@")));
    for (const earlierStep of steps.slice(0, index)) {
      assert.doesNotMatch(earlierStep.run ?? "", /\/usr\/local\/lib\/android/);
    }
    const action = load(read(".github/actions/prepare-unit-storage/action.yml")) as {
      runs: { using: string; steps: Step[] };
    };
    assert.equal(action.runs.using, "composite");
    const cleanup = action.runs.steps[0];
    assert.equal(cleanup.if, "runner.environment == 'github-hosted' && runner.os == 'Linux'");
    assert.match(cleanup.run!, /set -euo pipefail/);
    assert.match(cleanup.run!, /\[ ! -L \/usr\/local\/lib\/android \]/);
    assert.match(cleanup.run!, /sudo rm -rf -- \/usr\/local\/lib\/android/);
    assert.equal((cleanup.run!.match(/sudo rm/g) || []).length, 1);
    assert.doesNotMatch(cleanup.run!, /toolcache|docker|swap|apt-get|dotnet|ghcup/);
    assert.equal((cleanup.run!.match(/df -h/g) || []).length, 1);
    assert.equal(action.runs.steps[1].uses, "./.github/actions/npm-ci-retry");
    assert.equal(action.runs.steps[1].with?.cache, "${{ inputs.cache }}");
    // The unit suite spawns the lockfile-pinned Bun (tests/unit/repo-checks-isolate-datadir.test.ts),
    // and npm ci --ignore-scripts leaves its binary unprepared without this profile.
    assert.equal(action.runs.steps[1].with?.["install-scripts-profile"], "ci-bun-gates");
    assert.equal(action.runs.steps[2].run, "npm run check:node-runtime");
  }
);

test("the SDK stays when the runner has room for a shard", () => {
  // 95 GB was free on both runners whose shard died while the SDK was being removed.
  const step = runDiskStep({ freeGb: [95, 95], removalTimesOut: true });
  assert.equal(step.status, 0, step.output);
  assert.equal(step.attempted, false);
  assert.equal(step.sdkLeft, true);
});

test("a short disk gets the SDK removed", () => {
  const step = runDiskStep({ freeGb: [12, 24] });
  assert.equal(step.status, 0, step.output);
  assert.equal(step.sdkLeft, false);
  assert.doesNotMatch(step.output, /::(warning|error)/);
});

test("a removal that times out is a warning while a shard still fits", () => {
  const step = runDiskStep({ freeGb: [30, 33], removalTimesOut: true });
  assert.equal(step.status, 0, step.output);
  assert.equal(step.attempted, true);
  assert.match(step.output, /::warning::/);
});

test("a disk that cannot hold a shard fails before the tests, with both numbers", () => {
  for (const removalTimesOut of [false, true]) {
    const step = runDiskStep({ freeGb: [5, 17], removalTimesOut });
    assert.equal(step.status, 1, step.output);
    assert.match(step.output, /::error::.*17 GB.*20 GB/);
  }
});

test("a linked SDK folder is never removed", () => {
  const step = runDiskStep({ freeGb: [25, 25], link: true });
  assert.equal(step.status, 0, step.output);
  assert.equal(step.attempted, false);
  assert.equal(step.sdkLeft, true);
});

test(
  "storage preparation preserves raw coverage and failure propagation",
  { timeout: 1000 },
  () => {
    const steps = workflow.jobs["test-unit"].steps;
    const collect = steps.find((step) => step.name?.endsWith("with V8 coverage"))!;
    assert.doesNotMatch(collect.run!, /\bc8\b/);
    assert.match(collect.run!, /NODE_V8_COVERAGE="\$GITHUB_WORKSPACE\/coverage-shard"/);
    assert.match(collect.run!, /npm run test:unit:ci:shard/);
    assert.doesNotMatch(collect.run!, /\|\| true|exit 0|--exclude=src/);
    const packageIndex = steps.findIndex(
      (step) => step.name === "Package successful shard coverage"
    );
    // The sealed artifact is merged into a partial, and the partial is what a green shard
    // publishes (its raw coverage is no longer uploaded).
    const merge = steps[packageIndex + 1];
    const complete = steps[packageIndex + 2];
    assert.ok(packageIndex > steps.indexOf(collect));
    assert.equal(merge.name, "Merge shard coverage into a partial");
    assert.match(merge.run!, / merge-shard coverage-shard-upload coverage-partial-upload /);
    assert.equal(complete.name, "Upload shard partial coverage");
    assert.equal(complete.if, undefined, "complete evidence is published only on success");
    assert.equal(complete.with?.path, "coverage-partial-upload/");
    assert.equal(complete.with?.["if-no-files-found"], "error");
    const failed = steps.find((step) => step.name === "Preserve raw coverage from failed shards")!;
    assert.equal(failed.if, "failure()");
    assert.equal(failed.with?.path, "coverage-shard/*.json");
    assert.equal(failed.with?.["if-no-files-found"], "error");
    assert.match(String(failed.with?.name), /^failed-unit-coverage-/);
    const source = read(".github/workflows/ci.yml");
    assert.match(source, /shard: \[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16\]/);
    assert.match(source, /--check-coverage/);
    assert.match(collect.run!, /trap .*EXIT/);
  }
);
