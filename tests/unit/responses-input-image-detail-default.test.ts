/**
 * Responses API image inputs require `detail` (ResponseInputImageParam.detail).
 * Claude Code sends Anthropic `image` blocks with no detail field, and the
 * Claude -> Chat -> Responses bridge used to forward `input_image` without one,
 * so strict upstreams rejected the whole request with validation errors such as
 * "body.input.N...ResponseInputImageParam.detail: Field required".
 *
 * The translator now defaults a missing detail to "auto" and never overrides an
 * explicit value. These tests pin both halves of that contract on every image
 * shape the bridge produces: top-level user images, tool_result images (lifted
 * into a user turn), multiple images, and the replay sanitizer.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { claudeToOpenAIRequest } =
  await import("../../open-sse/translator/request/claude-to-openai.ts");
const { openaiToOpenAIResponsesRequest } =
  await import("../../open-sse/translator/request/openai-responses/toResponses.ts");
const { sanitizeResponsesInputItems } =
  await import("../../open-sse/services/responsesInputSanitizer.ts");

type Json = Record<string, unknown>;

// Minimal stand-in payloads: a real 1x1 PNG and a 1x1 JPEG, no client data.
const PNG_B64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const JPEG_B64 =
  "/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==";

const pngImage = () => ({
  type: "image",
  source: { type: "base64", media_type: "image/png", data: PNG_B64 },
});
const jpegImage = () => ({
  type: "image",
  source: { type: "base64", media_type: "image/jpeg", data: JPEG_B64 },
});
const pngDataUri = () => `data:image/png;base64,${PNG_B64}`;
const jpegDataUri = () => `data:image/jpeg;base64,${JPEG_B64}`;

function claudeToResponses(messages: unknown[]): Json {
  const chat = claudeToOpenAIRequest("claude-compat", { messages }, false, null) as {
    messages: unknown[];
  };
  return openaiToOpenAIResponsesRequest("openai-compatible", chat, false, null) as Json;
}

function inputImages(body: Json): Json[] {
  const found: Json[] = [];
  const visit = (value: unknown) => {
    if (Array.isArray(value)) {
      for (const entry of value) visit(entry);
      return;
    }
    if (!value || typeof value !== "object") return;
    const record = value as Json;
    if (record.type === "input_image") found.push(record);
    for (const key of Object.keys(record)) visit(record[key]);
  };
  visit(body.input);
  return found;
}

test("claude image block without detail reaches Responses input_image with detail=auto", () => {
  const body = claudeToResponses([
    { role: "user", content: [{ type: "text", text: "look" }, pngImage()] },
  ]);
  const images = inputImages(body);
  assert.equal(images.length, 1);
  assert.equal(images[0].detail, "auto");
  assert.equal(images[0].image_url, pngDataUri());
});

test("image-only claude turn also gets detail=auto", () => {
  const body = claudeToResponses([{ role: "user", content: [jpegImage()] }]);
  const images = inputImages(body);
  assert.equal(images.length, 1);
  assert.equal(images[0].detail, "auto");
  assert.equal(images[0].image_url, jpegDataUri());
});

test("tool_result image lifted into the user turn gets detail=auto", () => {
  const body = claudeToResponses([
    { role: "user", content: [{ type: "text", text: "run it" }] },
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_1", name: "screenshot", input: {} }],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "toolu_1", content: [pngImage()] }],
    },
  ]);
  const images = inputImages(body);
  assert.equal(images.length, 1);
  assert.equal(images[0].detail, "auto");
});

test("parallel tool results carrying images each get detail=auto", () => {
  const body = claudeToResponses([
    { role: "user", content: [{ type: "text", text: "capture both" }] },
    {
      role: "assistant",
      content: [
        { type: "tool_use", id: "toolu_a", name: "shot_a", input: {} },
        { type: "tool_use", id: "toolu_b", name: "shot_b", input: {} },
      ],
    },
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "toolu_a", content: [pngImage()] },
        { type: "tool_result", tool_use_id: "toolu_b", content: [jpegImage()] },
      ],
    },
  ]);
  const images = inputImages(body);
  assert.equal(images.length, 2);
  for (const image of images) assert.equal(image.detail, "auto");
});

test("multiple images in one user turn each get detail=auto", () => {
  const body = claudeToResponses([
    { role: "user", content: [{ type: "text", text: "compare" }, pngImage(), jpegImage()] },
  ]);
  const images = inputImages(body);
  assert.equal(images.length, 2);
  assert.deepEqual(
    images.map((image) => image.detail),
    ["auto", "auto"]
  );
});

test("an explicit chat-side detail value is preserved verbatim", () => {
  const body = openaiToOpenAIResponsesRequest(
    "openai-compatible",
    {
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "look" },
            { type: "image_url", image_url: { url: pngDataUri(), detail: "high" } },
            { type: "image_url", image_url: { url: jpegDataUri(), detail: "low" } },
          ],
        },
      ],
    },
    false,
    null
  ) as Json;
  const images = inputImages(body);
  assert.deepEqual(
    images.map((image) => image.detail),
    ["high", "low"]
  );
});

test("a bare string image_url still gets detail=auto", () => {
  const body = openaiToOpenAIResponsesRequest(
    "openai-compatible",
    { messages: [{ role: "user", content: [{ type: "image_url", image_url: pngDataUri() }] }] },
    false,
    null
  ) as Json;
  const images = inputImages(body);
  assert.equal(images.length, 1);
  assert.equal(images[0].detail, "auto");
});

test("text-only requests stay unchanged (no image item, no detail key)", () => {
  const body = claudeToResponses([
    { role: "user", content: [{ type: "text", text: "hello" }] },
    { role: "assistant", content: [{ type: "text", text: "hi" }] },
    { role: "user", content: [{ type: "text", text: "again" }] },
  ]);
  assert.equal(inputImages(body).length, 0);
  assert.equal(JSON.stringify(body).includes("input_image"), false);
});

test("replay sanitizer defaults a missing detail to auto on image_url parts", () => {
  const sanitized = sanitizeResponsesInputItems(
    [
      {
        type: "message",
        role: "system",
        content: [{ type: "image_url", image_url: { url: pngDataUri() } }],
      },
    ],
    true,
    {}
  ) as Array<{ content: Json[] }>;
  assert.equal(sanitized[0].content[0].type, "input_image");
  assert.equal(sanitized[0].content[0].detail, "auto");
});

test("replay sanitizer keeps an explicit detail value", () => {
  const sanitized = sanitizeResponsesInputItems(
    [
      {
        type: "message",
        role: "user",
        content: [{ type: "image_url", image_url: { url: jpegDataUri(), detail: "low" } }],
      },
    ],
    true,
    {}
  ) as Array<{ content: Json[] }>;
  assert.equal(sanitized[0].content[0].detail, "low");
});

test("the source image payload is never mutated by the default", () => {
  const claudeBody = { messages: [{ role: "user", content: [pngImage()] }] };
  claudeToOpenAIRequest("claude-compat", claudeBody, false, null);
  assert.deepEqual(claudeBody.messages[0].content[0], pngImage());

  const chatBody = {
    messages: [
      { role: "user", content: [{ type: "image_url", image_url: { url: pngDataUri() } }] },
    ],
  };
  openaiToOpenAIResponsesRequest("openai-compatible", chatBody, false, null);
  assert.equal((chatBody.messages[0].content[0].image_url as Json).detail, undefined);
});
