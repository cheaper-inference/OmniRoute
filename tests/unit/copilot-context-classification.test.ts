import assert from "node:assert/strict";
import { test } from "node:test";

import { classifyCopilotContextError } from "../../open-sse/executors/github/contextError.ts";

const overflow = "Your input exceeds the context window of this model.";
const code = "invalid_request_body";

test("GitHub Enterprise Copilot context errors retain HTTP 400 with trailing advice", () => {
  const result = classifyCopilotContextError(
    "ghe-copilot",
    400,
    code,
    overflow + " Shorten the input."
  );
  assert.deepEqual(result, { status: 400, code: "context_length_exceeded" });
});

test("matching text alone does not classify unrelated validation errors as context overflow", () => {
  for (const provider of [null, "other"]) {
    assert.equal(classifyCopilotContextError(provider, 400, code, overflow), null);
  }
  assert.equal(classifyCopilotContextError("github", 422, code, overflow), null);
  assert.equal(classifyCopilotContextError("github", 400, "invalid_model", overflow), null);
  assert.equal(classifyCopilotContextError("ghe-copilot", 400, code, undefined), null);
  assert.equal(classifyCopilotContextError("ghe-copilot", 400, code, "Example: " + overflow), null);
});
