import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { parse } from "jsonc-parser";

import {
  mergeJsonConfig,
  readJsonValue,
} from "../../../src/lib/cli-helper/config-generator/jsonMerge.ts";

function fixture(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "jsonc-inputs-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return join(dir, "settings.jsonc");
}

test("valid JSON with a non-object root is rejected without changing the source", (t) => {
  const path = fixture(t);
  for (const text of ["null", "false", "42", '"text"', '[{"theme":"dark"}]']) {
    writeFileSync(path, text);
    assert.throws(() => mergeJsonConfig(path, [[["theme"], "light"]]), /root must be an object/);
    assert.equal(readFileSync(path, "utf8"), text);
  }
});

test("JSONC lookup distinguishes falsy leaves from missing paths and stops at scalars", (t) => {
  const path = fixture(t);
  assert.equal(readJsonValue(path, ["editor"]), undefined);
  writeFileSync(path, '{"editor":{"wrap":false,"indent":0,"font":null,"theme":"dark",},}');
  for (const [key, value] of Object.entries({
    wrap: false,
    indent: 0,
    font: null,
    theme: "dark",
  })) {
    assert.equal(readJsonValue(path, ["editor", key]), value);
    assert.equal(readJsonValue(path, ["editor", key, "nested"]), undefined);
  }
});

test("sequential edits preserve comments and siblings without writing the preview to disk", (t) => {
  const path = fixture(t);
  const source = '{\n  // local preference\n  "editor": {"wrap": true, "indent": 2},\n}';
  writeFileSync(path, source);
  const preview = mergeJsonConfig(path, [
    [["editor", "indent"], 4],
    [["editor", "theme"], "light"],
  ]);
  assert.match(preview, /\/\/ local preference/);
  assert.deepEqual(parse(preview), { editor: { wrap: true, indent: 4, theme: "light" } });
  assert.equal(readFileSync(path, "utf8"), source);
});
