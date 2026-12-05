import test from "node:test";
import assert from "node:assert/strict";

import { vertexProvider } from "../../open-sse/config/providers/registry/vertex/index.ts";
import { isGemini38Model } from "../../open-sse/services/thinkingBudget.ts";

test("vertex catalog lists gemini-4-argon on the Gemini transport", () => {
  const argon = vertexProvider.models.find((model) => model.id === "gemini-4-argon");
  assert.ok(argon, "vertex registry must include gemini-4-argon");
  assert.equal(argon.name, "Gemini 4 Argon (Vertex)");
  assert.equal("targetFormat" in argon, false);
});

test("vertex/gemini-4-argon is routed through thinkingLevel", () => {
  assert.equal(isGemini38Model("vertex/gemini-4-argon"), true);
});
