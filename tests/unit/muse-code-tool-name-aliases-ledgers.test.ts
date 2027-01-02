import assert from "node:assert/strict";
import test from "node:test";

import { aliasMuseToolNames } from "../../open-sse/executors/museToolNameAliases.ts";

test("empty and self-referencing aliases retain the last usable name and ignore non-string keys", () => {
  const prior = new Map<unknown, string>([
    [42, "not-a-tool"],
    ["first", "lookup"],
    ["lookup", ""],
    ["second", "search"],
    ["search", "search"],
  ]);
  const result = aliasMuseToolNames({ _toolNameMap: prior }) as {
    _toolNameMap: Map<string, string>;
  };
  assert.deepEqual(
    result._toolNameMap,
    new Map([
      ["first", "lookup"],
      ["lookup", "lookup"],
      ["second", "search"],
      ["search", "search"],
    ])
  );
  assert.equal(prior.get("lookup"), "");
  assert.equal(prior.get(42), "not-a-tool");
});

test("redispatch reuses a numbered Muse alias alongside an occupied name and non-record entries", () => {
  const tool = { type: "function", name: "read_file" };
  type Request = { tools: [typeof tool, typeof tool, null]; _toolNameMap: Map<string, string> };
  const initial = aliasMuseToolNames({ tools: [tool] }) as { tools: [typeof tool] };
  const occupied = { type: "custom", name: initial.tools[0].name };
  const first = aliasMuseToolNames({ tools: [tool, occupied, null] }) as Request;
  const expected = occupied.name + "_1";
  assert.equal(first.tools[0].name, expected);
  const next = aliasMuseToolNames(first) as Request;
  assert.equal(next.tools[0].name, expected);
  assert.equal(next._toolNameMap.get(expected), "read_file");
  assert.equal(next.tools[1], occupied);
  assert.equal(next.tools[2], null);
});
