import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";
import { PassThrough } from "node:stream";
import {
  confirmPrompt,
  registerUninstall,
  runUninstallCommand,
  UNINSTALL_SCRIPT,
} from "../../../bin/cli/commands/uninstall.mjs";

// `omniroute uninstall` runs scripts/build/uninstall.mjs, which calls `pm2 delete omniroute` and
// `npm uninstall -g omniroute`. The runs below put fake pm2 and npm first on PATH, so the real
// ones are never reached.
const skip = process.platform === "win32" ? "uses POSIX shell stubs for pm2 and npm" : false;

type Sandbox = { root: string; home: string; bin: string; calls: string; dataDir: string };

function makeSandbox(): Sandbox {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-uninstall-cmd-"));
  const home = path.join(root, "home");
  const bin = path.join(root, "bin");
  const calls = path.join(root, "calls.log");
  const dataDir = path.join(root, "custom-data");
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(bin, { recursive: true });
  for (const name of ["pm2", "npm"]) {
    const stub = path.join(bin, name);
    fs.writeFileSync(stub, `#!/bin/sh\necho "${name} $*" >> "${calls}"\nexit 0\n`);
    fs.chmodSync(stub, 0o755);
  }
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "db");
  // A client configuration backup, written the way src/shared/services/backupService.ts does.
  const backups = path.join(dataDir, "backups", "claude");
  fs.mkdirSync(backups, { recursive: true });
  const backupName = "settings_2026-12-01T10-00-00-000Z.json";
  fs.writeFileSync(path.join(backups, backupName), "{}");
  fs.writeFileSync(
    path.join(backups, `${backupName}.meta.json`),
    JSON.stringify({
      originalPath: path.join(home, ".claude", "settings.json"),
      backupName,
      toolId: "claude",
      createdAt: "2026-12-01T10:00:00.000Z",
    })
  );
  return { root, home, bin, calls, dataDir };
}

/** Runs the command against the sandbox and returns its exit code and the uninstaller output. */
async function runInSandbox(sandbox: Sandbox, opts: { full?: boolean; yes?: boolean }) {
  const saved = { ...process.env };
  process.env.PATH = `${sandbox.bin}${path.delimiter}${process.env.PATH ?? ""}`;
  process.env.HOME = sandbox.home;
  process.env.USERPROFILE = sandbox.home;
  process.env.DATA_DIR = sandbox.dataDir;
  delete process.env.OMNIROUTE_SKIP_UNINSTALL_HOOK;
  delete process.env.npm_lifecycle_event;
  let output = "";
  try {
    const exitCode = await runUninstallCommand(opts, {
      spawnSync: (command: string, args: string[], options: object) => {
        const result = spawnSync(command, args, { ...options, stdio: "pipe", encoding: "utf8" });
        output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
        return result;
      },
    });
    return { exitCode, output };
  } finally {
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
}

const readCalls = (sandbox: Sandbox) =>
  fs.existsSync(sandbox.calls) ? fs.readFileSync(sandbox.calls, "utf8") : "";

test("omniroute uninstall is registered with --full and --yes", async () => {
  const program = new Command();
  registerUninstall(program);
  const command = program.commands.find((entry) => entry.name() === "uninstall");
  assert.ok(command, "uninstall command registered");
  const flags = command.options.map((option) => option.long);
  assert.deepEqual(flags.sort(), ["--full", "--yes"]);
});

test("the uninstaller it runs ships in the npm package", () => {
  assert.equal(UNINSTALL_SCRIPT, path.resolve("scripts/build/uninstall.mjs"));
  assert.ok(fs.existsSync(UNINSTALL_SCRIPT));
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8")) as { files: string[] };
  assert.ok(packageJson.files.includes("scripts/build/uninstall.mjs"));
});

test("uninstall --full without --yes and without a terminal changes nothing", async () => {
  const spawned: unknown[] = [];
  const exitCode = await runUninstallCommand(
    { full: true },
    { isTTY: false, spawnSync: (...args: unknown[]) => spawned.push(args) }
  );
  assert.equal(exitCode, 2);
  assert.deepEqual(spawned, []);
});

test("the --full confirmation answers no when the input ends without an answer", async () => {
  // Ctrl-D at the prompt closes the input without an answer.
  const input = new PassThrough();
  const answer = confirmPrompt("Erase?", { input, output: new PassThrough() });
  input.end();
  assert.equal(await answer, false);
});

test("the --full confirmation answers yes only to y", async () => {
  for (const [typed, expected] of [
    ["y\n", true],
    ["Y\n", true],
    ["n\n", false],
    ["\n", false],
  ] as const) {
    const input = new PassThrough();
    const answer = confirmPrompt("Erase?", { input, output: new PassThrough() });
    input.write(typed);
    assert.equal(await answer, expected, JSON.stringify(typed));
  }
});

test("uninstall --full stops when the confirmation is declined", async () => {
  const spawned: unknown[] = [];
  const questions: string[] = [];
  const exitCode = await runUninstallCommand(
    { full: true },
    {
      isTTY: true,
      confirm: async (question: string) => {
        questions.push(question);
        return false;
      },
      spawnSync: (...args: unknown[]) => spawned.push(args),
    }
  );
  assert.equal(exitCode, 1);
  assert.equal(questions.length, 1);
  assert.deepEqual(spawned, []);
});

test(
  "uninstall --full --yes erases the data directory, keeps the client backups and removes the package",
  { skip },
  async () => {
    const sandbox = makeSandbox();
    const { exitCode, output } = await runInSandbox(sandbox, { full: true, yes: true });

    assert.equal(exitCode, 0, output);
    assert.equal(fs.existsSync(sandbox.dataDir), false, "data directory erased");
    const kept = fs
      .readdirSync(sandbox.root)
      .filter((name) => name.startsWith("custom-data-client-backups-"));
    assert.equal(kept.length, 1, output);
    assert.ok(fs.existsSync(path.join(sandbox.root, kept[0], "claude")));
    const calls = readCalls(sandbox);
    assert.match(calls, /^pm2 delete omniroute$/m);
    assert.match(calls, /^npm uninstall -g omniroute$/m);
  }
);

test(
  "uninstall without --full keeps the data directory and removes the package",
  { skip },
  async () => {
    const sandbox = makeSandbox();
    const { exitCode, output } = await runInSandbox(sandbox, {});

    assert.equal(exitCode, 0, output);
    assert.ok(fs.existsSync(path.join(sandbox.dataDir, "storage.sqlite")), "data directory kept");
    assert.match(output, new RegExp(sandbox.dataDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(readCalls(sandbox), /^npm uninstall -g omniroute$/m);
  }
);
