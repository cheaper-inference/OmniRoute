import assert from "node:assert/strict";
import { test } from "node:test";

import { rowLabel } from "../../../../bin/cli/launch/contract.mjs";
import { fixtureCtx } from "./_helpers/fixtureCtx.mjs";

test("rowLabel preserves a display name and falls back to the model ID for empty or missing labels", () => {
  const { label, ...model } = fixtureCtx().view.rows[0];
  assert.ok(label);
  assert.notEqual(label, model.id);
  assert.equal(rowLabel({ ...model, label }), label);
  assert.equal(rowLabel({ ...model, label: "" }), model.id);
  assert.equal(rowLabel(model), model.id);
});
