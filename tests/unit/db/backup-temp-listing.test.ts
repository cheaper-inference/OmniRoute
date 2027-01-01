import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  removeStaleBackupTemps,
  removeStaleSnapshotTemps,
} from "../../../src/lib/db/backupRetention.ts";

test("both temp scans tolerate unavailable directories and see later entries independently", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "backup-temp-listing-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "backups");
  const file = path.join(root, "regular-file");
  fs.writeFileSync(file, "keep");
  for (const scan of [removeStaleSnapshotTemps, removeStaleBackupTemps]) {
    assert.equal(scan(dir), 0);
    assert.equal(scan(file), 0);
  }
  assert.equal(fs.existsSync(dir), false);
  assert.equal(fs.readFileSync(file, "utf8"), "keep");

  fs.mkdirSync(dir);
  const copy = path.join(dir, "db_fixture.sqlite.tmp");
  const snapshot = path.join(dir, ".migration-snapshot-fixture");
  fs.writeFileSync(copy, "partial");
  const old = new Date(0);
  fs.utimesSync(copy, old, old);
  assert.equal(removeStaleSnapshotTemps(dir), 0);
  fs.mkdirSync(snapshot);
  fs.utimesSync(snapshot, old, old);
  assert.equal(removeStaleBackupTemps(dir), 1);
  assert.deepEqual(fs.readdirSync(dir), [path.basename(snapshot)]);
  assert.equal(removeStaleSnapshotTemps(dir), 1);
  assert.deepEqual(fs.readdirSync(dir), []);
});
