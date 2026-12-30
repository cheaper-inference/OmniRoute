import assert from "node:assert/strict";
import test from "node:test";

import {
  isSoleClaudeServerWebSearchTool,
  toClaudeWebSearchResults,
} from "../../../open-sse/translator/helpers/claudeServerWebSearch.ts";

const HIT = { url: "https://search.example", title: "Later" };

test("frozen search hits retain the first title fallback when a later duplicate has a title", () => {
  const hits = Object.freeze([
    Object.freeze({ url: HIT.url, title: { text: "ignored" } }),
    Object.freeze({ ...HIT }),
  ]);
  assert.deepEqual(toClaudeWebSearchResults(hits), [
    {
      type: "web_search_result",
      url: HIT.url,
      title: HIT.url,
      encrypted_content: "",
      page_age: null,
    },
  ]);
});

test("a frozen tool list distinguishes a record from an array carrying the same fields", () => {
  const tool = { type: "web_search_20250305", name: "web_search" };
  assert.equal(isSoleClaudeServerWebSearchTool(Object.freeze([tool])), true);
  assert.equal(isSoleClaudeServerWebSearchTool(Object.freeze([Object.assign([], tool)])), false);
});
