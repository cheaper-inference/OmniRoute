import test from "node:test";
import assert from "node:assert/strict";

const {
  applyToolCallShimToJson,
  applyToolCallShimToValue,
  findToolCallSchemaFor,
  hasToolCallShim,
  repairToolArguments,
} = await import("../../open-sse/translator/helpers/toolCallShim.ts");
const { openaiToClaudeResponse } =
  await import("../../open-sse/translator/response/openai-to-claude.ts");
const { openaiToOpenAIResponsesResponse } =
  await import("../../open-sse/translator/response/openai-responses.ts");
const { createResponsesApiTransformStream } =
  await import("../../open-sse/transformer/responsesTransformer.ts");
const { initState } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { synthesizeResponsesSseFromObject } =
  await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");

// -------- helpers --------

const textSchema = {
  type: "object",
  properties: {
    path: { type: "string" },
    title: { type: "string" },
    body: { type: "string" },
  },
};

const repair = (args: unknown, schema: Record<string, unknown> = textSchema) =>
  JSON.parse(repairToolArguments(JSON.stringify(args), schema));

// -------- leaked wrapper / delimiter tags --------

test("strips leaked <value#hex> wrapper tags and trims the wrapped text", () => {
  assert.deepEqual(repair({ path: "<value#abcdef>\narch</value#abcdef>" }), {
    path: "arch",
  });
});

test("strips <arg_value> and <parameter=name> wrappers", () => {
  assert.deepEqual(
    repair({
      path: "<arg_value>/etc/hosts</arg_value>",
      title: "<parameter=name>hello</parameter>",
    }),
    { path: "/etc/hosts", title: "hello" }
  );
});

test("strips bare leaked delimiter tokens", () => {
  assert.deepEqual(
    repair({
      path: "<|tool_call|>ls<|tool_calls_section_end|>",
      title: "<|tool_calls_section_begin|>hello<|eot_id|>",
    }),
    { path: "ls", title: "hello" }
  );
});

test("leaves legitimate markup such as <div>ok</div> untouched", () => {
  assert.deepEqual(repair({ body: "<div>ok</div>", title: "<value>kept</value>" }), {
    body: "<div>ok</div>",
    title: "<value>kept</value>",
  });
});

test("strips nested and repeated leaked tags across passes", () => {
  assert.deepEqual(repair({ path: "<value#a1><arg_value>src/app.ts</arg_value></value#a1>" }), {
    path: "src/app.ts",
  });
});

test("strips leaked tags from string-typed values without touching other text", () => {
  assert.deepEqual(repair({ title: "<|eot_id|>hello world<|eot_id|>" }), {
    title: "hello world",
  });
});

// -------- anyOf / oneOf scalar coercion --------

const unionSchema = {
  type: "object",
  properties: {
    max_results: { anyOf: [{ type: "integer" }, { type: "null" }] },
    rate: { oneOf: [{ type: "number" }, { type: "null" }] },
    strict: { anyOf: [{ type: "boolean" }, { type: "null" }] },
    code: { type: "string" },
    limit: { type: ["integer", "null"] },
    ratio: { type: "number" },
    flag: { type: "boolean" },
  },
};

test("coerces stringified scalars through anyOf / oneOf union branches", () => {
  assert.deepEqual(
    repair(
      {
        max_results: "5",
        rate: "2.5",
        strict: "true",
        code: "42",
        limit: "7",
        ratio: "3.5",
        flag: "false",
      },
      unionSchema
    ),
    {
      max_results: 5,
      rate: 2.5,
      strict: true,
      code: "42",
      limit: 7,
      ratio: 3.5,
      flag: false,
    }
  );
});

test("coerces the string token null only where null is an allowed type", () => {
  assert.deepEqual(repair({ max_results: "null", code: "null" }, unionSchema), {
    max_results: null,
    code: "null",
  });
});

test("never coerces a string-typed field even when the text looks scalar", () => {
  const schema = { type: "object", properties: { code: { type: "string" } } };
  assert.deepEqual(repair({ code: "42" }, schema), { code: "42" });
  assert.deepEqual(repair({ code: "true" }, schema), { code: "true" });
  assert.deepEqual(repair({ code: "null" }, schema), { code: "null" });
});

test("never coerces when string is one of the allowed types", () => {
  const schema = { type: "object", properties: { v: { type: ["string", "integer"] } } };
  assert.deepEqual(repair({ v: "5" }, schema), { v: "5" });
});

test("leaves unsafe integers and non-numeric text as strings", () => {
  const schema = {
    type: "object",
    properties: { count: { type: "integer" }, value: { type: "number" } },
  };
  assert.deepEqual(repair({ count: "99999999999999999", value: "abc" }, schema), {
    count: "99999999999999999",
    value: "abc",
  });
});

test("hasToolCallShim opts in any schema that declares a parameter", () => {
  assert.equal(
    hasToolCallShim("t", {
      properties: { n: { anyOf: [{ type: "integer" }, { type: "null" }] } },
    }),
    true
  );
  assert.equal(
    hasToolCallShim("t", {
      properties: { s: { anyOf: [{ type: "string" }, { type: "null" }] } },
    }),
    true,
    "string values can still carry leaked wrapper tags"
  );
  assert.equal(hasToolCallShim("t", { type: "object", properties: {} }), false);
});

// -------- array coercion --------

const arraySchema = {
  type: "object",
  properties: {
    allowed_domains: { type: "array", items: { type: "string" } },
    tags: { type: "array", items: { type: "string" } },
    required_list: { type: "array", items: { type: "string" } },
  },
  required: ["required_list"],
};

test("an optional empty-string array argument is omitted", () => {
  assert.deepEqual(repair({ allowed_domains: "" }, arraySchema), {});
});

test("a required empty-string array argument becomes an empty array", () => {
  assert.deepEqual(repair({ required_list: "" }, arraySchema), { required_list: [] });
});

test("a plain string becomes a single-item array", () => {
  assert.deepEqual(repair({ tags: "foo" }, arraySchema), { tags: ["foo"] });
});

test("a comma-separated list becomes an array", () => {
  assert.deepEqual(repair({ tags: "a, b" }, arraySchema), { tags: ["a", "b"] });
});

test("a single-quoted list becomes an array", () => {
  assert.deepEqual(repair({ tags: "['a','b']" }, arraySchema), { tags: ["a", "b"] });
});

test("a JSON array string is still decoded as before", () => {
  assert.deepEqual(repair({ tags: '["a","b"]' }, arraySchema), { tags: ["a", "b"] });
});

test("object-shaped text is not coerced to an array", () => {
  const args = { tags: '{"a":1}' };
  const raw = JSON.stringify(args);
  assert.equal(repairToolArguments(raw, arraySchema), raw);
});

// -------- parsed-value and JSON-text entry points --------

test("applyToolCallShimToValue repairs a parsed value and runs the registered shim", () => {
  const schema = {
    type: "object",
    properties: {
      file_path: { type: "string" },
      limit: { type: "integer" },
      tags: { type: "array", items: { type: "string" } },
    },
  };
  assert.deepEqual(
    applyToolCallShimToValue("Read", { file_path: "/tmp/a.ts", limit: "5", tags: "a,b" }, schema),
    { file_path: "/tmp/a.ts", limit: 5, tags: ["a", "b"] }
  );
});

test("applyToolCallShimToValue runs the registered Read shim's clamps", () => {
  const schema = {
    type: "object",
    properties: { file_path: { type: "string" }, limit: { type: "integer" } },
  };
  assert.deepEqual(
    applyToolCallShimToValue("Read", { file_path: "/tmp/a.ts", limit: "9999" }, schema),
    { file_path: "/tmp/a.ts", limit: 2000 }
  );
});

test("applyToolCallShimToValue returns the original value when nothing changed", () => {
  const value = { title: "ok" };
  assert.equal(
    applyToolCallShimToValue("create_task", value, {
      properties: { title: { type: "string" } },
    }),
    value
  );
});

test("applyToolCallShimToJson leaves malformed or truncated text byte-for-byte", () => {
  const schema = { type: "object", properties: { n: { type: "integer" } } };
  for (const raw of ['{"n":"5"', "{broken", "", "not json"]) {
    assert.equal(applyToolCallShimToJson("create_task", raw, schema), raw, raw);
  }
});

test("applyToolCallShimToJson repairs a complete JSON text", () => {
  const schema = { type: "object", properties: { n: { type: "integer" } } };
  assert.equal(applyToolCallShimToJson("create_task", '{"n":"5"}', schema), '{"n":5}');
});

// -------- Claude XML/DSML parsed tool calls --------

function freshClaudeState(toolSchemas: Map<string, unknown>) {
  return {
    messageStartSent: false,
    nextBlockIndex: 0,
    toolCalls: new Map(),
    thinkingBlockStarted: false,
    textBlockStarted: false,
    textBlockClosed: false,
    toolSchemas,
  };
}

function streamClaude(chunks: unknown[], state: unknown): Array<Record<string, unknown>> {
  const all: Array<Record<string, unknown>> = [];
  for (const chunk of chunks) {
    const out = openaiToClaudeResponse(chunk, state) as Array<Record<string, unknown>> | null;
    if (out) all.push(...out);
  }
  const flushed = openaiToClaudeResponse(null, state) as Array<Record<string, unknown>> | null;
  if (flushed) all.push(...flushed);
  return all;
}

test("Claude XML/DSML tool calls pass through the schema repair and shim", () => {
  const toolSchemas = new Map<string, unknown>([
    [
      "write_file",
      {
        type: "object",
        properties: {
          path: { type: "string" },
          max_bytes: { anyOf: [{ type: "integer" }, { type: "null" }] },
          tags: { type: "array", items: { type: "string" } },
        },
      },
    ],
  ]);
  const state = freshClaudeState(toolSchemas) as Record<string, unknown>;
  // The opening chunk establishes message_start (and clears pending XML calls).
  openaiToClaudeResponse(
    {
      id: "chatcmpl-xml",
      model: "m",
      choices: [{ index: 0, delta: { role: "assistant" } }],
    },
    state
  );
  state._pendingXmlToolCalls = [
    {
      id: "call_xml",
      name: "write_file",
      args: {
        path: "<value#abcdef>\nsrc/app.ts</value#abcdef>",
        max_bytes: "1024",
        tags: "",
      },
    },
  ];
  const events = streamClaude(
    [
      {
        id: "chatcmpl-xml",
        model: "m",
        choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
      },
    ],
    state
  );
  const start = events.find((e) => {
    const block = e.content_block as { type?: string; input?: unknown } | undefined;
    return e.type === "content_block_start" && block?.type === "tool_use";
  });
  assert.ok(start, "expected a tool_use content_block_start");
  assert.deepEqual((start.content_block as { input: unknown }).input, {
    path: "src/app.ts",
    max_bytes: 1024,
  });
});

// -------- Responses streaming translator --------

type TranslatorEvent = { event: string; data: Record<string, unknown> };

function collectResponses(chunks: unknown[], toolSchemas?: Map<string, unknown>) {
  const state = initState(FORMATS.OPENAI_RESPONSES) as Record<string, unknown>;
  if (toolSchemas) state.toolSchemas = toolSchemas;
  const events: TranslatorEvent[] = [];
  for (const chunk of [...chunks, null]) {
    const result = openaiToOpenAIResponsesResponse(chunk, state) as TranslatorEvent[] | null;
    if (result) events.push(...result);
  }
  return events;
}

const INSIDE_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string" },
    max_results: { anyOf: [{ type: "integer" }, { type: "null" }] },
    domains: { type: "array", items: { type: "string" } },
  },
};

const responsesToolNameChunk = (name: string) => ({
  id: "chatcmpl-1",
  model: "m",
  choices: [
    {
      index: 0,
      delta: {
        tool_calls: [
          { index: 0, id: "call_1", type: "function", function: { name, arguments: "" } },
        ],
      },
    },
  ],
});

const responsesArgsChunk = (args: string) => ({
  id: "chatcmpl-1",
  model: "m",
  choices: [{ index: 0, delta: { tool_calls: [{ index: 0, function: { arguments: args } }] } }],
});

const responsesFinishChunk = () => ({
  id: "chatcmpl-1",
  model: "m",
  choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
});

test("Responses streaming: a shimmed tool withholds raw deltas and emits repaired arguments once", () => {
  const events = collectResponses(
    [
      responsesToolNameChunk("create_task"),
      responsesArgsChunk('{"title":"<value#ab'),
      responsesArgsChunk('c>\\nhi</value#abc>","max_results":"5","domains":""}'),
      responsesFinishChunk(),
    ],
    new Map([["create_task", INSIDE_RESPONSE_SCHEMA]])
  );

  const expected = '{"title":"hi","max_results":5}';
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, [expected]);

  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, expected);

  const itemDone = events
    .filter((e) => e.event === "response.output_item.done")
    .map((e) => e.data.item as { type?: string; arguments?: string })
    .find((item) => item.type === "function_call");
  assert.equal(itemDone?.arguments, expected);

  const completed = events.find((e) => e.event === "response.completed");
  const output = (completed?.data.response as { output?: Array<Record<string, unknown>> })?.output;
  const completedCall = output?.find((item) => item.type === "function_call");
  assert.equal(completedCall?.arguments, expected);
});

test("Responses streaming: a tool without a schema still streams its raw deltas", () => {
  const events = collectResponses([
    responsesToolNameChunk("create_task"),
    responsesArgsChunk('{"title":"hi"}'),
    responsesFinishChunk(),
  ]);
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, ['{"title":"hi"}']);
});

// -------- Responses SSE transformer --------

const encoder = new TextEncoder();

async function runTransformer(
  chunks: unknown[],
  options: Record<string, unknown> = {}
): Promise<TranslatorEvent[]> {
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
      }
      controller.close();
    },
  });
  const text = await new Response(
    source.pipeThrough(createResponsesApiTransformStream(null, 3_600_000, options))
  ).text();
  const events: TranslatorEvent[] = [];
  for (const block of text.split("\n\n")) {
    const event = block.match(/^event: (.+)$/m)?.[1];
    const data = block.match(/^data: (.+)$/m)?.[1];
    if (event && data && data !== "[DONE]") events.push({ event, data: JSON.parse(data) });
  }
  return events;
}

test("Responses transformer: a shimmed tool emits one repaired delta and completed arguments", async () => {
  const expected = '{"title":"hi","max_results":5}';
  const events = await runTransformer(
    [
      responsesToolNameChunk("create_task"),
      responsesArgsChunk('{"title":"<value#ab'),
      responsesArgsChunk('c>\\nhi</value#abc>","max_results":"5","domains":""}'),
      responsesFinishChunk(),
    ],
    { toolSchemas: new Map([["create_task", INSIDE_RESPONSE_SCHEMA]]) }
  );

  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, [expected]);

  const completed = events.find((e) => e.event === "response.completed");
  const output = (completed?.data.response as { output?: Array<Record<string, unknown>> })?.output;
  const completedCall = output?.find((item) => item.type === "function_call");
  assert.equal(completedCall?.arguments, expected);

  const rawDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => String(e.data.delta));
  assert.equal(
    rawDeltas.some((d) => d.includes('"max_results":"5"')),
    false,
    "raw malformed text must never reach the client"
  );
});

// -------- string-only schemas: leaked tags only, no scalar coercion --------

const STRING_ONLY_SCHEMA = {
  type: "object",
  properties: { url: { type: "string" }, prompt: { type: "string" } },
};

const LEAKED_URL_ARGS =
  '{"url":"<value#abc>\\nhttps://example.com</value#abc>","prompt":"summarize"}';

test("Claude streaming: a string-only tool schema still strips leaked tags", () => {
  const state = freshClaudeState(new Map([["webfetch", STRING_ONLY_SCHEMA]]));
  const events = streamClaude(
    [
      {
        id: "chatcmpl-wf",
        model: "m",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                { index: 0, id: "call_wf", function: { name: "webfetch", arguments: "" } },
              ],
            },
          },
        ],
      },
      {
        choices: [
          {
            index: 0,
            delta: { tool_calls: [{ index: 0, function: { arguments: LEAKED_URL_ARGS } }] },
          },
        ],
      },
      { choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }] },
    ],
    state
  );
  const deltas = events.filter((e) => {
    const delta = e.delta as { type?: string } | undefined;
    return e.type === "content_block_delta" && delta?.type === "input_json_delta";
  });
  assert.equal(deltas.length, 1, "expected exactly one cleaned delta");
  assert.deepEqual(JSON.parse((deltas[0].delta as { partial_json: string }).partial_json), {
    url: "https://example.com",
    prompt: "summarize",
  });
});

test("Claude XML: a string-only tool schema still strips leaked tags", () => {
  const state = freshClaudeState(new Map([["webfetch", STRING_ONLY_SCHEMA]])) as Record<
    string,
    unknown
  >;
  openaiToClaudeResponse(
    { id: "chatcmpl-xml2", model: "m", choices: [{ index: 0, delta: { role: "assistant" } }] },
    state
  );
  state._pendingXmlToolCalls = [
    {
      id: "call_xml2",
      name: "webfetch",
      args: { url: "<|tool_call|>https://example.com<|eot_id|>", prompt: "summarize" },
    },
  ];
  const events = streamClaude(
    [
      {
        id: "chatcmpl-xml2",
        model: "m",
        choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
      },
    ],
    state
  );
  const start = events.find((e) => {
    const block = e.content_block as { type?: string; input?: unknown } | undefined;
    return e.type === "content_block_start" && block?.type === "tool_use";
  });
  assert.ok(start, "expected a tool_use content_block_start");
  assert.deepEqual((start.content_block as { input: unknown }).input, {
    url: "https://example.com",
    prompt: "summarize",
  });
});

test("Responses streaming: a string-only tool schema strips leaked tags", () => {
  const events = collectResponses(
    [
      responsesToolNameChunk("webfetch"),
      responsesArgsChunk(LEAKED_URL_ARGS),
      responsesFinishChunk(),
    ],
    new Map([["webfetch", STRING_ONLY_SCHEMA]])
  );
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, ['{"url":"https://example.com","prompt":"summarize"}']);
});

test("Responses transformer: a string-only tool schema strips leaked tags", async () => {
  const events = await runTransformer(
    [
      responsesToolNameChunk("webfetch"),
      responsesArgsChunk(LEAKED_URL_ARGS),
      responsesFinishChunk(),
    ],
    { toolSchemas: new Map([["webfetch", STRING_ONLY_SCHEMA]]) }
  );
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, ['{"url":"https://example.com","prompt":"summarize"}']);
});

// -------- edge cases --------

test("keeps a value's own indentation when only a trailing leaked token is removed", () => {
  assert.deepEqual(repair({ body: "    const x = 1;\n<|eot_id|>" }), { body: "    const x = 1;" });
});

test("strips deeply nested leaked wrapper tags", () => {
  assert.deepEqual(
    repair({
      path: "<value#a1><arg_value><parameter=name>src/app.ts</parameter></value#a1></arg_value>",
    }),
    { path: "src/app.ts" }
  );
});

test("trims only the edge whitespace exposed by leaked tags", () => {
  assert.deepEqual(
    repair({
      body: "  indented body\n<|eot_id|>",
      path: "<value#a1><arg_value>/etc/hosts</arg_value></value#a1>\n",
    }),
    { body: "  indented body", path: "/etc/hosts" }
  );
});

test("applyToolCallShimToJson keeps untouched text byte-for-byte for a registered shim", () => {
  const schema = { type: "object", properties: { file_path: { type: "string" } } };
  const raw = '{ "file_path": "/tmp/a.ts" }';
  assert.equal(applyToolCallShimToJson("Read", raw, schema), raw);
});

test("Responses streaming: truncated arguments are preserved byte-for-byte", () => {
  const events = collectResponses(
    [
      responsesToolNameChunk("create_task"),
      responsesArgsChunk('{"title":"hi"'),
      responsesFinishChunk(),
    ],
    new Map([["create_task", { type: "object", properties: { title: { type: "string" } } }]])
  );
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, ['{"title":"hi"']);
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, '{"title":"hi"');
});

test("coerces nested anyOf array items through the parsed-value path", () => {
  const schema = {
    type: "object",
    properties: {
      items: { anyOf: [{ type: "array", items: { type: "integer" } }, { type: "null" }] },
    },
  };
  assert.equal(
    applyToolCallShimToJson("create_task", '{"items":"[\\"1\\",\\"2\\"]"}', schema),
    '{"items":[1,2]}'
  );
});

// -------- Responses JSON replay (Codex /v1/responses closed function args) --------

function parseSse(text: string): TranslatorEvent[] {
  const events: TranslatorEvent[] = [];
  for (const block of text.split("\n\n")) {
    const event = block.match(/^event: (.+)$/m)?.[1];
    const data = block.match(/^data: (.+)$/m)?.[1];
    if (event && data && data !== "[DONE]") events.push({ event, data: JSON.parse(data) });
  }
  return events;
}

test("Responses JSON replay: closed function_call arguments are sanitized", () => {
  const sse = synthesizeResponsesSseFromObject(
    {
      id: "resp_1",
      object: "response",
      created_at: 1,
      model: "m",
      status: "completed",
      output: [
        {
          id: "fc_1",
          type: "function_call",
          call_id: "call_1",
          name: "create_task",
          arguments: '{"title":"<value#abc>hi</value#abc>","max_results":"5"}',
        },
      ],
    },
    new Map([["create_task", INSIDE_RESPONSE_SCHEMA]])
  );
  const expected = '{"title":"hi","max_results":5}';
  const events = parseSse(sse);

  const delta = events.find((e) => e.event === "response.function_call_arguments.delta");
  assert.equal(delta?.data.delta, expected);
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, expected);
  const itemDone = events.find((e) => e.event === "response.output_item.done");
  assert.equal((itemDone?.data.item as { arguments?: string })?.arguments, expected);
  const completed = events.find((e) => e.event === "response.completed");
  const output = (completed?.data.response as { output?: Array<Record<string, unknown>> })?.output;
  assert.equal(output?.[0]?.arguments, expected);
});

// -------- ambiguous unions, list escapes, double-encoded arguments, wire identity --------

test("preserves a discriminated anyOf object union instead of coercing against one branch", () => {
  const schema = {
    type: "object",
    properties: {
      payload: {
        anyOf: [
          {
            type: "object",
            properties: { mode: { const: "count" }, value: { type: "integer" } },
          },
          {
            type: "object",
            properties: { mode: { const: "text" }, value: { type: "string" } },
          },
        ],
      },
    },
  };
  assert.deepEqual(repair({ payload: { mode: "text", value: "007" } }, schema), {
    payload: { mode: "text", value: "007" },
  });
});

test("repairs an anyOf object union that offers a single object branch", () => {
  const schema = {
    type: "object",
    properties: {
      payload: {
        anyOf: [{ type: "object", properties: { count: { type: "integer" } } }, { type: "null" }],
      },
    },
  };
  assert.deepEqual(repair({ payload: { count: "5" } }, schema), { payload: { count: 5 } });
});

test("preserves an ambiguous anyOf array union and repairs a single-array union", () => {
  const ambiguous = {
    type: "object",
    properties: {
      tags: {
        anyOf: [
          { type: "array", items: { type: "integer" } },
          { type: "array", items: { type: "string" } },
        ],
      },
    },
  };
  assert.deepEqual(repair({ tags: ["1", "2"] }, ambiguous), { tags: ["1", "2"] });

  const single = {
    type: "object",
    properties: {
      tags: { anyOf: [{ type: "array", items: { type: "integer" } }, { type: "null" }] },
    },
  };
  assert.deepEqual(repair({ tags: ["1", "2"] }, single), { tags: [1, 2] });
});

test("single-quoted list items decode escapes and reject unsupported ones", () => {
  const schema = {
    type: "object",
    properties: { tags: { type: "array", items: { type: "string" } } },
  };
  assert.deepEqual(
    repair({ tags: "['line\\nnext', '\\u0061', 'it\\'s', 'back\\\\slash']" }, schema),
    {
      tags: ["line\nnext", "a", "it's", "back\\slash"],
    }
  );
  assert.deepEqual(repair({ tags: "['bad\\q']" }, schema), { tags: "['bad\\q']" });
});

test("applyToolCallShimToJson unwraps a stringified JSON object like the buffer entry point", () => {
  const schema = { properties: { n: { type: "integer" } } };
  const doubleEncoded = JSON.stringify(JSON.stringify({ n: "5" }));
  assert.equal(applyToolCallShimToJson("t", doubleEncoded, schema), '{"n":5}');

  const unchanged = JSON.stringify(JSON.stringify({ n: "x" }));
  const stringSchema = { properties: { n: { type: "string" } } };
  assert.equal(applyToolCallShimToJson("t", unchanged, stringSchema), '{"n":"x"}');

  const notAnObject = JSON.stringify("plain text");
  assert.equal(applyToolCallShimToJson("t", notAnObject, schema), notAnObject);
});

test("findToolCallSchemaFor resolves the wire name of a namespaced tool", () => {
  const schemas = new Map<string, unknown>([
    ["read_file", { properties: { path: { type: "integer" } } }],
    ["files__read_file", { properties: { path: { type: "string" } } }],
  ]);
  assert.deepEqual(
    findToolCallSchemaFor(
      { name: "read_file", namespace: "files", wireName: "files__read_file" },
      schemas
    ),
    { properties: { path: { type: "string" } } }
  );
  // A namespaced tool never falls back to a flat tool that shares its leaf.
  assert.equal(
    findToolCallSchemaFor({ name: "read_file", namespace: "files" }, schemas),
    undefined
  );
  // A flat tool still resolves by its own name.
  assert.deepEqual(findToolCallSchemaFor({ name: "read_file" }, schemas), {
    properties: { path: { type: "integer" } },
  });
});

test("Responses streaming: a namespaced tool repairs against its wire schema, not a same-leaf flat tool", () => {
  const toolSchemas = new Map<string, unknown>([
    ["read_file", { type: "object", properties: { path: { type: "integer" } } }],
    ["files__read_file", { type: "object", properties: { path: { type: "string" } } }],
  ]);
  const state = initState(FORMATS.OPENAI_RESPONSES) as Record<string, unknown>;
  state.toolSchemas = toolSchemas;
  state.requestToolIdentityMap = new Map([
    ["files__read_file", { namespace: "files", name: "read_file" }],
  ]);
  const events: TranslatorEvent[] = [];
  for (const chunk of [
    responsesToolNameChunk("files__read_file"),
    responsesArgsChunk('{"path":"007"}'),
    responsesFinishChunk(),
    null,
  ]) {
    const result = openaiToOpenAIResponsesResponse(chunk, state) as TranslatorEvent[] | null;
    if (result) events.push(...result);
  }
  const done = events.filter((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done.length, 1);
  assert.equal(done[0].data.arguments, '{"path":"007"}');
});

test("Responses JSON replay: a namespaced item is never repaired against a same-leaf flat tool", () => {
  const toolSchemas = new Map<string, unknown>([
    ["read_file", { type: "object", properties: { path: { type: "integer" } } }],
  ]);
  const sse = synthesizeResponsesSseFromObject(
    {
      id: "resp_ns",
      object: "response",
      created_at: 1,
      model: "m",
      status: "completed",
      output: [
        {
          id: "fc_ns",
          type: "function_call",
          call_id: "call_ns",
          name: "read_file",
          namespace: "files",
          arguments: '{"path":"007"}',
        },
        {
          id: "fc_read",
          type: "function_call",
          call_id: "call_read",
          name: "read",
          namespace: "files",
          arguments: '{"path":"/etc/hosts"}',
        },
      ],
    },
    toolSchemas
  );
  const events = parseSse(sse);
  const done = events
    .filter((e) => e.event === "response.function_call_arguments.done")
    .map((e) => e.data.arguments);
  // Neither the flat schema nor the registered Read shim applies to a namespaced leaf.
  assert.deepEqual(done, ['{"path":"007"}', '{"path":"/etc/hosts"}']);
});

test("Responses streaming: a namespaced tool never inherits the registered Read shim", () => {
  const state = initState(FORMATS.OPENAI_RESPONSES) as Record<string, unknown>;
  state.requestToolIdentityMap = new Map([["mcp__read", { namespace: "mcp", name: "read" }]]);
  const events: TranslatorEvent[] = [];
  for (const chunk of [
    responsesToolNameChunk("mcp__read"),
    responsesArgsChunk('{"path":"/etc/hosts"}'),
    responsesFinishChunk(),
    null,
  ]) {
    const result = openaiToOpenAIResponsesResponse(chunk, state) as TranslatorEvent[] | null;
    if (result) events.push(...result);
  }
  const expected = '{"path":"/etc/hosts"}';
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, expected);
  const itemDone = events
    .filter((e) => e.event === "response.output_item.done")
    .map((e) => e.data.item as { type?: string; arguments?: string })
    .find((item) => item.type === "function_call");
  assert.equal(itemDone?.arguments, expected);
});

test("Responses transformer: a namespaced tool never inherits the registered Read shim", async () => {
  const events = await runTransformer(
    [
      responsesToolNameChunk("mcp__read"),
      responsesArgsChunk('{"path":"/etc/hosts"}'),
      responsesFinishChunk(),
    ],
    { requestToolIdentityMap: new Map([["mcp__read", { namespace: "mcp", name: "read" }]]) }
  );
  const expected = '{"path":"/etc/hosts"}';
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, expected);
  const completed = events.find((e) => e.event === "response.completed");
  const output = (completed?.data.response as { output?: Array<Record<string, unknown>> })?.output;
  const completedCall = output?.find((item) => item.type === "function_call");
  assert.equal(completedCall?.arguments, expected);
});

test("a long numeric-looking string is not coerced (linear, bounded numeric check)", () => {
  const schema = { type: "object", properties: { count: { type: "integer" } } };
  const withSuffix = "9".repeat(100_000) + "x";
  const digitsOnly = "9".repeat(100_000);
  const started = Date.now();
  assert.deepEqual(repair({ count: withSuffix }, schema), { count: withSuffix });
  assert.deepEqual(repair({ count: digitsOnly }, schema), { count: digitsOnly });
  assert.ok(Date.now() - started < 2000, "the numeric check must stay linear");
});

test("keeps a leaked tag that sits in the middle of a command or file body", () => {
  const schema = {
    type: "object",
    properties: { command: { type: "string" }, body: { type: "string" } },
  };
  assert.deepEqual(
    repair(
      {
        command: "grep '<parameter=name>' src/app.ts",
        body: "template: {% for m in msgs %}<|eot_id|>{% endfor %}\n<arg_value>stays</arg_value> inside",
      },
      schema
    ),
    {
      command: "grep '<parameter=name>' src/app.ts",
      body: "template: {% for m in msgs %}<|eot_id|>{% endfor %}\n<arg_value>stays</arg_value> inside",
    }
  );
});

test("a long whitespace run before a trailing leaked token stays linear", () => {
  const schema = { type: "object", properties: { body: { type: "string" } } };
  const value = "a" + " ".repeat(60_000) + "b<|eot_id|>";
  const started = Date.now();
  assert.deepEqual(repair({ body: value }, schema), { body: "a" + " ".repeat(60_000) + "b" });
  assert.ok(Date.now() - started < 2000, "trailing whitespace cleanup must stay linear");
});

test("a long stack of leaked tokens at either edge peels in linear time", () => {
  const schema = { type: "object", properties: { body: { type: "string" } } };
  const trailing = "x" + "<|eot_id|>".repeat(20_000);
  const leading = "<|eot_id|>".repeat(20_000) + "x";
  const started = Date.now();
  assert.deepEqual(repair({ body: trailing }, schema), { body: "x" });
  assert.deepEqual(repair({ body: leading }, schema), { body: "x" });
  assert.ok(Date.now() - started < 2000, "stacked edge tags must peel linearly");
});

// -------- matching wrapper pairs, ambiguous unions, null token, Responses-only schema repair --------

test("keeps a closing tag whose matching opening tag was not removed from the start", () => {
  const schema = {
    type: "object",
    properties: {
      body: { type: "string" },
      command: { type: "string" },
      stream: { type: "string" },
      unpaired: { type: "string" },
    },
  };
  assert.deepEqual(
    repair(
      {
        body: '<parameter name="timeout">30</parameter>',
        command: "cat file</parameter>",
        stream: "  indented body\n<value#a1><|eot_id|></value#a1>",
        unpaired: "<value#a1>kept</value#b2>",
      },
      schema
    ),
    {
      body: '<parameter name="timeout">30</parameter>',
      command: "cat file</parameter>",
      stream: "  indented body\n<value#a1><|eot_id|></value#a1>",
      unpaired: "kept</value#b2>",
    }
  );
  assert.deepEqual(repair({ body: "<parameter=timeout>30</parameter>" }), { body: "30" });
});

test("never turns a non-empty tag-only value into an empty string", () => {
  assert.deepEqual(repair({ path: "<parameter=name>" }), { path: "<parameter=name>" });
  assert.deepEqual(repair({ path: "<|eot_id|>" }), { path: "<|eot_id|>" });
  assert.deepEqual(repair({ path: "<value#a1></value#a1>" }), { path: "<value#a1></value#a1>" });
});

test("a typeless anyOf / oneOf branch leaves the value alone", () => {
  const schema = {
    type: "object",
    properties: {
      mode: { anyOf: [{ type: "array", items: { type: "string" } }, { const: "fast" }] },
      level: { oneOf: [{ type: "integer" }, { enum: [1, 2] }] },
      ref: { anyOf: [{ type: "array" }, { $ref: "#/$defs/mode" }] },
    },
  };
  assert.deepEqual(repair({ mode: "fast", level: "5", ref: "x" }, schema), {
    mode: "fast",
    level: "5",
    ref: "x",
  });
  const typed = {
    type: "object",
    properties: {
      tags: { anyOf: [{ type: "array", items: { type: "string" } }, { type: "null" }] },
    },
  };
  assert.deepEqual(repair({ tags: "a,b" }, typed), { tags: ["a", "b"] });
});

test("a typed field keeps its type when anyOf/oneOf branches only add constraints", () => {
  const schema = {
    type: "object",
    properties: {
      payload: { type: "object", anyOf: [{ required: ["a"] }, { required: ["b"] }] },
      rows: { type: "array", anyOf: [{ minItems: 1 }, { maxItems: 3 }] },
    },
  };
  assert.deepEqual(repair({ payload: '{"a":1}', rows: "a,b" }, schema), {
    payload: { a: 1 },
    rows: ["a", "b"],
  });
});

test("leaves the text null unchanged in an array-only field", () => {
  const schema = {
    type: "object",
    properties: { tags: { type: "array", items: { type: "string" } } },
  };
  assert.deepEqual(repair({ tags: "null" }, schema), { tags: "null" });
  assert.deepEqual(repair({ tags: " null " }, schema), { tags: " null " });
});

test("a number field keeps an integer above 2^53 as text", () => {
  const schema = { type: "object", properties: { count: { type: "number" } } };
  assert.deepEqual(repair({ count: "9007199254740993" }, schema), { count: "9007199254740993" });
  assert.deepEqual(repair({ count: "1.5e3" }, schema), { count: 1500 });
});

test("Responses streaming: the registered Claude Code Read shim does not apply to a flat read tool", () => {
  const toolSchemas = new Map<string, unknown>([
    [
      "read",
      {
        type: "object",
        properties: { file_path: { type: "string" }, limit: { type: "integer" } },
      },
    ],
  ]);
  const events = collectResponses(
    [
      responsesToolNameChunk("read"),
      responsesArgsChunk('{"file_path":"/tmp/a.ts","limit":"9999"}'),
      responsesFinishChunk(),
    ],
    toolSchemas
  );
  const expected = '{"file_path":"/tmp/a.ts","limit":9999}';
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, [expected]);
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, expected);
});

test("Responses transformer: the registered Claude Code Read shim does not apply to a flat read tool", async () => {
  const toolSchemas = new Map<string, unknown>([
    [
      "read",
      {
        type: "object",
        properties: { file_path: { type: "string" }, limit: { type: "integer" } },
      },
    ],
  ]);
  const events = await runTransformer(
    [
      responsesToolNameChunk("read"),
      responsesArgsChunk('{"file_path":"/tmp/a.ts","limit":"9999"}'),
      responsesFinishChunk(),
    ],
    { toolSchemas }
  );
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, '{"file_path":"/tmp/a.ts","limit":9999}');
});

test("Responses JSON replay: the registered Claude Code Read shim does not apply to a flat read tool", () => {
  const toolSchemas = new Map<string, unknown>([
    [
      "read",
      {
        type: "object",
        properties: { file_path: { type: "string" }, limit: { type: "integer" } },
      },
    ],
  ]);
  const sse = synthesizeResponsesSseFromObject(
    {
      id: "resp_read",
      object: "response",
      created_at: 1,
      model: "m",
      status: "completed",
      output: [
        {
          id: "fc_read",
          type: "function_call",
          call_id: "call_read",
          name: "read",
          arguments: '{"file_path":"/tmp/a.ts","limit":"9999"}',
        },
      ],
    },
    toolSchemas
  );
  const events = parseSse(sse);
  const done = events
    .filter((e) => e.event === "response.function_call_arguments.done")
    .map((e) => e.data.arguments);
  assert.deepEqual(done, ['{"file_path":"/tmp/a.ts","limit":9999}']);
});

test("Responses streaming: the registered submit_pr_review shim does not apply", () => {
  const raw = '{"functionalChanges":"oops","findings":[]}';
  const events = collectResponses([
    responsesToolNameChunk("submit_pr_review"),
    responsesArgsChunk(raw),
    responsesFinishChunk(),
  ]);
  const argDeltas = events
    .filter((e) => e.event === "response.function_call_arguments.delta")
    .map((e) => e.data.delta);
  assert.deepEqual(argDeltas, [raw]);
  const done = events.find((e) => e.event === "response.function_call_arguments.done");
  assert.equal(done?.data.arguments, raw);
});

test("non-streaming Claude response: parsed tool arguments go through the repair", () => {
  const schema = {
    type: "object",
    properties: {
      url: { type: "string" },
      max_results: { anyOf: [{ type: "integer" }, { type: "null" }] },
    },
  };
  const result = translateNonStreamingResponse(
    {
      id: "chatcmpl-claude-ns",
      object: "chat.completion",
      model: "m",
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: "",
            tool_calls: [
              {
                id: "call_1",
                type: "function",
                function: {
                  name: "webfetch",
                  arguments:
                    '{"url":"<value#abc>\\nhttps://example.com</value#abc>","max_results":"5"}',
                },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    null,
    new Map([["webfetch", schema]])
  ) as { content: Array<{ type?: string; input?: unknown }> };
  const toolUse = result.content.find((block) => block.type === "tool_use");
  assert.deepEqual(toolUse?.input, { url: "https://example.com", max_results: 5 });
});
