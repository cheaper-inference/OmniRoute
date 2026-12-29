import { expect, it, vi } from "vitest";

import { settleConnectionFollowUpsAfterEachTest } from "../../helpers/connectionFollowUps.vitest.ts";

settleConnectionFollowUpsAfterEachTest();

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  update: vi.fn(),
  audit: vi.fn(),
}));

vi.mock("@/models", () => ({
  getProviderConnections: async () => [],
  getProviderConnectionById: mocks.get,
  updateProviderConnection: mocks.update,
  isCloudEnabled: () => false,
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({
  requireManagementAuth: async () => null,
}));
vi.mock("@/lib/compliance/index", () => ({
  getAuditRequestContext: () => ({}),
  logAuditEvent: mocks.audit,
}));
vi.mock("@/app/api/providers/[id]/test/route", () => ({
  testSingleConnection: vi.fn(),
}));

it("reports applied, missing and blocked activations separately from the actual PATCH handler", async () => {
  mocks.get.mockImplementation(async (id) =>
    id === "missing" ? null : { id, providerSpecificData: {} }
  );
  mocks.update.mockImplementation(async (id) => ({ id, isActive: id === "applied" }));
  const { PATCH } = await import("@/app/api/providers/route");
  const res = await PATCH(
    new Request("http://localhost/api/providers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: ["applied", "blocked", "missing"], isActive: true }),
    })
  );
  expect(res.status).toBe(200);
  expect(await res.json()).toMatchObject({
    updated: 1,
    notFound: ["missing"],
    blocked: ["blocked"],
  });
  expect(mocks.update.mock.calls.map(([id]) => id)).toEqual(["applied", "blocked"]);
  expect(mocks.audit).toHaveBeenCalledWith(
    expect.objectContaining({
      action: "provider.credentials.batch_updated",
      status: "warn",
      metadata: expect.objectContaining({
        updated: 1,
        blocked: ["blocked"],
        notFound: ["missing"],
      }),
    })
  );
});
