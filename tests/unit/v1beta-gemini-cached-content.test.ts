// /v1beta/models/{m}:generateContent dropped the body's `cachedContent` (an explicit Gemini
// cache handle, `cachedContents/<id>`), although the Gemini request translator already forwards
// `cachedContent` upstream. Google-SDK clients lost their explicit cache on every call.
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

const MODEL = "gemini/gemini-2.5-flash";
const CACHE = "cachedContents/synthetic-cache-1";
const contents = [{ role: "user", parts: [{ text: "go" }] }];

function convert(body: Record<string, unknown>) {
  return convertGeminiToInternal({ contents, ...body } as never, MODEL, false) as Record<
    string,
    unknown
  >;
}

test("a cachedContent handle is carried into the internal body", () => {
  assert.equal(convert({ cachedContent: CACHE }).cachedContent, CACHE);
});

test("the carried cachedContent reaches a Gemini upstream", () => {
  const upstream = openaiToGeminiRequest(
    "gemini-2.5-flash",
    convert({ cachedContent: CACHE }),
    false
  );
  assert.equal((upstream as { cachedContent?: string }).cachedContent, CACHE);
});

test("a body without cachedContent adds no cachedContent key", () => {
  assert.equal("cachedContent" in convert({}), false);
});

test("an empty or non-string cachedContent is not carried", () => {
  for (const value of ["", 42, null, { name: CACHE }]) {
    assert.equal(
      "cachedContent" in convert({ cachedContent: value }),
      false,
      JSON.stringify(value)
    );
  }
});
