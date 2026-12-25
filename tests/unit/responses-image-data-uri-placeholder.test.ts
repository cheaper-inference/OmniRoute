import test from "node:test";
import assert from "node:assert/strict";

import { sanitizeResponsesInputItems } from "../../open-sse/services/responsesInputSanitizer.ts";

const { openaiToOpenAIResponsesRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");

const BASE64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQ";
const DATA_URI = `data:image/png;base64,${BASE64}`;

function assistantTexts(input: unknown): string[] {
  const items = Array.isArray(input) ? (input as Array<Record<string, unknown>>) : [];
  const assistant = items.find((item) => item.type === "message" && item.role === "assistant");
  assert.ok(assistant, "the assistant turn should be kept");
  return (assistant.content as Array<{ type: string; text?: string }>).map((part) => {
    assert.equal(part.type, "output_text");
    return part.text ?? "";
  });
}

test("Responses input sanitizer folds an assistant data-URI image as [Image] without the base64", () => {
  const items = [
    {
      type: "message",
      role: "assistant",
      content: [
        { type: "image_url", image_url: { url: DATA_URI } },
        { type: "input_image", image_url: ` DATA:image/png;base64,${BASE64}` },
      ],
    },
  ];

  const texts = assistantTexts(sanitizeResponsesInputItems(items));

  assert.deepEqual(texts, ["[Image]", "[Image]"]);
  for (const text of texts) assert.ok(!text.includes(BASE64), "base64 payload copied into text");
});

test("Responses input sanitizer still names a remote assistant image URL", () => {
  const items = [
    {
      type: "message",
      role: "assistant",
      content: [{ type: "image_url", image_url: { url: "https://example.com/a.png" } }],
    },
  ];

  assert.deepEqual(assistantTexts(sanitizeResponsesInputItems(items)), [
    "[Image: https://example.com/a.png]",
  ]);
});

test("Chat -> Responses translator folds an assistant data-URI image as [Image] without the base64", () => {
  const body = {
    model: "gpt-4.1",
    messages: [
      { role: "user", content: "draw a dot" },
      {
        role: "assistant",
        content: [
          { type: "text", text: "here it is" },
          { type: "image_url", image_url: { url: DATA_URI } },
        ],
      },
      { role: "user", content: "thanks" },
    ],
  };

  const result = openaiToOpenAIResponsesRequest("gpt-4.1", body, false, {}) as {
    input?: unknown;
  };
  const texts = assistantTexts(result.input);

  assert.deepEqual(texts, ["here it is", "[Image]"]);
  assert.ok(!JSON.stringify(result.input).includes(BASE64), "base64 payload copied into text");
});

test("Chat -> Responses translator still names a remote assistant image URL", () => {
  const body = {
    model: "gpt-4.1",
    messages: [
      { role: "user", content: "show me" },
      {
        role: "assistant",
        content: [{ type: "image_url", image_url: "https://example.com/b.png" }],
      },
      { role: "user", content: "ok" },
    ],
  };

  const result = openaiToOpenAIResponsesRequest("gpt-4.1", body, false, {}) as {
    input?: unknown;
  };

  assert.deepEqual(assistantTexts(result.input), ["[Image: https://example.com/b.png]"]);
});
