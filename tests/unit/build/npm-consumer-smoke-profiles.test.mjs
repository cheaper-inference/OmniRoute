import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { parse } from "yaml";
import * as smoke from "../../../scripts/check/check-pack-boot.mjs";

test("global install profiles isolate npm config and pin the keytar compatibility allowance", () => {
  const workDir = process.cwd();
  const env = {
    PATH: "/bin",
    npm_config_ignore_scripts: "true",
    NPM_CONFIG_PREFIX: "/wrong-prefix",
    npm_config_allow_scripts: "all",
  };
  const active = smoke.planGlobalInstall({
    workDir,
    prefix: "/prefix",
    spec: "/pkg.tgz",
    profile: "legacy-active",
    env,
  });
  assert.deepEqual(active.args.slice(-3), [
    "--ignore-scripts=false",
    "--foreground-scripts",
    "/pkg.tgz",
  ]);
  assert.equal(active.env.npm_config_ignore_scripts, undefined);
  assert.equal(active.env.NPM_CONFIG_PREFIX, undefined);
  assert.equal(active.env.npm_config_allow_scripts, undefined);
  assert.equal(active.env.NPM_CONFIG_USERCONFIG, join(workDir, "smoke-user.npmrc"));
  assert.equal(active.env.NPM_CONFIG_GLOBALCONFIG, join(workDir, "smoke-global.npmrc"));
  assert.equal(active.env.ONNXRUNTIME_NODE_INSTALL, "skip");

  for (const [profile, flag] of [
    ["default", undefined],
    ["ignore-scripts", "--ignore-scripts"],
    ["keytar-compatibility", "--allow-scripts=keytar@7.9.0"],
  ]) {
    const plan = smoke.planGlobalInstall({
      workDir,
      prefix: "/prefix",
      spec: "/pkg.tgz",
      profile,
      env,
    });
    assert.deepEqual(
      plan.args.filter((arg) => /scripts/.test(arg)),
      flag ? [flag] : []
    );
  }
  assert.throws(() => smoke.planGlobalInstall({ profile: "typo" }), /profile/);
});

test("native SQLite proof rejects successful settings calls served through a fallback", () => {
  assert.equal(
    smoke.sqliteBootFailure("[DB] Driver: better-sqlite3 | file: test", "better-sqlite3"),
    null
  );
  assert.match(
    smoke.sqliteBootFailure("[DB] Driver: sql.js | file: test", "better-sqlite3"),
    /better-sqlite3/
  );
  assert.match(
    smoke.sqliteBootFailure("[DB] Driver: node:sqlite | file: test", "better-sqlite3"),
    /better-sqlite3/
  );
});

test("publication uses the same checksummed tarball after explicit builds and consumer profiles", () => {
  const workflow = parse(
    readFileSync(new URL("../../../.github/workflows/npm-publish.yml", import.meta.url), "utf8")
  );
  const jobs = workflow.jobs;
  const steps = jobs.publish.steps;
  const pack = steps.findIndex((step) => step.id === "pack");
  for (const command of [
    "npm run build:cli-api",
    "npm run build:cli",
    "npm run check:pack-policy",
  ]) {
    const beforePack = steps
      .slice(0, pack)
      .map((step) => step.run)
      .join("\n");
    assert.match(beforePack, new RegExp(command.replaceAll(":", "\\:")));
  }
  const matrix = jobs["validate-npm-install"];
  assert.equal(matrix.needs, "publish");
  assert.ok(
    matrix.strategy.matrix.include.some(
      (job) => job.npm === "11.15.0" && job.profile === "legacy-active"
    )
  );
  assert.ok(
    matrix.strategy.matrix.include.some((job) => job.npm === "11.17.0" && job.profile === "default")
  );
  assert.ok(
    matrix.strategy.matrix.include.some(
      (job) => job.npm.startsWith("12.") && job.profile === "keytar-compatibility"
    )
  );
  const validation = matrix.steps.find((step) => step.run?.includes("check:pack-boot"));
  assert.equal(
    validation.env.OMNIROUTE_PACKED_TARBALL_SHA256,
    "${{ needs.publish.outputs.tarball_sha256 }}"
  );
  assert.deepEqual(jobs["stage-npm"].needs, ["publish", "validate-npm-install"]);
  assert.deepEqual(jobs["publish-github-packages"].needs, ["publish", "validate-npm-install"]);
});
