import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

process.env.PII_RESPONSE_SANITIZATION = "true";
process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { sanitizePII, sanitizePIIAsync, sanitizePiiStreamText } =
  await import("../../src/lib/piiSanitizer.ts");

test.after(() => resetDbInstance());

type StreamState = Parameters<typeof sanitizePiiStreamText>[0];
type Rules = NonNullable<NonNullable<Parameters<typeof sanitizePII>[1]>["rules"]>;

/** Counts the characters that `String.prototype.slice` returns while the test runs. */
function countSlicedCharacters(t: TestContext): () => number {
  const slice = String.prototype.slice;
  let characters = 0;
  t.mock.method(String.prototype, "slice", function (this: string, from?: number, to?: number) {
    const part = slice.call(this, from, to);
    characters += part.length;
    return part;
  });
  return () => characters;
}

function maskInPieces(text: string, size: number): string {
  let state: StreamState = { sent: "", read: new Map() };
  let pending = "";
  let masked = "";
  for (let from = 0; from < text.length; from += size) {
    pending += text.slice(from, from + size);
    const next = sanitizePiiStreamText(state, pending, 64);
    masked += next.text;
    ({ rest: pending, state } = next);
  }
  return masked + sanitizePiiStreamText(state, pending, 0).text;
}

test("masks a long list in one pass", async (t) => {
  const values = 4_000;
  const list = "10.0.0.1\n".repeat(values);
  const expected = "[IP_REDACTED]\n".repeat(values);
  const sliced = countSlicedCharacters(t);

  assert.equal(sanitizePII(list).text, expected);
  const direct = sliced();
  // The text is read once, so the count stays close to its length.
  assert.ok(direct <= 2 * list.length, `${direct} characters for a text of ${list.length}`);

  assert.equal((await sanitizePIIAsync(list)).text, expected);
  const yielding = sliced() - direct;
  assert.ok(yielding <= 2 * list.length, `${yielding} characters for a text of ${list.length}`);
});

const CASES: Array<[string, string, string]> = [
  ["no value", "nothing to mask here", "nothing to mask here"],
  ["the whole text", "ana@site.com", "[EMAIL_REDACTED]"],
  [
    "at the start and at the end",
    "10.0.0.1 and ana@site.com",
    "[IP_REDACTED] and [EMAIL_REDACTED]",
  ],
  [
    "one character apart",
    "10.0.0.1,10.0.0.2,10.0.0.3",
    "[IP_REDACTED],[IP_REDACTED],[IP_REDACTED]",
  ],
  ["an invisible character inside", "a 10.0.\u200b0.1 b", "a [IP_REDACTED] b"],
  [
    "an invisible character before and after",
    "\u200b10.0.0.1\u200b end",
    "\u200b[IP_REDACTED] end",
  ],
  [
    "characters outside the BMP",
    "\u{1f600} 10.0.0.1 \u{1f600}",
    "\u{1f600} [IP_REDACTED] \u{1f600}",
  ],
  ["a replacement pattern in the text", "$& 10.0.0.1 $1 $`", "$& [IP_REDACTED] $1 $`"],
];

for (const [label, input, expected] of CASES) {
  test(`masks the same text as before: ${label}`, async () => {
    assert.equal(sanitizePII(input).text, expected);
    assert.equal((await sanitizePIIAsync(input)).text, expected);
    for (const size of [1, 4, 7])
      assert.equal(maskInPieces(input, size), expected, `pieces of ${size}`);
  });
}

function customRules(...patterns: Array<[RegExp, string]>): Rules {
  return {
    enabledTypes: new Set<string>(),
    customRules: patterns.map(([regex, replacement], i) => ({
      name: `custom_${i}`,
      regex,
      replacement,
    })),
    streamWindow: 0,
  } as Rules;
}

test("values that touch or overlap are masked once, with the label of the last one", () => {
  const touching = customRules([/aa/g, "[A]"], [/bb/g, "[B]"]);
  assert.equal(sanitizePII("x aabb y", { rules: touching }).text, "x [B] y");
  const crossing = customRules([/abc/g, "[A]"], [/cde/g, "[B]"]);
  assert.equal(sanitizePII("x abcde y abc", { rules: crossing }).text, "x [B] y [A]");
  const nested = customRules([/abcde/g, "[A]"], [/c/g, "[B]"]);
  assert.equal(sanitizePII("x abcde y c", { rules: nested }).text, "x [B] y [B]");
});
