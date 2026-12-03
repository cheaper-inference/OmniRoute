/**
 * Regression coverage for #13746.
 *
 * Non-streaming Chat/Responses callers pass provider usage through normalizeUsage()
 * before calculateCost(). Nested cache-read counters were dropped at that boundary,
 * so the calculator charged the whole prompt at the normal input rate.
 *
 * Pricing and usage below are synthetic: input=$10/M, cache-read=$1/M,
 * output=$50/M; 100,000 input tokens with 99,000 cached tokens must cost $0.109.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-read-13746-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { normalizeUsage, sanitizeProviderUsageForRequest } =
  await import("../../open-sse/utils/usageTracking.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { normalizeResponsesContextUsage } =
  await import("../../open-sse/utils/normalizeResponsesContextUsage.ts");
const { calculateCost } = await import("../../src/lib/usage/costCalculator.ts");

const PROVIDER = "synthetic-cache-read-13746";
const MODEL = "synthetic-cache-read-model-13746";
const PRICING = { input: 10, cached: 1, output: 50 };

function seedSyntheticPricing(): void {
  core
    .getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("pricing", PROVIDER, JSON.stringify({ [MODEL]: PRICING }));
}

async function costOf(usage: Record<string, unknown>): Promise<number> {
  return calculateCost(PROVIDER, MODEL, normalizeUsage(usage));
}

async function readSse(chunks: string[], options: Record<string, unknown> = {}): Promise<string> {
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
      controller.close();
    },
  });
  return new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        sourceFormat: "openai-responses",
        targetFormat: "openai",
        clientResponseFormat: "openai-responses",
        provider: PROVIDER,
        model: MODEL,
        ...options,
      })
    )
  ).text();
}

function assertCost(actual: number, expected: number): void {
  assert.ok(Math.abs(actual - expected) < Number.EPSILON, `${actual} !== ${expected}`);
}

test.before(() => {
  seedSyntheticPricing();
});

test.after(async () => {
  await new Promise((resolve) => setTimeout(resolve, 50));
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("implausible usage repair clears nested cache-read details before normalization", () => {
  const claude = sanitizeProviderUsageForRequest(
    {
      input_tokens: 1_000,
      cache_read_input_tokens: 336_000,
      prompt_tokens_details: { cached_tokens: 336_000, cache_creation_tokens: 12 },
    },
    {},
    "claude"
  );
  assert.ok((claude?.input_tokens ?? 0) > 0);
  assert.equal(claude?.cache_read_input_tokens, undefined);
  assert.equal(claude?.prompt_tokens_details?.cached_tokens, undefined);
  assert.equal(claude?.prompt_tokens_details?.cache_creation_tokens, undefined);

  const responses = sanitizeProviderUsageForRequest(
    {
      input_tokens: 336_000,
      input_tokens_details: { cached_tokens: 336_000, cache_creation_tokens: 12 },
    },
    {},
    "openai-responses"
  );
  assert.ok((responses?.input_tokens ?? 0) > 0);
  assert.equal(responses?.input_tokens_details?.cached_tokens, undefined);
  assert.equal(responses?.input_tokens_details?.cache_creation_tokens, undefined);
  assert.equal(claude?.usage_evidence?.cacheRead.source, "unknown");
  assert.equal(claude?.usage_evidence?.cacheCreation.source, "unknown");
  assert.equal(responses?.usage_evidence?.cacheRead.source, "unknown");
  assert.equal(responses?.usage_evidence?.cacheCreation.source, "unknown");
});

test("Responses SSE metadata uses normalized nested cache-read usage", async () => {
  const previous = process.env.OMNIROUTE_SSE_COMMENTS;
  process.env.OMNIROUTE_SSE_COMMENTS = "on";
  let completed: { usage?: Record<string, unknown> } | undefined;
  try {
    const upstreamUsage = {
      prompt_tokens: 100_000,
      completion_tokens: 0,
      total_tokens: 100_000,
      prompt_tokens_details: { cached_tokens: 99_000 },
    };
    const chatChunk = (payload: Record<string, unknown>) =>
      `data: ${JSON.stringify({
        id: "chatcmpl-cache-read-13746",
        object: "chat.completion.chunk",
        created: 1,
        model: MODEL,
        ...payload,
      })}\n\n`;
    const output = await readSse(
      [
        chatChunk({
          choices: [
            { index: 0, delta: { role: "assistant", content: "done" }, finish_reason: null },
          ],
        }),
        chatChunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
        chatChunk({ choices: [], usage: upstreamUsage }),
        "data: [DONE]\n\n",
      ],
      {
        onComplete(payload: { usage?: Record<string, unknown> }) {
          completed = payload;
        },
      }
    );

    // Visible output makes the reported zero incomplete: 4 characters estimate 2 tokens.
    assert.match(output, /: x-omniroute-response-cost=0\.1091000000/);
    assert.match(output, /: x-omniroute-tokens-out=2/);
    const terminalEvent = output
      .split("\n")
      .filter((line) => line.startsWith("data: "))
      .map((line) => JSON.parse(line.slice(6)) as Record<string, unknown>)
      .find((event) => event.type === "response.completed") as
      { response?: { usage?: Record<string, unknown> } } | undefined;
    assert.ok(terminalEvent, "expected a terminal response.completed event");
    const clientResponseUsage = terminalEvent.response?.usage;
    assert.ok(clientResponseUsage, "expected response.completed response.usage");
    const expectedUsage = normalizeResponsesContextUsage({
      input_tokens: 100_000,
      output_tokens: 2,
      total_tokens: 100_000,
      input_tokens_details: { cached_tokens: 99_000 },
    });
    assert.equal(clientResponseUsage.input_tokens, expectedUsage.input_tokens);
    assert.equal(clientResponseUsage.output_tokens, expectedUsage.output_tokens);
    assert.equal(clientResponseUsage.total_tokens, expectedUsage.total_tokens);
    assert.deepEqual(clientResponseUsage.input_tokens_details, expectedUsage.input_tokens_details);
    assert.equal(clientResponseUsage.estimated, undefined);
    assert.equal(clientResponseUsage.usage_evidence, undefined);
    const evidence = completed?.usage?.usage_evidence as
      { output?: { source?: string; method?: string } } | undefined;
    assert.equal(evidence?.output?.source, "estimated");
    assert.equal(evidence?.output?.method, "observed_characters");
    assert.equal(completed?.usage?.estimated, true);
  } finally {
    if (previous === undefined) delete process.env.OMNIROUTE_SSE_COMMENTS;
    else process.env.OMNIROUTE_SSE_COMMENTS = previous;
  }
});

test("Chat nested prompt_tokens_details.cached_tokens reaches cost calculation", async () => {
  const usage = normalizeUsage({
    prompt_tokens: 100_000,
    completion_tokens: 0,
    prompt_tokens_details: { cached_tokens: 99_000 },
  });

  assert.equal(usage?.cached_tokens, 99_000);
  assertCost(await calculateCost(PROVIDER, MODEL, usage), 0.109);
});

test("Responses nested input_tokens_details.cached_tokens reaches cost calculation", async () => {
  const usage = normalizeUsage({
    input_tokens: 100_000,
    output_tokens: 0,
    input_tokens_details: { cached_tokens: 99_000 },
  });

  assert.equal(usage?.cached_tokens, 99_000);
  assertCost(await calculateCost(PROVIDER, MODEL, usage), 0.109);
});

test("flat cache-read fields retain their existing cost semantics", async () => {
  assertCost(
    await costOf({ prompt_tokens: 100_000, cached_tokens: 99_000, completion_tokens: 0 }),
    0.109
  );
  assertCost(
    await costOf({ input_tokens: 100_000, cache_read_input_tokens: 99_000, output_tokens: 0 }),
    0.109
  );
});

test("an explicit zero cache-read count wins over a nested fallback", async () => {
  const usage = normalizeUsage({
    prompt_tokens: 100_000,
    prompt_tokens_details: { cached_tokens: 99_000 },
    cached_tokens: 0,
  });

  assert.equal(usage?.cached_tokens, 0);
  assert.equal(await calculateCost(PROVIDER, MODEL, usage), 1);
});

test("missing or non-finite cache-read fields stay omitted", async () => {
  const missing = normalizeUsage({ prompt_tokens: 100_000, completion_tokens: 0 });
  assert.equal(Object.hasOwn(missing ?? {}, "cached_tokens"), false);
  assert.equal(Object.hasOwn(missing ?? {}, "cache_read_input_tokens"), false);
  assert.equal(await calculateCost(PROVIDER, MODEL, missing), 1);

  const nonFinite = normalizeUsage({
    prompt_tokens: 100_000,
    input_tokens_details: { cached_tokens: Number.NaN },
  });
  assert.equal(Object.hasOwn(nonFinite ?? {}, "cached_tokens"), false);
  assert.equal(await calculateCost(PROVIDER, MODEL, nonFinite), 1);
});

test("nested cache-creation remains compatible with cache-read normalization", async () => {
  const usage = normalizeUsage({
    input_tokens: 100_000,
    output_tokens: 0,
    input_tokens_details: {
      cached_tokens: 99_000,
      cache_creation_tokens: 5,
    },
  });

  assert.equal(usage?.cached_tokens, 99_000);
  assert.equal(usage?.cache_creation_input_tokens, 5);
  assertCost(await calculateCost(PROVIDER, MODEL, usage), 0.109);
});
