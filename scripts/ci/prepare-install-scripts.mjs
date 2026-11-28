#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, realpathSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { checkLockfile } from "../check/check-install-scripts.mjs";
import { isNativeExecutable } from "../build/buildToolRunner.mjs";
import { resolveBundledNpmEntry } from "../build/resolveNpmEntry.ts";

const LOCKFILE = "package-lock.json";
const POLICY = "config/quality/npm-install-scripts.json";
const WINDOWS = process.platform === "win32";
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

function checkFile(file) {
  assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), `missing file ${file}`);
  assert.equal(realpathSync(file), file, `unexpected real path for ${file}`);
}

function installedPackage(root, path, name, version) {
  const dir = join(root, path);
  const file = join(dir, "package.json");
  checkFile(file);
  const manifest = readJson(file);
  assert.ok(
    manifest.name === name && manifest.version === version,
    `${path}: installed name/version differs from ${name}@${version}`
  );
  return { dir, file, manifest };
}

function checkVersion(binary, version) {
  checkFile(binary);
  assert.ok(isNativeExecutable(binary), `${binary}: expected a native executable`);
  const result = spawnSync(binary, ["--version"], {
    encoding: "utf8",
    timeout: 15000,
    windowsHide: true,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, `${binary} --version failed: ${result.stderr || result.signal}`);
  assert.equal(result.stdout.trim().replace(/^v/, ""), version, `${binary}: unexpected version`);
}

function prepareBinary({ root, lock, entry, pkg, dryRun, verify }) {
  const bun = entry.name === "bun";
  const hook = bun ? "install.js" : "postinstall.mjs";
  assert.equal(entry.command, `node ${entry.path}/${hook}`, "unrecognized binary hook command");
  const destination = join(pkg.dir, "bin", bun ? "bun.exe" : "opencode.exe");
  if (verify) {
    checkVersion(destination, entry.version);
    return;
  }

  const requireFromPackage = createRequire(pkg.file);
  const libc =
    process.platform === "linux"
      ? process.report.getReport().header.glibcVersionRuntime
        ? "glibc"
        : "musl"
      : undefined;
  const candidates = Object.entries(pkg.manifest.optionalDependencies ?? {}).filter(
    ([name, version]) => {
      const locked = lock.packages[`node_modules/${name}`];
      return (
        locked?.optional &&
        locked.version === version &&
        locked.os?.includes(process.platform) &&
        locked.cpu?.includes(process.arch) &&
        (!locked.libc || locked.libc.includes(libc))
      );
    }
  );
  assert.ok(candidates.length > 0, "no optional binary matches the locked platform");
  for (const [name, version] of candidates) {
    const optional = installedPackage(root, `node_modules/${name}`, name, version);
    const bin = bun ? "bun" : "opencode";
    const binSubpath = `bin/${bin}${WINDOWS ? ".exe" : ""}`;
    const binary = join(optional.dir, binSubpath);
    // Bun moves the optional binary to its final location during installation.
    if (bun && !statSync(binary, { throwIfNoEntry: false }) && isNativeExecutable(destination)) {
      checkFile(destination);
      if (!dryRun) checkVersion(destination, entry.version);
      console.log(`[prepare-install-scripts] ${entry.name}: binary already materialized`);
      return;
    }
    assert.ok(
      statSync(binary, { throwIfNoEntry: false })?.isFile(),
      `missing optional binary ${binary}`
    );
    checkFile(binary);
    assert.ok(isNativeExecutable(binary), `${binary}: expected a native executable`);
    assert.equal(
      requireFromPackage.resolve(bun ? `${name}/${binSubpath}` : `${name}/package.json`),
      bun ? binary : optional.file,
      `optional binary ${name} resolves outside the locked location`
    );
    // Bun's hook would fetch a replacement if the local executable failed to run.
    if (bun && !dryRun) checkVersion(binary, version);
  }

  const script = join(pkg.dir, hook);
  checkFile(script);
  if (dryRun) return;
  // The upstream hook picks arm64 on Rosetta, while npm installed the x64 optional.
  if (bun && process.platform === "darwin" && process.arch === "x64") {
    const translated = spawnSync("sysctl", ["-n", "sysctl.proc_translated"], {
      encoding: "utf8",
      timeout: 1500,
    });
    assert.notEqual(
      translated.stdout?.trim(),
      "1",
      "use arm64 Node to prepare Bun on Apple Silicon"
    );
  }
  const result = spawnSync(process.execPath, [script], {
    cwd: pkg.dir,
    env: { ...process.env, npm_config_ignore_scripts: "true", npm_config_offline: "true" },
    stdio: "inherit",
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, `hook failed (exit ${result.status ?? result.signal})`);
  checkVersion(destination, entry.version);
}

function prepareKeytar({ root, entry, pkg, dryRun, verify }) {
  const args = ["rebuild", "--ignore-scripts=false", "--foreground-scripts"];
  assert.equal(
    entry.command,
    `npm ${args.join(" ")} keytar@${entry.version}`,
    "unrecognized rebuild command"
  );
  if (dryRun) return;
  if (!verify) {
    const npm = resolveBundledNpmEntry("npm-cli.js");
    assert.ok(npm || !WINDOWS, "npm-cli.js is required for a shell-free Windows rebuild");
    // npm's name@version selector can match multiple copies. Its directory selector
    // scopes the reviewed rebuild to the exact package we just validated.
    const location = join(root, entry.path);
    const result = spawnSync(
      npm ? process.execPath : "npm",
      npm ? [npm, ...args, location] : [...args, location],
      {
        cwd: root,
        stdio: "inherit",
      }
    );
    assert.ifError(result.error);
    assert.equal(result.status, 0, `rebuild failed (exit ${result.status ?? result.signal})`);
  }
  checkFile(join(pkg.dir, "build", "Release", "keytar.node"));
  assert.equal(
    typeof createRequire(pkg.file)(pkg.dir).getPassword,
    "function",
    "keytar binding did not load"
  );
}

function main() {
  const { values } = parseArgs({
    options: {
      profile: { type: "string" },
      "dry-run": { type: "boolean" },
      verify: { type: "boolean" },
    },
  });
  const profile = values.profile;
  if (profile === undefined) return;
  const dryRun = values["dry-run"];
  const verify = values.verify;
  assert.ok(!(dryRun && verify), "choose either --dry-run or --verify");

  const root = realpathSync(process.cwd());
  const policy = readJson(join(root, POLICY));
  const decisions = policy.lockfiles?.[LOCKFILE];
  assert.ok(
    policy.schemaVersion === 1 && Array.isArray(decisions),
    "invalid install scripts policy"
  );
  const lock = readJson(join(root, LOCKFILE));
  const errors = checkLockfile(LOCKFILE, lock, decisions);
  assert.equal(errors.length, 0, errors.join("\n"));

  const allowed = decisions.filter(
    (entry) => entry.decision === "allow" && entry.profiles.includes(profile)
  );
  assert.ok(allowed.length > 0, `unknown install scripts profile '${profile}'`);
  for (const entry of allowed) {
    try {
      assert.ok(
        !entry.platforms || entry.platforms.includes(process.platform),
        `unsupported platform ${process.platform}`
      );
      const pkg = installedPackage(root, entry.path, entry.name, entry.version);
      if (!verify)
        console.log(`[prepare-install-scripts] ${dryRun ? "dry run" : "run"}: ${entry.command}`);
      const context = { root, lock, entry, pkg, dryRun, verify };
      if (entry.name === "bun" || entry.name === "opencode-ai") prepareBinary(context);
      else if (entry.name === "keytar") prepareKeytar(context);
      else throw new Error("no preparation rule for this package");
      if (verify) console.log(`[prepare-install-scripts] verified ${entry.name}@${entry.version}`);
    } catch (error) {
      throw new Error(`${profile} ${entry.path}@${entry.version}: ${error.message}`, {
        cause: error,
      });
    }
  }
}

try {
  main();
} catch (error) {
  console.error(`[prepare-install-scripts] ${error.message}`);
  process.exitCode = 1;
}
