import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { isLocationTrusted } from "../../src/shared/services/cliRuntimeKnownPath.ts";

// cliRuntime.ts computes EXPECTED_PARENT_PATHS from os.homedir() at MODULE LOAD
// time, so HOME/USERPROFILE must be redirected before the module is imported.
const isWin = process.platform === "win32";
const binaryName = isWin ? "opencode.cmd" : "opencode";

const sandboxHome = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-7753-home-"));
const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-7753-outside-"));
const npmPrefix = path.join(sandboxHome, "npm-prefix");
const appData = path.join(sandboxHome, "AppData", "Roaming");
const localAppData = path.join(sandboxHome, "AppData", "Local");

process.env.HOME = sandboxHome;
process.env.USERPROFILE = sandboxHome;
process.env.npm_config_prefix = npmPrefix;
// Keep the real LOCALAPPDATA out of EXPECTED_PARENT_PATHS: on Windows os.tmpdir()
// lives under it, so a temp "untrusted" fixture would otherwise be trusted.
process.env.APPDATA = appData;
process.env.LOCALAPPDATA = localAppData;
delete process.env.CLI_OPENCODE_BIN;

// Trusted install container: npm prefix on Windows (the only known-path location
// for opencode there), ~/.local/bin on POSIX.
const installDir = isWin ? npmPrefix : path.join(sandboxHome, ".local", "bin");
const commandPath = path.join(installDir, binaryName);

const realBinaryContent = "#!/bin/sh\necho fake-opencode-binary-body-padding\n";
const realBinaryPath = path.join(outsideDir, binaryName);
fs.writeFileSync(realBinaryPath, realBinaryContent);
fs.chmodSync(realBinaryPath, 0o755);

if (isWin) {
  // File symlinks require privilege on Windows. The junction makes its target
  // a canonical trusted parent, so the POSIX counterexample does not apply.
  fs.symlinkSync(outsideDir, installDir, "junction");
} else {
  fs.mkdirSync(installDir, { recursive: true });
  fs.symlinkSync(realBinaryPath, commandPath, "file");
}

const { getCliRuntimeStatus, checkKnownPath } =
  await import("../../src/shared/services/cliRuntime.ts");

test("#7753: a CLI symlink located inside an expected parent dir is wrongly reported not-installed when its resolved target escapes EXPECTED_PARENT_PATHS", async () => {
  const known = await checkKnownPath(commandPath);
  assert.equal(known.installed, true, `expected trusted known path, reason=${known.reason}`);
  const status = await getCliRuntimeStatus("opencode");
  assert.equal(
    status.installed,
    true,
    `expected installed=true but got installed=${status.installed} reason=${status.reason}`
  );
});

// Windows keeps the directory junction, which makes its target a trusted parent,
// so this counterexample is registered on POSIX only (a file symlink needs
// privilege there). The positive #7753 case above still runs on both platforms.
if (!isWin)
  test("#7753: a trusted POSIX file symlink needs its original path to pass the trust check", async () => {
    const realPath = await fsp.realpath(commandPath);
    // Mirror getExpectedParentPaths() for the POSIX fixture's environment.
    const expectedParentPaths = [
      sandboxHome,
      path.join(sandboxHome, "bin"),
      installDir,
      sandboxHome, // USERPROFILE
      appData,
      localAppData,
      npmPrefix,
    ];
    const normalize = (value: string) => path.normalize(value).toLowerCase().replace(/\\/g, "/");
    const isPathWithin = (childPath: string, parentPath: string) => {
      const child = normalize(childPath);
      const parent = normalize(parentPath);
      return child === parent || child.startsWith(parent.endsWith("/") ? parent : `${parent}/`);
    };

    assert.equal(
      await isLocationTrusted(realPath, realPath, expectedParentPaths, isPathWithin, fsp.realpath),
      false
    );
    assert.equal(
      await isLocationTrusted(
        commandPath,
        realPath,
        expectedParentPaths,
        isPathWithin,
        fsp.realpath
      ),
      true
    );
  });

test("#7753: a genuinely unsafe symlink whose ORIGINAL location is also untrusted must still be rejected", async (t) => {
  // Neither the path we check nor its resolved target is inside any
  // EXPECTED_PARENT_PATHS entry — this must stay rejected as symlink_escape.
  // Use a separate target because the Windows npm-prefix junction makes its
  // destination a canonical trusted parent.
  const untrustedTargetDir = fs.mkdtempSync(
    path.join(os.tmpdir(), "omniroute-7753-untrusted-target-")
  );
  t.after(() =>
    fsp.rm(untrustedTargetDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  );
  fs.writeFileSync(path.join(untrustedTargetDir, binaryName), realBinaryContent);
  const untrustedDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-7753-untrusted-"));
  t.after(() =>
    fsp.rm(untrustedDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  );
  const untrustedInstallDir = path.join(untrustedDir, "installed");
  fs.symlinkSync(untrustedTargetDir, untrustedInstallDir, isWin ? "junction" : "dir");

  const result = await checkKnownPath(path.join(untrustedInstallDir, binaryName));
  assert.equal(result.installed, false);
  assert.equal(result.reason, "symlink_escape");
});

test.after(async () => {
  await fsp.rm(installDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  await fsp.rm(sandboxHome, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  await fsp.rm(outsideDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
