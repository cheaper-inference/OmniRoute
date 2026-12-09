#!/usr/bin/env node

/**
 * OmniRoute — Postinstall Native Module Fix
 *
 * The npm package ships with a Next.js standalone build that includes
 * native modules compiled for the build platform (Linux x64) inside
 * dist/node_modules/. However, npm also installs these as top-level
 * dependencies (in the root node_modules/), correctly compiled for
 * the user's platform.
 *
 * This script copies the correctly-built native binaries from the root
 * into the standalone dist directory — no rebuild or build tools needed.
 *
 * Modules repaired:
 *   - better-sqlite3 (SQLite bindings)
 *   - wreq-js (TLS client for OAuth and web-cookie providers)
 *   - sql.js (WASM SQLite fallback runtime)
 *   - node-machine-id (local CLI machine-token server runtime)
 *
 * Fixes: https://github.com/cheaper-inference/OmniRoute/issues/129
 * Fixes: https://github.com/cheaper-inference/OmniRoute/issues/321
 * Fixes: https://github.com/cheaper-inference/OmniRoute/issues/426
 * Fixes: https://github.com/cheaper-inference/OmniRoute/issues/1634
 * Fixes: https://github.com/cheaper-inference/OmniRoute/issues/7802
 */

import { copyFileSync, cpSync, existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { isNativeBinaryCompatible } from "./native-binary-compat.mjs";
import { getBetterSqlitePrebuildTarget } from "./betterSqlitePrebuildTarget.mjs";
import { hasStandaloneAppBundle, isTermux } from "./postinstallSupport.mjs";
import { probeBetterSqlite } from "../../bin/cli/runtime/nativeDeps.mjs";
import { colocateLlmlinguaOptionals } from "./colocateOptionals.mjs";
import { fixPlaywrightAndroid } from "./fixPlaywrightAndroid.mjs";
import { resolveWreqJsNativeBinding, WREQ_JS_VERSION } from "./wreqJsNative.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, "..", "..");
const requireFromPackage = createRequire(join(ROOT, "package.json"));

const appBinary = join(
  ROOT,
  "dist",
  "node_modules",
  "better-sqlite3",
  "build",
  "Release",
  "better_sqlite3.node"
);
const rootBinary = join(
  ROOT,
  "node_modules",
  "better-sqlite3",
  "build",
  "Release",
  "better_sqlite3.node"
);

function fixBetterSqliteBinary() {
  if (probeBetterSqlite(join(ROOT, "dist"))) return;
  if (!existsSync(join(ROOT, "dist", "node_modules", "better-sqlite3"))) {
    return;
  }

  const prebuildTarget = getBetterSqlitePrebuildTarget();
  const appPrebuild = join(
    ROOT,
    "dist",
    "node_modules",
    "better-sqlite3",
    "prebuilds",
    `${prebuildTarget}.node`
  );
  const rootPrebuild = join(
    ROOT,
    "node_modules",
    "better-sqlite3",
    "prebuilds",
    `${prebuildTarget}.node`
  );

  const candidates = [
    { path: appBinary, label: "bundled app build binary" },
    { path: appPrebuild, label: "bundled app prebuild binary" },
    { path: rootBinary, label: "root node_modules build binary" },
    { path: rootPrebuild, label: "root node_modules prebuild binary" },
  ];

  const runtimePlatform = isTermux() ? "android" : process.platform;

  for (const { path: candidatePath, label } of candidates) {
    if (!existsSync(candidatePath)) continue;

    if (!isNativeBinaryCompatible(candidatePath, { runtimePlatform, skipDlopen: true })) {
      continue;
    }

    try {
      if (candidatePath !== appBinary) {
        mkdirSync(dirname(appBinary), { recursive: true });
        copyFileSync(candidatePath, appBinary);
      }
      process.dlopen({ exports: {} }, appBinary);
      console.log(`  ✅ Native module verified and loaded successfully (${label})!\n`);
      return;
    } catch (err) {
      console.warn(`  ⚠️  Candidate binary (${label}) failed post-copy load: ${err.message}`);
    }
  }

  console.warn(
    "  ⚠️  Could not resolve the standalone SQLite binding. Run: omniroute runtime repair"
  );
}

/** Copy the current wreq-js 3.2 optional binding into the standalone dist tree. */
async function fixWreqJsBinary() {
  if (!existsSync(join(ROOT, "dist", "node_modules", "wreq-js"))) {
    return;
  }

  const runtimePlatform = isTermux() ? "android" : process.platform;
  const binding = resolveWreqJsNativeBinding({
    platform: runtimePlatform,
    arch: process.arch,
  });
  if (!binding) {
    console.warn(
      `  ⚠️  wreq-js ${WREQ_JS_VERSION} has no native binding for ` +
        `${runtimePlatform}-${process.arch}.`
    );
    return;
  }

  const packageSegments = binding.packageName.split("/");
  const rootBindingDir = join(ROOT, "node_modules", ...packageSegments);
  const appBindingDir = join(ROOT, "dist", "node_modules", ...packageSegments);
  const rootBinaryPath = join(rootBindingDir, binding.fileName);
  const appBinaryPath = join(appBindingDir, binding.fileName);

  if (existsSync(appBinaryPath)) {
    try {
      process.dlopen({ exports: {} }, appBinaryPath);
      return;
    } catch (err) {
      console.warn(`  ⚠️  wreq-js binary exists but failed to load: ${err.message}`);
    }
  }

  console.log(`\n  🔧 Fixing ${binding.packageName} for ${runtimePlatform}-${process.arch}...`);

  if (existsSync(rootBindingDir) && existsSync(rootBinaryPath)) {
    try {
      mkdirSync(dirname(appBindingDir), { recursive: true });
      cpSync(rootBindingDir, appBindingDir, { recursive: true, force: true });
      process.dlopen({ exports: {} }, appBinaryPath);
      console.log(`  ✅ ${binding.packageName} copied to standalone successfully!\n`);
      return;
    } catch (err) {
      console.warn(`  ⚠️  Copied ${binding.packageName} failed to load: ${err.message}`);
    }
  }

  console.warn(
    `\n  ⚠️  Could not install ${binding.packageName}@${WREQ_JS_VERSION} for ` +
      `${runtimePlatform}-${process.arch}.`
  );
  console.warn("     Browser-TLS OAuth and web-cookie providers may not work.");
  console.warn(`     Manual fix: npm install --include=optional wreq-js@${WREQ_JS_VERSION}\n`);
}

async function ensureSwcHelpers() {
  if (!hasStandaloneAppBundle(ROOT)) {
    return;
  }

  const swcHelpersApp = join(ROOT, "dist", "node_modules", "@swc", "helpers");
  const swcHelpersRoot = join(ROOT, "node_modules", "@swc", "helpers");

  if (existsSync(swcHelpersApp)) {
    return;
  }

  if (existsSync(swcHelpersRoot)) {
    try {
      const { cpSync } = await import("node:fs");
      mkdirSync(join(ROOT, "dist", "node_modules", "@swc"), { recursive: true });
      cpSync(swcHelpersRoot, swcHelpersApp, { recursive: true });
      console.log("  ✅ @swc/helpers copied to standalone dist/node_modules.\n");
    } catch (err) {
      console.warn(`  ⚠️  Could not copy @swc/helpers: ${err.message}`);
      console.warn(
        "     Try manually: cp -r node_modules/@swc/helpers dist/node_modules/@swc/helpers\n"
      );
    }
    return;
  }

  console.warn("  ⚠️  @swc/helpers not found in root node_modules either.");
  console.warn("     Try: npm install --save-exact @swc/helpers@0.5.19\n");
}

async function syncProjectEnv() {
  try {
    const { syncEnv } = await import("./sync-env.mjs");
    syncEnv({ rootDir: ROOT });
  } catch (err) {
    console.warn(`  ⚠️  .env sync skipped: ${err.message}`);
  }
}

/**
 * Co-locate the LLMLingua-2 SLM optional dependency closure into dist/node_modules so the
 * compression "ultra" SLM tier (PR #4257) resolves a single @huggingface/transformers instance at
 * runtime. No-op unless the optionals were installed (`--include=optional`). See colocateOptionals.mjs.
 */
async function ensureLlmlinguaOptionals() {
  try {
    colocateLlmlinguaOptionals({ rootDir: ROOT, log: (m) => console.log(m) });
  } catch (err) {
    // Best-effort: the SLM tier is itself fail-open, so a co-location hiccup never fails the install.
    console.warn(`  ⚠️  LLMLingua optional co-location skipped: ${err.message}`);
  }
}

/** Report unresolved packages in ordinary installs. CI probes the actual runtimes. */
function verifyDevNativeModules() {
  if (hasStandaloneAppBundle(ROOT)) return;

  for (const name of ["better-sqlite3", "esbuild"]) {
    try {
      requireFromPackage.resolve(name);
    } catch {
      console.warn(
        `  ⚠️  ${name} could not be resolved. Repair the checkout with npm ci --ignore-scripts, then npm run setup:dev.`
      );
    }
  }
}

async function ensureStandaloneRuntimePackages() {
  if (!hasStandaloneAppBundle(ROOT)) return;

  for (const packageName of ["sql.js", "node-machine-id"]) {
    let source;
    try {
      source = dirname(dirname(requireFromPackage.resolve(packageName)));
    } catch {
      console.warn(`  ⚠️  ${packageName} could not be resolved from the npm install.`);
      continue;
    }
    const destination = join(ROOT, "dist", "node_modules", packageName);
    try {
      mkdirSync(dirname(destination), { recursive: true });
      cpSync(source, destination, { recursive: true, force: true });
      console.log(`  ✅ ${packageName} copied to standalone dist/node_modules.`);
    } catch (err) {
      console.warn(`  ⚠️  Could not copy ${packageName}: ${err.message}`);
    }
  }
}

verifyDevNativeModules();
if (hasStandaloneAppBundle(ROOT)) fixBetterSqliteBinary();
await fixWreqJsBinary();
await fixPlaywrightAndroid({ rootDir: ROOT });
await ensureSwcHelpers();
await ensureStandaloneRuntimePackages();
await ensureLlmlinguaOptionals();
await syncProjectEnv();

// Warm up native runtimes (better-sqlite3 in ~/.omniroute/runtime/).
// Non-fatal: errors are caught inside postinstall.mjs.
try {
  await import("../postinstall.mjs");
} catch {
  // Silently skip — runtime warm-up is best-effort.
}
