/**
 * Cache-write alias (CACHE_WRITE_USAGE_ALIAS, opt-in).
 *
 * OpenRouter-shaped clients read `prompt_tokens_details.cache_write_tokens` (Chat) and
 * `input_tokens_details.cache_write_tokens` (Responses). OmniRoute emits the same count as
 * `cache_creation_tokens` only. With the flag on, the alias key is added next to it with the
 * same value. prompt_tokens arithmetic does not change (writes stay out of Claude's prompt_tokens,
 * #2215). With the flag off every usage object must stay byte-identical to before.
 */
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { claudeToOpenAIResponse } from "../../open-sse/translator/response/claude-to-openai.ts";
import { openaiToOpenAIResponsesResponse } from "../../open-sse/translator/response/openai-responses.ts";
import { translateNonStreamingResponse } from "../../open-sse/handlers/responseTranslator.ts";
import { resolveResponsesCacheUsageDetails } from "../../open-sse/utils/resolveResponsesCacheUsageDetails.ts";
import { ZcodeExecutor } from "../../open-sse/executors/zcode.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "CACHE_WRITE_USAGE_ALIAS";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;

let savedEnv: string | undefined;
let savedResolver: unknown;

beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = globalStore[RESOLVER_KEY];
  // Read the flag from the environment only, never from a DB override another suite left behind.
  delete globalStore[RESOLVER_KEY];
  delete process.env[FLAG];
});

afterEach(() => {
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});

type Rec = Record<string, unknown>;

const claudeUsage = {
  input_tokens: 10,
  output_tokens: 0,
  cache_creation_input_tokens: 500,
  cache_read_input_tokens: 2000,
};

function streamDetails(): Rec {
  const state = { toolCalls: new Map() };
  claudeToOpenAIResponse(
    {
      type: "message_start",
      message: {
        id: "msg_synthetic",
        model: "synthetic-model",
        type: "message",
        usage: claudeUsage,
      },
    },
    state
  );
  claudeToOpenAIResponse(
    { type: "message_delta", usage: { output_tokens: 7 }, delta: { stop_reason: "end_turn" } },
    state
  );
  // The terminal chunk with the usage is built at message_stop.
  const chunks = claudeToOpenAIResponse({ type: "message_stop" }, state) as Array<{
    usage?: Rec;
  }>;
  return chunks.at(-1)!.usage!;
}

function nonStreamUsage(): Rec {
  const message = {
    type: "message",
    id: "msg_synthetic",
    model: "synthetic-model",
    content: [{ type: "text", text: "ok" }],
    stop_reason: "end_turn",
    usage: { ...claudeUsage, output_tokens: 7 },
  };
  return (translateNonStreamingResponse(message, FORMATS.CLAUDE, FORMATS.OPENAI) as { usage: Rec })
    .usage;
}

function responsesDetails(): Rec {
  const state = { toolCalls: new Map() } as Rec;
  openaiToOpenAIResponsesResponse(
    {
      choices: [],
      usage: {
        prompt_tokens: 2010,
        completion_tokens: 7,
        prompt_tokens_details: { cached_tokens: 2000, cache_creation_tokens: 500 },
      },
    },
    state
  );
  return (state.responsesUsage as { input_tokens_details: Rec }).input_tokens_details;
}

async function zcodeUsage(): Promise<Rec> {
  const executor = new ZcodeExecutor({
    clientFactory: () => ({
      async start() {},
      async close() {},
      async call(_channel: string, method: string) {
        if (method === "initialize") return { available: true };
        if (method === "getView")
          return {
            providers: [
              {
                providerId: "builtin:zai-coding-plan",
                models: [{ modelId: "GLM-5.3-Flash", config: { enabled: true } }],
              },
            ],
          };
        return {
          text: "ok",
          finishReason: "stop",
          usage: { inputTokens: 100, outputTokens: 5, cacheReadTokens: 60, cacheWriteTokens: 30 },
        };
      },
    }),
  });
  const result = await executor.execute({
    model: "glm-5.3-flash",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {},
  });
  const response = "response" in result ? result.response : result;
  return (await response.json()).usage;
}

describe("cache write alias: flag off (default)", () => {
  test("the flag is registered and defaults to off", () => {
    const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
    assert.ok(def, `${FLAG} must be defined`);
    assert.equal(def.category, "runtime");
    assert.equal(def.type, "boolean");
    assert.equal(def.defaultValue, "false");
    assert.equal(def.requiresRestart, false);
  });

  test("Claude stream keeps cache_creation_tokens only", () => {
    const usage = streamDetails();
    assert.deepEqual(usage.prompt_tokens_details, {
      cached_tokens: 2000,
      cache_creation_tokens: 500,
      cache_creation_in_prompt: false,
    });
  });

  test("Claude non-stream keeps cache_creation_tokens only", () => {
    assert.deepEqual(nonStreamUsage().prompt_tokens_details, {
      cached_tokens: 2000,
      cache_creation_tokens: 500,
      cache_creation_in_prompt: false,
    });
  });

  test("Responses face keeps cache_creation_tokens only", () => {
    assert.equal("cache_write_tokens" in responsesDetails(), false);
    assert.equal(
      "cache_write_tokens" in
        (resolveResponsesCacheUsageDetails({ cache_creation_input_tokens: 500 }) as Rec),
      false
    );
  });

  test("zcode usage keeps cached_tokens only", async () => {
    assert.deepEqual((await zcodeUsage()).prompt_tokens_details, { cached_tokens: 60 });
  });
});

describe("cache write alias: flag on", () => {
  test("Claude stream adds cache_write_tokens; prompt_tokens does not change", () => {
    process.env[FLAG] = "true";
    const usage = streamDetails();
    assert.deepEqual(usage.prompt_tokens_details, {
      cached_tokens: 2000,
      cache_creation_tokens: 500,
      cache_write_tokens: 500,
      cache_creation_in_prompt: false,
    });
    assert.equal(usage.prompt_tokens, 2010);
    assert.equal(usage.total_tokens, 2017);
  });

  test("Claude non-stream adds cache_write_tokens; prompt_tokens does not change", () => {
    process.env[FLAG] = "1";
    const usage = nonStreamUsage();
    assert.deepEqual(usage.prompt_tokens_details, {
      cached_tokens: 2000,
      cache_creation_tokens: 500,
      cache_write_tokens: 500,
      cache_creation_in_prompt: false,
    });
    assert.equal(usage.prompt_tokens, 2010);
  });

  test("Responses face adds input_tokens_details.cache_write_tokens", () => {
    process.env[FLAG] = "true";
    const details = responsesDetails();
    assert.equal(details.cache_creation_tokens, 500);
    assert.equal(details.cache_write_tokens, 500);
    assert.equal(details.cached_tokens, 2000);
  });

  test("a usage with no cache write gets no alias", () => {
    process.env[FLAG] = "true";
    assert.equal(
      "cache_write_tokens" in
        (resolveResponsesCacheUsageDetails({ cache_creation_input_tokens: 0 }) ?? {}),
      false
    );
  });

  test("zcode usage surfaces the written tokens, counted inside prompt_tokens", async () => {
    process.env[FLAG] = "true";
    const usage = await zcodeUsage();
    assert.deepEqual(usage.prompt_tokens_details, {
      cached_tokens: 60,
      cache_creation_tokens: 30,
      cache_write_tokens: 30,
      cache_creation_in_prompt: true,
    });
    assert.equal(usage.prompt_tokens, 100);
  });

  test("a DB override read through the registered resolver turns it on", () => {
    globalStore[RESOLVER_KEY] = (key: string) => key === FLAG;
    assert.equal((streamDetails().prompt_tokens_details as Rec).cache_write_tokens, 500);
  });
});
