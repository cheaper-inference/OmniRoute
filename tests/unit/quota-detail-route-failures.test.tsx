// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import * as plan from "@/app/api/quota/plans/[connectionId]/route";
import * as pool from "@/app/api/quota/pools/[id]/route";

const store = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/providerPlans", () => ({ getPlan: store, upsertPlan: store }));
vi.mock("@/lib/db/quotaPools", () => ({ getPool: store, updatePool: store, deletePool: store }));
vi.mock("@/lib/db/quotaMemberBreakdown", () => ({}));
vi.mock("@/lib/quota/connectionProvider", () => ({
  resolveConnectionProvider: async () => "fixture",
}));
vi.mock("@/lib/quota/planResolver", () => ({}));
vi.mock("@/lib/quota/quotaKey", () => ({}));
vi.mock("@/lib/compliance/index", () => ({}));

const context = { params: Promise.resolve({ connectionId: "example", id: "example" }) };
const url = "http://localhost/api/quota/";
const dimensions = [{ unit: "requests", window: "daily", limit: 10 }];
beforeEach(() => {
  store.mockReset();
});

for (const [action, handler, method, payload] of [
  ["get plan", plan.GET, "GET", undefined],
  ["upsert plan", plan.PUT, "PUT", { dimensions }],
  ["delete plan", plan.DELETE, "DELETE", undefined],
  ["get pool", pool.GET, "GET", undefined],
  ["update pool", pool.PATCH, "PATCH", { name: "example" }],
  ["delete pool", pool.DELETE, "DELETE", undefined],
] as const) {
  it.each([
    [new Error("unavailable"), "unavailable"],
    ["unexpected", "Failed to " + action],
  ] as const)(`${action} handles %s`, async (failure, message) => {
    store.mockImplementationOnce(() => {
      throw failure;
    });
    const response = await handler(
      new Request(url, { method, body: JSON.stringify(payload) }),
      context
    );
    expect(store).toHaveBeenCalledOnce();
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { message } });
  });
}
for (const [method, handler] of [
  ["PUT", plan.PUT],
  ["PATCH", pool.PATCH],
] as const) {
  it.each(["{", "[]"])(`${method} refuses invalid input %s before storage`, async (body) => {
    const response = await handler(new Request(url, { method, body }), context);
    expect(response.status).toBe(400);
    expect(store).not.toHaveBeenCalled();
  });
}
