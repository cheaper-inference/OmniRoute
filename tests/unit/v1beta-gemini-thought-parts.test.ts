/**
 * The `/v1beta` route answers reasoning as `{ text, thought: true }` parts, so a Gemini client
 * sends those parts back in the history of the next turn. They must reach the internal body as
 * `reasoning_content`, not as visible assistant text (the Gemini -> OpenAI translator already
 * does this).
 */
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { NON_ANTHROPIC_THINKING_PLACEHOLDER } =
  await import("../../open-sse/utils/reasoningPlaceholder.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
});

function translateTurn(
  assistant: Record<string, unknown>,
  model = "deepseek-v4-pro",
  provider = "deepseek"
) {
  const { messages } = translateRequest(
    "openai",
    "openai",
    model,
    {
      model,
      messages: [
        { role: "user", content: "question" },
        { role: "assistant", ...assistant },
        { role: "user", content: "go on" },
      ],
    },
    false,
    null,
    provider
  );
  return messages.filter((m: { role: string }) => m.role === "assistant");
}

function convert(modelParts: Array<Record<string, unknown>>) {
  const { messages } = convertGeminiToInternal(
    {
      contents: [
        { role: "user", parts: [{ text: "question" }] },
        { role: "model", parts: modelParts },
      ],
    },
    "openai/gpt-5.1",
    false
  );
  return messages.slice(1);
}

test("v1beta model thought parts become reasoning_content, not content", () => {
  const messages = convert([
    { text: "Let me ", thought: true },
    { text: "think.", thought: true },
    { text: "The answer." },
  ]);

  assert.deepEqual(messages, [
    { role: "assistant", content: "The answer.", reasoning_content: "Let me think." },
  ]);
});

test("v1beta thought parts next to a functionCall become reasoning_content", () => {
  const [message] = convert([
    { text: "I need the tool.", thought: true },
    { functionCall: { id: "call_1", name: "lookup", args: { q: "x" } } },
  ]);

  assert.equal(message.content, undefined);
  assert.equal(message.reasoning_content, "I need the tool.");
  assert.equal(message.tool_calls?.[0].function.name, "lookup");
});

test("v1beta thought-only model turn keeps an empty content", () => {
  assert.deepEqual(convert([{ text: "Only thinking.", thought: true }]), [
    { role: "assistant", content: "", reasoning_content: "Only thinking." },
  ]);
});

test("v1beta thought-only model turn survives translation for a reasoning-replay target", () => {
  const body = convertGeminiToInternal(
    {
      contents: [
        { role: "user", parts: [{ text: "question" }] },
        { role: "model", parts: [{ text: "Only thinking.", thought: true }] },
        { role: "user", parts: [{ text: "go on" }] },
      ],
    },
    "deepseek-v4-pro",
    false
  );

  const { messages } = translateRequest(
    "openai",
    "openai",
    "deepseek-v4-pro",
    body,
    false,
    null,
    "deepseek"
  );

  assert.deepEqual(
    messages.map((m: { role: string }) => m.role),
    ["user", "assistant", "user"]
  );
  assert.equal(messages[1].content, "");
  assert.equal(messages[1].reasoning_content, "Only thinking.");
});

test("thinking-only turn is kept with a blank string for a reasoning-replay target", () => {
  const [message] = translateTurn({ content: [{ type: "thinking", thinking: "Only thinking." }] });

  assert.equal(message.content, "");
  assert.equal(message.reasoning_content, "Only thinking.");
});

test("empty-text-only turn with reasoning is kept with a blank string", () => {
  const [message] = translateTurn({
    content: [{ type: "text", text: "" }],
    reasoning_content: "Only thinking.",
  });

  assert.equal(message.content, "");
  assert.equal(message.reasoning_content, "Only thinking.");
});

test("turn whose only reasoning is the internal placeholder is dropped", () => {
  assert.deepEqual(
    translateTurn({ content: "", reasoning_content: NON_ANTHROPIC_THINKING_PLACEHOLDER }),
    []
  );
});

test("thought-only turn is dropped for an OpenAI target that does not replay reasoning", () => {
  assert.deepEqual(
    translateTurn({ content: "", reasoning_content: "Only thinking." }, "gpt-5.1", "openai"),
    []
  );
});
