import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  closeSync,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { TestContext } from "node:test";
import { BIN, cliCoverageNodeArgs } from "./cliCwdEnvHarness.ts";

export const nativeAgyFixtureProxy = "http://terminal-proxy.invalid:3128";

/** A Node executable on PATH acts as the native CLI and runs the named fixture script. */
export function nativeAgyFixture(t: TestContext, command: "update" | "usage") {
  const root = mkdtempSync(join(tmpdir(), "omniroute native agy "));
  const dataDir = join(root, "router data");
  const home = join(root, "native home");
  const programDir = join(root, "native programs");
  const calls = join(root, "calls.jsonl");
  const windows = process.platform === "win32";
  mkdirSync(dataDir);
  mkdirSync(home);
  mkdirSync(programDir);
  t.after(() => {
    if (!windows) chmodSync(dataDir, 0o700);
    rmSync(root, { force: true, recursive: true });
  });

  const executable = join(programDir, windows ? "agy.exe" : "agy");
  if (windows) copyFileSync(process.execPath, executable);
  else symlinkSync(process.execPath, executable);

  writeFileSync(
    join(root, command),
    String.raw`const { appendFileSync } = require("node:fs");
appendFileSync(${JSON.stringify(calls)}, JSON.stringify({
  command: ${JSON.stringify(command)},
  args: process.argv.slice(2),
  proxy: process.env.HTTPS_PROXY ?? null,
  routerProxy: process.env.HTTP_PROXY ?? null,
  key: process.env.OMNIROUTE_API_KEY ?? null,
}) + "\n");
process.stdout.write("native stdout\n");
process.stderr.write("native stderr\n");
process.exitCode = 19;
`,
    "utf8"
  );

  const run = (...args: string[]) => {
    const stdoutPath = join(root, "stdout");
    const stderrPath = join(root, "stderr");
    const stdout = openSync(stdoutPath, "w");
    const stderr = openSync(stderrPath, "w");
    try {
      const result = spawnSync(process.execPath, [...cliCoverageNodeArgs(BIN), BIN, ...args], {
        cwd: root,
        stdio: ["ignore", stdout, stderr],
        encoding: "utf8",
        timeout: 15_000,
        env: {
          [windows ? "Path" : "PATH"]: programDir,
          HOME: home,
          USERPROFILE: home,
          SystemRoot: process.env.SystemRoot,
          ...(windows ? { TEMP: root, TMP: root } : {}),
          LANG: "C.UTF-8",
          CI: "1",
          DATA_DIR: dataDir,
          OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV: "1",
          OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
          OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
          OMNIROUTE_API_KEY: "fixture-server-key",
          [windows ? "Https_Proxy" : "HTTPS_PROXY"]: nativeAgyFixtureProxy,
        },
      });
      assert.equal(result.error, undefined);
      return {
        status: result.status,
        stdout: readFileSync(stdoutPath, "utf8"),
        stderr: readFileSync(stderrPath, "utf8"),
      };
    } finally {
      closeSync(stdout);
      closeSync(stderr);
    }
  };
  return { calls, dataDir, run };
}
