import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import * as sqliteRuntime from "../../../bin/cli/runtime/sqliteRuntime.mjs";

// #23956: npm installs read package.json (not the repository lockfile), so the
// optionalDependency must name the exact version the lockfile locks and the
// lazy runtime fallback installs. A caret range here would let a registry
// install fetch a newer native build than the one we tested.
const ROOT = join(import.meta.dirname, "..", "..", "..");
const EXACT_SEMVER = /^\d+\.\d+\.\d+$/;

const packageJson = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
  optionalDependencies?: Record<string, string>;
};
const lockfile = JSON.parse(readFileSync(join(ROOT, "package-lock.json"), "utf8")) as {
  packages: Record<string, { version?: string; optionalDependencies?: Record<string, string> }>;
};

test("better-sqlite3 is exact-pinned across package.json, the lockfile and the runtime installer", () => {
  const declared = packageJson.optionalDependencies?.["better-sqlite3"];
  assert.match(
    declared ?? "",
    EXACT_SEMVER,
    `package.json optionalDependencies.better-sqlite3 must be an exact version, got ${declared}`
  );
  assert.equal(
    (sqliteRuntime as Record<string, unknown>).BETTER_SQLITE3_VERSION,
    `better-sqlite3@${declared}`,
    "bin/cli/runtime/sqliteRuntime.mjs must name the same version as package.json"
  );
  assert.equal(
    lockfile.packages[""]?.optionalDependencies?.["better-sqlite3"],
    declared,
    "package-lock.json root optionalDependencies must declare the same exact version"
  );
  assert.equal(
    lockfile.packages["node_modules/better-sqlite3"]?.version,
    declared,
    "package-lock.json must resolve better-sqlite3 to the pinned version"
  );
});
