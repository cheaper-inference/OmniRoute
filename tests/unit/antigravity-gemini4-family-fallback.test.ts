import test from "node:test";
import assert from "node:assert/strict";

import { getModelFamily } from "../../open-sse/services/modelFamilyFallback.ts";
import {
  getNextComboFamilyFallback,
  isSameModelVersion,
} from "../../open-sse/services/modelFamilyFallbackPolicy.ts";

function siblings(model: string, provider?: string): string[] {
  return getModelFamily(model, provider).slice(1);
}

test("a failed Gemini 4 tier steps down to the nearest lower tier first, then up", () => {
  assert.deepEqual(siblings("agy/gemini-4-neon-xhigh"), [
    "agy/gemini-4-neon-high",
    "agy/gemini-4-neon-medium",
    "agy/gemini-4-neon-low",
  ]);
  assert.deepEqual(siblings("agy/gemini-4-neon-high"), [
    "agy/gemini-4-neon-medium",
    "agy/gemini-4-neon-low",
    "agy/gemini-4-neon-xhigh",
  ]);
  assert.deepEqual(siblings("antigravity/gemini-4-hydrogen-medium"), [
    "antigravity/gemini-4-hydrogen-low",
    "antigravity/gemini-4-hydrogen-high",
    "antigravity/gemini-4-hydrogen-xhigh",
  ]);
  assert.deepEqual(siblings("antigravity/gemini-4-hydrogen-low"), [
    "antigravity/gemini-4-hydrogen-medium",
    "antigravity/gemini-4-hydrogen-high",
    "antigravity/gemini-4-hydrogen-xhigh",
  ]);
});

test("Carbon has no xhigh tier, so its family stops at high", () => {
  assert.deepEqual(siblings("agy/gemini-4-carbon-high"), [
    "agy/gemini-4-carbon-medium",
    "agy/gemini-4-carbon-low",
  ]);
  assert.deepEqual(siblings("agy/gemini-4-carbon-low"), [
    "agy/gemini-4-carbon-medium",
    "agy/gemini-4-carbon-high",
  ]);
});

test("a bare Gemini 4 id falls back from the tier it is served at", () => {
  // The bare ids are served at -high (Neon, Hydrogen) and -medium (Carbon), so those tiers
  // are what just failed and must not be offered again.
  assert.deepEqual(siblings("gemini-4-neon", "antigravity"), [
    "gemini-4-neon-medium",
    "gemini-4-neon-low",
    "gemini-4-neon-xhigh",
  ]);
  assert.deepEqual(siblings("gemini-4-carbon", "antigravity"), [
    "gemini-4-carbon-low",
    "gemini-4-carbon-high",
  ]);
});

test("Claude 5.5 tiers on Antigravity hop between their own tiers only", () => {
  assert.deepEqual(siblings("agy/claude-opus-5-5-high"), [
    "agy/claude-opus-5-5-medium",
    "agy/claude-opus-5-5-low",
  ]);
  assert.deepEqual(siblings("antigravity/claude-sonnet-5-5-low"), [
    "antigravity/claude-sonnet-5-5-medium",
    "antigravity/claude-sonnet-5-5-high",
  ]);
  assert.equal(
    isSameModelVersion("claude-opus-5-5-high", "claude-opus-5-5-low", "antigravity"),
    true
  );
  // The tier entries must not replace the bare-id family other providers rely on.
  assert.deepEqual(siblings("anthropic/claude-opus-5-5")[0], "anthropic/claude-opus-5");
});

test("Gemini 4 tiers never cross into another Gemini 4 model", () => {
  assert.equal(siblings("agy/gemini-4-neon-high").length, 3);
  for (const sibling of siblings("agy/gemini-4-neon-high")) {
    assert.match(sibling, /^agy\/gemini-4-neon-/);
  }
});

test("registered sibling tiers are one model version; different models are not", () => {
  for (const provider of ["antigravity", "agy"]) {
    assert.equal(
      isSameModelVersion("gemini-4-neon-high", "gemini-4-neon-xhigh", provider),
      true,
      provider
    );
    assert.equal(
      isSameModelVersion("gemini-4-neon-high", "gemini-4-hydrogen-high", provider),
      false,
      provider
    );
  }
  // One registered effort-like id is not proof of a tier family.
  assert.equal(isSameModelVersion("unknown-high", "unknown-low", "antigravity"), false);
});

test("quality recovery on a combo target hops to the next Gemini 4 tier", async () => {
  assert.equal(
    await getNextComboFamilyFallback({
      model: "gemini-4-neon-high",
      tried: new Set(["gemini-4-neon-high"]),
      provider: "antigravity",
      connectionId: "conn-gemini4-family",
    }),
    "gemini-4-neon-medium"
  );
  assert.equal(
    await getNextComboFamilyFallback({
      model: "gemini-4-hydrogen-xhigh",
      tried: new Set(["gemini-4-hydrogen-xhigh", "gemini-4-hydrogen-high"]),
      provider: "antigravity",
      connectionId: "conn-gemini4-family",
    }),
    "gemini-4-hydrogen-medium"
  );
});
