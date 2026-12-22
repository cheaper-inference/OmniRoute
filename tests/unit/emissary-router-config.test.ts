import { test } from "node:test";
import assert from "node:assert/strict";

import {
  buildRouterConfig,
  type EmissaryModelFacts,
} from "../../open-sse/services/emissary/routerConfig.ts";
import { emissaryRoutingConfigSchema } from "../../open-sse/services/emissary/schema.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { updatePricing } from "../../src/lib/db/settings/pricing.ts";
import { lookupModelFacts } from "../../src/lib/emissary/host.ts";

test.after(() => resetDbInstance());

const OPUS = "anthropic/claude-opus-5-5";
const HAIKU = "anthropic/claude-haiku-5-5";
const HAIKU_OR = "openrouter/anthropic/claude-haiku-5.5";
const PRICE = { input: 1, output: 5, cacheRead: 0.1, cacheWrite: 1.25 };
const PRICE_FIELDS = [
  "input_per_mtok",
  "output_per_mtok",
  "cache_read_per_mtok",
  "cache_write_per_mtok",
];
const UNKNOWN: EmissaryModelFacts = { price: null, contextWindow: null, supportsVision: null };

type BuildOptions = {
  comboName?: string;
  isZdr?: boolean;
  confidence?: number;
  forceZdr?: boolean;
  enabledModels?: Set<string>;
  subscriptionModels?: Set<string>;
  facts?: Record<string, Partial<EmissaryModelFacts>>;
};

async function build(options: BuildOptions = {}) {
  const config = emissaryRoutingConfigSchema.parse({
    routerModel: "router-1",
    default: "claude-opus-5.5",
    ...(options.isZdr === undefined ? {} : { isZdr: options.isZdr }),
    ...(options.confidence === undefined ? {} : { confidence: options.confidence }),
    models: [
      { label: "claude-opus-5.5", targets: [OPUS], effortRouting: true },
      { label: "claude-haiku-5.5", targets: [HAIKU, HAIKU_OR] },
    ],
  });
  return (await buildRouterConfig({
    config,
    comboName: options.comboName ?? "combo",
    enabledModels: options.enabledModels ?? new Set([OPUS, HAIKU, HAIKU_OR]),
    subscriptionModels: options.subscriptionModels ?? new Set(),
    forceZdr: options.forceZdr ?? false,
    facts: async (modelStr) => ({ ...UNKNOWN, ...options.facts?.[modelStr] }),
  })) as Record<string, unknown> & { target_models: Array<Record<string, unknown>> };
}

async function haiku(options: BuildOptions) {
  return (await build(options)).target_models[1];
}

test("shape", async () => {
  const rc = await build({ comboName: "n".repeat(150) });
  assert.equal((rc.name as string).length, 100);
  assert.equal(rc.router_model, "router-1");
  assert.equal(rc.default, "claude-opus-5.5");
  assert.equal(rc.is_zdr, true);
  assert.equal("confidence" in rc, false);
  assert.deepEqual(
    rc.target_models.map((m) => [m.name, m.model_id]),
    [
      ["claude-opus-5.5", OPUS],
      ["claude-haiku-5.5", HAIKU],
    ]
  );
  assert.deepEqual(
    rc.target_models.map((m) => m.effort_routing_enabled),
    [true, false]
  );
});

test("confidence and isZdr follow the config", async () => {
  const rc = await build({ confidence: 0, isZdr: false });
  assert.equal(rc.confidence, 0);
  assert.equal(rc.is_zdr, false);
});

test("enabled follows the live pool; the default is always enabled", async () => {
  const rc = await build({ enabledModels: new Set([HAIKU_OR]) });
  assert.deepEqual(
    rc.target_models.map((m) => m.enabled),
    [true, true]
  );
  assert.deepEqual(
    (await build({ enabledModels: new Set() })).target_models.map((m) => m.enabled),
    [true, false]
  );
});

test("prices: sent when every target has the same complete price", async () => {
  const target = await haiku({
    facts: { [HAIKU]: { price: PRICE }, [HAIKU_OR]: { price: PRICE } },
  });
  assert.deepEqual(
    PRICE_FIELDS.map((field) => target[field]),
    [1, 5, 0.1, 1.25]
  );
});

test("prices: otherwise none of the four", async () => {
  const same = { [HAIKU]: { price: PRICE }, [HAIKU_OR]: { price: PRICE } };
  const cases: Array<[string, BuildOptions]> = [
    ["targets differ", { facts: { ...same, [HAIKU_OR]: { price: { ...PRICE, output: 6 } } } }],
    ["one target unpriced", { facts: { [HAIKU]: { price: PRICE } } }],
    ["a subscription target", { facts: same, subscriptionModels: new Set([HAIKU_OR]) }],
  ];
  for (const key of ["input", "output", "cacheRead", "cacheWrite"] as const) {
    for (const value of [undefined, 0]) {
      const price = { ...PRICE, [key]: value } as typeof PRICE;
      cases.push([`${key} = ${value}`, { facts: { [HAIKU]: { price }, [HAIKU_OR]: { price } } }]);
    }
  }
  for (const [name, options] of cases) {
    const target = await haiku(options);
    assert.deepEqual(
      PRICE_FIELDS.filter((field) => field in target),
      [],
      name
    );
  }
});

test("context_window and supports_vision only when every target agrees", async () => {
  const agreed = { contextWindow: 200_000, supportsVision: false };
  const target = await haiku({ facts: { [HAIKU]: agreed, [HAIKU_OR]: agreed } });
  assert.equal(target.context_window, 200_000);
  assert.equal(target.supports_vision, false);

  for (const other of [{ contextWindow: 100_000, supportsVision: true }, {}]) {
    const absent = await haiku({ facts: { [HAIKU]: agreed, [HAIKU_OR]: other } });
    assert.equal("context_window" in absent, false);
    assert.equal("supports_vision" in absent, false);
  }
});

test("forceZdr wins over isZdr: false", async () => {
  assert.equal((await build({ isZdr: false, forceZdr: true })).is_zdr, true);
});

test("lookupModelFacts reads OmniRoute's price row", async () => {
  const row = { input: 1, output: 5, cached: 0.1, cache_creation: 1.25 };
  await updatePricing({
    openai: { "emissary-test-model": row, "emissary-partial-model": { input: 1, output: 5 } },
    claude: { "emissary-test-model": row },
    auggie: { "emissary-test-model": row },
  });
  assert.deepEqual((await lookupModelFacts("openai/emissary-test-model")).price, PRICE);
  assert.equal((await lookupModelFacts("openai/emissary-partial-model")).price, null);
  // flat-rate and no-auth providers have no API price
  assert.equal((await lookupModelFacts("claude/emissary-test-model")).price, null);
  assert.equal((await lookupModelFacts("aug/emissary-test-model")).price, null);
});

test("lookupModelFacts returns nulls for a model it knows nothing about", async () => {
  assert.deepEqual(await lookupModelFacts("nope/nothing"), UNKNOWN);
});
