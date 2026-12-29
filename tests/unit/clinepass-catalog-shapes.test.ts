import assert from "node:assert/strict";
import test from "node:test";

import {
  parseClineModels,
  parseClineRecommendedModels,
  parseClinepassRecommendedModels,
} from "../../open-sse/services/clinepassModels.ts";

test("mixed recommendations keep the first normalized id and isolate subscription entries", () => {
  const payload = {
    clinePass: [null, [], { id: "other" }, { id: " cline-pass/m ", name: 7 }],
    recommended: [false, { id: " m ", name: " First ", description: " info " }],
    free: [{ id: "m", name: "Duplicate" }, { id: " " }, { id: "other", description: false }],
  };
  assert.deepEqual(parseClinepassRecommendedModels(payload), [
    { id: "cline-pass/m", name: "cline-pass/m" },
  ]);
  assert.deepEqual(parseClineRecommendedModels(payload), [
    { id: "m", name: "First", description: "info" },
    { id: "other", name: "other" },
  ]);
});

test("full catalog prefers an array in data and otherwise falls back to models", () => {
  const architecture = { modality: "image+text -> TEXT " };
  const models = [
    null,
    { id: "bad", architecture: [] },
    { id: "other", architecture: { modality: 1 } },
    { id: "cline-pass/m", architecture },
    { id: "visible", architecture },
  ];
  assert.deepEqual(parseClineModels({ data: [], models }), []);
  assert.deepEqual(parseClineModels({ data: {}, models }), [{ id: "visible", name: "visible" }]);
  assert.deepEqual(parseClineModels(models), parseClineModels({ data: models }));
});
