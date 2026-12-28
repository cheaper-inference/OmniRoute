import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import test from "node:test";

import { parseExtraMigrationDirs } from "../../src/lib/db/migrationRunner/extraDirs.ts";

const root = mkdtempSync(join(tmpdir(), "extra-migration-dirs-"));
test.after(() => rmSync(root, { recursive: true, force: true }));

test("extra directories keep declaration order and equals signs inside paths", () => {
  const nested = join(root, "group=one");
  mkdirSync(nested);
  const namespace = "a".repeat(16);
  const input = [" ", " z = " + nested, "", namespace + "=" + root, ""].join(delimiter);
  assert.deepEqual(parseExtraMigrationDirs(input), [
    { namespace: "z", dir: nested },
    { namespace, dir: root },
  ]);
  assert.throws(() => parseExtraMigrationDirs(namespace + "a=" + root), /Invalid namespace/);
});

test("a namespace cannot be repeated, left without a directory or pointed at a file", () => {
  const file = join(root, "notes.txt");
  writeFileSync(file, "");
  const first = "app=" + root;
  assert.throws(
    () => parseExtraMigrationDirs([first, " app = " + root].join(delimiter)),
    /Duplicate namespace "app"/
  );
  assert.throws(() => parseExtraMigrationDirs("app=  "), /Empty directory for namespace "app"/);
  assert.throws(
    () => parseExtraMigrationDirs("app=" + file),
    /Path for namespace "app" is not a directory/
  );
});
