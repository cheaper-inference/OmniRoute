import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { eraseRefusalReason } from "../../../bin/cli/data-dir.mjs";

// `omniroute uninstall --full` erases the data directory recursively. These cases check the
// guard without running the uninstaller, so a regression here never erases anything real.
function makeHome() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-erase-guard-"));
  const home = path.join(root, "home");
  fs.mkdirSync(path.join(home, ".omniroute"), { recursive: true });
  return { root, home };
}

test("an empty data directory path is refused", () => {
  const { home } = makeHome();
  assert.equal(eraseRefusalReason("", home), "the path is empty");
  assert.equal(eraseRefusalReason("   ", home), "the path is empty");
});

test("the root of the filesystem is refused", () => {
  const { home } = makeHome();
  const root = path.parse(process.cwd()).root;
  assert.equal(eraseRefusalReason(root, home), "it is the root of a filesystem");
});

test("the home directory is refused, with or without a trailing separator", () => {
  const { home } = makeHome();
  assert.equal(eraseRefusalReason(home, home), "it is the home directory");
  assert.equal(eraseRefusalReason(home + path.sep, home), "it is the home directory");
});

test("a directory that contains the home directory is refused", () => {
  const { root, home } = makeHome();
  assert.equal(eraseRefusalReason(root, home), "it contains the home directory");
  assert.equal(eraseRefusalReason(path.dirname(root), home), "it contains the home directory");
});

test(
  "a symbolic link to the home directory is refused",
  { skip: process.platform === "win32" },
  () => {
    const { root, home } = makeHome();
    const link = path.join(root, "data-link");
    fs.symlinkSync(home, link);
    assert.equal(eraseRefusalReason(link, home), "it is the home directory");
    assert.equal(eraseRefusalReason(home, link), "it is the home directory");
  }
);

test("a data directory inside the home directory, or next to it, may be erased", () => {
  const { root, home } = makeHome();
  assert.equal(eraseRefusalReason(path.join(home, ".omniroute"), home), null);
  assert.equal(eraseRefusalReason(path.join(home, ".config", "omniroute"), home), null);
  // Shares the first letters of the home path but is not a parent of it.
  assert.equal(eraseRefusalReason(path.join(root, "ho"), home), null);
});
