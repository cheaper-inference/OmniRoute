#!/usr/bin/env node
// scripts/check/check-bundle-size.mjs
// Bundle size ratchet (Task 12, Phase 7).
//
// PREFERRED MODE: size-limit + @size-limit/file (or another plugin)
//   Run `size-limit --json` with .size-limit.json, read the `size` field of each
//   entry and add them up. Prints `bundleSize=<bytes>`.
//
// FALLBACK MODE: raw fs.statSync() (no plugins installed)
//   When size-limit reports "no plugins" (isEmpty, only the core is installed), the
//   script reads the `path` values declared in .size-limit.json with fs.statSync()
//   and adds up the raw bytes. Prints `bundleSize=<bytes>`.
//
// SKIP MODE: missing entries
//   If none of the .size-limit.json entries exist, prints
//   `bundleSize=SKIP reason=no-build`. With --ratchet that is exit 1 (G-04): without
//   a measurement there is no verdict. Without --ratchet it exits 0.
//
// ADVISORY by default: always exits 0, whatever the result. Pass --ratchet to make it
// BLOCKING: it reads metrics.bundleSize.value from config/quality/quality-baseline.json
// and compares it with the MEASURED total. A measured total exits 1 only when it is
// GREATER than the baseline (a real regression, direction:down).
//
// IMPORTANT: the baseline (10384) is the GZIP value from size-limit + @size-limit/file
// (installed by 'npm ci' in CI). The fallback-stat mode reads RAW bytes, a DIFFERENT
// and larger metric. Comparing it with the gzip baseline would give a false positive,
// so the fallback cannot produce a ratchet verdict.
//
// #15159 / G-04: every "cannot measure" path (missing binary, no plugins, unexpected
// error, missing baseline, non-comparable metric) USED TO exit 0, even with --ratchet,
// and comments said so. A ratchet that does not measure and still reports OK turns
// "unknown" into "verified", and the ci.yml step was called "Bundle size (ratchet,
// blocking)". Now there is a single rule:
//
//   --ratchet + comparable measurement  → compare, and block on a real regression
//   --ratchet + NOT MEASURED            → exit 1, with the reason and the remedy
//   no --ratchet (advisory)             → always exit 0, measured or not
//
// Usage:
//   node scripts/check/check-bundle-size.mjs
//   node scripts/check/check-bundle-size.mjs --ratchet   (blocks on a regression OR a failed measurement)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { isMainModule } from "../lib/is-main-module.mjs";
import {
  resolveLocalBinEntry,
  isNativeExecutable,
  planBuildToolSpawn,
} from "../build/buildToolRunner.mjs";

const ROOT = process.cwd();
const SIZE_LIMIT_CONFIG = path.join(ROOT, ".size-limit.json");
const SIZE_LIMIT_BIN = path.join(ROOT, "node_modules", ".bin", "size-limit");
const BASELINE_PATH = path.join(ROOT, "config/quality/quality-baseline.json");
const RATCHET = process.argv.includes("--ratchet");

/**
 * Decide HOW to invoke the local size-limit.
 *
 * G-04: this used to be `execFileSync("node", ["node_modules/.bin/size-limit",
 * "--json"])`. On Windows that path is a shell shim, not JavaScript, so
 * `node <shim>` died with "SyntaxError: missing ) after argument list" on EVERY
 * invocation, and the preferred measurement mode was unreachable on a Windows machine.
 * Nobody noticed while the failure exited 0. Making "not measured" non-zero (the rest
 * of G-04) exposed it.
 *
 * Reuse the tested resolver in scripts/build/buildToolRunner.mjs (the one that fixed
 * the esbuild ENOENT in the Windows postbuild) instead of writing a second one. It
 * prefers the package's own JS entry, detects native binaries, and falls back to the
 * `.cmd` shim with a shell on win32.
 *
 * @param {readonly string[]} args
 * @param {string} [root] repo root to resolve `node_modules` from
 * @returns {{file: string, args: string[], shell: boolean}}
 */
export function resolveSizeLimitInvocation(args, root = ROOT) {
  const entryPath = resolveLocalBinEntry("size-limit", "size-limit", root);
  if (entryPath) {
    return planBuildToolSpawn({
      binName: "size-limit",
      args,
      entryPath,
      entryIsNative: isNativeExecutable(entryPath),
      root,
    });
  }
  // No package entry: fall back to the shim, which needs a shell on win32.
  return planBuildToolSpawn({ binName: "size-limit", args, entryPath: null, root });
}

/**
 * Try to run size-limit --json and return the array of results.
 * Throws if size-limit is not installed or has no plugins (plugins.isEmpty).
 *
 * @param {string} [cwd] repo root, used both as the process cwd and to resolve
 *   `node_modules/size-limit`.
 * @returns {Array<{name: string, size: number, sizeLimit?: number, passed?: boolean}>}
 * @throws {SizeLimitNoPluginsError}
 */
export function runSizeLimit(cwd = ROOT) {
  const entryPath = resolveLocalBinEntry("size-limit", "size-limit", cwd);
  // Neither the package nor the shim is installed: signal the fallback-stat mode.
  if (!entryPath && !fs.existsSync(path.join(cwd, "node_modules", ".bin", "size-limit"))) {
    throw Object.assign(new Error("size-limit binary not found"), { code: "SL_NO_BIN" });
  }

  const plan = resolveSizeLimitInvocation(["--json"], cwd);
  let stdout;
  try {
    stdout = execFileSync(plan.file, plan.args, {
      encoding: "utf8",
      cwd,
      maxBuffer: 8 * 1024 * 1024,
      ...(plan.shell ? { shell: true } : {}),
    });
  } catch (err) {
    const combined = (err.stdout || "") + (err.stderr || "");
    if (
      combined.includes("Install Size Limit preset") ||
      combined.includes("plugins.isEmpty") ||
      combined.includes("@size-limit/preset")
    ) {
      throw Object.assign(new Error("size-limit: no plugins installed"), {
        code: "SL_NO_PLUGINS",
      });
    }
    throw err;
  }
  return JSON.parse(stdout.trim());
}

/**
 * Parse the size-limit JSON output and return the total in bytes.
 * Throws if no entry in the JSON has a `size` field.
 *
 * @param {Array<{name: string, size?: number}>} results
 * @returns {number} total in bytes
 */
export function parseSizeLimitResults(results) {
  if (!Array.isArray(results)) {
    throw new TypeError("parseSizeLimitResults: expected an array of results");
  }
  let total = 0;
  let hasMeasured = false;
  for (const entry of results) {
    if (typeof entry.size === "number") {
      total += entry.size;
      hasMeasured = true;
    }
  }
  if (!hasMeasured) {
    throw new Error("parseSizeLimitResults: no entry has a numeric `size` field");
  }
  return total;
}

/**
 * Fallback: read the `path` values from .size-limit.json with fs.statSync().
 * Returns {total, entries, allMissing} where:
 *   - total: sum of the bytes of the files found
 *   - entries: [{name, path, size}]
 *   - allMissing: true if NO file existed (skip)
 *
 * @param {string} configPath
 * @param {string} cwd
 */
export function measureViaFileStat(configPath = SIZE_LIMIT_CONFIG, cwd = ROOT) {
  if (!fs.existsSync(configPath)) {
    return { total: 0, entries: [], allMissing: true };
  }
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  let total = 0;
  let found = 0;
  const entries = [];
  for (const entry of config) {
    const entryPath = path.isAbsolute(entry.path) ? entry.path : path.join(cwd, entry.path);
    if (!fs.existsSync(entryPath)) {
      entries.push({ name: entry.name, path: entry.path, size: null });
      continue;
    }
    const size = fs.statSync(entryPath).size;
    total += size;
    found++;
    entries.push({ name: entry.name, path: entry.path, size });
  }
  return { total, entries, allMissing: found === 0 };
}

// ---------------------------------------------------------------------------
// Ratchet (direction:down) — exported for tests
// ---------------------------------------------------------------------------

/**
 * Compare the MEASURED byte total with the baseline.
 * Direction: down (the size may only SHRINK, so larger = regression).
 *
 * @param {number} current  - Total bytes measured now (gzip, via size-limit).
 * @param {number} baseline - Total frozen in quality-baseline.json.
 * @returns {{ regressed: boolean, improved: boolean }}
 */
export function evaluateBundleSizeRatchet(current, baseline) {
  return {
    regressed: current > baseline,
    improved: current < baseline,
  };
}

/**
 * Read metrics.bundleSize.value from quality-baseline.json.
 * Returns null if the file or the metric is missing or invalid. No ratchet is possible
 * without a baseline, so the caller reports it as not measured (exit 1 with --ratchet).
 *
 * @param {string} baselinePath
 * @returns {number|null}
 */
export function readBaselineBundleSizeValue(baselinePath = BASELINE_PATH) {
  if (!fs.existsSync(baselinePath)) return null;
  let baselineJson;
  try {
    baselineJson = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  } catch {
    return null;
  }
  const metric = baselineJson?.metrics?.bundleSize;
  if (!metric || typeof metric.value !== "number") return null;
  return metric.value;
}

/**
 * Apply the ratchet (direction:down) to the measured total and the baseline.
 * Without --ratchet: advisory (exit 0). With --ratchet and a comparable measurement
 * (gzip via size-limit): exit 1 on a real regression (measured > baseline). A missing
 * baseline is also exit 1 (G-04). Sets process.exitCode; does not throw.
 *
 * @param {number} totalBytes - Total MEASURED by size-limit (gzip).
 */
function applyRatchet(totalBytes) {
  if (!RATCHET) {
    process.exitCode = 0;
    return;
  }

  const baselineValue = readBaselineBundleSizeValue(BASELINE_PATH);
  if (baselineValue === null) {
    // G-04: a ratchet without a baseline enforces nothing. It used to exit 0
    // silently, which left the CI step green without having checked anything.
    exitUnmeasurable(
      "no-baseline",
      "metrics.bundleSize.value does not exist in config/quality/quality-baseline.json — " +
        "without a frozen baseline no regression can be detected."
    );
    return;
  }

  const { regressed } = evaluateBundleSizeRatchet(totalBytes, baselineValue);
  if (regressed) {
    console.error(
      `[bundle-size] REGRESSION — ${totalBytes} bytes > baseline ${baselineValue}.\n` +
        "  → Shrink the entrypoints, or re-baseline metrics.bundleSize in\n" +
        "    config/quality/quality-baseline.json if the growth is legitimate and justified."
    );
    process.exitCode = 1;
    return;
  }
  console.log(
    `[bundle-size] --ratchet OK — ${totalBytes} bytes, baseline ${baselineValue} (no regression).`
  );
  process.exitCode = 0;
}

/**
 * G-04 (#15159): a ratchet that could NOT measure and still exits 0 is not a ratchet.
 * It turns "unknown" into "verified". Before this function, every "cannot measure" path
 * (missing binary, no plugins, unexpected error, missing baseline, non-comparable
 * metric) printed an informational line and returned with exit 0, even with --ratchet,
 * although the ci.yml step is called "Bundle size (ratchet, blocking)".
 *
 * The rule now: ADVISORY mode still exits 0, because a local dev without a build should
 * not be blocked. With --ratchet, "could not measure" is exit 1 with a reason and a
 * remedy. --ratchet explicitly asks for a verdict, and when the measurement is
 * impossible the only honest verdict is "could not verify this".
 *
 * @param {string} reason - stable token for logs/annotations (bundleSize=SKIP reason=…)
 * @param {string} hint - what to do to make the measurement possible.
 */
function exitUnmeasurable(reason, hint) {
  // Kept on stdout: CI logs read this token.
  console.log(`bundleSize=SKIP reason=${reason}`);

  if (!RATCHET) {
    console.log(`[bundle-size] ${reason} — advisory mode, continuing with exit 0.`);
    process.exitCode = 0;
    return;
  }

  console.error(
    `[bundle-size] NOT MEASURED (${reason}) — the ratchet cannot verify the metric.\n` +
      `  → ${hint}\n` +
      "  'could not measure' is not 'no regression'. With --ratchet this is exit 1."
  );
  if (process.env.CI) {
    console.error(`::error title=bundle-size ratchet could not measure::${reason} — ${hint}`);
  }
  process.exitCode = 1;
}

function main() {
  // Step 1: try size-limit with an installed plugin
  let totalBytes = null;
  let mode = "size-limit";

  try {
    const results = runSizeLimit(ROOT, SIZE_LIMIT_BIN);
    totalBytes = parseSizeLimitResults(results);
  } catch (err) {
    if (err.code === "SL_NO_PLUGINS" || err.code === "SL_NO_BIN") {
      // Step 2: fall back to reading the files directly
      mode = "fallback-stat";
      const { total, entries, allMissing } = measureViaFileStat(SIZE_LIMIT_CONFIG, ROOT);

      if (allMissing) {
        // Step 3: no .size-limit.json entry exists, so there is nothing to measure.
        exitUnmeasurable(
          "no-build",
          "the files listed in .size-limit.json do not exist; run the build " +
            "(or restore the bin/ entrypoints) before the gate."
        );
        return;
      }

      totalBytes = total;
      for (const e of entries) {
        if (e.size !== null) {
          const kb = (e.size / 1024).toFixed(2);
          console.log(`  ${e.name}: ${kb} KB (${e.size} bytes)`);
        } else {
          console.log(`  ${e.name}: missing (not counted)`);
        }
      }
    } else {
      exitUnmeasurable(
        "size-limit-error",
        `size-limit failed with "${err.message}" — run \`npm ci\` to reinstall ` +
          "size-limit + @size-limit/file, or fix the configuration."
      );
      return;
    }
  }

  const kb = (totalBytes / 1024).toFixed(2);
  console.log(`bundleSize=${totalBytes}`);

  // The ratchet can only compare the SAME metric that froze the baseline (gzip via
  // size-limit + @size-limit/file). fallback-stat reads RAW bytes, a different and
  // larger metric, so comparing it with the gzip baseline would give a false positive.
  // That is not a "no regression" verdict but the absence of one: with --ratchet it is
  // exit 1 (G-04), otherwise the ratchet would silently do nothing.
  if (mode !== "size-limit") {
    if (RATCHET) {
      exitUnmeasurable(
        "non-comparable-metric",
        `the measurement came from ${mode} (raw bytes), which is not comparable to the ` +
          "size-limit gzip baseline. Install @size-limit/file so the ratchet can work."
      );
      return;
    }
    console.log(
      `[bundle-size] ${mode}: total ${kb} KB (${totalBytes} bytes) — advisory, exiting 0`
    );
    return;
  }

  if (!RATCHET) {
    console.log(
      `[bundle-size] ${mode}: total ${kb} KB (${totalBytes} bytes) — advisory, exiting 0`
    );
  }
  applyRatchet(totalBytes);
}

if (isMainModule(import.meta.url)) main();
