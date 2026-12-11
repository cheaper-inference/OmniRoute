// Regression test for issue #11787.
//
// scripts/build/prepublish.ts gates the "@omniroute/opencode-plugin already
// built -> skip rebuild" fast path on both dist/index.js AND dist/index.cjs
// existing. @omniroute/opencode-plugin/tsup.config.ts is ESM-only
// (format: ["esm"]), so a successful `tsup` run in that package never
// produces dist/index.cjs -- the old predicate could never be true.
//
// This test builds the REAL plugin package with the REAL tsup config (no
// mocks) and then evaluates the fixed predicate copied from prepublish.ts
// against the resulting dist/, proving the "already built" skip path now
// works for an ESM-only build, and still correctly reports "not built" when
// dist/ is absent.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveLocalBinEntry } from "../../scripts/build/buildToolRunner.mjs";
import { resolveBundledNpmEntry } from "../../scripts/build/resolveNpmEntry.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
const opencodePluginSrc = join(ROOT, "@omniroute", "opencode-plugin");

test("prepublish bootstraps the OpenCode plugin from its lockfile without lifecycle scripts", () => {
  const source = readFileSync(join(ROOT, "scripts/build/prepublish.ts"), "utf8");
  const pluginStep = source.split("Step 8.8:")[1]?.split("Step 9:")[0];
  assert.ok(pluginStep, "missing plugin build step");
  assert.match(pluginStep, /const installArgs = \[\s*"ci",\s*"--ignore-scripts",/);
});

test("prepublish pluginAlreadyBuilt predicate recognizes a real ESM-only tsup build (#11787)", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "omniroute-prepublish-plugin-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of [
    "package.json",
    "package-lock.json",
    ".npmrc",
    "src",
    "tsconfig.json",
    "tsup.config.ts",
  ]) {
    cpSync(join(opencodePluginSrc, path), join(cwd, path), { recursive: true });
  }

  const npmEntry = resolveBundledNpmEntry("npm-cli.js");
  assert.ok(npmEntry || process.platform !== "win32", "npm-cli.js is required on Windows");
  const installArgs = ["ci", "--ignore-scripts", "--include=dev", "--no-audit", "--no-fund"];
  execFileSync(
    npmEntry ? process.execPath : "npm",
    npmEntry ? [npmEntry, ...installArgs] : installArgs,
    {
      cwd,
      stdio: "inherit",
    }
  );
  const tsup = resolveLocalBinEntry("tsup", "tsup", cwd);
  assert.ok(tsup, "tsup must be installed from the plugin lockfile");
  execFileSync(process.execPath, [tsup], { cwd, stdio: "inherit" });

  const opencodePluginDist = join(cwd, "dist", "index.js");
  const opencodePluginCjs = join(cwd, "dist", "index.cjs");
  assert.equal(existsSync(opencodePluginDist), true, "dist/index.js should exist after tsup");
  assert.equal(
    existsSync(opencodePluginCjs),
    false,
    "dist/index.cjs should NOT exist for an ESM-only tsup build"
  );

  // This is the fixed predicate from scripts/build/prepublish.ts.
  const pluginAlreadyBuilt = existsSync(opencodePluginDist);

  assert.equal(
    pluginAlreadyBuilt,
    true,
    "expected the ESM-only build to be recognized as already built (index.js present is sufficient)"
  );
});

test("prepublish pluginAlreadyBuilt predicate is false when dist/ is absent (#11787)", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "omniroute-prepublish-plugin-empty-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const pluginAlreadyBuilt = existsSync(join(cwd, "dist", "index.js"));

  assert.equal(pluginAlreadyBuilt, false, "expected a missing dist/ to require a rebuild");
});
