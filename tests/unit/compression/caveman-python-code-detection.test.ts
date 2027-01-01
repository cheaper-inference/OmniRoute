import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isCodeLikeLine } from "../../../open-sse/services/compression/toolResultCompressor.ts";
import { cavemanCompress } from "../../../open-sse/services/compression/caveman.ts";

// Regression guard for #25503: Caveman's isCodeLikeLine()/isCodeDominantText() only
// recognized JavaScript keywords (import, export, function, class, const, let, var,
// return, if/for/while). Unfenced Python code scored below the 30% code-dominance
// threshold, so cleanupArtifacts()/recapitalizeSentences() ran on it, capitalizing the
// first letter of every line (`import os` → `Import os`) and collapsing 4-space
// indentation to one space — producing invalid Python.
// Adding Python keywords/idioms makes unfenced Python score >= 0.3, so it is treated as
// code and passes through compression unchanged.

const PYTHON_SNIPPET = [
  "import os",
  "import sqlite3",
  "",
  "def load_rows(db_path):",
  "    con = sqlite3.connect(db_path)",
  "    rows = con.execute(\"SELECT day, revenue FROM v_day\").fetchall()",
  "    con.close()",
  "    return rows",
  "",
  "# entry point",
  "if __name__ == \"__main__\":",
  "    for r in load_rows(\"marketplace.db\"):",
  "        print(r)",
].join("\n");

const JS_SNIPPET = [
  "import os",
  "import sqlite3",
  "",
  "function loadRows(dbPath) {",
  "  const con = sqlite3.connect(dbPath);",
  "  const rows = con.execute(\"SELECT day, revenue FROM v_day\").fetchall();",
  "  con.close();",
  "  return rows;",
  "}",
].join("\n");

const PROSE = [
  "hello there. this is a plain prose message with no code at all in it whatsoever.",
  "just a couple of sentences that should be recapitalized as normal text.",
  "nothing here looks like a program.",
].join("\n");

describe("Caveman — #25503 Python code detection", () => {
  it("recognizes Python import/def lines as code", () => {
    assert.equal(isCodeLikeLine("import os"), true);
    assert.equal(isCodeLikeLine("import sqlite3"), true);
    assert.equal(isCodeLikeLine("def load_rows(db_path):"), true);
  });

  it("recognizes Python assignment and method-call lines as code", () => {
    assert.equal(isCodeLikeLine("    con = sqlite3.connect(db_path)"), true);
    assert.equal(isCodeLikeLine("    rows = con.execute(\"SELECT 1\").fetchall()"), true);
    assert.equal(isCodeLikeLine("    return rows"), true);
  });

  it("recognizes Python control-flow and decorator lines as code", () => {
    assert.equal(isCodeLikeLine("if __name__ == \"__main__\":"), true);
    assert.equal(isCodeLikeLine("    for r in load_rows(\"marketplace.db\"):"), true);
    assert.equal(isCodeLikeLine("elif x:"), true);
    assert.equal(isCodeLikeLine("else:"), true);
    assert.equal(isCodeLikeLine("try:"), true);
    assert.equal(isCodeLikeLine("except ValueError:"), true);
    assert.equal(isCodeLikeLine("yield x"), true);
    assert.equal(isCodeLikeLine("@decorator"), true);
    assert.equal(isCodeLikeLine("self.foo()"), true);
    assert.equal(isCodeLikeLine("from os import path"), true);
  });

  it("keeps plain prose below the code threshold (negative case)", () => {
    const lines = PROSE.split("\n").filter((l) => l.trim().length > 0);
    const codeLikeCount = lines.filter(isCodeLikeLine).length;
    assert.equal(codeLikeCount / lines.length < 0.3, true, "prose must stay below 0.3");
  });

  it("scores the full Python snippet as code-dominant (>= 0.3)", () => {
    const lines = PYTHON_SNIPPET.split("\n").filter((l) => l.trim().length > 0);
    const codeLikeCount = lines.filter(isCodeLikeLine).length;
    assert.ok(codeLikeCount / lines.length >= 0.3, `Python snippet scored ${codeLikeCount}/${lines.length}, expected >= 0.3`);
  });

  it("regression guard: unfenced JavaScript still scores >= 0.3 and is untouched", () => {
    const lines = JS_SNIPPET.split("\n").filter((l) => l.trim().length > 0);
    const codeLikeCount = lines.filter(isCodeLikeLine).length;
    assert.ok(codeLikeCount / lines.length >= 0.3, `JS snippet scored ${codeLikeCount}/${lines.length}, expected >= 0.3`);
  });

  it("leaves unfenced Python casing unchanged end-to-end (keywords stay lowercase)", () => {
    const result = cavemanCompress(
      { messages: [{ role: "user", content: PYTHON_SNIPPET }] } as never,
      { enabled: true },
    );
    const compressedText =
      typeof result.body.messages === "object" &&
      Array.isArray((result.body as { messages: unknown[] }).messages)
        ? String(
            (
              (result.body as { messages: Array<{ content: unknown }> }).messages[0] as {
                content: unknown;
              }
            ).content,
          )
        : "";

    assert.match(compressedText, /import os/, "must keep 'import os' lowercase");
    assert.match(compressedText, /def load_rows\(db_path\):/, "must keep 'def' lowercase");
    assert.match(compressedText, /con = sqlite3\.connect\(db_path\)/, "must keep assignment");
    assert.match(compressedText, /con\.execute\(\"SELECT day, revenue FROM v_day\"\)/, "must keep method call");
    assert.match(compressedText, /if __name__ == \"__main__\":/, "must keep 'if' lowercase");
    assert.match(compressedText, /for r in load_rows\(\"marketplace\.db\"\):/, "must keep 'for' lowercase");
    assert.match(compressedText, /print\(r\)/, "must keep 'print' lowercase");
    // Keywords must NOT be recapitalized (the core bug: import→Import, def→Def, if→If, for→For)
    assert.ok(!/\nImport /.test(compressedText), "must not capitalize 'import'");
    assert.ok(!/\nDef /.test(compressedText), "must not capitalize 'def'");
    assert.ok(!/\nIf /.test(compressedText), "must not capitalize 'if'");
    assert.ok(!/\nFor /.test(compressedText), "must not capitalize 'for'");
  });

  it("still recapitalizes plain prose end-to-end (control)", () => {
    const result = cavemanCompress(
      { messages: [{ role: "user", content: PROSE }] } as never,
      { enabled: true },
    );
    const compressedText =
      typeof result.body.messages === "object" &&
      Array.isArray((result.body as { messages: unknown[] }).messages)
        ? String(
            (
              (result.body as { messages: Array<{ content: unknown }> }).messages[0] as {
                content: unknown;
              }
            ).content,
          )
        : "";
    assert.match(compressedText, /\. This is a plain/, "prose recapitalization must still work");
  });
});
