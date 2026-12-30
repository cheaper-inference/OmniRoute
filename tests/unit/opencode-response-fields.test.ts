import assert from "node:assert/strict";
import test from "node:test";

import {
  clampResponsesCallId,
  coerceResponsesArguments,
  coerceResponsesOutput,
  normalizeResponsesReasoningField,
  normalizeResponsesTokenFields,
  normalizeResponsesTools,
} from "../../open-sse/executors/opencodeResponsesFields.ts";

test("only a declared long name or its wire name can select a truncated function", () => {
  const prefix = "x".repeat(128);
  const name = prefix + "_one";
  for (const selected of [name, prefix, prefix + "_two"]) {
    const body = {
      tools: [null, { function: { name, description: "lookup" } }],
      tool_choice: { type: "function", function: { name: selected } },
    };
    normalizeResponsesTools(body);
    assert.deepEqual(body.tools, [
      {
        type: "function",
        name: prefix,
        description: "lookup",
        parameters: { type: "object", properties: {} },
      },
    ]);
    if (selected === prefix + "_two") assert.ok(!Object.hasOwn(body, "tool_choice"));
    else assert.deepEqual(body.tool_choice, { type: "function", name: prefix });
  }
});

test("namespace choices require a matching function in the selected namespace", () => {
  const tools = [
    {
      type: "namespace",
      name: "functions",
      tools: [{ name: "read" }, { type: "custom", name: "write" }],
    },
    { type: "namespace", name: "other", tools: [{ type: "function", name: "write" }] },
  ];
  for (const [choice, valid] of [
    [{ type: "function", name: "read" }, true],
    [{ type: "function", name: "write" }, false],
    [{ type: "function", namespace: "other", name: "write" }, true],
    [{ type: "function", namespace: "other", name: "read" }, false],
  ] as const) {
    const body = { tools, tool_choice: choice };
    normalizeResponsesTools(body);
    assert.deepEqual(body, valid ? { tools, tool_choice: choice } : { tools });
  }
});

test("unserializable inputs fall back differently for arguments and output", () => {
  const cyclic: Record<string, unknown> = {};
  cyclic.self = cyclic;
  assert.equal(coerceResponsesArguments(cyclic), "{}");
  assert.equal(coerceResponsesOutput(cyclic), "");
  assert.equal(coerceResponsesArguments(false), "{}");
  assert.equal(coerceResponsesOutput(false), "false");
  assert.equal(coerceResponsesOutput(null), "");
  for (const convert of [coerceResponsesArguments, coerceResponsesOutput]) {
    assert.equal(convert({ count: 0 }), '{"count":0}');
    assert.equal(convert("  raw  "), "  raw  ");
  }
  assert.equal(clampResponsesCallId("  call_42 "), "call_42");
});

test("explicit output limits win over both legacy fields, including zero", () => {
  const current = { max_tokens: 10, max_completion_tokens: 20, max_output_tokens: 0 };
  normalizeResponsesTokenFields(current);
  assert.deepEqual(current, { max_output_tokens: 0 });
  const legacy = { max_tokens: 10, max_completion_tokens: 20 };
  normalizeResponsesTokenFields(legacy);
  assert.deepEqual(legacy, { max_output_tokens: 20 });
});

test("reasoning defaults preserve explicit summaries and discard stale effort fields", () => {
  const legacy = { reasoning_effort: "high" };
  normalizeResponsesReasoningField(legacy);
  assert.deepEqual(legacy, { reasoning: { effort: "high", summary: "auto" } });
  for (const summary of ["", "detailed"]) {
    const body = { reasoning: { effort: "low", summary }, reasoning_effort: "high" };
    normalizeResponsesReasoningField(body);
    assert.deepEqual(body, { reasoning: { effort: "low", summary: summary || "auto" } });
  }
});

test("flat tools keep their namespace and use the nested schema when flat parameters are invalid", () => {
  const parameters = { type: "object", properties: { path: { type: "string" } } };
  const choice = { type: "function", namespace: "files", name: "read" };
  const body = {
    tools: [{ ...choice, parameters: [], function: { parameters } }],
    tool_choice: choice,
  };
  normalizeResponsesTools(body);
  assert.deepEqual(body, { tools: [{ ...choice, parameters }], tool_choice: choice });
});
