import assert from "node:assert/strict";
import { test } from "node:test";

import {
  expiryFirstQuotaProvider,
  getExpiryFirstPlan,
  resolveExpiryFirstPlanWeight,
} from "../../src/sse/services/expiryFirstMetrics.ts";

test("plan weights recognize tier words inside provider-specific labels", () => {
  const weights = { lite: 0.75, free: 0.25 };
  assert.equal(resolveExpiryFirstPlanWeight(" Workspace_ENTERPRISE_Annual "), 3);
  assert.equal(resolveExpiryFirstPlanWeight("Workspace_Lite", weights), 0.75);
  assert.equal(resolveExpiryFirstPlanWeight("Free Trial", weights), 0.25);
  assert.equal(resolveExpiryFirstPlanWeight("Freelance", weights), 1);
});

test("capacity overrides ignore unusable values and cap valid weights at 100", () => {
  const weights = { enterprise: Infinity, team: -1, business: 150 };
  assert.equal(resolveExpiryFirstPlanWeight("Enterprise", weights), 3);
  assert.equal(resolveExpiryFirstPlanWeight("Team", weights), 100);
  assert.equal(resolveExpiryFirstPlanWeight("Business", { business: -1 }), 3);
});

test("incomplete plan metadata falls through to the first usable plan", () => {
  const plan = getExpiryFirstPlan({ plan: "  ", chatgptPlanType: 42, workspacePlanType: "Plus" });
  assert.equal(resolveExpiryFirstPlanWeight(plan), 1.5);
  assert.equal(resolveExpiryFirstPlanWeight(getExpiryFirstPlan(null)), 1);
});

test("the cached provider takes priority over the request scope when naming quota windows", () => {
  assert.equal(expiryFirstQuotaProvider("opencode-go", "glm"), "opencode-go");
  assert.equal(expiryFirstQuotaProvider("", "glm"), "glm");
  assert.equal(expiryFirstQuotaProvider(undefined), "");
});
