#!/usr/bin/env node
import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { planUsageInputPartial } from "./usageInputPartial.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const MARK = "/* fork-patch-kit */";
const MODULES = ["tokenBreakdown.mjs", "cacheDiagnostics.mjs"];

function importFlag(name, envName) {
  return `...(env.${envName} === "0" ? [] : ["--import", new URL("../../bin/cli/runtime/${name}", import.meta.url).href]), `;
}

const PRELOADS = `${MARK}\n  ${importFlag("cacheDiagnostics.mjs", "OMNIROUTE_CACHE_DIAGNOSTICS")}`;
// Recognize the original installer block so reapplying removes obsolete imports.
const LEGACY_PRELOADS =
  PRELOADS +
  importFlag("usageInputPartial.mjs", "OMNIROUTE_USAGE_INPUT_PARTIAL") +
  importFlag("usageLogCacheZero.mjs", "OMNIROUTE_USAGE_LOG_CACHE_ZERO");

function planRuntimeEnv(original) {
  const installedBlock = [LEGACY_PRELOADS, PRELOADS].find((block) => original.includes(block));
  const source = installedBlock ? original.replace(installedBlock, "") : original;
  const anchor =
    /(\.\.\.buildNodeHeapArgs\(env,\s*memoryLimit\),\s*)((?:\.\.\.[A-Za-z_$]+,\s*)?)(\s*serverPath\s*,?\s*\]\s*;)/g;
  if (source.includes(MARK) || [...source.matchAll(anchor)].length !== 1) {
    throw new Error("runtime-env.mjs has no unique supported launcher anchor.");
  }
  // The packaged preload imports its own runtime API. Preserve the pair and
  // the operator's opt-in setting, even when upgrading an older installer.
  if (source.includes("cacheDiagnosticsPreload.mjs")) return source;
  return source.replace(
    anchor,
    (_match, leading, middle, trailing) => leading + middle + PRELOADS + trailing
  );
}

function replaceTextFile(file, original, source) {
  if (source === original) return;

  const staging = mkdtempSync(join(dirname(file), ".fork-patch-"));
  try {
    const temporary = join(staging, "replacement");
    writeFileSync(temporary, source, { encoding: "utf8", mode: statSync(file).mode });
    if (readFileSync(file, "utf8") !== original) {
      throw new Error(`${file} changed during installation. Run the installer again.`);
    }
    renameSync(temporary, file);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

function apply(installDir) {
  const install = resolve(installDir);
  const runtimeDir = join(install, "bin", "cli", "runtime");
  const envFile = join(install, "scripts", "build", "runtime-env.mjs");
  const originalEnv = readFileSync(envFile, "utf8");
  const runtimeEnv = planRuntimeEnv(originalEnv);
  const browserPatch =
    process.env.OMNIROUTE_USAGE_INPUT_PARTIAL === "0" ? null : planUsageInputPartial(install);
  if (!runtimeEnv.includes("cacheDiagnosticsPreload.mjs")) {
    for (const name of MODULES) copyFileSync(join(here, name), join(runtimeDir, name));
  }
  if (browserPatch?.status === "ready") {
    replaceTextFile(browserPatch.file, browserPatch.original, browserPatch.source);
    console.log("Usage input hint applied to the browser asset.");
  } else if (browserPatch) {
    console.log(`Usage input hint unchanged (${browserPatch.status}).`);
  }
  replaceTextFile(envFile, originalEnv, runtimeEnv);
  console.log(`Runtime patches applied in ${install}.`);
}

if (process.argv.length !== 3 || !process.argv[2]?.trim()) {
  console.error('Usage: node apply.mjs "<install-dir>"');
  process.exitCode = 1;
} else {
  try {
    apply(process.argv[2]);
  } catch (error) {
    console.error(`Could not apply runtime patches. ${error.message}`);
    process.exitCode = 1;
  }
}
