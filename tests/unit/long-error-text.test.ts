import test from "node:test";
import assert from "node:assert/strict";
import { inOrder } from "../../open-sse/utils/orderedText.ts";
import {
  MODEL_ACCESS_DENIED_PATTERNS,
  isModelScoped400,
} from "../../open-sse/services/modelAccessDenied.ts";
import {
  MALFORMED_REQUEST_PATTERNS,
  PARAM_VALIDATION_PATTERNS,
  isProviderModelUnsupported400,
} from "../../open-sse/services/accountFallback.ts";
import { shouldSkipConnDisable } from "../../open-sse/services/combo/comboPredicates.ts";
import { isContextOverflow } from "../../open-sse/services/errorClassifier.ts";
import { parseThinkingBudgetMax } from "../../open-sse/services/learnedThinkingCaps.ts";
import { looksLikeQuotaExhausted } from "../../src/shared/utils/classify429.ts";

const SERVED = /(?:available|found|supported|accessible)\b/i;
const BLANK = /(?:blank|empty|missing)/i;
// Each regular expression, the parts that stand for it, and texts that match or nearly match.
const PAIRS: Array<[expected: RegExp, parts: RegExp[], words: string]> = [
  [
    /\bmodel.*not.*(?:available|found|supported|accessible)\b/i,
    [/\bmodel/i, /not/i, SERVED],
    "model|Models|remodel|not|NOT|cannot|available|unavailable|availables|found|foundry|supported|accessible",
  ],
  [
    /\bmodel.*(?:does not exist|doesn't exist)\b/i,
    [/\bmodel/i, /(?:does not exist|doesn't exist)\b/i],
    "model|Models|remodel|does not exist|doesn't exist|doesn't exists|does not",
  ],
  [
    /\baccess.*denied.*model\b/i,
    [/\baccess/i, /denied/i, /model\b/i],
    "access|Access|xaccess|denied|undenied|deniedly|model|models|remodel",
  ],
  [
    /\bmodel.*access.*denied\b/i,
    [/\bmodel/i, /access/i, /denied\b/i],
    "access|Access|xaccess|denied|undenied|deniedly|model|models|remodel",
  ],
  [
    /\binvalid.*message.*format/i,
    [/\binvalid/i, /message/i, /format/i],
    "invalid|Invalidate|xinvalid|message|messages|format|reformatted",
  ],
  [
    /tool_call.*name.*(?:blank|empty|missing)/i,
    [/tool_call/i, /name/i, BLANK],
    "tool_call|tool_calls|tool|name|rename|blank|empty|missing",
  ],
];
// Every character that ends a line, and characters around a word boundary.
const NOISE = ["\n", "\r", "\u2028", "\u2029", "é", "ſ", "_", "-", ".", "a", ""];

function* texts(words: string[], count: number, longest = 9): Generator<string> {
  let seed = 20261222;
  const next = (limit: number) => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed >>> 8) % limit;
  };
  for (let i = 0; i < count; i++) {
    let text = "";
    for (let left = 1 + next(longest); left > 0; left--) {
      const from = next(4) ? words : NOISE;
      text += from[next(from.length)] + (next(3) ? " " : "");
    }
    yield text;
  }
}

for (const [expected, parts, words] of PAIRS) {
  test(`inOrder gives the same answer as ${expected}`, () => {
    const actual = inOrder(...parts);
    let matched = 0;
    for (const text of texts(words.split("|"), 20_000)) {
      const answer = expected.test(text);
      if (answer) matched++;
      assert.equal(actual.test(text), answer, JSON.stringify(text));
    }
    assert.ok(matched > 200 && matched < 19_800, `matched ${matched} of 20000 texts`);
  });
}

// Another quota expression that the words below can form.
const QUOTA_OVER = /配额[已超]/;
// The quota expressions with one open wildcard, and the words of each.
const QUOTA: Array<[expected: RegExp, words: string]> = [
  [/daily.*limit/i, "daily|Daily|day|limit|limited"],
  [/daily.*quota/i, "daily|Daily|day|quota|quotas"],
  [/per.?day.*limit/i, "per day|per-day|perday|per  day|day|limit"],
  [/monthly.*limit/i, "monthly|Monthly|month|limit|limited"],
  [/monthly.*quota/i, "monthly|Monthly|month|quota|quotas"],
  [/per.?month.*limit/i, "per month|per-month|permonth|per  month|limit"],
  [/quota.*exceed/i, "quota|Quota|quot|exceed|exceeded"],
  [/exceed.*quota/i, "quota|Quota|quot|exceed|exceeded"],
  [/insufficient.*quota/i, "insufficient|Insufficient|sufficient|quota"],
  [/billing.*cap/i, "billing|Billing|bill|cap|capacity"],
  [/credit.*exhaust/i, "credit|credits|exhaust|exhausted|exhausting"],
  [/exhausted.*credits/i, "credit|credits|exhaust|exhausted"],
  [/plan.*limit/i, "plan|Plan|planned|pla|limit"],
  [
    /resource has been exhausted.*reset after/i,
    "resource has been exhausted|Resource has been|reset after|reset",
  ],
  [
    /all credentials for model .* are cooling down/i,
    "all credentials for model|All credentials|example| are cooling down|are cooling down",
  ],
  [/auth unavailable: .* in cooldown/i, "auth unavailable:|auth unavailable| in cooldown|cooldown"],
  [/已达?到.*上限/, "已达到|已到|达到|上限|已达"],
  [/超出.*配额/, "超出|超|配额|额"],
];

for (const [expected, words] of QUOTA) {
  test(`quota texts give the same answer as with ${expected}`, () => {
    let matched = 0;
    for (const text of texts(words.split("|"), 5_000, 5)) {
      if (expected.test(text)) matched++;
      const answer = QUOTA_OVER.test(text) || QUOTA.some(([pattern]) => pattern.test(text));
      assert.equal(looksLikeQuotaExhausted(text), answer, JSON.stringify(text));
    }
    assert.ok(matched > 50, `matched ${matched} of 5000 texts`);
  });
}

test("context overflow texts give the same answer as with one regular expression", () => {
  const before = /context window|exceed.*context/i;
  let matched = 0;
  for (const text of texts(["exceed", "Exceeds", "excess", "context", "window"], 20_000, 5)) {
    const answer = before.test(text) || /exceeds context/i.test(text);
    if (answer) matched++;
    assert.equal(isContextOverflow(text), answer, JSON.stringify(text));
  }
  assert.ok(matched > 50, `matched ${matched} of 20000 texts`);
});

test("inOrder takes a missing text as a regular expression does", () => {
  for (const [expected, parts] of [
    ...PAIRS,
    [/u.*fined/i, [/u/i, /fined/i]],
    [/n.*l/i, [/n/i, /l/i]],
  ] as Array<[RegExp, RegExp[]]>) {
    for (const text of [undefined, null] as unknown as string[]) {
      assert.equal(inOrder(...parts).test(text), expected.test(text), `${expected} ${text}`);
    }
  }
});

test("inOrder searches each part once per line", () => {
  let searched = 0;
  const counted = PAIRS[0][1].map((part) =>
    Object.assign(new RegExp(part), {
      exec(this: RegExp, text: string) {
        searched += text.length;
        return RegExp.prototype.exec.call(this, text);
      },
    })
  );
  const text = "the model is not here ".repeat(3_000);
  assert.equal(inOrder(...counted).test(text), false);
  assert.ok(searched <= 3 * text.length, `searched ${searched} of ${text.length} characters`);
});

test("no regular expression in the error lists has two open wildcards", () => {
  const lists = [
    MODEL_ACCESS_DENIED_PATTERNS,
    MALFORMED_REQUEST_PATTERNS,
    PARAM_VALIDATION_PATTERNS,
  ];
  for (const entry of lists.flat()) {
    if (!(entry instanceof RegExp)) continue;
    assert.ok((entry.source.match(/\.[*+]/g) ?? []).length < 2, String(entry));
  }
});

test("provider messages keep their verdict", () => {
  const cases: Array<[text: string, providerWide: boolean, modelScoped: boolean]> = [
    ["example/one is not a valid model ID", false, false],
    ["The requested model is not supported.", true, true],
    ["Model 'example' was not found", true, true],
    ["The model `example` does not exist", true, true],
    ["access to this resource was denied for model example", false, true],
    ["model example: access is denied", false, true],
    ["The model is overloaded.\nTry another region, none found", false, false],
  ];
  for (const [text, providerWide, modelScoped] of cases) {
    assert.equal(isProviderModelUnsupported400(400, text, "openrouter"), providerWide, text);
    assert.equal(isModelScoped400(text), modelScoped, text);
  }
});

test("the monthly quota message gives the same answer as before the distance limit", () => {
  const before = /limited\s+to\s+[\d,]+.*(?:calls?|requests?).*per\s+month/i;
  const otherRule = /per.?month.*limit/i;
  const words =
    "limited to 1,000|Limited to 5|limited|API|calls|request|tokens|per month|per minute";
  let matched = 0;
  for (const text of texts(words.split("|"), 20_000, 5)) {
    if (before.test(text)) matched++;
    const answer = before.test(text) || otherRule.test(text);
    assert.equal(looksLikeQuotaExhausted(text), answer, JSON.stringify(text));
  }
  assert.ok(matched > 50, `matched ${matched} of 20000 texts`);
});

test("the thinking budget message gives the same maximum as before the distance limit", () => {
  const before =
    /thinking_?budget[^\d-]*(?:must be in the range|range)[^\d-]*\[\s*-?\d+\s*,\s*(\d+)\s*\]/i;
  const words =
    "thinking_budget|thinkingBudget|must be in the range|range|[-1, 24576]|[ 0 , 512 ]|7|of";
  let matched = 0;
  for (const text of texts(words.split("|"), 20_000, 5)) {
    const maximum = before.exec(text)?.[1];
    if (maximum) matched++;
    assert.equal(parseThinkingBudgetMax(text), maximum ? Number(maximum) : null, text);
  }
  assert.ok(matched > 50, `matched ${matched} of 20000 texts`);
});

test("quota and thinking budget messages keep their verdict", () => {
  assert.equal(looksLikeQuotaExhausted("Limited to 1,000 API calls on this plan per month"), true);
  assert.equal(looksLikeQuotaExhausted("limited to 5 calls per minute"), false);
  const outOfRange = "thinking_budget is invalid: it must be in the range [ -1 , 24576 ]";
  assert.equal(parseThinkingBudgetMax(outOfRange), 24_576);
  assert.equal(parseThinkingBudgetMax("thinking_budget 5 is out of range"), null);
});

test("shouldSkipConnDisable reads the start and the end of a long text", () => {
  const filler = "x ".repeat(20_000);
  const skips = (rawMessage: string) =>
    shouldSkipConnDisable({ status: 400, rawMessage }, false, false, "openrouter");
  assert.equal(skips(`The requested model is not supported. ${filler}`), true);
  assert.equal(skips(`${filler} The requested model is not supported.`), true);
  assert.equal(skips(filler), false);
});
