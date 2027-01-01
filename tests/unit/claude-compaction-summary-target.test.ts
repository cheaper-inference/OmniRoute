/**
 * A Claude `compaction` block holds the summary that replaces the earlier history. OpenAI and Gemini
 * have no such block, so the summary must reach them as user text.
 */
import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const SUMMARY = "Summary: the user picked blue and the file is notes.txt.";

const body = () => ({
  max_tokens: 100,
  messages: [
    {
      role: "assistant",
      content: [
        { type: "compaction", content: SUMMARY },
        { type: "text", text: "Ready." },
      ],
    },
    { role: "user", content: "Which colour?" },
  ],
});

type Out = {
  messages: Array<{ role: string; content: unknown }>;
  contents: Array<{ role: string; parts: Array<{ text?: string }> }>;
};

const translate = (target: string, source: { messages: unknown[] } = body()) =>
  translateRequest(FORMATS.CLAUDE, target, "some-model", source, false) as unknown as Out;

test("an OpenAI target receives the summary as a user turn before the reply", () => {
  const out = translate(FORMATS.OPENAI);
  assert.deepEqual(
    out.messages.map((m) => [m.role, m.content]),
    [
      ["user", SUMMARY],
      ["assistant", "Ready."],
      ["user", "Which colour?"],
    ]
  );
});

test("a Gemini target receives the summary as a user turn before the reply", () => {
  const out = translate(FORMATS.GEMINI);
  assert.deepEqual(
    out.contents.map((c) => [c.role, c.parts.map((p) => p.text).join("")]),
    [
      ["user", SUMMARY],
      ["model", "Ready."],
      ["user", "Which colour?"],
    ]
  );
});

test("a turn that holds only the compaction block still reaches the target as user text", () => {
  const out = translate(FORMATS.OPENAI, {
    max_tokens: 100,
    messages: [{ role: "assistant", content: [{ type: "compaction", content: SUMMARY }] }],
  });
  assert.deepEqual(out.messages, [{ role: "user", content: SUMMARY }]);
});

test("a Claude target keeps the compaction block", () => {
  const out = translate(FORMATS.CLAUDE);
  assert.deepEqual((out.messages[0].content as unknown[])[0], {
    type: "compaction",
    content: SUMMARY,
  });
});
