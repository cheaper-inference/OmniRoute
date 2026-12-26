import test from "node:test";
import assert from "node:assert/strict";

// Covers getNextFamilyFallback's dot-vs-hyphen notation resolution (the hunk
// added alongside Claude Fable 5 in #3524 that affects ALL families): the
// lookup normalizes dots→hyphens, and each candidate is resolved to the
// notation the provider's registry actually exposes (cc and anthropic both use the hyphen
// `claude-opus-4-8`). Kiro is NOT used as the
// dot-notation example any more — its upstream never served Opus/Fable and #6170
// removed the fabricated ids; `anthropic` genuinely serves them in dot notation.
const { getNextFamilyFallback } = await import("../../open-sse/services/modelFamilyFallback.ts");

test("Opus 5 falls back to the previous Opus tier first", () => {
  const next = getNextFamilyFallback("cc/claude-opus-5", new Set(["cc/claude-opus-5"]));
  assert.equal(next, "claude/claude-opus-4-8");
});

test("Fable 5 falls back to the next-best Opus tier first (not Sonnet) — cc→claude", () => {
  // `cc` is an alias parseModel normalizes to the `claude` provider.
  const next = getNextFamilyFallback("cc/claude-fable-5", new Set(["cc/claude-fable-5"]));
  assert.equal(next, "claude/claude-opus-4-8");
});

// contract changed: the anthropic registry now uses the API's dashed ids.
test("Fable 5 fallback resolves to anthropic's catalog model id", () => {
  // anthropic registry exposes `claude-opus-4-8`, the id the API serves.
  const next = getNextFamilyFallback(
    "anthropic/claude-fable-5",
    new Set(["anthropic/claude-fable-5"])
  );
  assert.equal(next, "anthropic/claude-opus-4-8");
});

test("dot-notation current model is normalized for the family lookup", () => {
  // anthropic/claude-opus-4.8 must find the claude-opus-4-8 family entry.
  const next = getNextFamilyFallback(
    "anthropic/claude-opus-4.8",
    new Set(["anthropic/claude-opus-4.8"])
  );
  assert.equal(next, "anthropic/claude-opus-4-7");
});

test("skips already-tried candidates and advances down the Fable chain", () => {
  const next = getNextFamilyFallback(
    "cc/claude-fable-5",
    new Set(["cc/claude-fable-5", "claude/claude-opus-4-8"])
  );
  assert.equal(next, "claude/claude-opus-4-7");
});

test("returns null for an unknown family", () => {
  assert.equal(getNextFamilyFallback("cc/not-a-real-model", new Set()), null);
});

test("gpt-6-astra-high falls back to gpt-6-astra-max first", () => {
  const next = getNextFamilyFallback("codex/gpt-6-astra-high", new Set(["codex/gpt-6-astra-high"]));
  assert.equal(next, "codex/gpt-6-astra-max");
});

test("gpt-6-astra-max skips tried high and continues to ultra", () => {
  const next = getNextFamilyFallback(
    "codex/gpt-6-astra-high",
    new Set(["codex/gpt-6-astra-high", "codex/gpt-6-astra-max"])
  );
  assert.equal(next, "codex/gpt-6-astra-ultra");
});

test("a tier id the provider no longer registers has no family fallback", () => {
  // The Gemini 3.8 Flash tiers left the static Antigravity/AGY catalog. Their family entry is
  // still defined, but every candidate is resolved against the provider's registry.
  assert.equal(
    getNextFamilyFallback("agy/gemini-3.8-flash-high", new Set(["agy/gemini-3.8-flash-high"])),
    null
  );
  assert.equal(
    getNextFamilyFallback(
      "agy/gemini-3.8-flash-medium",
      new Set(["agy/gemini-3.8-flash-medium", "agy/gemini-3.8-flash-high"])
    ),
    null
  );
});
