import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #20514: on Windows an npm-installed CLI is a `.cmd` shim. The healthcheck ran
// it through `spawn(path, args, { shell: true })`, and Node does NOT quote the
// command for cmd.exe, so a shim under a directory with a space (a profile like
// `C:\Users\First Last\AppData\Roaming\npm\claude.cmd`) was split at the space:
// `'C:\Users\First' is not recognized`, healthcheck_failed, and the dashboard
// reported Claude Code as not installed.

const originalClaudeBin = process.env.CLI_CLAUDE_BIN;
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute 20514 spaced "));

test.after(() => {
  if (originalClaudeBin === undefined) delete process.env.CLI_CLAUDE_BIN;
  else process.env.CLI_CLAUDE_BIN = originalClaudeBin;
  fs.rmSync(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#20514: a .cmd shim runs through ComSpec with its path passed in the environment", async () => {
  const { buildProcessSpawn, CLI_SHIM_ENV_VAR } =
    await import("../../src/shared/services/cliRuntime.ts");
  // A spaced directory plus characters cmd.exe treats specially. The probe must keep the
  // path out of the command line and hand it to cmd.exe as an environment value (Hard Rule 13).
  const shim = "C:\\Users\\First Last (x86)\\100%^done!\\AppData\\Roaming\\npm\\claude.cmd";

  const spawnSpec = buildProcessSpawn(shim, ["--version"], true, "C:\\Windows\\system32\\cmd.exe", {
    PATH: "C:\\Windows",
  });

  assert.equal(spawnSpec.file, "C:\\Windows\\system32\\cmd.exe");
  assert.deepEqual(spawnSpec.args, [
    "/d",
    "/s",
    "/v:on",
    "/c",
    `""!${CLI_SHIM_ENV_VAR}!" --version"`,
  ]);
  for (const arg of spawnSpec.args) {
    assert.equal(arg.includes(shim), false, "the shim path never enters the command line");
    assert.equal(arg.includes("First Last"), false);
  }
  assert.equal(spawnSpec.env?.[CLI_SHIM_ENV_VAR], shim);
  assert.equal(spawnSpec.env?.PATH, "C:\\Windows", "the caller's environment is kept");
  assert.equal(spawnSpec.options.windowsVerbatimArguments, true);
  assert.equal("shell" in spawnSpec.options, false);
});

test("#20514: direct executables keep a raw argv without cmd.exe", async () => {
  const { buildProcessSpawn } = await import("../../src/shared/services/cliRuntime.ts");
  const exe = "C:\\Program Files\\Claude\\claude.exe";

  const spawnSpec = buildProcessSpawn(exe, ["--version"], false, "cmd.exe");

  assert.equal(spawnSpec.file, exe);
  assert.deepEqual(spawnSpec.args, ["--version"]);
  assert.deepEqual(spawnSpec.options, {});
  assert.equal(
    spawnSpec.env,
    undefined,
    "a direct executable keeps the caller's environment as is"
  );
});

test(
  "#20514: claude.cmd under a directory with a space passes the healthcheck",
  { skip: process.platform !== "win32" && "Windows cmd.exe shim behavior" },
  async () => {
    const shim = path.join(tempDir, "claude.cmd");
    fs.writeFileSync(shim, "@echo off\r\necho 2.1.157 (Claude Code)\r\n");
    process.env.CLI_CLAUDE_BIN = shim;
    delete process.env.CLI_MODE;

    const { getCliRuntimeStatus } = await import("../../src/shared/services/cliRuntime.ts");
    const status = await getCliRuntimeStatus("claude");

    assert.equal(status.installed, true);
    assert.equal(status.commandPath, shim);
    assert.equal(status.reason, null, `expected a passing healthcheck, got ${status.reason}`);
    assert.equal(status.runnable, true);
  }
);
