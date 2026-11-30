import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";

const serveUrl = new URL("../../bin/cli/commands/serve.mjs", import.meta.url);

function runForeground(code: number | null, signal: NodeJS.Signals | null, stop = false) {
  // Run the real command and observe its exit without accessing a build or
  // delivering OS signals. Only the standalone server and port probe are stubbed.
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
        syncBuiltinESMExports();

        const pidUrl = new URL("../utils/pid.mjs", url).href;
        const stub = [
          "export * from " + JSON.stringify(pidUrl),
          "export function writePidFile() {}",
          "export function cleanupPidFile() {}",
          "export async function findListeningPids() { return []; }",
          "export async function probePortFree() { return true; }",
        ].join(";");
        registerHooks({
          resolve(specifier, context, nextResolve) {
            if (context.parentURL === url && specifier === "../utils/pid.mjs") {
              return { url: "data:text/javascript," + encodeURIComponent(stub), shortCircuit: true };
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
        if (stop === "true") process.emit("SIGTERM");
        server.emit("exit", JSON.parse(exitCode), JSON.parse(exitSignal));
      `,
      serveUrl.href,
      JSON.stringify(code),
      JSON.stringify(signal),
      String(stop),
    ],
    {
      env: { SystemRoot: process.env.SystemRoot, OMNIROUTE_SERVER_HOST: "127.0.0.1" },
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
      timeout: 10_000,
    }
  );
  assert.ifError(result.error);
  assert.equal(result.signal, null, result.stderr);
  return result;
}

test("serve in foreground preserves the server's successful exit", () => {
  const result = runForeground(0, null);
  assert.equal(result.status, 0, result.stderr);
});

test("serve in foreground preserves the server's nonzero exit code", () => {
  const result = runForeground(7, null);
  assert.equal(result.status, 7, result.stderr);
});

test("serve in foreground reports an unexpected server signal as a failure", () => {
  const result = runForeground(null, "SIGKILL");
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /SIGKILL/);
});

test("serve in foreground reports successful shutdown when it asked the server to stop", () => {
  const result = runForeground(null, "SIGTERM", true);
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /SIGTERM/);
});

test("serve in foreground reports successful shutdown if the server exits with a code after SIGTERM", () => {
  const result = runForeground(7, null, true);
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /Server exited with code 7/);
});
