import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "jsonc-parser";

const {
  buildOpenCodeConfigDocument,
  buildOpenCodeProviderConfig,
  buildOpenCodeV2ProviderConfig,
  isOpenCodeV2,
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
const INPUT = { ...BASE, models: [REASONER.id, "unknown/model"], catalog: [REASONER] };
const V1_ONLY_KEYS = ["attachment", "reasoning", "temperature", "tool_call"];
const NEW_SCOPE = "@opencode/ai/providers/openai-compatible";
const OLD_SCOPE = "@opencode-ai/ai/providers/openai-compatible";
const UNKNOWN_VERSIONS = [undefined, null, "", "not a version", "2.4", "opencode"];

test("isOpenCodeV2 reads the version the way the launch adapter does", () => {
  for (const v of ["2.4.5", "v2.4.5", "opencode 2.4.5", "opencode v3.0.0", " 2.0.0\n"]) {
    assert.equal(isOpenCodeV2(v), true, String(v));
  }
  for (const v of ["1.18.30", "opencode 1.99.0", ...UNKNOWN_VERSIONS]) {
    assert.equal(isOpenCodeV2(v), false, String(v));
  }
});

test("v2: the document has the providers block only, with the v2 package scope and no v1 keys", () => {
  const doc = buildOpenCodeConfigDocument({ ...INPUT, opencodeVersion: "2.4.5" });

  assert.equal("provider" in doc, false);
  assert.equal(doc.providers.omniroute.package, NEW_SCOPE);
  assert.equal(doc.providers.omniroute.settings.baseURL, "http://localhost:20128/v1");
  assert.equal(doc.providers.omniroute.settings.apiKey, "{env:OMNIROUTE_API_KEY}");
  const model = doc.providers.omniroute.models[REASONER.id];
  assert.deepEqual(model.capabilities, {
    tools: true,
    input: ["text", "image"],
    temperature: true,
    reasoning: { supported: true, effort: ["low", "medium", "high"] },
  });
  for (const key of V1_ONLY_KEYS) assert.equal(key in model, false, key);
  assert.equal(JSON.stringify(doc).includes("@ai-sdk/openai-compatible"), false);
  assert.equal(JSON.stringify(doc).includes(OLD_SCOPE), false);
});

test("v2: the version text of `opencode --version` may carry a name or a leading v", () => {
  for (const version of ["opencode 2.4.5", "v2.4.5"]) {
    const doc = buildOpenCodeConfigDocument({ ...INPUT, opencodeVersion: version });
    assert.equal("provider" in doc, false, version);
    assert.equal(doc.providers.omniroute.package, NEW_SCOPE, version);
  }
});

test("v1: a 1.x version keeps the dual write with the old v2 scope", () => {
  const doc = buildOpenCodeConfigDocument({ ...INPUT, opencodeVersion: "1.18.30" });

  assert.deepEqual(doc.provider.omniroute, buildOpenCodeProviderConfig(INPUT));
  assert.equal(doc.providers.omniroute.package, OLD_SCOPE);
  assert.equal(doc.provider.omniroute.npm, "@ai-sdk/openai-compatible");
});

test("unknown version: the output is the same as before the version existed", () => {
  const today = buildOpenCodeConfigDocument(INPUT);
  assert.equal(today.providers.omniroute.package, OLD_SCOPE);
  assert.deepEqual(Object.keys(today), ["$schema", "provider", "providers"]);
  for (const version of UNKNOWN_VERSIONS) {
    assert.deepEqual(buildOpenCodeConfigDocument({ ...INPUT, opencodeVersion: version }), today);
    assert.deepEqual(
      buildOpenCodeV2ProviderConfig({ ...INPUT, opencodeVersion: version }),
      today.providers.omniroute
    );
  }
});

test("v2 merge: our old v1 entry goes, other providers and unrelated keys stay", () => {
  const existing = {
    $schema: "https://opencode.ai/config.json",
    theme: "dark",
    provider: {
      custom: { name: "Custom" },
      omniroute: { name: "Old OmniRoute", options: { baseURL: "http://old/v1" } },
    },
    providers: { other: { name: "Other", package: "x" } },
  };
  const merged = mergeOpenCodeConfig(existing, { ...INPUT, opencodeVersion: "2.4.5" });

  assert.equal(merged.theme, "dark");
  assert.deepEqual(merged.provider, { custom: { name: "Custom" } });
  assert.deepEqual(merged.providers.other, { name: "Other", package: "x" });
  assert.equal(merged.providers.omniroute.package, NEW_SCOPE);
  assert.deepEqual(Object.keys(existing.provider), ["custom", "omniroute"], "input not mutated");
});

test("v2 merge: when the v1 entry was the only one, the provider key is dropped", () => {
  const merged = mergeOpenCodeConfig(
    { provider: { omniroute: { name: "Old" } } },
    { ...INPUT, opencodeVersion: "v2.0.0" }
  );
  assert.equal("provider" in merged, false);
  assert.equal(merged.providers.omniroute.package, NEW_SCOPE);
});

test("v1 and unknown merge: the dual write is unchanged", () => {
  const existing = { provider: { custom: { name: "Custom" } } };
  const today = mergeOpenCodeConfig(existing, INPUT);
  assert.equal(today.provider.omniroute.npm, "@ai-sdk/openai-compatible");
  assert.equal(today.providers.omniroute.package, OLD_SCOPE);
  for (const version of [...UNKNOWN_VERSIONS, "1.18.30"]) {
    assert.deepEqual(mergeOpenCodeConfig(existing, { ...INPUT, opencodeVersion: version }), today);
  }
});

const JSONC = `{
  // keep this comment
  "$schema": "https://opencode.ai/config.json",
  "theme": "dark",
  "provider": {
    "custom": { "name": "Custom" },
    "omniroute": { "name": "Old OmniRoute", "options": { "baseURL": "http://old/v1" } }
  }
}
`;

test("v2 text merge: comments and other providers survive, the v1 entry is removed", () => {
  const text = mergeOpenCodeConfigText(JSONC, { ...INPUT, opencodeVersion: "2.4.5" });
  const parsed = parse(text);

  assert.match(text, /\/\/ keep this comment/);
  assert.equal(parsed.theme, "dark");
  assert.deepEqual(parsed.provider, { custom: { name: "Custom" } });
  assert.equal(parsed.providers.omniroute.package, NEW_SCOPE);
  assert.equal(parsed.providers.omniroute.models[REASONER.id].capabilities.tools, true);
});

test("v2 text merge: the provider object goes when the v1 entry was alone in it", () => {
  const alone = `{ "provider": { "omniroute": { "name": "Old" } }, "theme": "dark" }`;
  const parsed = parse(mergeOpenCodeConfigText(alone, { ...INPUT, opencodeVersion: "2.4.5" }));

  assert.equal("provider" in parsed, false);
  assert.equal(parsed.theme, "dark");
  assert.equal(parsed.providers.omniroute.package, NEW_SCOPE);
});

test("v2 text merge: a file with no v1 entry gets only the providers block", () => {
  const parsed = parse(
    mergeOpenCodeConfigText(`{ "theme": "dark" }`, { ...INPUT, opencodeVersion: "2.4.5" })
  );
  assert.equal("provider" in parsed, false);
  assert.equal(parsed.providers.omniroute.package, NEW_SCOPE);
});

test("v2 text merge: an empty file gets the v2 document", () => {
  const parsed = parse(mergeOpenCodeConfigText("", { ...INPUT, opencodeVersion: "2.4.5" }));
  assert.deepEqual(Object.keys(parsed), ["$schema", "providers"]);
});

test("v1 and unknown text merge: the output is the same as before", () => {
  const today = mergeOpenCodeConfigText(JSONC, INPUT);
  assert.equal(parse(today).provider.omniroute.npm, "@ai-sdk/openai-compatible");
  assert.equal(parse(today).providers.omniroute.package, OLD_SCOPE);
  for (const version of [...UNKNOWN_VERSIONS, "1.18.30"]) {
    assert.equal(mergeOpenCodeConfigText(JSONC, { ...INPUT, opencodeVersion: version }), today);
  }
});

test("text merge still refuses an invalid file for every version", () => {
  for (const version of [undefined, "1.18.30", "2.4.5"]) {
    assert.throws(
      () => mergeOpenCodeConfigText("{ nope", { ...INPUT, opencodeVersion: version }),
      /invalid JSONC/
    );
  }
});
