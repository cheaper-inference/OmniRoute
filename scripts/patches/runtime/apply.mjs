#!/usr/bin/env node
// Applies the runtime patch layer to an INSTALLED OmniRoute package.
// Usage: node apply.mjs "<install-dir>"   (default: the global npm package dir)
// Idempotent, and safe on any version: modules skip themselves when their anchor is gone.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const install = resolve(process.argv[2] || "G:/Program Files/npm/global/node_modules/omniroute");
const runtimeDir = join(install, "bin", "cli", "runtime");
const envFile = join(install, "scripts", "build", "runtime-env.mjs");

const MODULES = [
  ["cacheDiagnostics.mjs", "OMNIROUTE_CACHE_DIAGNOSTICS"],
  ["usageInputPartial.mjs", "OMNIROUTE_USAGE_INPUT_PARTIAL"],
  ["usageLogCacheZero.mjs", "OMNIROUTE_USAGE_LOG_CACHE_ZERO"],
  ["tokenBreakdown.mjs", null],
  ["diagnosticChunkPatch.mjs", null],
];

for (const [name] of MODULES) copyFileSync(join(here, name), join(runtimeDir, name));

const MARK = "/* fork-patch-kit */";
let env = readFileSync(envFile, "utf8");
if (!env.includes(MARK)) {
  const flags = MODULES.filter(([, g]) => g)
    .map(
      ([name, guard]) =>
        `...(env.${guard} === "0" ? [] : ["--import", new URL("../../bin/cli/runtime/${name}", import.meta.url).href]), `
    )
    .join("");
  const re = /(\.\.\.buildNodeHeapArgs\(env, memoryLimit\),\s*)(serverPath\];)/;
  if (!re.test(env)) {
    console.error("runtime-env.mjs: anchor not found, no flags were added");
    process.exit(1);
  }
  env = env.replace(re, `$1${MARK}\n  ${flags}$2`);
  writeFileSync(envFile, env);
  console.log("runtime-env.mjs: import flags added");
} else {
  console.log("runtime-env.mjs: already patched");
}

for (const [name] of MODULES) {
  if (!existsSync(join(runtimeDir, name))) {
    console.error(`missing module after copy: ${name}`);
    process.exit(1);
  }
}
console.log(`patched ${install}`);
