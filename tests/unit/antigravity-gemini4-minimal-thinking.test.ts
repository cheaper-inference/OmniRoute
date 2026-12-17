import test from "node:test";
import assert from "node:assert/strict";

// Gemini 4 rejects the `MINIMAL` thinking level ("Invalid Argument"). The
// Antigravity executor normalizes `generationConfig` in
// `applyAntigravityGenerationDefaults()` before the request leaves; a MINIMAL
// level on a gemini-4 model must be downgraded to `low` there.

import {
  __test_applyAntigravityGenerationDefaults as applyAntigravityGenerationDefaults,
} from "../../open-sse/executors/antigravity.ts";

function thinkingConfigFor(modelId: string, thinkingLevel: string): Record<string, unknown> {
  const request: Record<string, unknown> = {
    generationConfig: {
      thinkingConfig: { thinkingLevel },
    },
  };
  applyAntigravityGenerationDefaults(request, modelId);
  const config = (request.generationConfig as Record<string, unknown>).thinkingConfig;
  return (config && typeof config === "object" ? config : {}) as Record<string, unknown>;
}

test("applyAntigravityGenerationDefaults downgrades MINIMAL to low on gemini-4 models", () => {
  for (const modelId of [
    "gemini-4-argon-high",
    "gemini-4-carbon-medium",
    "gemini-4-neon-low",
    "agy/gemini-4-hydrogen-xhigh",
  ]) {
    const config = thinkingConfigFor(modelId, "MINIMAL");
    assert.equal(
      config.thinkingLevel,
      "low",
      `${modelId} must not send MINIMAL thinkingLevel upstream`
    );
  }
});

test("applyAntigravityGenerationDefaults is case- and whitespace-insensitive for MINIMAL", () => {
  for (const level of ["minimal", "Minimal", " MINIMAL "]) {
    const config = thinkingConfigFor("gemini-4-argon-high", level);
    assert.equal(config.thinkingLevel, "low");
  }
});

test("applyAntigravityGenerationDefaults leaves non-gemini-4 models untouched", () => {
  const config = thinkingConfigFor("gemini-3.8-flash-high", "MINIMAL");
  assert.equal(config.thinkingLevel, "MINIMAL");
});

test("applyAntigravityGenerationDefaults preserves non-MINIMAL gemini-4 levels", () => {
  for (const level of ["low", "medium", "high", "xhigh"]) {
    const config = thinkingConfigFor("gemini-4-argon-high", level);
    assert.equal(config.thinkingLevel, level);
  }
});
