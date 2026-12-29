import test from "node:test";
import assert from "node:assert/strict";

const {
  buildOpenCodeConfigDocument,
  buildOpenCodeProviderConfig,
  mergeOpenCodeConfig,
  mergeOpenCodeConfigText,
} = await import("../../src/shared/services/opencodeConfig.ts");

const BASE = { baseUrl: "http://localhost:20128/v1", apiKey: "{env:OMNIROUTE_API_KEY}" };

const REASONER = {
  id: "cx/reasoner",
  context_length: 200_000,
  max_output_tokens: 32_000,
  capabilities: { reasoning: true, tool_calling: true, temperature: true, vision: true },
};
const TEXT_ONLY = {
  id: "cx/text-only",
  capabilities: { attachment: false },
};
const V1_ONLY_KEYS = ["attachment", "reasoning", "temperature", "tool_call"];

function doc() {
  return buildOpenCodeConfigDocument({
    ...BASE,
    models: [REASONER.id, TEXT_ONLY.id, "unknown/model"],
    catalog: [REASONER, TEXT_ONLY],
  });
}

test("v2 model carries the catalog flags as v2 capabilities", () => {
  const model = doc().providers.omniroute.models[REASONER.id];

  assert.deepEqual(model.capabilities, {
    tools: true,
    input: ["text", "image"],
    temperature: true,
    reasoning: { supported: true, effort: ["low", "medium", "high"] },
  });
});

test("v2 model with an explicit attachment false is text-only input", () => {
  const model = doc().providers.omniroute.models[TEXT_ONLY.id];

  assert.deepEqual(model.capabilities, { input: ["text"] });
});

test("v2 models carry no v1-only keys", () => {
  for (const model of Object.values(doc().providers.omniroute.models) as Array<
    Record<string, unknown>
  >) {
    for (const key of V1_ONLY_KEYS) assert.equal(key in model, false, `v2 model has ${key}`);
  }
});

test("v2 model keeps its name and limit", () => {
  const model = doc().providers.omniroute.models[REASONER.id];

  assert.equal(model.name, REASONER.id);
  assert.deepEqual(model.limit, { context: 200_000, output: 32_000 });
});

test("v2 model with no catalog entry has no capabilities and the documented limit", () => {
  const model = doc().providers.omniroute.models["unknown/model"];

  assert.equal("capabilities" in model, false);
  assert.deepEqual(model.limit, { context: 128_000, output: 8_192 });
});

test("the v1 block is unchanged: it keeps the flat flags", () => {
  const v1 = doc().provider.omniroute;

  assert.equal(v1.npm, "@ai-sdk/openai-compatible");
  assert.deepEqual(v1.models[REASONER.id], {
    name: REASONER.id,
    attachment: true,
    reasoning: true,
    temperature: true,
    tool_call: true,
    limit: { context: 200_000, output: 32_000 },
  });
  assert.deepEqual(v1.models[TEXT_ONLY.id].attachment, false);
  assert.deepEqual(
    v1,
    buildOpenCodeProviderConfig({
      ...BASE,
      models: [REASONER.id, TEXT_ONLY.id, "unknown/model"],
      catalog: [REASONER, TEXT_ONLY],
    })
  );
});

test("the v2 package scope is unchanged", () => {
  assert.equal(doc().providers.omniroute.package, "@opencode-ai/ai/providers/openai-compatible");
});

test("mergeOpenCodeConfig writes the same v2 models", () => {
  const input = { ...BASE, models: [REASONER.id], catalog: [REASONER] };
  const merged = mergeOpenCodeConfig({ keep: true }, input);

  assert.deepEqual(
    merged.providers.omniroute.models,
    buildOpenCodeConfigDocument(input).providers.omniroute.models
  );
  assert.equal(merged.keep, true);
});

test("mergeOpenCodeConfigText writes the v2 capabilities into an existing file", () => {
  const input = { ...BASE, models: [REASONER.id], catalog: [REASONER] };
  const text = mergeOpenCodeConfigText('{\n  // keep\n  "theme": "dark"\n}\n', input);
  const parsed = JSON.parse(text.replace(/^\s*\/\/.*$/gm, ""));

  assert.equal(parsed.theme, "dark");
  assert.deepEqual(parsed.providers.omniroute.models[REASONER.id].capabilities.input, [
    "text",
    "image",
  ]);
  assert.equal("reasoning" in parsed.providers.omniroute.models[REASONER.id], false);
  assert.equal(parsed.provider.omniroute.models[REASONER.id].reasoning, true);
});

test("v2 preserves the model label and gives explicit attachment false precedence over vision", () => {
  const id = "cx/text";
  const config = buildOpenCodeConfigDocument({
    ...BASE,
    models: [id],
    modelLabels: { [id]: "Text model" },
    catalog: [
      {
        id,
        capabilities: { attachment: false, vision: true, reasoning: false, tool_calling: false },
      },
    ],
  });

  assert.deepEqual(config.providers.omniroute.models[id], {
    name: "Text model",
    capabilities: { input: ["text"] },
    limit: { context: 128_000, output: 8_192 },
  });
});
