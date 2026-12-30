import assert from "node:assert/strict";
import test from "node:test";

import {
  capitalize,
  extractContent,
  truncateMiddle,
} from "../../open-sse/executors/notrack-web/content.ts";

test("notrack-web: content preserves the order of supported parts and uses an image placeholder", () => {
  const parts = [
    "intro",
    null,
    { type: "text", text: "caption" },
    { type: "image_url", image_url: { url: "https://example.org/photo.png" } },
    { type: "text", text: 42 },
    false,
    { type: "audio", text: "ignored" },
    { type: "input_text", text: "question" },
  ];
  assert.equal(extractContent(parts), "intro\ncaption\n[image]\nquestion");
});

test("notrack-web: content distinguishes missing values from scalar zero and false", () => {
  assert.equal(extractContent(null), "");
  assert.equal(extractContent(undefined), "");
  assert.equal(extractContent(0), "0");
  assert.equal(extractContent(false), "false");
  assert.equal(capitalize(""), "");
  assert.equal(capitalize("toolResult"), "ToolResult");
});

test("notrack-web: content truncation keeps the beginning and the latest context", () => {
  const head = "A".repeat(70);
  const tail = "0123456789";
  const text = head + "B".repeat(21) + tail;
  assert.equal(truncateMiddle(text, text.length), text);
  assert.equal(truncateMiddle(text, 100), head + "\n[…truncated…]\n" + tail);
  assert.equal(truncateMiddle(text, 50), "A".repeat(35) + "\n[…truncated…]\n");
});
