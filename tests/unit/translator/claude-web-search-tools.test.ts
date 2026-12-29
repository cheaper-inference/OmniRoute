import assert from "node:assert/strict";
import test from "node:test";

import {
  isClaudeServerWebSearchTool,
  isSoleClaudeServerWebSearchTool,
} from "../../../open-sse/translator/helpers/claudeServerWebSearch.ts";

const search = { name: "web_search", type: "web_search_20250305", max_uses: 8 };

test("server search requires the exact tool name and an eight-digit version suffix", () => {
  assert.equal(isClaudeServerWebSearchTool(search), true);
  assert.equal(isClaudeServerWebSearchTool({ ...search, name: "custom_search" }), false);
  for (const type of [
    null,
    20250305,
    "web_search",
    "web_search_2025030",
    "web_search_20250305_extra",
    "web_search_2025x305",
  ]) {
    assert.equal(isClaudeServerWebSearchTool({ ...search, type }), false, String(type));
  }
});

test("malformed single entries and duplicate search tools do not qualify for standalone search", () => {
  assert.equal(isSoleClaudeServerWebSearchTool([search]), true);
  for (const entry of [null, "web_search", [search], { function: search }]) {
    assert.equal(isSoleClaudeServerWebSearchTool([entry]), false, JSON.stringify(entry));
  }
  assert.equal(isSoleClaudeServerWebSearchTool([search, search]), false);
  assert.equal(isSoleClaudeServerWebSearchTool(search), false);
});
