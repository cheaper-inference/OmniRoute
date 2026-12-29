/**
 * Coding-plan responses feed quota keys, dashboard labels and one upstream request per plan.
 * These tests pin the bounds on what a response may contribute.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  getKilocodeUsage,
  parseCodingPlanSubscriptions,
  parseCodingPlanUsage,
  buildCodingPlanUsageResult,
} from "../../open-sse/services/usage/kilocode.ts";

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const usageBody = (windows: unknown[]) => ({ result: { data: { subscription: { windows } } } });
const listBody = (subscriptions: unknown[]) => [{ result: { data: subscriptions } }];
const win = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  remainingPercent: 50,
  resetsAt: null,
  ...extra,
});

test("parseCodingPlanUsage: keeps the window ids the service uses", () => {
  const ids = ["short_term", "weekly", "monthly", "5h", "tier-1.a:b", "x".repeat(64)];
  const usage = parseCodingPlanUsage(usageBody(ids.map((id) => win(id))), "sub", "Plan", "P");
  assert.deepEqual(
    usage!.windows.map((w) => w.id),
    ids
  );
});

test("parseCodingPlanUsage: drops a window whose id is not a short plain token", () => {
  const bad = ["x".repeat(65), "a b", "a/b", "a\nb", "<b>", "janela-é", "a".repeat(5000)];
  const usage = parseCodingPlanUsage(
    usageBody([...bad.map((id) => win(id)), win("weekly")]),
    "sub",
    "Plan",
    "P"
  );
  assert.deepEqual(
    usage!.windows.map((w) => w.id),
    ["weekly"]
  );
  assert.equal(parseCodingPlanUsage(usageBody(bad.map((id) => win(id))), "sub", "Plan", "P"), null);
});

test("parseCodingPlanUsage: reads a bounded number of windows", () => {
  const many = Array.from({ length: 500 }, (_, i) => win(`w${i}`));
  const usage = parseCodingPlanUsage(usageBody(many), "sub", "Plan", "P");
  assert.equal(usage!.windows.length, 12);
  assert.equal(usage!.windows[0].id, "w0");
  assert.equal(usage!.windows[11].id, "w11");
});

test("parseCodingPlanUsage: an over-long period unit falls back to the window id label", () => {
  const usage = parseCodingPlanUsage(
    usageBody([
      win("weekly", { period: { unit: "u".repeat(17), value: 1 } }),
      win("monthly", { period: { unit: "fortnight", value: 2 } }),
    ]),
    "sub",
    "Plan",
    "P"
  )!;
  assert.equal(usage.windows[0].period, undefined);
  assert.deepEqual(usage.windows[1].period, { unit: "fortnight", value: 2 });
  const quotas = buildCodingPlanUsageResult([usage]).quotas;
  assert.equal(quotas["codingPlan_p_sub_weekly"].displayName, "Plan (weekly)");
  assert.equal(quotas["codingPlan_p_sub_monthly"].displayName, "Plan (2fortnight)");
});

test("parseCodingPlanSubscriptions: plan and provider names are cut to a label length", () => {
  const subs = parseCodingPlanSubscriptions(
    listBody([
      {
        id: "sub-1",
        planName: "N".repeat(5000),
        providerName: "P".repeat(5000),
        status: "active",
        canQueryUsage: true,
      },
      { id: "sub-2", planName: "Short", providerName: "BytePlus", status: "active" },
    ])
  );
  assert.equal(subs[0].planName, "N".repeat(80));
  assert.equal(subs[0].providerName, "P".repeat(80));
  assert.equal(subs[1].planName, "Short");
  assert.equal(subs[1].providerName, "BytePlus");
});

test("parseCodingPlanSubscriptions: drops a subscription whose id is over-long", () => {
  const subs = parseCodingPlanSubscriptions(
    listBody([
      { id: "s".repeat(129), status: "active", canQueryUsage: true },
      { id: "s".repeat(128), status: "active", canQueryUsage: true },
    ])
  );
  assert.deepEqual(
    subs.map((s) => s.id.length),
    [128]
  );
});

test("getKilocodeUsage: queries a bounded number of coding plans", async () => {
  const subscriptions = Array.from({ length: 60 }, (_, i) => ({
    id: `sub-${i}`,
    planName: `Plan ${i}`,
    providerName: "BytePlus",
    status: "active",
    canQueryUsage: true,
  }));
  const asked: string[] = [];
  globalThis.fetch = async (url: unknown) => {
    const u = String(url);
    if (u.includes("/api/profile/balance")) return jsonResponse({ balance: 1 });
    if (u.includes("codingPlans.listSubscriptions")) return jsonResponse(listBody(subscriptions));
    if (u.includes("codingPlans.getUsage")) {
      asked.push(new URL(u).searchParams.get("input") ?? "");
      return jsonResponse(usageBody([win("weekly")]));
    }
    return jsonResponse([{ result: { data: { subscription: null } } }]);
  };

  const usage = (await getKilocodeUsage("conn-bounded", { accessToken: "oauth-token-value" })) as {
    quotas: Record<string, unknown>;
  };
  assert.equal(asked.length, 20);
  assert.equal(asked[0], JSON.stringify({ subscriptionId: "sub-0" }));
  assert.equal(asked[19], JSON.stringify({ subscriptionId: "sub-19" }));
  const planKeys = Object.keys(usage.quotas).filter((key) => key.startsWith("codingPlan_"));
  assert.equal(planKeys.length, 20);
  assert.ok(usage.quotas["balance"]);
});
