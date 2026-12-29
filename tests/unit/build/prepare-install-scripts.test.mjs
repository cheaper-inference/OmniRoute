import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("../../../scripts/ci/prepare-install-scripts.mjs", import.meta.url)
);

function fixture(t, name = "bun") {
  const cwd = mkdtempSync(join(tmpdir(), "omni install & scripts-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  function write(path, content) {
    const file = join(cwd, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, typeof content === "string" ? content : JSON.stringify(content));
    return file;
  }

  const path = `node_modules/${name}`;
  const bun = name === "bun";
  const hook = bun ? "install.js" : "postinstall.mjs";
  const profile = bun ? "ci-bun-gates" : "opencode-integration";
  const version = process.version.slice(1);
  const platform = process.platform === "win32" ? "windows" : process.platform;
  const bin = bun ? "bun" : "opencode";
  const arch = bun && process.arch === "arm64" ? "aarch64" : process.arch;
  const binName = `${bun ? "@oven/" : ""}${bin}-${platform}-${arch}`;
  const binPath = `node_modules/${binName}/bin/${bin}${process.platform === "win32" ? ".exe" : ""}`;
  const locked = {
    version,
    integrity: "fixture-integrity",
    resolved: "https://example.invalid/bun.tgz",
    hasInstallScript: true,
  };
  write("package-lock.json", {
    lockfileVersion: 3,
    packages: {
      "": { name: "fixture" },
      [path]: locked,
      [`node_modules/${binName}`]: {
        version,
        optional: true,
        os: [process.platform],
        cpu: [process.arch],
      },
    },
  });
  const policyPath = "config/quality/npm-install-scripts.json";
  const policy = {
    schemaVersion: 1,
    lockfiles: {
      "package-lock.json": [
        {
          path,
          name,
          version,
          integrity: locked.integrity,
          resolved: locked.resolved,
          decision: "allow",
          profiles: [profile],
          command: `node ${path}/${hook}`,
          reason: "fixture",
        },
      ],
    },
  };
  write(policyPath, policy);
  const manifest = { name, version, optionalDependencies: { [binName]: version } };
  write(`${path}/package.json`, manifest);
  write(`node_modules/${binName}/package.json`, { name: binName, version });
  write(
    `${path}/${hook}`,
    `
    ${
      bun
        ? 'const fs = require("node:fs"), path = require("node:path");'
        : 'import fs from "node:fs"; import path from "node:path"; const __dirname = import.meta.dirname;'
    }
    fs.mkdirSync(path.join(__dirname, "bin"), { recursive: true });
    fs.${bun ? "rename" : "copyFile"}Sync(path.join(__dirname, "../../", ${JSON.stringify(binPath)}), path.join(__dirname, "bin/${bin}.exe"));
    fs.writeFileSync(path.join(__dirname, "prepared"), "yes");
  `
  );
  const source = write(binPath, "");
  copyFileSync(process.execPath, source);
  return {
    cwd,
    manifest,
    source,
    write,
    updateCommand(command) {
      policy.lockfiles["package-lock.json"][0].command = command;
      write(policyPath, policy);
    },
    run: (...args) =>
      spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8", timeout: 10000 }),
    prepared: () => existsSync(join(cwd, path, "prepared")),
  };
}

test("a reviewed profile prepares the installed binary and verifies it on a cache hit", (t) => {
  const f = fixture(t);
  const result = f.run("--profile", "ci-bun-gates");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(f.prepared(), true);
  assert.equal(existsSync(f.source), false);
  f.write("node_modules/bun/install.js", "process.exit(23)");
  const hit = f.run("--profile", "ci-bun-gates", "--verify");
  assert.equal(hit.status, 0, hit.stderr);
  rmSync(join(f.cwd, "node_modules/bun/bin/bun.exe"));
  assert.notEqual(f.run("--profile", "ci-bun-gates", "--verify").status, 0);
});

test("dry runs and missing profiles do not execute hooks", (t) => {
  const f = fixture(t);
  const dry = f.run("--profile", "ci-bun-gates", "--dry-run");
  assert.equal(dry.status, 0, dry.stderr);
  assert.match(dry.stdout, /node node_modules\/bun\/install\.js/);
  assert.equal(f.run().status, 0);
  assert.equal(f.prepared(), false);
});

test("the hook cannot run with wrong installed identity or an absent optional executable", (t) => {
  const f = fixture(t);
  f.write("node_modules/bun/package.json", { ...f.manifest, version: "0.0.0" });
  const drift = f.run("--profile", "ci-bun-gates");
  assert.notEqual(drift.status, 0);
  assert.match(drift.stderr, /bun.*name\/version/i);
  f.write("node_modules/bun/package.json", f.manifest);
  rmSync(f.source);
  const missing = f.run("--profile", "ci-bun-gates");
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /optional.*binary/i);
  assert.equal(f.prepared(), false);
});

test("a failed reviewed hook fails preparation", (t) => {
  const f = fixture(t);
  f.write("node_modules/bun/install.js", "process.exit(23)");
  const result = f.run("--profile", "ci-bun-gates");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /bun.*23/i);
});

test("the OpenCode profile uses the installed platform package", (t) => {
  const f = fixture(t, "opencode-ai");
  const run = f.run("--profile", "opencode-integration");
  assert.equal(run.status, 0, run.stderr);
  assert.equal(f.prepared(), true);
  assert.equal(existsSync(f.source), true);
  assert.equal(f.run("--profile", "opencode-integration", "--verify").status, 0);
});

test("unrecognized profiles and commands fail before running a hook", (t) => {
  const f = fixture(t);
  const unknown = f.run("--profile", "opencode-integration");
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /unknown install scripts profile/);
  f.updateCommand("node node_modules/bun/install.js && node node_modules/bun/other.js");
  const command = f.run("--profile", "ci-bun-gates");
  assert.notEqual(command.status, 0);
  assert.match(command.stderr, /unrecognized binary hook command/);
  assert.equal(f.prepared(), false);
});
