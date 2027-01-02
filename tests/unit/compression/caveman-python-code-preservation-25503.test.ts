import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cavemanCompress } from "../../../open-sse/services/compression/caveman.ts";
import {
  compressToolResult,
  isCodeLikeLine,
} from "../../../open-sse/services/compression/toolResultCompressor.ts";
import type { ToolStrategiesConfig } from "../../../open-sse/services/compression/types.ts";

const ALL_ON: ToolStrategiesConfig = {
  fileContent: true,
  grepSearch: true,
  shellOutput: true,
  json: true,
  errorMessage: true,
};

// #25503: unfenced Python pasted into a prompt was treated as prose by Caveman
// normalization because isCodeLikeLine() only knew JavaScript keywords. The
// 11-line sample scored 3/11 = 0.273, below the 0.3 code-dominant threshold, so
// recapitalizeSentences()/cleanupArtifacts() capitalized keywords and collapsed
// 4-space indentation. This guards both the classifier score and the end-to-end
// forwarded message text.

const PYTHON_SAMPLE = [
  "import os",
  "import sqlite3",
  "",
  "def load_rows(db_path):",
  "    con = sqlite3.connect(db_path)",
  '    rows = con.execute("SELECT day, revenue FROM v_day").fetchall()',
  "    con.close()",
  "    return rows",
  "",
  "# entry point",
  'if __name__ == "__main__":',
  '    for r in load_rows("marketplace.db"):',
  "        print(r)",
].join("\n");

// 8 non-empty lines, 6 matching the existing JS keyword rules (0.75) — the
// #9144 regression sample shape.
const JS_SAMPLE = [
  "function decodeUplink(input) {",
  "  const data = input.bytes;",
  "  let out = [];",
  "  var decoded = decode(data);",
  "  if (data) {",
  "    return decoded;",
  "  }",
  "}",
].join("\n");

const PROSE_SAMPLE = [
  "This is a plain prose message with no code at all.",
  "The server restarted after the update yesterday.",
  "We should check the logs again tomorrow morning.",
  "Nothing here looks like source code or a script.",
  "The report is attached for your review and comments.",
  "Thanks for taking a look at the details.",
].join("\n");

function codeLikeRatio(text: string): number {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  const codeLikeCount = lines.filter(isCodeLikeLine).length;
  return codeLikeCount / lines.length;
}

function compressedText(content: string): string {
  const result = cavemanCompress({ messages: [{ role: "user", content }] } as never, {
    enabled: true,
  });
  const body = result.body as { messages: Array<{ content: unknown }> };
  return String(body.messages[0].content);
}

describe("Caveman — #25503 unfenced Python code preservation", () => {
  it("classifies the unfenced Python sample as code-dominant (score >= 0.3)", () => {
    assert.ok(codeLikeRatio(PYTHON_SAMPLE) >= 0.3);
    for (const line of [
      "import os",
      "def load_rows(db_path):",
      "    con = sqlite3.connect(db_path)",
      '    rows = con.execute("SELECT day, revenue FROM v_day").fetchall()',
      "    return rows",
      "        print(r)",
    ]) {
      assert.equal(isCodeLikeLine(line), true, `expected code line: ${line}`);
    }
  });

  it("preserves the unfenced Python sample's capitalisation and 4-space indentation", () => {
    const output = compressedText(PYTHON_SAMPLE);
    assert.equal(output, PYTHON_SAMPLE);
    assert.match(output, /^import os$/m, "must not capitalize 'import'");
    assert.match(output, /^    con = sqlite3\.connect\(db_path\)$/m, "must keep 4-space indent");
    assert.match(output, /^def load_rows\(db_path\):$/m, "must not capitalize 'def'");
    assert.match(output, /^        print\(r\)$/m, "must keep 8-space indent");
  });

  it("keeps the #9144 unfenced JS sample at 0.75 and untouched", () => {
    assert.equal(codeLikeRatio(JS_SAMPLE), 0.75);
    const output = compressedText(JS_SAMPLE);
    assert.equal(output, JS_SAMPLE);
  });

  it("keeps plain prose below 0.3 and still normalizes it", () => {
    assert.ok(codeLikeRatio(PROSE_SAMPLE) < 0.3);
    const output = compressedText(PROSE_SAMPLE);
    assert.notEqual(output, PROSE_SAMPLE, "prose compression must still change the fixture");
    assert.match(output, /^For taking a look at the details\.$/m);
    assert.doesNotMatch(output, /Thanks/);
  });

  it("rejects very long nonmatching Python-like lines in linear time", () => {
    const forLine = `for ${"x in ".repeat(16000)}!`;
    const withLine = `with ${"x as ".repeat(16000)}!`;
    const ifLine = `if x == ${"a ".repeat(30000)}!`;
    const startedAt = performance.now();
    assert.equal(isCodeLikeLine(forLine), false);
    assert.equal(isCodeLikeLine(withLine), false);
    assert.equal(isCodeLikeLine(ifLine), false);
    assert.ok(
      performance.now() - startedAt < 250,
      "long nonmatching lines must not trigger quadratic regex backtracking"
    );
  });

  it("keeps a short Python source containing 'error:' as fileContent, not errorMessage", () => {
    const source = [
      "import os",
      ...Array.from({ length: 18 }, (_, i) => `value_${i} = ${i}`),
      'print("error:")',
    ].join("\n");
    const result = compressToolResult(source, ALL_ON);
    assert.equal(result.strategy, "fileContent");
    assert.equal(result.compressed, source);
    assert.equal(result.saved, 0);
  });

  it("routes a long Python traceback with code-like frame lines to errorMessage", () => {
    const frames = Array.from({ length: 16 }, (_, i) =>
      [
        `  File "app.py", line ${i + 2}, in <module>`,
        `    con = sqlite3.connect("db_${i}.sqlite")`,
      ].join("\n")
    ).join("\n");
    const traceback = `Traceback (most recent call last):\n${frames}\nNameError: name 'rows' is not defined`;
    const result = compressToolResult(traceback, ALL_ON);
    assert.equal(result.strategy, "errorMessage");
    assert.match(result.compressed, /^Traceback \(most recent call last\):/);
    assert.match(result.compressed, /NameError: name 'rows' is not defined$/);
  });

  it("preserves call-heavy unfenced Python before inline spans become placeholders", () => {
    const calls = ["print(rows)", 'con.execute("SELECT 1")', "con.close()", "self.flush()"].join(
      "\n"
    );
    assert.equal(codeLikeRatio(calls), 1);
    assert.equal(compressedText(calls), calls);
  });

  it("recognizes common Python constructs as code", () => {
    for (const line of [
      "name = value",
      "total: int = 0",
      "self.foo(x)",
      'con.execute("SELECT 1")',
      "elif condition:",
      "yield item",
      "try:",
      "except ValueError:",
      "from pathlib import Path",
      "with open(path) as f:",
      "for row in rows:",
      'if __name__ == "__main__":',
      "@decorator",
    ]) {
      assert.equal(isCodeLikeLine(line), true, `expected code line: ${line}`);
    }
  });
});
