import assert from "node:assert/strict";
import test from "node:test";

import { isRequestShapeError } from "../../src/sse/services/requestShape.ts";

test("a 422 schema message must be text for providers outside the xAI family", () => {
  const message = "Unknown content type";
  assert.equal(isRequestShapeError("422", message, "gemini"), true);
  assert.equal(isRequestShapeError("422", [message], "gemini"), false);
  assert.equal(isRequestShapeError("422", { message }, "gemini"), false);
});

test("xAI aliases classify missing error bodies by status alone", () => {
  assert.equal(isRequestShapeError("422", null, "xao"), true);
  assert.equal(isRequestShapeError("400", undefined, "xai-oauth"), true);
  assert.equal(isRequestShapeError("429", null, "xao"), false);
});
