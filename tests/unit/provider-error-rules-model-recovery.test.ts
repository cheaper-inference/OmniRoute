import assert from "node:assert/strict";
import { test } from "node:test";

import {
  serializeErrorRulesDraft,
  toErrorRulesDraft,
} from "../../src/app/(dashboard)/dashboard/resilience/cooldowns/components/providerErrorRulesModel.ts";

test("discarding a null default preserves the row index of a blank provider until corrected", () => {
  const draft = toErrorRulesDraft({
    providerErrorDefaults: {
      removed: null,
      alpha: { cooldownMs: 3600000, scope: "model" },
      "  ": { cooldownMs: 120000, scope: "provider" },
    },
  });
  assert.deepEqual(
    draft.defaults.map((row) => row.provider),
    ["alpha", "  "]
  );
  assert.deepEqual(serializeErrorRulesDraft(draft), {
    ok: false,
    issues: [{ kind: "provider", target: "default", index: 1 }],
  });
  draft.defaults[1].provider = " Beta ";
  assert.deepEqual(serializeErrorRulesDraft(draft), {
    ok: true,
    payload: {
      providerErrorRules: {},
      providerErrorDefaults: {
        alpha: { cooldownMs: 3600000, scope: "model" },
        beta: { cooldownMs: 120000, scope: "provider" },
      },
    },
  });
});
