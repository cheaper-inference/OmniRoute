/**
 * OpenCode's AI SDK serializer omits `image_url.detail`, and OmniRoute fills "high" for it so
 * wide screenshots keep their detail. The Chat -> Responses translator now defaults a missing
 * detail to "auto" (see responses-input-image-detail-default.test.ts), so the OpenCode default
 * has to be applied BEFORE translation — otherwise the translator's general "auto" would be
 * seen as an explicit client value by the post-translation pass and the screenshot-specific
 * "high" would be lost.
 *
 * The Chat shape allows `image_url` as either the canonical object `{ url, detail? }` or the
 * shorthand string, and OpenCode's serializer emits both, so both are covered here.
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
const OTHER_URI =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==";
const REMOTE_URI = "https://example.invalid/screenshot.png";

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

/** The same body with the canonical object replaced by the shorthand string form. */
const stringChatBody = (uri: string = DATA_URI) => ({
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "look" },
        { type: "image_url", image_url: uri },
      ],
    },
  ],
});

const asRecord = (value: unknown): Json => value as Json;
const messagesOf = (body: unknown): Json[] => asRecord(asRecord(body).messages) as unknown as Json[];
const contentOf = (body: unknown, messageIndex = 0): Json[] =>
  asRecord(messagesOf(body)[messageIndex]).content as Json[];
const partAt = (body: unknown, index: number): Json => contentOf(body)[index];
const imageDetail = (body: unknown): unknown => {
  const imageUrl = partAt(body, 1).image_url;
  return typeof imageUrl === "string" ? undefined : asRecord(imageUrl).detail;
};
const imageUrlOf = (body: unknown, index = 1): unknown => partAt(body, index).image_url;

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

const translate = (body: unknown) =>
  openaiToOpenAIResponsesRequest("openai-compatible", body, false, {
    providerSpecificData: {},
  });

// --- object-shaped image_url ------------------------------------------------------------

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
  const translated = translate(defaultImageDetail(chatBody(), true));
  assert.deepEqual(inputImageDetails(translated), ["high"]);
});

test("without the pre-translation default the translator's general fallback is auto", () => {
  assert.deepEqual(inputImageDetails(translate(chatBody())), ["auto"]);
});

// --- shorthand string image_url ---------------------------------------------------------

test("an OpenCode string image_url becomes the canonical object with detail=high", () => {
  const result = defaultImageDetail(stringChatBody(), true);
  assert.deepEqual(imageUrlOf(result), { url: DATA_URI, detail: "high" });
});

test("a string image_url is carried over byte-for-byte", () => {
  for (const uri of [DATA_URI, REMOTE_URI]) {
    const result = defaultImageDetail(stringChatBody(uri), true);
    assert.equal(asRecord(imageUrlOf(result)).url, uri);
  }
});

test("a string image_url survives the Chat -> Responses translation as detail=high", () => {
  const translated = translate(defaultImageDetail(stringChatBody(), true));
  assert.deepEqual(inputImageDetails(translated), ["high"]);
  const input = asRecord(translated).input as Json[];
  const imageParts = (input[0].content as Json[]).filter((part) => part.type === "input_image");
  assert.equal(imageParts[0].image_url, DATA_URI);
});

test("without the pre-translation default a string image_url falls back to auto", () => {
  // Pins the ordering this whole fix depends on: the translator normalizes the shorthand
  // itself, so the omission is only visible before translation.
  assert.deepEqual(inputImageDetails(translate(stringChatBody())), ["auto"]);
});

test("a non-OpenCode client's string image_url is left exactly as sent", () => {
  const body = stringChatBody();
  const result = defaultImageDetail(body, false);
  assert.equal(result, body);
  assert.equal(imageUrlOf(result), DATA_URI);
});

test("every image in one request gets its own default, mixed shapes included", () => {
  const body = {
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "two shots" },
          { type: "image_url", image_url: DATA_URI },
          { type: "image_url", image_url: { url: OTHER_URI } },
          { type: "image_url", image_url: { url: REMOTE_URI, detail: "low" } },
        ],
      },
    ],
  };
  const result = defaultImageDetail(body, true);
  assert.deepEqual(
    contentOf(result)
      .slice(1)
      .map((part) => part.image_url),
    [
      { url: DATA_URI, detail: "high" },
      { url: OTHER_URI, detail: "high" },
      { url: REMOTE_URI, detail: "low" },
    ]
  );

  const translated = translate(result);
  assert.deepEqual(inputImageDetails(translated), ["high", "high", "low"]);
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

test("text-only parts, plain-string content and null messages are left alone", () => {
  const body = {
    messages: [
      { role: "user", content: [{ type: "text", text: "hi" }] },
      { role: "user", content: "plain string" },
      null,
    ],
  };
  const result = defaultImageDetail(body as unknown as Json, true);
  const messages = asRecord(result).messages as unknown[];
  assert.equal(messages[0], body.messages[0]);
  assert.equal(messages[1], body.messages[1]);
  assert.equal(messages[2], body.messages[2]);
});

test("an empty-string or non-string image_url is left alone rather than rewritten", () => {
  const body = {
    messages: [
      {
        role: "user",
        content: [
          { type: "image_url", image_url: "" },
          { type: "image_url", image_url: 42 },
          { type: "image_url" },
        ],
      },
    ],
  };
  const result = defaultImageDetail(body as unknown as Json, true);
  const content = contentOf(result);
  assert.equal(content[0], body.messages[0].content[0]);
  assert.equal(content[1], body.messages[0].content[1]);
  assert.equal(content[2], body.messages[0].content[2]);
});
