import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

const serveUrl = new URL("../../bin/cli/commands/serve.mjs", import.meta.url);

function runForeground(
  t: TestContext,
  code: number | null,
  signal: NodeJS.Signals | null,
  { stop = false, sqliteReady = true, termux = false, nodeVersion = process.versions.node } = {}
) {
  const home = mkdtempSync(join(tmpdir(), "omniroute-serve-"));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  // Exercise the real command while intercepting child processes and the Android patch.
  const result = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `
        import assert from "node:assert/strict";
        import childProcess from "node:child_process";
        import { EventEmitter } from "node:events";
        import fs from "node:fs";
        import { registerHooks, syncBuiltinESMExports } from "node:module";
        import { fileURLToPath } from "node:url";
        import { Command } from "commander";

        const [url, exitCode, exitSignal, stop] = process.argv.slice(1);
        Object.defineProperty(process.versions, "node", { value: process.env.FIXTURE_NODE_VERSION });
        const dist = fileURLToPath(new URL("../../../dist/", url));
        const existsSync = fs.existsSync;
        fs.existsSync = (path) =>
          typeof path === "string" && path.startsWith(dist)
            ? path === dist + "server.js"
            : existsSync(path);

        const server = Object.assign(new EventEmitter(), {
          pid: 12345,
          stdout: new EventEmitter(),
          stderr: new EventEmitter(),
          kill: (signal) => assert.equal(signal, "SIGTERM"),
        });
        let spawnCount = 0;
        childProcess.spawn = (_exec, _args, options) => {
          assert.equal(++spawnCount, 1);
          assert.equal(options.detached, undefined);
          assert.equal(options.stdio, "pipe");
          return server;
        };
        const syncCalls = [];
        childProcess.spawnSync = (command, args) => {
          syncCalls.push([command, args]);
          return { status: Number(process.env.FIXTURE_SQLITE_STATUS) };
        };
        syncBuiltinESMExports();

        const pidUrl = new URL("../utils/pid.mjs", url).href;
        const stub = [
          "export * from " + JSON.stringify(pidUrl),
          "export function writePidFile() {}",
          "export function cleanupPidFile() {}",
          "export async function findListeningPids() { return []; }",
          "export async function probePortFree() { return true; }",
        ].join(";");
        const androidPatch =
          'export function fixPlaywrightAndroid() { throw new Error("fixture Android patch failure"); }';
        registerHooks({
          resolve(specifier, context, nextResolve) {
            if (context.parentURL === url) {
              const replacement = {
                "../utils/pid.mjs": stub,
                "../../../scripts/build/fixPlaywrightAndroid.mjs": androidPatch,
              }[specifier];
              if (replacement) {
                return { url: "data:text/javascript," + encodeURIComponent(replacement), shortCircuit: true };
              }
            }
            return nextResolve(specifier, context);
          },
        });

        assert.ok(!process.stdin.isTTY);
        const { registerServe } = await import(url);
        const program = new Command().exitOverride();
        registerServe(program);
        await program.parseAsync(["serve", "--no-recovery", "--no-tray", "--no-open"], { from: "user" });
        assert.equal(spawnCount, 1);
        assert.equal(syncCalls.length, 1, "serve only probes SQLite");
        assert.equal(syncCalls[0][0], process.execPath);
        assert.match(syncCalls[0][1][1], /SELECT 42 AS value/);
        if (stop === "true") process.emit("SIGTERM");
        server.emit("exit", JSON.parse(exitCode), JSON.parse(exitSignal));
      `,
      serveUrl.href,
      JSON.stringify(code),
      JSON.stringify(signal),
      String(stop),
    ],
    {
      env: {
        SystemRoot: process.env.SystemRoot,
        HOME: home,
        USERPROFILE: home,
        APPDATA: home,
        DATA_DIR: join(home, "data"),
        NODE_V8_COVERAGE: process.env.NODE_V8_COVERAGE,
        OMNIROUTE_SERVER_HOST: "127.0.0.1",
        TERMUX_VERSION: termux ? "fixture" : undefined,
        FIXTURE_NODE_VERSION: nodeVersion,
        FIXTURE_SQLITE_STATUS: sqliteReady ? "0" : "1",
      },
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
      timeout: 10_000,
    }
  );
  assert.ifError(result.error);
  assert.equal(result.signal, null, result.stderr);
  return result;
}

test("serve in foreground preserves the server's successful exit", (t) => {
  const result = runForeground(t, 0, null);
  assert.equal(result.status, 0, result.stderr);
});

test("serve in foreground preserves the server's nonzero exit code", (t) => {
  const result = runForeground(t, 7, null);
  assert.equal(result.status, 7, result.stderr);
});

test("serve in foreground reports an unexpected server signal as a failure", (t) => {
  const result = runForeground(t, null, "SIGKILL");
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /SIGKILL/);
});

test("serve in foreground reports successful shutdown when it asked the server to stop", (t) => {
  const result = runForeground(t, null, "SIGTERM", { stop: true });
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /SIGTERM/);
});

test("serve in foreground reports successful shutdown if the server exits with a code after SIGTERM", (t) => {
  const result = runForeground(t, 7, null, { stop: true });
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /Server exited with code 7/);
});

test("serve explains SQLite fallback and still starts when the binding and Termux patch fail", (t) => {
  const result = runForeground(t, 0, null, {
    sqliteReady: false,
    termux: true,
    nodeVersion: "23.0.0",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /Native SQLite repair: omniroute runtime repair/);
  assert.match(
    result.stderr,
    /better-sqlite3 could not open an in-memory database\. The server will try its SQLite fallbacks\. Run: omniroute runtime repair/
  );
  assert.match(result.stderr, /Playwright Android patch failed: fixture Android patch failure/);
});
