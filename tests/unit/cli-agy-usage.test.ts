import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  closeSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { cliCoverageNodeArgs } from "../_helpers/cliCwdEnvHarness.ts";
import { nativeAgyFixture, nativeAgyFixtureProxy } from "../_helpers/nativeAgyCliFixture.ts";

const cli = fileURLToPath(new URL("../../bin/omniroute.mjs", import.meta.url));
const coverageArgs = cliCoverageNodeArgs(cli);
const posix = { skip: process.platform === "win32" };
const nativeJson = '{"fixture":"unmodified native payload"}\n';

function fixture(
  t: TestContext,
  mode: "ok" | "error" | "slow" | "missing" = "ok",
  extraEnv: Record<string, string> = {}
) {
  const root = mkdtempSync(join(tmpdir(), "omniroute-agy-usage-"));
  const executableDir = join(root, "native programs");
  const accountHome = join(root, "native home");
  const dataDir = join(root, "router data");
  const calls = join(executableDir, "calls");
  const bus = join(executableDir, "bus");
  mkdirSync(executableDir);
  mkdirSync(accountHome);
  t.after(() => rmSync(root, { force: true, recursive: true }));

  if (mode !== "missing") {
    const action = {
      ok: `if [ "$2" = "--json" ]; then
  printf '%s\\n' '${nativeJson.trim()}'
else
  printf '%s\\n' 'Native account quota'
fi`,
      error: "printf '%s\\n' 'Please sign in to view account usage.' >&2; exit 19",
      slow: "exec /bin/sleep 120",
    }[mode];
    writeFileSync(
      join(executableDir, "agy"),
      `#!/bin/sh
printf '%s|%s|%s|%s|%s\\n' "$1" "$2" "$HTTPS_PROXY" "$HTTP_PROXY" "$OMNIROUTE_API_KEY" >> "\${0%/*}/calls"
printf '%s\\n' "$DBUS_SESSION_BUS_ADDRESS" > "\${0%/*}/bus"
${action}
`,
      { mode: 0o700 }
    );
  }

  const run = (...args: string[]) => {
    const stdoutPath = join(root, "stdout");
    const stderrPath = join(root, "stderr");
    const stdout = openSync(stdoutPath, "w");
    const stderr = openSync(stderrPath, "w");
    try {
      const { status, error } = spawnSync(process.execPath, [...coverageArgs, cli, ...args], {
        cwd: root,
        stdio: ["ignore", stdout, stderr],
        timeout: 15_000,
        env: {
          PATH: executableDir,
          HOME: accountHome,
          LANG: "C.UTF-8",
          CI: "1",
          DATA_DIR: dataDir,
          OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV: "1",
          OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
          OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
          OMNIROUTE_API_KEY: "test-router-key",
          HTTPS_PROXY: "http://operator-proxy.test:8080",
          ...extraEnv,
        },
      });
      assert.equal(error, undefined);
      return {
        status,
        stdout: readFileSync(stdoutPath, "utf8"),
        stderr: readFileSync(stderrPath, "utf8"),
      };
    } finally {
      closeSync(stdout);
      closeSync(stderr);
    }
  };

  return { bus, calls, dataDir, run };
}

test("usage agy forwards native account quota from a PATH directory with spaces", posix, (t) => {
  const { calls, dataDir, run } = fixture(t);
  const result = run("usage", "agy");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "Native account quota\n");
  assert.equal(readFileSync(calls, "utf8"), "usage||http://operator-proxy.test:8080||\n");
  assert.equal(existsSync(dataDir), false);
});

test("usage agy forwards JSON without startup notices or server environment", posix, (t) => {
  const { calls, dataDir, run } = fixture(t);
  mkdirSync(dataDir);
  const envFile = join(dataDir, ".env");
  const originalEnv = "HTTP_PROXY=http://server-proxy.test:8080\n";
  writeFileSync(envFile, originalEnv);

  for (const commands of [
    ["usage", "agy", "--json"],
    ["--output", "json", "usage", "agy"],
  ]) {
    const result = run(...commands);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, nativeJson);
  }
  assert.equal(
    readFileSync(calls, "utf8"),
    "usage|--json|http://operator-proxy.test:8080||\n".repeat(2)
  );
  assert.equal(readFileSync(envFile, "utf8"), originalEnv);
});

test("usage agy remains read-only after the global option terminator", posix, (t) => {
  const { calls, dataDir, run } = fixture(t);
  const result = run("--output", "json", "--", "usage", "agy");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, nativeJson);
  assert.equal(result.stderr, "");
  assert.equal(readFileSync(calls, "utf8"), "usage|--json|http://operator-proxy.test:8080||\n");
  assert.equal(existsSync(dataDir), false);
});

test("usage agy preserves the native sign-in error and exit status", posix, (t) => {
  const { run } = fixture(t, "error");
  const result = run("usage", "agy", "--json");
  assert.equal(result.status, 19, result.stderr);
  assert.equal(result.stdout, "");
  assert.equal(result.stderr, "Please sign in to view account usage.\n");
});

test("usage agy reports when the native CLI is missing", posix, (t) => {
  const { calls, dataDir, run } = fixture(t, "missing");
  const result = run("usage", "agy");
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /Antigravity CLI.*not found on PATH/);
  assert.equal(existsSync(calls), false);
  assert.equal(existsSync(dataDir), false);
});

test("usage agy help and unsupported output do not run the native CLI", posix, (t) => {
  const { calls, run } = fixture(t);
  const help = run("usage", "agy", "--help");
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /Show quota for the locally signed-in Antigravity CLI account/);
  assert.match(help.stdout, /--json\s+Write the native quota response as JSON/);
  const invalid = run("usage", "agy", "--output", "csv");
  assert.equal(invalid.status, 2, invalid.stderr);
  assert.match(invalid.stderr, /supports text and JSON/);
  const unsupported = run("--output", "yaml", "usage", "agy");
  assert.equal(unsupported.status, 2, unsupported.stderr);
  assert.match(unsupported.stderr, /allowed choices/i);
  const missingTimeout = run("usage", "agy", "--timeout");
  assert.equal(missingTimeout.status, 2, missingTimeout.stderr);
  assert.match(missingTimeout.stderr, /argument missing/i);
  assert.equal(existsSync(calls), false);
});

test("usage agy terminates a stalled quota process within the CLI timeout", posix, (t) => {
  const { calls, run } = fixture(t, "slow");
  // The deadline includes the start of the native CLI, which can take more than 100 ms.
  const result = run("usage", "agy", "--timeout", "2000");
  assert.equal(result.status, 124, result.stderr);
  assert.match(result.stderr, /Antigravity quota lookup timed out/);
  assert.equal(readFileSync(calls, "utf8"), "usage||http://operator-proxy.test:8080||\n");
});

test(
  "usage agy forwards the Linux session bus without passing router credentials",
  { skip: process.platform !== "linux" },
  (t) => {
    const address = "unix:abstract=omniroute-fixture-keyring";
    const { bus, calls, dataDir, run } = fixture(t, "ok", { DBUS_SESSION_BUS_ADDRESS: address });
    const result = run("usage", "agy");
    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(bus, "utf8"), `${address}\n`);
    assert.equal(readFileSync(calls, "utf8"), "usage||http://operator-proxy.test:8080||\n");
    assert.equal(existsSync(dataDir), false);
  }
);

test("usage agy rejects invalid deadlines before spawning the native executable", posix, (t) => {
  const { calls, run } = fixture(t);
  for (const timeout of ["0", "NaN", "2147483648"]) {
    const result = run("--timeout", timeout, "usage", "agy");
    assert.equal(result.status, 2, result.stderr);
    assert.match(result.stderr, /positive --timeout in milliseconds/i);
  }
  assert.equal(existsSync(calls), false);
});

test("usage agy discovers and runs the native executable on PATH", (t) => {
  const { calls, dataDir, run } = nativeAgyFixture(t, "usage");
  const result = run("usage", "agy", "--json");
  assert.equal(result.status, 19, result.stderr);
  assert.equal(result.stdout, "native stdout\n");
  assert.equal(result.stderr, "native stderr\n");
  assert.equal(existsSync(join(dataDir, ".env")), false);
  assert.equal(
    readFileSync(calls, "utf8"),
    JSON.stringify({
      command: "usage",
      args: ["--json"],
      proxy: nativeAgyFixtureProxy,
      routerProxy: null,
      key: null,
    }) + "\n"
  );
});
