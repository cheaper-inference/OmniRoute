import test from "node:test";
import assert from "node:assert/strict";

const { openaiResponsesToOpenAIRequest } = await import(
  "../../open-sse/translator/request/openai-responses.ts"
);

test("opaque compaction input item is skipped instead of failing the turn", () => {
  const result = openaiResponsesToOpenAIRequest(
    "gpt-5",
    {
      model: "gpt-5",
      input: [
        { type: "compaction", encrypted_content: "opaque-summary" },
        { type: "message", role: "user", content: "next" },
      ],
    },
    false,
    null
  ) as { messages?: Array<{ role: string; content: unknown }> };

  assert.ok(Array.isArray(result.messages));
  assert.equal(result.messages!.length, 1);
  assert.equal(result.messages![0].role, "user");
  assert.equal(result.messages![0].content, "next");
});
