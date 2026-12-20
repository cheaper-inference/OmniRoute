/**
 * Adaptive-only Claude models (Opus 4.7+, Sonnet 5+, Fable 5, Haiku 5.5) reject
 * temperature/top_p/top_k with a 400 on every host that serves them, not only on
 * Anthropic itself. The strip is derived from the model spec, so a provider or a new
 * model id cannot miss it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { getUnsupportedParams } from "../../open-sse/config/providerRegistry.ts";
import { isAdaptiveThinkingOnly } from "../../src/shared/constants/modelSpecs.ts";

const SAMPLING = ["temperature", "top_p", "top_k"];

test("every registry Claude model that is adaptive-only strips sampling params on every host", () => {
  const missing: string[] = [];
  let checked = 0;
  for (const [provider, entry] of Object.entries(REGISTRY)) {
    for (const model of entry.models ?? []) {
      if (!/claude/i.test(model.id) || !isAdaptiveThinkingOnly(model.id)) continue;
      checked++;
      const unsupported = getUnsupportedParams(provider, model.id);
      for (const param of SAMPLING) {
        if (!unsupported.includes(param)) missing.push(`${provider}/${model.id} keeps ${param}`);
      }
    }
  }
  assert.ok(checked > 20, `expected many adaptive Claude registry ids, saw ${checked}`);
  assert.deepEqual(missing, []);
});

test("named hosts from the report strip sampling params", () => {
  for (const [provider, model] of [
    ["github", "claude-sonnet-5"],
    ["github", "claude-sonnet-5-5"],
    ["github", "claude-fable-5.1"],
    ["vertex", "claude-opus-4-7"],
    ["vertex", "claude-haiku-5-5"],
    ["opencode-zen", "claude-sonnet-5"],
    ["opencode-go", "claude-haiku-5-5"],
  ] as const) {
    const unsupported = getUnsupportedParams(provider, model);
    for (const param of SAMPLING) {
      assert.ok(unsupported.includes(param), `${provider}/${model} must strip ${param}`);
    }
  }
});

test("ids served by hosts with no registry entry for them still strip sampling params", () => {
  for (const [provider, model] of [
    ["openrouter", "anthropic/claude-opus-5-5"],
    ["my-custom-gateway", "claude-sonnet-5-5"],
    ["bedrock", "anthropic.claude-opus-4-8"],
  ] as const) {
    const unsupported = getUnsupportedParams(provider, model);
    for (const param of SAMPLING) {
      assert.ok(unsupported.includes(param), `${provider}/${model} must strip ${param}`);
    }
  }
});

test("models that still accept sampling params keep them", () => {
  for (const [provider, model] of [
    ["vertex", "claude-opus-4-6"],
    ["vertex", "claude-sonnet-4-5"],
    ["github", "claude-sonnet-4.6"],
    ["opencode-zen", "claude-haiku-4-5"],
    ["openrouter", "anthropic/claude-opus-4-6"],
    // adaptive-only but not Claude: the Anthropic 400 is not known for it
    ["minimax", "minimax-m3"],
  ] as const) {
    const unsupported = getUnsupportedParams(provider, model);
    for (const param of SAMPLING) {
      assert.ok(!unsupported.includes(param), `${provider}/${model} must keep ${param}`);
    }
  }
});
