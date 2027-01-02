import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { makeFakeRoot } from "../helpers/packedTarballGate.ts";

/**
 * npm-publish.yml regenerates bin/cli/api-commands/ before it packs; the repository keeps an older
 * copy of some of those files. check:pack-boot packs what the publication packs and leaves the
 * checkout as it found it: self-update refuses a checkout with local changes.
 *
 * The real script runs here, in a git repository. Only npm is replaced, by a shim that records the
 * command files present when `npm pack` runs.
 */

const SCRIPT_PATH = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../scripts/check/check-pack-boot.mjs"
);
const COMMANDS = path.join("bin", "cli", "api-commands");

const GENERATOR = `import fs from "node:fs";
fs.writeFileSync("${COMMANDS}/registry.mjs", "generated");
fs.writeFileSync("${COMMANDS}/usage.mjs", "generated");
`;

const FAKE_NPM = String.raw`#!/usr/bin/env node
const fs = require("node:fs");
const dir = "bin/cli/api-commands";
const seen = Object.fromEntries(
  fs.readdirSync(dir).map((file) => [file, fs.readFileSync(dir + "/" + file, "utf8")])
);
const record = process.env.PACK_RECORD;
fs.writeFileSync(record + ".tmp", JSON.stringify({ args: process.argv.slice(2), seen }));
fs.renameSync(record + ".tmp", record);
if (process.env.PACK_HANGS) setInterval(() => {}, 1000);
else process.exit(1);
`;

function makeRepository() {
  const root = makeFakeRoot({ name: "omniroute", version: "3.8.58" });
  writeFileSync(path.join(root, COMMANDS, "registry.mjs"), "committed");
  writeFileSync(path.join(root, COMMANDS, "combos.mjs"), "committed");
  writeFileSync(path.join(root, "scripts", "cli", "generate-api-commands.mjs"), GENERATOR);
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  git("init", "-q");
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-qm", "fixture");
  return { root, status: () => git("status", "--porcelain") };
}

async function runGate(root: string, { stopDuringPack = false } = {}) {
  const shimDir = mkdtempSync(path.join(os.tmpdir(), "pack-boot-commands-npm-"));
  const record = path.join(shimDir, "pack.json");
  writeFileSync(path.join(shimDir, "npm"), FAKE_NPM, { mode: 0o755 });
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    PATH: `${shimDir}${path.delimiter}${process.env.PATH ?? ""}`,
    PACK_RECORD: record,
    PACK_HANGS: stopDuringPack ? "1" : "",
    // As in check-pack-boot-native-bindings.test.ts: no V8 coverage from this script.
    NODE_V8_COVERAGE: "",
  };
  delete env.OMNIROUTE_PACKED_TARBALL;
  // Its own process group, so the signal reaches the script and npm, as timeout(1) and Ctrl-C do.
  const child = spawn(process.execPath, [SCRIPT_PATH], {
    cwd: root,
    env,
    detached: true,
    stdio: "ignore",
  });
  const ended = new Promise<{ code: number | null }>((resolve) =>
    child.once("exit", (code) => resolve({ code }))
  );
  const running = () => child.exitCode === null && child.signalCode === null;
  const deadline = setTimeout(() => process.kill(-child.pid!, "SIGKILL"), 60_000);
  try {
    if (stopDuringPack) {
      while (!existsSync(record) && running()) {
        await new Promise((resolve) => setTimeout(resolve, 20));
      }
      if (running()) process.kill(-child.pid!, "SIGTERM");
    }
    const { code } = await ended;
    return { code, pack: JSON.parse(readFileSync(record, "utf8")) };
  } finally {
    clearTimeout(deadline);
    rmSync(shimDir, { recursive: true, force: true });
  }
}

test("the gate packs the generated commands and leaves the checkout clean", async () => {
  const { root, status } = makeRepository();
  try {
    const { code, pack } = await runGate(root);
    assert.equal(pack.args[0], "pack");
    assert.deepEqual(pack.seen, {
      "combos.mjs": "committed",
      "registry.mjs": "generated",
      "usage.mjs": "generated",
    });
    assert.equal(code, 1, "the npm shim fails the pack");
    assert.equal(status(), "");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a gate stopped during the pack leaves the checkout clean", async (t) => {
  if (process.platform === "win32") return t.skip("no process groups");
  const { root, status } = makeRepository();
  try {
    const { code, pack } = await runGate(root, { stopDuringPack: true });
    assert.equal(pack.seen["usage.mjs"], "generated");
    assert.notEqual(code, 0);
    assert.equal(status(), "");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
