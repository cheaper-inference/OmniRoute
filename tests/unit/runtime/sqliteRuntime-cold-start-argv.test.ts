import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const MODULE_PATH = path.resolve(import.meta.dirname, "../../../bin/cli/runtime/sqliteRuntime.mjs");
const MODULE_URL = pathToFileURL(MODULE_PATH).href;
const sqliteRuntime = await import(MODULE_URL);

test(
  "sqliteRuntime cold-start install keeps HOME out of shell interpretation (#23705)",
  {
    skip: process.platform === "win32",
  },
  () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "omni-sqlite-argv-"));
    const pwned = path.join(root, "pwned");
    const argvLog = path.join(root, "npm-argv.txt");
    const cwdLog = path.join(root, "npm-cwd.txt");
    const fakeBin = path.join(root, "bin");
    const homeDir = path.join(root, `home$(touch ${pwned})`);
    fs.mkdirSync(fakeBin, { recursive: true });
    fs.mkdirSync(homeDir, { recursive: true });
    const fakeNpm = path.join(fakeBin, "npm");
    fs.writeFileSync(
      fakeNpm,
      '#!/bin/sh\nprintf \'%s\\n\' "$@" > "$OMNI_TEST_NPM_ARGV"\nprintf \'%s\' "$PWD" > "$OMNI_TEST_NPM_CWD"\n'
    );
    fs.chmodSync(fakeNpm, 0o755);

    try {
      execFileSync(
        process.execPath,
        [
          "--input-type=module",
          "-e",
          `const mod = await import(${JSON.stringify(MODULE_URL)}); await mod.installRuntime();`,
        ],
        {
          env: {
            ...process.env,
            HOME: homeDir,
            PATH: `${fakeBin}:${process.env.PATH || ""}`,
            OMNI_TEST_NPM_ARGV: argvLog,
            OMNI_TEST_NPM_CWD: cwdLog,
          },
          stdio: ["ignore", "pipe", "pipe"],
          encoding: "utf8",
        }
      );

      assert.equal(fs.existsSync(pwned), false, "shell metacharacters in HOME must not execute");
      assert.equal(
        fs.readFileSync(cwdLog, "utf8"),
        path.join(homeDir, ".omniroute", "runtime"),
        "npm must run inside the runtime directory"
      );
      const args = fs.readFileSync(argvLog, "utf8").trim().split("\n");
      assert.deepEqual(args, [
        "install",
        "--prefix",
        path.join(homeDir, ".omniroute", "runtime"),
        sqliteRuntime.BETTER_SQLITE3_VERSION,
        "--no-audit",
        "--no-fund",
        "--silent",
      ]);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);

test("Windows cold-start install keeps the runtime path out of the shell command line (#23705)", () => {
  const windows = sqliteRuntime.buildRuntimeInstallInvocation("win32");
  assert.equal(windows.options.shell, true);
  assert.ok(windows.options.env.npm_config_prefix.endsWith(path.join(".omniroute", "runtime")));
  assert.ok(
    windows.options.cwd.endsWith(path.join(".omniroute", "runtime")),
    "Windows install must run from RUNTIME_DIR so npm does not modify the caller project"
  );
  assert.equal(windows.command.includes(".omniroute"), false);
  assert.deepEqual(windows.args, []);

  const posix = sqliteRuntime.buildRuntimeInstallInvocation("linux");
  assert.equal(posix.options.shell, false);
  const prefixAt = posix.args.indexOf("--prefix");
  assert.ok(prefixAt >= 0);
  assert.ok(posix.args[prefixAt + 1].endsWith(path.join(".omniroute", "runtime")));
  assert.ok(posix.options.cwd.endsWith(path.join(".omniroute", "runtime")));
});

test("sqliteRuntime install uses execFileSync with an argument array, never execSync", () => {
  const source = fs.readFileSync(MODULE_PATH, "utf8");
  assert.doesNotMatch(source, /\bexecSync\s*\(/);
  assert.match(source, /\bexecFileSync\s*\(/);
});
