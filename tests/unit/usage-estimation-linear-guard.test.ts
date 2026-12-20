import test from "node:test";
import assert from "node:assert/strict";

import { estimateInputTokens, estimateOutputTokens } from "../../open-sse/utils/usageEstimation.ts";

/** Run `fn` and count String.prototype.split calls on strings over 32 KB. */
function countLargeSplits<T>(fn: () => T): { result: T; largeSplits: number } {
  const originalSplit = String.prototype.split;
  let largeSplits = 0;
  String.prototype.split = function (this: string, ...args: unknown[]) {
    if (this.length > 32 * 1024) largeSplits += 1;
    return (originalSplit as (...splitArgs: unknown[]) => string[]).apply(this, args);
  } as unknown as typeof originalSplit;
  try {
    const result = fn();
    return { result, largeSplits };
  } finally {
    String.prototype.split = originalSplit;
  }
}

test("estimateInputTokens does not regex-split a request body over 32 KB", () => {
  const largeText = "const value = computeSomething(alpha, beta);\n".repeat(26_000); // ~1.2 MB
  const body = { messages: [{ role: "user", content: largeText }] };

  // The sub-word split allocates one string per token: on a ~1 MB body that is hundreds of
  // thousands of strings and tens of milliseconds of blocking CPU for every call.
  const { result: tokens, largeSplits } = countLargeSplits(() => estimateInputTokens(body));

  assert.ok(tokens > 250_000, `expected >250k tokens, got ${tokens}`);
  assert.equal(largeSplits, 0, `split ran ${largeSplits} time(s) on a string over 32 KB`);
});

test("the linear estimate still counts each CJK ideograph as a token", () => {
  // 42,000 ideographs, 2,000 of them outside the BMP (surrogate pairs), in a body over 32 KB:
  // the linear estimate must count each one as a token. A plain characters-per-token ratio
  // reports about a quarter of that.
  const content = "\u6f22\u5b57".repeat(20_000) + "\u{20000}".repeat(2_000);
  const body = { messages: [{ role: "user", content }] };
  const { result: tokens, largeSplits } = countLargeSplits(() => estimateInputTokens(body));

  assert.equal(largeSplits, 0, `split ran ${largeSplits} time(s) on a string over 32 KB`);
  assert.ok(tokens >= 42_000, `expected >=42,000 tokens for 42,000 ideographs, got ${tokens}`);
});

test("estimateInputTokens accounts for tool definitions separately", () => {
  const bodyWithTools = {
    messages: [{ role: "user", content: "run tool" }],
    tools: [
      {
        name: "test_tool",
        description: "a test tool",
        parameters: { type: "object", properties: { x: { type: "string" } } },
      },
    ],
  };

  const tokens = estimateInputTokens(bodyWithTools);
  const messagesOnly = estimateInputTokens({ messages: bodyWithTools.messages });
  // Tool schemas are estimated at ~6 characters per token (CHARS_PER_TOKEN_SCHEMA).
  const schemaTokens = Math.ceil(JSON.stringify(bodyWithTools.tools).length / 6);
  assert.equal(
    tokens,
    messagesOnly + schemaTokens,
    "tools must be counted with the schema estimate"
  );
});

test("estimateOutputTokens returns proportional count", () => {
  assert.equal(estimateOutputTokens(0), 0);
  assert.equal(estimateOutputTokens(undefined), 0);
  assert.equal(estimateOutputTokens(35), 10);
});

/** Estimate a single user message whose content is exactly `length` characters of `sample`. */
function estimateAtLength(sample: string, length: number): number {
  const content = sample.repeat(Math.ceil(length / sample.length) + 1).slice(0, length);
  assert.equal(content.length, length);
  return estimateInputTokens({ messages: [{ role: "user", content }] });
}

const THRESHOLD_SAMPLES: Record<string, string> = {
  prose:
    "The quick brown fox jumps over the lazy dog, and then it rests for a while in the shade. ",
  code: "const value = computeSomething(alpha, beta); if (value > 0) { return map[key]; }\n",
  json: '{"id":123,"name":"item-name","tags":["a","b"],"nested":{"ok":true,"n":[1,2,3]}},',
};

for (const [kind, sample] of Object.entries(THRESHOLD_SAMPLES)) {
  test(`the estimate is continuous at the 32 KB threshold for ${kind}`, () => {
    // 32,768 characters take the sub-word path and 32,769 the linear one. One more
    // character can add at most one piece, which the 1.3 factor rounds up to two tokens.
    const under = estimateAtLength(sample, 32 * 1024);
    const over = estimateAtLength(sample, 32 * 1024 + 1);
    const jump = over - under;
    assert.ok(
      jump >= 0 && jump <= 2,
      `${kind}: ${under} tokens at 32,768 chars but ${over} at 32,769 (jump ${jump})`
    );
  });
}
