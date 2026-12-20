// Shell-free npm entry lookup for the .mjs install scripts. It mirrors
// scripts/build/resolveNpmEntry.ts::resolveBundledNpmEntry (same candidates, same order,
// pinned by tests/unit/build/npm-cli-entry.test.mjs). An .mjs script must not import that .ts
// file: a spawned script loads it with Node's native type stripping, the unit tests load it
// through tsx, and the V8 coverage merge rejects one source with two layouts.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * @param {"npm-cli.js" | "npx-cli.js"} name
 * @param {{ execPath?: string, npmExecPath?: string, exists?: (path: string) => boolean }} [deps]
 * @returns {string | null}
 */
export function resolveNpmCliEntry(
  name,
  { execPath = process.execPath, npmExecPath = process.env.npm_execpath, exists = existsSync } = {}
) {
  const binDir = dirname(execPath);
  const candidates = [];
  if (npmExecPath) candidates.push(join(dirname(npmExecPath), name));
  candidates.push(join(binDir, "node_modules", "npm", "bin", name));
  candidates.push(join(binDir, "..", "lib", "node_modules", "npm", "bin", name));
  return candidates.find((candidate) => exists(candidate)) ?? null;
}
