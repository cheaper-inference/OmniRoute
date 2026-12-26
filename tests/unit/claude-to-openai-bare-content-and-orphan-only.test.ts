import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");

type Message = { role: string; content: unknown };

function toOpenAI(messages: unknown[]) {
  return translateRequest(
    "claude",
    "openai",
    "gpt-4.1",
    structuredClone({ model: "gpt-4.1", max_tokens: 50, messages }),
    false,
    null,
    "openai"
  ) as { messages: Message[] };
}

test("a message whose content is one bare text block object keeps its text", () => {
  const out = toOpenAI([{ role: "user", content: { type: "text", text: "inspect-me" } }]);
  assert.match(JSON.stringify(out.messages), /inspect-me/);
});

test("a bare block object, a block array and a string translate to the same user text", () => {
  const bare = toOpenAI([{ role: "user", content: { type: "text", text: "same" } }]);
  const array = toOpenAI([{ role: "user", content: [{ type: "text", text: "same" }] }]);
  const string = toOpenAI([{ role: "user", content: "same" }]);
  assert.deepEqual(bare.messages, array.messages);
  assert.deepEqual(bare.messages, string.messages);
});

test("a request whose only message is an orphan tool_result is rejected with 400", () => {
  const orphanOnly = [
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "toolu_gone", content: "boom", is_error: true },
      ],
    },
  ];
  assert.throws(
    () => toOpenAI(orphanOnly),
    (error: Error & { statusCode?: number }) => error.statusCode === 400
  );
});

test("an orphan tool_result next to user text is still dropped and the text is kept", () => {
  const out = toOpenAI([
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "toolu_gone", content: "stale" },
        { type: "text", text: "please continue" },
      ],
    },
  ]);
  assert.match(JSON.stringify(out.messages), /please continue/);
  assert.equal(out.messages.filter((message) => message.role === "tool").length, 0);
});
