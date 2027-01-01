import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import { validateBinaryMagic } from "../../../bin/cli/runtime/magicBytes.mjs";

function fixtureDir(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "macho-headers-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("recognizes 32-bit Mach-O headers in both byte orders", (t) => {
  const file = join(fixtureDir(t), "header.bin");
  const header = Buffer.alloc(4);
  header.writeUInt32BE(0xfeedface);
  writeFileSync(file, header);
  assert.equal(validateBinaryMagic(file), "macho");

  header.writeUInt32LE(0xfeedface);
  writeFileSync(file, header);
  assert.equal(validateBinaryMagic(file), "macho-le");
});

test("partial Mach-O signatures with an incorrect final byte are unrecognized", (t) => {
  const file = join(fixtureDir(t), "partial.bin");
  for (const hex of ["feedfa00", "cefaed00", "cffaed00", "cafeba00"]) {
    writeFileSync(file, Buffer.from(hex, "hex"));
    assert.equal(validateBinaryMagic(file), null, hex);
  }
});

test("a directory in place of a native file returns no format", (t) => {
  assert.equal(validateBinaryMagic(fixtureDir(t)), null);
});
