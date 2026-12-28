import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  extractPreservedBlocks,
  findFencedCodeBlocks,
  preserveSpans,
  restorePreservedBlocks,
  shouldPreserve,
} from "../../../open-sse/services/compression/preservation.ts";

describe("preservation", () => {
  it("should extract and restore code blocks", () => {
    const code = "const x = 42;\nconsole.log(x);";
    const text = `Please fix this:\n\`\`\`js\n${code}\n\`\`\`\nThanks!`;
    const { text: extracted, blocks } = extractPreservedBlocks(text);
    assert.ok(!extracted.includes(code), "Code should be replaced with placeholder");
    assert.ok(blocks.length > 0, "Should have preserved blocks");
    const restored = restorePreservedBlocks(extracted, blocks);
    assert.equal(restored, text, "Should restore to original");
  });

  it("should preserve URLs", () => {
    const url = "https://example.com/api/v1/users";
    const text = `Check ${url} please`;
    const { text: extracted, blocks } = extractPreservedBlocks(text);
    const restored = restorePreservedBlocks(extracted, blocks);
    assert.equal(restored, text, "URL should be preserved");
  });

  it("should preserve file paths", () => {
    const path = "/src/utils/helper.ts";
    const text = `Fix the file ${path} please`;
    const { text: extracted, blocks } = extractPreservedBlocks(text);
    const restored = restorePreservedBlocks(extracted, blocks);
    assert.ok(restored.includes(path), "Path should be preserved");
  });

  it("should preserve error messages", () => {
    const text = "I got TypeError: Cannot read property of undefined";
    const { blocks } = extractPreservedBlocks(text);
    assert.ok(
      blocks.some((b) => b.content.includes("TypeError")),
      "Error should be preserved"
    );
  });

  it("shouldPreserve matches user patterns", () => {
    assert.ok(shouldPreserve("my-secret-key", [/secret/i]));
    assert.ok(!shouldPreserve("hello world", [/secret/i]));
  });

  it("should handle nested code blocks and URLs", () => {
    const text = "See https://docs.example.com for:\n```\nfetch('https://api.example.com')\n```";
    const { text: extracted, blocks } = extractPreservedBlocks(text);
    const restored = restorePreservedBlocks(extracted, blocks);
    assert.equal(restored, text);
  });

  it("should handle empty text", () => {
    const { text, blocks } = extractPreservedBlocks("");
    assert.equal(text, "");
    assert.equal(blocks.length, 0);
  });

  it("should handle text with nothing to preserve", () => {
    const text = "Just regular text here";
    const { text: extracted, blocks } = extractPreservedBlocks(text);
    assert.equal(blocks.length, 0);
    assert.equal(extracted, text);
  });
});

describe("Markdown preservation boundaries", () => {
  it("keeps mismatched, short and annotated closing fences inside the block", () => {
    const first = "   ~~~~ts\r\n~~~\r\n````\r\n~~~~ more\r\n~~~~~  \r\n";
    const second = "```\ntext\n```";
    assert.deepEqual(findFencedCodeBlocks(first + "between\n" + second), [first, second]);
  });

  it("recovers a complete block after an unmatched opener and ignores indented prose", () => {
    const block = "~~~js\nexample\n~~~\n";
    assert.deepEqual(findFencedCodeBlocks("```\nunfinished\n" + block), [block]);
    assert.deepEqual(findFencedCodeBlocks("    ~~~\ntext\n    ~~~"), []);
  });

  it("preserves frontmatter ending at EOF but leaves an incomplete header alone", () => {
    const header = "---\ntitle: Example\n---";
    const { text, blocks } = extractPreservedBlocks(header);
    assert.deepEqual(
      blocks.map(({ kind, content }) => [kind, content]),
      [["frontmatter", header]]
    );
    assert.equal(restorePreservedBlocks(text, blocks), header);
    assert.deepEqual(extractPreservedBlocks("---\ntitle: Example").blocks, []);
  });

  it("skips invalid and overlapping offsets without losing later adjacent spans", () => {
    const input = "aBCDEf";
    const { text, blocks } = preserveSpans(input, [
      { start: 1, end: 3, kind: "first" },
      { start: 2, end: 4, kind: "overlap" },
      { start: 3, end: 3, kind: "empty" },
      { start: 3, end: 7, kind: "past-end" },
      { start: 3, end: 5, kind: "second" },
    ]);
    assert.deepEqual(
      blocks.map(({ kind, content }) => [kind, content]),
      [
        ["first", "BC"],
        ["second", "DE"],
      ]
    );
    assert.equal(text, "a" + blocks[0].placeholder + blocks[1].placeholder + "f");
    assert.equal(restorePreservedBlocks(text, blocks), input);
    assert.deepEqual(preserveSpans(input, []), { text: input, blocks: [] });
  });
});

it("continues preserving custom matches after an invalid pattern without changing regex state", () => {
  const pattern = /keep/gi;
  pattern.lastIndex = 2;
  const input = "KEEP this keep and retain";
  const { text, blocks } = extractPreservedBlocks(input, {
    preservePatterns: ["[", pattern, "retain"],
  });
  assert.equal(pattern.lastIndex, 2);
  assert.deepEqual(
    blocks.map(({ kind, content }) => [kind, content]),
    [
      ["custom", "KEEP"],
      ["custom", "keep"],
      ["custom", "retain"],
    ]
  );
  assert.equal(restorePreservedBlocks(text, blocks), input);
});
