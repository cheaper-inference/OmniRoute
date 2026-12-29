// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import { GET, POST } from "@/app/api/v1/management/proxy-subscriptions/route";
import {
  DELETE,
  GET as getById,
  PATCH,
} from "@/app/api/v1/management/proxy-subscriptions/[id]/route";
import {
  createSubscription,
  updateSubscription,
  listSubscriptions,
  getSubscriptionById,
  deleteSubscription,
} from "@/lib/proxySubscription";

vi.mock("@/lib/proxySubscription/selectorTrigger", () => ({ clampSelectorGapSeconds: vi.fn() }));
vi.mock("@/shared/utils/featureFlags", () => ({ isProxySkipRecentlyFailedEnabled: () => false }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/proxySubscription", async () => ({
  ...(await import("@/lib/proxySubscription/schema")),
  startSubscriptionScheduler: vi.fn(),
  createSubscription: vi.fn(),
  updateSubscription: vi.fn(),
  listSubscriptions: vi.fn(),
  getSubscriptionById: vi.fn(),
  deleteSubscription: vi.fn(),
}));

const url = "http://localhost/api/v1/management/proxy-subscriptions";
const ctx = { params: Promise.resolve({ id: "fixture" }) };

beforeEach(() => {
  vi.clearAllMocks();
});

it.each(["{", "null", "42"])("rejects %s before either subscription write", async (body) => {
  const created = await POST(new Request(url, { method: "POST", body }));
  const updated = await PATCH(new Request(url + "/fixture", { method: "PATCH", body }), ctx);
  expect(created.status).toBe(400);
  expect(updated.status).toBe(400);
  expect(createSubscription).not.toHaveBeenCalled();
  expect(updateSubscription).not.toHaveBeenCalled();
});

it("uses route-specific fallback messages for non-Error service failures", async () => {
  vi.mocked(listSubscriptions).mockRejectedValueOnce("unavailable");
  vi.mocked(getSubscriptionById).mockRejectedValueOnce(null);
  vi.mocked(deleteSubscription).mockRejectedValueOnce({ status: 503 });
  const list = await GET(new Request(url));
  const item = await getById(new Request(url + "/fixture"), ctx);
  const removed = await DELETE(new Request(url + "/fixture", { method: "DELETE" }), ctx);
  expect([list.status, item.status, removed.status]).toEqual([500, 500, 503]);
  expect(await list.json()).toMatchObject({
    error: { message: "Failed to list proxy subscriptions" },
  });
  expect(await item.json()).toMatchObject({
    error: { message: "Failed to load proxy subscription" },
  });
  expect(await removed.json()).toMatchObject({
    error: { message: "Failed to delete proxy subscription" },
  });
});

it("keeps the existing empty array handling distinct for creation and update", async () => {
  vi.mocked(updateSubscription).mockResolvedValueOnce(null);
  const created = await POST(new Request(url, { method: "POST", body: "[]" }));
  const updated = await PATCH(new Request(url + "/fixture", { method: "PATCH", body: "[]" }), ctx);
  expect(created.status).toBe(400);
  expect(createSubscription).not.toHaveBeenCalled();
  expect(updateSubscription).toHaveBeenCalledExactlyOnceWith("fixture", {});
  expect(updated.status).toBe(404);
});
