// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/oauth/trae/import/route";

const createProviderConnection = vi.hoisted(() => vi.fn());
vi.mock("@/models", () => ({ createProviderConnection }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
afterEach(() => {
  vi.restoreAllMocks();
});

function submit() {
  return POST(
    new Request("https://example.org/api/oauth/trae/import", {
      method: "POST",
      body: JSON.stringify({ accessToken: "fixture" }),
    })
  );
}

it("returns only the public connection identifier and provider", async () => {
  createProviderConnection.mockResolvedValueOnce({
    id: "sample",
    provider: "trae",
    providerSpecificData: { internal: true },
    accessToken: "private-fixture",
  });
  const response = await submit();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    success: true,
    connection: { id: "sample", provider: "trae" },
  });
});

it("keeps a non-Error persistence failure out of the public response", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const failure = { message: "internal database detail" };
  createProviderConnection.mockRejectedValueOnce(failure);
  const response = await submit();
  expect(log.mock.lastCall?.[1]).toBe(failure);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Internal server error" });
});
