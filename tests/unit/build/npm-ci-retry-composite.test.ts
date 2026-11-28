/**
 * .github/actions/npm-ci-retry — node_modules cache contract (#8084 D3, plan 3.8.51 task 5).
 *
 * Every CI job installs through this composite (36× per ci.yml run, ~80-90 s each with only
 * the npm tarball cache). The node_modules cache must (a) key on everything that shapes the
 * tree, (b) never fall back to a partial tree from another key (#11600 rule), and (c) keep
 * the retry loop as the miss path. Pin those so a later "simplification" cannot reopen it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const ACTION = path.resolve(
  import.meta.dirname,
  "../../../.github/actions/npm-ci-retry/action.yml"
);
const raw = fs.readFileSync(ACTION, "utf8");
const action = parse(raw) as {
  runs: { using: string; steps: Array<Record<string, unknown>> };
  inputs?: Record<string, { default?: string }>;
};

const step = (id: string) =>
  action.runs.steps.find((s) => s.id === id) as Record<string, unknown> | undefined;

test("composite restores node_modules via actions/cache with an exact, fully-qualified key", () => {
  const cache = step("node-modules");
  assert.ok(cache, "missing restore step with id node-modules");
  assert.match(String(cache!.uses), /^actions\/cache@/);
  const w = cache!.with as Record<string, string>;
  assert.equal(w.path, "node_modules");
  for (const input of [
    "runner.os",
    "runner.arch",
    "steps.node.outputs.version",
    "package-lock.json",
    ".npmrc",
    "ignore-scripts-v1",
    "inputs.install-scripts-profile",
  ]) {
    assert.ok(w.key.includes(input), `cache key must include ${input}`);
  }
  // Include the policy and code that prepare and verify the dependency tree.
  for (const script of [
    "config/quality/npm-install-scripts.json",
    "scripts/ci/prepare-install-scripts.mjs",
    "scripts/check/check-install-scripts.mjs",
    "scripts/lib/is-main-module.mjs",
    "scripts/build/buildToolRunner.mjs",
    "scripts/build/resolveNpmEntry.ts",
    "scripts/ci/verify-ci-install.mjs",
  ]) {
    assert.ok(w.key.includes(script), `cache key must include ${script}`);
    assert.ok(
      fs.existsSync(path.resolve(import.meta.dirname, "../../..", script)),
      `${script} vanished — update the key`
    );
  }
  assert.equal(
    w["restore-keys"],
    undefined,
    "no restore-keys: exact key or a full npm ci (#11600)"
  );
});

test("npm ci is the cache-miss path and still retries", () => {
  const install = action.runs.steps.find((s) => String(s.name).startsWith("npm ci"));
  assert.ok(install);
  assert.equal(install!.if, "steps.node-modules.outputs.cache-hit != 'true'");
  assert.match(String(install!.run), /max_attempts=3/);
  assert.match(String(install!.run), /npm ci --ignore-scripts --no-audit --no-fund/);
});

test("cache can be disabled per caller and defaults on", () => {
  assert.equal(action.inputs?.cache?.default, "true");
  assert.equal(step("node-modules")!.if, "inputs.cache == 'true'");
});

test("the profile is prepared on a miss and verified on a restored tree", () => {
  const steps = action.runs.steps;
  const install = steps.findIndex((s) => String(s.name).startsWith("npm ci"));
  const prepare = steps.findIndex((s) => s.name === "Prepare approved install scripts");
  const cached = steps.findIndex((s) => s.name === "Verify restored profile binaries");
  const verify = steps.findIndex((s) => s.id === "verify-install");
  assert.ok(install >= 0 && install < prepare && prepare < cached && cached < verify);
  assert.match(String(steps[prepare].if), /cache-hit != 'true'/);
  assert.match(String(steps[cached].if), /cache-hit == 'true'/);
  for (const index of [prepare, cached]) {
    assert.match(String(steps[index].if), /inputs\.install-scripts-profile != ''/);
    assert.match(String(steps[index].run), /--profile "\$PROFILE"/);
    assert.deepEqual(steps[index].env, { PROFILE: "${{ inputs.install-scripts-profile }}" });
  }
  assert.match(String(steps[cached].run), /--verify/);
  assert.equal(steps[verify].if, undefined);
});
