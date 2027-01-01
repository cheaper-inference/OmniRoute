import assert from "node:assert/strict";
import test from "node:test";

import { hasOperatorNonEmbeddingOverride } from "../../src/lib/memory/embedding/embeddingOverride.ts";

test("discovered metadata alone does not count as an operator override", () => {
  assert.equal(
    hasOperatorNonEmbeddingOverride({ modelType: "chat", supportedEndpoints: [] }),
    false
  );
});

for (const override of [
  { source: "endpoint-override" },
  { endpointCapabilitySource: "operator" },
]) {
  const marker = Object.keys(override)[0];
  test(`${marker}: explicit endpoints take precedence over model metadata`, () => {
    assert.equal(
      hasOperatorNonEmbeddingOverride({
        ...override,
        modelType: "chat",
        supportedEndpoints: ["embeddings"],
      }),
      false
    );
    assert.equal(
      hasOperatorNonEmbeddingOverride({
        ...override,
        apiFormat: "embeddings",
        supportedEndpoints: [],
      }),
      true
    );
  });
  test(`${marker}: fall back to model type and API format without an endpoint array`, () => {
    assert.equal(hasOperatorNonEmbeddingOverride({ ...override, modelType: "chat" }), true);
    assert.equal(
      hasOperatorNonEmbeddingOverride({ ...override, apiFormat: "chat", supportedEndpoints: null }),
      true
    );
    assert.equal(
      hasOperatorNonEmbeddingOverride({
        ...override,
        modelType: "embedding",
        apiFormat: "embeddings",
      }),
      false
    );
    assert.equal(hasOperatorNonEmbeddingOverride(override), false);
  });
}
