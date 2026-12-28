import test from "node:test";
import assert from "node:assert/strict";
import { v1betaGeminiGenerateSchema } from "../../src/shared/validation/schemas/gemini.ts";

// KEA-10846: /v1beta generateContent dropped responseMimeType + responseSchema.
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

test("KEA-10846: responseMimeType application/json + responseSchema become a json_schema response_format", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "What color is the sky?" }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: { color: { type: "STRING" } },
          required: ["color"],
        },
        maxOutputTokens: 40,
      },
    },
    "cheaperinference/gpt-5.4-nano",
    false
  ) as { response_format?: { type?: string; json_schema?: { schema?: Record<string, unknown> } } };
  assert.equal(out.response_format?.type, "json_schema");
  assert.deepEqual(out.response_format?.json_schema?.schema?.required, ["color"]);
});

test("KEA-10846: responseMimeType application/json alone becomes json_object", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "Reply in JSON." }] }],
      generationConfig: { responseMimeType: "application/json" },
    },
    "cheaperinference/gpt-5.4-nano",
    false
  ) as { response_format?: { type?: string } };
  assert.equal(out.response_format?.type, "json_object");
});

test("KEA-10846: validated Gemini schemas preserve nested constraints and nullability", () => {
  const body = v1betaGeminiGenerateSchema.parse({
    contents: [{ role: "user", parts: [{ text: "List colors." }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          colors: {
            type: "ARRAY",
            items: {
              type: "STRING",
              enum: ["Red", "Blue"],
              description: "A primary color",
              nullable: true,
            },
          },
        },
        required: ["colors"],
      },
    },
  });

  const out = convertGeminiToInternal(body, "cheaperinference/gpt-5.4-nano", false);
  assert.deepEqual(out.response_format, {
    type: "json_schema",
    json_schema: {
      name: "response",
      schema: {
        type: "object",
        properties: {
          colors: {
            type: "array",
            items: {
              anyOf: [
                { type: "string", enum: ["Red", "Blue"], description: "A primary color" },
                { type: "null" },
              ],
            },
          },
        },
        required: ["colors"],
      },
    },
  });
});

test("KEA-10846: the Gemini-only propertyOrdering keyword is not sent in the JSON Schema", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "What color is the sky?" }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: { color: { type: "STRING" }, hex: { type: "STRING" } },
          propertyOrdering: ["color", "hex"],
        },
      },
    },
    "cheaperinference/gpt-5.4-nano",
    false
  ) as { response_format?: { json_schema?: { schema?: Record<string, unknown> } } };
  const schema = out.response_format?.json_schema?.schema;
  assert.equal(schema?.type, "object");
  assert.equal("propertyOrdering" in (schema ?? {}), false);
});
