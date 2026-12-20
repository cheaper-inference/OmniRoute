// KEA-9363: a client sees these errors as they are (the dashboard Playground prints
// error.message), so they name the requested model instead of a combo. The
// Community dashboard calls these groups combos and the Enterprise one calls them
// routes; a message that says "model" reads right in both.

import test from "node:test";
import assert from "node:assert/strict";
import {
  buildEmptyComboTargetsPayload,
  buildRecoveryHint,
} from "../../../open-sse/services/combo/pinRecovery.ts";

test("KEA-9363: the empty-pool error names the model, not a combo", () => {
  const { message } = buildEmptyComboTargetsPayload([]);
  assert.equal(message, "This model has no executable targets");
});

test("KEA-9363: the error after context filtering names the model, not a combo", () => {
  const { message } = buildEmptyComboTargetsPayload(
    [{ provider: "openai", modelStr: "gpt-4o-mini" }],
    500000
  );
  assert.equal(
    message,
    "This model has no executable targets after context requirements filtering (minContextWindow: 500000)"
  );
});

test("KEA-9363: the recovery hint for no executable targets says model, not combo", () => {
  const hint = buildRecoveryHint("no_executable_targets");
  assert.doesNotMatch(hint.next_step, /combo/i);
  assert.match(hint.next_step, /no executable targets/);
  // The machine-readable action stays as it was: clients branch on it.
  assert.equal(hint.action, "switch-combo");
});
