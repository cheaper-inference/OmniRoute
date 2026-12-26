import assert from "node:assert/strict";
import childProcess from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { parse } from "yaml";
import * as smoke from "../../../scripts/check/check-pack-boot.mjs";

const NOW = Date.parse("2026-12-05T18:30:00.000Z");

function smokeWorkspace(t) {
  const dir = mkdtempSync(join(tmpdir(), "omni-pack-smoke-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("global install profiles isolate npm config and pin the keytar compatibility allowance", (t) => {
  const workDir = smokeWorkspace(t);
  const prefix = join(workDir, "prefix");
  const spec = join(workDir, "package with spaces.tgz");
  const env = {
    PATH: "/bin",
    HOME: workDir,
    DATA_DIR: join(workDir, "calling-install"),
    npm_config_ignore_scripts: "true",
    NPM_CONFIG_PREFIX: "/wrong-prefix",
    npm_config_allow_scripts: "all",
    npm_config_USERCONFIG: "/wrong-user.npmrc",
    NpM_cOnFiG_gLoBaLcOnFiG: "/wrong-global.npmrc",
  };
  const active = smoke.planGlobalInstall({
    workDir,
    prefix,
    spec,
    profile: "legacy-active",
    env,
    now: NOW,
  });
  assert.deepEqual(active.args, [
    "install",
    "-g",
    "--prefix",
    prefix,
    "--include=optional",
    "--no-audit",
    "--no-fund",
    "--before=2026-12-05T16:30:00.000Z",
    "--ignore-scripts=false",
    "--foreground-scripts",
    spec,
  ]);
  assert.equal(active.cwd, workDir);
  assert.equal(active.env.npm_config_ignore_scripts, undefined);
  assert.equal(active.env.NPM_CONFIG_PREFIX, undefined);
  assert.equal(active.env.npm_config_allow_scripts, undefined);
  assert.equal(active.env.npm_config_USERCONFIG, undefined);
  assert.equal(active.env.NpM_cOnFiG_gLoBaLcOnFiG, undefined);
  assert.equal(active.env.NPM_CONFIG_USERCONFIG, join(workDir, "smoke-user.npmrc"));
  assert.equal(active.env.NPM_CONFIG_GLOBALCONFIG, join(workDir, "smoke-global.npmrc"));
  assert.equal(active.env.DATA_DIR, join(workDir, "install-data"));
  assert.equal(active.env.ONNXRUNTIME_NODE_INSTALL, "skip");
  assert.equal(active.env.HOME, workDir);
  assert.equal(active.env.PATH, "/bin");
  assert.equal(env.npm_config_ignore_scripts, "true");
  assert.equal(env.DATA_DIR, join(workDir, "calling-install"));

  for (const [profile, flag] of [
    ["default", undefined],
    ["ignore-scripts", "--ignore-scripts"],
    ["keytar-compatibility", "--allow-scripts=keytar@7.9.0"],
  ]) {
    const plan = smoke.planGlobalInstall({
      workDir,
      prefix,
      spec,
      profile,
      env,
      now: NOW,
    });
    assert.ok(plan.args.includes("--before=2026-12-05T16:30:00.000Z"));
    assert.deepEqual(
      plan.args.filter((arg) => /scripts/.test(arg)),
      flag ? [flag] : []
    );
  }
  assert.throws(
    () => smoke.planGlobalInstall({ profile: "typo" }),
    /unknown global install profile: typo/
  );
});

test("the install plan uses the configured minimum publication age", (t) => {
  const workDir = smokeWorkspace(t);
  const plan = smoke.planGlobalInstall({
    workDir,
    prefix: join(workDir, "prefix"),
    spec: "fixture.tgz",
    profile: "default",
    env: { OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS: "3" },
    now: NOW,
  });
  assert.ok(plan.args.includes("--before=2026-12-05T15:30:00.000Z"));
});

test("zero hours disables the install plan's publication cutoff", (t) => {
  const workDir = smokeWorkspace(t);
  const plan = smoke.planGlobalInstall({
    workDir,
    prefix: join(workDir, "prefix"),
    spec: "fixture.tgz",
    profile: "default",
    env: { OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS: "0" },
    now: NOW,
  });
  assert.ok(!plan.args.some((arg) => arg.startsWith("--before")));
});

test("the install plan rejects invalid publication ages", (t) => {
  const workDir = smokeWorkspace(t);
  for (const value of ["abc", "-1", "1.5", "99999999999999"]) {
    assert.throws(
      () =>
        smoke.planGlobalInstall({
          workDir,
          prefix: join(workDir, "prefix"),
          spec: "fixture.tgz",
          profile: "default",
          env: { OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS: value },
          now: NOW,
        }),
      /OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS must be a non-negative integer/,
      `expected an error for ${JSON.stringify(value)}`
    );
  }
});

test("an empty publication age falls back to the default cutoff", (t) => {
  const workDir = smokeWorkspace(t);
  const plan = smoke.planGlobalInstall({
    workDir,
    prefix: join(workDir, "prefix"),
    spec: "fixture.tgz",
    profile: "default",
    env: { OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS: "" },
    now: NOW,
  });
  assert.ok(plan.args.includes("--before=2026-12-05T16:30:00.000Z"));
});

test("a registry spec is installed without the publication cutoff", (t) => {
  const workDir = smokeWorkspace(t);
  const plan = smoke.planGlobalInstall({
    workDir,
    prefix: join(workDir, "prefix"),
    spec: "omniroute@3.8.55",
    profile: "default",
    env: { OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS: "abc" },
    now: NOW,
  });
  assert.ok(!plan.args.some((arg) => arg.startsWith("--before")));
  assert.equal(plan.args.at(-1), "omniroute@3.8.55");
});

test("smoke options preserve literal values and reject a flag in place of a value", () => {
  const argv = ["--install-profile", "default", "--npm-cli", "/with spaces/npm-cli.js"];
  assert.equal(smoke.readSmokeOption(argv, "--install-profile"), "default");
  assert.equal(smoke.readSmokeOption(argv, "--npm-cli"), "/with spaces/npm-cli.js");
  assert.equal(smoke.readSmokeOption(argv, "--sqlite-driver"), undefined);
  for (const tail of [[], [""], ["--npm-cli"]]) {
    assert.throws(
      () => smoke.readSmokeOption(["--tarball-sha256", ...tail], "--tarball-sha256"),
      /--tarball-sha256 requires a value/
    );
  }
});

test("the tarball digest accepts matching bytes and rejects a mismatch before install", async (t) => {
  const target = join(smokeWorkspace(t), "fixture.tgz");
  const digest = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
  const log = t.mock.method(console, "log", () => {});
  await smoke.verifyTarballDigest(target, undefined);
  assert.equal(log.mock.callCount(), 0);

  writeFileSync(target, "abc");
  await smoke.verifyTarballDigest(target, digest);
  assert.match(log.mock.calls[0].arguments[0], new RegExp(`tarball SHA-256 verified: ${digest}`));
  await assert.rejects(smoke.verifyTarballDigest(target, "0".repeat(64)), {
    message: `tarball SHA-256 mismatch: ${digest} != ${"0".repeat(64)}`,
  });
  assert.equal(log.mock.callCount(), 1);
});

function setProperties(t, object, values) {
  for (const [key, value] of Object.entries(values)) {
    const descriptor = Object.getOwnPropertyDescriptor(object, key);
    Object.defineProperty(object, key, { ...descriptor, value });
    t.after(() => Object.defineProperty(object, key, descriptor));
  }
}

function mockChildProcess(t, name, fn) {
  const mock = t.mock.method(childProcess, name, fn);
  syncBuiltinESMExports();
  t.after(() => {
    mock.mock.restore();
    syncBuiltinESMExports();
  });
  return mock;
}

test("the smoke runs the explicit npm CLI through Node with its isolated environment", (t) => {
  const cwd = smokeWorkspace(t);
  const npmCli = join(cwd, "npm with spaces", "npm-cli.js");
  const args = ["install", "-g", join(cwd, "fixture with spaces.tgz")];
  const env = { HOME: cwd, DATA_DIR: join(cwd, "data") };
  const outcome = { status: 7, stderr: "fixture npm failure" };
  const spawn = mockChildProcess(t, "spawnSync", () => outcome);

  assert.equal(smoke.runSmokeNpm(args, { npmCli, cwd, env, encoding: "utf8" }), outcome);
  assert.deepEqual(spawn.mock.calls[0].arguments, [
    process.execPath,
    [npmCli, ...args],
    { cwd, env, encoding: "utf8" },
  ]);
});

test("Windows smoke checks npm shims and launches both installed CLI modules through Node", (t) => {
  const prefix = smokeWorkspace(t);
  setProperties(t, process, { platform: "win32" });
  const root = join(prefix, "node_modules", "omniroute");
  assert.equal(smoke.packageRootFor(prefix), root);
  assert.throws(
    () => smoke.installedCliArgs(prefix, ["--help"]),
    /npm did not create .*omniroute\.cmd/
  );
  writeFileSync(join(prefix, "omniroute.cmd"), "fixture");
  writeFileSync(join(prefix, "omniroute-reset-password.cmd"), "fixture");
  assert.deepEqual(smoke.installedCliArgs(prefix, ["--help"]), [
    process.execPath,
    [join(root, "bin", "omniroute.mjs"), "--help"],
  ]);
  assert.deepEqual(
    smoke.installedCliArgs(prefix, ["--password-stdin"], "omniroute-reset-password"),
    [process.execPath, [join(root, "bin", "reset-password.mjs"), "--password-stdin"]]
  );
});

test("optional CPU smoke builds the wreq and ONNX checks and asks for keytar only in its compatibility profile", (t) => {
  const root = smokeWorkspace(t);
  setProperties(t, process, { platform: "linux", arch: "x64" });
  t.mock.method(process.report, "getReport", () => ({ header: { glibcVersionRuntime: "2.39" } }));
  const exec = mockChildProcess(t, "execFileSync", () => " fixture probes passed \n");
  const log = t.mock.method(console, "log", () => {});

  smoke.verifyOptionalCpuRuntime(root, "keytar-compatibility");
  const [command, args, options] = exec.mock.calls[0].arguments;
  assert.equal(command, process.execPath);
  assert.deepEqual(args.slice(0, 2), ["--input-type=module", "-e"]);
  assert.deepEqual(options, { cwd: join(root, "dist"), encoding: "utf8", timeout: 60_000 });
  const script = args[2];
  assert.match(script, /from "wreq-js"/);
  assert.match(script, /response\.text\(\), "wreq-ok"/);
  assert.match(script, /executionProviders: \["cpu"\]/);
  assert.match(script, /Array\.from\(result\.y\.data\), \[42\]/);
  assert.match(script, /typeof keytar\.default\.getPassword/);
  assert.equal(log.mock.calls[0].arguments[0], "[pack-boot] fixture probes passed");

  smoke.verifyOptionalCpuRuntime(root, "default");
  assert.doesNotMatch(exec.mock.calls[1].arguments[1][2], /keytar/);
});

test("musl smoke skips ONNX but still surfaces a failed wreq check", (t) => {
  const root = smokeWorkspace(t);
  setProperties(t, process, { platform: "linux", arch: "arm64" });
  t.mock.method(process.report, "getReport", () => ({ header: {} }));
  const failure = new Error("wreq loopback request failed");
  const exec = mockChildProcess(t, "execFileSync", () => {
    throw failure;
  });
  const log = t.mock.method(console, "log", () => {});

  assert.throws(() => smoke.verifyOptionalCpuRuntime(root, "default"), failure);
  const script = exec.mock.calls[0].arguments[1][2];
  assert.match(script, /from "wreq-js"/);
  assert.doesNotMatch(script, /onnxruntime-node|keytar/);
  assert.match(log.mock.calls[0].arguments[0], /ONNX CPU skipped on linux-arm64-musl/);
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

test("startup evidence keeps the native driver line after the output scrolls past it", () => {
  const evidence = smoke.createStartupEvidence("better-sqlite3");
  evidence.push("[DB] Driver: better-sqlite3 | file: /tmp/a/storage.sqlite\n");
  // The install-upgrade boot keeps only the last 80 chunks for its error tail.
  for (let i = 0; i < 500; i++) evidence.push(`[STARTUP] line ${i}\n`);
  assert.equal(evidence.failure(), null);
});

test("startup evidence finds a driver line split across two output chunks", () => {
  const evidence = smoke.createStartupEvidence("better-sqlite3");
  evidence.push("noise\n[DB] Driver: better-sq");
  evidence.push("lite3 | file: /tmp/a/storage.sqlite\n");
  assert.equal(evidence.failure(), null);
});

test("startup evidence still fails when the native driver never booted", () => {
  const evidence = smoke.createStartupEvidence("better-sqlite3");
  evidence.push("[DB] Driver: sql.js | file: /tmp/a/storage.sqlite\n");
  assert.equal(evidence.failure(), "server output did not confirm better-sqlite3 startup");
});

test("check-install-upgrade judges native SQLite from the whole boot, not the error tail", () => {
  const source = readFileSync(
    new URL("../../../scripts/check/check-install-upgrade.mjs", import.meta.url),
    "utf8"
  );
  assert.match(source, /createStartupEvidence\("better-sqlite3"\)/);
  assert.doesNotMatch(source, /sqliteBootFailure\(tail\.join\(""\)/);
});
