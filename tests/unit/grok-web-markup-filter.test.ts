import assert from "node:assert/strict";
import test from "node:test";

import { GrokMarkupFilter } from "../../open-sse/executors/grok-web/text-cleanup.ts";

test("Grok markup filtering preserves surrounding text at every split in a paired card", () => {
  const input = 'before<xai:tool_usage_card id="1">hidden</xai:tool_usage_card>after';
  for (let split = 0; split <= input.length; split += 1) {
    const filter = new GrokMarkupFilter();
    const text =
      filter.feed(input.slice(0, split)) + filter.feed(input.slice(split)) + filter.flush();
    assert.equal(text, "beforeafter", "split at " + split);
  }
});

test("Grok markup filtering handles self-closing cards and resets suppression on flush", () => {
  const filter = new GrokMarkupFilter();
  assert.equal(filter.feed("a<xai:tool_usage_card />b<xai:tool_usage_card>hidden"), "ab");
  assert.equal(filter.feed("more</xai:tool_"), "");
  assert.equal(filter.flush(), "");
  assert.equal(filter.feed("visible<partial"), "visible");
  assert.equal(filter.flush(), "<partial");
});
