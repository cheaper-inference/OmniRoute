import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeCodeLanguage,
  stripCode,
} from "../../../open-sse/services/compression/engines/rtk/codeStripper.ts";

test("language aliases tolerate mixed case and unknown hints leave detection to the snippet", () => {
  assert.equal(normalizeCodeLanguage("  TsX "), "typescript");
  assert.equal(normalizeCodeLanguage("RB"), "ruby");
  for (const hint of [undefined, null, "", "unlisted"]) {
    const language = normalizeCodeLanguage(hint);
    assert.equal(language, "unknown");
    assert.equal(stripCode('puts "hello"', language).language, "ruby");
  }
  assert.equal(stripCode("plain text").language, "unknown");
});

test("line counts include every line when opt-in comment removal leaves no code", () => {
  const input = "// const example = 1;\r\n/* end of example */";
  assert.deepEqual(stripCode(input, "javascript", { removeComments: true }), {
    text: "",
    strippedLines: 2,
    language: "javascript",
  });
});

test("blank line removal and trailing whitespace cleanup can be disabled independently", () => {
  const input = "const a = 1;  \r\n\r\n  log(a);\t";
  assert.deepEqual(stripCode(input, "unknown", { removeEmptyLines: false }), {
    text: "const a = 1;\n\n  log(a);",
    strippedLines: 0,
    language: "javascript",
  });
  assert.deepEqual(
    stripCode(input.replaceAll("\r\n", "\n"), "unknown", { collapseWhitespace: false }),
    {
      text: "const a = 1;  \n  log(a);\t",
      strippedLines: 1,
      language: "javascript",
    }
  );
});

test("JSX fragments keep surrounding comments when comment removal is enabled", () => {
  const input = "const view = <>{/* keep */}<Widget /></>; // keep too";
  assert.deepEqual(stripCode(input, "typescript", { removeComments: true }), {
    text: input,
    strippedLines: 0,
    language: "typescript",
  });
});
