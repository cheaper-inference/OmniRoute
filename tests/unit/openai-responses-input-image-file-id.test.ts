import test from "node:test";
import assert from "node:assert/strict";

const { openaiResponsesToOpenAIRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");

const userImage = (image: Record<string, unknown>) => ({
  input: [
    {
      type: "message",
      role: "user",
      content: [
        { type: "input_text", text: "look" },
        { type: "input_image", ...image },
      ],
    },
  ],
});

test("an input_image with only a file_id is a 400 on the Chat downgrade, not an empty image url", () => {
  assert.throws(
    () =>
      openaiResponsesToOpenAIRequest(
        "openai/gpt-4.1",
        userImage({ file_id: "file-abc" }),
        false,
        {}
      ),
    (error: Error & { statusCode?: number; errorType?: string }) =>
      error.statusCode === 400 &&
      error.errorType === "unsupported_feature" &&
      /file_id/.test(error.message)
  );
});

test("an input_image with an image_url still becomes a Chat image_url part", () => {
  const result = openaiResponsesToOpenAIRequest(
    "openai/gpt-4.1",
    userImage({ image_url: "https://example.test/a.png", file_id: "file-abc", detail: "low" }),
    false,
    {}
  ) as { messages: Array<{ content: Array<Record<string, unknown>> }> };
  assert.deepEqual(result.messages[0].content[1], {
    type: "image_url",
    image_url: { url: "https://example.test/a.png", detail: "low" },
  });
});
