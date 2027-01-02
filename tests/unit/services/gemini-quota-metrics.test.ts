import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyGeminiQuotaMetricFromText,
  getModelTpm,
  getModelRpm,
  getDailyRequestCount,
  incrementRequestCount,
  getMinuteTokenCount,
  getMinuteRequestCount,
  incrementTokenUsage,
  incrementMinuteRequestCount,
  isMinuteRateExhausted,
  resetCounters,
} from "../../../open-sse/services/geminiRateLimitTracker.ts";

const model = "gemini-2.5-flash";

test("Gemini quota text prioritizes daily limits over token and request signals", () => {
  const metric = "GENERATIVELANGUAGE.GOOGLEAPIS.COM/generate_content";
  assert.equal(classifyGeminiQuotaMetricFromText(metric + "_requests TOKEN_COUNT per day"), "rpd");
  assert.equal(classifyGeminiQuotaMetricFromText(metric + "_requests TOKEN_COUNT"), "tpm");
  assert.equal(classifyGeminiQuotaMetricFromText(metric + "_characters"), null);
  assert.equal(
    classifyGeminiQuotaMetricFromText("other.example/generate_content_requests_per_day"),
    null
  );
});

test("qualified model names retain configured limits and ignore invalid token samples", (t) => {
  resetCounters();
  t.after(resetCounters);
  const qualified = "models/" + model;
  const limit = getModelTpm(model);
  assert.ok(limit > 0);
  assert.equal(getModelTpm(qualified), limit);
  assert.equal(getModelTpm("models/gemini-2.5-pro"), 0);
  for (const count of [NaN, Infinity, -5, 0]) incrementTokenUsage(qualified, count);
  incrementTokenUsage(qualified, limit - 1);
  assert.equal(getMinuteTokenCount(qualified), limit - 1);
  assert.equal(isMinuteRateExhausted(qualified), false);
  incrementTokenUsage(qualified, 1);
  assert.equal(isMinuteRateExhausted(qualified), true);
  assert.equal(getMinuteRequestCount(qualified), 0);
});

test("minute windows retain recent token pairs after compaction and expire independently of new requests", (t) => {
  resetCounters();
  t.after(resetCounters);
  let now = 100000;
  t.mock.method(Date, "now", () => now);
  for (let i = 0; i < 512; i++) incrementTokenUsage(model, 10);
  now += 1000;
  incrementTokenUsage(model, 7);
  incrementTokenUsage(model, 11);
  now += 59001;
  assert.equal(getMinuteTokenCount(model), 18);
  incrementTokenUsage(model, 13);
  assert.equal(getMinuteTokenCount(model), 31);
  const rpm = getModelRpm(model);
  assert.ok(rpm > 0);
  for (let i = 0; i < rpm; i++) incrementMinuteRequestCount(model);
  assert.equal(isMinuteRateExhausted(model), true);
  now += 1000;
  assert.equal(getMinuteTokenCount(model), 13);
  assert.equal(getMinuteRequestCount(model), rpm);
  now += 60001;
  assert.equal(isMinuteRateExhausted(model), false);
  assert.equal(getMinuteTokenCount(model), 0);
  assert.equal(getMinuteRequestCount(model), 0);
});

test("a missing model ID never accumulates daily requests, minute requests or tokens", (t) => {
  resetCounters();
  t.after(resetCounters);
  incrementRequestCount("");
  incrementTokenUsage("", 42);
  assert.equal(getDailyRequestCount(""), 0);
  assert.equal(getMinuteRequestCount(""), 0);
  assert.equal(getMinuteTokenCount(""), 0);
  assert.equal(isMinuteRateExhausted(""), false);
});
