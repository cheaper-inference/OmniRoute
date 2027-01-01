#!/usr/bin/env node
/**
 * check:fresh-install-natives — resolves our declared dependencies the way a user's
 * `npm install -g omniroute` does, and compares the native packages with package-lock.json.
 *
 * npm ignores our lockfile and our `overrides` when omniroute is the package being installed, so a
 * range such as ^4.3.2 follows upstream releases with no commit here. @huggingface/transformers
 * 4.4.0 did that: npm nested onnxruntime-node 1.31.1 next to our 1.30.0, and two versions of one
 * native library do not load in the same process.
 *
 * It only reads registry metadata: no package is downloaded, installed or executed.
 *
 * Exit codes: 0 = every native package resolves to one version (versions newer than the lockfile
 * are listed) · 1 = a native package resolves to several versions · 2 = npm did not resolve.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { isolatedNpmEnv, runSmokeNpm } from "./check-pack-boot.mjs";

const ATTEMPTS = 2;
const RESOLVE_TIMEOUT_MS = 5 * 60_000;
const MODULES = "node_modules/";

/** The manifest npm sees on a user's machine: our ranges, without `overrides`, scripts or dev dependencies. */
export function freshInstallManifest({ dependencies, optionalDependencies }) {
  return {
    name: "omniroute-fresh-install",
    version: "0.0.0",
    private: true,
    dependencies,
    optionalDependencies,
  };
}

const packageName = (key) => key.slice(key.lastIndexOf(MODULES) + MODULES.length);

/** Version list per package name, without dev-only entries and workspaces. */
function versionsByName(packages) {
  const versions = new Map();
  for (const [key, entry] of Object.entries(packages)) {
    if (!key.includes(MODULES) || entry.link || entry.dev) continue;
    const name = packageName(key);
    if (!versions.has(name)) versions.set(name, new Set());
    versions.get(name).add(entry.version);
  }
  return versions;
}

/**
 * Packages that carry or load a native binary: platform packages, packages with an install script,
 * packages that pick a platform package, and everything we declare as an optional dependency.
 */
function nativePackages(packages) {
  const entries = Object.entries(packages).filter(([key]) => key.includes(MODULES));
  const platform = new Set(
    entries
      .filter(([, entry]) => entry.os || entry.cpu || entry.libc)
      .map(([key]) => packageName(key))
  );
  const loaders = new Set(Object.keys(packages[""]?.optionalDependencies ?? {}));
  const platformBinaries = new Set();
  for (const [key, entry] of entries) {
    if (entry.hasInstallScript) loaders.add(packageName(key));
    for (const name of Object.keys(entry.optionalDependencies ?? {})) {
      if (!platform.has(name)) continue;
      platformBinaries.add(name);
      loaders.add(packageName(key));
    }
  }
  return { all: new Set([...platform, ...loaders]), platformBinaries };
}

/** The copy of `name` that the package at `from` loads, by Node's lookup up the tree. */
function resolvedKey(packages, from, name) {
  for (let base = from; ;) {
    const key = `${base ? `${base}/` : ""}${MODULES}${name}`;
    if (packages[key]) return key;
    if (!base) return null;
    const parent = base.lastIndexOf(`/${MODULES}`);
    base = parent === -1 ? "" : base.slice(0, parent);
  }
}

/** "1.31.1 (@huggingface/transformers@4.4.0)" for each installed version of `name`. */
function describeCopies(packages, name) {
  const requesters = new Map();
  for (const [from, entry] of Object.entries(packages)) {
    if (!entry.dependencies?.[name] && !entry.optionalDependencies?.[name]) continue;
    const key = resolvedKey(packages, from, name);
    if (!key) continue;
    const { version } = packages[key];
    const requester = from ? `${packageName(from)}@${entry.version}` : "omniroute";
    requesters.set(version, [...(requesters.get(version) ?? []), requester]);
  }
  return [...requesters].map(([version, names]) => `${version} (${names.join(", ")})`).sort();
}

/**
 * `duplicated`: native packages a fresh install gets in several versions, when our lockfile does
 * not already hold them all. `moved`: native packages that resolve outside the lockfile's version.
 */
export function compareFreshInstall(freshPackages, lockPackages) {
  const fresh = versionsByName(freshPackages);
  const locked = versionsByName(lockPackages);
  const natives = nativePackages(freshPackages);
  const duplicated = [];
  const moved = [];
  for (const name of [...natives.all].sort()) {
    const versions = [...(fresh.get(name) ?? [])].sort();
    const tested = locked.get(name) ?? new Set();
    if (versions.every((version) => tested.has(version))) continue;
    if (versions.length > 1) {
      duplicated.push({ name, copies: describeCopies(freshPackages, name) });
    } else if (!natives.platformBinaries.has(name)) {
      moved.push({ name, locked: [...tested].sort().join(", ") || "none", fresh: versions[0] });
    }
  }
  return { total: natives.all.size, duplicated, moved };
}

/** Exit code and report lines for one comparison. */
export function reportFreshInstall({ total, duplicated, moved }) {
  const lines = duplicated.map(
    ({ name, copies }) =>
      `❌ ${name} resolves to ${copies.length} versions on a fresh install: ${copies.join(" + ")}`
  );
  if (duplicated.length > 0) {
    lines.push("Pin the dependency that brings the second version, or move both together.");
  }
  const newer = moved.map(({ name, locked, fresh }) => `${name} ${locked} → ${fresh}`).join(", ");
  lines.push(
    `${total} native packages checked, ${duplicated.length} duplicated, ` +
      `${moved.length} outside package-lock.json${newer ? `: ${newer}` : ""}`
  );
  return { code: duplicated.length > 0 ? 1 : 0, lines };
}

/** The `packages` map of the lockfile npm writes for a fresh install; throws when npm fails. */
function resolveFreshInstall(manifest, workDir) {
  fs.writeFileSync(path.join(workDir, "package.json"), JSON.stringify(manifest));
  const args = [
    "install",
    "--package-lock-only",
    "--ignore-scripts",
    "--include=optional",
    "--no-audit",
    "--no-fund",
    "--cache",
    path.join(workDir, "npm-cache"),
  ];
  let failure = "";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    const run = runSmokeNpm(args, {
      cwd: workDir,
      env: isolatedNpmEnv(workDir),
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      timeout: RESOLVE_TIMEOUT_MS,
    });
    if (run.status === 0) {
      return JSON.parse(fs.readFileSync(path.join(workDir, "package-lock.json"), "utf8")).packages;
    }
    const errors = String(run.stderr ?? "")
      .split("\n")
      .filter((line) => line.startsWith("npm error"));
    failure = run.error?.message || errors.slice(0, 3).join(" | ") || `exit ${run.status}`;
  }
  throw new Error(`npm did not resolve the dependencies in ${ATTEMPTS} attempts: ${failure}`);
}

function main() {
  const readJson = (file) => JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-fresh-install-"));
  try {
    const fresh = resolveFreshInstall(freshInstallManifest(readJson("package.json")), workDir);
    const comparison = compareFreshInstall(fresh, readJson("package-lock.json").packages);
    const { code, lines } = reportFreshInstall(comparison);
    for (const line of lines) console.log(`[fresh-install] ${line}`);
    return code;
  } catch (e) {
    console.error(`[fresh-install] ${e.message}`);
    return 2;
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  process.exitCode = main();
}
