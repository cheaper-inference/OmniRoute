import { test } from "node:test";
import assert from "node:assert/strict";

import { estimateChatTokenCost, estimateStringTokens } from "../../src/lib/quota/tokenEstimator";

test("estimateStringTokens: chars/4 heuristic", () => {
  assert.equal(estimateStringTokens(""), 0);
  assert.equal(estimateStringTokens("abcd"), 1);
  assert.equal(estimateStringTokens("abcdefgh"), 2);
});

test("estimateChatTokenCost: sums message content strings", () => {
  const cost = estimateChatTokenCost({
    messages: [
      { role: "user", content: "Hello world, this is a test message" },
      { role: "assistant", content: "A shorter reply" },
    ],
  });
  assert.ok(cost.inputTokens > 0);
  // total = input × 1.1 (over-provision) + output budget
  assert.equal(cost.totalTokens, Math.ceil(cost.inputTokens * 1.1) + cost.outputTokens);
});

test("estimateChatTokenCost: includes system prompt", () => {
  const withoutSystem = estimateChatTokenCost({
    messages: [{ role: "user", content: "hi there" }],
  });
  const withSystem = estimateChatTokenCost({
    system: "You are a helpful assistant with a fairly long system prompt to count",
    messages: [{ role: "user", content: "hi there" }],
  });
  assert.ok(withSystem.inputTokens > withoutSystem.inputTokens);
});

test("estimateChatTokenCost: honors max_tokens as output budget", () => {
  const cost = estimateChatTokenCost({
    messages: [{ role: "user", content: "hi" }],
    max_tokens: 2000,
  });
  assert.equal(cost.outputTokens, 2000);
});

test("estimateChatTokenCost: honors max_completion_tokens (Responses API)", () => {
  const cost = estimateChatTokenCost({
    messages: [{ role: "user", content: "hi" }],
    max_completion_tokens: 500,
  });
  assert.equal(cost.outputTokens, 500);
});

test("estimateChatTokenCost: defaults output allowance when unset", () => {
  const cost = estimateChatTokenCost({ messages: [{ role: "user", content: "hi" }] });
  assert.equal(cost.outputTokens, 1024);
});

test("estimateChatTokenCost: handles multimodal content arrays", () => {
  const cost = estimateChatTokenCost({
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Describe this image" },
          { type: "image_url", image_url: { url: "data:image/png;base64,xxx" } },
        ],
      },
    ],
  });
  assert.ok(cost.inputTokens > 0);
});

test("estimateChatTokenCost: handles Responses API input array", () => {
  const cost = estimateChatTokenCost({
    input: [{ role: "user", text: "What is the capital of France" }],
  });
  assert.ok(cost.inputTokens > 0);
});

test("estimateChatTokenCost: never throws on malformed bodies", () => {
  for (const bad of [null, undefined, {}, { messages: "nope" }, { messages: [null, 42] }]) {
    const cost = estimateChatTokenCost(bad as Record<string, unknown>);
    assert.ok(cost.totalTokens >= 0);
  }
});

test("estimateChatTokenCost: counts a Responses API body (instructions, input_text parts, max_output_tokens)", () => {
  const cost = estimateChatTokenCost({
    instructions: "x".repeat(400),
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: "a".repeat(4000) }],
      },
    ],
    max_output_tokens: 300,
  });
  assert.equal(cost.inputTokens, 1100);
  assert.equal(cost.outputTokens, 300);
});

test("estimateChatTokenCost: counts a Responses API input string and string item content", () => {
  assert.equal(estimateChatTokenCost({ input: "a".repeat(40) }).inputTokens, 10);
  assert.equal(
    estimateChatTokenCost({ input: [{ role: "user", content: "abcd" }] }).inputTokens,
    1
  );
});

test("estimateChatTokenCost: counts a system prompt sent as text blocks", () => {
  const cost = estimateChatTokenCost({
    system: [{ type: "text", text: "s".repeat(80) }],
    messages: [{ role: "user", content: "abcd" }],
  });
  assert.equal(cost.inputTokens, 21);
});

test("estimateChatTokenCost: max_output_tokens bounds and precedence", () => {
  const out = (body: Record<string, unknown>) => estimateChatTokenCost(body).outputTokens;
  assert.equal(out({ input: "hi", max_output_tokens: 1 }), 1);
  assert.equal(out({ input: "hi", max_output_tokens: 0 }), 1024);
  assert.equal(out({ input: "hi", max_output_tokens: -5 }), 1024);
  assert.equal(out({ input: "hi", max_output_tokens: "300" }), 1024);
  assert.equal(out({ input: "hi", max_tokens: 200, max_output_tokens: 300 }), 200);
});

test("estimateChatTokenCost: never throws on malformed Responses API bodies", () => {
  for (const bad of [
    { input: 42 },
    { input: [{ content: null }, null, 7, { content: [null, 3, { text: 5 }] }] },
    { instructions: 5 },
    { system: [null, { text: 1 }] },
  ]) {
    const cost = estimateChatTokenCost(bad as Record<string, unknown>);
    assert.equal(cost.inputTokens, 0);
    assert.equal(cost.outputTokens, 1024);
  }
});
