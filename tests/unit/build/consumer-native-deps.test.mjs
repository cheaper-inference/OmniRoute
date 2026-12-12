import assert from "node:assert/strict";
import childProcess from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, realpathSync, writeFileSync, rmSync } from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import * as native from "../../../bin/cli/runtime/nativeDeps.mjs";

function fixture(t, version = "13.0.3") {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "omni-consumer-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const pkg = join(root, "node_modules", "better-sqlite3");
  mkdirSync(pkg, { recursive: true });
  writeFileSync(
    join(pkg, "package.json"),
    JSON.stringify({
      name: "better-sqlite3",
      version,
      main: "index.cjs",
      scripts: { "build-release": "node-gyp clean && node-gyp rebuild --release --force_build=1" },
    })
  );
  writeFileSync(join(pkg, "binding.gyp"), "{}");
  return { root, pkg };
}

test("the packaged SQLite probe opens, queries and closes a database from the consumer tree", (t) => {
  const { root, pkg } = fixture(t);
  writeFileSync(
    join(pkg, "index.cjs"),
    `module.exports = class {
      constructor(name) { if (name !== ":memory:") throw Error(name); }
      prepare(sql) { return { get: () => ({ value: sql === "SELECT 42 AS value" ? 42 : 0 }) }; }
      close() {}
    }`
  );
  assert.equal(native.probeBetterSqlite(join(root, "dist")), true);
  writeFileSync(join(pkg, "index.cjs"), 'module.exports = function () { throw Error("broken"); }');
  assert.equal(native.probeBetterSqlite(join(root, "dist")), false);
});

test("healthy SQLite does zero package-manager work and a mismatched version cannot be repaired", (t) => {
  assert.equal(typeof native.probeBetterSqlite, "function");
  const { root } = fixture(t, "99.0.0");
  const run = () => assert.fail("unexpected npm invocation");
  assert.deepEqual(native.ensureBetterSqliteRuntime({ root, probe: () => true, run }), {
    betterSqlite: true,
  });
  assert.deepEqual(
    native.ensureBetterSqliteRuntime({ root, probe: () => false, run, silent: true }),
    {
      betterSqlite: false,
    }
  );
});

test("Termux repair runs the reviewed build script in the exact installed package", (t) => {
  assert.equal(typeof native.probeBetterSqlite, "function");
  const { root, pkg } = fixture(t);
  let repaired = false;
  const result = native.ensureBetterSqliteRuntime({
    root,
    env: { TERMUX_VERSION: "test", NPM_CONFIG_GLOBAL: "true" },
    probe: () => repaired,
    patchTermux: () => {},
    run: (args, options) => {
      assert.deepEqual(args, [
        "run",
        "build-release",
        "--ignore-scripts",
        "--offline",
        "--no-audit",
        "--no-fund",
      ]);
      assert.equal(options.cwd, pkg);
      assert.equal(options.timeout, 600_000);
      assert.equal(options.env.NPM_CONFIG_GLOBAL, undefined);
      assert.equal(options.env.GYP_DEFINES, "android_ndk_path=''");
      repaired = true;
      return { status: 0 };
    },
    silent: true,
  });
  assert.deepEqual(result, { betterSqlite: true });
});

test("explicit keytar preparation validates the installed version and the native result", (t) => {
  const { root } = fixture(t);
  const pkg = join(root, "node_modules", "keytar");
  mkdirSync(pkg);
  const manifest = join(pkg, "package.json");
  writeFileSync(manifest, JSON.stringify({ name: "keytar", version: "8.0.0" }));
  const run = () => assert.fail("unexpected keytar hook");
  assert.equal(
    native.prepareInstalledKeytar({ root, probe: () => false, run, silent: true }),
    false
  );
  writeFileSync(
    manifest,
    JSON.stringify({
      name: "keytar",
      version: "7.9.0",
      scripts: { install: "prebuild-install || npm run build", build: "node-gyp rebuild" },
    })
  );
  let prepared = false;
  assert.equal(
    native.prepareInstalledKeytar({
      root,
      platform: "linux",
      arch: "x64",
      probe: () => prepared,
      silent: true,
      run(args, options) {
        assert.deepEqual(args, ["run", "install", "--ignore-scripts", "--no-audit", "--no-fund"]);
        assert.equal(options.cwd, pkg);
        prepared = true;
        return { status: 0 };
      },
    }),
    true
  );
});

test("source build timeouts stay non-fatal and report the platform-specific deadline", (t) => {
  const { root } = fixture(t);
  const diagnostics = t.mock.method(console, "error", () => {});
  const result = native.ensureBetterSqliteRuntime({
    root,
    env: { TERMUX_VERSION: "test", npm_config_target_arch: "other" },
    probe: () => false,
    patchTermux: () => {},
    run(_args, options) {
      assert.equal(options.env.npm_config_target_arch, undefined);
      return { error: { code: "ETIMEDOUT" }, status: null };
    },
  });
  assert.deepEqual(result, { betterSqlite: false });
  assert.match(diagnostics.mock.calls[0].arguments[0], /timed out after 600s/);
});

test("a broken selected prebuild is replaced only after the new binding passes a native query", (t) => {
  const { root, pkg } = fixture(t);
  const prebuild = join(pkg, "prebuilds", "linux-x64.node");
  const binary = join(pkg, "build", "Release", "better_sqlite3.node");
  mkdirSync(join(pkg, "prebuilds"));
  mkdirSync(join(pkg, "lib"));
  writeFileSync(prebuild, "old");
  writeFileSync(
    join(pkg, "lib", "binding.js"),
    "exports.getPrebuildPath = () => " + JSON.stringify(prebuild)
  );
  const result = native.ensureBetterSqliteRuntime({
    root,
    platform: "linux",
    arch: "x64",
    probe(_app, _spawn, candidate) {
      if (candidate) return candidate === binary && readFileSync(candidate, "utf8") === "new";
      return readFileSync(prebuild, "utf8") === "new";
    },
    run() {
      mkdirSync(join(pkg, "build", "Release"), { recursive: true });
      writeFileSync(binary, "new");
      return { status: 0 };
    },
    silent: true,
  });
  assert.deepEqual(result, { betterSqlite: true });
  assert.equal(readFileSync(prebuild, "utf8"), "new");
});

test("SQLite probe reports a spawn exception as an unavailable binding", () => {
  assert.equal(
    native.probeBetterSqlite("/consumer/dist", () => {
      throw new Error("process launcher unavailable");
    }),
    false
  );
});

test("global SQLite repair uses the immediate npm hoist and rejects a farther ancestor", (t) => {
  const { root, pkg } = fixture(t);
  const modules = join(root, "node_modules");
  const globalInstall = join(modules, "omniroute");
  const nestedInstall = join(root, "workspace", "omniroute");
  mkdirSync(globalInstall);
  mkdirSync(nestedInstall, { recursive: true });

  const diagnostic = t.mock.method(console, "error", () => {});
  const spawn = t.mock.method(childProcess, "spawnSync", () => ({ status: 0 }));
  syncBuiltinESMExports();
  t.after(() => {
    spawn.mock.restore();
    syncBuiltinESMExports();
  });
  const options = {
    platform: "linux",
    force: true,
    probe: () => true,
    env: { HOME: root, DATA_DIR: join(root, "data"), NPM_CONFIG_SCRIPT_SHELL: "other" },
  };

  assert.deepEqual(native.ensureBetterSqliteRuntime({ ...options, root: globalInstall }), {
    betterSqlite: true,
  });
  assert.equal(spawn.mock.callCount(), 1);
  const [command, args, spawnOptions] = spawn.mock.calls[0].arguments;
  const buildArgs = [
    "run",
    "build-release",
    "--ignore-scripts",
    "--offline",
    "--no-audit",
    "--no-fund",
  ];
  if (process.platform === "win32") {
    assert.equal(command, ["npm.cmd", ...buildArgs].join(" "));
    assert.deepEqual(args, []);
    assert.equal(spawnOptions.shell, true);
  } else {
    assert.equal(command, "npm");
    assert.deepEqual(args, buildArgs);
    assert.equal(spawnOptions.shell, false);
  }
  assert.equal(spawnOptions.cwd, pkg);
  assert.equal(spawnOptions.stdio, "inherit");
  assert.equal(spawnOptions.timeout, 300_000);
  assert.equal(spawnOptions.env.NPM_CONFIG_SCRIPT_SHELL, undefined);

  assert.deepEqual(native.ensureBetterSqliteRuntime({ ...options, root: nestedInstall }), {
    betterSqlite: false,
  });
  assert.equal(spawn.mock.callCount(), 1);
  assert.match(
    diagnostic.mock.calls[0].arguments[0],
    /unexpected installed path for better-sqlite3/
  );
});

test("SQLite repair rejects an unsupported platform and an unreviewed build before spawning", (t) => {
  const { root, pkg } = fixture(t);
  const error = t.mock.method(console, "error", () => {});
  const run = t.mock.fn(() => ({ status: 0 }));
  const options = {
    root,
    arch: "x64",
    env: { HOME: root, DATA_DIR: join(root, "data") },
    probe: () => false,
    run,
  };
  assert.deepEqual(native.ensureBetterSqliteRuntime({ ...options, platform: "freebsd" }), {
    betterSqlite: false,
  });
  assert.match(error.mock.calls[0].arguments[0], /unsupported SQLite repair platform freebsd-x64/);

  const manifest = join(pkg, "package.json");
  const sqlite = JSON.parse(readFileSync(manifest, "utf8"));
  sqlite.scripts["build-release"] = "unreviewed-build";
  writeFileSync(manifest, JSON.stringify(sqlite));
  assert.deepEqual(native.ensureBetterSqliteRuntime({ ...options, platform: "linux" }), {
    betterSqlite: false,
  });
  assert.match(
    error.mock.calls[1].arguments[0],
    /installed better-sqlite3 has no reviewed source build/
  );
  assert.equal(run.mock.callCount(), 0);
});

test("Termux repair patches the cached Node headers before building and tolerates missing or unreadable headers", (t) => {
  const { root } = fixture(t);
  const include = join(root, ".cache", "node-gyp", process.versions.node, "include", "node");
  const commonGypi = join(include, "common.gypi");
  const warning = t.mock.method(console, "warn", () => {});
  const log = t.mock.method(console, "log", () => {});
  const run = t.mock.fn(() => ({ status: 0 }));
  const repair = () =>
    native.ensureBetterSqliteRuntime({
      root,
      platform: "android",
      env: { HOME: root, DATA_DIR: join(root, "data") },
      force: true,
      probe: () => true,
      run,
    });

  assert.deepEqual(repair(), { betterSqlite: true });
  assert.match(warning.mock.calls[0].arguments[0], /common\.gypi not found.*skipping patch/);

  mkdirSync(commonGypi, { recursive: true });
  assert.deepEqual(repair(), { betterSqlite: true });
  assert.match(warning.mock.calls[1].arguments[0], /Could not patch common\.gypi/);
  rmSync(commonGypi, { recursive: true });

  writeFileSync(commonGypi, "{ 'variables': { 'node_use_openssl%': 'true' } }");
  assert.deepEqual(repair(), { betterSqlite: true });
  const patched =
    "{ 'variables': {\n      'android_ndk_path%': '', 'node_use_openssl%': 'true' } }";
  assert.equal(readFileSync(commonGypi, "utf8"), patched);
  assert.deepEqual(repair(), { betterSqlite: true });
  assert.equal(readFileSync(commonGypi, "utf8"), patched);
  assert.equal(run.mock.callCount(), 4);
  assert.equal(run.mock.calls[2].arguments[1].env.GYP_DEFINES, "android_ndk_path=''");
  assert.equal(log.mock.callCount(), 1);
  assert.match(log.mock.calls[0].arguments[0], /Patched common\.gypi for Android/);
});

test("SQLite repair leaves the selected prebuild in place when the replacement fails its query", (t) => {
  const { root, pkg } = fixture(t);
  const prebuild = join(pkg, "prebuilds", "linux-x64.node");
  const binaryDir = join(pkg, "build", "Release");
  const binary = join(binaryDir, "better_sqlite3.node");
  mkdirSync(join(pkg, "prebuilds"));
  mkdirSync(join(pkg, "lib"));
  mkdirSync(binaryDir, { recursive: true });
  writeFileSync(prebuild, "installed binding");
  writeFileSync(binary, "unusable build");
  writeFileSync(
    join(pkg, "lib", "binding.js"),
    "exports.getPrebuildPath = () => " + JSON.stringify(prebuild)
  );
  const error = t.mock.method(console, "error", () => {});
  const probe = t.mock.fn(() => false);
  const result = native.ensureBetterSqliteRuntime({
    root,
    platform: "linux",
    env: { HOME: root, DATA_DIR: join(root, "data") },
    probe,
    run: () => ({ status: 0 }),
  });
  assert.deepEqual(result, { betterSqlite: false });
  assert.deepEqual(probe.mock.calls.at(-1).arguments, [join(root, "app"), undefined, binary]);
  assert.equal(readFileSync(prebuild, "utf8"), "installed binding");
  assert.match(error.mock.calls[0].arguments[0], /better-sqlite3 build or native query failed/);
});

test("keytar preparation refuses unreviewed hooks and skips its hook when the binding already loads", (t) => {
  const { root } = fixture(t);
  const keytar = join(root, "node_modules", "keytar");
  mkdirSync(keytar);
  writeFileSync(
    join(keytar, "package.json"),
    JSON.stringify({ name: "keytar", version: "7.9.0", scripts: { install: "unreviewed-hook" } })
  );
  const error = t.mock.method(console, "error", () => {});
  const run = t.mock.fn(() => ({ status: 0 }));
  const options = { root, platform: "linux", arch: "x64", env: { HOME: root }, run };
  assert.equal(native.prepareInstalledKeytar({ ...options, arch: "riscv64" }), false);
  assert.match(error.mock.calls[0].arguments[0], /unsupported keytar platform linux-riscv64/);
  assert.equal(native.prepareInstalledKeytar(options), false);
  assert.match(error.mock.calls[1].arguments[0], /keytar has no reviewed install\/build scripts/);

  // Use a second install because Node caches failed CommonJS path lookups.
  const { root: readyRoot } = fixture(t);
  const readyKeytar = join(readyRoot, "node_modules", "keytar");
  mkdirSync(readyKeytar);
  writeFileSync(join(readyKeytar, "package.json"), '{"name":"keytar","version":"7.9.0"}');
  writeFileSync(join(readyKeytar, "index.js"), "exports.getPassword = async () => null;");
  assert.equal(native.prepareInstalledKeytar({ ...options, root: readyRoot }), true);
  assert.equal(run.mock.callCount(), 0);
});
