import assert from "node:assert/strict";
import test from "node:test";

import { toDiscoveryCatalogModel } from "../../src/app/api/providers/[id]/models/discovery/catalogModels.ts";

test("discovery preserves an explicit vision opt-out and an empty endpoint list", () => {
  const model = {
    id: "text-only",
    name: "Text Only",
    apiFormat: "openai",
    supportedEndpoints: [],
    endpointCapabilitySource: "operator" as const,
    supportsVision: false,
  };
  assert.deepEqual(toDiscoveryCatalogModel(model, "example"), {
    ...model,
    owned_by: "example",
  });
});

test("discovery does not turn untyped vision hints into capability declarations", () => {
  for (const supportsVision of [undefined, null, "true", "false", 1, 0, {}]) {
    const row = toDiscoveryCatalogModel(
      { id: "custom", name: "", apiFormat: "", supportsVision },
      ""
    );
    assert.deepEqual(row, { id: "custom", name: "custom" });
  }
});

test("synced vision models retain declared endpoints without inventing an owner", () => {
  const row = toDiscoveryCatalogModel({
    id: "vision",
    supportsVision: true,
    supportedEndpoints: ["chat/completions", "responses"],
    endpointCapabilitySource: "declared",
  });
  assert.deepEqual(row, {
    id: "vision",
    name: "vision",
    supportsVision: true,
    supportedEndpoints: ["chat/completions", "responses"],
    endpointCapabilitySource: "declared",
  });
});
