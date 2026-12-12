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
const MODULES = [
  "tokenBreakdown.mjs",
  "cacheDiagnostics.mjs",
  "usageLogCacheZero.mjs",
  "diagnosticChunkPatch.mjs",
];

function importFlag(name, envName) {
  return `...(env.${envName} === "0" ? [] : ["--import", new URL("../../bin/cli/runtime/${name}", import.meta.url).href]), `;
}

// Packages that ship the preload natively (3.8.56+) keep their own module pair:
// the native preload imports the native cacheDiagnostics API, so overwriting it
// with the kit copy breaks startup. Those packages take only the extra preload.
function preloadsFor(nativePreload) {
  const kitDiagnostics = nativePreload
    ? ""
    : importFlag("cacheDiagnostics.mjs", "OMNIROUTE_CACHE_DIAGNOSTICS");
  return `${MARK}\n  ${kitDiagnostics}${importFlag("usageLogCacheZero.mjs", "OMNIROUTE_USAGE_LOG_CACHE_ZERO")}`;
}

function planRuntimeEnv(original) {
  // Recognize any earlier installer block so reapplying swaps it instead of stacking.
  const legacy = new RegExp(
    `${MARK.replace(/[*/]/g, "\\$&")}\\n(?:\\s*\\.\\.\\.\\(env\\.[^\\n]+\\n)*\\s*`
  );
  const source = original.replace(legacy, "");
  const anchor =
    /(\.\.\.buildNodeHeapArgs\(env,\s*memoryLimit\),\s*)((?:\.\.\.[A-Za-z_$]+,\s*)?)(\s*serverPath\s*,?\s*\]\s*;)/g;
  if (source.includes(MARK) || [...source.matchAll(anchor)].length !== 1) {
    throw new Error("runtime-env.mjs has no unique supported launcher anchor.");
  }
  const preloads = preloadsFor(source.includes("cacheDiagnosticsPreload.mjs"));
  return source.replace(
    anchor,
    (_match, leading, middle, trailing) =>
      `${leading}${middle}${preloads}\n  ${trailing.trimStart()}`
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
  const modules = originalEnv.includes("cacheDiagnosticsPreload.mjs")
    ? MODULES.filter((name) => name !== "cacheDiagnostics.mjs" && name !== "tokenBreakdown.mjs")
    : MODULES;

  for (const name of modules) copyFileSync(join(here, name), join(runtimeDir, name));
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
