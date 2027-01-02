import assert from "node:assert/strict";
import test from "node:test";

import {
  compressDescriptionsInPlace,
  compressMcpListMetadata,
  compressMcpDescription,
} from "../../../open-sse/mcp-server/descriptionCompressor.ts";

const text = "The function returns the weather for a city.";
test("nested arrays only compress descriptions inside MCP list containers", () => {
  const tool = { description: text, name: text };
  const payload = [null, 42, [{ description: text, tools: [false, null, [tool]] }]];
  const compressed = compressMcpDescription(text).compressed;
  assert.notEqual(compressed, text);
  assert.deepEqual(compressMcpListMetadata(payload), [
    null,
    42,
    [{ description: text, tools: [false, null, [{ description: compressed, name: text }]] }],
  ]);
  assert.equal(tool.description, text);
});
test("in-place traversal respects custom fields and ignores scalar array entries", () => {
  const entry = { description: text, summary: text };
  const values = [null, [false, entry, { summary: 42 }], text];
  compressDescriptionsInPlace(values, ["summary"]);
  assert.deepEqual(values, [
    null,
    [
      false,
      { description: text, summary: compressMcpDescription(text).compressed },
      { summary: 42 },
    ],
    text,
  ]);
});
