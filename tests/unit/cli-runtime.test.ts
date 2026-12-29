import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import childProcess from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { Command } from "commander";
import { nativeAgyFixture, nativeAgyFixtureProxy } from "../_helpers/nativeAgyCliFixture.ts";

let tmpDir: string;
let origDataDir: string | undefined;

test.before(() => {
  tmpDir = mkdtempSync(join(tmpdir(), "omniroute-runtime-test-"));
  origDataDir = process.env.DATA_DIR;
  process.env.DATA_DIR = tmpDir;
});

test.after(() => {
  if (origDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = origDataDir;
  try {
    rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {}
});

test("nativeDeps.mjs pode ser importado sem erro", async () => {
  const mod = await import("../../bin/cli/runtime/nativeDeps.mjs");
  assert.equal(typeof mod.ensureRuntimeDir, "function");
  assert.equal(typeof mod.getRuntimeNodeModules, "function");
  assert.equal(typeof mod.hasModule, "function");
  assert.equal(typeof mod.isBetterSqliteBinaryValid, "function");
  assert.equal(typeof mod.npmInstallRuntime, "function");
  assert.equal(typeof mod.ensureBetterSqliteRuntime, "function");
  assert.equal(typeof mod.buildEnvWithRuntime, "function");
});

test("ensureRuntimeDir cria diretório e package.json", async () => {
  const { ensureRuntimeDir } = await import("../../bin/cli/runtime/nativeDeps.mjs");
  const dir = ensureRuntimeDir();
  const { existsSync } = await import("node:fs");
  assert.ok(existsSync(dir), "runtime dir deve existir");
  assert.ok(existsSync(join(dir, "package.json")), "package.json deve existir");
});

test("getRuntimeNodeModules retorna caminho dentro do DATA_DIR", async () => {
  const { getRuntimeNodeModules } = await import("../../bin/cli/runtime/nativeDeps.mjs");
  const nm = getRuntimeNodeModules();
  assert.ok(nm.startsWith(tmpDir), "node_modules deve estar dentro do tmpDir");
  assert.ok(nm.endsWith("node_modules"), "path deve terminar com node_modules");
});

test("hasModule retorna false para módulo inexistente", async () => {
  const { hasModule } = await import("../../bin/cli/runtime/nativeDeps.mjs");
  assert.equal(hasModule("definitely-not-installed-xyz"), false);
});

test("isBetterSqliteBinaryValid retorna false quando binário não existe", async () => {
  const { isBetterSqliteBinaryValid } = await import("../../bin/cli/runtime/nativeDeps.mjs");
  assert.equal(isBetterSqliteBinaryValid(), false);
});

test("buildEnvWithRuntime extende NODE_PATH com runtime node_modules", async () => {
  const { buildEnvWithRuntime, getRuntimeNodeModules } =
    await import("../../bin/cli/runtime/nativeDeps.mjs");
  const nm = getRuntimeNodeModules();
  const env = buildEnvWithRuntime({});
  assert.ok(env.NODE_PATH.includes(nm), "NODE_PATH deve conter runtime node_modules");
});

test("buildEnvWithRuntime preserva NODE_PATH existente", async () => {
  const { buildEnvWithRuntime } = await import("../../bin/cli/runtime/nativeDeps.mjs");
  const env = buildEnvWithRuntime({ NODE_PATH: "/existing/path" });
  assert.ok(env.NODE_PATH.includes("/existing/path"), "NODE_PATH original deve ser preservado");
});

test("isBetterSqliteBinaryValid rejeita binário com magic bytes válidos mas ABI incompatível (regressão #2493)", async () => {
  // Regression for upstream 9router#2493: a binary that only "looks" native (correct ELF/Mach-O/PE
  // header) but was built for a different Node ABI (NODE_MODULE_VERSION) must NOT be reported as
  // valid — loading it crashes the process (segfault) instead of triggering a rebuild.
  const { getRuntimeNodeModules, isBetterSqliteBinaryValid } =
    await import("../../bin/cli/runtime/nativeDeps.mjs");
  const nm = getRuntimeNodeModules();
  const buildDir = join(nm, "better-sqlite3", "build", "Release");
  mkdirSync(buildDir, { recursive: true });
  const binary = join(buildDir, "better_sqlite3.node");
  const { platform } = await import("node:os");
  const os = platform();
  // Correct file-format magic bytes for the current OS, but not a real, loadable native addon —
  // this is exactly what the old magic-bytes-only check let through.
  const magicByPlatform = {
    linux: [0x7f, 0x45, 0x4c, 0x46],
    darwin: [0xcf, 0xfa, 0xed, 0xfe],
    win32: [0x4d, 0x5a],
  };
  const magic = magicByPlatform[os] ?? magicByPlatform.linux;
  const buf = Buffer.concat([Buffer.from(magic), Buffer.alloc(64, 0)]);
  writeFileSync(binary, buf);
  const result = isBetterSqliteBinaryValid();
  assert.equal(
    result,
    false,
    "binário com header válido mas ABI/conteúdo incompatível deve ser inválido"
  );
  rmSync(join(nm, "better-sqlite3"), {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 100,
  });
});

test("isBetterSqliteBinaryValid aceita um binário nativo real e carregável", async () => {
  const { getRuntimeNodeModules, isBetterSqliteBinaryValid } =
    await import("../../bin/cli/runtime/nativeDeps.mjs");
  const { existsSync, copyFileSync } = await import("node:fs");
  const realBinary = join(
    process.cwd(),
    "node_modules",
    "better-sqlite3",
    "build",
    "Release",
    "better_sqlite3.node"
  );
  if (!existsSync(realBinary)) {
    // Ambient runtime without a compiled better-sqlite3 binary — nothing to assert here.
    return;
  }
  const nm = getRuntimeNodeModules();
  const buildDir = join(nm, "better-sqlite3", "build", "Release");
  mkdirSync(buildDir, { recursive: true });
  const binary = join(buildDir, "better_sqlite3.node");
  copyFileSync(realBinary, binary);
  const result = isBetterSqliteBinaryValid();
  assert.equal(result, true, "um binário real, compatível com o Node atual, deve ser válido");
  rmSync(join(nm, "better-sqlite3"), {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 100,
  });
});

test("commands/runtime.mjs pode ser importado sem erro", async () => {
  const mod = await import("../../bin/cli/commands/runtime.mjs");
  assert.equal(typeof mod.registerRuntime, "function");
});

function captureRuntimeCommand(t: TestContext) {
  const originalHome = process.env.HOME;
  const originalUserProfile = process.env.USERPROFILE;
  const originalExitCode = process.exitCode;
  process.env.HOME = tmpDir;
  process.env.USERPROFILE = tmpDir;
  process.exitCode = undefined;
  const stdout = t.mock.method(process.stdout, "write", () => true);
  const stderr = t.mock.method(process.stderr, "write", () => true);
  const spawn = t.mock.method(childProcess, "spawnSync", () => ({ status: 0 }));
  syncBuiltinESMExports();
  t.after(() => {
    stdout.mock.restore();
    stderr.mock.restore();
    spawn.mock.restore();
    syncBuiltinESMExports();
    if (originalHome === undefined) delete process.env.HOME;
    else process.env.HOME = originalHome;
    if (originalUserProfile === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = originalUserProfile;
    process.exitCode = originalExitCode;
  });
  return { stdout, stderr, spawn };
}

async function runRuntimeCommand(args: string[], operatorAgyEnv?: Record<string, string>) {
  const { registerRuntime } = await import("../../bin/cli/commands/runtime.mjs");
  const program = new Command().option("--output <format>").exitOverride();
  registerRuntime(program, { operatorAgyEnv });
  await program.parseAsync(["--output", "json", ...args], { from: "user" });
}

test("runtime check reports server SQLite readiness separately from the legacy runtime", async (t) => {
  const { stdout, spawn } = captureRuntimeCommand(t);
  await runRuntimeCommand(["runtime", "check"]);
  assert.deepEqual(JSON.parse(stdout.mock.calls[0].arguments[0]), {
    runtimeDir: join(tmpDir, "runtime", "node_modules"),
    betterSqlite3: { installed: false, valid: false, serverReady: true },
  });
  assert.equal(spawn.mock.callCount(), 1);
  assert.equal(spawn.mock.calls[0].arguments[0], process.execPath);
  assert.match(spawn.mock.calls[0].arguments[1][1], /SELECT 42 AS value/);
});

test("both repair commands report a healthy SQLite binding without running the package manager", async (t) => {
  const { stdout, stderr, spawn } = captureRuntimeCommand(t);
  await runRuntimeCommand(["runtime", "repair"]);
  await runRuntimeCommand(["repair"]);
  assert.deepEqual(
    stdout.mock.calls.map(({ arguments: [message] }) => message),
    ["✓ better-sqlite3 ready\n", "✓ better-sqlite3 ready\n"]
  );
  assert.deepEqual(
    spawn.mock.calls.map(({ arguments: [command] }) => command),
    [process.execPath, process.execPath]
  );
  assert.equal(stderr.mock.callCount(), 0);
  assert.equal(process.exitCode, undefined);
});

test("repair --keytar reports failure on Termux without starting a hook", async (t) => {
  const { stdout, stderr, spawn } = captureRuntimeCommand(t);
  const originalTermuxVersion = process.env.TERMUX_VERSION;
  process.env.TERMUX_VERSION = "fixture";
  t.after(() => {
    if (originalTermuxVersion === undefined) delete process.env.TERMUX_VERSION;
    else process.env.TERMUX_VERSION = originalTermuxVersion;
  });
  await runRuntimeCommand(["repair", "--keytar"]);
  assert.equal(spawn.mock.callCount(), 0);
  assert.equal(stdout.mock.callCount(), 0);
  assert.match(stderr.mock.calls[0].arguments[0], /unsupported keytar platform/);
  assert.equal(
    stderr.mock.calls[1].arguments[0],
    "✗ keytar repair failed. Check the installed version and package permissions.\n"
  );
  assert.equal(process.exitCode, 1);
});

function useAgyFixturePath(t: TestContext, executable = true) {
  const binDir = mkdtempSync(join(tmpDir, "agy fixture path "));
  const oldPath = process.env.PATH;
  const oldApiKey = process.env.OMNIROUTE_API_KEY;
  process.env.PATH = binDir;
  process.env.OMNIROUTE_API_KEY = "fixture-server-credential";
  t.after(() => {
    if (oldPath === undefined) delete process.env.PATH;
    else process.env.PATH = oldPath;
    if (oldApiKey === undefined) delete process.env.OMNIROUTE_API_KEY;
    else process.env.OMNIROUTE_API_KEY = oldApiKey;
  });
  const binary = join(binDir, process.platform === "win32" ? "agy.exe" : "agy");
  if (executable) writeFileSync(binary, "fixture executable", { mode: 0o700 });
  return binary;
}

test("runtime update-agy delegates once to the installed native updater", async (t) => {
  const { spawn } = captureRuntimeCommand(t);
  const binary = useAgyFixturePath(t);
  await runRuntimeCommand(["runtime", "update-agy"]);
  assert.equal(spawn.mock.callCount(), 1);
  const [command, args, options] = spawn.mock.calls[0].arguments;
  assert.equal(command, binary);
  assert.deepEqual(args, ["update"]);
  assert.equal(options.shell, false);
  assert.deepEqual(options.stdio, ["ignore", "inherit", "inherit"]);
  assert.equal(options.env.OMNIROUTE_API_KEY, undefined);
  assert.equal(process.exitCode, 0);
});

test("runtime update-agy uses only the captured operator proxy settings", async (t) => {
  const { spawn } = captureRuntimeCommand(t);
  useAgyFixturePath(t);
  const priorProxy = process.env.http_proxy;
  process.env.http_proxy = "http://late-config.invalid:8080";
  t.after(() => {
    if (priorProxy === undefined) delete process.env.http_proxy;
    else process.env.http_proxy = priorProxy;
  });

  await runRuntimeCommand(["runtime", "update-agy"], {
    HTTPS_PROXY: "http://terminal-proxy.invalid:3128",
    no_proxy: "localhost",
  });

  const [, , { env }] = spawn.mock.calls[0].arguments;
  assert.equal(env.HTTPS_PROXY, "http://terminal-proxy.invalid:3128");
  assert.equal(env.no_proxy, "localhost");
  assert.equal(env.http_proxy, undefined);
  assert.equal(env.OMNIROUTE_API_KEY, undefined);
});

test("runtime update-agy reports a missing native executable without starting anything", async (t) => {
  const { spawn, stderr } = captureRuntimeCommand(t);
  useAgyFixturePath(t, false);
  await runRuntimeCommand(["runtime", "update-agy"]);
  assert.equal(spawn.mock.callCount(), 0);
  assert.match(stderr.mock.calls[0].arguments[0], /Antigravity CLI.*not found on PATH/);
  assert.equal(process.exitCode, 1);
});

test("runtime update-agy propagates the vendor exit status", async (t) => {
  const { spawn } = captureRuntimeCommand(t);
  useAgyFixturePath(t);
  spawn.mock.mockImplementation(() => ({ status: 19 }));
  await runRuntimeCommand(["runtime", "update-agy"]);
  assert.equal(process.exitCode, 19);
});

test("runtime update-agy reports a failed process start", async (t) => {
  const { spawn, stderr } = captureRuntimeCommand(t);
  useAgyFixturePath(t);
  spawn.mock.mockImplementation(() => ({ status: null, error: new Error("Permission denied") }));
  await runRuntimeCommand(["runtime", "update-agy"]);
  assert.match(stderr.mock.calls[0].arguments[0], /Could not run agy update: Permission denied/);
  assert.equal(process.exitCode, 1);
});

test("runtime help makes the updater discoverable without running it", async (t) => {
  const { spawn, stdout } = captureRuntimeCommand(t);
  useAgyFixturePath(t);
  await assert.rejects(runRuntimeCommand(["runtime", "--help"]), {
    code: "commander.helpDisplayed",
  });
  assert.match(stdout.mock.calls.map(({ arguments: [message] }) => message).join(""), /update-agy/);
  assert.equal(spawn.mock.callCount(), 0);
});

function assertNativeUpdate(t: TestContext, readOnly: boolean) {
  const { calls, dataDir, run } = nativeAgyFixture(t, "update");
  if (readOnly) chmodSync(dataDir, 0o500);
  const result = run(
    "-q",
    "--output=json",
    "--lang",
    "en",
    "--api-key",
    "reset-password",
    "--",
    "runtime",
    "update-agy"
  );
  assert.equal(result.status, 19, result.stderr);
  assert.equal(existsSync(join(dataDir, ".env")), false);
  assert.equal(result.stdout, "native stdout\n");
  assert.equal(result.stderr, "native stderr\n");
  assert.equal(
    readFileSync(calls, "utf8"),
    JSON.stringify({
      command: "update",
      args: [],
      proxy: nativeAgyFixtureProxy,
      routerProxy: null,
      key: null,
    }) + "\n"
  );
}

test("runtime update-agy delegates once without provisioning in a writable data directory", (t) => {
  assertNativeUpdate(t, false);
});

test(
  "runtime update-agy runs with an owned read-only data directory",
  { skip: process.platform === "win32" },
  (t) => {
    assertNativeUpdate(t, true);
  }
);
