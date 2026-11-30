import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import * as native from "../../../bin/cli/runtime/nativeDeps.mjs";

function fixture(t, version = "13.0.3") {
  const root = mkdtempSync(join(tmpdir(), "omni-consumer-"));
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
