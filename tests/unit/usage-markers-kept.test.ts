// Usage objects are rebuilt on their way from the provider body to billing and reporting. Three
// facts must survive that: a count was estimated, the provider left a count out, and a cache write
// sits outside the prompt count (`cache_creation_in_prompt: false`).
import test from "node:test";
import assert from "node:assert/strict";

import { applyServerOwnedToolLoopIfNeeded } from "../../open-sse/handlers/chatCore/serverOwnedToolLoopWire.ts";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { extractUsageFromResponse } from "../../open-sse/handlers/usageExtractor.ts";
import { toReportedUsage } from "../../open-sse/services/emissary/usageReporter.ts";
import { pickCacheCreationInPrompt } from "../../open-sse/utils/pickCacheCreationTokens.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { readUsageEvidence } from "../../open-sse/utils/usageEvidence.ts";
import { extractUsage, isEstimatedUsage } from "../../open-sse/utils/usageTracking.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { aggregateProviderLegUsage } from "../../src/lib/skills/serverOwnedToolLoop.ts";
import type {
  NonStreamingProviderLegResult,
  ProviderLegUsage,
} from "../../src/lib/skills/toolLoopTypes.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { getPromptCacheCreationTokensOrNull } from "../../src/lib/usage/tokenAccounting.ts";
import { baseInput, makeExecutorResult } from "./_helpers/nonStreamingProviderLegFixtures.ts";

test.after(() => resetDbInstance());

type JsonRecord = Record<string, unknown>;

const HOST = { reportsUsage: () => true };
// $1 per input token and nothing for the rest: the cost is the number of priced input tokens.
const INPUT_ONLY = { input: 1_000_000, cached: 0, cache_creation: 0, output: 0 };
const OUTSIDE = { cache_creation_tokens: 4, cache_creation_in_prompt: false };

const source = (usage: unknown, field: "input" | "output") =>
  readUsageEvidence(usage)?.[field].source;

// ─── Non-streaming extraction ───────────────────────────────────────────

test("Responses body: an estimate stays an estimate", () => {
  const usage = extractUsageFromResponse(
    { usage: { input_tokens: 10, output_tokens: 5, estimated: true } },
    "openai"
  );
  assert.equal(isEstimatedUsage(usage), true);
  assert.equal(usage.prompt_tokens, 10);
  assert.equal(usage.completion_tokens, 5);
});

test("Responses body: a missing output count is unknown, not a reported 0", () => {
  const usage = extractUsageFromResponse({ usage: { input_tokens: 10 } }, "openai");
  assert.equal(source(usage, "input"), "reported");
  assert.equal(source(usage, "output"), "unknown");
  assert.equal(usage.completion_tokens, 0);
});

test("Responses body: a cache write under the nested alias is still counted", () => {
  const usage = extractUsageFromResponse(
    { usage: { input_tokens: 10, input_tokens_details: { cache_creation_input_tokens: 4 } } },
    "openai"
  );
  assert.equal(getPromptCacheCreationTokensOrNull(usage), 4);
});

test("Responses body: a cache write outside the prompt keeps its flag and is not subtracted", () => {
  const usage = extractUsageFromResponse(
    { usage: { input_tokens: 10, output_tokens: 5, input_tokens_details: OUTSIDE } },
    "openai"
  );
  assert.equal(pickCacheCreationInPrompt(usage), false);
  assert.equal(usage.prompt_tokens, 10);
  assert.equal(usage.cache_creation_input_tokens, 4);
  // Without the flag the cost step priced 10 - 4 input tokens.
  assert.equal(computeCostFromPricing(INPUT_ONLY, usage), 10);
});

test("Gemini body: a missing output count is unknown, both counts are reported", () => {
  const partial = extractUsageFromResponse({ usageMetadata: { promptTokenCount: 10 } }, "gemini");
  assert.equal(source(partial, "input"), "reported");
  assert.equal(source(partial, "output"), "unknown");
  assert.equal(partial.completion_tokens, 0);

  const full = extractUsageFromResponse(
    { usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 5 } },
    "gemini"
  );
  assert.equal(source(full, "input"), "reported");
  assert.equal(source(full, "output"), "reported");
});

// ─── Tool-loop leg ──────────────────────────────────────────────────────

const chatBody = (usage: JsonRecord, message: JsonRecord = { content: "Hello!" }) => ({
  id: "chatcmpl-test",
  choices: [{ message: { role: "assistant", ...message }, finish_reason: "stop" }],
  usage,
});

async function okLeg(body: JsonRecord, phase: "initial" | "follow-up" = "initial") {
  const leg = await runNonStreamingProviderLeg(
    baseInput({ phase, executeProviderRequest: async () => makeExecutorResult(body) })
  );
  assert.equal(leg.kind, "ok");
  return leg as Extract<NonStreamingProviderLegResult, { kind: "ok" }>;
}

test("leg usage: an estimate stays an estimate", async () => {
  const { usage } = await okLeg(
    chatBody({ prompt_tokens: 10, completion_tokens: 5, estimated: true })
  );
  assert.equal(isEstimatedUsage(usage), true);
  assert.equal(usage?.prompt_tokens, 10);
  assert.equal(usage?.total_tokens, 15);
});

test("leg usage: an unknown output count stays unknown", async () => {
  const { usage } = await okLeg(chatBody({ prompt_tokens: 10 }));
  assert.equal(source(usage, "input"), "reported");
  assert.equal(source(usage, "output"), "unknown");
  assert.equal(usage?.completion_tokens, 0);
});

test("leg usage: a cache write outside the prompt keeps its flag", async () => {
  const { usage } = await okLeg(
    chatBody({ prompt_tokens: 10, completion_tokens: 5, prompt_tokens_details: OUTSIDE })
  );
  assert.equal(pickCacheCreationInPrompt(usage), false);
  assert.equal(usage?.cache_creation_input_tokens, 4);
});

// ─── Sum over the tool loop ─────────────────────────────────────────────

const legUsage = (raw: JsonRecord): ProviderLegUsage =>
  extractUsageFromResponse({ usage: { completion_tokens: 5, ...raw } }, "openai");
const real = () => legUsage({ prompt_tokens: 10 });

test("sum: one estimated leg makes the sum an estimate", () => {
  const sum = aggregateProviderLegUsage([real(), legUsage({ prompt_tokens: 20, estimated: true })]);
  assert.equal(isEstimatedUsage(sum), true);
  assert.equal(sum.prompt_tokens, 30);
  assert.equal(sum.completion_tokens, 10);
});

test("sum: reported legs stay reported", () => {
  const sum = aggregateProviderLegUsage([real(), real()]);
  assert.equal(isEstimatedUsage(sum), false);
  assert.equal(source(sum, "input"), "reported");
  assert.equal(source(sum, "output"), "reported");
});

test("sum: a leg without usage leaves the total unknown", () => {
  const sum = aggregateProviderLegUsage([real(), null]);
  assert.equal(source(sum, "input"), "unknown");
  assert.equal(source(sum, "output"), "unknown");
  assert.equal(sum.prompt_tokens, 10);
  assert.equal(toReportedUsage(sum, "openai", HOST), null);
});

test("sum: an estimate next to a leg without usage is still an estimate", () => {
  const sum = aggregateProviderLegUsage([legUsage({ prompt_tokens: 20, estimated: true }), null]);
  assert.equal(isEstimatedUsage(sum), true);
  assert.equal(source(sum, "input"), "unknown");
});

test("sum: an unknown output count in one leg stays unknown", () => {
  const sum = aggregateProviderLegUsage([
    real(),
    legUsage({ prompt_tokens: 10, completion_tokens: undefined }),
  ]);
  assert.equal(source(sum, "input"), "reported");
  assert.equal(source(sum, "output"), "unknown");
});

test("sum: the cache-write flag is kept when it holds for every write", () => {
  const outside = () => legUsage({ prompt_tokens: 10, prompt_tokens_details: OUTSIDE });
  const sum = aggregateProviderLegUsage([outside(), outside()]);
  assert.equal(pickCacheCreationInPrompt(sum), false);
  assert.equal(sum.cache_creation_input_tokens, 8);
  assert.equal(computeCostFromPricing(INPUT_ONLY, sum), 20);

  // A provider only sends the flag with a write, so a leg without one says nothing about it.
  assert.equal(pickCacheCreationInPrompt(aggregateProviderLegUsage([outside(), real()])), false);

  const inside = legUsage({
    prompt_tokens: 10,
    prompt_tokens_details: { cache_creation_tokens: 4 },
  });
  assert.equal(
    pickCacheCreationInPrompt(aggregateProviderLegUsage([outside(), inside])),
    undefined
  );
});

// ─── Streaming extraction ───────────────────────────────────────────────

const streamed = { cached_tokens: 3, ...OUTSIDE };
for (const [name, chunk] of [
  [
    "OpenAI chunk",
    { usage: { prompt_tokens: 10, completion_tokens: 5, prompt_tokens_details: streamed } },
  ],
  [
    "Responses event",
    {
      type: "response.completed",
      response: {
        usage: { input_tokens: 10, output_tokens: 5, input_tokens_details: streamed },
      },
    },
  ],
] as const) {
  test(`${name}: a cache write outside the prompt keeps its flag and is not subtracted`, () => {
    const usage = extractUsage(chunk);
    assert.equal(pickCacheCreationInPrompt(usage), false);
    assert.equal(usage?.prompt_tokens, 10);
    assert.deepEqual(toReportedUsage(usage, "openai", HOST), {
      input_tokens: 7,
      output_tokens: 5,
      cache_read_input_tokens: 3,
      cache_creation_input_tokens: 4,
    });
    assert.equal(computeCostFromPricing(INPUT_ONLY, usage), 7);
  });
}

// ─── Client bodies ──────────────────────────────────────────────────────

test("a tool-loop answer carries none of the summed usage's markers", async () => {
  const initialLeg = await okLeg(
    chatBody(
      { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15, estimated: true },
      {
        content: null,
        tool_calls: [
          { id: "call_1", type: "function", function: { name: "memory_search", arguments: "{}" } },
        ],
      }
    )
  );
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: true,
    stream: false,
    isResponsesEndpoint: false,
    sourceFormat: "openai",
    initialLeg,
    sourceBody: { model: "gpt-4o", messages: [{ role: "user", content: "hi" }] },
    skillsModelId: "openai",
    executionContext: {
      apiKeyId: "k",
      sessionId: "s",
      requestId: "r",
      builtinToolNames: ["memory_search"],
    },
    followUpLeg: () =>
      okLeg(chatBody({ prompt_tokens: 20, completion_tokens: 5, total_tokens: 25 }), "follow-up"),
    executeServerOwned: async (calls) =>
      calls.map(({ id, name }) => ({ id, name, result: {}, replayed: false })),
    logReceipt: () => {},
  });
  assert.equal(result.kind, "ok");
  if (result.kind !== "ok") return;
  assert.equal(isEstimatedUsage(result.usage), true);
  assert.equal(result.usage?.prompt_tokens, 30);
  assert.deepEqual((result.leg.response as JsonRecord).usage, {
    prompt_tokens: 20,
    completion_tokens: 5,
    total_tokens: 25,
  });
});

test("the flag kept for billing doesn't change the usage chunk a streaming client gets", async () => {
  let billed: unknown;
  const chunks = [
    { choices: [{ index: 0, delta: { content: "ok" }, finish_reason: null }] },
    { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
    {
      choices: [],
      usage: {
        prompt_tokens: 10,
        completion_tokens: 5,
        total_tokens: 15,
        prompt_tokens_details: streamed,
      },
    },
  ].map(
    (chunk) => `data: ${JSON.stringify({ id: "c", object: "chat.completion.chunk", ...chunk })}`
  );
  const body = new Response([...chunks, "data: [DONE]", ""].join("\n\n")).body;
  assert.ok(body);
  const text = await new Response(
    body.pipeThrough(
      createSSEStream({
        mode: "passthrough",
        sourceFormat: "openai",
        targetFormat: "openai",
        clientResponseFormat: "openai",
        provider: "openai-compatible-fixture",
        model: "fixture-model",
        onComplete: ({ usage }: { usage: unknown }) => {
          billed = usage;
        },
      })
    )
  ).text();
  const sent = text
    .split("\n")
    .filter((line) => line.startsWith("data: {") && line.includes('"usage":{'))
    .map((line) => JSON.parse(line.slice(6)).usage);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].prompt_tokens_details, { cached_tokens: 3 });
  assert.equal(sent[0].cache_creation_input_tokens, 4);
  assert.equal(pickCacheCreationInPrompt(billed as JsonRecord), false);
});
