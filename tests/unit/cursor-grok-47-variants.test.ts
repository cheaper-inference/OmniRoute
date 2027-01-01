import assert from "node:assert/strict";
import test from "node:test";

import {
  CURSOR_GROK_47_MODELS,
  GROK_47_CONTEXTS,
  GROK_47_EFFORTS,
  resolveCursorGrok47Variant,
} from "../../open-sse/config/providers/registry/cursor/grok47.ts";

test("Grok variants cover each context in catalog order and round-trip their parameters", () => {
  let index = 0;
  for (const [context, length] of Object.entries(GROK_47_CONTEXTS)) {
    for (const effort of GROK_47_EFFORTS) {
      for (const fast of [false, true]) {
        const variant = CURSOR_GROK_47_MODELS[index++];
        assert.equal(variant.contextLength, length);
        assert.deepEqual(resolveCursorGrok47Variant(variant.id)?.parameters, [
          { id: "context", value: context },
          { id: "effort", value: effort },
          { id: "fast", value: String(fast) },
        ]);
      }
    }
  }
  assert.equal(CURSOR_GROK_47_MODELS.length, index);
});
