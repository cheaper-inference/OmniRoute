import test from "node:test";
import assert from "node:assert/strict";

import { appendUserTurn, handleFusionChat } from "../../open-sse/services/fusion.ts";
import { openaiResponsesToOpenAIRequest } from "../../open-sse/translator/request/openai-responses.ts";

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

const okResponse = (content: string) =>
  new Response(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

// What a downgraded provider receives: the Responses body after the Responses -> Chat translator.
const chatMessagesFor = (body: Record<string, unknown>) =>
  (openaiResponsesToOpenAIRequest("gpt-4.1", body, false, {}) as { messages: unknown[] }).messages;

test("fusion judge turn: a Responses string input keeps the original prompt and adds the judge turn", () => {
  const judgeBody = appendUserTurn({ input: "hi" }, "JUDGE-PROMPT-WITH-PANEL");
  assert.ok(Array.isArray(judgeBody.input), "input must become an array");
  const messages = chatMessagesFor(judgeBody);
  const text = JSON.stringify(messages);
  assert.match(
    text,
    /JUDGE-PROMPT-WITH-PANEL/,
    "the judge prompt must reach the upstream messages"
  );
  assert.match(text, /"hi"/, "the original prompt must stay in front of the judge turn");
  assert.ok(text.indexOf('"hi"') < text.indexOf("JUDGE-PROMPT-WITH-PANEL"));
});

test("fusion judge turn: a Chat messages body still gets the judge turn appended to messages", () => {
  const judgeBody = appendUserTurn({ messages: [{ role: "user", content: "hi" }] }, "JUDGE");
  assert.deepEqual(judgeBody.messages, [
    { role: "user", content: "hi" },
    { role: "user", content: "JUDGE" },
  ]);
  assert.equal(judgeBody.input, undefined);
});

test("fusion judge turn: a Responses input array still gets the judge turn appended to input", () => {
  const judgeBody = appendUserTurn({ input: [{ role: "user", content: "hi" }] }, "JUDGE");
  assert.deepEqual(judgeBody.input, [
    { role: "user", content: "hi" },
    { role: "user", content: "JUDGE" },
  ]);
});

test("fusion: the judge body for a Responses string input carries the judge prompt in input", async () => {
  let judgeBody: Record<string, unknown> | null = null;
  const handleSingleModel = async (body: Record<string, unknown>, model: string) => {
    if (model === "p/judge") {
      judgeBody = body;
      return okResponse("FUSED");
    }
    return okResponse(`answer-${model}`);
  };
  await handleFusionChat({
    body: { model: "fusion", input: "hi" },
    models: ["p/a", "p/b"],
    judgeModel: "p/judge",
    handleSingleModel,
    log,
  } as never);
  assert.ok(judgeBody, "the judge was called");
  const input = (judgeBody as unknown as { input: unknown }).input;
  assert.ok(Array.isArray(input), "judge input must be an array");
  assert.match(JSON.stringify(input.at(-1)), /JUDGE/);
});
