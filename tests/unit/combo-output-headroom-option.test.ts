import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23630: `demoteZeroOutputHeadroom` is an opt-in option of one combo. The "option off"
// cases record the full attempt order of a release without the option, so they also pass
// on that release; the "option on" cases show what the option changes.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-headroom-option-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { _setSecureRandomFloatSource } = await import("../../src/shared/utils/secureRandom.ts");
const { comboRuntimeConfigSchema, updateComboDefaultsSchema } =
  await import("../../src/shared/validation/schemas/combo.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  clearModelsDevCapabilities();
});

const MAX_TOKENS = 1024;
const noopLog = { info() {}, warn() {}, error() {}, debug() {} };

/** `capped` can write exactly MAX_TOKENS, `unknown` declares no ceiling, `small` has an 8k window. */
const MODELS = {
  capped: { context: 1_000_000, output: MAX_TOKENS, price: 1 },
  unknown: { context: 250_000, output: null, price: 2 },
  roomy: { context: 500_000, output: 4096, price: 3 },
  small: { context: 8_000, output: 4096, price: 0.5 },
} as const;
type ModelName = keyof typeof MODELS;

const SHORT = "hello";
/** About 10k estimated tokens: above `small`, far below the others. */
const LONG = "x".repeat(40_000);

let runCount = 0;

/**
 * Send one reasoning request through a combo whose targets all fail, and return every target
 * tried, in order. Each run has its own providers, so no failure affects another run.
 */
async function attemptOrder(input: {
  strategy: string;
  models: ModelName[];
  /** One weight per model, for the weighted strategy. */
  weights?: number[];
  /** Put this model behind a combo-ref step that has its weight; inside, the model weighs 1. */
  nested?: ModelName;
  content?: string;
  config?: Record<string, unknown>;
  settings?: Record<string, unknown>;
}): Promise<string[]> {
  const run = `unit-headroom-${++runCount}`;
  const names = Object.keys(MODELS) as ModelName[];
  saveModelsDevCapabilities(
    Object.fromEntries(
      names.map((name) => [
        `${run}-${name}`,
        {
          m: {
            tool_call: true,
            reasoning: true,
            attachment: false,
            structured_output: true,
            temperature: true,
            modalities_input: JSON.stringify(["text"]),
            modalities_output: JSON.stringify(["text"]),
            knowledge_cutoff: null,
            release_date: null,
            last_updated: null,
            status: null,
            family: null,
            open_weights: false,
            limit_context: MODELS[name].context,
            limit_input: MODELS[name].context,
            limit_output: MODELS[name].output,
            interleaved_field: null,
          },
        },
      ])
    )
  );
  await updatePricing(
    Object.fromEntries(
      names.map((name) => [
        `${run}-${name}`,
        { m: { input: MODELS[name].price, output: MODELS[name].price } },
      ])
    )
  );

  const step = (name: ModelName, index: number) => {
    const weight = input.weights?.[index];
    if (name === input.nested) return { kind: "combo-ref", comboName: `${run}-nested`, weight };
    return weight === undefined ? `${run}-${name}/m` : { model: `${run}-${name}/m`, weight };
  };
  const combo = {
    name: run,
    strategy: input.strategy,
    config: {
      maxRetries: 0,
      maxSetRetries: 0,
      comboCooldownWaitEnabled: false,
      disableSessionStickiness: true,
      ...input.config,
    },
    models: input.models.map(step),
  };
  const nestedCombo = {
    name: `${run}-nested`,
    strategy: "priority",
    models: [{ model: `${run}-${input.nested}/m`, weight: 1 }],
  };

  const attempts: string[] = [];
  const response = await handleComboChat({
    body: {
      messages: [{ role: "user", content: input.content ?? SHORT }],
      max_tokens: MAX_TOKENS,
      reasoning_effort: "high",
    },
    combo,
    allCombos: input.nested ? [combo, nestedCombo] : undefined,
    settings: input.settings,
    handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
      attempts.push(modelStr.slice(run.length + 1, -"/m".length));
      return new Response(JSON.stringify({ error: { message: "unavailable" } }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    },
    log: noopLog,
  });
  assert.notEqual(response.status, 200);
  return attempts;
}

type OrderCase = {
  strategy: string;
  request: string;
  content: string;
  models: ModelName[];
  off: ModelName[];
  on: ModelName[];
};

const ORDER_CASES: OrderCase[] = [
  {
    strategy: "priority",
    request: "short",
    content: SHORT,
    models: ["capped", "unknown", "roomy"],
    off: ["capped", "unknown", "roomy"],
    on: ["roomy", "capped", "unknown"],
  },
  {
    strategy: "priority",
    request: "long",
    content: LONG,
    models: ["small", "capped", "unknown", "roomy"],
    off: ["capped", "unknown", "roomy", "small"],
    on: ["roomy", "capped", "unknown", "small"],
  },
  {
    strategy: "cost-optimized",
    request: "short",
    content: SHORT,
    models: ["roomy", "unknown", "capped"],
    off: ["capped", "unknown", "roomy"],
    on: ["roomy", "capped", "unknown"],
  },
  {
    strategy: "cost-optimized",
    request: "long",
    content: LONG,
    models: ["roomy", "small", "unknown", "capped"],
    off: ["capped", "unknown", "roomy", "small"],
    on: ["roomy", "capped", "unknown", "small"],
  },
  {
    strategy: "context-optimized",
    request: "short",
    content: SHORT,
    models: ["unknown", "roomy", "capped"],
    off: ["capped", "roomy", "unknown"],
    on: ["roomy", "capped", "unknown"],
  },
  {
    strategy: "context-optimized",
    request: "long",
    content: LONG,
    models: ["small", "unknown", "roomy", "capped"],
    off: ["capped", "roomy", "unknown", "small"],
    on: ["roomy", "capped", "unknown", "small"],
  },
  // Round-robin ignores the option, so both columns are the same.
  {
    strategy: "round-robin",
    request: "short",
    content: SHORT,
    models: ["capped", "unknown", "roomy"],
    off: ["capped", "unknown", "roomy"],
    on: ["capped", "unknown", "roomy"],
  },
  {
    strategy: "round-robin",
    request: "long",
    content: LONG,
    models: ["small", "capped", "unknown", "roomy"],
    off: ["capped", "unknown", "roomy", "small"],
    on: ["capped", "unknown", "roomy", "small"],
  },
];

for (const { strategy, request, content, models, off, on } of ORDER_CASES) {
  test(`option off: ${strategy} tries every target in release order for a ${request} request`, async () => {
    assert.deepEqual(await attemptOrder({ strategy, content, models }), off, "option absent");
    assert.deepEqual(
      await attemptOrder({
        strategy,
        content,
        models,
        config: { demoteZeroOutputHeadroom: false },
      }),
      off,
      "option false"
    );
  });

  test(`option on: ${strategy} attempt order for a ${request} request`, async () => {
    assert.deepEqual(
      await attemptOrder({ strategy, content, models, config: { demoteZeroOutputHeadroom: true } }),
      on
    );
  });
}

// Weights 1 and 0 make the draw land on `capped` every time.
for (const { name, nested } of [
  { name: "a weight 0 target", nested: undefined },
  { name: "a target inside a weight 0 nested combo", nested: "roomy" as const },
]) {
  test(`option on: weighted keeps ${name} as a reserve`, async () => {
    assert.deepEqual(
      await attemptOrder({
        strategy: "weighted",
        models: ["capped", "roomy"],
        weights: [1, 0],
        nested,
        config: { demoteZeroOutputHeadroom: true },
      }),
      ["capped", "roomy"]
    );
  });
}

test("option on: weighted still tries a target with a weight and output headroom first", async () => {
  // A source fixed at 0 makes the draw land on `capped`, so only the option can put `roomy` first.
  _setSecureRandomFloatSource(() => 0);
  try {
    assert.deepEqual(
      await attemptOrder({
        strategy: "weighted",
        models: ["capped", "roomy"],
        weights: [1, 1],
        config: { demoteZeroOutputHeadroom: true },
      }),
      ["roomy", "capped"]
    );
  } finally {
    _setSecureRandomFloatSource(null);
  }
});

test("option on: outputLimitAdvisory still keeps the saved order", async () => {
  assert.deepEqual(
    await attemptOrder({
      strategy: "priority",
      models: ["capped", "unknown", "roomy"],
      config: { demoteZeroOutputHeadroom: true, outputLimitAdvisory: true },
    }),
    ["capped", "unknown", "roomy"]
  );
});

test("option off: a value stored in the global defaults does not turn it on", async () => {
  assert.deepEqual(
    await attemptOrder({
      strategy: "priority",
      models: ["capped", "unknown", "roomy"],
      settings: { comboDefaults: { demoteZeroOutputHeadroom: true } },
    }),
    ["capped", "unknown", "roomy"]
  );
});

test("combo config accepts a boolean demoteZeroOutputHeadroom and rejects other types", () => {
  for (const value of [true, false]) {
    const parsed = comboRuntimeConfigSchema.safeParse({ demoteZeroOutputHeadroom: value });
    assert.equal(parsed.success, true);
    assert.equal(parsed.data?.demoteZeroOutputHeadroom, value);
  }
  assert.equal(
    comboRuntimeConfigSchema.safeParse({ demoteZeroOutputHeadroom: "yes" }).success,
    false
  );
});

test("global defaults and provider overrides refuse demoteZeroOutputHeadroom and keep their neighbours", () => {
  const neighbours = { outputLimitAdvisory: true, maxRetries: 2 };
  assert.equal(
    updateComboDefaultsSchema.safeParse({
      comboDefaults: neighbours,
      providerOverrides: { openai: neighbours },
    }).success,
    true
  );

  for (const value of [true, false]) {
    const refused = updateComboDefaultsSchema.safeParse({
      comboDefaults: { ...neighbours, demoteZeroOutputHeadroom: value },
      providerOverrides: { openai: { ...neighbours, demoteZeroOutputHeadroom: value } },
    });
    assert.deepEqual(
      refused.error?.issues.map((issue) => issue.path.join(".")),
      [
        "comboDefaults.demoteZeroOutputHeadroom",
        "providerOverrides.openai.demoteZeroOutputHeadroom",
      ]
    );
  }
});
