// Converse rejects a blank text block ("The text field in the ContentBlock object ... is blank"),
// so the filler for an empty turn or tool result must be visible text.
import test from "node:test";
import assert from "node:assert/strict";

import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";

type Block = { text?: string; toolResult?: { content: Block[] } };

const MODEL = "anthropic.claude-sonnet-4-5";

function textsOf(body: Record<string, unknown>): string[] {
  const texts: string[] = [];
  const walk = (blocks: Block[]) => {
    for (const block of blocks) {
      if (typeof block.text === "string") texts.push(block.text);
      if (block.toolResult) walk(block.toolResult.content);
    }
  };
  for (const message of openAIToBedrockConverse(MODEL, body).messages) {
    walk(message.content as Block[]);
  }
  return texts;
}

const call = { id: "call_ls", type: "function", function: { name: "ls", arguments: "{}" } };
const ask = { role: "user", content: "List the files." };

for (const [label, messages] of [
  ["no messages", []],
  [
    "an empty assistant and user turn",
    [ask, { role: "assistant", content: "" }, { role: "user", content: "  " }],
  ],
  [
    "an empty tool result",
    [
      ask,
      { role: "assistant", content: null, tool_calls: [call] },
      { role: "tool", tool_call_id: "call_ls", content: "" },
    ],
  ],
  [
    "a whitespace-only tool result part",
    [
      ask,
      { role: "assistant", content: null, tool_calls: [call] },
      { role: "tool", tool_call_id: "call_ls", content: [{ type: "text", text: " \n" }] },
    ],
  ],
  [
    "an empty Claude-shaped tool_result",
    [
      ask,
      { role: "assistant", content: [{ type: "tool_use", id: "call_ls", name: "ls", input: {} }] },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "call_ls", content: "" }] },
    ],
  ],
] as const) {
  test(`${label}: every text block sent to Converse is visible`, () => {
    const texts = textsOf({ messages });
    assert.ok(texts.length > 0);
    assert.deepEqual(
      texts.filter((text) => !text.trim()),
      []
    );
  });
}

test("text that a user typed as (empty) stays when turns merge", () => {
  const texts = textsOf({
    messages: [
      { role: "user", content: "(empty)" },
      { role: "user", content: "What does that mean?" },
    ],
  });
  assert.deepEqual(texts, ["(empty)", "What does that mean?"]);
});
