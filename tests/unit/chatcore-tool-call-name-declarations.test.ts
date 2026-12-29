import assert from "node:assert/strict";
import test from "node:test";

import { collectPreConversionClientToolNames } from "../../open-sse/handlers/chatCore/clientToolNames.ts";

test("client tool names retain declaration order and names shared with fallback tools", () => {
  const tools = [
    { name: "lookup" },
    { type: "function", function: { name: "omniroute_web_search" } },
    { name: "inspect", function: { name: "nested" } },
  ];
  assert.deepEqual(collectPreConversionClientToolNames({ tools }), [
    "lookup",
    "omniroute_web_search",
    "inspect",
  ]);
});

test("incomplete tool declarations leave valid neighboring names intact", () => {
  const tools = [
    null,
    "ignored",
    { name: "" },
    { name: "first" },
    { function: 42 },
    { function: { name: false } },
    { type: "web_search" },
    { function: { name: "last" } },
  ];
  assert.deepEqual(collectPreConversionClientToolNames({ tools }), ["first", "last"]);
});

test("missing and non-array tool lists yield no client names", () => {
  assert.deepEqual(collectPreConversionClientToolNames({}), []);
  assert.deepEqual(collectPreConversionClientToolNames({ tools: { name: "lookup" } }), []);
});
