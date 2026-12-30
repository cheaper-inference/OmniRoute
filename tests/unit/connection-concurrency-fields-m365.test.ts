import assert from "node:assert/strict";
import test from "node:test";

import { toProviderConnection } from "../../src/lib/db/providers/lazyConnectionView.ts";
import { buildConnectionConcurrencyFields } from "../../src/sse/services/connectionConcurrencyFields.ts";

test("M365 defaults to one concurrent turn even without stored limits", () => {
  const view = toProviderConnection({ id: "default", provider: "copilot-m365-web" });
  assert.deepEqual(buildConnectionConcurrencyFields(view), {
    maxConcurrent: 1,
    rateLimitMaxConcurrent: 1,
    modelConcurrency: null,
    newSessionMaxConcurrent: null,
  });
});

test("M365 keeps both account limits at one while preserving model and session settings", () => {
  const view = toProviderConnection({
    id: "configured",
    provider: "copilot-m365-web",
    maxConcurrent: 8,
    rateLimitOverrides: {
      maxConcurrent: 4,
      modelConcurrency: { "model-a": 2 },
      newSessionMaxConcurrent: 3,
    },
  });
  assert.equal(view.maxConcurrent, 8);
  assert.equal(view.rateLimitMaxConcurrent, 4);
  assert.deepEqual(buildConnectionConcurrencyFields(view), {
    maxConcurrent: 1,
    rateLimitMaxConcurrent: 1,
    modelConcurrency: { "model-a": 2 },
    newSessionMaxConcurrent: 3,
  });
});
