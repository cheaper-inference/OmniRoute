import assert from "node:assert/strict";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

import { openLogExportReadOnlyDb } from "../../../src/lib/db/logExportReadOnly.ts";

const originalDir = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "log-export-read-only-"));
const file = join(dir, "storage.sqlite");
process.env.DATA_DIR = dir;

test.after(() => {
  if (originalDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDir;
  rmSync(dir, { recursive: true, force: true });
});

test("opening a missing export database does not create it", () => {
  assert.throws(() => openLogExportReadOnlyDb(), /unable to open database file/i);
  assert.equal(existsSync(file), false);
});

test("a failed pragma closes the export connection and rethrows the original value", (t) => {
  writeFileSync(file, "");
  const failure = { reason: "setup failed" };
  const opened: DatabaseSync[] = [];
  t.mock.method(DatabaseSync.prototype, "exec", function (this: DatabaseSync) {
    opened.push(this);
    throw failure;
  });
  try {
    assert.throws(
      () => openLogExportReadOnlyDb(),
      (error: unknown) => error === failure
    );
    assert.equal(opened.length, 1);
    assert.equal(opened[0].isOpen, false);
  } finally {
    for (const db of opened) if (db.isOpen) db.close();
    rmSync(file);
  }
});
