import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sanitizeProviderUsageForRequest,
  sanitizeUsagePayloadForRequest,
  normalizeUsage,
  filterUsageForFormat,
  extractUsage,
} from "../../open-sse/utils/usageTracking.ts";
import { createNativeClaudeUsageTracker } from "../../open-sse/utils/nativeClaudeUsage.ts";
import { finalizeStreamingUsage } from "../../open-sse/utils/finalizeStreamingUsage.ts";
import { extractUsageFromResponse } from "../../open-sse/handlers/usageExtractor.ts";
import { getPromptCacheReadTokensOrNull } from "../../src/lib/usage/tokenAccounting.ts";
import { mergeUsageEvidence } from "../../src/lib/usage/usageEvidence.ts";
const body = { messages: [{ role: "user", content: "Synthetic request" }] };
test("repaired input is estimated and absent cache unknown", () => {
  const u = sanitizeProviderUsageForRequest({ input_tokens: 0, output_tokens: 0 }, body, "claude")!;
  assert.equal(u.usage_evidence?.input.source, "estimated");
  assert.equal(u.cache_read_input_tokens, undefined);
  assert.equal(u.cache_creation_input_tokens, undefined);
  assert.equal(u.estimated, true);
  assert.deepEqual(normalizeUsage(u)?.usage_evidence, u.usage_evidence);
  assert.deepEqual(filterUsageForFormat(u, "claude")?.usage_evidence, u.usage_evidence);
});
test("native cumulative counters replace and positive final output supersedes fallback", () => {
  const t = createNativeClaudeUsageTracker(body);
  t.observe({ type: "message_start", message: { usage: { input_tokens: 12, output_tokens: 0 } } });
  assert.equal(t.getUsage()?.usage_evidence?.output.source, "unknown");
  assert.equal(t.getUsage(35)?.completion_tokens, 10);
  t.observe({ type: "message_delta", usage: { output_tokens: 4 } });
  t.observe({ type: "message_delta", usage: { output_tokens: 7 } });
  assert.equal(t.getUsage(35)?.completion_tokens, 7);
  assert.equal(t.getUsage()?.cache_read_input_tokens, undefined);
  t.observe({ type: "message_delta", usage: { output_tokens: 0 } });
  assert.equal(t.getUsage()?.completion_tokens, 0);
});
test("only output is estimated when input is reported", () => {
  const u = finalizeStreamingUsage(
    { prompt_tokens: 12, completion_tokens: 0, cache_read_input_tokens: 0 },
    body,
    35
  );
  assert.equal(u.prompt_tokens, 12);
  assert.equal(u.completion_tokens, 10);
  assert.equal(u.usage_evidence?.input.source, "reported");
  assert.equal(u.usage_evidence?.output.source, "estimated");
  assert.equal(u.usage_evidence?.cacheRead.source, "reported");
  assert.equal(u.usage_evidence?.cacheCreation.source, "unknown");
});
test("cache-only raw identity and normalized fresh Claude wire count", () => {
  const raw = {
    input_tokens: 0,
    cache_read_input_tokens: 8,
    cache_creation_input_tokens: 2,
    output_tokens: 3,
  };
  assert.equal(sanitizeProviderUsageForRequest(raw, body, "claude"), raw);
  const t = createNativeClaudeUsageTracker(body);
  t.observe({ type: "message_start", message: { usage: raw } });
  assert.equal(t.getUsage()?.prompt_tokens, 10);
  assert.equal(filterUsageForFormat(t.getUsage(), "claude")?.input_tokens, 0);
});

test("native Claude cache strings become numeric before the input plausibility check", () => {
  for (const fresh of [0, 10]) {
    const raw = { input_tokens: fresh, output_tokens: 3, cache_read_input_tokens: "24" };
    const normalized = sanitizeProviderUsageForRequest(
      raw as unknown as Parameters<typeof sanitizeProviderUsageForRequest>[0],
      body,
      "claude"
    );
    const wire = filterUsageForFormat(normalized, "claude");
    assert.equal(wire?.input_tokens, fresh);
    assert.equal(wire?.cache_read_input_tokens, 24);
    assert.equal(wire?.usage_evidence?.input.source, "reported");
    assert.equal(wire?.usage_evidence?.cacheRead.source, "reported");
    assert.equal(raw.cache_read_input_tokens, "24");
  }
});

test("native Claude cache strings in message_delta do not trigger an input estimate", () => {
  for (const [raw, expected] of [
    ["24", 24],
    ["0", 0],
  ] as const) {
    const payload = {
      type: "message_delta",
      usage: { output_tokens: 3, cache_read_input_tokens: raw },
    };
    assert.equal(
      sanitizeUsagePayloadForRequest(
        payload as unknown as Parameters<typeof sanitizeUsagePayloadForRequest>[0],
        body,
        "claude"
      ),
      true
    );
    assert.deepEqual(payload.usage, {
      output_tokens: 3,
      cache_read_input_tokens: expected,
      usage_evidence: {
        input: { source: "unknown" },
        output: { source: "reported" },
        cacheRead: { source: "reported" },
        cacheCreation: { source: "unknown" },
      },
    });
  }
});

test("Claude wire usage reports the same cache read it subtracts from inclusive input", () => {
  const usage = {
    prompt_tokens: 100,
    completion_tokens: 3,
    cache_read_input_tokens: 0,
    cache_creation_input_tokens: 4,
    prompt_tokens_details: { cached_tokens: 24, cache_creation_in_prompt: true },
  };
  const projected = filterUsageForFormat(usage, "claude");
  assert.equal(projected?.input_tokens, 72);
  assert.equal(projected?.cache_read_input_tokens, 24);
  assert.equal(projected?.cache_creation_input_tokens, 4);
  assert.equal(usage.cache_read_input_tokens, 0);
});

test("Claude wire usage omits ambiguous zero and does not subtract a fraction", () => {
  const usage = {
    prompt_tokens: 100,
    completion_tokens: 3,
    cache_read_input_tokens: 0,
    prompt_tokens_details: { cached_tokens: 0.5, cache_creation_in_prompt: true },
  };
  const projected = filterUsageForFormat(usage, "claude");
  assert.equal(projected?.input_tokens, 100);
  assert.equal(projected?.cache_read_input_tokens, undefined);
  assert.equal(projected?.usage_evidence?.cacheRead.source, "unknown");
});

test("compatibility zero stays unknown after validation and extraction", () => {
  const usage = {
    prompt_tokens: 100,
    completion_tokens: 3,
    cache_read_input_tokens: 0,
    prompt_tokens_details: { cached_tokens: -1 },
  };
  const sanitized = sanitizeProviderUsageForRequest(usage, body, "openai");
  for (const result of [
    sanitized,
    extractUsage({ usage: sanitized }),
    extractUsageFromResponse({ usage }, "openai"),
  ]) {
    assert.equal(result?.usage_evidence?.cacheRead.source, "unknown");
    assert.equal(getPromptCacheReadTokensOrNull(result), null);
  }
});

test("repairing Claude input cannot promote an explicit unknown cache read", () => {
  const raw = {
    input_tokens: 0,
    output_tokens: 3,
    cache_read_input_tokens: 0,
    usage_evidence: {
      input: { source: "reported" },
      output: { source: "reported" },
      cacheRead: { source: "unknown" },
      cacheCreation: { source: "unknown" },
    },
  } as const;
  const repaired = sanitizeProviderUsageForRequest(raw, body, "claude");
  assert.equal(repaired?.usage_evidence?.input.source, "estimated");
  assert.equal(getPromptCacheReadTokensOrNull(repaired), null);
});
test("rejected raw tiers cannot reenter native receipt", () => {
  const t = createNativeClaudeUsageTracker(body);
  t.observe({
    type: "message_start",
    message: {
      usage: {
        input_tokens: 2,
        output_tokens: 0,
        cache_creation_input_tokens: 300000,
        cache_creation: { ephemeral_5m_input_tokens: 300000, ephemeral_1h_input_tokens: 0 },
      },
    },
  });
  const u = t.getUsage(10)!;
  assert.equal(u.cache_creation_input_tokens, undefined);
  assert.equal(u.cache_creation, undefined);
  assert.equal(u.usage_evidence?.cacheCreation.source, "unknown");
});
test("reasoning diagnostics survive and malformed Gemini cache stays unknown", () => {
  const t = createNativeClaudeUsageTracker(body);
  t.observe({ type: "message_start", message: { usage: { input_tokens: 10, output_tokens: 0 } } });
  t.observe({
    type: "message_delta",
    usage: { output_tokens: 8, output_tokens_details: { thinking_tokens: 5 } },
  });
  assert.equal(t.getUsage()?.reasoning_tokens, 5);
  const u = extractUsage({
    usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 5, cachedContentTokenCount: 20 },
  })!;
  assert.equal(u.cached_tokens, undefined);
  assert.equal(u.usage_evidence?.cacheRead.source, "unknown");
});
test("explicit cache zero survives repair, malformed caches with valid input are unknown", () => {
  const u = sanitizeProviderUsageForRequest(
    {
      input_tokens: 0,
      output_tokens: 0,
      cache_read_input_tokens: 0,
      cache_creation_input_tokens: 0,
    },
    body,
    "claude"
  )!;
  assert.equal(u.cache_read_input_tokens, 0);
  assert.equal(u.usage_evidence?.cacheRead.source, "reported");
  for (const v of [-1, Infinity, NaN]) {
    const m = sanitizeProviderUsageForRequest(
      { input_tokens: 10, output_tokens: 0, cache_read_input_tokens: v },
      body,
      "claude"
    )!;
    assert.equal(m.cache_read_input_tokens, undefined);
    assert.equal(m.usage_evidence?.cacheRead.source, "unknown");
  }
});
test("nested writes cannot outlive a rejected input count, but measured zero survives", () => {
  for (const key of ["prompt_tokens_details", "input_tokens_details"] as const) {
    for (const count of [1911, 0]) {
      const details = { cache_creation_input_tokens: count, cached_tokens: 0 };
      const raw = { prompt_tokens: 400_000, [key]: details };
      const repaired = sanitizeProviderUsageForRequest(raw, body, "openai")!;
      assert.equal(repaired.usage_evidence?.input.source, "estimated");
      assert.equal(repaired[key]?.cache_creation_input_tokens, count === 0 ? 0 : undefined);
      assert.equal(
        repaired.usage_evidence?.cacheCreation.source,
        count === 0 ? "reported" : "unknown"
      );
      assert.equal(repaired[key]?.cached_tokens, 0);
      assert.equal(details.cache_creation_input_tokens, count);
    }
  }
});

test("repair does not promote a placeholder zero or keep nested write tiers", () => {
  const repaired = sanitizeProviderUsageForRequest(
    {
      prompt_tokens: 400_000,
      prompt_tokens_details: {
        cache_creation_input_tokens: 0,
        cache_creation: { ephemeral_5m_input_tokens: 100, ephemeral_1h_input_tokens: 0 },
      },
      usage_evidence: {
        input: { source: "reported" },
        output: { source: "unknown" },
        cacheRead: { source: "unknown" },
        cacheCreation: { source: "unknown" },
      },
    },
    body,
    "openai"
  )!;
  assert.equal(repaired.prompt_tokens_details?.cache_creation, undefined);
  assert.equal(repaired.usage_evidence?.cacheCreation.source, "unknown");
  assert.equal(normalizeUsage(repaired)?.cache_creation_input_tokens, undefined);
});

test("a malformed nested write does not hide a separate valid write counter", () => {
  for (const key of ["prompt_tokens_details", "input_tokens_details"] as const) {
    const details = { cache_creation_input_tokens: -1, cache_write_tokens: 4 };
    const cleaned = sanitizeProviderUsageForRequest(
      { prompt_tokens: 10, [key]: details },
      body,
      "openai"
    )!;
    assert.equal(cleaned[key]?.cache_creation_input_tokens, undefined);
    assert.equal(cleaned.cache_creation_tier_status, "invalid");
    assert.equal(normalizeUsage(cleaned)?.cache_creation_input_tokens, 4);
    assert.equal(cleaned.usage_evidence?.cacheCreation.source, "reported");
    assert.equal(details.cache_creation_input_tokens, -1);
  }
});

test("numeric cache placeholders never become known through nullable helpers", async () => {
  const { readCacheWriteUsage } = await import("../../open-sse/utils/cacheWriteUsage.ts");
  const { getPromptCacheReadTokensOrNull, getPromptCacheCreationTokensOrNull } =
    await import("../../src/lib/usage/tokenAccounting.ts");
  const u = {
    cache_read_input_tokens: 0,
    cache_creation_input_tokens: 0,
    usage_evidence: {
      input: { source: "reported" },
      output: { source: "reported" },
      cacheRead: { source: "unknown" },
      cacheCreation: { source: "unknown" },
    },
  };
  assert.equal(getPromptCacheReadTokensOrNull(u), null);
  assert.equal(getPromptCacheCreationTokensOrNull(u), null);
  assert.equal(readCacheWriteUsage(u).total, null);
});
test("invalid cumulative final cache snapshot is not omission", () => {
  const before = extractUsage({
    usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 2, cachedContentTokenCount: 5 },
  });
  const after = extractUsage({
    usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 3, cachedContentTokenCount: 20 },
  });
  assert.equal(mergeUsageEvidence(before, after).cacheRead.source, "unknown");
  assert.equal(mergeUsageEvidence(before, { prompt_tokens: 10 }).cacheRead.source, "reported");
});
