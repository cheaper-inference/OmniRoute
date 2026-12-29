// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET as plans } from "@/app/api/quota/plans/route";
import { GET as preview } from "@/app/api/quota/preview/route";

const { listPlans, enforceQuotaShare } = vi.hoisted(() => ({
  listPlans: vi.fn(),
  enforceQuotaShare: vi.fn(),
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/providerPlans", () => ({ listPlans }));
vi.mock("@/lib/quota/planRegistry", () => ({ knownProviders: () => [] }));
vi.mock("@/lib/db/quotaPools", () => ({ getPool: () => ({ connectionId: "example" }) }));
vi.mock("@/lib/quota/enforce", () => ({ enforceQuotaShare }));

it.each([new Error("read failed"), "internal detail"])(
  "handles a plan lookup failure for %s",
  async (reason) => {
    listPlans.mockImplementationOnce(() => {
      throw reason;
    });
    const response = await plans(new Request("http://localhost/api/quota/plans"));
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({
      error: { message: reason instanceof Error ? "read failed" : "Failed to list plans" },
    });
  }
);

it.each([new Error("preview failed"), "internal detail"])(
  "handles a rejected quota preview for %s",
  async (reason) => {
    enforceQuotaShare.mockRejectedValueOnce(reason);
    const response = await preview(
      new Request(
        "http://localhost/api/quota/preview?poolId=pool&apiKeyId=example&estimatedTokens=42"
      )
    );
    expect(enforceQuotaShare).toHaveBeenLastCalledWith(
      expect.objectContaining({ estimatedCost: expect.objectContaining({ tokens: 42 }) })
    );
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({
      error: {
        message: reason instanceof Error ? "preview failed" : "Failed to preview quota enforcement",
      },
    });
  }
);
