import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const ROOT = join(import.meta.dirname, "..", "..", "..");

// #23956 acceptance: the lazy runtime fallback must be able to load the module
// it installs. Native ESM cannot import a directory URL, so loadSqliteRuntime
// resolves the installed package entry file before importing it.
test("runtime-installed better-sqlite3 loads through its package entry", (t) => {
  const tempRoot = mkdtempSync(join(tmpdir(), "omniroute-sqlite-runtime-"));
  t.after(() => rmSync(tempRoot, { recursive: true, force: true }));

  const appDir = join(tempRoot, "app");
  const runtimeDir = join(appDir, "bin", "cli", "runtime");
  mkdirSync(runtimeDir, { recursive: true });
  for (const file of ["sqliteRuntime.mjs", "magicBytes.mjs"]) {
    copyFileSync(join(ROOT, "bin", "cli", "runtime", file), join(runtimeDir, file));
  }
  copyFileSync(
    join(ROOT, "bin", "cli", "npm-exec.mjs"),
    join(appDir, "bin", "cli", "npm-exec.mjs")
  );

  const homeDir = join(tempRoot, "home");
  const packageDir = join(homeDir, ".omniroute", "runtime", "node_modules", "better-sqlite3");
  mkdirSync(join(packageDir, "lib"), { recursive: true });
  writeFileSync(
    join(packageDir, "package.json"),
    JSON.stringify({ name: "better-sqlite3", version: "13.2.0", main: "lib/index.js" })
  );
  writeFileSync(
    join(packageDir, "lib", "index.js"),
    "module.exports = function Database() { return { marker: 'runtime-loaded' }; };\n"
  );

  const moduleUrl = pathToFileURL(join(runtimeDir, "sqliteRuntime.mjs")).href;
  const script = `
    const mod = await import(${JSON.stringify(moduleUrl)});
    const result = await mod.loadSqliteRuntime({ allowInstall: false });
    console.log(JSON.stringify({
      source: result.source,
      kind: result.driver.kind,
      database: typeof result.driver.Database,
    }));
  `;
  const result = spawnSync(process.execPath, ["--input-type=module", "-e", script], {
    env: { ...process.env, HOME: homeDir, USERPROFILE: homeDir },
    encoding: "utf8",
    timeout: 15_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout.trim()), {
    source: "runtime",
    kind: "better-sqlite3",
    database: "function",
  });
});
