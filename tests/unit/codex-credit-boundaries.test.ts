import assert from "node:assert/strict";
import test from "node:test";
import { codexUsage, creditFactor } from "../../src/shared/reasoning/codexPower.ts";

test("published Pacific time ends Business Fast exception at January 1 midnight", () => {
  const boundary = Date.parse("2027-01-01T08:00:00Z");
  for (const model of ["gpt-6.3-astra", "gpt-6.2-astra", "gpt-6.2-sol"]) {
    assert.equal(creditFactor(model, "priority", "business", boundary - 1), 1);
    assert.equal(creditFactor(model, "priority", "business", boundary), 2);
  }
});

test("eligible overage promotion ends March 1 midnight Pacific", () => {
  const boundary = Date.parse("2027-03-01T08:00:00Z");
  for (const model of ["gpt-6.2-astra", "gpt-6.2-sol"]) {
    assert.equal(creditFactor(model, "ultrafast", "eligible-overage", boundary - 1), 3);
    assert.equal(creditFactor(model, "ultrafast", "eligible-overage", boundary), 6);
    assert.equal(creditFactor(model, "ultrafast", "included", boundary - 1), 6);
  }
});

test("credit estimate reports the reviewed credit rate snapshot", () => {
  const usage = codexUsage(
    "cx/gpt-6.3-astra",
    {
      model: "gpt-6.3-astra",
      service_tier: "default",
      usage: { input_tokens: 10000, output_tokens: 500, cached_tokens: 8000 },
    },
    "",
    "",
    Date.parse("2027-01-01T08:00:00Z")
  );
  assert.equal(usage.rateVersion, "2027-01-01");
  assert.equal(usage.credits, 0.98);
});
