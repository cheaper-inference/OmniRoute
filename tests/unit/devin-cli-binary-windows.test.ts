/**
 * On Windows the Devin executor starts the CLI through cmd.exe, which completes a name that has no
 * extension and accepts a quoted path. The auto pool must accept every name that cmd.exe can start.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isDevinBinAvailable } from "../../open-sse/executors/devinCliBinary.ts";

const ENV_KEYS = ["CLI_DEVIN_BIN", "PATH", "PATHEXT", "LOCALAPPDATA"] as const;
const originalEnv = ENV_KEYS.map((key) => [key, process.env[key]] as const);
const platform = Object.getOwnPropertyDescriptor(process, "platform")!;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "devin binary windows "));

function setPlatform(value: string) {
  Object.defineProperty(process, "platform", { ...platform, value });
}

/** One folder per case, so the one-second cache of the check never answers for another case. */
function installed(name: string, file: string): string {
  const folder = path.join(dir, name);
  fs.mkdirSync(folder);
  fs.writeFileSync(path.join(folder, file), "synthetic", { mode: 0o755 });
  return folder;
}

test.beforeEach(() => {
  setPlatform("win32");
  process.env.PATHEXT = ".COM;.EXE;.BAT;.CMD";
  process.env.LOCALAPPDATA = path.join(dir, "no-installer");
});

test.afterEach(() => {
  Object.defineProperty(process, "platform", platform);
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test.after(() => fs.rmSync(dir, { recursive: true, force: true }));

test("the documented CLI_DEVIN_BIN=devin finds devin.exe on PATH", () => {
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = installed("exe", "devin.EXE");
  assert.equal(isDevinBinAvailable(), true);
});

test("a devin.cmd shim is found by its name and by its full path without extension", () => {
  const folder = installed("shim", "devin.CMD");
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = folder;
  assert.equal(isDevinBinAvailable(), true);
  process.env.CLI_DEVIN_BIN = path.join(folder, "devin");
  assert.equal(isDevinBinAvailable(), true);
});

test("a quoted path with spaces is checked without its quotes", () => {
  process.env.CLI_DEVIN_BIN = `"${path.join(installed("quoted", "devin.exe"), "devin.exe")}"`;
  assert.equal(isDevinBinAvailable(), true);
});

test("a missing CLI stays out", () => {
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = installed("other", "other.EXE");
  assert.equal(isDevinBinAvailable(), false);
});

test("other systems still need the exact name", () => {
  setPlatform("linux");
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = installed("linux", "devin.EXE");
  assert.equal(isDevinBinAvailable(), false);
});
