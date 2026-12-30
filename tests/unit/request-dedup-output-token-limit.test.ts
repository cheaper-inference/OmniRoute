import { test } from "node:test";
import assert from "node:assert/strict";
import {
  computeRequestHash,
  deduplicate,
  clearInflight,
} from "../../open-sse/services/requestDedup.ts";

// The dedup hash carried only `max_tokens`. Chat Completions clients increasingly
// send the newer `max_completion_tokens` name (OpenAI rejects `max_tokens` on its
// reasoning models), and Responses-API bodies carry `max_output_tokens`. Both
// hashed as `max_tokens: null`, so two concurrent requests that differed ONLY in
// their output limit collided: the second caller joined the first in-flight
// promise and received a response generated under the other caller's limit.

test("Chat Completions bodies differing only in max_completion_tokens must NOT collide on dedup hash", async () => {
  clearInflight();
  const bodyA = {
    model: "openai/gpt-5",
    messages: [{ role: "user", content: "List the prime numbers below 50." }],
    temperature: 0,
    stream: false,
    max_completion_tokens: 64,
  };
  const bodyB = { ...bodyA, max_completion_tokens: 4096 };
  const hashA = computeRequestHash(bodyA);
  const hashB = computeRequestHash(bodyB);
  assert.notEqual(hashA, hashB, "A different output limit is a different request");

  const [resA, resB] = await Promise.all([
    deduplicate(hashA, async () => "RESPONSE_A"),
    deduplicate(hashB, async () => "RESPONSE_B"),
  ]);
  assert.equal(resA.result, "RESPONSE_A");
  assert.equal(resB.result, "RESPONSE_B");
  assert.equal(resB.wasDeduplicated, false);
});

test("Responses-API bodies differing only in max_output_tokens must NOT collide on dedup hash", () => {
  clearInflight();
  const bodyA = {
    model: "openai/gpt-5",
    input: [{ role: "user", content: [{ type: "input_text", text: "Say hi." }] }],
    temperature: 0,
    stream: false,
    max_output_tokens: 32,
  };
  const bodyB = { ...bodyA, max_output_tokens: 2048 };
  assert.notEqual(computeRequestHash(bodyA), computeRequestHash(bodyB));
});

test("Identical bodies still share one hash (dedup stays effective)", () => {
  clearInflight();
  const body = {
    model: "openai/gpt-5",
    messages: [{ role: "user", content: "Say hi." }],
    temperature: 0,
    stream: false,
    max_completion_tokens: 128,
  };
  assert.equal(computeRequestHash(body), computeRequestHash({ ...body }));
});

test("max_tokens vs max_completion_tokens are kept apart (no cross-name merging)", () => {
  clearInflight();
  const base = {
    model: "openai/gpt-5",
    messages: [{ role: "user", content: "Say hi." }],
    temperature: 0,
    stream: false,
  };
  const viaMaxTokens = computeRequestHash({ ...base, max_tokens: 128 });
  const viaMaxCompletionTokens = computeRequestHash({ ...base, max_completion_tokens: 128 });
  assert.notEqual(viaMaxTokens, viaMaxCompletionTokens);
});
