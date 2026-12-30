import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test, { type TestContext } from "node:test";
import { pathToFileURL } from "node:url";

const ROOT = join(import.meta.dirname, "..", "..", "..");

const DEFAULT_ENTRY =
  "module.exports = function Database() { return { marker: 'runtime-loaded' }; };\n";

function loadWithRuntimePackage(
  t: TestContext,
  pkg: { version?: string; main?: string; files?: Record<string, string> } = {}
) {
  const tempRoot = mkdtempSync(join(tmpdir(), "omniroute-sqlite-runtime-"));
  t.after(() => rmSync(tempRoot, { recursive: true, force: true }));

  const appDir = join(tempRoot, "app");
  const runtimeCodeDir = join(appDir, "bin", "cli", "runtime");
  mkdirSync(runtimeCodeDir, { recursive: true });
  for (const file of ["sqliteRuntime.mjs", "magicBytes.mjs"]) {
    copyFileSync(join(ROOT, "bin", "cli", "runtime", file), join(runtimeCodeDir, file));
  }
  copyFileSync(
    join(ROOT, "bin", "cli", "npm-exec.mjs"),
    join(appDir, "bin", "cli", "npm-exec.mjs")
  );

  const homeDir = join(tempRoot, "home");
  const runtimeRoot = join(homeDir, ".omniroute", "runtime");
  const packageDir = join(runtimeRoot, "node_modules", "better-sqlite3");
  mkdirSync(join(packageDir, "lib"), { recursive: true });
  writeFileSync(
    join(packageDir, "package.json"),
    JSON.stringify({
      name: "better-sqlite3",
      version: pkg.version ?? "13.2.0",
      main: pkg.main ?? "lib/index.js",
    })
  );
  writeFileSync(join(packageDir, "lib", "index.js"), DEFAULT_ENTRY);
  for (const [relativePath, content] of Object.entries(pkg.files ?? {})) {
    const target = join(runtimeRoot, relativePath);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }

  const moduleUrl = pathToFileURL(join(runtimeCodeDir, "sqliteRuntime.mjs")).href;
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
  return JSON.parse(result.stdout.trim()) as { source: string; kind: string; database: string };
}

// #23956 acceptance: the lazy runtime fallback must be able to load the module
// it installs. Native ESM cannot import a directory URL, so loadSqliteRuntime
// resolves the installed package entry file before importing it.
test("runtime-installed better-sqlite3 loads through its package entry", (t) => {
  assert.deepEqual(loadWithRuntimePackage(t), {
    source: "runtime",
    kind: "better-sqlite3",
    database: "function",
  });
});

test("runtime-installed better-sqlite3 with a stale version is skipped", (t) => {
  const result = loadWithRuntimePackage(t, { version: "13.1.0" });
  assert.notEqual(result.source, "runtime");
  assert.notEqual(result.kind, "better-sqlite3");
  assert.ok(["node-sqlite", "sql-js"].includes(result.source), result.source);
});

test("runtime better-sqlite3 entry resolved outside its package is rejected", (t) => {
  const result = loadWithRuntimePackage(t, {
    main: "../../outside-entry.js",
    files: { "outside-entry.js": "module.exports = function Database() {};\n" },
  });
  assert.notEqual(result.source, "runtime");
  assert.notEqual(result.kind, "better-sqlite3");
  assert.ok(["node-sqlite", "sql-js"].includes(result.source), result.source);
});
