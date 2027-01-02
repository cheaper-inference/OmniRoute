import assert from "node:assert/strict";
import test from "node:test";
import { foldClaudeCompactionUsage } from "../../open-sse/utils/claudeCompactionUsage.ts";
import { createNativeClaudeUsageTracker } from "../../open-sse/utils/nativeClaudeUsage.ts";
import { extractUsageFromResponse } from "../../open-sse/handlers/usageExtractor.ts";
import { sanitizeUsagePayloadForRequest } from "../../open-sse/utils/usageTracking.ts";
import { repairClaudeFinalWireUsage } from "../../open-sse/utils/streamUsageMerge.ts";
import { readCacheWriteUsage } from "../../open-sse/utils/cacheWriteUsage.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

// On-demand compaction (`compaction: {type: "summarize"}`): every top-level counter is 0 and the
// tokens Anthropic bills are only in the compaction iteration.
const onDemand = () => ({
  input_tokens: 0,
  output_tokens: 0,
  cache_creation_input_tokens: 0,
  cache_read_input_tokens: 0,
  iterations: [
    {
      type: "compaction",
      input_tokens: 394,
      output_tokens: 362,
      cache_read_input_tokens: 8437,
      cache_creation_input_tokens: 0,
    },
  ],
});

// Threshold compaction: the top level equals the message iteration, which must not count twice.
const threshold = () => ({
  input_tokens: 23000,
  output_tokens: 1000,
  cache_read_input_tokens: 500,
  cache_creation_input_tokens: 0,
  iterations: [
    { type: "compaction", input_tokens: 180000, output_tokens: 3500 },
    { type: "message", input_tokens: 23000, output_tokens: 1000, cache_read_input_tokens: 500 },
  ],
});

test("foldClaudeCompactionUsage adds only compaction iterations and never mutates its input", () => {
  const usage = threshold();
  const folded = foldClaudeCompactionUsage(usage);
  assert.equal(folded.input_tokens, 203000);
  assert.equal(folded.output_tokens, 4500);
  assert.equal(folded.cache_read_input_tokens, 500);
  assert.equal(usage.input_tokens, 23000);
  assert.equal(usage.output_tokens, 1000);

  const plain = { input_tokens: 12, output_tokens: 7 };
  assert.equal(foldClaudeCompactionUsage(plain), plain);
  const noCompaction = {
    input_tokens: 12,
    output_tokens: 7,
    iterations: [{ type: "message", input_tokens: 12, output_tokens: 7 }],
  };
  assert.equal(foldClaudeCompactionUsage(noCompaction), noCompaction);
});

test("non-streaming Claude usage includes compaction iterations", () => {
  const summarize = extractUsageFromResponse({ type: "message", usage: onDemand() }, "claude");
  assert.equal(summarize.prompt_tokens, 394 + 8437);
  assert.equal(summarize.completion_tokens, 362);
  assert.equal(summarize.cache_read_input_tokens, 8437);

  const compacted = extractUsageFromResponse({ type: "message", usage: threshold() }, "anthropic");
  assert.equal(compacted.prompt_tokens, 203000 + 500);
  assert.equal(compacted.completion_tokens, 4500);
});

test("native Claude stream receipts include compaction iterations", () => {
  const summarize = createNativeClaudeUsageTracker(null);
  summarize.observe({
    type: "message_start",
    message: { usage: { input_tokens: 0, output_tokens: 0 } },
  });
  summarize.observe({
    type: "message_delta",
    delta: { stop_reason: "compaction" },
    usage: onDemand(),
  });
  const summarizeUsage = summarize.getUsage();
  assert.equal(summarizeUsage?.prompt_tokens, 394 + 8437);
  assert.equal(summarizeUsage?.completion_tokens, 362);
  assert.equal(summarizeUsage?.cache_read_input_tokens, 8437);

  const compacted = createNativeClaudeUsageTracker(null);
  compacted.observe({
    type: "message_start",
    message: { usage: { input_tokens: 23000, output_tokens: 1 } },
  });
  // Delta counters are cumulative: the same delta twice must not add the compaction twice.
  compacted.observe({ type: "message_delta", usage: threshold() });
  compacted.observe({ type: "message_delta", usage: threshold() });
  const compactedUsage = compacted.getUsage();
  assert.equal(compactedUsage?.prompt_tokens, 203000 + 500);
  assert.equal(compactedUsage?.completion_tokens, 4500);
});

test("a delta without input_tokens keeps the message_start input", () => {
  const tracker = createNativeClaudeUsageTracker(null);
  tracker.observe({ type: "message_start", message: { usage: { input_tokens: 40 } } });
  tracker.observe({
    type: "message_delta",
    usage: {
      output_tokens: 0,
      iterations: [{ type: "compaction", input_tokens: 394, output_tokens: 362 }],
    },
  });
  const usage = tracker.getUsage();
  assert.equal(usage?.prompt_tokens, 40);
  assert.equal(usage?.completion_tokens, 362);
});

test("the input sanitizer keeps a compaction reply's reported usage (non-streaming order)", () => {
  // nonStreamingProviderLeg sanitizes the body before extracting usage. Zero top-level input is
  // not missing input when the compaction iteration reports it.
  const body = { messages: [{ role: "user", content: "history ".repeat(200) }] };
  const payload = { type: "message", usage: onDemand() };
  assert.equal(sanitizeUsagePayloadForRequest(payload, body, "claude"), false);
  const usage = extractUsageFromResponse(payload, "claude");
  assert.equal(usage.prompt_tokens, 394 + 8437);
  assert.equal(usage.completion_tokens, 362);
  assert.notEqual(usage.estimated, true);
});

test("the native wire repair leaves the provider's top-level output alone", () => {
  const tracker = createNativeClaudeUsageTracker(null);
  const deltaEvent = {
    type: "message_delta",
    usage: {
      input_tokens: 23000,
      output_tokens: 10,
      iterations: [
        { type: "compaction", input_tokens: 180000, output_tokens: 20 },
        { type: "message", input_tokens: 23000, output_tokens: 10 },
      ],
    },
  };
  tracker.observe({ type: "message_start", message: { usage: { input_tokens: 23000 } } });
  tracker.observe(deltaEvent);
  const receipt = tracker.getUsage();
  assert.equal(receipt?.completion_tokens, 30);
  assert.equal(repairClaudeFinalWireUsage(deltaEvent, receipt), false);
  assert.equal(deltaEvent.usage.output_tokens, 10);
});

test("compaction cache writes are left out so reported tiers stay consistent", () => {
  const usage = {
    input_tokens: 10,
    output_tokens: 5,
    cache_creation_input_tokens: 100,
    cache_creation: { ephemeral_5m_input_tokens: 0, ephemeral_1h_input_tokens: 100 },
    iterations: [{ type: "compaction", input_tokens: 40, cache_creation_input_tokens: 50 }],
  };
  const folded = foldClaudeCompactionUsage(usage);
  assert.equal(folded.input_tokens, 50);
  assert.equal(folded.cache_creation_input_tokens, 100);
  assert.deepEqual(folded.cache_creation, usage.cache_creation);
  assert.equal(readCacheWriteUsage(folded).status, "reported");

  // A stream whose message_start carries the tiers and whose delta carries only the aggregate.
  const tracker = createNativeClaudeUsageTracker(null);
  tracker.observe({
    type: "message_start",
    message: {
      usage: {
        input_tokens: 10,
        cache_creation_input_tokens: 100,
        cache_creation: { ephemeral_5m_input_tokens: 0, ephemeral_1h_input_tokens: 100 },
      },
    },
  });
  tracker.observe({
    type: "message_delta",
    usage: {
      input_tokens: 10,
      output_tokens: 5,
      cache_creation_input_tokens: 100,
      iterations: [{ type: "compaction", input_tokens: 40, cache_creation_input_tokens: 50 }],
    },
  });
  const receipt = tracker.getUsage();
  assert.equal(receipt?.cache_creation_input_tokens, 100);
  assert.notEqual(readCacheWriteUsage(receipt).status, "inconsistent");
});

test("a compaction input the sanitizer rejects is not added to the estimate", () => {
  // A tiny body bounds plausible input at 2 * bytes + 8192 tokens; 180,000 is over it, so the
  // sanitizer replaces input_tokens with the request estimate and keeps iterations.
  const body = { messages: [{ role: "user", content: "hi" }] };
  const payload = {
    type: "message",
    usage: {
      input_tokens: 0,
      output_tokens: 0,
      iterations: [{ type: "compaction", input_tokens: 180000, output_tokens: 362 }],
    },
  };
  assert.equal(sanitizeUsagePayloadForRequest(payload, body, "claude"), true);
  const estimate = payload.usage.input_tokens;
  assert.ok(estimate > 0 && estimate < 1000);
  const usage = extractUsageFromResponse(payload, "claude");
  assert.equal(usage.prompt_tokens, estimate);
  assert.equal(usage.completion_tokens, 362);
  assert.equal(usage.estimated, true);
});
