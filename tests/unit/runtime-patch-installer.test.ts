import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test, type TestContext } from "node:test";
import { pathToFileURL } from "node:url";

const patchDir = resolve(import.meta.dirname, "../../scripts/patches/runtime");
const installer = join(patchDir, "apply.mjs");
const launcherSource = readFileSync(join(patchDir, "../../build/runtime-env.mjs"), "utf8");
const browserSource =
  'const draw=(l,p)=>({hint:l(null===p.inputTokens?"inputSplitUnavailable":"inputTokensHint")});';

function runInstaller(args: string[], browserHint = "1") {
  return spawnSync(process.execPath, [installer, ...args], {
    encoding: "utf8",
    env: { ...process.env, OMNIROUTE_USAGE_INPUT_PARTIAL: browserHint },
    timeout: 10_000,
  });
}

function createInstallation(t: TestContext, source = launcherSource) {
  const install = mkdtempSync(join(tmpdir(), "omniroute installed package-"));
  t.after(() => rmSync(install, { recursive: true, force: true }));
  const envFile = join(install, "scripts/build/runtime-env.mjs");
  const runtimeDir = join(install, "bin/cli/runtime");
  const browserFile = join(install, "dist/.build/next/static/chunks/nested/page.js");
  mkdirSync(dirname(envFile), { recursive: true });
  mkdirSync(runtimeDir, { recursive: true });
  mkdirSync(dirname(browserFile), { recursive: true });
  writeFileSync(envFile, source, "utf8");
  writeFileSync(join(install, "dist/server.js"), "", "utf8");
  writeFileSync(browserFile, browserSource, "utf8");
  return { install, envFile, runtimeDir, browserFile };
}

test("runtime patch installer requires an explicit installation directory", () => {
  const result = runInstaller([]);
  assert.equal(result.status, 1, result.error?.message);
  assert.match(result.stderr, /Usage: node apply\.mjs "<install-dir>"/);
});

test("installer preloads diagnostics once and patches the delivered browser asset", async (t) => {
  const { install, envFile, runtimeDir, browserFile } = createInstallation(t);
  const first = runInstaller([install]);
  assert.equal(first.status, 0, first.stderr || first.error?.message);

  const firstEnv = readFileSync(envFile, "utf8");
  const firstBrowser = readFileSync(browserFile, "utf8");
  assert.notEqual(firstBrowser, browserSource);

  const { buildNodeRuntimeArgs } = await import(pathToFileURL(envFile).href);
  const serverPath = join(install, "dist/server.js");
  const preload = pathToFileURL(join(runtimeDir, "cacheDiagnostics.mjs")).href;
  assert.deepEqual(
    buildNodeRuntimeArgs({ NODE_OPTIONS: "--max-old-space-size=1024" }, 512, serverPath),
    ["--dns-result-order=ipv4first", "--import", preload, serverPath]
  );
  assert.deepEqual(buildNodeRuntimeArgs({ OMNIROUTE_CACHE_DIAGNOSTICS: "0" }, 512, serverPath), [
    "--dns-result-order=ipv4first",
    "--max-old-space-size=512",
    serverPath,
  ]);

  for (const name of ["cacheDiagnostics.mjs", "tokenBreakdown.mjs"]) {
    assert.equal(
      readFileSync(join(runtimeDir, name), "utf8"),
      readFileSync(join(patchDir, name), "utf8")
    );
  }

  const second = runInstaller([install]);
  assert.equal(second.status, 0, second.stderr || second.error?.message);
  assert.equal(readFileSync(envFile, "utf8"), firstEnv);
  assert.equal(readFileSync(browserFile, "utf8"), firstBrowser);
});

test("reapplying replaces the original preload block and honors browser opt-out", (t) => {
  const flags = [
    ["cacheDiagnostics.mjs", "OMNIROUTE_CACHE_DIAGNOSTICS"],
    ["usageInputPartial.mjs", "OMNIROUTE_USAGE_INPUT_PARTIAL"],
    ["usageLogCacheZero.mjs", "OMNIROUTE_USAGE_LOG_CACHE_ZERO"],
  ].map(
    ([name, guard]) =>
      `...(env.${guard} === "0" ? [] : ["--import", new URL("../../bin/cli/runtime/${name}", import.meta.url).href]), `
  );
  const prior = launcherSource.replace(
    /(\.\.\.buildNodeHeapArgs\(env, memoryLimit\),\s*)(serverPath\];)/,
    `$1/* fork-patch-kit */\n  ${flags.join("")}$2`
  );
  assert.notEqual(prior, launcherSource);
  const { install, envFile, browserFile } = createInstallation(t, prior);
  const result = runInstaller([install], "0");
  assert.equal(result.status, 0, result.stderr || result.error?.message);
  const applied = readFileSync(envFile, "utf8");
  assert.match(applied, /--import.*cacheDiagnostics\.mjs/);
  assert.doesNotMatch(applied, /usageInputPartial\.mjs|usageLogCacheZero\.mjs/);
  assert.equal(readFileSync(browserFile, "utf8"), browserSource);
});

test("unsupported and ambiguous launcher anchors leave the installation untouched", (t) => {
  for (const source of ["export const unsupported = true;\n", launcherSource.repeat(2)]) {
    const { install, envFile, runtimeDir, browserFile } = createInstallation(t, source);
    const result = runInstaller([install]);
    assert.equal(result.status, 1, result.error?.message);
    assert.match(result.stderr, /no unique supported launcher anchor/);
    assert.equal(readFileSync(envFile, "utf8"), source);
    assert.deepEqual(readdirSync(runtimeDir), []);
    assert.equal(readFileSync(browserFile, "utf8"), browserSource);
  }
});

test("native launchers keep their own diagnostics and worker on repeated installs", (t) => {
  const native = launcherSource
    .replace(
      "...buildNodeHeapArgs(env, memoryLimit), serverPath",
      "...buildNodeHeapArgs(env, memoryLimit), ...nativeArgs, serverPath"
    )
    .replace(
      "export function buildNodeRuntimeArgs",
      'const nativeArgs = ["--import", "cacheDiagnosticsPreload.mjs"];\nexport function buildNodeRuntimeArgs'
    );
  assert.match(native, /\.\.\.nativeArgs/);
  const { install, envFile, runtimeDir } = createInstallation(t, native);
  for (const name of ["cacheDiagnostics.mjs", "tokenBreakdown.mjs"]) {
    writeFileSync(join(runtimeDir, name), "native", "utf8");
  }
  for (let pass = 0; pass < 2; pass++) {
    const result = runInstaller([install], "0");
    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(envFile, "utf8"), native);
    for (const name of ["cacheDiagnostics.mjs", "tokenBreakdown.mjs"]) {
      assert.equal(readFileSync(join(runtimeDir, name), "utf8"), "native");
    }
  }
});
