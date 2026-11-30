// A combo of Gemini/Antigravity targets answered HTTP 500
// "Request translation failed: Maximum call stack size exceeded" on EVERY target,
// before any provider call, for a ~22 KB request body.
//
// Cause: a deeply nested JSON Schema (no `$ref` needed) is deep-copied by
// geminiHelper.cloneSchemaValue(), which recurses once per nesting level with no bound.
// The `$ref` expansion budget only meters nodes produced by reference expansion, so a
// plain nested schema is never depth-checked: past roughly a thousand levels V8 raises
// RangeError, chatCore's translation catch turns it into a 500, and the combo burns every
// target on the same body. The client gets a server error for its own request shape.
//
// The guard has to run BEFORE the clone and cover plain nesting, so the failure is the
// designed 400 `Schema exceeds the configured nesting depth` instead of a 500.
import assert from "node:assert/strict";
import test from "node:test";

import { translateRequest } from "../../../open-sse/translator/index.ts";
import { SchemaPreparationError } from "../../../open-sse/utils/schemaErrors.ts";

/** Deep but TINY: ~6 bytes per level, so 4 000 levels is a ~24 KB request body. */
function nestedSchema(depth: number): unknown {
  let node: unknown = { type: "string" };
  for (let i = 0; i < depth; i++) node = { a: node };
  return node;
}

function bodyWithSchema(schema: unknown) {
  return {
    model: "media-combo",
    stream: false,
    messages: [{ role: "user", content: "Describe this reference." }],
    response_format: {
      type: "json_schema",
      json_schema: { name: "hub_media", strict: false, schema },
    },
  };
}

test("a deeply nested response schema is rejected as a client error, not a stack overflow", () => {
  const body = bodyWithSchema(nestedSchema(4000));
  assert.ok(
    JSON.stringify(body).length < 32 * 1024,
    "the repro body must stay around the reported size"
  );

  for (const targetFormat of ["gemini", "antigravity"]) {
    assert.throws(
      () =>
        translateRequest(
          "openai",
          targetFormat,
          "gemini-2.5-flash",
          body,
          false,
          null,
          targetFormat
        ),
      (error: unknown) => {
        assert.ok(
          !(error instanceof RangeError) && !/Maximum call stack size exceeded/.test(String(error)),
          `${targetFormat}: deep nesting must not overflow the stack`
        );
        assert.ok(
          error instanceof SchemaPreparationError,
          `${targetFormat}: expected SchemaPreparationError`
        );
        assert.equal(error.code, "schema_depth");
        assert.equal(error.statusCode, 400);
        return true;
      }
    );
  }
});

test("a deeply nested tool parameter schema is rejected the same way", () => {
  const body = {
    model: "media-combo",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
    tools: [
      {
        type: "function",
        function: {
          name: "deep_tool",
          description: "deeply nested parameters",
          parameters: { type: "object", properties: { p: nestedSchema(4000) } },
        },
      },
    ],
  };

  assert.throws(
    () => translateRequest("openai", "gemini", "gemini-2.5-flash", body, false, null, "gemini"),
    (error: unknown) => error instanceof SchemaPreparationError && error.code === "schema_depth"
  );
});

test("an ordinary response schema still translates untouched", () => {
  const schema = {
    type: "object",
    properties: {
      speech: { type: "boolean" },
      segments: {
        type: "array",
        items: {
          type: "object",
          properties: { start: { type: "number" }, text: { type: "string" } },
        },
      },
    },
  };

  const translated = translateRequest(
    "openai",
    "gemini",
    "gemini-2.5-flash",
    bodyWithSchema(schema),
    false,
    null,
    "gemini"
  ) as {
    generationConfig?: { responseSchema?: unknown };
  };
  const responseSchema = translated.generationConfig?.responseSchema as
    | {
        properties?: Record<
          string,
          { type?: string; items?: { properties?: { text?: { type?: string } } } }
        >;
      }
    | undefined;
  assert.equal(responseSchema?.properties?.speech?.type, "boolean");
  assert.equal(responseSchema?.properties?.segments?.items?.properties?.text?.type, "string");
});
