// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import { DELETE, GET } from "@/app/api/settings/free-proxies/route";
import { GET as getStats } from "@/app/api/settings/free-proxies/stats/route";
import {
  countFreeProxies,
  deleteFreeProxy,
  getFreeProxyStats,
  listFreeProxies,
} from "@/lib/db/freeProxies";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/freeProxies", () => ({
  listFreeProxies: vi.fn(),
  countFreeProxies: vi.fn(),
  deleteFreeProxy: vi.fn(),
  getFreeProxyStats: vi.fn(),
  getFreeProxySyncErrors: vi.fn(),
  clearFreeProxiesBySource: vi.fn(),
}));
vi.mock("@/lib/freeProxyProviders", () => ({ getAllProviders: () => [] }));
vi.mock("@/lib/freeProxyProviders/scheduler", () => ({
  isFreeProxyAutoSyncEnabled: () => false,
  getFreeProxyAutoSyncIntervalMs: () => 60000,
}));

const url = "http://localhost/api/settings/free-proxies";

beforeEach(() => {
  vi.resetAllMocks();
});

it("passes the same validated sources to listing and counting", async () => {
  vi.mocked(listFreeProxies).mockResolvedValueOnce([]);
  vi.mocked(countFreeProxies).mockResolvedValueOnce(0);
  const response = await GET(new Request(url + "?sources=1proxy,,proxifly"));
  expect(response.status).toBe(200);
  const filter = { sources: ["1proxy", "proxifly"] };
  expect(listFreeProxies).toHaveBeenCalledWith(expect.objectContaining(filter));
  expect(countFreeProxies).toHaveBeenCalledWith(expect.objectContaining(filter));
});

it("rejects unknown sources before querying storage", async () => {
  const response = await GET(new Request(url + "?sources=1proxy,invalid"));
  expect(response.status).toBe(400);
  expect(listFreeProxies).not.toHaveBeenCalled();
  expect(countFreeProxies).not.toHaveBeenCalled();
});

async function expectFailure(response: Response, message: string) {
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({ error: { type: "server_error", message } });
}

it("reports a list failure without a message", async () => {
  vi.mocked(listFreeProxies).mockRejectedValueOnce(null);
  await expectFailure(await GET(new Request(url)), "Failed to list free proxies");
});

it("reports a deletion failure without a message", async () => {
  vi.mocked(deleteFreeProxy).mockRejectedValueOnce({});
  const request = new Request(url + "?id=sample", { method: "DELETE" });
  await expectFailure(await DELETE(request), "Failed to delete free proxy");
});

it("reports a statistics failure without a message", async () => {
  vi.mocked(getFreeProxyStats).mockRejectedValueOnce(undefined);
  await expectFailure(
    await getStats(new Request(url + "/stats")),
    "Failed to get free proxy stats"
  );
});
