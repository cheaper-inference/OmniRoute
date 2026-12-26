// /v1beta/models/{m}:generateContent kept only three generationConfig fields, so JSON mode
// (`responseMimeType: "application/json"` + `responseJsonSchema` or `responseSchema`), the way
// gemini-cli asks for structured output, reached the model as free text.
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

const MODEL = "gemini/gemini-2.5-flash";
const SCHEMA = {
  type: "object",
  properties: { verdict: { type: "string" } },
  required: ["verdict"],
};
const contents = [{ role: "user", parts: [{ text: "go" }] }];

function convert(body: Record<string, unknown>) {
  return convertGeminiToInternal({ contents, ...body } as never, MODEL, false) as {
    tools?: unknown[];
    response_format?: unknown;
  };
}

for (const field of ["responseJsonSchema", "responseSchema"]) {
  test(`${field} with application/json becomes a json_schema response_format`, () => {
    const result = convert({
      generationConfig: { responseMimeType: "application/json", [field]: SCHEMA },
    });
    assert.deepEqual(result.response_format, {
      type: "json_schema",
      json_schema: { name: "response", schema: SCHEMA },
    });
  });
}

test("application/json without a schema becomes json_object", () => {
  const result = convert({ generationConfig: { responseMimeType: "application/json" } });
  assert.deepEqual(result.response_format, { type: "json_object" });
});

test("a schema without the JSON mime type adds no response_format", () => {
  assert.equal(
    convert({ generationConfig: { responseMimeType: "text/plain", responseJsonSchema: SCHEMA } })
      .response_format,
    undefined
  );
  assert.equal(convert({}).response_format, undefined);
});

test("JSON mode reaches a Gemini upstream as responseMimeType and responseSchema", () => {
  const body = convert({
    generationConfig: { responseMimeType: "application/json", responseJsonSchema: SCHEMA },
  });
  const upstream = openaiToGeminiRequest("gemini-2.5-flash", body, false);
  assert.equal(upstream.generationConfig.responseMimeType, "application/json");
  assert.equal((upstream.generationConfig.responseSchema as { type: string }).type, "object");
});
