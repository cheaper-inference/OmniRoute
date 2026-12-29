import assert from "node:assert/strict";
import test from "node:test";

import { sanitizeMuseCodeToolNames } from "../../open-sse/executors/default/museCodeToolNames.ts";

test("mixed tool and history arrays preserve invalid entries and process valid siblings", () => {
  const leaf = { name: "shell" };
  const replay = { type: "function_call", name: leaf.name };
  const call = { function: { name: leaf.name } };
  const block = { type: "tool_use", name: leaf.name };
  const body = {
    tools: [null, { type: "namespace", tools: [false, leaf] }],
    input: [17, replay],
    messages: [null, { tool_calls: [null, call], content: ["text", block] }],
  };
  const aliases = sanitizeMuseCodeToolNames(body);
  assert.equal(aliases?.get(leaf.name), "shell");
  assert.notEqual(leaf.name, "shell");
  assert.deepEqual(body, {
    tools: [null, { type: "namespace", tools: [false, { name: leaf.name }] }],
    input: [17, { type: "function_call", name: leaf.name }],
    messages: [
      null,
      {
        tool_calls: [null, { function: { name: leaf.name } }],
        content: ["text", { type: "tool_use", name: leaf.name }],
      },
    ],
  });
});

test("array-like objects are not tool lists", () => {
  const tools = { 0: { name: "shell" }, length: 1 };
  assert.equal(sanitizeMuseCodeToolNames({ tools }), null);
  assert.equal(tools[0].name, "shell");
});
