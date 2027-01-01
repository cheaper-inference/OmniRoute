import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  clientFacingPromptQlModelId,
  PROMPTQL_FALLBACK_MODELS,
  resolvePromptQlModel,
} from "../../open-sse/services/promptqlModels.ts";

describe("PromptQL model resolution", () => {
  it("maps upstream and configuration IDs back to the public slug regardless of case", () => {
    const entry = PROMPTQL_FALLBACK_MODELS.find(
      (model) => model.configId && model.modelId && !model.modelId.includes(model.id)
    );
    assert.ok(entry?.configId && entry.modelId);
    for (const id of [entry.configId, entry.modelId]) {
      const input = "  pql/" + id.toUpperCase() + "  ";
      assert.deepEqual(resolvePromptQlModel(input), entry);
      assert.equal(clientFacingPromptQlModelId(input), entry.id);
    }
  });

  it("recognizes a catalog slug inside a qualified upstream name", () => {
    const entry = PROMPTQL_FALLBACK_MODELS[0];
    assert.equal(clientFacingPromptQlModelId("promptql/vendor/" + entry.id + ":latest"), entry.id);
  });

  it("preserves the case and nested path of unknown model names", () => {
    const input = "  promptql/Team/Preview-X  ";
    assert.equal(resolvePromptQlModel(input), null);
    assert.equal(clientFacingPromptQlModelId(input), "Team/Preview-X");
  });

  it("defaults only when no usable name remains", () => {
    for (const input of ["", "  ", "pql/", "promptql/", null, { id: "ignored" }]) {
      assert.equal(resolvePromptQlModel(input), null);
      assert.equal(clientFacingPromptQlModelId(input), "promptql-default");
    }
  });
});
