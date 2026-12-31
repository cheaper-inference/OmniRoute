/**
 * The skill sandbox must (1) stop buffering container output at a cap, kill the container and say
 * the output was truncated, and (2) start every runtime with the same limits: one CPU formula,
 * dropped capabilities, no-new-privileges and a process cap. A runtime that silently runs a weaker
 * sandbox than Docker defeats the documented model.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { createRequire } from "node:module";

import { ALL_PROVIDERS } from "../../src/lib/skills/containerProvider.ts";

const require = createRequire(import.meta.url);
const childProcess = require("child_process");
const MiB = 1024 * 1024;

function fakeProcess() {
  const proc = new EventEmitter() as EventEmitter & Record<string, unknown>;
  proc.stdout = new EventEmitter();
  proc.stderr = new EventEmitter();
  proc.kill = (signal: string) => {
    proc.killedSignal = signal;
    setImmediate(() => proc.emit("close", null));
    return true;
  };
  return proc;
}

type SandboxModule = typeof import("../../src/lib/skills/sandbox.ts");

async function withSandbox(fakeSpawn: unknown, fn: (mod: SandboxModule) => Promise<void>) {
  const originalSpawn = childProcess.spawn;
  const originalRuntime = process.env.SKILLS_SANDBOX_RUNTIME;
  process.env.SKILLS_SANDBOX_RUNTIME = "docker";
  childProcess.spawn = fakeSpawn;
  try {
    // A fresh module per call: the runner is a singleton that caches its provider.
    await fn(
      (await import(
        `../../src/lib/skills/sandbox.ts?run=${Date.now()}-${Math.random()}`
      )) as SandboxModule
    );
  } finally {
    childProcess.spawn = originalSpawn;
    if (originalRuntime === undefined) delete process.env.SKILLS_SANDBOX_RUNTIME;
    else process.env.SKILLS_SANDBOX_RUNTIME = originalRuntime;
  }
}

/** A fake `docker run` that emits `chunks` and exits 0 unless it was killed first. */
function printingSpawn(
  chunks: Array<{ stream: "stdout" | "stderr"; data: Buffer }>,
  seen: { runProc?: ReturnType<typeof fakeProcess>; kills: number }
) {
  return (_cmd: string, args: string[]) => {
    const proc = fakeProcess();
    if (args[0] === "kill") seen.kills += 1;
    if (args[0] === "run") {
      seen.runProc = proc;
      setImmediate(() => {
        for (const { stream, data } of chunks) (proc[stream] as EventEmitter).emit("data", data);
        if (!proc.killedSignal) proc.emit("close", 0);
      });
    }
    return proc;
  };
}

test("output past the cap is dropped, the container is killed once and the result is truncated", async () => {
  const seen = { kills: 0 } as { runProc?: ReturnType<typeof fakeProcess>; kills: number };
  const chunk = Buffer.alloc(MiB, 97);
  const chunks = Array.from({ length: 20 }, () => ({ stream: "stdout" as const, data: chunk }));

  await withSandbox(printingSpawn(chunks, seen), async ({ sandboxRunner }) => {
    const result = await sandboxRunner.run("alpine", ["yes"]);

    assert.equal(result.truncated, true);
    assert.ok(
      result.stdout.length + result.stderr.length <= 8 * MiB,
      `buffered ${result.stdout.length + result.stderr.length} chars of 20 MiB`
    );
    assert.equal(seen.runProc?.killedSignal, "SIGTERM");
    assert.equal(seen.kills, 1);
    assert.equal(result.killed, true);
  });
});

test("the cap counts stdout and stderr together", async () => {
  const seen = { kills: 0 } as { runProc?: ReturnType<typeof fakeProcess>; kills: number };
  const chunk = Buffer.alloc(MiB, 97);
  const chunks = [
    ...Array.from({ length: 5 }, () => ({ stream: "stdout" as const, data: chunk })),
    ...Array.from({ length: 5 }, () => ({ stream: "stderr" as const, data: chunk })),
  ];

  await withSandbox(printingSpawn(chunks, seen), async ({ sandboxRunner }) => {
    const result = await sandboxRunner.run("alpine", ["yes"]);
    assert.equal(result.truncated, true, "5 MiB + 5 MiB is past an 8 MiB shared cap");
    assert.ok(result.stdout.length + result.stderr.length <= 8 * MiB);
  });
});

test("small output is returned whole: not truncated, not killed", async () => {
  const seen = { kills: 0 } as { runProc?: ReturnType<typeof fakeProcess>; kills: number };
  const chunks = [
    { stream: "stdout" as const, data: Buffer.from("hello\n") },
    { stream: "stderr" as const, data: Buffer.from("warn\n") },
  ];

  await withSandbox(printingSpawn(chunks, seen), async ({ sandboxRunner }) => {
    const result = await sandboxRunner.run("alpine", ["echo", "hello"]);
    assert.equal(result.truncated, false);
    assert.equal(result.stdout, "hello\n");
    assert.equal(result.stderr, "warn\n");
    assert.equal(result.killed, false);
    assert.equal(seen.kills, 0);
  });
});

const config = (cpuLimit: number) => ({
  cpuLimit,
  memoryLimit: 256,
  timeout: 30000,
  networkEnabled: false,
  readOnly: true,
});

function flagValue(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index === -1 ? undefined : args[index + 1];
}

// Runtimes known to take --pids-limit (Docker engines). Apple's and WSL's CLIs are not confirmed to,
// so they are left out on purpose rather than risk a sandbox that refuses to start.
const TAKES_PIDS_LIMIT = new Set(["docker", "podman", "orbstack"]);

for (const provider of ALL_PROVIDERS) {
  test(`${provider.id}: the same limits as every other runtime`, () => {
    const one = provider.buildRun("alpine", ["true"], "id", config(100)).args;
    const more = provider.buildRun("alpine", ["true"], "id", config(250)).args;
    const wrong = [
      ["--cap-drop", "ALL", flagValue(one, "--cap-drop")],
      ["--security-opt", "no-new-privileges", flagValue(one, "--security-opt")],
      // cpuLimit 100 is one CPU, not a 100-CPU quota
      ["--cpus (cpuLimit 100)", "1", flagValue(one, "--cpus")],
      ["--cpus (cpuLimit 250)", "2.5", flagValue(more, "--cpus")],
      ...(TAKES_PIDS_LIMIT.has(provider.id)
        ? [["--pids-limit", "100", flagValue(one, "--pids-limit")]]
        : []),
    ]
      .filter(([, want, got]) => want !== got)
      .map(([flag, want, got]) => `${flag}: want ${want}, got ${got}`);
    assert.deepEqual(wrong, []);
  });
}

test("container runtimes preserve argument order and independent command arrays", () => {
  const binaries = new Map([
    ["docker", "docker"],
    ["apple", "container"],
    ["wsl", "wslc"],
    ["orbstack", "orbstack"],
    ["podman", "podman"],
  ]);
  assert.equal(ALL_PROVIDERS.length, binaries.size);
  for (const provider of ALL_PROVIDERS) {
    const command = ["echo", "two words", "--read-only"];
    const pidFlags = TAKES_PIDS_LIMIT.has(provider.id) ? ["--pids-limit", "100"] : [];
    for (const [networkEnabled, readOnly] of [
      [false, true],
      [false, false],
      [true, true],
      [true, false],
    ] as const) {
      const run = provider.buildRun("alpine", command, "sample", {
        ...config(125),
        networkEnabled,
        readOnly,
      });
      assert.equal(run.command, binaries.get(provider.id));
      assert.deepEqual(
        run.args,
        [
          "run",
          "--rm",
          "--name",
          "omniroute-sample",
          "--cpus",
          "1.25",
          "--memory",
          "256m",
          "--network",
          networkEnabled ? "bridge" : "none",
          "--cap-drop",
          "ALL",
          "--security-opt",
          "no-new-privileges",
          ...pidFlags,
          "--tmpfs",
          "/tmp:rw,noexec,nosuid,size=64m",
          "--tmpfs",
          "/workspace:rw,noexec,nosuid,size=64m",
          "--workdir",
          "/workspace",
          ...(readOnly ? ["--read-only"] : []),
          "alpine",
          "echo",
          "two words",
          "--read-only",
        ],
        provider.id
      );
      assert.deepEqual(run.killArgs("sample"), ["kill", "sample"]);
      run.args.length = 0;
    }
    assert.deepEqual(command, ["echo", "two words", "--read-only"]);
  }
});
