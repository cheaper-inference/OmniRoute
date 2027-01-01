import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { shouldProvisionStorageKey } from "../../bin/cli/utils/storageKeyProvision.mjs";

// argv shape is [node, script, ...args]
const argv = (...args: string[]) => ["node", "omniroute", ...args];

test("storage key: informational commands do NOT provision a key", () => {
  assert.equal(shouldProvisionStorageKey(argv("--version")), false);
  assert.equal(shouldProvisionStorageKey(argv("-V")), false);
  assert.equal(shouldProvisionStorageKey(argv("--help")), false);
  assert.equal(shouldProvisionStorageKey(argv("-h")), false);
  assert.equal(shouldProvisionStorageKey(argv("help")), false);
  assert.equal(shouldProvisionStorageKey(argv("completion")), false);
});

test("storage key: bare `omniroute` provisions (serve is the default command)", () => {
  // No args → Commander runs the isDefault `serve` command, which needs the key.
  assert.equal(shouldProvisionStorageKey(argv()), true);
});

test("storage key: --help/--version anywhere in the args still skips", () => {
  assert.equal(shouldProvisionStorageKey(argv("serve", "--help")), false);
  assert.equal(shouldProvisionStorageKey(argv("keys", "list", "-h")), false);
  assert.equal(shouldProvisionStorageKey(argv("--lang", "en", "--version")), false);
});

test("storage key: uninstall does not provision a key on its way out", () => {
  assert.equal(shouldProvisionStorageKey(argv("uninstall")), false);
  assert.equal(shouldProvisionStorageKey(argv("uninstall", "--full", "--yes")), false);
  assert.equal(shouldProvisionStorageKey(argv("--lang", "pt-BR", "uninstall", "--full")), false);
  assert.equal(shouldProvisionStorageKey(argv("--output=json", "uninstall")), false);
});

test("storage key: real commands DO provision (preserves #1622 persistence)", () => {
  assert.equal(shouldProvisionStorageKey(argv("serve")), true);
  assert.equal(shouldProvisionStorageKey(argv("keys", "list")), true);
  assert.equal(shouldProvisionStorageKey(argv("providers")), true);
  assert.equal(shouldProvisionStorageKey(argv("serve", "--port", "20128")), true);
  // global --lang option before a real command must not suppress provisioning
  assert.equal(shouldProvisionStorageKey(argv("--lang", "en", "serve")), true);
});

test("runtime check: uninstall runs on any Node.js, other commands need a supported one", async () => {
  const { shouldValidateCliRuntime } = await import("../../bin/cli/utils/storageKeyProvision.mjs");
  assert.equal(shouldValidateCliRuntime(argv("uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("uninstall", "--full", "--yes")), false);
  assert.equal(shouldValidateCliRuntime(argv("--lang", "pt-BR", "uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("--output=json", "uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("--", "uninstall")), false);

  assert.equal(shouldValidateCliRuntime(argv()), true);
  assert.equal(shouldValidateCliRuntime(argv("serve")), true);
  // Only the command counts: a value that reads "uninstall" does not skip the check.
  assert.equal(shouldValidateCliRuntime(argv("--context", "uninstall", "serve")), true);
});

test("storage key: defensive on non-array input → fail-safe to provisioning", () => {
  // Non-array argv collapses to [] → treated as a bare invocation (default serve),
  // so it provisions. Fail-safe: better to have the key than to skip it.
  // @ts-expect-error intentional bad input
  assert.equal(shouldProvisionStorageKey(undefined), true);
});

test("storage key: only the parsed native Antigravity commands skip provisioning", () => {
  assert.equal(
    shouldProvisionStorageKey(argv("-q", "--output=json", "--", "runtime", "update-agy")),
    false
  );
  assert.equal(shouldProvisionStorageKey(argv("--context", "runtime", "usage", "agy")), false);
  assert.equal(shouldProvisionStorageKey(argv("--context", "runtime", "serve")), true);
  assert.equal(shouldProvisionStorageKey(argv("runtime", "check")), true);
  assert.equal(shouldProvisionStorageKey(argv("usage", "quota")), true);
});

test(
  "storage key: omniroute uninstall --full refused without a terminal writes nothing to DATA_DIR",
  { skip: process.platform === "win32" ? "uses POSIX shell stubs for pm2 and npm" : false },
  () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-uninstall-bootstrap-"));
    const home = path.join(root, "home");
    const bin = path.join(root, "bin");
    const calls = path.join(root, "calls.log");
    const dataDir = path.join(root, "fresh-data");
    fs.mkdirSync(home, { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    // Fake pm2 and npm first on PATH, in case the command ever reached the uninstaller.
    for (const name of ["pm2", "npm"]) {
      const stub = path.join(bin, name);
      fs.writeFileSync(stub, `#!/bin/sh\necho "${name} $*" >> "${calls}"\nexit 0\n`);
      fs.chmodSync(stub, 0o755);
    }

    // Keep the rest of the environment (the CI coverage preloads in NODE_OPTIONS, as in
    // cli-storage-key-bootstrap.test.ts), but never a key that would skip the bootstrap.
    const inherited: NodeJS.ProcessEnv = { ...process.env };
    for (const name of ["STORAGE_ENCRYPTION_KEY", "DATA_DIR", "XDG_CONFIG_HOME"]) {
      delete inherited[name];
    }
    // The real CLI entry point, so the bootstrap that provisions the key runs too.
    const result = spawnSync(
      process.execPath,
      [path.resolve("bin/omniroute.mjs"), "uninstall", "--full"],
      {
        cwd: root,
        env: {
          ...inherited,
          PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}`,
          HOME: home,
          USERPROFILE: home,
          DATA_DIR: dataDir,
          OMNIROUTE_SKIP_UNINSTALL_HOOK: "1",
          OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
          NO_UPDATE_NOTIFIER: "1",
        },
        input: "",
        encoding: "utf8",
        timeout: 120_000,
      }
    );

    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.equal(fs.existsSync(path.join(dataDir, ".env")), false, "no storage key was written");
    assert.equal(fs.existsSync(dataDir), false, "the data directory was not created");
    assert.equal(fs.existsSync(calls), false, "neither pm2 nor npm ran: the stubs logged nothing");
  }
);
