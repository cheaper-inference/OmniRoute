/**
 * A Chat client declares a freeform tool as `{ type: "custom", custom }`. Gemini has no freeform
 * tools, so it goes out as a function with one `input` string.
 */
import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});

type Declaration = { name: string; description: string; parameters: Record<string, unknown> };
type Config = { mode?: string; allowedFunctionNames?: string[] };
type Out = {
  tools?: Array<{ functionDeclarations: Declaration[] }>;
  toolConfig?: { functionCallingConfig: Config };
};

const PATCH = {
  type: "custom",
  custom: { name: "apply_patch", description: "Apply a patch", format: { type: "text" } },
};
const LOOKUP = {
  type: "function",
  function: { name: "lookup", parameters: { type: "object", properties: {} } },
};

const toGemini = (extra: Record<string, unknown>) =>
  translateRequest(
    FORMATS.OPENAI,
    FORMATS.GEMINI,
    "gemini-test",
    { messages: [{ role: "user", content: "go" }], ...extra },
    false
  ) as unknown as Out;

const declarations = (out: Out) => out.tools?.flatMap((tool) => tool.functionDeclarations) ?? [];

test("a custom tool keeps one declaration next to a function tool", () => {
  const [patch, lookup, ...rest] = declarations(toGemini({ tools: [PATCH, LOOKUP] }));

  assert.equal(rest.length, 0);
  assert.equal(lookup.name, "lookup");
  assert.equal(patch.name, "apply_patch");
  assert.equal(patch.description, "Apply a patch");
  assert.deepEqual(patch.parameters, {
    type: "object",
    properties: { input: { type: "string" } },
    required: ["input"],
  });
});

test("a custom tool that carries its own schema keeps that schema", () => {
  const schema = { type: "object", properties: { id: { type: "integer" } } };
  const [declaration] = declarations(
    toGemini({ tools: [{ type: "custom", custom: { name: "byId", parameters: schema } }] })
  );

  assert.deepEqual(declaration.parameters, schema);
});

test("a function tool wins over a custom tool with the same name", () => {
  const schema = { type: "object", properties: { patch: { type: "string" } } };
  const own = {
    type: "function",
    function: { name: "apply_patch", description: "Own schema", parameters: schema },
  };

  const [declaration, ...rest] = declarations(toGemini({ tools: [PATCH, own] }));

  assert.equal(rest.length, 0);
  assert.equal(declaration.description, "Own schema");
  assert.deepEqual(declaration.parameters, schema);
});

test("the cache marker of a custom tool still reaches Claude", () => {
  const marker = { type: "ephemeral", ttl: "5m" };
  const content = [{ type: "text", text: "go", cache_control: marker }];
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    "claude-sonnet-4",
    { messages: [{ role: "user", content }], tools: [{ ...PATCH, cache_control: marker }] },
    false,
    null,
    null,
    null,
    { preserveCacheControl: true }
  ) as unknown as { tools: Array<{ cache_control?: unknown }> };

  assert.deepEqual(out.tools[0].cache_control, marker);
});

test("a forced custom tool stays forced", () => {
  const out = toGemini({
    tools: [PATCH, LOOKUP],
    tool_choice: { type: "custom", custom: { name: "apply_patch" } },
  });

  assert.deepEqual(out.toolConfig?.functionCallingConfig, {
    mode: "ANY",
    allowedFunctionNames: ["apply_patch"],
  });
});

const history = () => ({
  tools: [PATCH],
  messages: [
    { role: "user", content: "go" },
    {
      role: "assistant",
      content: null,
      tool_calls: [
        { id: "call_1", type: "custom", custom: { name: "apply_patch", input: "PATCH BODY" } },
      ],
    },
    { role: "tool", tool_call_id: "call_1", content: "PATCH RESULT" },
    { role: "user", content: "next" },
  ],
});

test("a custom call in the history and its result reach Gemini like a function call", () => {
  // The control: the same history, written with a function call.
  const control = history();
  control.messages[1].tool_calls = [
    {
      id: "call_1",
      type: "function",
      function: { name: "apply_patch", arguments: '{"input":"PATCH BODY"}' },
    },
  ] as unknown as (typeof control.messages)[1]["tool_calls"];
  const contents = (out: Out) => (out as unknown as { contents: unknown }).contents;

  const sent = contents(toGemini(history()));

  assert.match(JSON.stringify(sent), /PATCH RESULT/);
  assert.deepEqual(sent, contents(toGemini(control)));
});

test("a custom call in the history reaches Claude as a tool_use with its result", () => {
  const body = history();
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    "claude-sonnet-4",
    body,
    false
  ) as unknown as { messages: Array<{ content: Array<Record<string, unknown>> }> };
  const blocks = out.messages.flatMap((message) => message.content);

  assert.deepEqual(blocks.find((block) => block.type === "tool_use")?.input, {
    input: "PATCH BODY",
  });
  assert.equal(blocks.find((block) => block.type === "tool_result")?.content, "PATCH RESULT");
  // The caller's body is shared between combo targets and must not change.
  assert.deepEqual(body, history());
});

test("a Responses target keeps the custom tool as a custom tool", () => {
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "gpt-test",
    history(),
    false
  ) as unknown as { tools: Array<{ type: string }>; input: Array<{ type: string }> };

  assert.equal(out.tools[0].type, "custom");
  assert.ok(out.input.some((item) => item.type === "custom_tool_call"));
});
