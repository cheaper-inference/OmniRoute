// /v1beta/models/{m}:generateContent skipped every `tools[]` entry without functionDeclarations, so
// a built-in `googleSearch` tool (what gemini-cli's web search sends) was dropped and the model
// could not ground its answer.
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

test("a googleSearch tool is kept as the internal web_search tool", () => {
  assert.deepEqual(convert({ tools: [{ googleSearch: {} }] }).tools, [{ type: "web_search" }]);
});

test("googleSearch next to function declarations keeps both", () => {
  const tools = convert({
    tools: [
      { googleSearch: {} },
      { functionDeclarations: [{ name: "read_file", description: "d", parameters: SCHEMA }] },
    ],
  }).tools as Array<{ type: string; function?: { name: string } }>;
  assert.deepEqual(
    tools.map((tool) => tool.function?.name ?? tool.type),
    ["web_search", "read_file"]
  );
});

test("the kept googleSearch tool reaches a Gemini upstream as native grounding", () => {
  const body = convert({ tools: [{ googleSearch: {} }] });
  const upstream = openaiToGeminiRequest("gemini-2.5-flash", body, false);
  assert.deepEqual(upstream.tools, [{ googleSearch: {} }]);
});
