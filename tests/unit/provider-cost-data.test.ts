import assert from "node:assert/strict";
import test from "node:test";

import { DEFAULT_PRICING } from "@/shared/constants/pricing";
import { getModelPricing, KNOWN_MODEL_PRICING } from "../../open-sse/services/providerCostData.ts";

test("provider-specific pricing wins over a generic model fallback", () => {
  const genericKey = "provider-price-test-model";
  const providerKey = `devin-cli/${genericKey}`;
  const previousGeneric = KNOWN_MODEL_PRICING[genericKey];
  const previousProvider = KNOWN_MODEL_PRICING[providerKey];

  KNOWN_MODEL_PRICING[genericKey] = {
    inputCostPer1M: 9,
    outputCostPer1M: 90,
    isFree: false,
  };
  KNOWN_MODEL_PRICING[providerKey] = {
    inputCostPer1M: 1,
    outputCostPer1M: 10,
    isFree: false,
  };

  try {
    assert.deepEqual(getModelPricing("devin-cli", genericKey), {
      inputCostPer1M: 1,
      outputCostPer1M: 10,
      isFree: false,
      isEstimated: false,
    });
  } finally {
    if (previousGeneric) KNOWN_MODEL_PRICING[genericKey] = previousGeneric;
    else delete KNOWN_MODEL_PRICING[genericKey];
    if (previousProvider) KNOWN_MODEL_PRICING[providerKey] = previousProvider;
    else delete KNOWN_MODEL_PRICING[providerKey];
  }
});

test("tier pricing reads the exact Devin provider/model rate", () => {
  assert.deepEqual(getModelPricing("devin-cli", "gpt-5-6-luna-max"), {
    inputCostPer1M: 0.2,
    outputCostPer1M: 1.2,
    isFree: false,
    isEstimated: false,
  });
  assert.deepEqual(getModelPricing("devin-cli", "gpt-5-6-luna-max-priority"), {
    inputCostPer1M: 0.4,
    outputCostPer1M: 2.4,
    isFree: false,
    isEstimated: false,
  });
});

test("published pricing reads the original id lazily and only finite pairs beat generic pricing", () => {
  const model = "Prefix/Cost-Probe";
  const generic = "cost-probe";
  const key = "devin-cli/" + generic;
  const provider = DEFAULT_PRICING["devin-cli"];
  const reads: string[] = [];
  const known = {
    inputCostPer1M: 7,
    outputCostPer1M: 9,
    isFree: false,
    freeQuotaLimit: 12,
    isEstimated: true,
  };
  const expected = { ...known, isEstimated: false };
  const rate = { input: "0", output: "0" };
  try {
    Object.defineProperty(provider, model, {
      configurable: true,
      get() {
        reads.push("published");
        return rate;
      },
    });
    Object.defineProperty(KNOWN_MODEL_PRICING, generic, {
      configurable: true,
      get() {
        reads.push("generic");
        return known;
      },
    });
    KNOWN_MODEL_PRICING[key] = known;
    const resolve = () => getModelPricing("devin-cli", model);
    const specific = resolve();
    assert.deepEqual(specific, expected);
    assert.notEqual(specific, known);
    assert.deepEqual(reads, []);
    delete KNOWN_MODEL_PRICING[key];
    const published = resolve();
    assert.deepEqual(published, {
      inputCostPer1M: 0,
      outputCostPer1M: 0,
      isFree: true,
      isEstimated: false,
    });
    assert.notEqual(resolve(), published);
    assert.deepEqual(reads, ["published", "published"]);
    rate.output = "Infinity";
    const fallback = resolve();
    assert.deepEqual(fallback, expected);
    assert.notEqual(fallback, known);
    rate.input = "invalid";
    rate.output = "2";
    assert.deepEqual(resolve(), expected);
    assert.deepEqual(reads.slice(2), ["published", "generic", "published", "generic"]);
    assert.equal(known.isEstimated, true);
  } finally {
    Reflect.deleteProperty(provider, model);
    delete KNOWN_MODEL_PRICING[generic];
    delete KNOWN_MODEL_PRICING[key];
  }
});
