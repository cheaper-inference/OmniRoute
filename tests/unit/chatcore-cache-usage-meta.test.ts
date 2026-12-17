// tests/unit/chatcore-cache-usage-meta.test.ts
// Characterization of toPositiveNumber / buildCacheUsageLogMeta / attachLogMeta — cache-usage log
// meta helpers extracted from handleChatCore (chatCore god-file decomposition, #3501). Locks: the
// positive-number coercion, the cache-token derivation across top-level and prompt_tokens_details
// shapes (null when no cache fields), and the _omniroute meta attachment/merge.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  toPositiveNumber,
  buildCacheUsageLogMeta,
  attachLogMeta,
} from "../../open-sse/handlers/chatCore/cacheUsageMeta.ts";

test("toPositiveNumber keeps finite positives, zeros everything else", () => {
  assert.equal(toPositiveNumber(5), 5);
  assert.equal(toPositiveNumber(0), 0);
  assert.equal(toPositiveNumber(-3), 0);
  assert.equal(toPositiveNumber(Infinity), 0);
  assert.equal(toPositiveNumber("5"), 0);
  assert.equal(toPositiveNumber(null), 0);
});

test("buildCacheUsageLogMeta returns null when there are no cache fields", () => {
  assert.equal(buildCacheUsageLogMeta(null), null);
  assert.equal(buildCacheUsageLogMeta({ prompt_tokens: 10 }), null);
});

test("buildCacheUsageLogMeta reads top-level cache fields", () => {
  const meta = buildCacheUsageLogMeta({
    cache_read_input_tokens: 12,
    cache_creation_input_tokens: 4,
  });
  assert.deepEqual(meta, { cacheReadTokens: 12, cacheCreationTokens: 4 });
});

test("buildCacheUsageLogMeta reads prompt_tokens_details shapes", () => {
  const meta = buildCacheUsageLogMeta({
    prompt_tokens_details: { cached_tokens: 7, cache_creation_tokens: 2 },
  });
  assert.deepEqual(meta, { cacheReadTokens: 7, cacheCreationTokens: 2 });
});

test("buildCacheUsageLogMeta emits bounded Gemini cache evidence", () => {
  const meta = buildCacheUsageLogMeta(
    {
      prompt_tokens: 46_212,
      prompt_tokens_details: { cached_tokens: 40_929 },
      cache_evidence: "hit",
    },
    { mode: "implicit" }
  );

  assert.deepEqual(meta, {
    cacheReadTokens: 40_929,
    cacheCreationTokens: 0,
    geminiPromptCache: {
      schemaVersion: 1,
      mode: "implicit",
      evidence: "hit",
      providerCounters: { cachedContentTokenCount: 40_929 },
      prefixBoundary: "unknown",
      prefixMethod: "unavailable",
    },
  });
  assert.equal(JSON.stringify(meta).includes("46_212"), false);
});

test("cache metadata retains raw counts without labeling contradictory receipts as hits", () => {
  const conflict = buildCacheUsageLogMeta(
    { prompt_tokens: 100, cached_tokens: 110 },
    { mode: "implicit", evidence: "hit" }
  );
  assert.equal(conflict?.geminiPromptCache?.evidence, "invalid");
  assert.equal(conflict?.geminiPromptCache?.providerCounters.cachedContentTokenCount, 110);
  for (const [read, expected] of [
    [0, "miss"],
    [30, "hit"],
  ] as const) {
    const meta = buildCacheUsageLogMeta(
      { prompt_tokens: 100, cache_read_input_tokens: read },
      { mode: "implicit" }
    );
    assert.equal(meta?.geminiPromptCache?.evidence, expected);
    assert.equal(meta?.geminiPromptCache?.providerCounters.cachedContentTokenCount, read);
  }
});

test("buildCacheUsageLogMeta records compression and timing only when measured", () => {
  assert.deepEqual(buildCacheUsageLogMeta(null, { mode: "off", compressionTokens: 0 }), {
    geminiPromptCache: {
      schemaVersion: 1,
      mode: "off",
      evidence: "unreported",
      providerCounters: {},
      prefixBoundary: "unknown",
      prefixMethod: "unavailable",
    },
  });
  assert.deepEqual(
    buildCacheUsageLogMeta(null, {
      mode: "implicit",
      compressionTokens: 8,
      timing: { ttftMs: 12, itlMs: 4 },
    }),
    {
      geminiPromptCache: {
        schemaVersion: 1,
        mode: "implicit",
        evidence: "unreported",
        providerCounters: {},
        prefixBoundary: "unknown",
        prefixMethod: "unavailable",
        compressionDecision: { applied: true, tokens: 8 },
        timing: { ttftMs: 12, itlMs: 4 },
      },
    }
  );
});

test("attachLogMeta returns the payload untouched when meta is empty", () => {
  const payload = { a: 1 };
  assert.equal(attachLogMeta(payload, null), payload);
  assert.equal(attachLogMeta(payload, {}), payload);
  assert.equal(attachLogMeta(payload, { x: null, y: undefined }), payload);
});

test("attachLogMeta merges compact meta into _omniroute", () => {
  const out = attachLogMeta({ a: 1, _omniroute: { keep: true } }, { added: 2, drop: null });
  assert.deepEqual(out, { a: 1, _omniroute: { keep: true, added: 2 } });
});

test("attachLogMeta wraps non-object payloads", () => {
  const out = attachLogMeta(null, { added: 2 });
  assert.deepEqual(out, { _omniroute: { added: 2 }, _payload: null });
});
