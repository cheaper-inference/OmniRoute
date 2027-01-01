import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cavemanCompress } from "../../../open-sse/services/compression/caveman.ts";
import { isCodeLikeLine } from "../../../open-sse/services/compression/toolResultCompressor.ts";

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
    assert.match(output, /\. This is a plain|^This is/, "prose should still be normalized");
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
