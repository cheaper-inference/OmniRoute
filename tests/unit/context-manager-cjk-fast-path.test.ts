/**
 * estimateTokens() weighs CJK characters with a UTF-16 walk that skips everything below U+3000 at
 * once and decodes a surrogate pair only where one starts (split out of #21485). It must count
 * exactly what the former code-point walk counted, and stay deterministic at multi-MB scale.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { estimateTokens } = await import("../../open-sse/services/contextManager.ts");
const { referenceEstimateTokens } = await import("../helpers/context-estimation-reference.ts");

/** The former rule, iterating by code point: each CJK character carries three extra chars. */
function codePointCjkExtraChars(value: string): number {
  let count = 0;
  for (const ch of value) {
    const cp = ch.codePointAt(0) as number;
    if (
      (cp >= 0x3000 && cp <= 0x9fff) ||
      (cp >= 0xac00 && cp <= 0xd7af) ||
      (cp >= 0xf900 && cp <= 0xfaff) ||
      (cp >= 0x20000 && cp <= 0x2fa1f)
    ) {
      count++;
    }
  }
  return count * 3;
}

test("estimateTokens: multi-MB (~2M-token) payload matches the code-point oracle and never serves stale counts on in-place mutation", () => {
  // ~8 MB payload (~2M ASCII tokens) plus CJK + supplementary Han characters
  const chunk = "The quick brown fox jumps over the lazy dog. ".repeat(200);
  const cjkChunk = "中文テスト한국어\u{20000}\u{2A6D6}".repeat(50);
  const messages = [
    { role: "system", content: "You are a helpful assistant." },
    ...Array.from({ length: 850 }, (_, idx) => ({
      role: idx % 2 === 0 ? "user" : "assistant",
      content: idx % 100 === 0 ? chunk + cjkChunk : chunk,
    })),
  ];

  // Two full passes, as in chatCore, give the same count.
  const first = estimateTokens(messages);
  const second = estimateTokens(messages);
  assert.equal(second, first);
  assert.ok(first > 1_800_000, `expected ~2M tokens, got ${first}`);

  // Exact parity with the code-point rule on every branch of the UTF-16 walk: ASCII, Hangul, BMP
  // Han and kana, CJK compatibility ideographs, supplementary Han (surrogate pairs), a
  // supplementary character above U+2FA1F (outside the counted ranges), an emoji, lone surrogates
  // in the middle, and a lone high surrogate at the very end, where no unit follows it.
  for (const text of [
    "Hello 世界 こんにちは 한국어 \u{20000} \u{2FA1F} \u{1F600} \ud83d \udc00",
    "\uf900\ufaff \u{30000} ASCII after",
    "中文テスト한국어\u{2A6D6} ends with a lone high surrogate \ud840",
  ]) {
    const expected = Math.ceil((text.length + codePointCjkExtraChars(text)) / 4);
    assert.equal(estimateTokens(text), expected, JSON.stringify(text));
  }
  // Non-CJK oracle parity (referenceEstimateTokens does not add CJK extra weight)
  const nonCjkSample = [
    { role: "user", content: "Hello world \u{1F600} \ud83d \udc00 naïve café" },
  ];
  assert.equal(estimateTokens(nonCjkSample), referenceEstimateTokens(nonCjkSample));

  // Mutation safety: in-place mutation of an unsampled array index (messages[1] of 5),
  // nested content[0].text, and a plain object's middle property must always return
  // fresh, updated token counts.
  const fiveMessages = [
    { role: "system", content: "sys" },
    { role: "user", content: "m1" },
    { role: "assistant", content: "m2" },
    { role: "user", content: [{ type: "text", text: "nested-short" }] },
    { role: "assistant", content: "m4" },
  ];
  const baseCount = estimateTokens(fiveMessages);
  fiveMessages[1].content = "a".repeat(8000);
  const afterMidArrayMutate = estimateTokens(fiveMessages);
  assert.ok(
    afterMidArrayMutate >= baseCount + 1900,
    `expected messages[1] mutation to update count (${baseCount} -> ${afterMidArrayMutate})`
  );

  (fiveMessages[3].content as Array<{ type: string; text: string }>)[0].text = "b".repeat(8000);
  const afterNestedContentMutate = estimateTokens(fiveMessages);
  assert.ok(
    afterNestedContentMutate >= afterMidArrayMutate + 1900,
    `expected nested content[0].text mutation to update count (${afterMidArrayMutate} -> ${afterNestedContentMutate})`
  );

  const plainBody: Record<string, unknown> = {
    model: "test-model",
    messages: [{ role: "user", content: "short" }],
    stream: true,
  };
  const bodyBefore = estimateTokens(plainBody);
  plainBody.messages = [{ role: "user", content: "c".repeat(8000) }];
  const bodyAfter = estimateTokens(plainBody);
  assert.ok(
    bodyAfter >= bodyBefore + 1900,
    `expected plain object middle-key mutation to update count (${bodyBefore} -> ${bodyAfter})`
  );
});
