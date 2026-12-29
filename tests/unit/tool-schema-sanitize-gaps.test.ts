import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { XaiExecutor } from "../../open-sse/executors/xai.ts";
import { KimiExecutor } from "../../open-sse/executors/kimi.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { normalizeMoonshotRequest } from "../../open-sse/executors/moonshot.ts";
import { normalizeCodexTools } from "../../open-sse/executors/codex/tools.ts";
import {
  flattenOpenAIToolRootAnyOf,
  normalizeKimiToolSchemas,
  sanitizeOpenAITool,
} from "../../open-sse/services/toolSchemaSanitizer.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";

type Rec = Record<string, unknown>;

const isRec = (v: unknown): v is Rec => !!v && typeof v === "object" && !Array.isArray(v);

/** Visit every object inside a JSON value (schema nodes and plain data alike). */
function everyNode(value: unknown, visit: (node: Rec) => void): void {
  if (Array.isArray(value)) return value.forEach((v) => everyNode(v, visit));
  if (!isRec(value)) return;
  visit(value);
  for (const v of Object.values(value)) everyNode(v, visit);
}

const chatTool = (name: string, parameters: Rec) => ({
  type: "function",
  function: { name, description: `tool ${name}`, parameters },
});
const paramsOf = (tool: unknown): Rec =>
  ((tool as { function?: { parameters?: Rec }; parameters?: Rec }).function?.parameters ??
    (tool as { parameters?: Rec }).parameters) as Rec;

const ROOT_ONEOF: Rec = {
  oneOf: [
    { type: "object", properties: { path: { type: "string" } }, required: ["path"] },
    { type: "object", properties: { url: { type: "string" } }, required: ["url"] },
  ],
};
const ROOT_ANYOF: Rec = { anyOf: (ROOT_ONEOF.oneOf as unknown[]).slice() };

// ── xAI ─────────────────────────────────────────────────────────────────────────────
const xaiChat = (tools: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.3",
    { model: "grok-4.3", messages: [{ role: "user", content: "hi" }], tools },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
const xaiResponses = (tools: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.3",
    { model: "grok-4.3", input: [{ role: "user", content: "hi" }], tools },
    false,
    { apiKey: "synthetic", requestEndpointPath: "/v1/responses" }
  ) as Rec;

const xaiChatToResponses = (tools: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.6",
    { model: "grok-4.6", messages: [{ role: "user", content: "hi" }], tools },
    false,
    { apiKey: "synthetic" }
  ) as Rec;

const KEYWORD_SCHEMA = {
  type: "object",
  properties: {
    email: { type: "string", format: "email", pattern: "^.+@.+$" },
    model: { type: "string", enum: ["org/model-a", "org/model-b"] },
    mode: { type: "string", enum: ["fast", "slow"] },
    nested: {
      type: "array",
      items: { type: "object", properties: { id: { type: "string", pattern: "^a" } } },
    },
  },
  required: ["email"],
};

for (const [label, run] of [
  ["chat", xaiChat],
  ["responses", xaiResponses],
  ["chat converted to responses", xaiChatToResponses],
] as const) {
  test(`xAI ${label}: a root oneOf or anyOf tool schema is merged into one object`, () => {
    for (const root of [ROOT_ONEOF, ROOT_ANYOF]) {
      const out = run([chatTool("open", root)]);
      const params = paramsOf((out.tools as unknown[])[0]);
      assert.equal(params.type, "object");
      assert.equal("oneOf" in params, false);
      assert.equal("anyOf" in params, false);
      assert.deepEqual(Object.keys(params.properties as Rec).sort(), ["path", "url"]);
    }
  });
}

for (const [label, run] of [
  ["responses", xaiResponses],
  ["chat converted to responses", xaiChatToResponses],
] as const) {
  test(`xAI ${label}: pattern, format and slash enums are dropped, other enums stay`, () => {
    const out = run([chatTool("t", KEYWORD_SCHEMA)]);
    const params = paramsOf((out.tools as unknown[])[0]);
    everyNode(params, (node) => {
      assert.equal("pattern" in node, false, "pattern left in the schema");
      assert.equal("format" in node, false, "format left in the schema");
    });
    const props = params.properties as Record<string, Rec>;
    assert.equal("enum" in props.model, false);
    assert.equal(props.model.type, "string");
    assert.deepEqual(props.mode.enum, ["fast", "slow"]);
    assert.deepEqual(params.required, ["email"]);
  });
}

test("xAI chat completions keep pattern, format and slash enums (only the Responses validator is known to reject them)", () => {
  const out = xaiChat([chatTool("t", KEYWORD_SCHEMA)]);
  const props = paramsOf((out.tools as unknown[])[0]).properties as Record<string, Rec>;
  assert.equal(props.email.pattern, "^.+@.+$");
  assert.equal(props.email.format, "email");
  assert.deepEqual(props.model.enum, ["org/model-a", "org/model-b"]);
});

test("a property that is literally named pattern or format is not removed", () => {
  const out = xaiChat([
    chatTool("t", {
      type: "object",
      properties: { pattern: { type: "string" }, format: { type: "string" } },
    }),
  ]);
  const props = paramsOf((out.tools as unknown[])[0]).properties as Rec;
  assert.deepEqual(Object.keys(props).sort(), ["format", "pattern"]);
});

test("other OpenAI-compatible targets keep pattern, format, slash enums and root unions", () => {
  const schema = {
    type: "object",
    properties: {
      email: { type: "string", format: "email", pattern: "^.+@.+$" },
      model: { type: "string", enum: ["org/model-a"] },
    },
  };
  for (const provider of ["groq", "openai", "mistral"]) {
    const out = new DefaultExecutor(provider).transformRequest(
      "m",
      { model: "m", messages: [{ role: "user", content: "hi" }], tools: [chatTool("t", schema)] },
      false,
      { apiKey: "synthetic" }
    ) as Rec;
    const props = paramsOf((out.tools as unknown[])[0]).properties as Record<string, Rec>;
    assert.equal(props.email.pattern, "^.+@.+$", provider);
    assert.equal(props.email.format, "email", provider);
    assert.deepEqual(props.model.enum, ["org/model-a"], provider);
  }
});

// ── Kimi / Moonshot ─────────────────────────────────────────────────────────────────
const kimiSchema: Rec = {
  type: "object",
  properties: {
    mixed: { enum: ["auto", 1, true] },
    nullable: { type: ["string", "null"], description: "optional text" },
    multi: { type: ["string", "number"] },
    tuple: { type: "array", items: [{ type: "string" }, { type: "number" }] },
    tree: { $ref: "#/$defs/node" },
  },
  required: ["tree"],
  $defs: {
    node: {
      type: "object",
      properties: { name: { type: "string" }, child: { $ref: "#/$defs/node" } },
    },
  },
};

function assertKimiSafe(schema: unknown): void {
  everyNode(schema, (node) => {
    assert.equal(Array.isArray(node.type), false, "type array left");
    assert.equal("$ref" in node, false, "$ref left");
    assert.equal("$defs" in node, false, "$defs left");
    assert.equal(Array.isArray(node.items), false, "tuple items left");
    assert.equal("prefixItems" in node, false, "prefixItems left");
    if (Array.isArray(node.enum)) {
      const kinds = new Set(node.enum.map((v) => (v === null ? "null" : typeof v)));
      assert.equal(kinds.size <= 1, true, `mixed enum left: ${JSON.stringify(node.enum)}`);
    }
  });
}

const kimiChat = (tools: unknown[]) =>
  new KimiExecutor("kimi-coding").transformRequest(
    "kimi-k2.6",
    { model: "kimi-k2.6", messages: [{ role: "user", content: "hi" }], tools },
    false,
    { apiKey: "synthetic", providerSpecificData: { _omnirouteKimiTargetFormat: "openai" } }
  ) as Rec;
const moonshot = (tools: unknown[]) =>
  normalizeMoonshotRequest("kimi-k2.6", {
    model: "kimi-k2.6",
    messages: [{ role: "user", content: "hi" }],
    tools,
  }) as Rec;

for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: mixed enums, nullable type arrays, tuples and recursion are normalized`, () => {
    const out = run([chatTool("t", kimiSchema)]);
    const params = paramsOf((out.tools as unknown[])[0]);
    assertKimiSafe(params);
    const props = params.properties as Record<string, Rec>;
    assert.equal(props.nullable.type, "string");
    assert.equal(props.nullable.description, "optional text");
    assert.equal(props.tuple.type, "array");
    assert.deepEqual(props.tuple.items, { type: "string" });
    assert.equal(props.tree.type, "object");
    assert.equal(
      (props.tree.properties as Record<string, Rec>).name.type,
      "string",
      "the first level of the recursive schema is kept"
    );
    assert.deepEqual(params.required, ["tree"]);
  });
}

test("a union beside a parent type is left as it is (pinned by executor-kimi.test.ts)", () => {
  const schema = {
    type: "object",
    properties: { path: { type: "string", anyOf: [{ minLength: 1 }, { maxLength: 20 }] } },
  };
  const out = kimiChat([chatTool("t", schema)]);
  assert.deepEqual(paramsOf((out.tools as unknown[])[0]), schema);
});

test("a Kimi schema that is already valid is left as it was", () => {
  const valid = {
    type: "object",
    properties: { n: { type: "integer", minimum: 1 }, s: { type: "string", enum: ["a", "b"] } },
    required: ["n"],
  };
  const out = kimiChat([chatTool("t", valid)]);
  assert.deepEqual(paramsOf((out.tools as unknown[])[0]), valid);
});

// A schema where every definition points five times at the next one: the depth cap alone still allows
// 5^8 inlined copies. The total number of expansions is capped as well.
function fanOutSchema(width: number, levels: number): Rec {
  const defs: Record<string, Rec> = {};
  for (let i = 0; i < levels; i++) {
    const props: Record<string, Rec> = {};
    for (let w = 0; w < width; w++) props[`p${w}`] = { $ref: `#/$defs/d${i + 1}` };
    defs[`d${i}`] = { type: "object", properties: props };
  }
  defs[`d${levels}`] = { type: "string" };
  return { type: "object", properties: { root: { $ref: "#/$defs/d0" } }, $defs: defs };
}

for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: reference expansion is capped in total, not only in depth`, () => {
    const out = run([chatTool("t", fanOutSchema(5, 10))]);
    const params = paramsOf((out.tools as unknown[])[0]);
    const size = JSON.stringify(params).length;
    assert.ok(size < 150_000, `the expanded schema is ${size} bytes`);
    assertKimiSafe(params);
    const root = (params.properties as Record<string, Rec>).root;
    assert.equal(root.type, "object", "the first level is still expanded");
  });
}

test("a schema with a few shared references is expanded in full under the cap", () => {
  const schema: Rec = {
    type: "object",
    properties: {
      a: { $ref: "#/$defs/leaf" },
      b: { $ref: "#/$defs/leaf" },
      c: { type: "array", items: { $ref: "#/$defs/leaf" } },
    },
    $defs: { leaf: { type: "object", properties: { id: { type: "string" } } } },
  };
  const params = paramsOf((kimiChat([chatTool("t", schema)]).tools as unknown[])[0]);
  const props = params.properties as Record<string, Rec>;
  assert.equal((props.a.properties as Rec).id !== undefined, true);
  assert.equal((props.b.properties as Rec).id !== undefined, true);
  assert.equal(((props.c.items as Rec).properties as Rec).id !== undefined, true);
});

// Every local `$ref` of the output must still point at something that is in the output.
function danglingRefs(schema: Rec): string[] {
  const missing: string[] = [];
  const resolves = (ref: string): boolean => {
    let node: unknown = schema;
    for (const raw of ref.slice(2).split("/")) {
      const key = raw.replace(/~1/g, "/").replace(/~0/g, "~");
      if (!isRec(node) && !Array.isArray(node)) return false;
      node = (node as Rec)[key];
      if (node === undefined) return false;
    }
    return true;
  };
  everyNode(schema, (node) => {
    if (typeof node.$ref === "string" && node.$ref.startsWith("#/") && !resolves(node.$ref)) {
      missing.push(node.$ref);
    }
  });
  return missing;
}

for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: a reference that points inside a definition is inlined, not left dangling`, () => {
    const schema: Rec = {
      type: "object",
      properties: { id: { $ref: "#/$defs/shape/properties/id" } },
      $defs: {
        shape: { type: "object", properties: { id: { type: "string", description: "the id" } } },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    assert.deepEqual(danglingRefs(params), []);
    const id = (params.properties as Record<string, Rec>).id;
    assert.equal(id.type, "string");
    assert.equal(id.description, "the id");
  });

  test(`${label}: a definition that a remaining reference still needs is kept`, () => {
    const schema: Rec = {
      type: "object",
      properties: { v: { $ref: "#/$defs/anything" }, w: { $ref: "#/definitions/also" } },
      $defs: { anything: true, unused: { type: "string" } },
      definitions: { also: true },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    assert.deepEqual(danglingRefs(params), []);
    assert.equal((params.$defs as Rec).anything, true);
    assert.equal((params.definitions as Rec).also, true);
    assert.equal("unused" in (params.$defs as Rec), false, "a definition nothing needs is dropped");
  });
}

for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: an array enum value counts as an array, not an object`, () => {
    const schema: Rec = {
      type: "object",
      properties: { v: { enum: ["a", ["x", "y"], { k: 1 }] } },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    const v = (params.properties as Record<string, Rec>).v;
    assert.equal("enum" in v, false);
    assert.deepEqual(v.anyOf, [
      { type: "string", enum: ["a"] },
      { type: "array", enum: [["x", "y"]] },
      { type: "object", enum: [{ k: 1 }] },
    ]);
  });

  test(`${label}: a mixed enum beside a type array is split after the type split`, () => {
    const schema: Rec = {
      type: "object",
      properties: {
        v: { type: ["string", "number"], enum: ["a", 1, 2], description: "d" },
        w: { type: ["string", "number"], enum: ["a", true] },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    assertKimiSafe(params);
    const props = params.properties as Record<string, Rec>;
    assert.equal("enum" in props.v, false);
    assert.deepEqual(props.v.anyOf, [
      { type: "string", enum: ["a"] },
      { type: "number", enum: [1, 2] },
    ]);
    assert.equal(props.v.description, "d");
    // `true` is not a string or a number, so it could never validate and is dropped.
    assert.equal(props.w.type, "string");
    assert.deepEqual(props.w.enum, ["a"]);
    assert.equal("anyOf" in props.w, false);
  });
}

test("Kimi Coding over the Anthropic protocol normalizes input_schema the same way", () => {
  const out = new KimiExecutor("kimi-coding").transformRequest(
    "kimi-k2.6",
    {
      model: "kimi-k2.6",
      system: "synthetic",
      messages: [{ role: "user", content: "hi" }],
      tools: [{ name: "t", description: "d", input_schema: kimiSchema }],
    },
    false,
    { apiKey: "synthetic", providerSpecificData: { _omnirouteKimiTargetFormat: "claude" } }
  ) as Rec;
  const schema = (out.tools as Array<{ input_schema: Rec }>)[0].input_schema;
  assertKimiSafe(schema);
  assert.equal((schema.properties as Record<string, Rec>).nullable.type, "string");
});

test("the shared sanitizer for every other target does not touch these shapes", () => {
  const out = sanitizeOpenAITool(chatTool("t", kimiSchema)) as Rec;
  const props = paramsOf(out).properties as Record<string, Rec>;
  assert.deepEqual(props.nullable.type, ["string", "null"]);
  assert.deepEqual(props.mixed.enum, ["auto", 1, true]);
});

// ── OpenAI / Codex ──────────────────────────────────────────────────────────────────
const openaiSchema: Rec = {
  type: "object",
  properties: {
    labels: { type: "object", propertyNames: { type: "string", pattern: "^[a-z]+$" } },
    node: { allOf: [{ $ref: "#/$defs/node" }], description: "a node" },
  },
  $defs: {
    node: { type: "object", properties: { next: { allOf: [{ $ref: "#/$defs/node" }] } } },
  },
};

function assertOpenAiSafe(params: Rec): void {
  everyNode(params, (node) => {
    assert.equal("propertyNames" in node, false, "propertyNames left");
    if (Array.isArray(node.allOf)) assert.notEqual(node.allOf.length, 1, "singleton allOf left");
  });
  const props = params.properties as Record<string, Rec>;
  assert.equal(props.node.$ref, "#/$defs/node");
  assert.equal(props.node.description, "a node");
}

test("OpenAI chat target: propertyNames is dropped and a singleton allOf $ref becomes a $ref", () => {
  const out = new DefaultExecutor("openai").transformRequest(
    "gpt-4.1",
    {
      model: "gpt-4.1",
      messages: [{ role: "user", content: "hi" }],
      tools: [chatTool("t", openaiSchema)],
    },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
  assertOpenAiSafe(paramsOf((out.tools as unknown[])[0]));
});

test("Codex Responses tools: propertyNames is dropped and a singleton allOf $ref becomes a $ref", () => {
  const body: Rec = {
    input: [],
    tools: [
      { type: "function", name: "t", description: "d", parameters: structuredClone(openaiSchema) },
    ],
  };
  normalizeCodexTools(body);
  assertOpenAiSafe(paramsOf((body.tools as unknown[])[0]));
});

test("a singleton allOf $ref is not promoted over a $ref the node already has", () => {
  const schema: Rec = {
    type: "object",
    properties: { n: { $ref: "#/$defs/a", allOf: [{ $ref: "#/$defs/b" }] } },
    $defs: { a: { type: "object" }, b: { type: "object" } },
  };
  const out = new DefaultExecutor("openai").transformRequest(
    "gpt-4.1",
    {
      model: "gpt-4.1",
      messages: [{ role: "user", content: "hi" }],
      tools: [chatTool("t", schema)],
    },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
  const n = (paramsOf((out.tools as unknown[])[0]).properties as Record<string, Rec>).n;
  assert.equal(n.$ref, "#/$defs/a");
  assert.deepEqual(n.allOf, [{ $ref: "#/$defs/b" }]);

  const body: Rec = {
    input: [],
    tools: [{ type: "function", name: "t", description: "d", parameters: structuredClone(schema) }],
  };
  normalizeCodexTools(body);
  const codexN = (paramsOf((body.tools as unknown[])[0]).properties as Record<string, Rec>).n;
  assert.equal(codexN.$ref, "#/$defs/a");
  assert.deepEqual(codexN.allOf, [{ $ref: "#/$defs/b" }]);
});

test("an allOf with several entries is a real intersection and stays", () => {
  const out = new DefaultExecutor("openai").transformRequest(
    "gpt-4.1",
    {
      model: "gpt-4.1",
      messages: [{ role: "user", content: "hi" }],
      tools: [
        chatTool("t", {
          type: "object",
          properties: { v: { allOf: [{ type: "string" }, { minLength: 1 }] } },
        }),
      ],
    },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
  const props = paramsOf((out.tools as unknown[])[0]).properties as Record<string, Rec>;
  assert.equal((props.v.allOf as unknown[]).length, 2);
});

// ── Anthropic: duplicate tool names ─────────────────────────────────────────────────
for (const disableToolPrefix of [false, true]) {
  test(`Claude target: a duplicate tool name is sent once, the first wins (prefix ${disableToolPrefix ? "off" : "on"})`, () => {
    const out = openaiToClaudeRequest(
      "claude-sonnet-4-5",
      {
        model: "claude-sonnet-4-5",
        messages: [{ role: "user", content: "hi" }],
        ...(disableToolPrefix ? { _disableToolPrefix: true } : {}),
        tools: [
          chatTool("read_file", { type: "object", properties: { a: { type: "string" } } }),
          chatTool("write_file", { type: "object", properties: {} }),
          chatTool("read_file", { type: "object", properties: { b: { type: "string" } } }),
        ],
      },
      false
    ) as { tools: Array<{ name: string; input_schema: { properties: Rec } }> };
    const names = out.tools.map((t) => t.name.replace(/^proxy_/, ""));
    assert.deepEqual(names, ["read_file", "write_file"]);
    assert.deepEqual(Object.keys(out.tools[0].input_schema.properties), ["a"]);
  });
}

// ── `$ref` inlining does a bounded amount of work ───────────────────────────────────
// The budget tests count the work, they do not time it: `normalizeKimiToolSchemas` fills a counter
// with the nodes it visited and the bytes it measured while sizing targets. Time depends on the
// runner; the counts do not.
const newWork = () => ({ visited: 0, measured: 0 });
const hasRef = (value: unknown): boolean => JSON.stringify(value).includes('"$ref"');

/** `count` properties that each refer to `ref`, padded with text to about `bytes` of JSON. */
function refStorm(count: number, ref: string, bytes = 0): Rec {
  const properties: Record<string, Rec> = {};
  for (let i = 0; i < count; i++) properties[`r${i}`] = { $ref: ref };
  const schema: Rec = { type: "object", properties };
  schema.description = "x".repeat(Math.max(0, bytes - JSON.stringify(schema).length));
  return schema;
}

test("Kimi Coding: a 1 MB schema with 20,000 references to the root visits each node once and measures nothing", () => {
  const schema = refStorm(20_000, "#", 1_000_000);
  assert.ok(JSON.stringify(schema).length >= 1_000_000);
  const work = newWork();
  const out = normalizeKimiToolSchemas([chatTool("t", schema)], work) as unknown[];
  assert.equal(work.measured, 0, "a reference to the root is cut before any target is measured");
  assert.ok(work.visited <= 20_010, `${work.visited} nodes visited`);
  const params = paramsOf(out[0]);
  assert.equal(hasRef(params), false, "every reference to the root is cut to a bare type");
  assert.deepEqual((params.properties as Rec).r0, { type: "object" });
});

test("Kimi Coding: many references to one huge definition measure it up to the cap once and are all cut", () => {
  const schema = refStorm(5_000, "#/$defs/big");
  const padding = "x".repeat(1_000_000);
  schema.$defs = { big: { type: "object", description: padding } };
  const work = newWork();
  const out = normalizeKimiToolSchemas([chatTool("t", schema)], work) as unknown[];
  // The target is 1 MB; the count stops at the 100,000 bytes of room, and it is not repeated per reference.
  assert.ok(work.measured > 0, "the counter saw the sizing");
  assert.ok(work.measured <= 100_001, `${work.measured} bytes measured`);
  assert.ok(work.visited <= 5_010, `${work.visited} nodes visited`);
  const params = paramsOf(out[0]);
  assert.equal(hasRef(params), false);
  assert.equal(
    JSON.stringify(params).includes(padding),
    false,
    "the huge definition is not copied"
  );
});

test("references to the root or to a place outside the definitions are not expanded", () => {
  const schema: Rec = {
    type: "object",
    properties: {
      self: { $ref: "#", description: "the whole schema" },
      a: { type: "string", description: "text" },
      b: { $ref: "#/properties/a" },
    },
  };
  const params = paramsOf((kimiChat([chatTool("t", schema)]).tools as unknown[])[0]);
  const props = params.properties as Record<string, Rec>;
  assert.deepEqual(props.self, { type: "object", description: "the whole schema" });
  assert.deepEqual(props.b, { type: "string" });
  assert.equal(hasRef(params), false);
});

test("Kimi Coding: a schema over the visited-node budget is returned unexpanded", () => {
  const properties: Record<string, Rec> = { ref: { $ref: "#/$defs/leaf" } };
  for (let i = 0; i < 60_000; i++) properties[`p${i}`] = { type: "string" };
  const schema: Rec = {
    type: "object",
    properties,
    $defs: { leaf: { type: "object", properties: { id: { type: "string" } } } },
  };
  const work = newWork();
  const out = normalizeKimiToolSchemas([chatTool("t", schema)], work) as unknown[];
  assert.equal(work.visited, 50_000, "the work stops at the per-schema node budget");
  const params = paramsOf(out[0]);
  assert.deepEqual((params.properties as Rec).ref, { $ref: "#/$defs/leaf" });
  assert.ok((params.$defs as Rec).leaf, "the definition stays with the reference");
});

test("Moonshot: the visited-node budget is shared by all the tools of a request", () => {
  // Enough tools to use up the nodes after the shared expansion total has run out.
  const tools = Array.from({ length: 14 }, (_, i) => {
    const schema = refStorm(5_000, "#/$defs/leaf");
    schema.$defs = { leaf: { type: "object", properties: { id: { type: "string" } } } };
    return chatTool(`t${i}`, schema);
  });
  const work = newWork();
  normalizeKimiToolSchemas(tools, work);
  assert.equal(work.visited, 100_000, "the work of all 14 tools stops at the request node budget");
  const out = moonshot(tools);
  const outTools = out.tools as unknown[];
  assert.equal(hasRef(paramsOf(outTools[0])), false, "the first tool is expanded");
  assert.equal(hasRef(paramsOf(outTools[13])), true, "a tool after the budget ran out is not");
});

// ── The size work of `$ref` inlining is keyed by the target and bounded ───────────
// The size count stops once it passes what is left of the 100,000-byte expansion cap, and the bytes of
// every target it measures, refused or not, count against 200,000 per schema.
test("Kimi Coding: a large definition with a reference to each of many nested levels is measured a bounded number of times", () => {
  const levels = 40;
  const level = (i: number): Rec => ({
    type: "object",
    description: "x".repeat(10_000),
    properties: i + 1 < levels ? { next: level(i + 1) } : {},
  });
  const properties: Record<string, Rec> = {};
  let pointer = "#/$defs/big";
  for (let i = 0; i < levels; i++) {
    properties[`r${i}`] = { $ref: pointer };
    pointer += "/properties/next";
  }
  const schema: Rec = { type: "object", properties, $defs: { big: level(0) } };
  const work = newWork();
  const out = normalizeKimiToolSchemas([chatTool("t", schema)], work) as unknown[];
  // Each level is 10 kB deeper than the next: sizing every one in full would count about 8 MB.
  assert.ok(work.measured > 0, "the counter saw the sizing");
  assert.ok(work.measured <= 210_000, `${work.measured} bytes measured`);
  assert.ok(work.visited < 1_000, `${work.visited} nodes visited`);
  const params = paramsOf(out[0]);
  assert.equal(hasRef(params), false, "every reference is expanded or cut to a bare type");
  assert.deepEqual((params.properties as Rec).r39, { type: "object" }, "refused after the cap");
});

test("Kimi Coding: the measured and the expanded bytes are shared by all the tools of a request", () => {
  // About 9 kB per tool: a 500-key object inside 40 nested targets, and a reference to each of them.
  const levels = 40;
  const schemaOf = (): Rec => {
    const data = Object.fromEntries(Array.from({ length: 500 }, (_, i) => [`k${i}`, 0]));
    let big: Rec = { type: "object", default: data };
    for (let i = 1; i < levels; i++) big = { n: big };
    const properties: Record<string, Rec> = {};
    for (let i = 0; i < levels; i++) properties[`r${i}`] = { $ref: `#/$defs/b${"/n".repeat(i)}` };
    return { type: "object", properties, $defs: { b: big } };
  };
  const alone = newWork();
  const [single] = normalizeKimiToolSchemas([chatTool("t", schemaOf())], alone) as unknown[];
  assert.ok(alone.measured > 50_000 && alone.measured <= 200_500, `${alone.measured} for one tool`);

  const tools = Array.from({ length: 100 }, (_, i) => chatTool(`t${i}`, schemaOf()));
  const work = newWork();
  const out = normalizeKimiToolSchemas(tools, work) as unknown[];
  // Four times the per-schema totals. The object that crosses a total is charged for its 500 keys.
  assert.ok(work.measured <= 800_500, `${work.measured} bytes measured for 100 tools`);
  const grown = JSON.stringify(out).length - JSON.stringify(tools).length;
  assert.ok(grown <= 400_000, `the tools grew by ${grown} characters`);
  assert.deepEqual(paramsOf(out[0]), paramsOf(single), "the first tool is expanded as if alone");
  const last = paramsOf(out[99]);
  assert.equal(hasRef(last), false, "a tool after the totals ran out keeps no reference");
  assert.deepEqual((last.properties as Rec).r0, { type: "object" }, "it is cut to a bare type");
});

test("Kimi Coding: many names for one target are measured once", () => {
  const shared: Rec = { type: "object", description: "x".repeat(90_000) };
  const defs: Record<string, Rec> = {};
  const properties: Record<string, Rec> = {};
  for (let i = 0; i < 500; i++) {
    defs[`d${i}`] = shared;
    properties[`r${i}`] = { $ref: `#/$defs/d${i}` };
  }
  const work = newWork();
  const out = normalizeKimiToolSchemas(
    [chatTool("t", { type: "object", properties, $defs: defs })],
    work
  ) as unknown[];
  assert.ok(work.measured > 80_000, "the target was sized");
  assert.ok(work.measured <= 100_001, `${work.measured} bytes measured`);
  const props = paramsOf(out[0]).properties as Record<string, Rec>;
  assert.equal(
    props.r0.description,
    "x".repeat(90_000),
    "the first reference fits and is expanded"
  );
  assert.deepEqual(props.r499, { type: "object" }, "the others do not fit in what is left");
});

test("Kimi Coding: a reference spells an array index only as 0 or a number without leading zeros", () => {
  const list = [{ type: "string" }, { type: "number", description: "x".repeat(60_000) }];
  const spellings = ["+1", "01", "001", "1.0", "1e0", "1.", "0x1", "0b1", "0o1", " 1", "1 ", "+01"];
  for (let k = 2; k < 600; k++) spellings.push("0".repeat(k) + "1");
  const properties: Record<string, Rec> = {
    zero: { $ref: "#/$defs/list/0" },
    one: { $ref: "#/$defs/list/1" },
  };
  spellings.forEach((spelling, i) => {
    properties[`s${i}`] = { $ref: `#/$defs/list/${spelling}` };
  });
  const work = newWork();
  const out = normalizeKimiToolSchemas(
    [chatTool("t", { type: "object", properties, $defs: { list } })],
    work
  ) as unknown[];
  const props = paramsOf(out[0]).properties as Record<string, Rec>;
  assert.deepEqual(props.zero, { type: "string" });
  assert.equal(props.one.type, "number", "the canonical spelling resolves");
  spellings.forEach((spelling, i) => {
    assert.deepEqual(props[`s${i}`], { $ref: `#/$defs/list/${spelling}` }, `spelling ${i} stays`);
  });
  // Only the two canonical references are sized (one of them is 60 kB); a spelling that Number() reads
  // as 1 used to be sized again in full, once per spelling.
  assert.ok(work.measured <= 100_001, `${work.measured} bytes measured`);
});

// ── A `$ref` with siblings keeps the constraints of both ──────────────────────────
for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: a reference with sibling properties and required keeps both sets`, () => {
    const schema: Rec = {
      type: "object",
      properties: {
        item: { $ref: "#/$defs/base", properties: { b: { type: "number" } }, required: ["b"] },
      },
      $defs: {
        base: { type: "object", properties: { a: { type: "string" } }, required: ["a"] },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    const item = (params.properties as Record<string, Rec>).item;
    assert.deepEqual(item.properties, { a: { type: "string" }, b: { type: "number" } });
    assert.deepEqual(item.required, ["a", "b"]);
  });

  test(`${label}: a property both sides define keeps the constraints of both`, () => {
    const schema: Rec = {
      type: "object",
      properties: {
        item: { $ref: "#/$defs/base", properties: { a: { minLength: 2 } }, required: ["a"] },
      },
      $defs: {
        base: { type: "object", properties: { a: { type: "string" } }, required: ["a"] },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    const item = (params.properties as Record<string, Rec>).item;
    assert.deepEqual((item.properties as Rec).a, { allOf: [{ type: "string" }, { minLength: 2 }] });
    assert.deepEqual(item.required, ["a"]);
  });
}

// ── A type array beside a union keeps both ───────────────────────────────────────
for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: a type array beside an anyOf keeps the type restriction and the anyOf`, () => {
    const schema: Rec = {
      type: "object",
      properties: {
        v: {
          type: ["string", "number"],
          anyOf: [{ minLength: 1 }, { minimum: 0 }],
          description: "d",
        },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    assertKimiSafe(params);
    const v = (params.properties as Record<string, Rec>).v;
    assert.equal("type" in v, false);
    assert.deepEqual(v.anyOf, [{ minLength: 1 }, { minimum: 0 }]);
    assert.deepEqual(v.allOf, [{ anyOf: [{ type: "string" }, { type: "number" }] }]);
    assert.equal(v.description, "d");
  });
}

// ── A scalar type filters the values of a mixed enum ────────────────────────────
for (const [label, run] of [
  ["Kimi Coding", kimiChat],
  ["Moonshot", moonshot],
] as const) {
  test(`${label}: a scalar type filters the values of a mixed enum`, () => {
    const schema: Rec = {
      type: "object",
      properties: {
        s: { type: "string", enum: ["auto", 1] },
        n: { type: "number", enum: [1, 2.5, "x"] },
      },
    };
    const params = paramsOf((run([chatTool("t", schema)]).tools as unknown[])[0]);
    assertKimiSafe(params);
    const props = params.properties as Record<string, Rec>;
    assert.equal(props.s.type, "string");
    assert.deepEqual(props.s.enum, ["auto"]);
    assert.equal("anyOf" in props.s, false);
    assert.equal(props.n.type, "number");
    assert.deepEqual(props.n.enum, [1, 2.5]);
  });
}

// ── Anthropic: two tools that share a translated name ───────────────────────────────
const claudeWireName = (name: string) =>
  `proxy_${name.replace(/[^a-zA-Z0-9_-]/g, "_")}_${createHash("sha256").update(name).digest("hex").slice(0, 12)}`;

test("Claude target: two different tools with one translated name are refused, not merged", () => {
  const spaced = "read file";
  // A client-chosen name that is exactly what `read file` becomes on the wire.
  const lookalike = claudeWireName(spaced).slice("proxy_".length);
  assert.throws(
    () =>
      openaiToClaudeRequest(
        "claude-sonnet-4-5",
        {
          model: "claude-sonnet-4-5",
          messages: [{ role: "user", content: "hi" }],
          tools: [
            chatTool(spaced, { type: "object", properties: { a: { type: "string" } } }),
            chatTool(lookalike, { type: "object", properties: { b: { type: "string" } } }),
          ],
        },
        false
      ),
    (error: unknown) =>
      (error as { statusCode?: number }).statusCode === 400 &&
      /same name/.test((error as Error).message)
  );
});

// ── Every enumeration and recursion over a client schema is bounded ────────────────
// A wide object under a key that `$ref` inlining does not enter is still enumerated while a target is
// sized. Every key enumerated is charged, so the counter tells it from a narrow one.
for (const key of ["default", "examples", "const"]) {
  test(`Kimi Coding: a wide object under \`${key}\` is charged to the counter in full, not by the room`, () => {
    const measure = (width: number) => {
      const data = Object.fromEntries(Array.from({ length: width }, (_, i) => [`k${i}`, 0]));
      let big: Rec = { type: "object", [key]: key === "examples" ? [data] : data };
      const properties: Record<string, Rec> = {};
      for (let i = 19; i >= 0; i--) {
        properties[`r${i}`] = { $ref: `#/$defs/big${"/properties/next".repeat(i)}` };
        if (i > 0) big = { type: "object", properties: { next: big } };
      }
      const work = newWork();
      const schema = { type: "object", properties, $defs: { big } };
      normalizeKimiToolSchemas([chatTool("t", schema)], work);
      return work.measured;
    };
    assert.ok(measure(2) < 10_000, "the narrow control");
    // 20 targets hold the object. Charged in full, the first listing uses up the per-schema total and the
    // others are refused unmeasured; charged by the room only, the total lasts for a second listing.
    const wide = measure(300_000);
    assert.ok(wide >= 300_000, `${wide} charged for 300,000 keys`);
    assert.ok(wide <= 400_001, `${wide} charged: the keys were enumerated more than once`);
  });
}

/** `levels` object schemas around a reference to `#/$defs/leaf`. */
function refBelow(levels: number): Rec {
  let node: Rec = { $ref: "#/$defs/leaf" };
  for (let i = 0; i < levels; i++) node = { type: "object", properties: { n: node } };
  return node;
}
const childAt = (node: Rec, levels: number): Rec => {
  for (let i = 0; i < levels; i++) node = (node.properties as Record<string, Rec>).n;
  return node;
};

test("Kimi Coding: a very deep schema does not overflow the stack", () => {
  let arrays: unknown = [{ $ref: "#/$defs/leaf" }];
  for (let i = 0; i < 20_000; i++) arrays = [arrays];
  const schema: Rec = {
    type: "object",
    properties: { deep: refBelow(20_000) },
    anyOf: arrays,
    $defs: { leaf: { type: "string" } },
  };
  const out = normalizeKimiToolSchemas([chatTool("t", schema)]) as unknown[];
  assert.ok((paramsOf(out[0]).$defs as Rec).leaf, "the deep references keep their definition");
});

test("Kimi Coding: references are inlined as deep as the schema walk goes; a deeper one stays with its definition", () => {
  const schema: Rec = {
    type: "object",
    // The reference sits at schema level 32 (the last level the walk visits) or at level 33.
    properties: { near: refBelow(31), far: refBelow(32) },
    $defs: { leaf: { type: "string" } },
  };
  const out = normalizeKimiToolSchemas([chatTool("t", schema)]) as unknown[];
  const params = paramsOf(out[0]);
  const props = params.properties as Record<string, Rec>;
  assert.deepEqual(childAt(props.near, 31), { type: "string" });
  assert.deepEqual(childAt(props.far, 32), { $ref: "#/$defs/leaf" });
  assert.deepEqual(params.$defs, { leaf: { type: "string" } });
});

test("Kimi Coding: a referenced definition named __proto__ is kept, also when it refers to itself", () => {
  // JSON.parse, as for a request body: `__proto__` is then an ordinary own key. The reference sits
  // under `default`, so it stays and its definition must stay too.
  const definitionsOf = (definition: string) => {
    const schema = JSON.parse(
      `{"type":"object","properties":{"a":{"type":"object","default":{"$ref":"#/$defs/__proto__"}}},` +
        `"$defs":{"__proto__":${definition}}}`
    ) as Rec;
    const out = normalizeKimiToolSchemas([chatTool("t", schema)]) as unknown[];
    return Object.keys(paramsOf(out[0]).$defs as Rec);
  };
  assert.deepEqual(definitionsOf(`{"type":"string"}`), ["__proto__"]);
  assert.deepEqual(definitionsOf(`{"default":{"$ref":"#/$defs/__proto__"}}`), ["__proto__"]);
});

/** Elements walked by array spreads, `for…of` and `includes`: a copy or a scan per item shows as n². */
function arrayWork(run: () => void): number {
  const { includes, [Symbol.iterator]: iterate } = Array.prototype;
  let walked = 0;
  Array.prototype.includes = function (this: unknown[], value: unknown, from?: number) {
    walked += this.length;
    return includes.call(this, value, from);
  };
  Array.prototype[Symbol.iterator] = function (this: unknown[]) {
    walked += this.length;
    return iterate.call(this);
  };
  try {
    run();
  } finally {
    Object.assign(Array.prototype, { includes, [Symbol.iterator]: iterate });
  }
  return walked;
}

const manyNames = Array.from({ length: 5_000 }, (_, i) => `k${i}`);

for (const [label, type] of [
  ["a long mixed enum is grouped by type in one pass", undefined],
  ["a long type list beside a mixed enum is not scanned per value", [...manyNames, "string"]],
] as const) {
  test(`Kimi Coding: ${label}`, () => {
    const a = { ...(type && { type }), enum: [...manyNames, 1] };
    const walked = arrayWork(() => {
      normalizeKimiToolSchemas([chatTool("t", { type: "object", properties: { a } })]);
    });
    assert.ok(walked < 100_000, `${walked} array elements walked for 5,000 values`);
  });
}

test("long required lists of anyOf branches are intersected without a scan per name", () => {
  const properties = Object.fromEntries(manyNames.map((name) => [name, {}]));
  const anyOf = [manyNames, [...manyNames].reverse()].map((required) => ({
    type: "object",
    properties,
    required,
  }));
  let out: unknown[] = [];
  const walked = arrayWork(() => {
    out = flattenOpenAIToolRootAnyOf([chatTool("t", { anyOf })]) as unknown[];
  });
  assert.ok(walked < 100_000, `${walked} array elements walked for 5,000 names`);
  assert.deepEqual(paramsOf(out[0]).required, manyNames);
});

test("many anyOf branches are merged into one properties object, the first definition wins", () => {
  const anyOf = manyNames.map((name, i) => ({
    type: "object",
    properties: { [name]: { type: "string" }, shared: { description: `branch ${i}` } },
  }));
  const root = { type: "object", properties: { own: { type: "number" } }, anyOf };
  // The merge asks its target whether it has each name. A copy per branch asks 5,000 objects.
  const { hasOwnProperty } = Object.prototype;
  const asked = new Set<unknown>();
  Object.prototype.hasOwnProperty = function (this: unknown, name: PropertyKey) {
    if (name === "shared") asked.add(this);
    return hasOwnProperty.call(this, name);
  };
  let out: unknown[] = [];
  try {
    out = flattenOpenAIToolRootAnyOf([chatTool("t", root)]) as unknown[];
  } finally {
    Object.prototype.hasOwnProperty = hasOwnProperty;
  }
  assert.equal(asked.size, 1, "one properties object for all the branches");
  const props = paramsOf(out[0]).properties as Record<string, Rec>;
  assert.deepEqual(Object.keys(props), ["own", "k0", "shared", ...manyNames.slice(1)]);
  assert.deepEqual(props.shared, { description: "branch 0" });
  assert.deepEqual(Object.keys(root.properties), ["own"], "the input is not changed");
});

test("Kimi Coding: an object that contains itself is searched once, not for ever", () => {
  // Not from JSON.parse: a caller that built its schema in code can share or close a loop.
  const loop: Rec = { type: "object", properties: {} };
  (loop.properties as Rec).self = loop;
  const out = normalizeKimiToolSchemas([chatTool("t", loop)]) as unknown[];
  assert.equal(paramsOf(out[0]).type, "object");
});

test("Kimi Coding: a cut reference does not copy a long `type` of its target", () => {
  const schema = { ...refStorm(1_000, "#"), type: "x".repeat(10_000) };
  const out = normalizeKimiToolSchemas([chatTool("t", schema)]) as unknown[];
  assert.deepEqual((paramsOf(out[0]).properties as Rec).r0, { type: "object" });
  const length = JSON.stringify(out).length;
  assert.ok(length < 100_000, `${length} characters out of about 30,000 in`);
});
