// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/oauth/kiro/social-exchange/route";

const createProviderConnection = vi.hoisted(() => vi.fn());
vi.mock("@/models", () => ({
  createProviderConnection,
  getProviderConnections: () => [],
  isCloudEnabled: () => false,
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@/lib/oauth/constants/oauth", () => ({
  KIRO_CONFIG: { socialDevicePollUrl: "https://example.org/mock" },
}));
vi.mock("@/lib/oauth/services/kiro", () => ({
  KiroService: class {
    extractEmailFromJWT() {
      return null;
    }
  },
}));
vi.mock("@/lib/oauth/kiroSocialPoll", () => ({
  classifyKiroSocialPoll: () => ({ kind: "success" }),
}));
vi.mock("@/lib/cloudSync", () => ({}));
vi.mock("@/shared/utils/machineId", () => ({}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
function submit() {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ profileArn: "sample" })));
  return POST(
    new Request("https://example.org/api/oauth/kiro/social-exchange", {
      method: "POST",
      body: JSON.stringify({ provider: "github", deviceCode: "fixture" }),
    })
  );
}

it("stores profile metadata separately from the public connection summary", async () => {
  createProviderConnection.mockResolvedValueOnce({
    id: "row",
    provider: "kiro",
    email: null,
    providerSpecificData: { profileArn: "sample" },
  });
  const response = await submit();
  expect(createProviderConnection).toHaveBeenCalledWith(
    expect.objectContaining({
      providerSpecificData: { authMethod: "imported", provider: "Github", profileArn: "sample" },
    })
  );
  expect(await response.json()).toEqual({
    success: true,
    connection: { id: "row", provider: "kiro", email: null },
  });
});

it("keeps unexpected storage failures out of the response", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const failure = { message: "internal detail" };
  createProviderConnection.mockRejectedValueOnce(failure);
  const response = await submit();
  expect(log.mock.lastCall?.[1]).toBe(failure);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Internal server error" });
});
