// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { GET as log } from "@/app/api/quota/pools/[id]/log/route";
import { GET as usage } from "@/app/api/quota/pools/[id]/usage/route";

const { listConsumptionForPool, getPool } = vi.hoisted(() => ({
  listConsumptionForPool: vi.fn(),
  getPool: vi.fn(),
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/quotaConsumption", () => ({ listConsumptionForPool }));
vi.mock("@/lib/db/quotaPools", () => ({ getPool }));
vi.mock("@/lib/quota/QuotaStore", () => ({}));
vi.mock("@/lib/quota/planResolver", () => ({}));
vi.mock("@/lib/quota/connectionProvider", () => ({}));
vi.mock("@/lib/quota/poolUsageSnapshot", () => ({}));

describe.each([
  { report: "log", get: log, lookup: listConsumptionForPool },
  { report: "usage", get: usage, lookup: getPool },
])("pool $report", ({ report, get, lookup }) => {
  it.each([new Error("read failed"), "internal detail"])(
    "handles a lookup failure for %s",
    async (reason) => {
      lookup.mockImplementationOnce(() => {
        throw reason;
      });
      const response = await get(
        new Request("http://localhost/api/quota/pools/example/" + report),
        { params: Promise.resolve({ id: "example" }) }
      );
      expect(response.status).toBe(500);
      expect(await response.json()).toMatchObject({
        error: {
          message: reason instanceof Error ? "read failed" : "Failed to get pool " + report,
        },
      });
    }
  );
});
