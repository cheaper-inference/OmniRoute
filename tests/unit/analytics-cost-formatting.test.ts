import assert from "node:assert/strict";
import test from "node:test";
import { formatCost } from "../../src/shared/utils/formatting.ts";

test("Analytics converts USD to CNY at the fixed display rate for both Chinese locales", () => {
  assert.equal(formatCost(0.2, "zh-CN"), "¥1.44");
  assert.equal(formatCost(0.2, "zh-TW"), "¥1.44");
});

test("Analytics retains precision for small converted costs", () => {
  assert.equal(formatCost(0.0001, "zh-CN"), "¥0.000720");
  assert.equal(formatCost(0, "zh-CN"), "¥0.00");
});

test("Cost formatting defaults to USD and preserves USD for other locales", () => {
  assert.equal(formatCost(0.2), "$0.2000");
  assert.equal(formatCost(0.2, "en"), "$0.2000");
  assert.equal(formatCost(0.0001, "pt-BR"), "$0.000100");
});
