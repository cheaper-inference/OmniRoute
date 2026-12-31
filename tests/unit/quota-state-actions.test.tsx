// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest";
import { GET, POST } from "@/app/api/settings/quota/state/route";
import { getQuotaAnalyticsSummary } from "@/lib/quota/quotaAnalytics";
import { resetExpiredQuotaWindows } from "@/lib/quota/quotaResetTimers";
import { clearProviderQuota } from "@/lib/quota/providerQuotaState";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/quota/quotaAnalytics", () => ({ getQuotaAnalyticsSummary: vi.fn() }));
vi.mock("@/lib/quota/quotaResetTimers", () => ({
  resetExpiredQuotaWindows: vi.fn(),
  getActiveQuotaResetItems: vi.fn(),
}));
vi.mock("@/lib/quota/providerQuotaState", () => ({ clearProviderQuota: vi.fn() }));

const url = "http://localhost/api/settings/quota/state";
const post = (body: string) => POST(new Request(url, { method: "POST", body }));

afterEach(() => {
  vi.resetAllMocks();
});

test.each(["{", "null", '{"action":"clear_connection","connectionId":"first"}'])(
  "rejects %s without changing quotas",
  async (body) => {
    expect((await post(body)).status).toBe(400);
    expect(clearProviderQuota).not.toHaveBeenCalled();
    expect(resetExpiredQuotaWindows).not.toHaveBeenCalled();
  }
);

test("clears only the requested connection after validation", async () => {
  const response = await post(
    JSON.stringify({ action: "clear_connection", connectionId: "first", model: "model" })
  );
  expect(response.status).toBe(200);
  expect(clearProviderQuota).toHaveBeenCalledExactlyOnceWith("first");
  expect(resetExpiredQuotaWindows).not.toHaveBeenCalled();
});

test("reports the read fallback for non-Error analytics failures", async () => {
  vi.mocked(getQuotaAnalyticsSummary).mockImplementation(() => {
    throw { message: "internal" };
  });
  const response = await GET(new Request(url));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({ error: { message: "Failed to read quota state" } });
});

test("reports the update fallback for non-Error reset failures", async () => {
  vi.mocked(resetExpiredQuotaWindows).mockImplementation(() => {
    throw "internal";
  });
  const response = await post('{"action":"reset_expired"}');
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { message: "Failed to update quota state" },
  });
});
