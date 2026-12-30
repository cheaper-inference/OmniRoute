import assert from "node:assert/strict";
import test from "node:test";

import { restoreResponsesToolNames } from "../../open-sse/translator/helpers/responsesToolNameRestore.ts";

test("mixed declarations restore namespace children and flat choices without renaming containers", () => {
  const aliases = new Map([["wire", "lookup"]]);
  const child = { name: "wire" };
  const flat = { name: "wire" };
  const container = {
    type: "namespace",
    name: "wire",
    tools: [false, null, [], { name: 7 }, child],
  };
  const response = {
    tools: [null, [], { type: "namespace", tools: "wire" }, container],
    tool_choice: { type: "allowed_tools", tools: [{}, flat] },
  };
  assert.equal(restoreResponsesToolNames(response, aliases), true);
  assert.equal(container.name, "wire");
  assert.equal(child.name, "lookup");
  assert.equal(flat.name, "lookup");
  assert.equal(restoreResponsesToolNames(response, aliases), false);
});

test("only named calls are restored and malformed identities fall back to aliases", () => {
  const aliases = new Map([
    ["wire", "lookup"],
    ["flat", "fallback"],
  ]);
  const identities = new Map<string, unknown>([
    ["wire", { namespace: 42, name: "wrong" }],
    ["flat", { namespace: "", name: "read" }],
  ]);
  const output = [
    null,
    [],
    { type: "message", name: "wire" },
    { type: "function_call", name: 9 },
    { type: "custom_tool_call", name: "wire", namespace: "existing" },
    { type: "function_call", name: "flat", namespace: "remove" },
  ];
  assert.equal(restoreResponsesToolNames(output, aliases, identities), true);
  assert.deepEqual(output, [
    null,
    [],
    { type: "message", name: "wire" },
    { type: "function_call", name: 9 },
    { type: "custom_tool_call", name: "lookup", namespace: "existing" },
    { type: "function_call", name: "read" },
  ]);
  assert.equal(restoreResponsesToolNames(output, aliases, identities), false);
});
