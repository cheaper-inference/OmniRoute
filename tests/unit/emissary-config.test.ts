import test from "node:test";
import assert from "node:assert/strict";

import {
  EMISSARY_PROVIDER_ID,
  emissaryRoutingConfigSchema,
  resolveEmissaryRoutingConfig,
} from "../../open-sse/services/emissary/schema.ts";
import { readEmissaryConfig } from "../../open-sse/services/combo/autoConfig.ts";
import { createComboSchema } from "../../src/shared/validation/schemas/combo.ts";
import { AUTO_ROUTING_STRATEGY_VALUES } from "../../src/shared/constants/routingStrategies.ts";
import { ROUTER_STRATEGY_OPTIONS } from "../../src/lib/combos/intelligentRouting.ts";

const valid = {
  routerModel: "emissary-model-router-shared-v4",
  default: "claude-opus-5.5",
  models: [
    { label: "claude-opus-5.5", targets: ["anthropic/claude-opus-5-5"], effortRouting: true },
    {
      label: "claude-haiku-5.5",
      targets: ["anthropic/claude-haiku-5-5", "openrouter/anthropic/claude-haiku-5.5"],
    },
  ],
};
const parse = (patch: object) => emissaryRoutingConfigSchema.safeParse({ ...valid, ...patch });

test("defaults", () => {
  const { data } = parse({});
  assert.equal(data.isZdr, true);
  assert.equal(data.timeoutMs, 3000);
  assert.equal(data.circuitBreakerEnabled, true);
  assert.equal(data.circuitBreakerCooldownSeconds, 30);
  assert.equal(data.confidence, undefined);
  assert.equal(data.models[1].effortRouting, false);
});

test("rejects", () => {
  for (const patch of [
    { apiKey: "k" },
    { baseUrl: "https://x.test" }, // strict
    { default: "gpt-6" }, // not a mapped label
    { models: [] },
    { routerModel: "" },
    { routerModel: "r".repeat(201) },
    { connectionId: "" },
    { connectionId: "c".repeat(201) },
    { confidence: 1.1 },
    { confidence: null }, // not 0
    { confidence: "" },
    { timeoutMs: 99 },
    { timeoutMs: 5001 },
    { circuitBreakerCooldownSeconds: 0 },
    { circuitBreakerCooldownSeconds: 3601 },
    { models: [valid.models[0], valid.models[0]] }, // duplicate label
    // one target, two labels
    { models: [valid.models[0], { label: "b", targets: ["anthropic/claude-opus-5-5"] }] },
    { models: [{ label: "claude-opus-5.5", targets: [] }] },
    { models: [{ label: "claude-opus-5.5", targets: ["no-slash"] }] },
    {
      models: [
        { label: "claude-opus-5.5", targets: Array.from({ length: 21 }, (_, i) => `p/${i}`) },
      ],
    },
    {
      models: [
        valid.models[0],
        ...Array.from({ length: 100 }, (_, i) => ({ label: `m${i}`, targets: [`p/${i}`] })),
      ],
    },
    { models: [{ ...valid.models[0], extra: 1 }] },
  ]) {
    assert.equal(parse(patch).success, false, JSON.stringify(patch));
  }
});

test("resolveEmissaryRoutingConfig", () => {
  assert.equal(EMISSARY_PROVIDER_ID, "emissary");
  assert.equal(resolveEmissaryRoutingConfig(valid).valid, true);
  assert.deepEqual(resolveEmissaryRoutingConfig(undefined), { valid: false });
  assert.deepEqual(resolveEmissaryRoutingConfig({ ...valid, apiKey: "k" }), { valid: false });
});

test("combo schema keeps the block at both locations and rejects a key in it", () => {
  const combo = (config: object) =>
    createComboSchema.safeParse({
      name: "c",
      strategy: "auto",
      models: ["anthropic/claude-opus-5-5"],
      config,
    });
  assert.equal(
    combo({ routerStrategy: "emissary", emissary: valid }).data.config.emissary.default,
    "claude-opus-5.5"
  );
  assert.equal(
    combo({ auto: { routerStrategy: "emissary", emissary: valid } }).data.config.auto.emissary
      .isZdr,
    true
  );
  assert.equal(combo({ emissary: { ...valid, apiKey: "k" } }).success, false);
  assert.equal(combo({ auto: { emissary: { ...valid, apiKey: "k" } } }).success, false);
});

test("readEmissaryConfig", () => {
  const read = (config: Record<string, unknown>) => readEmissaryConfig({ name: "c", config });
  assert.equal(read({ routerStrategy: "rules", emissary: valid }), null);
  assert.equal(read({ routerStrategy: "emissary", emissary: valid })?.valid, true);
  assert.equal(read({ auto: { routerStrategy: "emissary", emissary: valid } })?.valid, true);
  assert.deepEqual(read({ routerStrategy: "emissary" }), { valid: false });
});

test("the strategy is listed", () => {
  assert.ok(AUTO_ROUTING_STRATEGY_VALUES.includes("emissary"));
  assert.ok(ROUTER_STRATEGY_OPTIONS.some((option) => option.id === "emissary"));
});
