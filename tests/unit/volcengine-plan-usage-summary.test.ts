import assert from "node:assert/strict";
import test from "node:test";

import { getVolcenginePlanUsage } from "../../open-sse/services/usage/volcenginePlan.ts";

const settings = { volcConsoleCookie: "test-only" };

test("coding usage includes the plan type and canonical weekly window", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      Result: { PlanType: "Pro", QuotaUsage: [{ Level: "weekly", Percent: 30 }] },
    })
  );
  const summary = await getVolcenginePlanUsage("", "volcengine-coding-plan", settings);
  assert.ok("plan" in summary);
  assert.equal(summary.plan, "Volcano Ark Coding Plan (Pro)");
  assert.ok("quotas" in summary);
  assert.equal(summary.quotas["weekly (7d)"].remaining, 70);
});

test("agent usage reports absolute credits without a plan type", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ Result: { AFPDaily: { Quota: 20, Used: 5 } } })
  );
  const summary = await getVolcenginePlanUsage("", "volcengine-agent-plan", settings);
  assert.ok("plan" in summary);
  assert.equal(summary.plan, "Volcano Ark Agent Plan");
  assert.ok("quotas" in summary);
  assert.equal(summary.quotas.daily.remaining, 15);
});

test("a plan with no active windows omits the tier and quotas", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ Result: { PlanType: "Pro" } }));
  assert.deepEqual(await getVolcenginePlanUsage("", "volcengine-coding-plan", settings), {
    plan: "Volcano Ark Coding Plan",
    message: "Volcano Ark Coding Plan connected. No active quota windows reported.",
  });
});

test("console errors keep their message when no windows are available", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ ResponseMetadata: { Error: { Message: "Maintenance" } } })
  );
  assert.deepEqual(await getVolcenginePlanUsage("", "volcengine-agent-plan", settings), {
    plan: "Volcano Ark Agent Plan",
    message: "Volcano Ark Agent Plan: console usage unavailable (Maintenance).",
  });
});
