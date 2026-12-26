import test from "node:test";
import assert from "node:assert/strict";

const { prepareClaudeRequest } = await import("../../open-sse/translator/helpers/claudeHelper.ts");

type Block = { type: string; text?: string; thinking?: string; signature?: string; data?: string };
type Message = { role: string; content: Array<Block & { cache_control?: unknown }> };

// A signature-shaped value that passes the "issued by Anthropic" check for a historical block.
const SIGNATURE = Buffer.from(`\x12\x40claude${"x".repeat(80)}`).toString("base64");
const text = (t: string): Block => ({ type: "text", text: t });
const thinking = (t: string): Block => ({ type: "thinking", thinking: t, signature: SIGNATURE });

function prepare(messages: Message[], provider = "claude") {
  const body = { model: "claude-sonnet-4-5", max_tokens: 100, messages: structuredClone(messages) };
  return prepareClaudeRequest(body as never, provider, false, "claude-sonnet-4-5") as unknown as {
    messages: Message[];
  };
}

const markedTypes = (message: Message) =>
  message.content.filter((block) => block.cache_control).map((block) => block.type);

test("the last assistant turn does not mark a trailing thinking block", () => {
  const out = prepare([
    { role: "user", content: [text("hi")] },
    { role: "assistant", content: [text("A"), thinking("t")] },
    { role: "user", content: [text("next")] },
    { role: "assistant", content: [text("latest"), thinking("keep")] },
    { role: "user", content: [text("again")] },
  ]);
  const lastAssistant = out.messages.filter((m) => m.role === "assistant").at(-1) as Message;
  assert.ok(
    lastAssistant.content.some((b) => b.type === "thinking"),
    "the thinking block is kept"
  );
  assert.ok(
    !markedTypes(lastAssistant).includes("thinking"),
    "cache_control sits on a thinking block"
  );
  assert.deepEqual(markedTypes(lastAssistant), ["text"], "the marker moves to the last text block");
});

test("the marker still goes on the last block when it is not a thinking block", () => {
  const out = prepare([
    { role: "user", content: [text("hi")] },
    { role: "assistant", content: [thinking("t"), text("answer")] },
    { role: "user", content: [text("again")] },
  ]);
  const assistant = out.messages[1];
  assert.deepEqual(markedTypes(assistant), ["text"]);
  assert.equal(assistant.content.at(-1)?.type, "text");
  assert.ok(assistant.content.at(-1)?.cache_control);
});

test("no thinking block carries cache_control after the request is prepared", () => {
  const out = prepare([
    { role: "user", content: [text("one")] },
    { role: "assistant", content: [text("A"), thinking("t")] },
    { role: "user", content: [text("two")] },
    { role: "assistant", content: [text("B"), thinking("u")] },
    { role: "user", content: [text("three")] },
  ]);
  const marked = out.messages.flatMap((m) => markedTypes(m));
  assert.ok(!marked.includes("thinking"), `marked blocks: ${marked.join(",")}`);
});
