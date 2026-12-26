import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  deleteCallArtifact,
  listCallLogArtifactFiles,
} from "../../src/lib/usage/callLogArtifacts.ts";

test("deleting an orphan keeps the other call artifacts for that day", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "call-log-selective-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const day = "2026-01-02";
  fs.mkdirSync(path.join(root, day));
  for (const name of ["orphan.json", "kept.json"]) {
    fs.writeFileSync(path.join(root, day, name), "{}");
  }

  assert.equal(deleteCallArtifact(`${day}/orphan.json`, root), true);
  assert.deepEqual(
    listCallLogArtifactFiles(root).map((file) => file.relativePath),
    [`${day}/kept.json`]
  );
  assert.equal(deleteCallArtifact(`${day}/kept.json`, root), true);
  assert.equal(fs.existsSync(path.join(root, day)), false);
  assert.equal(fs.existsSync(root), true);
});
