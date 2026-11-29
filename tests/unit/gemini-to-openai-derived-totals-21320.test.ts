import assert from "node:assert/strict";
import test from "node:test";
import { geminiToOpenAIResponse } from "../../open-sse/translator/response/gemini-to-openai.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

interface OpenAIUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

test("streaming: recalculates derived totals across multiple snapshots without totalTokenCount (#21320)", () => {
  const state = { toolCalls: new Map() };

  // Snapshot 1: prompt 80, candidates 2, no totalTokenCount
  geminiToOpenAIResponse(
    {
      responseId: "resp-1",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "part1" }] } }],
      usageMetadata: { promptTokenCount: 80, candidatesTokenCount: 2 },
    },
    state
  );

  const usage1 = (state as { usage?: OpenAIUsage }).usage;
  assert.ok(usage1);
  assert.equal(usage1.prompt_tokens, 80);
  assert.equal(usage1.completion_tokens, 2);
  assert.equal(usage1.total_tokens, 82);

  // Snapshot 2: candidates increases to 9, no totalTokenCount
  const chunks = geminiToOpenAIResponse(
    {
      responseId: "resp-1",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "part2" }] }, finishReason: "STOP" }],
      usageMetadata: { promptTokenCount: 80, candidatesTokenCount: 9 },
    },
    state
  ) as Array<{ usage?: OpenAIUsage }>;

  const finalChunk = chunks.find((c) => c.usage);
  assert.ok(finalChunk);
  assert.equal(finalChunk.usage?.prompt_tokens, 80);
  assert.equal(finalChunk.usage?.completion_tokens, 9);
  // Total must be recalculated to 89, NOT retained from first snapshot (82)
  assert.equal(finalChunk.usage?.total_tokens, 89);
});

test("streaming: preserves last reported authoritative total when later snapshots omit totalTokenCount (#21320)", () => {
  const state = { toolCalls: new Map() };

  // Snapshot 1: provider reports explicit authoritative total 100
  geminiToOpenAIResponse(
    {
      responseId: "resp-2",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "hello" }] } }],
      usageMetadata: { promptTokenCount: 50, candidatesTokenCount: 10, totalTokenCount: 100 },
    },
    state
  );

  assert.equal((state as { usage?: OpenAIUsage }).usage?.total_tokens, 100);

  // Snapshot 2: later snapshot omits totalTokenCount
  const chunks = geminiToOpenAIResponse(
    {
      responseId: "resp-2",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "world" }] }, finishReason: "STOP" }],
      usageMetadata: { promptTokenCount: 50, candidatesTokenCount: 20 },
    },
    state
  ) as Array<{ usage?: OpenAIUsage }>;

  const finalChunk = chunks.find((c) => c.usage);
  assert.ok(finalChunk);
  assert.equal(finalChunk.usage?.prompt_tokens, 50);
  assert.equal(finalChunk.usage?.completion_tokens, 20);
  // Total must retain the authoritative 100 from snapshot 1
  assert.equal(finalChunk.usage?.total_tokens, 100);
});

test("streaming: invalid totalTokenCount falls back to last reported total or derived total (#21320)", () => {
  const state = { toolCalls: new Map() };

  // Snapshot 1: prompt 30, candidates 10, invalid totalTokenCount -1
  geminiToOpenAIResponse(
    {
      responseId: "resp-3",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "hi" }] } }],
      usageMetadata: { promptTokenCount: 30, candidatesTokenCount: 10, totalTokenCount: -1 },
    },
    state
  );

  // Falls back to derived total 40
  assert.equal((state as { usage?: OpenAIUsage }).usage?.total_tokens, 40);

  // Snapshot 2: candidates 15, NaN totalTokenCount
  const chunks = geminiToOpenAIResponse(
    {
      responseId: "resp-3",
      modelVersion: "gemini-2.5-flash",
      candidates: [{ content: { parts: [{ text: "bye" }] }, finishReason: "STOP" }],
      usageMetadata: { promptTokenCount: 30, candidatesTokenCount: 15, totalTokenCount: NaN },
    },
    state
  ) as Array<{ usage?: OpenAIUsage }>;

  const finalChunk = chunks.find((c) => c.usage);
  assert.ok(finalChunk);
  // Recalculates to derived 45
  assert.equal(finalChunk.usage?.total_tokens, 45);
});
