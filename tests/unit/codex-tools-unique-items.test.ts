import assert from "node:assert/strict";
import { test } from "node:test";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { coerceSchemaValueShapes } from "../../open-sse/translator/helpers/schemaValueShapes.ts";

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});

const stringArray = { type: "array", items: { type: "string" } };
const literalValues = {
  type: "object",
  default: { uniqueItems: true },
  enum: [{ uniqueItems: false }],
  examples: [{ uniqueItems: "uniqueItems" }],
};

const sourceParameters = {
  type: "object",
  required: ["uniqueItems"],
  properties: {
    uniqueItems: literalValues,
    nested: {
      type: "array",
      items: { anyOf: [{ ...stringArray, uniqueItems: true }, { $ref: "#/$defs/uniqueItems" }] },
    },
    contained: { type: "array", contains: { ...stringArray, uniqueItems: true } },
  },
  $defs: { uniqueItems: { ...stringArray, uniqueItems: false } },
  definitions: { uniqueItems: { ...stringArray, uniqueItems: true } },
};

const expectedParameters = {
  ...sourceParameters,
  properties: {
    uniqueItems: literalValues,
    nested: {
      type: "array",
      items: { anyOf: [stringArray, { $ref: "#/$defs/uniqueItems" }] },
    },
    contained: { type: "array", contains: stringArray },
  },
  $defs: { uniqueItems: stringArray },
  definitions: { uniqueItems: stringArray },
};

const nativeTool = {
  type: "function",
  name: "inspect",
  strict: false,
  parameters: sourceParameters,
};

const namespace = {
  type: "namespace",
  name: "mcp",
  tools: [{ ...nativeTool, name: "check" }],
};

for (const [model, placement] of [
  ["gpt-6.2-astra", "tools"],
  ["gpt-6.2-sol", "additional_tools"],
] as const) {
  test(`Codex removes uniqueItems from ${placement} on the wire for ${model}`, async (t) => {
    const snapshot = structuredClone(sourceParameters);
    const userMessage = { type: "message", role: "user", content: "Inspect the payload." };
    const tools = [{ ...nativeTool }, { ...namespace, tools: [{ ...namespace.tools[0] }] }];
    const outboundTool = { ...nativeTool, parameters: expectedParameters };
    const outboundNamespace = {
      ...namespace,
      tools: [{ ...outboundTool, name: "check" }],
    };
    // Include the Chat Completions wrapper on the top-level path.
    const body =
      placement === "tools"
        ? {
            model,
            input: [userMessage],
            tools: [{ type: "function", function: tools[0] }, tools[1]],
          }
        : {
            model,
            _nativeCodexPassthrough: true,
            input: [{ type: "additional_tools", tools }, userMessage],
          };
    let serialized: string | undefined;
    t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
      assert.equal(typeof init?.body, "string");
      serialized = init?.body as string;
      return new Response(null, { status: 200 });
    });

    const result = await new CodexExecutor().execute({
      model,
      body,
      credentials: { accessToken: "codex-token" },
      stream: true,
    });

    assert.ok("response" in result);
    assert.equal(result.response.status, 200);
    assert.ok(serialized);
    const outgoing = JSON.parse(serialized);
    const outgoingTools =
      placement === "tools"
        ? outgoing.tools
        : outgoing.input.find((item: { type: string }) => item.type === "additional_tools")?.tools;
    assert.deepEqual(outgoingTools, [outboundTool, outboundNamespace]);
    assert.deepEqual(sourceParameters, snapshot);
  });
}

test("shared schema shape coercion preserves uniqueItems by default", () => {
  assert.equal(coerceSchemaValueShapes(sourceParameters), sourceParameters);
});
