import test from "node:test";
import assert from "node:assert/strict";

import { hintCell, websiteLink } from "../../scripts/docs/gen-provider-reference.ts";

test("the website column names the site instead of repeating the word link", () => {
  assert.equal(
    websiteLink("https://www.example.com/docs"),
    "[example.com](https://www.example.com/docs)"
  );
  assert.equal(websiteLink(undefined), "—");
});

test("bare addresses in a hint become links without the sentence punctuation", () => {
  assert.equal(
    hintCell(
      "Create a key at https://example.com/keys. Base URL (http://localhost:1234/v1), or www.example.ai."
    ),
    "Create a key at <https://example.com/keys>. Base URL (<http://localhost:1234/v1>), or [www.example.ai](https://www.example.ai)."
  );
  assert.equal(hintCell("Use user@example.com:key"), "Use <user@example.com>:key");
});

test("an address with a placeholder is shown as code, not as a link cut at the placeholder", () => {
  assert.equal(
    hintCell(
      "Base URL can be https://ai.<region>.example.com/v1/. Calls https://example.com/<model>"
    ),
    "Base URL can be `https://ai.<region>.example.com/v1/`. Calls `https://example.com/<model>`"
  );
});

test("a cookie name keeps its underscores and does not start bold text", () => {
  assert.equal(
    hintCell("Copy __Secure-session and __Host-csrf"),
    "Copy \\_\\_Secure-session and \\_\\_Host-csrf"
  );
});

test("code spans, table separators and empty hints keep their form", () => {
  assert.equal(
    hintCell("Run `curl https://example.com/__x`"),
    "Run `curl https://example.com/__x`"
  );
  assert.equal(hintCell("a | b\nc"), "a \\| b c");
  assert.equal(hintCell(undefined), "—");
});
