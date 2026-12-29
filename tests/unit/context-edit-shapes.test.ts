import assert from "node:assert/strict";
import test from "node:test";

import {
  applyContextEditingToBody,
  CLEAR_THINKING_STRATEGY,
  CLEAR_TOOL_USES_STRATEGY,
  extractContextEditingTelemetry,
} from "../../open-sse/config/contextEditing.ts";

test("mixed context edits retain unknown entries and leave the caller's array untouched", () => {
  const thinking = { type: CLEAR_THINKING_STRATEGY };
  const custom = { type: 42 };
  const original = [null, custom, thinking, "other"];
  const management = { edits: original };
  const body = { context_management: management };
  applyContextEditingToBody(body, { enabled: true });
  applyContextEditingToBody(body, { enabled: true });
  assert.equal(body.context_management, management);
  assert.deepEqual(original, [null, custom, thinking, "other"]);
  assert.deepEqual(management.edits.slice(0, 4), [thinking, null, custom, "other"]);
  assert.equal(management.edits.length, 5);
  assert.deepEqual(management.edits.at(-1), {
    type: CLEAR_TOOL_USES_STRATEGY,
    trigger: { type: "input_tokens", value: 100000 },
    keep: { type: "tool_uses", value: 3 },
  });
});

test("an empty first telemetry array wins while a malformed field allows fallback", () => {
  const usage = { applied_edits: [{ cleared_input_tokens: 7 }] };
  assert.equal(
    extractContextEditingTelemetry({ context_management: { applied_edits: [] }, usage }),
    null
  );
  assert.deepEqual(
    extractContextEditingTelemetry({ context_management: { applied_edits: false }, usage }),
    {
      editCount: 1,
      clearedInputTokens: 7,
      clearedToolUses: 0,
    }
  );
});
