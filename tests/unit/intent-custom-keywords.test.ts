import assert from "node:assert/strict";
import test from "node:test";

import { classifyWithConfig } from "../../open-sse/services/intentClassifier";

const config = {
  enabled: true,
  extraReasoningKeywords: ["Trade.Off"],
  extraSimpleKeywords: ["Briefing"],
  simpleMaxWords: 3,
};

test("custom reasoning keywords are literal and outrank simple hints across prompt roles", () => {
  assert.equal(classifyWithConfig("Briefing", config, "TRADE.OFF"), "reasoning");
  assert.equal(classifyWithConfig("Briefing", config, "tradeXoff"), "simple");
  assert.equal(classifyWithConfig("Briefing", config, "pretrade.off"), "simple");
  assert.equal(classifyWithConfig("Python", config, "trade.off"), "code");
});

test("a custom simple hint counts only user words and stops at the configured limit", () => {
  const system = "Briefing for the entire team";
  assert.equal(classifyWithConfig("  amber\tblue  ", config, system), "simple");
  assert.equal(classifyWithConfig("amber\nblue   green", config, system), "medium");
  assert.equal(classifyWithConfig("briefing", { enabled: true }), "medium");
});
