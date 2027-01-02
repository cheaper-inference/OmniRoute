import assert from "node:assert/strict";
import test from "node:test";

import { getAzureDeployments, isAzureOpenAIProvider } from "../../src/domain/azureDeployments.ts";

test("Azure deployment names are trimmed and deduplicated in first-seen order without folding case", () => {
  const azureDeployments = Object.freeze([
    " West ",
    null,
    42,
    "West",
    " ",
    "east",
    ["nested"],
    "west",
    " east ",
    { name: "other" },
  ]);
  assert.deepEqual(getAzureDeployments({ azureDeployments }), ["West", "east", "west"]);
});

test("missing and non-list deployment settings yield an empty pool", () => {
  for (const data of [
    undefined,
    null,
    {},
    { azureDeployments: "east,west" },
    { azureDeployments: { name: "east" } },
  ]) {
    assert.deepEqual(getAzureDeployments(data), []);
  }
});

test("Azure OpenAI accepts the short provider alias without matching other Azure services", () => {
  assert.equal(isAzureOpenAIProvider("azure-openai"), true);
  assert.equal(isAzureOpenAIProvider("azure"), true);
  assert.equal(isAzureOpenAIProvider("azure-ai"), false);
  assert.equal(isAzureOpenAIProvider(null), false);
});
