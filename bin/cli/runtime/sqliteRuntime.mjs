import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { join, resolve, sep } from "node:path";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { validateBinaryMagic, platformBinaryLabel } from "./magicBytes.mjs";
import { npmExecInvocation } from "../npm-exec.mjs";

const RUNTIME_DIR = join(homedir(), ".omniroute", "runtime");
// Exported so the packaging coherence guard (tests/unit/pack-boot-runtime-paths.test.ts)
// can assert this stays on the same major as optionalDependencies.better-sqlite3 (#11242).
// #20998 / #21001: EXACT pin, equal to the version locked in package-lock.json.
// A caret range here made the lazy fallback resolve whatever the registry served
// that day, outside the lockfile's integrity guarantees. The drift guard in
// tests/unit/security-remediation-20998.test.mjs compares it to the lockfile.
export const BETTER_SQLITE3_VERSION = "better-sqlite3@13.2.0";

let resolvedCached = null;

// Native ESM cannot import a directory URL, so resolve the installed package's
// main entry file first (same rule as trayRuntime.systrayModuleSpecifier) and
// reject an entry that escapes the validated runtime package directory.
function betterSqlite3ModuleSpecifier(runtimeDir, pkgRoot) {
  const runtimeRequire = createRequire(join(runtimeDir, "package.json"));
  const entry = realpathSync(runtimeRequire.resolve("better-sqlite3"));
  const realPackageRoot = realpathSync(pkgRoot);
  if (!entry.startsWith(`${realPackageRoot}${sep}`)) {
    throw new Error("better-sqlite3 entry resolves outside the runtime package");
  }
  return pathToFileURL(entry).href;
}

/**
 * Resolves a SQLite driver through a 5-step fallback chain:
 *   1. Bundled better-sqlite3 (optionalDependency)
 *   2. Runtime-installed better-sqlite3 in ~/.omniroute/runtime/
 *   3. Lazy npm install into runtime dir — OPT-IN (allowInstall, default true)
 *   4. node:sqlite (Node ≥22.5 stdlib)
 *   5. sql.js (bundled WASM, always available)
 *
 * #21001: the postinstall warm-up calls this with { allowInstall: false } so an
 * `npm install` of OmniRoute can never reach the network through step 3. Only
 * an interactive CLI/startup resolution may install, and then only the exact
 * locked version above.
 *
 * Returns { driver, source } where source is one of:
 *   "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js"
 */
export async function loadSqliteRuntime({ allowInstall = true } = {}) {
  if (resolvedCached) return resolvedCached;

  if (process.versions.bun) {
    try {
      const bunSqlite = await import("bun:sqlite");
      resolvedCached = {
        driver: { kind: "bun-sqlite", Database: bunSqlite.Database },
        source: "bun-sqlite",
      };
      return resolvedCached;
    } catch {}
  }

  const bundled = await tryLoadBundled();
  if (bundled) {
    resolvedCached = { driver: bundled, source: "bundled" };
    return resolvedCached;
  }

  const runtimeInstalled = await tryLoadRuntimeInstalled();
  if (runtimeInstalled) {
    resolvedCached = { driver: runtimeInstalled, source: "runtime" };
    return resolvedCached;
  }

  if (allowInstall) {
    try {
      await installRuntime();
      const after = await tryLoadRuntimeInstalled();
      if (after) {
        resolvedCached = { driver: after, source: "runtime-installed-now" };
        return resolvedCached;
      }
    } catch (err) {
      console.warn(`[omniroute] runtime install failed: ${err.message}`);
    }
  }

  try {
    const nodeSqlite = await import("node:sqlite");
    resolvedCached = {
      driver: { kind: "node-sqlite", DatabaseSync: nodeSqlite.DatabaseSync },
      source: "node-sqlite",
    };
    return resolvedCached;
  } catch {}

  const sqljs = await import("sql.js");
  resolvedCached = {
    driver: { kind: "sql-js", initSqlJs: sqljs.default ?? sqljs.initSqlJs },
    source: "sql-js",
  };
  return resolvedCached;
}

async function tryLoadBundled() {
  try {
    const mod = await import("better-sqlite3");
    return { kind: "better-sqlite3", Database: mod.default ?? mod };
  } catch {
    return null;
  }
}

async function tryLoadRuntimeInstalled() {
  const runtimeNodeModules = resolve(RUNTIME_DIR, "node_modules");
  const pkgRoot = resolve(runtimeNodeModules, "better-sqlite3");
  if (!pkgRoot.startsWith(`${runtimeNodeModules}${sep}`)) return null;
  const manifestPath = join(pkgRoot, "package.json");
  if (!existsSync(manifestPath)) return null;
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    if (
      !manifest ||
      typeof manifest !== "object" ||
      `better-sqlite3@${manifest.version}` !== BETTER_SQLITE3_VERSION
    ) {
      return null;
    }
  } catch {
    return null;
  }

  const buildDir = join(pkgRoot, "build", "Release");
  if (existsSync(buildDir)) {
    const nodeFile = readdirSync(buildDir).find((f) => f.endsWith(".node"));
    if (nodeFile) {
      const magic = validateBinaryMagic(join(buildDir, nodeFile));
      const expected = platformBinaryLabel();
      if (!magic || (magic !== expected && magic !== "macho-le" && magic !== "macho-fat")) {
        console.warn(
          `[omniroute] runtime sqlite binary magic mismatch (${magic} ≠ ${expected}) — skipping`
        );
        return null;
      }
    }
  }

  try {
    const mod = await import(
      /* webpackIgnore: true */ betterSqlite3ModuleSpecifier(RUNTIME_DIR, pkgRoot)
    );
    return { kind: "better-sqlite3", Database: mod.default ?? mod };
  } catch {
    return null;
  }
}

function ensureRuntimeDir() {
  if (!existsSync(RUNTIME_DIR)) mkdirSync(RUNTIME_DIR, { recursive: true });
  const pkg = join(RUNTIME_DIR, "package.json");
  if (!existsSync(pkg)) {
    writeFileSync(
      pkg,
      JSON.stringify({ name: "omniroute-runtime", private: true, type: "commonjs" }),
      "utf-8"
    );
  }
}

export function buildRuntimeInstallInvocation(platform = process.platform) {
  const npm = platform === "win32" ? "npm.cmd" : "npm";
  // On Windows npm is a .cmd wrapper that Node 24 refuses to spawn without a
  // shell, so the prefix travels via npm's documented `npm_config_prefix` env
  // form instead of argv; every argv token stays a static literal. `cwd` also
  // points at RUNTIME_DIR because npm's local install destination follows the
  // working project, not npm_config_prefix. Off Windows there is no shell and
  // the prefix is a normal argv element (#23705).
  const args =
    platform === "win32"
      ? ["install", BETTER_SQLITE3_VERSION, "--no-audit", "--no-fund", "--silent"]
      : [
          "install",
          "--prefix",
          RUNTIME_DIR,
          BETTER_SQLITE3_VERSION,
          "--no-audit",
          "--no-fund",
          "--silent",
        ];
  const [command, commandArgs, execOptions] = npmExecInvocation(platform, npm, args, {
    stdio: ["ignore", "ignore", "pipe"],
    timeoutMs: 180_000,
  });
  const env =
    platform === "win32" ? { ...process.env, npm_config_prefix: RUNTIME_DIR } : process.env;
  return { command, args: commandArgs, options: { ...execOptions, cwd: RUNTIME_DIR, env } };
}

export async function installRuntime() {
  ensureRuntimeDir();
  const { command, args, options } = buildRuntimeInstallInvocation();
  // execFileSync keeps every value an argv element (or an env value on
  // Windows): a HOME (and therefore RUNTIME_DIR) containing shell
  // metacharacters can never be interpreted by a shell during the cold-start
  // install (#23705).
  execFileSync(command, args, options);
}

/** Clears the cached resolved driver (for testing). */
export function clearRuntimeCache() {
  resolvedCached = null;
}
