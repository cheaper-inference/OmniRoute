import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  getModelFamily,
  getNextFamilyFallback,
} from "../../open-sse/services/modelFamilyFallback.ts";
import {
  getNextRequestFamilyFallback,
  isSameModelVersion,
} from "../../open-sse/services/modelFamilyFallbackPolicy.ts";

test.after(() => {
  resetDbInstance();
});

test("Gemini 4 and Claude 5.5 tiers step to the nearest lower tier first, then higher", () => {
  for (const provider of ["antigravity", "agy"] as const) {
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-neon-xhigh`), [
      `${provider}/gemini-4-neon-xhigh`,
      `${provider}/gemini-4-neon-high`,
      `${provider}/gemini-4-neon-medium`,
      `${provider}/gemini-4-neon-low`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-neon-high`), [
      `${provider}/gemini-4-neon-high`,
      `${provider}/gemini-4-neon-medium`,
      `${provider}/gemini-4-neon-low`,
      `${provider}/gemini-4-neon-xhigh`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-neon-low`), [
      `${provider}/gemini-4-neon-low`,
      `${provider}/gemini-4-neon-medium`,
      `${provider}/gemini-4-neon-high`,
      `${provider}/gemini-4-neon-xhigh`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-carbon-high`), [
      `${provider}/gemini-4-carbon-high`,
      `${provider}/gemini-4-carbon-medium`,
      `${provider}/gemini-4-carbon-low`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-carbon-medium`), [
      `${provider}/gemini-4-carbon-medium`,
      `${provider}/gemini-4-carbon-low`,
      `${provider}/gemini-4-carbon-high`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/gemini-4-hydrogen-medium`), [
      `${provider}/gemini-4-hydrogen-medium`,
      `${provider}/gemini-4-hydrogen-low`,
      `${provider}/gemini-4-hydrogen-high`,
      `${provider}/gemini-4-hydrogen-xhigh`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/claude-opus-5-5-high`), [
      `${provider}/claude-opus-5-5-high`,
      `${provider}/claude-opus-5-5-medium`,
      `${provider}/claude-opus-5-5-low`,
    ]);
    assert.deepEqual(getModelFamily(`${provider}/claude-sonnet-5-5-medium`), [
      `${provider}/claude-sonnet-5-5-medium`,
      `${provider}/claude-sonnet-5-5-low`,
      `${provider}/claude-sonnet-5-5-high`,
    ]);
  }
});

test("bare Gemini 4 aliases step to the siblings of their default Antigravity tier", () => {
  assert.deepEqual(getModelFamily("antigravity/gemini-4-neon"), [
    "antigravity/gemini-4-neon",
    "antigravity/gemini-4-neon-medium",
    "antigravity/gemini-4-neon-low",
    "antigravity/gemini-4-neon-xhigh",
  ]);
  assert.deepEqual(getModelFamily("antigravity/gemini-4-hydrogen"), [
    "antigravity/gemini-4-hydrogen",
    "antigravity/gemini-4-hydrogen-medium",
    "antigravity/gemini-4-hydrogen-low",
    "antigravity/gemini-4-hydrogen-xhigh",
  ]);
  assert.deepEqual(getModelFamily("antigravity/gemini-4-carbon"), [
    "antigravity/gemini-4-carbon",
    "antigravity/gemini-4-carbon-low",
    "antigravity/gemini-4-carbon-high",
  ]);
});

test("isSameModelVersion collapses sibling tiers registered by one provider without crossing families", () => {
  for (const provider of ["antigravity", "agy"] as const) {
    assert.equal(isSameModelVersion("gemini-4-neon-xhigh", "gemini-4-neon-low", provider), true);
    assert.equal(isSameModelVersion("gemini-4-neon", "gemini-4-neon-medium", provider), true);
    assert.equal(isSameModelVersion("gemini-4-carbon-high", "gemini-4-carbon-low", provider), true);
    assert.equal(isSameModelVersion("claude-opus-5-5-high", "claude-opus-5-5-low", provider), true);
    assert.equal(
      isSameModelVersion("claude-sonnet-5-5-medium", "claude-sonnet-5-5-high", provider),
      true
    );

    // Distinct models/families must remain distinct.
    assert.equal(isSameModelVersion("gemini-4-neon-high", "gemini-4-carbon-high", provider), false);
    assert.equal(
      isSameModelVersion("claude-opus-5-5-high", "claude-sonnet-5-5-high", provider),
      false
    );
  }
});

test("request family fallback steps across sibling tiers without requiring cross-version opt-in", async () => {
  assert.equal(
    await getNextRequestFamilyFallback(
      "antigravity/gemini-4-neon-high",
      new Set(["antigravity/gemini-4-neon-high"]),
      "antigravity"
    ),
    "antigravity/gemini-4-neon-medium"
  );
  assert.equal(
    await getNextRequestFamilyFallback(
      "agy/claude-opus-5-5-high",
      new Set(["agy/claude-opus-5-5-high", "agy/claude-opus-5-5-medium"]),
      "agy"
    ),
    "agy/claude-opus-5-5-low"
  );
});

test("a bare Gemini 4 id counts as an attempt on the tier it is served at", () => {
  // The bare id is sent as -high, so after medium and low the next candidate is xhigh:
  // -high is the request that failed first.
  const tried = new Set<string>();
  const chain: string[] = [];
  let current: string | null = "antigravity/gemini-4-neon";
  while (current) {
    chain.push(current);
    tried.add(current);
    current = getNextFamilyFallback(current, tried);
  }
  assert.deepEqual(chain, [
    "antigravity/gemini-4-neon",
    "antigravity/gemini-4-neon-medium",
    "antigravity/gemini-4-neon-low",
    "antigravity/gemini-4-neon-xhigh",
  ]);
});

test("the tier families and the tier rule do not apply to other providers", () => {
  // Bare claude-opus-5-5 on Anthropic keeps its cross-version family.
  assert.deepEqual(getModelFamily("anthropic/claude-opus-5-5"), [
    "anthropic/claude-opus-5-5",
    "anthropic/claude-opus-5",
    "anthropic/claude-opus-4.8",
    "anthropic/claude-sonnet-5",
  ]);
  // Cursor registers tier ids without a bare id too (Grok 4.6, Gemini 3.7 Flash). It gets no
  // tier family, and two such tiers are still different versions, so a hop between them
  // needs the opt-in.
  for (const provider of ["cursor", "cursor-api"]) {
    assert.deepEqual(getModelFamily(`${provider}/claude-opus-5-5-high`), [
      `${provider}/claude-opus-5-5-high`,
    ]);
    assert.equal(
      isSameModelVersion("gemini-3.7-flash-high", "gemini-3.7-flash-low", provider),
      false
    );
    assert.equal(
      isSameModelVersion("cursor-grok-4.6-high", "cursor-grok-4.6-low", provider),
      false
    );
  }
  for (const provider of ["devin-desktop", "devin-cli", "devin-cli-agentic"]) {
    assert.equal(
      isSameModelVersion("claude-fable-5-1-max", "claude-fable-5-1-xhigh", provider),
      false
    );
  }
});
