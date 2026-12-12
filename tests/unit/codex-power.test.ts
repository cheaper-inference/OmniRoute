import assert from "node:assert/strict";
import test from "node:test";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { parseModelServiceTier } from "../../open-sse/utils/modelServiceTier.ts";
import {
  codexUsage,
  selectPower,
  composeProfile,
  readProfile,
  dispatchPower,
  creditFactor,
} from "../../src/shared/reasoning/codexPower.ts";

const id = "gpt-6.3-astra";
const model = "cx/" + id;
const row = {
  id,
  discoverySource: "live",
  supportedThinkingEfforts: ["low", "max", "ultra", "persistent"],
  defaultThinkingEffort: "low",
  serviceTiers: [{ id: "priority" }, { id: "ultrafast" }],
  contextWindow: 272000,
  maxContextWindow: 872000,
};
const supported = selectPower(model, [row], 128000, 10000);
const sample = {
  input_tokens: 10000,
  input_tokens_details: { cached_tokens: 8000 },
  output_tokens: 500,
};
const at = Date.parse("2026-12-12T12:00:00Z");
test("only live offers in common are eligible and inherited power is omitted", () => {
  assert.deepEqual(supported.efforts, ["low", "max"]);
  assert.deepEqual(supported.speeds, ["default", "priority"]);
  assert.equal(supported.ceiling, 872000);
  assert.equal(supported.effective, 128000);
  assert.equal(supported.inputLimit, 118000);
  assert.deepEqual(dispatchPower(supported, "", ""), {});
  assert.deepEqual(dispatchPower(supported, "max", "priority"), {
    reasoning_effort: "max",
    service_tier: "priority",
  });
  for (const value of ["persistent", "ultra", "xhigh"])
    assert.throws(() => dispatchPower(supported, value, ""));
  assert.throws(() => dispatchPower(supported, "", "ultrafast"));
  for (const changed of [
    { ...row, discoverySource: "github" },
    { ...row, serviceTiers: [] },
    undefined,
    { ...row, id: "gpt-6.2-sol" },
  ]) {
    assert.throws(() => dispatchPower(selectPower(model, [row, changed]), "", "priority"));
  }
  assert.equal(readProfile("cxa/" + id), null);
  assert.equal(readProfile("bedrock/" + id), null);
  assert.equal(readProfile("cx/gpt-6.3-sol"), null);
});
test("preserve exact model and speed/effort pair through the gateway parser", () => {
  assert.equal(composeProfile(model, "", ""), model);
  assert.deepEqual(parseModelServiceTier(composeProfile(model, "max", "priority")), {
    model,
    selection: { tier: "priority", effort: "max" },
  });
  assert.deepEqual(readProfile(model + "(max,fast)"), { model, effort: "max", speed: "priority" });
  assert.deepEqual(readProfile(model + "-low"), { model, effort: "low", speed: "" });
  for (const id of ["gpt-6.2-astra", "gpt-6.2-sol"]) {
    assert.ok(selectPower("cx/" + id, [{ ...row, id }]).speeds.includes("ultrafast"));
    assert.ok(
      !selectPower("cx/" + id, [{ ...row, id, serviceTiers: [] }]).speeds.includes("ultrafast")
    );
  }
});
test("subscription credits count cached input once and distinguish missing usage and speed", () => {
  const usage = codexUsage(
    model,
    { usage: sample, service_tier: "default" },
    "priority",
    "default",
    at
  );
  assert.equal(usage.credits, 0.98);
  assert.equal(usage.reported, "default");
  assert.equal(usage.requested, "priority");
  assert.equal(usage.sent, "default");
  assert.equal(usage.apiEquivalent, 0.0392);
  assert.equal(usage.observed, null);
  for (const bad of [
    undefined,
    {},
    { ...sample, input_tokens_details: {} },
    { ...sample, input_tokens: -1 },
    { ...sample, input_tokens: 100 },
  ]) {
    assert.equal(
      codexUsage(model, { usage: bad, service_tier: "default" }, "", "", at).credits,
      null
    );
  }
  assert.equal(codexUsage(model, { usage: sample }, "default", "default", at).credits, null);
  assert.equal(
    codexUsage("vertex/" + id, { usage: sample, service_tier: "default" }, "", "", at).credits,
    null
  );
  assert.equal(
    codexUsage(model, { usage: sample, service_tier: "priority" }, "", "", at).credits,
    null
  );
  assert.equal(
    codexUsage(model, { response: { usage: sample, service_tier: "default" } }, "", "", at).credits,
    0.98
  );
});
test("dated plan exceptions must not become a universal speed multiplier", () => {
  assert.equal(creditFactor(id, "priority", "business", at), 1);
  assert.equal(creditFactor(id, "priority", "plus", at), 2);
  assert.equal(creditFactor(id, "priority", "business", Date.parse("2027-01-01T08:00Z")), 2);
  assert.equal(creditFactor(id, "ultrafast", "plus", at), null);
  assert.equal(creditFactor("gpt-6.2-sol", "ultrafast", "eligible-overage", at), 3);
  assert.equal(
    creditFactor("gpt-6.2-sol", "ultrafast", "eligible-overage", Date.parse("2027-03-01T08:00Z")),
    6
  );
});
test("only public API pricing doubles all qualifying input past 272k", () => {
  for (const input of [271999, 272000, 272001]) {
    const usage = { input_tokens: input, output_tokens: 1000 };
    const actual = computeCostFromPricing(getPricingForModel("openai", id), usage);
    assert.ok(
      Math.abs(
        actual - (input * (input > 272000 ? 16 : 8) + (input > 272000 ? 60000 : 40000)) / 1e6
      ) < 1e-9
    );
    assert.ok(
      Math.abs(
        computeCostFromPricing(getPricingForModel("cx", id), usage) - (input * 8 + 40000) / 1e6
      ) < 1e-9
    );
  }
});

test("simultaneous browser calls partition final answers by connection, effort, model and tier", async () => {
  const { computeRequestHash } = await import("../../open-sse/services/requestDedup.ts");
  const body = {
    model,
    messages: [{ role: "user", content: "test" }],
    service_tier: "priority",
    reasoning_effort: "max",
  };
  const baseline = computeRequestHash(body, "owner:a", {});
  for (const edit of [
    { service_tier: "default" },
    { reasoning_effort: "high" },
    { model: "cx/gpt-6.2-sol" },
  ]) {
    assert.notEqual(computeRequestHash({ ...body, ...edit }, "owner:a", {}), baseline);
  }
  assert.notEqual(computeRequestHash(body, "owner:b", {}), baseline);
});
