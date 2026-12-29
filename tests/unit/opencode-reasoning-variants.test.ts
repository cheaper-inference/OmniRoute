import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, it } from "node:test";

// OpenCode 1.x reads reasoning levels from `variants: { <level>: { reasoningEffort } }`.
// The generator wrote models without them although the catalog row carries
// `capabilities.effort_tiers`.
describe("opencode config generator — reasoning variants from effort_tiers", () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  function stubCatalog(models: unknown[]) {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ object: "list", data: models }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })) as typeof fetch;
  }

  async function generate(existing?: string) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "opencode-variants-"));
    const configPath = path.join(dir, "opencode.json");
    if (existing) fs.writeFileSync(configPath, existing);
    const { generateOpencodeConfig } =
      await import("../../src/lib/cli-helper/config-generator/opencode.ts");
    const out = await generateOpencodeConfig({
      baseUrl: "http://localhost:20128",
      apiKey: "sk-test",
      configPath,
    });
    fs.rmSync(dir, { recursive: true, force: true });
    return JSON.parse(out);
  }

  const tiers = ["low", "medium", "high", "xhigh", "max"];

  it("writes variants in tier order from capabilities.effort_tiers", async () => {
    stubCatalog([
      {
        id: "cc/claude-opus-5-5",
        owned_by: "cc",
        capabilities: { reasoning: true, effort_tiers: tiers },
      },
    ]);
    const cfg = await generate();
    const entry = cfg.provider.omniroute.models["cc/claude-opus-5-5"];
    assert.deepEqual(Object.keys(entry.variants), tiers);
    for (const level of tiers) assert.deepEqual(entry.variants[level], { reasoningEffort: level });
  });

  it("skips the `none` tier and writes nothing when no tiers remain or none exist", async () => {
    stubCatalog([
      { id: "a/with-none", capabilities: { effort_tiers: ["none", "low", "high"] } },
      { id: "a/only-none", capabilities: { effort_tiers: ["none"] } },
      { id: "a/no-tiers", capabilities: { reasoning: true } },
    ]);
    const cfg = await generate();
    const models = cfg.provider.omniroute.models;
    assert.deepEqual(Object.keys(models["a/with-none"].variants), ["low", "high"]);
    assert.equal("variants" in models["a/only-none"], false);
    assert.equal("variants" in models["a/no-tiers"], false);
  });

  it("keeps the user's existing variants untouched", async () => {
    stubCatalog([
      { id: "cc/claude-opus-5-5", capabilities: { reasoning: true, effort_tiers: tiers } },
    ]);
    const userVariants = { turbo: { reasoningEffort: "high", textVerbosity: "low" } };
    const existing = JSON.stringify({
      provider: { omniroute: { models: { "cc/claude-opus-5-5": { variants: userVariants } } } },
    });
    const cfg = await generate(existing);
    assert.deepEqual(cfg.provider.omniroute.models["cc/claude-opus-5-5"].variants, userVariants);
  });

  it("keeps levels the user removed by hand from the generated ones", async () => {
    stubCatalog([
      { id: "cc/claude-opus-5-5", capabilities: { reasoning: true, effort_tiers: tiers } },
    ]);
    const first = await generate();
    const entry = first.provider.omniroute.models["cc/claude-opus-5-5"];
    entry.variants = { low: { reasoningEffort: "low" } };

    const second = await generate(JSON.stringify(first));
    assert.deepEqual(second.provider.omniroute.models["cc/claude-opus-5-5"].variants, {
      low: { reasoningEffort: "low" },
    });
  });

  it("keeps hand-written variants when the catalog lists no tiers for the model", async () => {
    stubCatalog([{ id: "a/no-tiers", capabilities: { reasoning: true } }]);
    const handWritten = { high: { reasoningEffort: "high" } };
    const existing = JSON.stringify({
      provider: { omniroute: { models: { "a/no-tiers": { variants: handWritten } } } },
    });
    const cfg = await generate(existing);
    assert.deepEqual(cfg.provider.omniroute.models["a/no-tiers"].variants, handWritten);
  });

  it("leaves a user-shaped variants object untouched on regeneration", async () => {
    stubCatalog([
      { id: "a/m", capabilities: { reasoning: true, effort_tiers: tiers } },
      { id: "a/n", capabilities: { reasoning: true, effort_tiers: tiers } },
      { id: "a/o", capabilities: { reasoning: true, effort_tiers: tiers } },
    ]);
    const renamedKey = { fast: { reasoningEffort: "low" } };
    const extraKey = { low: { reasoningEffort: "low", textVerbosity: "low" } };
    const empty = {};
    const existing = JSON.stringify({
      provider: {
        omniroute: {
          models: {
            "a/m": { variants: renamedKey },
            "a/n": { variants: extraKey },
            "a/o": { variants: empty },
          },
        },
      },
    });
    const models = (await generate(existing)).provider.omniroute.models;
    assert.deepEqual(models["a/m"].variants, renamedKey);
    assert.deepEqual(models["a/n"].variants, extraKey);
    assert.deepEqual(models["a/o"].variants, empty);
  });

  it("writes no variants for an effort-suffixed row whose base id is listed", async () => {
    stubCatalog([
      { id: "cc/claude-opus-5-5", capabilities: { reasoning: true, effort_tiers: tiers } },
      { id: "cc/claude-opus-5-5-low", capabilities: { reasoning: true, effort_tiers: tiers } },
      { id: "cu/gpt-5-high", capabilities: { reasoning: true, effort_tiers: tiers } },
    ]);
    const models = (await generate()).provider.omniroute.models;
    assert.deepEqual(Object.keys(models["cc/claude-opus-5-5"].variants), tiers);
    assert.equal("variants" in models["cc/claude-opus-5-5-low"], false);
    // No listed base id: nothing says the suffix is a variant of something else.
    assert.deepEqual(Object.keys(models["cu/gpt-5-high"].variants), tiers);
  });

  it("writes no variants for a registered Codex `-ultra` alias whose base id is listed", async () => {
    const codexTiers = ["low", "medium", "high", "xhigh", "max", "ultra"];
    stubCatalog([
      { id: "cx/gpt-6-sol", capabilities: { reasoning: true, effort_tiers: codexTiers } },
      { id: "cx/gpt-6-sol-ultra", capabilities: { reasoning: true, effort_tiers: codexTiers } },
      { id: "dv/nemotron-3", capabilities: { reasoning: true, effort_tiers: tiers } },
      { id: "dv/nemotron-3-ultra", capabilities: { reasoning: true, effort_tiers: tiers } },
    ]);
    const models = (await generate()).provider.omniroute.models;
    assert.deepEqual(Object.keys(models["cx/gpt-6-sol"].variants), codexTiers);
    assert.equal("variants" in models["cx/gpt-6-sol-ultra"], false);
    // `-ultra` is only an effort suffix for registered Codex bases.
    assert.deepEqual(Object.keys(models["dv/nemotron-3-ultra"].variants), tiers);
  });

  it("writes no variants for a `-minimal` alias whose base id is listed", async () => {
    const museTiers = ["minimal", "low", "medium", "high"];
    stubCatalog([
      { id: "mc/muse-ember-1.0", capabilities: { reasoning: true, effort_tiers: museTiers } },
      {
        id: "mc/muse-ember-1.0-minimal",
        capabilities: { reasoning: true, effort_tiers: museTiers },
      },
    ]);
    const models = (await generate()).provider.omniroute.models;
    assert.deepEqual(Object.keys(models["mc/muse-ember-1.0"].variants), museTiers);
    assert.equal("variants" in models["mc/muse-ember-1.0-minimal"], false);
  });
});
