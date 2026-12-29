// @vitest-environment node
import { expect, it, vi } from "vitest";

import { GET } from "@/app/api/discovery/results/route";
import { POST } from "@/app/api/discovery/scan/route";
import { getDiscoveryResults } from "@/lib/db/discoveryResults";
import { persistDiscoveryResult, scanProvider } from "@/lib/discovery/index";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/discoveryResults", () => ({ getDiscoveryResults: vi.fn() }));
vi.mock("@/lib/discovery/index", () => ({
  scanProvider: vi.fn(),
  persistDiscoveryResult: vi.fn(),
}));

it("uses the results fallback when the storage error has no string message", async () => {
  vi.mocked(getDiscoveryResults).mockImplementationOnce(() => {
    throw { message: 42 };
  });
  const response = await GET(new Request("http://localhost/api/discovery/results"));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { type: "server_error", message: "Failed to list discovery results" },
  });
});

it("uses the scan fallback on a string rejection and leaves storage untouched", async () => {
  vi.mocked(scanProvider).mockRejectedValueOnce("internal failure");
  const response = await POST(
    new Request("http://localhost/api/discovery/scan", {
      method: "POST",
      body: JSON.stringify({ providerId: "fixture" }),
    })
  );
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { type: "server_error", message: "Failed to scan provider" },
  });
  expect(persistDiscoveryResult).not.toHaveBeenCalled();
});
