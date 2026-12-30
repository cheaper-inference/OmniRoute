/**
 * The auto pool must accept every CLI that the Devin executor can start. On Windows it goes through
 * cmd.exe, which looks in the current folder first, completes a name that has no extension and
 * accepts a quoted path. On other systems spawn follows PATH as the filesystem resolves it.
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

const startFolder = process.cwd();

test.afterEach(() => {
  process.chdir(startFolder);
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

test("the current folder is searched on Windows", () => {
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = path.join(dir, "empty");
  process.chdir(installed("current", "devin.EXE"));
  assert.equal(isDevinBinAvailable(), true);
});

test("other systems use the system folders when PATH is not set", () => {
  setPlatform("linux");
  process.env.CLI_DEVIN_BIN = "sh";
  delete process.env.PATH;
  assert.equal(isDevinBinAvailable(), true);
  process.env.PATH = path.join(dir, "empty");
  assert.equal(isDevinBinAvailable(), false);
});

test("a PATH entry with .. after a link follows the link", () => {
  setPlatform("linux");
  const root = path.join(dir, "linked");
  fs.mkdirSync(path.join(root, "real", "nested"), { recursive: true });
  fs.mkdirSync(path.join(root, "real", "bin"));
  fs.writeFileSync(path.join(root, "real", "bin", "devin"), "synthetic", { mode: 0o755 });
  fs.symlinkSync(path.join(root, "real", "nested"), path.join(root, "link"));
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = `${root}/link/../bin`;
  assert.equal(isDevinBinAvailable(), true);
});

test("other systems still need the exact name", () => {
  setPlatform("linux");
  process.env.CLI_DEVIN_BIN = "devin";
  process.env.PATH = installed("linux", "devin.EXE");
  assert.equal(isDevinBinAvailable(), false);
});
