import assert from "node:assert/strict";
import test from "node:test";
import { openaiToClaudeResponse } from "../../open-sse/translator/response/openai-to-claude.ts";
import { translateNonStreamingResponse } from "../../open-sse/handlers/responseTranslator.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("SSE and JSON pick identical cache-read counters when cached_tokens is 0 and cache_read_input_tokens is 20 (#21328)", () => {
  const usagePayload = {
    prompt_tokens: 100,
    completion_tokens: 7,
    cached_tokens: 0,
    cache_read_input_tokens: 20,
  };

  // 1. Non-streaming (JSON) path
  const jsonResponse = translateNonStreamingResponse(
    {
      id: "chatcmpl-test-21328",
      choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: usagePayload,
    },
    FORMATS.OPENAI,
    FORMATS.CLAUDE
  );

  // 2. Streaming (SSE) path
  const state: Record<string, unknown> & { toolCalls: Map<number, unknown>; usage?: unknown } = {
    toolCalls: new Map(),
  };
  openaiToClaudeResponse(
    {
      id: "chatcmpl-test-21328",
      choices: [],
      usage: usagePayload,
    },
    state
  );

  // Both must report 0 cached and 100 fresh input tokens per the JSON precedence
  const expectedUsage = {
    input_tokens: 100,
    output_tokens: 7,
    cache_read_input_tokens: 0,
  };

  assert.deepEqual(jsonResponse.usage, expectedUsage);
  assert.deepEqual(state.usage, expectedUsage);
});

test("SSE and JSON pick identical legacy flat cached_tokens when isolated (#21328)", () => {
  const usagePayload = {
    prompt_tokens: 80,
    completion_tokens: 5,
    cached_tokens: 30,
  };

  const jsonResponse = translateNonStreamingResponse(
    {
      id: "chatcmpl-test-21328-flat",
      choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: usagePayload,
    },
    FORMATS.OPENAI,
    FORMATS.CLAUDE
  );

  const state: Record<string, unknown> & { toolCalls: Map<number, unknown>; usage?: unknown } = {
    toolCalls: new Map(),
  };
  openaiToClaudeResponse(
    {
      id: "chatcmpl-test-21328-flat",
      choices: [],
      usage: usagePayload,
    },
    state
  );

  const expectedUsage = {
    input_tokens: 50,
    output_tokens: 5,
    cache_read_input_tokens: 30,
  };

  assert.deepEqual(jsonResponse.usage, expectedUsage);
  assert.deepEqual(state.usage, expectedUsage);
});

test("SSE clamping preserves explicit zero vs fabricated zero (#21328)", () => {
  const state: Record<string, unknown> & { toolCalls: Map<number, unknown>; usage?: unknown } = {
    toolCalls: new Map(),
  };
  openaiToClaudeResponse(
    {
      id: "chatcmpl-test-21328-clamped",
      choices: [],
      usage: {
        prompt_tokens: 0,
        completion_tokens: 7,
        prompt_tokens_details: { cached_tokens: 43264 },
      },
    },
    state
  );

  // When promptTokens is 0 and cached_tokens was 43264, clamped cache is 0,
  // but reportedCacheReadTokens was not 0, so it must not fabricate cache_read_input_tokens: 0
  assert.deepEqual(state.usage, {
    input_tokens: 0,
    output_tokens: 7,
  });
});
