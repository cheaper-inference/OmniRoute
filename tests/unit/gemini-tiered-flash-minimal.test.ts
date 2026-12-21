import assert from "node:assert/strict";
import test from "node:test";

import {
  openaiToAntigravityRequest,
  openaiToGeminiRequest,
} from "../../open-sse/translator/request/openai-to-gemini.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const body = { messages: [{ role: "user", content: "hello" }] };
const credentials = { projectId: "test-project" };

test.after(() => resetDbInstance());

for (const version of ["3.6", "3.7", "3.8"]) {
  const model = `gemini-${version}-flash`;

  for (const suffix of ["tiered", "low", "medium", "high"]) {
    test(`Antigravity floors an explicit MINIMAL level on ${model}-${suffix}`, () => {
      const selectedModel = `${model}-${suffix}`;
      const translated = openaiToAntigravityRequest(
        `antigravity/${selectedModel}`,
        {
          ...body,
          generationConfig: { thinkingConfig: { thinkingLevel: " MINIMAL " } },
          reasoning_effort: "high",
        },
        false,
        credentials
      );
      assert.equal(translated.model, selectedModel);
      assert.deepEqual(translated.request.generationConfig.thinkingConfig, {
        thinkingLevel: "low",
        includeThoughts: true,
      });
    });
  }

  test(`Gemini floors a top-level minimal level on ${model}`, () => {
    const translated = openaiToGeminiRequest(model, { ...body, thinking_level: "minimal" }, false);
    assert.deepEqual(translated.generationConfig.thinkingConfig, {
      thinkingLevel: "low",
      includeThoughts: true,
    });
  });

  test(`Antigravity maps minimal effort to the same control as low on ${model}`, () => {
    const translateEffort = (reasoning_effort: string) =>
      openaiToAntigravityRequest(model, { ...body, reasoning_effort }, false, credentials).request
        .generationConfig.thinkingConfig;
    assert.deepEqual(translateEffort("minimal"), translateEffort("low"));
  });
}

test("Antigravity keeps the default on the Gemini 3.8 Flash high tier", () => {
  const translated = openaiToAntigravityRequest("gemini-3.8-flash-high", body, false, credentials);
  assert.deepEqual(translated.request.generationConfig.thinkingConfig, {
    thinkingLevel: "high",
    includeThoughts: true,
  });
});

test("Antigravity keeps minimal on Gemini 3.5 Flash-Lite", () => {
  const translated = openaiToAntigravityRequest(
    "gemini-3.5-flash-lite",
    { ...body, thinkingLevel: "minimal", reasoning_effort: "high" },
    false,
    credentials
  );
  assert.deepEqual(translated.request.generationConfig.thinkingConfig, {
    thinkingLevel: "minimal",
    includeThoughts: true,
  });
});
