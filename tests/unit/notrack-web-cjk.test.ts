import assert from "node:assert/strict";
import test from "node:test";

import { estimateTokens, isCjk } from "../../open-sse/executors/notrack-web/cjk.ts";

test("notrack-web: CJK detection includes block endpoints and excludes neighboring gaps", () => {
  for (const [first, last] of [
    [0x3040, 0x30ff], // adjacent Hiragana and Katakana blocks
    [0x3400, 0x4dbf],
    [0x4e00, 0x9fff],
    [0xac00, 0xd7af],
    [0xff00, 0xffef],
  ]) {
    assert.equal(isCjk(first - 1), false);
    assert.equal(isCjk(first), true);
    assert.equal(isCjk(last), true);
    assert.equal(isCjk(last + 1), false);
  }
});

test("notrack-web: CJK and Latin token weights are combined before rounding", () => {
  assert.equal(estimateTokens(""), 0);
  assert.equal(estimateTokens("a"), 1);
  assert.equal(estimateTokens("abcdef"), 2);
  assert.equal(estimateTokens("漢字あカ한Ａ"), 4);
  assert.equal(estimateTokens("漢a"), 1);
  assert.equal(estimateTokens("漢ab"), 2);
  assert.equal(estimateTokens("日本語abcd"), 3);
});
