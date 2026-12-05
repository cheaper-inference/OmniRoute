/**
 * A Claude-format client served by an OpenAI-format upstream (streaming).
 *
 * The OpenAI→Claude translator projects the provider usage onto Anthropic
 * semantics: `input_tokens` = prompt_tokens - cache_read (the uncached part),
 * with `cache_read_input_tokens` beside it. That projection is correct for the
 * client wire — Claude clients add the cache counter themselves — but it used
 * to REPLACE `state.usage`, the object streaming accounting reads.
 * `finalizeStreamingUsage(..., format="openai")` then wrote
 * `prompt_tokens = input_tokens`, so call_logs recorded only the uncached tail
 * (a 103152-token prompt with 102656 cached was logged as input=496).
 *
 * Keep the provider's full prompt on `state.usage` for accounting and strip it
 * from the client-facing message_delta usage.
 *
 * Runner: node --import tsx/esm --test tests/unit/openai-to-claude-stream-full-prompt-accounting.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";

const { openaiToClaudeResponse } =
  await import("../../open-sse/translator/response/openai-to-claude.ts");
const { resolveStreamAccountingUsage } =
  await import("../../open-sse/utils/streamAccountingUsage.ts");
const { getLoggedInputTokens } = await import("../../src/lib/usage/tokenAccounting.ts");

function newState() {
  return {
    toolCalls: new Map(),
    messageId: "msg_full_prompt",
    model: "deepseek-v4-1-flash-261017",
  } as Record<string, unknown>;
}

function accountingOf(state: Record<string, unknown>) {
  return resolveStreamAccountingUsage({
    usage: state.usage as never,
    native: false,
    nativeUsage: null,
    body: { messages: [{ role: "user", content: "hello" }] },
    contentLength: 1024,
    format: "openai",
  });
}

test("accounting keeps the provider's full prompt; client keeps the Anthropic projection", () => {
  const state = newState();
  openaiToClaudeResponse({ choices: [{ index: 0, delta: { content: "ok" } }] }, state);
  const out = openaiToClaudeResponse(
    {
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      // OpenAI-compatible upstreams report prompt_tokens inclusive of the cache
      // read (standard OpenAI semantics). 496 uncached + 102656 cached.
      usage: {
        prompt_tokens: 103152,
        completion_tokens: 1210,
        prompt_tokens_details: { cached_tokens: 102656 },
      },
    },
    state
  ) as Array<Record<string, unknown>>;

  // Accounting view: full provider prompt + cache subset.
  assert.equal((state.usage as Record<string, unknown>).prompt_tokens, 103152);
  assert.equal((state.usage as Record<string, unknown>).input_tokens, 496);
  assert.equal((state.usage as Record<string, unknown>).cache_read_input_tokens, 102656);
  const accounting = accountingOf(state);
  assert.equal(accounting?.prompt_tokens, 103152);
  assert.equal(getLoggedInputTokens(state.usage), 103152);
  assert.equal(getLoggedInputTokens(accounting), 103152);

  // Client view: Anthropic usage shape only, no full-prompt accounting fields.
  const delta = out.find((event) => event?.type === "message_delta");
  assert.ok(delta, "message_delta emitted");
  const usage = delta.usage as Record<string, unknown>;
  assert.equal(usage.input_tokens, 496);
  assert.equal(usage.cache_read_input_tokens, 102656);
  assert.equal(usage.prompt_tokens, undefined);
  assert.equal(usage.total_tokens, undefined);
});

test("cache creation outside the prompt is part of the full prompt", () => {
  const state = newState();
  openaiToClaudeResponse(
    {
      choices: [],
      usage: {
        prompt_tokens: 1000,
        completion_tokens: 5,
        prompt_tokens_details: {
          cached_tokens: 400,
          cache_creation_tokens: 100,
          cache_creation_in_prompt: false,
        },
      },
    },
    state
  );

  // Anthropic client projection: input = 1000 - 400 (creation is outside the prompt).
  assert.equal((state.usage as Record<string, unknown>).input_tokens, 600);
  // Accounting: full prompt = uncached + cache read + cache creation.
  assert.equal((state.usage as Record<string, unknown>).prompt_tokens, 1100);
  assert.equal(getLoggedInputTokens(state.usage), 1100);
});

test("no-cache OpenAI streams keep prompt_tokens for accounting", () => {
  const state = newState();
  openaiToClaudeResponse(
    {
      choices: [{ index: 0, delta: { content: "hi" } }],
      usage: { prompt_tokens: 100, completion_tokens: 10 },
    },
    state
  );
  assert.equal((state.usage as Record<string, unknown>).prompt_tokens, 100);
  assert.equal((state.usage as Record<string, unknown>).input_tokens, 100);
  assert.equal(getLoggedInputTokens(state.usage), 100);
});

test("client message_delta never carries the accounting-only prompt", () => {
  const state = newState();
  const out = openaiToClaudeResponse(
    {
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      usage: {
        prompt_tokens: 632,
        completion_tokens: 89,
        prompt_tokens_details: { cached_tokens: 512 },
      },
    },
    state
  ) as Array<Record<string, unknown>>;
  const delta = out.find((event) => event?.type === "message_delta") as Record<string, unknown>;
  assert.deepEqual(delta.usage, {
    input_tokens: 120,
    output_tokens: 89,
    cache_read_input_tokens: 512,
  });
});

test("a partial follow-up snapshot keeps the retained cache-creation total", () => {
  const state = newState();
  openaiToClaudeResponse(
    {
      choices: [],
      usage: {
        prompt_tokens: 1000,
        completion_tokens: 5,
        prompt_tokens_details: {
          cached_tokens: 400,
          cache_creation_tokens: 100,
          cache_creation_in_prompt: false,
        },
      },
    },
    state
  );
  assert.equal((state.usage as Record<string, unknown>).prompt_tokens, 1100);

  // The next snapshot repeats the prompt and cache read but omits the creation total.
  openaiToClaudeResponse(
    {
      choices: [],
      usage: {
        prompt_tokens: 1000,
        completion_tokens: 6,
        prompt_tokens_details: { cached_tokens: 400 },
      },
    },
    state
  );
  assert.equal((state.usage as Record<string, unknown>).cache_creation_input_tokens, 100);
  assert.equal((state.usage as Record<string, unknown>).prompt_tokens, 1100);
  assert.equal(getLoggedInputTokens(state.usage), 1100);
});
