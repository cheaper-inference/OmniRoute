import assert from "node:assert/strict";
import test from "node:test";
import Ajv2020 from "ajv/dist/2020.js";
import {
  validateToolArguments,
  type OpenAIToolDef,
} from "../../open-sse/translator/webToolSchemas.ts";

function tool(name: string, parameters: unknown): OpenAIToolDef {
  return { type: "function", function: { name, parameters } };
}

const draft07 = "http://json-schema.org/draft-07/schema#";
const draft2019 = "https://json-schema.org/draft/2019-09/schema";
const draft2020 = "https://json-schema.org/draft/2020-12/schema";

test("web tool schemas validate under each supported declared dialect", () => {
  const cases = [
    {
      schema: {
        $schema: draft07,
        type: "object",
        properties: {
          args: { type: "array", items: [{ type: "string" }], additionalItems: false },
        },
        required: ["args"],
      },
      valid: { args: ["read"] },
      invalid: { args: ["read", "extra"] },
    },
    {
      schema: {
        $schema: draft2019,
        type: "object",
        dependentRequired: { label: ["path"] },
      },
      valid: { label: "file", path: "alpha.txt" },
      invalid: { label: "file" },
    },
    {
      schema: {
        $schema: draft2020,
        type: "object",
        properties: { args: { type: "array", prefixItems: [{ type: "integer" }], items: false } },
        required: ["args"],
      },
      valid: { args: [2] },
      invalid: { args: ["two"] },
    },
  ];
  for (const { schema, valid, invalid } of cases) {
    const tools = [tool("lookup", schema)];
    assert.equal(validateToolArguments(tools, "lookup", valid), true, schema.$schema);
    assert.equal(validateToolArguments(tools, "lookup", invalid), false, schema.$schema);
  }
});

test("undeclared dialects keep 2020-12 semantics and boolean schemas stay independent", () => {
  const tools = [
    tool("lookup", {
      type: "object",
      properties: { args: { type: "array", prefixItems: [{ type: "integer" }], items: false } },
      required: ["args"],
    }),
    tool("accept", true),
    tool("reject", false),
  ];
  assert.equal(validateToolArguments(tools, "lookup", { args: [2] }), true);
  assert.equal(validateToolArguments(tools, "lookup", { args: [2, 3] }), false);
  assert.equal(validateToolArguments(tools, "accept", {}), true);
  assert.equal(validateToolArguments(tools, "reject", {}), false);
  assert.equal(validateToolArguments(tools, "unknown", {}), false);
});

function selfReferencedTool(name: string, id: string, type: "string" | "integer") {
  return tool(name, {
    $id: id,
    $defs: { result: { type } },
    type: "object",
    properties: { result: { $ref: `${id}#/$defs/result` } },
    required: ["result"],
  });
}

test("two tools in one request can use the same schema ID and retain their own self references", () => {
  const id = "urn:omniroute:test:tool-schemas:same-request";
  const tools = [
    selfReferencedTool("read_label", id, "string"),
    selfReferencedTool("read_count", id, "integer"),
  ];
  assert.equal(validateToolArguments(tools, "read_label", { result: "alpha" }), true);
  assert.equal(validateToolArguments(tools, "read_count", { result: 2 }), true);
  assert.equal(validateToolArguments(tools, "read_label", { result: 2 }), false);
  assert.equal(validateToolArguments(tools, "read_count", { result: "alpha" }), false);
});

test("separately parsed requests can use the same schema ID and keep request-specific rules", async () => {
  const id = "urn:omniroute:test:tool-schemas:across-requests";
  const requests = [
    { tool: selfReferencedTool("lookup", id, "string"), valid: "alpha", invalid: 2 },
    { tool: selfReferencedTool("lookup", id, "integer"), valid: 2, invalid: "alpha" },
  ];
  const results = await Promise.all(
    requests.map(async ({ tool, valid, invalid }) => {
      const tools: unknown = JSON.parse(JSON.stringify([tool]));
      await Promise.resolve();
      return [
        validateToolArguments(tools, "lookup", { result: valid }),
        validateToolArguments(tools, "lookup", { result: invalid }),
      ];
    })
  );
  assert.deepEqual(results, [
    [true, false],
    [true, false],
  ]);
});

test("compiled tool validators never share a compiler between newly parsed tool arrays", (t) => {
  const originalCompile = Ajv2020.prototype.compile;
  const owners = new Set<Ajv2020>();
  const compile = t.mock.method(
    Ajv2020.prototype,
    "compile",
    function (this: Ajv2020, ...args: Parameters<typeof originalCompile>) {
      owners.add(this);
      return originalCompile.apply(this, args);
    }
  );
  const wireTools = JSON.stringify([tool("lookup", { type: "object" })]);
  for (let request = 0; request < 8; request++) {
    const tools: unknown = JSON.parse(wireTools);
    assert.equal(validateToolArguments(tools, "lookup", {}), true);
    assert.equal(validateToolArguments(tools, "lookup", {}), true);
    assert.equal(
      compile.mock.callCount(),
      request + 1,
      "same active tool array reuses its validator"
    );
  }
  assert.equal(owners.size, compile.mock.callCount());
});

test("unknown dialects and asynchronous schemas are rejected before compiler invocation", (t) => {
  const compile = t.mock.method(Ajv2020.prototype, "compile");
  const tools = [
    tool("unknown_dialect", { $schema: "urn:omniroute:test:unsupported-schema", type: "object" }),
    tool("async_contract", { $async: true, type: "object" }),
  ];
  assert.equal(validateToolArguments(tools, "unknown_dialect", {}), false);
  assert.equal(validateToolArguments(tools, "async_contract", {}), false);
  assert.equal(compile.mock.callCount(), 0);
});
