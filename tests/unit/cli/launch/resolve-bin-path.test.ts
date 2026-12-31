import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, delimiter, dirname, join } from "node:path";
import test from "node:test";

import { findOnPath } from "../../../../bin/cli/launch/core/resolve-bin.mjs";

test("absolute launcher paths are checked directly even when PATH contains a matching name", (t) => {
  const root = mkdtempSync(join(tmpdir(), "launch-absolute-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const missing = join(root, basename(process.execPath));

  assert.equal(findOnPath(process.execPath, root), process.execPath);
  assert.equal(findOnPath(missing, dirname(process.execPath)), null);
  assert.equal(findOnPath(root, dirname(process.execPath)), null);
  assert.equal(findOnPath(basename(process.execPath), undefined), null);
});

test(
  "POSIX lookup skips empty entries, directories and non-executable files in PATH order",
  { skip: process.platform === "win32" },
  (t) => {
    const root = mkdtempSync(join(tmpdir(), "launch-search-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const [directory, plain, first, second] = ["directory", "plain", "first", "second"].map(
      (name) => join(root, name)
    );
    const name = "sample-tool";
    for (const dir of [directory, plain, first, second]) mkdirSync(dir);
    mkdirSync(join(directory, name));
    writeFileSync(join(plain, name), "", { mode: 0o600 });
    for (const dir of [first, second]) symlinkSync(process.execPath, join(dir, name));

    const skipped = ["", join(root, "missing"), directory, plain];
    assert.equal(findOnPath(name, skipped.join(delimiter)), null);
    assert.equal(findOnPath(name, [...skipped, first, second].join(delimiter)), join(first, name));
    assert.equal(findOnPath(name, [second, first].join(delimiter)), join(second, name));
  }
);
