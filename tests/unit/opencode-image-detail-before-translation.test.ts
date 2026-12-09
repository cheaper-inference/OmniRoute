/**
 * OpenCode's AI SDK serializer omits `image_url.detail`, and OmniRoute fills "high" for it so
 * wide screenshots keep their detail. The Chat -> Responses translator now defaults a missing
 * detail to "auto" (see responses-input-image-detail-default.test.ts), so the OpenCode default
 * has to be applied BEFORE translation — otherwise the translator's general "auto" would be
 * seen as an explicit client value by the post-translation pass and the screenshot-specific
 * "high" would be lost.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { defaultImageDetail } = await import(
  "../../open-sse/handlers/chatCore/opencodeImageDetail.ts"
);
const { openaiToOpenAIResponsesRequest } =
  await import("../../open-sse/translator/request/openai-responses/toResponses.ts");

type Json = Record<string, unknown>;

const DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

const chatBody = () => ({
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "look" },
        { type: "image_url", image_url: { url: DATA_URI } },
      ],
    },
  ],
});

const asRecord = (value: unknown): Json => value as Json;
const partAt = (body: unknown, index: number): Json => {
  const messages = asRecord(asRecord(body).messages) as unknown as Json[];
  const content = asRecord(messages[0]).content as Json[];
  return content[index];
};
const imageDetail = (body: unknown): unknown => asRecord(partAt(body, 1).image_url).detail;
const inputImageDetails = (body: unknown): unknown[] => {
  const input = (asRecord(body).input ?? []) as Json[];
  const found: unknown[] = [];
  for (const item of input) {
    for (const part of (item.content ?? []) as Json[]) {
      if (part.type === "input_image") found.push(part.detail);
    }
  }
  return found;
};

test("a non-OpenCode client leaves the body untouched (identity, no mutation)", () => {
  const body = chatBody();
  const before = JSON.stringify(body);
  const result = defaultImageDetail(body, false);
  assert.equal(result, body);
  assert.equal(JSON.stringify(body), before);
  assert.equal(imageDetail(body), undefined);
});

test("an OpenCode chat request with omitted detail gets detail=high", () => {
  const result = defaultImageDetail(chatBody(), true);
  assert.equal(imageDetail(result), "high");
});

test("an explicit chat-side detail is preserved, including an explicit auto", () => {
  for (const detail of ["low", "high", "auto"]) {
    const body = chatBody();
    asRecord(partAt(body, 1).image_url).detail = detail;
    const result = defaultImageDetail(body, true);
    assert.equal(imageDetail(result), detail);
  }
});

test("the pre-translation default survives the Chat -> Responses translation", () => {
  const prepared = defaultImageDetail(chatBody(), true);
  const translated = openaiToOpenAIResponsesRequest("openai-compatible", prepared, false, {
    providerSpecificData: {},
  });
  assert.deepEqual(inputImageDetails(translated), ["high"]);
});

test("without the pre-translation default the translator's general fallback is auto", () => {
  const translated = openaiToOpenAIResponsesRequest("openai-compatible", chatBody(), false, {
    providerSpecificData: {},
  });
  assert.deepEqual(inputImageDetails(translated), ["auto"]);
});

test("an already-translated Responses input_image without detail still gets high", () => {
  const body = {
    input: [
      {
        type: "message",
        role: "user",
        content: [
          { type: "input_text", text: "look" },
          { type: "input_image", image_url: DATA_URI },
        ],
      },
    ],
  };
  assert.deepEqual(inputImageDetails(defaultImageDetail(body, true)), ["high"]);
});

test("an already-translated input_image keeps an explicit detail", () => {
  const body = {
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_image", image_url: DATA_URI, detail: "low" }],
      },
    ],
  };
  assert.deepEqual(inputImageDetails(defaultImageDetail(body, true)), ["low"]);
});

test("non-image parts and malformed entries are left alone", () => {
  const body = {
    messages: [
      { role: "user", content: [{ type: "text", text: "hi" }] },
      { role: "user", content: "plain string" },
      { role: "user", content: [{ type: "image_url", image_url: DATA_URI }] },
      null,
    ],
  };
  const result = defaultImageDetail(body as unknown as Json, true);
  const messages = asRecord(result).messages as unknown[];
  assert.equal(messages[0], body.messages[0]);
  assert.equal(messages[1], body.messages[1]);
  // A bare string image_url keeps its shape; the translator normalizes it later.
  assert.equal(messages[2], body.messages[2]);
  assert.equal(messages[3], body.messages[3]);
});
