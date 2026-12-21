import test from "node:test";
import assert from "node:assert/strict";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initState } from "../../open-sse/translator/index.ts";
import { openaiToClaudeResponse } from "../../open-sse/translator/response/openai-to-claude.ts";
import { translateNonStreamingResponse } from "../../open-sse/handlers/responseTranslator.ts";

// Providers such as DeepSeek report the cache hit as a flat `prompt_cache_hit_tokens` next to
// `prompt_tokens` (hit + miss), with no `prompt_tokens_details.cached_tokens`.
const FLAT_USAGE = {
  prompt_tokens: 2100,
  prompt_cache_hit_tokens: 2000,
  prompt_cache_miss_tokens: 100,
  completion_tokens: 20,
};

function streamUsage(usage: Record<string, unknown>): Record<string, unknown> | undefined {
  const events = openaiToClaudeResponse(
    { choices: [{ index: 0, delta: { content: "ok" }, finish_reason: "stop" }], usage },
    initState(FORMATS.CLAUDE)
  );
  assert.ok(events);
  return events.find((event) => event.type === "message_delta")?.usage as
    Record<string, unknown> | undefined;
}

test("streaming: a flat prompt_cache_hit_tokens becomes cache_read_input_tokens", () => {
  assert.deepEqual(streamUsage(FLAT_USAGE), {
    input_tokens: 100,
    output_tokens: 20,
    cache_read_input_tokens: 2000,
  });
});

test("streaming: a nested cached_tokens still wins over the flat field", () => {
  const usage = streamUsage({
    ...FLAT_USAGE,
    prompt_tokens_details: { cached_tokens: 1500 },
  });
  assert.equal(usage?.cache_read_input_tokens, 1500);
  assert.equal(usage?.input_tokens, 600);
});

test("streaming: no cache fields still report no cache_read_input_tokens", () => {
  const usage = streamUsage({ prompt_tokens: 50, completion_tokens: 5 });
  assert.equal(usage?.cache_read_input_tokens, undefined);
  assert.equal(usage?.input_tokens, 50);
});

test("non-streaming: a flat prompt_cache_hit_tokens becomes cache_read_input_tokens", () => {
  const result = translateNonStreamingResponse(
    {
      id: "chatcmpl-flat-cache",
      object: "chat.completion",
      model: "synthetic-model",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { ...FLAT_USAGE },
    },
    FORMATS.OPENAI,
    FORMATS.CLAUDE
  ) as { usage: Record<string, unknown> };
  assert.equal(result.usage.cache_read_input_tokens, 2000);
  assert.equal(result.usage.input_tokens, 100);
});
