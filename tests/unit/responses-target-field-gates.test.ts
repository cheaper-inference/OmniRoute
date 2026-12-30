/**
 * A strict gateway refuses the nested `reasoning` object by name, or the object form of
 * `response_format.json_schema` by shape (its model wants a string). The field downgrade retries
 * once: without `reasoning`, or with the schema moved into the prompt and `json_object`.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { getParamFilterConfig, setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import {
  applyFieldDowngradeRecovery,
  reapplyStrippedFields,
} from "../../open-sse/executors/base/fieldDowngradeRecovery.ts";
import {
  detectRejectedTopLevelFields,
  findOffendingField,
} from "../../open-sse/config/providerFieldStrips.ts";

type Body = Record<string, unknown>;

test.after(() => resetDbInstance());

const REASONING_LOC = JSON.stringify({
  detail: [
    { type: "extra_forbidden", loc: ["body", "reasoning"], msg: "Extra inputs are not permitted" },
  ],
});
const REASONING_TEXT = JSON.stringify({
  error: {
    message: "Extra inputs are not permitted, field: 'reasoning'",
    type: "invalid_request_error",
  },
});
// The pydantic v1 gateway answer and its pydantic v2 twin.
const SCHEMA_SHAPE_V1 =
  '{"detail":[{"loc":["body","response_format","json_schema"],"msg":"str type expected","type":"type_error.str"}]}';
const SCHEMA_SHAPE_V2 =
  '{"detail":[{"type":"string_type","loc":["body","response_format","json_schema"],"msg":"Input should be a valid string"}]}';

const OBJECT_SCHEMA = {
  type: "json_schema",
  json_schema: {
    name: "answer",
    schema: { type: "object", properties: { a: { type: "string" } } },
  },
};

/** The retried request still asks for JSON and still carries the schema. */
function assertAsksForSchemaInPrompt(sent: Body, original: Body) {
  const { response_format: format, messages, ...rest } = sent;
  const { response_format: _format, messages: originalMessages, ...originalRest } = original;
  assert.deepEqual(rest, originalRest);
  assert.deepEqual(format, { type: "json_object" });
  const [system, ...others] = messages as Array<{ role: string; content: string }>;
  assert.equal(system.role, "system");
  assert.ok(system.content.includes(JSON.stringify(OBJECT_SCHEMA.json_schema.schema, null, 2)));
  assert.deepEqual(others, originalMessages);
}

async function recover(body: Body, firstBody: string, status = 400) {
  const sent: Body[] = [];
  const response = await applyFieldDowngradeRecovery({
    response: new Response(firstBody, { status }),
    url: "https://gateway.example/v1/chat/completions",
    provider: "openai-compatible-test",
    model: "m",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
    serializeBody: (value) => JSON.stringify(value),
    strippedFields: new Set<string>(),
    log: null,
  });
  return { response, sent };
}

test("a refusal that names the reasoning object in plain text is a known offending field", () => {
  for (const text of [
    REASONING_TEXT,
    "Unrecognized request argument supplied: reasoning",
    "Unsupported parameter: reasoning",
    "Unsupported parameter: 'reasoning'.",
    "reasoning: Extra inputs are not permitted",
    JSON.stringify({ error: { message: '"reasoning": Extra inputs are not permitted' } }),
  ]) {
    assert.equal(findOffendingField(text), "reasoning", text);
  }
});

test("a structured 400 for another field does not refuse the reasoning text it echoes", () => {
  const input = "reasoning: Extra inputs are not permitted";
  const detail = [{ type: "extra_forbidden", loc: ["body", "metadata"], msg: "x", input }];
  assert.equal(findOffendingField(JSON.stringify({ detail })), null);
});

test("reasoning near-misses are not refusals of the reasoning object", () => {
  assert.equal(findOffendingField("Unsupported parameter: reasoning_effort"), "reasoning_effort");
  for (const text of [
    "max_output_tokens is too small for reasoning",
    "Extra inputs are not permitted: reasoningx",
    "Extra inputs are not permitted: reasoning_summary",
    "Unsupported parameter: reasoning.effort",
    "messages.1.reasoning: Extra inputs are not permitted",
    "Unsupported parameter: reasoning models need max_completion_tokens",
    '"qwen3-coder" does not support reasoning',
    '{"detail":[{"type":"dict_type","loc":["body","reasoning"],"msg":"Input should be a valid dictionary"}]}',
  ]) {
    assert.equal(findOffendingField(text), null, text);
  }
});

test("only a string-type error on response_format.json_schema rewrites the request", async () => {
  assert.deepEqual(detectRejectedTopLevelFields(SCHEMA_SHAPE_V1), []);
  assert.deepEqual(detectRejectedTopLevelFields(SCHEMA_SHAPE_V2), []);
  for (const [type, loc] of [
    ["missing", ["body", "response_format", "json_schema"]],
    ["string_type", ["body", "response_format", "json_schema", "name"]],
    ["string_type", ["body", "metadata", "json_schema"]],
  ]) {
    const { sent } = await recover(
      { model: "m", messages: [], response_format: OBJECT_SCHEMA },
      JSON.stringify({ detail: [{ type, loc }] }),
      422
    );
    assert.equal(sent.length, 0, `${type} ${String(loc)}`);
  }
});

test("a rebuilt body gets the schema moved again, once", () => {
  const body: Body = {
    model: "m",
    messages: [{ role: "user", content: "hi" }],
    response_format: OBJECT_SCHEMA,
  };
  const original = structuredClone(body);
  const stripped = new Set(["response_format.json_schema"]);
  reapplyStrippedFields(body, stripped);
  reapplyStrippedFields(body, stripped);
  assertAsksForSchemaInPrompt(body, original);
});

test("a rebuilt body keeps the schema when response_format itself was refused too", () => {
  const body: Body = {
    model: "m",
    messages: [{ role: "user", content: "hi" }],
    response_format: OBJECT_SCHEMA,
  };
  reapplyStrippedFields(body, new Set(["response_format.json_schema", "response_format"]));
  assert.equal("response_format" in body, false);
  const [system] = body.messages as Array<{ role: string; content: string }>;
  assert.ok(system.content.includes(JSON.stringify(OBJECT_SCHEMA.json_schema.schema, null, 2)));
});

test("a plural refusal of several arguments still names reasoning", () => {
  assert.equal(
    findOffendingField("Unrecognized request arguments supplied: reasoning, foo"),
    "reasoning"
  );
});

test("a body without a schema to move, or in the Responses shape, is not retried", async () => {
  for (const body of [
    { model: "m", messages: [], response_format: { type: "json_schema", json_schema: {} } },
    {
      model: "m",
      input: "hi",
      text: { format: { type: "json_schema", name: "answer", schema: { type: "object" } } },
    },
  ]) {
    const before = structuredClone(body);
    const { response, sent } = await recover(body, SCHEMA_SHAPE_V1, 422);
    assert.equal(response.status, 422);
    assert.equal(sent.length, 0);
    assert.deepEqual(body, before);
  }
});

for (const [label, refusal, status] of [
  ["a 400 by message", REASONING_TEXT, 400],
  ["a 400 by pydantic loc", REASONING_LOC, 400],
  ["a 422 by pydantic loc", REASONING_LOC, 422],
] as const) {
  test(`reasoning refused as ${label}: one retry without it, every other field kept`, async () => {
    const body: Body = {
      model: "m",
      messages: [{ role: "user", content: "hi" }],
      reasoning: { effort: "low" },
      temperature: 0.2,
    };
    const { response, sent } = await recover(structuredClone(body), refusal, status);
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    const { reasoning: _reasoning, ...rest } = body;
    assert.deepEqual(sent[0], rest);
  });
}

for (const [label, refusal, status] of [
  ["v1 wording on a 422", SCHEMA_SHAPE_V1, 422],
  ["v2 wording on a 422", SCHEMA_SHAPE_V2, 422],
  ["v1 wording on a 400", SCHEMA_SHAPE_V1, 400],
] as const) {
  test(`object json_schema refused (${label}): one retry with the schema in the prompt`, async () => {
    const body: Body = {
      model: "m",
      messages: [{ role: "user", content: "hi" }],
      response_format: OBJECT_SCHEMA,
      temperature: 0.2,
    };
    const { response, sent } = await recover(structuredClone(body), refusal, status);
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    assertAsksForSchemaInPrompt(sent[0], body);
  });
}

test("a 422 that only says it in prose is returned untouched", async () => {
  const { response, sent } = await recover(
    { model: "m", messages: [], reasoning: { effort: "low" } },
    REASONING_TEXT,
    422
  );
  assert.equal(response.status, 422);
  assert.equal(sent.length, 0);
});

test("the retry fires only while the refused field is on the request", async () => {
  for (const refusal of [REASONING_TEXT, SCHEMA_SHAPE_V1]) {
    const { response, sent } = await recover({ model: "m", messages: [] }, refusal, 400);
    assert.equal(response.status, 400);
    assert.equal(sent.length, 0);
  }
});

// `openai-compatible-*` already sends json_object instead of json_schema, so the schema case uses a
// provider that passes it through.
for (const [field, value, refusal, status, provider] of [
  ["reasoning", { effort: "low" }, REASONING_TEXT, 400, "openai-compatible-strict"],
  ["response_format", OBJECT_SCHEMA, SCHEMA_SHAPE_V1, 422, "fireworks"],
] as const) {
  test(`end to end: ${field} changes for the retry only, the next request is sent whole`, async () => {
    const send = async () => {
      const bodies: Body[] = [];
      const input = { model: "m", messages: [{ role: "user", content: "hi" }], [field]: value };
      const asGiven = structuredClone(input);
      const original = globalThis.fetch;
      globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
        bodies.push(JSON.parse(String(init.body ?? "{}")));
        return new Response(bodies.length === 1 ? refusal : "{}", {
          status: bodies.length === 1 ? status : 200,
          headers: { "Content-Type": "application/json" },
        });
      }) as typeof globalThis.fetch;
      try {
        const { response } = await new DefaultExecutor(provider).execute({
          model: "m",
          body: input,
          stream: false,
          credentials: {
            apiKey: "synthetic-test-key",
            providerSpecificData: { baseUrl: "https://strict.example/v1" },
          },
        });
        assert.equal(response.status, 200);
        // A combo sends the same object to its next target.
        assert.deepEqual(input, asGiven);
      } finally {
        globalThis.fetch = original;
      }
      return bodies;
    };
    for (const bodies of [await send(), await send()]) {
      assert.equal(bodies.length, 2);
      assert.deepEqual(bodies[0][field], value);
      if (field === "reasoning") assert.equal(field in bodies[1], false);
      else assertAsksForSchemaInPrompt(bodies[1], bodies[0]);
    }
  });
}

// Auto-learn reads "Unsupported parameter" only. For any other wording the new rule still acts.
for (const [refusal, provider, calls, learned] of [
  ["Unsupported parameter: reasoning", "openai-compatible-learning", 4, ["reasoning"]],
  [REASONING_TEXT, "openai-compatible-not-learning", 6, undefined],
] as const) {
  test(`auto-learn on, three requests cost ${calls} upstream calls: ${refusal}`, async () => {
    setParamFilterConfig(provider, { block: [], allow: [], autoLearn: true });
    const bodies: Body[] = [];
    const original = globalThis.fetch;
    globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
      const body = JSON.parse(String(init.body));
      bodies.push(body);
      return "reasoning" in body
        ? new Response(refusal, { status: 400 })
        : new Response("{}", { status: 200 });
    }) as typeof globalThis.fetch;
    try {
      for (let request = 0; request < 3; request++) {
        const { response } = await new DefaultExecutor(provider).execute({
          model: "m",
          body: {
            model: "m",
            messages: [{ role: "user", content: "hi" }],
            reasoning: { effort: "low" },
          },
          stream: false,
          credentials: {
            apiKey: "synthetic-test-key",
            providerSpecificData: { baseUrl: "https://strict.example/v1" },
          },
        });
        assert.equal(response.status, 200);
      }
    } finally {
      globalThis.fetch = original;
    }
    assert.equal(bodies.length, calls);
    assert.deepEqual(getParamFilterConfig(provider)?.models?.m?.block, learned);
  });
}
