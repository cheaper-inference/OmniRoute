import assert from "node:assert/strict";
import test from "node:test";

import {
  resolveKimiWebContextLength,
  resolveKimiWebReasoningEffort,
  type KimiWebModelConfig,
} from "@omniroute/open-sse/config/providers/registry/kimi/web/runtime.ts";

const config: KimiWebModelConfig = {
  scenario: "test",
  supportedReasoningEfforts: ["REASONING_EFFORT_LOW"],
  supportedContextLengths: ["CONTEXT_LENGTH_32K"],
};

test("Kimi runtime normalizes short and prefixed options without doubling the prefix", () => {
  for (const effort of [" Low ", " REASONING_EFFORT_low "]) {
    assert.equal(resolveKimiWebReasoningEffort(effort, config), "REASONING_EFFORT_LOW");
  }
  for (const length of ["32k", " CONTEXT_LENGTH_32k "]) {
    assert.equal(resolveKimiWebContextLength(length, config), "CONTEXT_LENGTH_32K");
  }
});

test("Kimi runtime leaves missing options unset unless a supported default exists", () => {
  const defaults = {
    ...config,
    defaultReasoningEffort: "REASONING_EFFORT_LOW",
    defaultContextLength: "CONTEXT_LENGTH_32K",
  };
  for (const value of [undefined, null, "   ", 32]) {
    assert.equal(resolveKimiWebReasoningEffort(value, config), undefined);
    assert.equal(resolveKimiWebContextLength(value, config), undefined);
    assert.equal(resolveKimiWebReasoningEffort(value, defaults), defaults.defaultReasoningEffort);
    assert.equal(resolveKimiWebContextLength(value, defaults), defaults.defaultContextLength);
  }
  assert.throws(() => resolveKimiWebContextLength(" 64k ", defaults), /context_length=64k$/);
});

test("Kimi runtime reports unsupported default values when no request option was supplied", () => {
  const invalid = {
    ...config,
    defaultReasoningEffort: "REASONING_EFFORT_HIGH",
    defaultContextLength: "CONTEXT_LENGTH_64K",
  };
  assert.throws(
    () => resolveKimiWebReasoningEffort(null, invalid),
    /reasoning_effort=REASONING_EFFORT_HIGH$/
  );
  assert.throws(
    () => resolveKimiWebContextLength(undefined, invalid),
    /context_length=CONTEXT_LENGTH_64K$/
  );
});
