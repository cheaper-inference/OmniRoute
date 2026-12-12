import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const ROOT = join(import.meta.dirname, "..", "..");

test("Electron prunes only bundled env files at the root of the staging bundle", async () => {
  const { pruneElectronBundledEnvFiles } =
    await import("../../scripts/build/electronBundledEnvFiles.mjs");
  const bundleRoot = mkdtempSync(join(tmpdir(), "omniroute-electron-env-"));
  const envFiles = [".env", ".env.local", ".env.production", ".env.production.local"];
  const preservedFiles = ["server.js", ".env.example", "node_modules/pkg/.env"];

  try {
    mkdirSync(join(bundleRoot, "node_modules", "pkg"), { recursive: true });
    for (const file of [...envFiles, ...preservedFiles]) {
      writeFileSync(join(bundleRoot, file), "fixture\n");
    }

    assert.deepEqual(pruneElectronBundledEnvFiles(bundleRoot), {
      removedFiles: 4,
      removedPaths: envFiles,
    });
    for (const file of envFiles) {
      assert.equal(existsSync(join(bundleRoot, file)), false, `${file} should be removed`);
    }
    for (const file of preservedFiles) {
      assert.equal(existsSync(join(bundleRoot, file)), true, `${file} should be preserved`);
    }
  } finally {
    rmSync(bundleRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("Electron reports zero removals when the staging bundle has no env files", async () => {
  const { pruneElectronBundledEnvFiles } =
    await import("../../scripts/build/electronBundledEnvFiles.mjs");
  const bundleRoot = mkdtempSync(join(tmpdir(), "omniroute-electron-env-"));

  try {
    assert.deepEqual(pruneElectronBundledEnvFiles(bundleRoot), {
      removedFiles: 0,
      removedPaths: [],
    });
  } finally {
    rmSync(bundleRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("Electron excludes root env files from the standalone extra resource", () => {
  const electronPackage = JSON.parse(readFileSync(join(ROOT, "electron", "package.json"), "utf8"));
  const extraResources = electronPackage.build?.extraResources;
  assert.ok(Array.isArray(extraResources), "electron build.extraResources must be an array");

  const standalone = extraResources.find(
    (resource) => resource.from === "../.build/electron-standalone"
  );
  assert.ok(Array.isArray(standalone?.filter), "the standalone resource must have a filter");
  assert.ok(standalone.filter.includes("!.env"), "the filter must exclude .env");
  assert.ok(standalone.filter.includes("!.env.*"), "the filter must exclude .env.*");
});

test("Electron bundle preparation prunes env files from the staging tree", () => {
  const prepareScript = readFileSync(
    join(ROOT, "scripts/build/prepare-electron-standalone.mjs"),
    "utf8"
  );

  assert.match(
    prepareScript,
    /import\s*\{\s*pruneElectronBundledEnvFiles\s*\}\s*from\s*["']\.\/electronBundledEnvFiles\.mjs["']/
  );
  assert.match(prepareScript, /pruneElectronBundledEnvFiles\(ELECTRON_STANDALONE_DIR\)/);
});
