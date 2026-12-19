import test from "node:test";
import assert from "node:assert/strict";

// A `*` path segment addresses every element of the array at that point, e.g. removing
// `encrypted_content` from every reasoning item of a Responses `input` array. Before, only fixed
// indexes worked (`input.0.encrypted_content`), and an override through `*` replaced the array
// with an object keyed "*".

const { applyPayloadRules, normalizePayloadRulesConfig } =
  await import("../../open-sse/services/payloadRules.ts");
const { updatePayloadRulesSchema } =
  await import("../../src/shared/validation/schemas/payloadRules.ts");

const models = [{ name: "*" }];

function rules(partial: Record<string, unknown>) {
  return { default: [], defaultRaw: [], override: [], filter: [], ...partial } as never;
}

function responsesInput() {
  return {
    model: "gpt-5.5",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] },
      { type: "reasoning", summary: [], encrypted_content: "synthetic-blob-1" },
      { type: "function_call", call_id: "call_1", name: "lookup", arguments: "{}" },
      { type: "reasoning", summary: [], encrypted_content: "synthetic-blob-2" },
    ],
  };
}

test("filter removes a field from every element of an array", () => {
  const { payload, applied } = applyPayloadRules(
    responsesInput(),
    "gpt-5.5",
    "openai-responses",
    rules({ filter: [{ models, params: ["input.*.encrypted_content"] }] })
  );

  const input = payload.input as Record<string, unknown>[];
  assert.equal(input.length, 4);
  for (const item of input) assert.equal(Object.hasOwn(item, "encrypted_content"), false);
  assert.deepEqual(input[1], { type: "reasoning", summary: [] });
  assert.deepEqual(input[0], responsesInput().input[0]);
  assert.deepEqual(applied, [{ type: "filter", path: "input.*.encrypted_content" }]);
});

test("filter with a wildcard leaves the payload alone when no element has the field", () => {
  const original = {
    input: [{ type: "message", role: "user", content: "hi" }, { type: "function_call" }],
  };
  const { payload, applied } = applyPayloadRules(
    original,
    "gpt-5.5",
    "openai",
    rules({ filter: [{ models, params: ["input.*.encrypted_content", "missing.*.field"] }] })
  );

  assert.deepEqual(payload, original);
  assert.deepEqual(applied, []);
});

test("a wildcard on a value that is not an array addresses nothing", () => {
  for (const input of ["plain string input", 42, null, true]) {
    const original = { input };
    const { payload, applied } = applyPayloadRules(
      original,
      "gpt-5.5",
      "openai",
      rules({
        filter: [{ models, params: ["input.*.encrypted_content"] }],
        override: [{ models, params: { "input.*.encrypted_content": null } }],
        default: [{ models, params: { "input.*.encrypted_content": "x" } }],
      })
    );
    assert.deepEqual(payload, original, JSON.stringify(input));
    assert.deepEqual(applied, [], JSON.stringify(input));
  }

  // A missing array is not created by a write through `*`.
  const { payload: created } = applyPayloadRules(
    { model: "gpt-5.5" },
    "gpt-5.5",
    "openai",
    rules({ override: [{ models, params: { "tools.*.strict": false } }] })
  );
  assert.deepEqual(created, { model: "gpt-5.5" });
});

test("wildcards expand nested arrays and skip scalar elements", () => {
  const original = {
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "a", cache_control: { type: "ephemeral" } },
          { type: "text", text: "b" },
          "bare string part",
        ],
      },
      { role: "assistant", content: "plain string content" },
      "not an object",
      {
        role: "user",
        content: [{ type: "text", text: "c", cache_control: { type: "ephemeral" } }],
      },
    ],
  };
  const { payload, applied } = applyPayloadRules(
    original,
    "claude-x",
    "claude",
    rules({ filter: [{ models, params: ["messages.*.content.*.cache_control"] }] })
  );

  assert.deepEqual(payload, {
    messages: [
      {
        role: "user",
        content: [{ type: "text", text: "a" }, { type: "text", text: "b" }, "bare string part"],
      },
      { role: "assistant", content: "plain string content" },
      "not an object",
      { role: "user", content: [{ type: "text", text: "c" }] },
    ],
  });
  assert.deepEqual(applied, [{ type: "filter", path: "messages.*.content.*.cache_control" }]);

  // Arrays directly inside arrays expand the same way.
  const { payload: grid } = applyPayloadRules(
    { grid: [[{ id: 1, drop: true }, 7], [], [{ id: 2, drop: false }]] },
    "gpt-5.5",
    "openai",
    rules({ filter: [{ models, params: ["grid.*.*.drop"] }] })
  );
  assert.deepEqual(grid, { grid: [[{ id: 1 }, 7], [], [{ id: 2 }]] });
});

test("a trailing wildcard removes every element, like a fixed index removes one", () => {
  const { payload } = applyPayloadRules(
    { tools: [{ type: "a" }, { type: "b" }, { type: "c" }], other: [1, 2] },
    "gpt-5.5",
    "openai",
    rules({ filter: [{ models, params: ["tools.*"] }] })
  );
  assert.deepEqual(payload, { tools: [], other: [1, 2] });
});

test("override and default apply per element; default fills only missing values", () => {
  const original = {
    tools: [
      { type: "function", name: "a", strict: true },
      { type: "function", name: "b" },
      "unexpected scalar",
    ],
  };
  const { payload, applied } = applyPayloadRules(
    original,
    "gpt-5.5",
    "openai",
    rules({
      default: [{ models, params: { "tools.*.strict": false } }],
      override: [{ models, params: { "tools.*.metadata.source": "rule" } }],
    })
  );

  assert.deepEqual(payload.tools, [
    { type: "function", name: "a", strict: true, metadata: { source: "rule" } },
    { type: "function", name: "b", strict: false, metadata: { source: "rule" } },
    "unexpected scalar",
  ]);
  assert.deepEqual(applied, [
    { type: "default", path: "tools.*.strict", value: false },
    { type: "override", path: "tools.*.metadata.source", value: "rule" },
  ]);
});

test("an override through a wildcard keeps the array an array", () => {
  const { payload } = applyPayloadRules(
    responsesInput(),
    "gpt-5.5",
    "openai-responses",
    rules({ override: [{ models, params: { "input.*.encrypted_content": null } }] })
  );
  const input = payload.input as Record<string, unknown>[];
  assert.ok(Array.isArray(input));
  assert.equal(input.length, 4);
  for (const item of input) assert.equal(item.encrypted_content, null);
});

test("`*` on a plain object still names a literal key", () => {
  const original = {
    metadata: { "*": { drop: true, keep: 1 }, other: { drop: true } },
    extra: { keep: true },
  };
  const { payload, applied } = applyPayloadRules(
    original,
    "gpt-5.5",
    "openai",
    rules({
      filter: [{ models, params: ["metadata.*.drop"] }],
      override: [{ models, params: { "extra.*": "literal" } }],
    })
  );

  assert.deepEqual(payload, {
    metadata: { "*": { keep: 1 }, other: { drop: true } },
    extra: { keep: true, "*": "literal" },
  });
  assert.deepEqual(
    applied.map((entry) => entry.path),
    ["extra.*", "metadata.*.drop"]
  );
});

test("fixed-index paths behave as before", () => {
  const { payload, applied } = applyPayloadRules(
    responsesInput(),
    "gpt-5.5",
    "openai-responses",
    rules({ filter: [{ models, params: ["input.1.encrypted_content"] }] })
  );
  const input = payload.input as Record<string, unknown>[];
  assert.equal(Object.hasOwn(input[1], "encrypted_content"), false);
  assert.equal(input[3].encrypted_content, "synthetic-blob-2");
  assert.deepEqual(applied, [{ type: "filter", path: "input.1.encrypted_content" }]);
});

test("wildcard paths pass validation and survive normalization", () => {
  const config = {
    filter: [
      {
        models: [{ name: "gpt-*", protocol: "openai-responses" }],
        params: ["input.*.encrypted_content"],
      },
    ],
    override: [{ models, params: { "tools.*.strict": false } }],
  };
  const parsed = updatePayloadRulesSchema.safeParse(config);
  assert.equal(parsed.success, true);

  const normalized = normalizePayloadRulesConfig(config);
  assert.deepEqual(normalized.filter[0].params, ["input.*.encrypted_content"]);
  assert.deepEqual(normalized.override[0].params, { "tools.*.strict": false });

  // The prototype guard still applies next to a wildcard.
  assert.equal(
    updatePayloadRulesSchema.safeParse({ filter: [{ models, params: ["input.*.__proto__"] }] })
      .success,
    false
  );
  assert.deepEqual(
    normalizePayloadRulesConfig({ filter: [{ models, params: ["input.*.__proto__"] }] }).filter,
    []
  );
});

test("a wildcard write that lands nowhere is not reported as applied", () => {
  // Every element of `grid` is itself an array, so `grid.*.flag` names no field that can be
  // written: a named key under an array is skipped. Nothing changes, so nothing is reported.
  const grid = () => ({ grid: [[1, 2], [{ id: 3 }]] });
  const { payload, applied } = applyPayloadRules(
    grid(),
    "gpt-5.5",
    "openai",
    rules({
      default: [{ models, params: { "grid.*.flag": true } }],
      defaultRaw: [{ models, params: { "grid.*.flag": "true" } }],
      override: [{ models, params: { "grid.*.flag": false } }],
    })
  );
  assert.deepEqual(payload, grid());
  assert.deepEqual(applied, []);

  // With one object element, only that element is written and the rule is reported once.
  const { payload: mixed, applied: mixedApplied } = applyPayloadRules(
    { grid: [[1, 2], { id: 3 }] },
    "gpt-5.5",
    "openai",
    rules({ override: [{ models, params: { "grid.*.flag": false } }] })
  );
  assert.deepEqual(mixed, { grid: [[1, 2], { id: 3, flag: false }] });
  assert.deepEqual(mixedApplied, [{ type: "override", path: "grid.*.flag", value: false }]);
});

test("defaultRaw through a wildcard parses the value and fills only missing fields", () => {
  const { payload, applied } = applyPayloadRules(
    {
      tools: [
        { type: "function", name: "a", strict: true },
        { type: "function", name: "b" },
        "unexpected scalar",
      ],
    },
    "gpt-5.5",
    "openai",
    rules({
      defaultRaw: [
        { models, params: { "tools.*.strict": "false", "tools.*.meta": '{"source":"rule"}' } },
      ],
    })
  );

  assert.deepEqual(payload.tools, [
    { type: "function", name: "a", strict: true, meta: { source: "rule" } },
    { type: "function", name: "b", strict: false, meta: { source: "rule" } },
    "unexpected scalar",
  ]);
  assert.deepEqual(applied, [
    { type: "default-raw", path: "tools.*.strict", value: false },
    { type: "default-raw", path: "tools.*.meta", value: { source: "rule" } },
  ]);
});

test("filter removes a nested array element and reports only valid indices", () => {
  const { payload, applied } = applyPayloadRules(
    { model: "gpt-5.5", input: [{ tags: ["a", "b", "c"] }] },
    "gpt-5.5",
    "openai-responses",
    rules({
      filter: [{ models, params: ["input.0.tags.1", "input.0.tags.2", "input.0.tags.missing"] }],
    })
  );
  assert.deepEqual(payload.input, [{ tags: ["a", "c"] }]);
  assert.deepEqual(applied, [{ type: "filter", path: "input.0.tags.1" }]);
});
